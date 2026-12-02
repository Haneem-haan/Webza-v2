import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar/Navbar";
import ContactModalProvider from "@/components/layout/ContactModalProvider";
import CTA from "@/components/CTA/CTA";
import Footer from "@/components/Footer/Footer";
import AboutHero from "@/components/AboutPage/AboutHero";
import AboutManifesto from "@/components/AboutPage/AboutManifesto";
import AboutServices from "@/components/AboutPage/AboutServices";
import AboutPhilosophy from "@/components/AboutPage/AboutPhilosophy";
import FoundersSection from "@/components/AboutPage/FoundersSection";
import AboutDualCTA from "@/components/AboutPage/AboutDualCTA";
import { SITE_URL } from "@/lib/site";
import styles from "@/components/AboutPage/AboutPage.module.scss";

export const metadata: Metadata = {
  title: "About Us — The Webza Way of Crafting",
  description:
    "Meet Webza, your remote-first, complete digital growth partner: our philosophy, what we do across branding, websites, marketing, AI automation, software and apps, and the three co-founders behind it.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: "About Us — The Webza Way of Crafting | Webza",
    description:
      "Meet Webza, your remote-first, complete digital growth partner: our philosophy, what we do across branding, websites, marketing, AI automation, software and apps, and the three co-founders behind it.",
    url: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <ContactModalProvider>
      <Navbar />
      <main id="main-content" className={styles.aboutPage}>
        <AboutHero />
        <AboutManifesto />
        <AboutServices />
        <AboutPhilosophy />
        <FoundersSection />
        <AboutDualCTA />
        <CTA />
        <Footer />
      </main>
    </ContactModalProvider>
  );
}
