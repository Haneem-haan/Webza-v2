"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/Icons";
import type { Project } from "@/types/project";
import styles from "./Work.module.scss";
import { usePublishedProjects } from "./usePublishedProjects";

interface WorkProps {
  initialProjects?: Project[];
}

export default function Work({ initialProjects }: WorkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { projects, isLoading, error } = usePublishedProjects(initialProjects);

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
        threshold: 0.05,
      }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.work} ${isVisible ? styles.isVisible : ""}`}
      id="work"
      aria-labelledby="work-title"
    >
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headingGroup}>
          <div className={styles.sectionLabel}>
            <span />
            SELECTED WORK
          </div>

          <h2 id="work-title">
            Crafting digital experiences{" "}
            <br />
            that make an impact.
          </h2>
        </div>

        <Link href="/work" className={styles.viewAll}>
          View All Work
          <span className={styles.viewAllArrow} aria-hidden="true">
            <ArrowUpRight size={14} strokeWidth={2} />
          </span>
        </Link>
      </div>

      {/* Projects */}
      <div className={styles.projectsWrapper}>
        {projects.length > 0 ? (
          <div className={styles.grid}>
            {projects.slice(0, 5).map((project, index) => (
              <article
                key={project.id}
                className={`${styles.card} ${index === 0 ? styles.featured : ""}`}
                style={{ "--delay": `${index * 90}ms` } as React.CSSProperties}
              >
                <Link
                  href={`/work/${project.slug || project.id}`}
                  className={styles.cardLink}
                  aria-label={`${project.title} case study`}
                >
                  <div className={styles.media}>
                    <Image
                      src={project.image}
                      alt={`${project.title} website shown on a laptop browser and a phone`}
                      fill
                      sizes={
                        index === 0
                          ? "(max-width: 767px) 100vw, 92vw"
                          : "(max-width: 767px) 100vw, 46vw"
                      }
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  </div>

                  <div className={styles.meta}>
                    <div className={styles.metaText}>
                      <h3>{project.title}</h3>
                      <p>{project.category}</p>
                    </div>

                    <div className={styles.right}>
                      {project.services && project.services.length > 0 && (
                        <div className={styles.tags}>
                          {project.services.slice(0, 3).map((service) => (
                            <span key={service}>{service}</span>
                          ))}
                        </div>
                      )}
                      <span className={styles.arrow} aria-hidden="true">
                        <ArrowUpRight size={15} strokeWidth={2} />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <p className={styles.projectStatus} aria-live="polite">
            {isLoading
              ? "Loading selected work..."
              : error ?? "New work is coming soon."}
          </p>
        )}
      </div>
    </section>
  );
}
