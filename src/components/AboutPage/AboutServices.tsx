import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";
import { SERVICES, SERVICES_INTRO } from "@/lib/siteInfo";
import styles from "./AboutPage.module.scss";

export default function AboutServices() {
  return (
    <section
      className={styles.philosophySection}
      aria-labelledby="about-services-heading"
    >
      <div className={styles.container}>
        <div className={styles.sectionHeaderCenter}>
          <div className={styles.sectionEyebrow}>
            <span className={styles.eyebrowDot} />
            <span>WHAT WE DO</span>
          </div>

          <h2
            id="about-services-heading"
            className={styles.sectionHeadingMedium}
          >
            One team. Every solution
            <span className={styles.accentDot}>.</span>
          </h2>

          <p className={styles.sectionSubtitle}>{SERVICES_INTRO.lead}</p>
        </div>

        <ul className={styles.serviceIndex}>
          {SERVICES.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services#${service.slug}`}
                className={styles.serviceRow}
              >
                <span className={styles.serviceRowNum}>{service.number}</span>
                <span className={styles.serviceRowName}>{service.name}</span>
                <span className={styles.serviceRowMeta}>
                  {service.items.length} services
                </span>
                <span className={styles.serviceRowArrow} aria-hidden="true">
                  <ArrowUpRight size={14} strokeWidth={2} />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.serviceIndexFooter}>
          <Link href="/services" className={styles.secondaryCtaBtn}>
            <span>Explore all services</span>
            <ArrowUpRight size={13} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
