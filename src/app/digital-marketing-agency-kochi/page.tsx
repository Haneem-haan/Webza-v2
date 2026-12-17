import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar/Navbar";
import ContactModalProvider from "@/components/layout/ContactModalProvider";
import Footer from "@/components/Footer/Footer";
import StartProjectButton from "@/components/ServicesPage/StartProjectButton";
import { ArrowUpRight } from "@/components/ui/Icons";
import { SITE_URL } from "@/lib/site";
import { SERVICES, STUDIO } from "@/lib/siteInfo";
import { servicePath } from "@/lib/serviceSchema";
import { CASE_STUDIES } from "@/lib/caseStudies";
import shared from "@/components/ServicesPage/ServicesPage.module.scss";
import styles from "@/components/ServicesPage/ServiceDetail.module.scss";

const PATH = "/digital-marketing-agency-kochi";
const PAGE_URL = `${SITE_URL}${PATH}`;
const TITLE = "Digital Marketing Agency in Kochi — SEO, Ads, Websites & Branding";
const DESCRIPTION =
  "Webza Infotech is a digital marketing agency for businesses in Kochi and Ernakulam: SEO, Google Maps ranking, Instagram and Meta ads, websites and branding from one Kerala team.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: `${TITLE} | Webza Infotech`, description: DESCRIPTION, url: PAGE_URL },
  twitter: { card: "summary_large_image", title: `${TITLE} | Webza Infotech`, description: DESCRIPTION },
};

const INTRO = [
  "Kochi is Kerala's busiest market and its most competitive one. Customers in Kakkanad, Edappally, Vyttila, Fort Kochi and across Ernakulam compare several businesses on Google and Instagram before they call anyone. Showing up first, looking credible and replying fast is what wins the enquiry.",
  "Webza Infotech is a remote-first digital agency based in Kerala. We work with Kochi businesses over video calls, WhatsApp and shared dashboards, so you get a dedicated team for SEO, ads, your website and your brand, without paying for an agency office on MG Road.",
];

const FOCUS = [
  {
    title: "Rank on Google Maps in Kochi",
    body: "Google Business Profile optimisation, local keywords like \"near me\" and area names, review strategy and consistent listings, so you appear in the map results across Ernakulam.",
  },
  {
    title: "SEO for Kochi searches",
    body: "Service pages and content built around what Kochi customers search for, in English and Manglish, plus technical SEO and AI search optimisation.",
  },
  {
    title: "Instagram & Meta ads that bring leads",
    body: "Reels, creatives and campaigns targeted by area, age and interest across Kochi, with WhatsApp and lead form tracking so you know your cost per enquiry.",
  },
  {
    title: "Websites that convert on mobile",
    body: "Fast, mobile-first websites and landing pages with clear calls, WhatsApp buttons and enquiry forms that reach you instantly.",
  },
];

const SECTORS = [
  "Real estate & builders",
  "Clinics, hospitals & wellness",
  "Restaurants, cafés & food brands",
  "Retail & e-commerce",
  "Education & training institutes",
  "Interior design & construction",
  "Travel, tourism & homestays",
  "IT, startups & professional services",
];

