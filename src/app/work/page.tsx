import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar/Navbar";
import ContactModalProvider from "@/components/layout/ContactModalProvider";
import CTA from "@/components/CTA/CTA";
import Footer from "@/components/Footer/Footer";
import WorkGallery from "@/components/Work/WorkGallery";
import { getPublishedProjectsSafe } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";
import styles from "./work.module.scss";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Our Work — Websites & Digital Marketing for Kerala Brands",
  description:
    "Websites, branding and digital marketing case studies from Webza, a Kerala agency: real projects for real estate, spice, restaurant and wellness brands.",
  alternates: {
    canonical: `${SITE_URL}/work`,
  },
  openGraph: {
    title: "Our Work — Websites & Digital Marketing for Kerala Brands | Webza Infotech",
    description:
      "Websites, branding and digital marketing case studies from Webza, a Kerala agency: real projects for real estate, spice, restaurant and wellness brands.",
    url: `${SITE_URL}/work`,
  },
};

export default async function WorkPage() {
  const initialProjects = await getPublishedProjectsSafe();

  return (
    <ContactModalProvider>
      <Navbar />
      <main id="main-content">
        <section className={styles.workPage} aria-labelledby="work-page-title">
          <div className={styles.container}>
            <div className={styles.intro}>
              <span className={styles.eyebrow}>
                <span aria-hidden="true" />
                A FEW THINGS WE&apos;VE MADE
              </span>
              <h1 id="work-page-title">
                Selected work<span>.</span>
              </h1>
              <p>
                A collection of brands and digital experiences shaped with
                curiosity, clarity, and care.
              </p>
            </div>
            <WorkGallery initialProjects={initialProjects} />
          </div>
        </section>
        <CTA />
        <Footer />
      </main>
    </ContactModalProvider>
  );
}
