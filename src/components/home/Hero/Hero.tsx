"use client";

import { useEffect, useRef } from "react";
import { useContactModal } from "@/components/layout/ContactModalProvider";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";
import styles from "./Hero.module.scss";

export default function Hero() {
  const openContactModal = useContactModal();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktopViewport = window.matchMedia("(min-width: 768px)").matches;
    const saveData = Boolean(
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData
    );

    if (prefersReducedMotion || !isDesktopViewport || saveData) {
      return;
    }

    let cancelled = false;
    const startVideo = () => {
      if (cancelled || !videoRef.current) return;
      const el = videoRef.current;
      if (!el.getAttribute("src")) {
        el.src = "/videos/hero.mp4";
      }
      el.play().catch(() => {
        // Autoplay may be blocked by browser policy; poster stays visible.
      });
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const idleId = win.requestIdleCallback(startVideo, { timeout: 1500 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timerId = window.setTimeout(startVideo, 600);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, []);

  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.container}>
        {/* ================================
            LEFT CONTENT
        ================================= */}
        <div className={styles.content}>
          {/* Eyebrow */}
          <div className={styles.eyebrow}>
            <span className={styles.dot} />
            <span>DIGITAL CREATIVE STUDIO</span>
            <span className={styles.dot} />
          </div>

          {/* Heading */}
          <h1 id="hero-title" className={styles.title}>
            We build
            <br />
            digital experiences
            <br />
            that move brands
            <br />
            forward<span className={styles.accent}>.</span>
          </h1>

          {/* Description */}
          <p className={styles.description}>
            Branding, websites, marketing, AI automation, software and apps.
            <br className={styles.desktopBreak} />
            One team for complete business growth.
          </p>

          {/* CTA */}
          <div className={styles.actions}>
            <button
              type="button"
              className={`${styles.button} ${styles.primary}`}
              onClick={openContactModal}
            >
              <span>Start a Project</span>
              <span className={styles.arrow} aria-hidden="true">
                <ArrowUpRight size={14} strokeWidth={2} />
              </span>
            </button>

            <Link
              href="#work"
              className={`${styles.button} ${styles.secondary}`}
            >
              <span>View Our Work</span>
              <span className={styles.arrow} aria-hidden="true">
                <ArrowUpRight size={14} strokeWidth={2} />
              </span>
            </Link>
          </div>
        </div>

        {/* ================================
            HERO VIDEO
        ================================= */}
        <div className={styles.visual}>
          <video
            ref={videoRef}
            className={styles.video}
            width={1280}
            height={720}
            poster="/images/hero-poster.webp"
            muted
            loop
            playsInline
            preload="none"
            aria-label="Webza showcase animation"
          />
        </div>

        {/* ================================
            SCROLL INDICATOR
        ================================= */}
        <div className={styles.scrollIndicator} aria-hidden="true">
          <span className={styles.scrollText}>
            SCROLL
            <br />
            DOWN
          </span>

          <span className={styles.scrollLine}>
            <span className={styles.scrollDot} />
          </span>
        </div>
      </div>
    </section>
  );
}
