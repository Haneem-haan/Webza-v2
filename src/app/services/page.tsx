import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar/Navbar";
import ContactModalProvider from "@/components/layout/ContactModalProvider";
import Footer from "@/components/Footer/Footer";
import ServicesNav from "@/components/ServicesPage/ServicesNav";
import StartProjectButton from "@/components/ServicesPage/StartProjectButton";
import { ArrowUpRight } from "@/components/ui/Icons";
import { SITE_URL } from "@/lib/site";
import { SERVICES, SERVICES_CLOSING, SERVICES_INTRO } from "@/lib/siteInfo";
import { buildServiceNodes, serviceId } from "@/lib/serviceSchema";
import styles from "@/components/ServicesPage/ServicesPage.module.scss";

const PAGE_URL = `${SITE_URL}/services`;
const TOTAL_SERVICES = SERVICES.reduce((sum, s) => sum + s.items.length, 0);

const description =
  "Digital marketing, SEO, website development, branding, AI automation, custom software and mobile apps in Kerala. Complete digital solutions from Webza, one remote-first team.";

export const metadata: Metadata = {
  title: "Digital Marketing, Web & Branding Services in Kerala",
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Digital Marketing, Web & Branding Services in Kerala | Webza Infotech",
    description,
    url: PAGE_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Webza Services",
      description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      mainEntity: { "@id": `${PAGE_URL}#service-list` },
      inLanguage: "en",
    },
    {
      "@type": "ItemList",
      "@id": `${PAGE_URL}#service-list`,
      name: "Webza services",
      itemListElement: SERVICES.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@id": serviceId(service.slug) },
      })),
    },
    ...buildServiceNodes(),
  ],
};

const [mottoOne, mottoTwo, mottoThree] = SERVICES_CLOSING.motto
  .split(".")
  .map((part) => part.trim())
  .filter(Boolean);

export default function ServicesPage() {
  return (
    <ContactModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main-content" className={styles.servicesPage}>
        {/* ================= HERO ================= */}
        <section className={styles.hero} aria-labelledby="services-hero-title">
          <div className={styles.container}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              <span>
                Our services · {SERVICES.length} areas · {TOTAL_SERVICES} solutions
              </span>
            </div>

            <h1 id="services-hero-title" className={styles.heroTitle}>
              Complete digital solutions<span className={styles.accent}>.</span>
              <span className={styles.heroTitleSoft}>
                From brand creation to business growth.
              </span>
            </h1>

            <p className={styles.heroLead}>{SERVICES_INTRO.lead}</p>

            <div className={styles.heroActions}>
              <StartProjectButton />
              <Link href="/work" className={styles.ghostBtn}>
                <span>See our work</span>
                <ArrowUpRight size={13} strokeWidth={2} />
              </Link>
            </div>

            {/* Journey strip: how the six areas connect */}
            <ol className={styles.journey} aria-label="How our services work together">
              <li>
                <strong>Build</strong>
                <span>Brand, website &amp; apps</span>
              </li>
              <li>
                <strong>Launch</strong>
                <span>Software &amp; platforms</span>
              </li>
              <li>
                <strong>Automate</strong>
                <span>AI &amp; workflows</span>
              </li>
              <li>
                <strong>Grow</strong>
                <span>Marketing &amp; SEO</span>
              </li>
            </ol>
          </div>
        </section>

        {/* ================= CATEGORIES ================= */}
        <div className={`${styles.container} ${styles.layout}`}>
          <aside className={styles.aside}>
            <ServicesNav />
          </aside>

          <div className={styles.categories}>
            {SERVICES.map((service) => (
              <section
                key={service.slug}
                id={service.slug}
                className={styles.category}
                aria-labelledby={`${service.slug}-title`}
              >
                <header className={styles.categoryHeader}>
                  <span className={styles.categoryNumber} aria-hidden="true">
                    {service.number}
                  </span>

                  <div>
                    <p className={styles.categoryCount}>
                      {service.items.length} services
                    </p>
                    <h2 id={`${service.slug}-title`} className={styles.categoryTitle}>
                      {service.name}
                    </h2>
                    <p className={styles.categoryDescription}>
                      {service.description}
                    </p>
                  </div>
                </header>

                <ul className={styles.itemList}>
                  {service.items.map((item) => (
                    <li key={item}>
                      <span className={styles.itemMarker} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className={styles.categoryFooter}>
                  <Link href={`/services/${service.slug}`} className={styles.primaryBtn}>
                    <span>Explore {service.shortName}</span>
                    <ArrowUpRight size={13} strokeWidth={2} />
                  </Link>
                  <StartProjectButton
                    variant="ghost"
                    label={`Discuss ${service.shortName}`}
                  />
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* ================= CLOSING ================= */}
        <section className={styles.closing} aria-labelledby="services-closing-title">
          <div className={styles.container}>
            <div className={styles.closingPanel}>
              <div className={styles.closingGlow} aria-hidden="true" />

              <h2 id="services-closing-title" className={styles.closingTitle}>
                {SERVICES_CLOSING.title.replace(/\.$/, "")}
                <span className={styles.accent}>.</span>
              </h2>

              <p className={styles.closingBody}>{SERVICES_CLOSING.body}</p>

              <p className={styles.motto}>
                <span>{mottoOne}.</span>
                <span>{mottoTwo}.</span>
                <span className={styles.accent}>{mottoThree}.</span>
              </p>

              <div className={styles.heroActions}>
                <StartProjectButton />
                <Link href="/contact" className={styles.ghostBtn}>
                  <span>Contact us</span>
                  <ArrowUpRight size={13} strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </ContactModalProvider>
  );
}
