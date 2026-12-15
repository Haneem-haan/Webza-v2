import { SITE_URL } from "@/lib/site";
import { SERVICES } from "@/lib/siteInfo";

/** Stable JSON-LD @id for a service category, shared by every page. */
export function serviceId(slug: string): string {
  return `${SITE_URL}/#service-${slug}`;
}

/** Site-relative path of a service category's landing page. */
export function servicePath(slug: string): string {
  return `/services/${slug}`;
}

/** Public URL of a service category's landing page. */
export function serviceUrl(slug: string): string {
  return `${SITE_URL}${servicePath(slug)}`;
}

/** Where we work: Kerala first, then the rest of India and remote clients. */
export const AREA_SERVED = [
  { "@type": "State", name: "Kerala", containedInPlace: { "@type": "Country", name: "India" } },
  { "@type": "Country", name: "India" },
  "Worldwide",
];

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
    areaServed: AREA_SERVED,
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
