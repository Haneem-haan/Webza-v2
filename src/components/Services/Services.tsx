"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { SERVICES } from "@/lib/siteInfo";
import styles from "./Services.module.scss";

const brands = [
  "Pichkaari",
  "flowbase",
  "VISION UI",
  "Layer",
  "Sitemark",
  "NEXTYPE",
];

/** The card rendered inverted (light) to give the grid a focal point. */
const FEATURED_SLUG = "ai-automation";

/** The wide card that carries the 3D butterfly visual in its background. */
const VISUAL_SLUG = "mobile-app-development";

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.12,
      }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className={`${styles.services} ${isVisible ? styles.isVisible : ""}`}
      aria-labelledby="services-title"
    >
      {/* =====================================================
          TRUSTED BRANDS
      ===================================================== */}
      <div className={styles.brands}>
        <div className={styles.brandsHeader}>
          <span>
            <i />
            TRUSTED BY AMBITIOUS BRANDS
          </span>
        </div>

        <div className={styles.brandMarquee}>
          <div className={styles.brandTrack}>
            <div className={styles.brandSet}>
              {brands.map((brand, index) => (
                <div className={styles.brand} key={`brand-${index}`}>
                  {brand}
                </div>
              ))}
            </div>

            <div className={styles.brandSet} aria-hidden="true">
              {brands.map((brand, index) => (
                <div className={styles.brand} key={`brand-copy-${index}`}>
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          WHAT WE DO
      ===================================================== */}
      <div className={styles.whatWeDo}>
        <div className={styles.intro}>
          <div className={styles.introHeading}>
            <div className={`${styles.sectionLabel} ${styles.revealItem}`}>
              <span />
              WHAT WE DO
            </div>

            <h2 id="services-title" className={styles.revealHeading}>
              Complete digital solutions,{" "}
              <br />
              <span className={styles.headingSoft}>
                from brand to growth<span className={styles.accent}>.</span>
              </span>
            </h2>
          </div>

          <div className={`${styles.introCopy} ${styles.revealCopy}`}>
            <p>
              We help businesses build, launch, automate and grow with complete
              digital solutions under one roof.
            </p>

            <Link href="/services" className={styles.exploreLink}>
              Explore all services
              <span className={styles.exploreArrow} aria-hidden="true">
                <ArrowRight size={14} strokeWidth={2} />
              </span>
            </Link>
          </div>
        </div>

        {/* =====================================================
            SERVICES BENTO
        ===================================================== */}
        <ul className={styles.bentoGrid} role="list">
          {SERVICES.map((service, index) => {
            const isFeatured = service.slug === FEATURED_SLUG;
            const hasVisual = service.slug === VISUAL_SLUG;

            return (
              <li
                key={service.slug}
                className={`${styles.bentoCard} ${styles[`card0${index + 1}`]} ${
                  isFeatured ? styles.featured : ""
                }`}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className={styles.cardLink}
                  aria-label={`${service.name}: ${service.items.length} services. View details`}
                >
                  {hasVisual && (
                    <Image
                      src="/images/butterfly.png"
                      alt=""
                      width={900}
                      height={900}
                      className={styles.butterfly}
                      sizes="(max-width: 767px) 180px, 260px"
                      loading="lazy"
                      aria-hidden="true"
                    />
                  )}

                  <span className={styles.cardNumber}>{service.number}</span>

                  <span className={styles.cardCount} aria-hidden="true">
                    {service.items.length} services
                    <ArrowUpRight size={11} strokeWidth={2.2} />
                  </span>

                  <div className={styles.bentoContent}>
                    <h3>{service.name}</h3>
                    <p>{service.summary}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
