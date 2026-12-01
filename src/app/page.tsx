import Navbar from "@/components/layout/Navbar/Navbar";
import Hero from "@/components/home/Hero/Hero";
import Services from "@/components/Services/Services";
import Work from "@/components/Work/Work";
import CheckGridSection from "@/components/layout/CheckGridSection";
import About from "@/components/About/About";
import Process from "@/components/Process/Process";
import Testimonials from "@/components/Testimonials/Testimonials";
import CTA from "@/components/CTA/CTA";
import Footer from "@/components/Footer/Footer";
import ContactModalProvider from "@/components/layout/ContactModalProvider";
import { getPublishedProjectsSafe } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";
import { SERVICES, STUDIO } from "@/lib/siteInfo";

export const revalidate = 60;

function buildHomeJsonLd(projects: Awaited<ReturnType<typeof getPublishedProjectsSafe>>) {
  const orgRef = { "@id": `${SITE_URL}/#organization` };
  const services = SERVICES.map((service) => ({
    "@type": "Service",
    "@id": `${SITE_URL}/#service-${service.slug}`,
    name: service.name,
    serviceType: service.name,
    description: service.description,
    provider: orgRef,
    areaServed: { "@type": "Place", name: STUDIO.location },
    url: `${SITE_URL}/#services`,
  }));

  const featuredWork = (projects ?? []).slice(0, 12).map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "CreativeWork",
      name: project.title,
      url: `${SITE_URL}/work/${project.slug}`,
      ...(project.description ? { description: project.description } : {}),
      ...(project.category ? { genre: project.category } : {}),
      creator: orgRef,
    },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: `${STUDIO.name} — ${STUDIO.tagline}`,
        description: STUDIO.summary,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: orgRef,
        primaryImageOfPage: `${SITE_URL}/link-preview-og-1200x630.png`,
        inLanguage: "en",
        mainEntity: { "@id": `${SITE_URL}/#services-list` },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#services-list`,
        name: "Webza services",
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@id": service["@id"] },
        })),
      },
      ...services,
      ...(featuredWork.length > 0
        ? [
            {
              "@type": "ItemList",
              "@id": `${SITE_URL}/#featured-work`,
              name: "Selected work",
              itemListElement: featuredWork,
            },
          ]
        : []),
    ],
  };
}

export default async function Home() {
  const initialProjects = await getPublishedProjectsSafe();

  const jsonLd = buildHomeJsonLd(initialProjects);

  return (
    <ContactModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main-content">
        <Navbar />
        <Hero />
        <Services />
        <Work initialProjects={initialProjects} />

        {/* UNIFIED CHECK GRID: ABOUT + PROCESS */}
        <CheckGridSection>
          <About />
          <Process />
        </CheckGridSection>

        <Testimonials />
        <CTA />
        <Footer />
      </main>
    </ContactModalProvider>
  );
}
