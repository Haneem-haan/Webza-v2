import { SITE_URL } from "@/lib/site";
import { SERVICES } from "@/lib/siteInfo";

/** Stable JSON-LD @id for a service category, shared by every page. */
export function serviceId(slug: string): string {
  return `${SITE_URL}/#service-${slug}`;
}

/** Public URL of a service category on the services page. */
export function serviceUrl(slug: string): string {
  return `${SITE_URL}/services#${slug}`;
}

/** schema.org Service nodes, one per category, each listing its sub-services. */
export function buildServiceNodes() {
  const provider = { "@id": `${SITE_URL}/#organization` };

  return SERVICES.map((service) => ({
    "@type": "Service",
    "@id": serviceId(service.slug),
    name: service.name,
    serviceType: service.name,
    description: service.description,
    provider,
    areaServed: [{ "@type": "Country", name: "India" }, "Worldwide"],
    url: serviceUrl(service.slug),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.name,
      itemListElement: service.items.map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: item },
      })),
    },
  }));
}
