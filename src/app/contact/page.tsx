import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar/Navbar";
import ContactModalProvider from "@/components/layout/ContactModalProvider";
import Footer from "@/components/Footer/Footer";
import ContactForm from "@/components/ContactPage/ContactForm";
import { SITE_URL } from "@/lib/site";
import { STUDIO } from "@/lib/siteInfo";
import styles from "@/components/ContactPage/ContactPage.module.scss";

const description =
  "Contact Webza Infotech, a remote-first team based in Kerala, India. Email, phone and a project inquiry form for branding, websites, digital marketing, AI automation, custom software and mobile apps.";

export const metadata: Metadata = {
  title: "Contact Us — Digital Marketing & Web Agency in Kerala",
  description,
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: "Contact Us — Digital Marketing & Web Agency in Kerala | Webza Infotech",
    description,
    url: `${SITE_URL}/contact`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE_URL}/contact#webpage`,
  url: `${SITE_URL}/contact`,
  name: "Contact Webza",
  description,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
};

const telHref = `tel:${STUDIO.telephone.replace(/\s+/g, "")}`;

export default function ContactPage() {
  return (
    <ContactModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main-content" className={styles.contactPage}>
        <section className={styles.container} aria-labelledby="contact-title">
          <span className={styles.eyebrow}>Contact</span>
          <h1 id="contact-title" className={styles.title}>
            Let&apos;s build something together.
          </h1>
          <p className={styles.intro}>
            Tell us about your project, or reach us directly.
          </p>

          <div className={styles.grid}>
            <address className={styles.details}>
              <div>
                <h2>Email</h2>
                <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
              </div>
              <div>
                <h2>Phone</h2>
                <a href={telHref}>{STUDIO.telephone}</a>
              </div>
              <div>
                <h2>Where we work</h2>
                <p>{STUDIO.workMode}</p>
              </div>
            </address>

            <ContactForm />
          </div>
        </section>
        <Footer />
      </main>
    </ContactModalProvider>
  );
}
