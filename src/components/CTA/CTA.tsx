"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useContactModal } from "@/components/layout/ContactModalProvider";
import { ArrowUpRight } from "@/components/ui/Icons";
import styles from "./CTA.module.scss";

export default function CTA() {
  const openContactModal = useContactModal();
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
        threshold: 0.2,
      }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.cta} ${isVisible ? styles.isVisible : ""}`}
      aria-label="Call to action"
    >
      <div className={styles.card}>
        {/* Background image */}
        <div className={styles.background} aria-hidden="true">
          <Image
            src="/images/cta-bg.jpeg"
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 1240px"
            loading="lazy"
            className={styles.backgroundImage}
          />
        </div>

        {/* Dark overlay */}
        <div className={styles.overlay} />

        <div className={styles.content}>
          {/* LEFT */}
          <div className={styles.headingWrap}>
            <span className={styles.label}>
              <span className={styles.dot} />
              LET&apos;S WORK TOGETHER
            </span>

            <h2>
              Have a project
              <br />
              <span>in mind?</span>
            </h2>
          </div>

          {/* RIGHT */}
          <div className={styles.action}>
            <p>
              Let&apos;s create something
              <br />
              amazing together.
            </p>

            <button
              type="button"
              className={styles.button}
              onClick={openContactModal}
            >
              <span>Start a Project</span>
              <span className={styles.arrow} aria-hidden="true">
                <ArrowUpRight size={14} strokeWidth={2} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
