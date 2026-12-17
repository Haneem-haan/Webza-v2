"use client";

import { useEffect, useRef } from "react";
import { useContactModal } from "@/components/layout/ContactModalProvider";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";
import NeuralBackground from "./NeuralBackground";
import styles from "./Hero.module.scss";

export default function Hero() {
  const openContactModal = useContactModal();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // The hero animation is part of the brand, so it always plays on desktop
    // and phones, even when the OS has "reduce motion" turned on. Only
    // visitors who turned on data-saver keep the still poster.
    const saveData = Boolean(
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData
    );

    // Phones show the animated neural background instead of the video.
    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    if (saveData || isMobile) {
      return;
    }

    let cancelled = false;
    const startVideo = () => {
      if (cancelled || !videoRef.current) return;
      const el = videoRef.current;
      if (!el.getAttribute("src")) {
        // 4K master is far too heavy; tablets get a 960px cut (~0.8 MB),
        // larger screens a 1080p cut (~2.7 MB).
        el.src = window.matchMedia("(max-width: 768px)").matches
          ? "/videos/hero-540.mp4"
          : "/videos/hero-1080.mp4";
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
      <NeuralBackground />
      <div className={styles.container}>
        {/* ================================
            LEFT CONTENT
        ================================= */}
        <div className={styles.content}>
          {/* Eyebrow */}
          {/* The keyword line is the page's real H1 for search engines;
              the big statement below keeps its look as a styled paragraph. */}
          <h1 id="hero-title" className={styles.eyebrow}>
            <span className={styles.dot} aria-hidden="true" />
            <span>Complete digital growth partner</span>
            <span className={styles.dot} aria-hidden="true" />
          </h1>

          {/* Heading */}
          <p className={styles.title}>
            We build
            <br />
            digital experiences
            <br />
            that move brands
            <br />
            forward<span className={styles.accent}>.</span>
          </p>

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
            aria-hidden="true"
            tabIndex={-1}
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
