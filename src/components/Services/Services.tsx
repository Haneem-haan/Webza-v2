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

/** How many sub-services each home card previews before "+N more". */
const PREVIEW_COUNT = 3;

/** The card rendered inverted (light) to give the grid a focal point. */
const FEATURED_SLUG = "ai-automation";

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
        threshold: 0.08,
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
              Complete digital solutions<span className={styles.accent}>.</span>
              <br />
              <span className={styles.headingSoft}>
                From brand creation to business growth.
              </span>
            </h2>
          </div>

          <div className={`${styles.introCopy} ${styles.revealCopy}`}>
            <Image
              src="/images/butterfly.png"
              alt=""
              width={900}
              height={900}
              className={styles.introVisual}
              sizes="140px"
              loading="lazy"
              aria-hidden="true"
            />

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
            SERVICE CARDS
        ===================================================== */}
        <ul className={styles.serviceGrid} role="list">
          {SERVICES.map((service, index) => {
            const preview = service.items.slice(0, PREVIEW_COUNT);
            const remaining = service.items.length - preview.length;
            const isFeatured = service.slug === FEATURED_SLUG;

            return (
              <li
                key={service.slug}
                className={`${styles.serviceCard} ${
                  isFeatured ? styles.featured : ""
                }`}
                style={{ "--card-index": index } as React.CSSProperties}
              >
                <Link
                  href={`/services#${service.slug}`}
                  className={styles.cardLink}
                  aria-label={`${service.name}: ${service.items.length} services. View details`}
                >
                  <div className={styles.cardTop}>
                    <span className={styles.cardNumber}>{service.number}</span>
                    <span className={styles.cardArrow} aria-hidden="true">
                      <ArrowUpRight size={14} strokeWidth={2} />
                    </span>
                  </div>

                  <div className={styles.cardBody}>
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>

                    <ul className={styles.chips} aria-hidden="true">
                      {preview.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                      {remaining > 0 && (
                        <li className={styles.moreChip}>+{remaining} more</li>
                      )}
                    </ul>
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
