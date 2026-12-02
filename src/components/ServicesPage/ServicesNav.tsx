"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICES } from "@/lib/siteInfo";
import styles from "./ServicesPage.module.scss";

/**
 * Category index for the services page: a sticky sidebar on desktop and a
 * sticky, horizontally scrolling tab bar on mobile. Highlights the category
 * currently in view.
 */
export default function ServicesNav() {
  const [activeSlug, setActiveSlug] = useState<string>(SERVICES[0].slug);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = SERVICES.map((service) =>
      document.getElementById(service.slug)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) setActiveSlug(visible.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Keep the active tab visible in the mobile tab bar without moving the page.
  useEffect(() => {
    const list = listRef.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const active = list.querySelector<HTMLElement>(`[data-slug="${activeSlug}"]`);
    if (!active) return;
    list.scrollTo({
      left: active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [activeSlug]);

  return (
    <nav className={styles.categoryNav} aria-label="Service categories">
      <p className={styles.categoryNavLabel}>Our services</p>
      <ul ref={listRef} className={styles.categoryList}>
        {SERVICES.map((service) => {
          const isActive = service.slug === activeSlug;
          return (
            <li key={service.slug} data-slug={service.slug}>
              <a
                href={`#${service.slug}`}
                className={`${styles.categoryLink} ${isActive ? styles.categoryActive : ""}`}
                aria-current={isActive ? "true" : undefined}
              >
                <span className={styles.categoryNum}>{service.number}</span>
                <span>{service.shortName}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
