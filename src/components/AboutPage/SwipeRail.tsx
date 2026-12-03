"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./SwipeRail.module.scss";

interface SwipeRailProps {
  /** Layout class: a grid on desktop, a horizontal snap rail on small screens. */
  className: string;
  /** Controls when the dots show (hidden while the layout is a grid). */
  dotsClassName: string;
  /** Accessible name for the group, e.g. "Founders". */
  label: string;
  /** Names for each slide, used by the dot buttons. */
  itemLabels: string[];
  children: ReactNode;
}

/**
 * Native scroll-snap rail with dot navigation. No library: touch, trackpad
 * and keyboard scrolling all work as the browser intends. On wide screens
 * the parent class keeps it a normal grid and the dots stay hidden.
 */
export default function SwipeRail({
  className,
  dotsClassName,
  label,
  itemLabels,
  children,
}: SwipeRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const updateActive = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const items = Array.from(rail.children) as HTMLElement[];
    if (items.length === 0) return;

    // At the very end, the last card may not reach the snap point.
    if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) {
      setActive(items.length - 1);
      return;
    }

    const railLeft = rail.getBoundingClientRect().left;
    let closest = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    items.forEach((item, index) => {
      const distance = Math.abs(item.getBoundingClientRect().left - railLeft);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = index;
      }
    });
    setActive(closest);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActive);
    };

    rail.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      rail.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateActive]);

  const goTo = (index: number) => {
    const rail = railRef.current;
    const item = rail?.children[index] as HTMLElement | undefined;
    if (!rail || !item) return;
    const padding = parseFloat(getComputedStyle(rail).scrollPaddingLeft) || 0;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    rail.scrollTo({
      // The rail is position: relative, so offsetLeft is measured from it.
      left: item.offsetLeft - padding,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const total = itemLabels.length;
  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <>
      <div
        ref={railRef}
        className={className}
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
      >
        {children}
      </div>

      <div className={`${styles.dots} ${dotsClassName}`}>
        <div className={styles.dotList}>
          {itemLabels.map((itemLabel, index) => (
            <button
              key={itemLabel}
              type="button"
              className={index === active ? styles.dotActive : styles.dot}
              aria-label={`Show ${itemLabel}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
        <span className={styles.counter} aria-hidden="true">
          <span>{pad(active + 1)}</span> / {pad(total)}
        </span>
      </div>
    </>
  );
}
