import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar/Navbar";
import ContactModalProvider from "@/components/layout/ContactModalProvider";
import Footer from "@/components/Footer/Footer";
import StartProjectButton from "@/components/ServicesPage/StartProjectButton";
import { ArrowLeft, ArrowUpRight } from "@/components/ui/Icons";
import { SITE_URL } from "@/lib/site";
import { SERVICES, STUDIO } from "@/lib/siteInfo";
import { SERVICE_PAGES, getServicePage } from "@/lib/servicePages";
import { AREA_SERVED, buildServiceNodes, serviceId, servicePath } from "@/lib/serviceSchema";
import { getCaseStudy } from "@/lib/caseStudies";
import { BLOG_POSTS } from "@/lib/blogPosts";
import shared from "@/components/ServicesPage/ServicesPage.module.scss";
import styles from "@/components/ServicesPage/ServiceDetail.module.scss";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};

  const url = `${SITE_URL}${servicePath(slug)}`;
  return {
    title: page.seoTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${page.seoTitle} | Webza Infotech`,
      description: page.metaDescription,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.seoTitle} | Webza Infotech`,
      description: page.metaDescription,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getServicePage(slug);
  const service = SERVICES.find((s) => s.slug === slug);
  if (!page || !service) notFound();

  const url = `${SITE_URL}${servicePath(slug)}`;
  const work = page.relatedWork
    .map((workSlug) => getCaseStudy(workSlug))
    .filter((study) => study !== undefined);
  const related = page.relatedServices
    .map((relatedSlug) => SERVICES.find((s) => s.slug === relatedSlug))
    .filter((s) => s !== undefined);
  const reading = BLOG_POSTS.filter((post) => post.relatedServices.includes(slug)).slice(0, 3);
  const serviceNode = buildServiceNodes().find((node) => node["@id"] === serviceId(slug));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.seoTitle,
        description: page.metaDescription,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": serviceId(slug) },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: service.name, item: url },
        ],
      },
      { ...serviceNode, areaServed: AREA_SERVED },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <ContactModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main-content" className={shared.servicesPage}>
        {/* ================= HERO ================= */}
        <section className={styles.hero} aria-labelledby="service-title">
          <div className={shared.container}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
              <Link href="/services">
                <ArrowLeft size={12} strokeWidth={2} />
                <span>All services</span>
              </Link>
              <span aria-hidden="true">/</span>
              <span>{service.number} · {service.shortName}</span>
            </nav>

            <h1 id="service-title" className={shared.heroTitle}>
              {page.heading}
              <span className={shared.accent}>.</span>
              <span className={shared.heroTitleSoft}>{page.headingSoft}</span>
            </h1>

            <p className={shared.heroLead}>{page.lead}</p>

            <div className={shared.heroActions}>
              <StartProjectButton label="Get a free consultation" />
              <a href={STUDIO.whatsapp} className={shared.ghostBtn} target="_blank" rel="noopener noreferrer">
                <span>WhatsApp us</span>
                <ArrowUpRight size={13} strokeWidth={2} />
              </a>
            </div>
          </div>
        </section>

        <div className={shared.container}>
          {/* ================= INTRO ================= */}
          <section className={styles.section} aria-labelledby="intro-title">
            <h2 id="intro-title" className={styles.label}>Overview</h2>
            <div className={styles.prose}>
              {page.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* ================= OUTCOMES ================= */}
          <section className={styles.section} aria-labelledby="outcomes-title">
            <h2 id="outcomes-title" className={styles.label}>{page.outcomesTitle}</h2>
            <div className={styles.cardGrid}>
              {page.outcomes.map((item) => (
                <article key={item.title} className={styles.card}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </section>

          {/* ================= INCLUDED ================= */}
          <section className={styles.section} aria-labelledby="included-title">
            <h2 id="included-title" className={styles.label}>Services included</h2>
            <ul className={styles.chips}>
              {service.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {/* ================= PROCESS ================= */}
          <section className={styles.section} aria-labelledby="process-title">
            <h2 id="process-title" className={styles.label}>How we work</h2>
            <ol className={styles.steps}>
              {page.process.map((step, index) => (
                <li key={step.title}>
                  <span className={styles.stepNum} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* ================= PRICING ================= */}
          <section className={styles.section} aria-labelledby="pricing-title">
            <h2 id="pricing-title" className={styles.label}>What affects the cost</h2>
            <div className={styles.prose}>
              <p>{page.pricingIntro}</p>
              <ul className={styles.factorList}>
                {page.pricingFactors.map((factor) => (
                  <li key={factor}>{factor}</li>
                ))}
              </ul>
              <p>
                Tell us what you need and we will send a clear, itemised quote,
                usually within one working day.
              </p>
            </div>
          </section>

          {/* ================= WORK ================= */}
          {work.length > 0 && (
            <section className={styles.section} aria-labelledby="work-title">
              <h2 id="work-title" className={styles.label}>Related work</h2>
              <div className={styles.workGrid}>
                {work.map((study) => (
                  <Link key={study.slug} href={`/work/${study.slug}`} className={styles.workCard}>
                    <div className={styles.workImage} style={{ background: study.accent }}>
                      <Image
                        src={study.cover.src}
                        alt={study.cover.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className={styles.workMeta}>
                      <strong>{study.client}</strong>
                      <span>{study.industry} · {study.location}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* ================= FAQ ================= */}
          <section className={styles.section} aria-labelledby="faq-title">
            <h2 id="faq-title" className={styles.label}>Frequently asked questions</h2>
            <div className={styles.faqList}>
              {page.faqs.map((faq) => (
                <details key={faq.question} className={styles.faq}>
                  <summary>
                    <h3>{faq.question}</h3>
                    <span className={styles.faqIcon} aria-hidden="true" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          {/* ================= READING ================= */}
          {reading.length > 0 && (
            <section className={styles.section} aria-labelledby="reading-title">
              <h2 id="reading-title" className={styles.label}>Helpful guides</h2>
              <div className={styles.relatedGrid}>
                {reading.map((post) => (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.relatedCard}>
                    <span className={styles.stepNum}>{post.category}</span>
                    <strong>{post.title}</strong>
                    <span>{post.excerpt}</span>
                    <ArrowUpRight size={14} strokeWidth={2} />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* ================= RELATED SERVICES ================= */}
          <section className={styles.section} aria-labelledby="related-title">
            <h2 id="related-title" className={styles.label}>Works well with</h2>
            <div className={styles.relatedGrid}>
              {related.map((item) => (
                <Link key={item.slug} href={servicePath(item.slug)} className={styles.relatedCard}>
                  <span className={styles.stepNum}>{item.number}</span>
                  <strong>{item.name}</strong>
                  <span>{item.summary}</span>
                  <ArrowUpRight size={14} strokeWidth={2} />
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* ================= CTA ================= */}
        <section className={shared.closing} aria-labelledby="service-cta-title">
          <div className={shared.container}>
            <div className={shared.closingPanel}>
              <div className={shared.closingGlow} aria-hidden="true" />
              <h2 id="service-cta-title" className={shared.closingTitle}>
                Let&apos;s talk about your project<span className={shared.accent}>.</span>
              </h2>
              <p className={shared.closingBody}>
                A remote-first team based in Kerala, working with businesses across
                India and abroad. Share your goals and we&apos;ll reply with a clear plan.
              </p>
              <div className={shared.heroActions}>
                <StartProjectButton />
                <Link href="/contact" className={shared.ghostBtn}>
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