const FAQS = [
  {
    question: "Do you have an office in Kochi?",
    answer:
      "We are a remote-first team based in Kerala. We work with Kochi clients through video calls, WhatsApp and shared reports, which keeps costs lower and communication fast.",
  },
  {
    question: "How long does it take to rank on Google in Kochi?",
    answer:
      "Google Maps and low-competition local searches can improve within 6 to 12 weeks. Competitive searches like \"digital marketing agency in Kochi\" usually take 4 to 6 months of steady SEO, content and reviews.",
  },
  {
    question: "Can you run Instagram ads only for people in Kochi?",
    answer:
      "Yes. Meta and Google ads can be targeted to Kochi, specific areas of Ernakulam or a radius around your shop, and we track every lead back to the campaign.",
  },
  {
    question: "What does digital marketing cost for a Kochi business?",
    answer:
      "Most clients pay a monthly retainer for the services they need plus an ad budget paid directly to Meta or Google. We send an itemised quote after a short call about your goals.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${PAGE_URL}#service` },
      inLanguage: "en",
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Digital marketing agency in Kochi",
      serviceType: "Digital marketing",
      description: DESCRIPTION,
      url: PAGE_URL,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "City", name: "Kochi", alternateName: "Cochin" },
        { "@type": "AdministrativeArea", name: "Ernakulam district" },
        { "@type": "State", name: "Kerala" },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        { "@type": "ListItem", position: 3, name: "Digital marketing agency in Kochi", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function KochiPage() {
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
        <section className={styles.hero} aria-labelledby="kochi-title">
          <div className={shared.container}>
            <div className={shared.eyebrow}>
              <span className={shared.eyebrowDot} />
              <span>Kochi · Ernakulam · Kerala</span>
            </div>
            <h1 id="kochi-title" className={shared.heroTitle}>
              Digital marketing agency in Kochi<span className={shared.accent}>.</span>
              <span className={shared.heroTitleSoft}>
                Get found, get chosen, get more enquiries.
              </span>
            </h1>
            <p className={shared.heroLead}>
              SEO, Google Maps ranking, Instagram and Meta ads, websites and branding for
              Kochi businesses, from one Kerala team that reports results in plain language.
            </p>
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
          <section className={styles.section} aria-labelledby="overview-title">
            <h2 id="overview-title" className={styles.label}>Overview</h2>
            <div className={styles.prose}>
              {INTRO.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="focus-title">
            <h2 id="focus-title" className={styles.label}>How we grow Kochi businesses</h2>
            <div className={styles.cardGrid}>
              {FOCUS.map((item) => (
                <article key={item.title} className={styles.card}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="sectors-title">
            <h2 id="sectors-title" className={styles.label}>Industries we help</h2>
            <ul className={styles.chips}>
              {SECTORS.map((sector) => (
                <li key={sector}>{sector}</li>
              ))}
            </ul>
          </section>

          <section className={styles.section} aria-labelledby="services-title">
            <h2 id="services-title" className={styles.label}>All services</h2>
            <div className={styles.relatedGrid}>
              {SERVICES.map((service) => (
                <Link key={service.slug} href={servicePath(service.slug)} className={styles.relatedCard}>
                  <span className={styles.stepNum}>{service.number}</span>
                  <strong>{service.name}</strong>
                  <span>{service.summary}</span>
                  <ArrowUpRight size={14} strokeWidth={2} />
                </Link>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="work-title">
            <h2 id="work-title" className={styles.label}>Work for Kerala brands</h2>
            <div className={styles.workGrid}>
              {CASE_STUDIES.map((study) => (
                <Link key={study.slug} href={`/work/${study.slug}`} className={styles.workCard}>
                  <div className={styles.workImage} style={{ background: study.accent }}>
                    <Image src={study.cover.src} alt={study.cover.alt} fill sizes="(max-width: 768px) 100vw, 25vw" />
                  </div>
                  <div className={styles.workMeta}>
                    <strong>{study.client}</strong>
                    <span>{study.industry} · {study.location}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="faq-title">
            <h2 id="faq-title" className={styles.label}>Frequently asked questions</h2>
            <div className={styles.faqList}>
              {FAQS.map((faq) => (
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

          <section className={styles.section} aria-labelledby="guides-title">
            <h2 id="guides-title" className={styles.label}>Helpful guides</h2>
            <div className={styles.prose}>
              <p>
                Read{" "}
                <Link href="/blog/how-to-choose-a-digital-marketing-agency-in-kerala">
                  how to choose the right digital marketing agency
                </Link>{" "}
                and our{" "}
                <Link href="/blog/google-business-profile-guide-for-kerala-businesses">
                  Google Business Profile guide
                </Link>{" "}
                to rank on Google Maps in Kochi.
              </p>
            </div>
          </section>
        </div>

        <section className={shared.closing} aria-labelledby="kochi-cta-title">
          <div className={shared.container}>
            <div className={shared.closingPanel}>
              <div className={shared.closingGlow} aria-hidden="true" />
              <h2 id="kochi-cta-title" className={shared.closingTitle}>
                Grow your Kochi business<span className={shared.accent}>.</span>
              </h2>
              <p className={shared.closingBody}>
                Tell us about your business and goals. We&apos;ll reply with a clear plan and an
                itemised quote, usually within one working day.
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
