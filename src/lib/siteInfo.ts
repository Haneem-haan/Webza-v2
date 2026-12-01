import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";

/**
 * Static, client-safe facts about the studio. Shared by llms.txt, the Markdown
 * homepage, the MCP server, the WebMCP browser tools and the JSON-LD data.
 */

export const STUDIO = {
  name: "Webza",
  tagline: "Digital Creative Studio",
  summary:
    "Digital creative studio in Kozhikode, Kerala, India building websites, digital marketing strategies, brand identity & creative design, and e-commerce platforms for ambitious businesses.",
  url: SITE_URL,
  email: CONTACT_EMAIL,
  telephone: "+91 97782 38201",
  whatsapp: "https://wa.me/919778238201",
  locality: "Kozhikode",
  region: "Kerala",
  country: "IN",
  location: "Kozhikode, Kerala, India",
  founders: [
    { name: "Haneem", role: "Full-Stack Engineering, Tech & AI Solutions" },
    { name: "Fazih", role: "Creative Direction, Brand Strategy & UI/UX" },
    { name: "Sarin", role: "Product Strategy, Client Partnerships & Growth" },
  ],
} as const;

/** Official profiles, used for JSON-LD sameAs and the footer social links. */
export const SOCIAL_PROFILES = {
  instagram: "https://www.instagram.com/webza_infotech/",
  facebook: "https://www.facebook.com/profile.php?id=61564452133279",
  googleBusiness: "https://www.google.com/search?kgmid=/g/11w8fx4wkc",
} as const;

export const SERVICES = [
  {
    slug: "web-development",
    name: "Web Development",
    description:
      "Fast, responsive websites that deliver results and create meaningful digital experiences.",
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing Strategies",
    description:
      "Data-driven marketing strategies that help ambitious brands reach the right audience and grow.",
  },
  {
    slug: "creative-design",
    name: "Creative Design Service",
    description:
      "Visual identities and creative experiences designed to make your brand stand out.",
  },
  {
    slug: "e-commerce",
    name: "E-Commerce",
    description:
      "Conversion-focused digital storefronts designed for modern brands.",
  },
] as const;

export const KEY_PAGES = [
  {
    path: "/",
    name: "Home",
    description:
      "Overview of Webza's studio services, featured work, workflow process, and client testimonials.",
  },
  {
    path: "/about",
    name: "About Us",
    description:
      "Studio philosophy, engineering & design approach, and co-founder profiles.",
  },
  {
    path: "/work",
    name: "Selected Work",
    description:
      "Filterable portfolio and case studies across web development, branding, and e-commerce.",
  },
  {
    path: "/contact",
    name: "Contact",
    description:
      "Email, phone and location details, plus a project inquiry form.",
  },
  {
    path: "/privacy-policy",
    name: "Privacy Policy",
    description: "Privacy practices and contact disclosures.",
  },
  {
    path: "/terms",
    name: "Terms of Service",
    description: "Terms governing website use and studio engagements.",
  },
] as const;

