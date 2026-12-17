import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";

/**
 * Static, client-safe facts about the studio. Shared by llms.txt, the Markdown
 * homepage, the MCP server, the WebMCP browser tools and the JSON-LD data.
 */

export const STUDIO = {
  name: "Webza Infotech",
  tagline: "Complete Digital Growth Partner",
  summary:
    "Remote-first complete digital growth partner based in Kerala, India: branding & creative design, website development, digital marketing, AI automation, custom software and mobile apps, all under one roof.",
  url: SITE_URL,
  email: CONTACT_EMAIL,
  telephone: "+91 97782 38201",
  whatsapp: "https://wa.me/919778238201",
  region: "Kerala",
  country: "IN",
  location: "Remote-first team based in Kerala, India",
  /** Short public line for footer / contact page (no physical office). */
  workMode: "Remote-first · Working with clients worldwide",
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
  linkedin: "https://www.linkedin.com/company/webza-infotech/",
  googleBusiness: "https://www.google.com/search?kgmid=/g/11w8fx4wkc",
} as const;

export interface ServiceCategory {
  slug: string;
  number: string;
  name: string;
  /** Short label for compact UI such as the footer and nav chips. */
  shortName: string;
  /** One short line for compact cards (home page bento). */
  summary: string;
  description: string;
  items: readonly string[];
}

export const SERVICES_INTRO = {
  title: "Complete Digital Solutions. From Brand Creation to Business Growth.",
  lead: "We help businesses build, launch, automate and grow with complete digital solutions under one roof.",
} as const;

export const SERVICES_CLOSING = {
  title: "Your Complete Digital Growth Partner.",
  body: "From building your brand identity to developing powerful digital platforms, driving targeted traffic and automating business operations, Webza Infotech brings everything together to accelerate your business growth.",
  motto: "One Team. Every Digital Solution. Complete Business Growth.",
} as const;

export const SERVICES: readonly ServiceCategory[] = [
  {
    slug: "branding-creative-design",
    number: "01",
    name: "Branding & Creative Design",
    shortName: "Branding & Design",
    summary: "Logos, brand kits and creatives that make you memorable.",
    description:
      "Brand identities and creative assets that make your business recognisable, consistent and memorable everywhere it shows up.",
    items: [
      "Logo Design & Brand Identity",
      "Brand Guidelines & Brand Kit",
      "Colour Palette & Typography",
      "Business Stationery Design",
      "Social Media Creatives & Posters",
      "Brochures, Flyers & Marketing Collaterals",
      "Packaging & Promotional Designs",
    ],
  },
  {
    slug: "website-development",
    number: "02",
    name: "Website Development",
    shortName: "Website Development",
    summary: "Fast, responsive websites and online stores that convert.",
    description:
      "Fast, responsive websites and online stores built to look sharp, load quickly and turn visitors into customers.",
    items: [
      "Business & Corporate Websites",
      "Dynamic Website Development",
      "E-commerce Website Development",
      "WordPress & Shopify Development",
      "Custom Website Development",
      "Landing Page Development",
      "Website Maintenance & Support",
    ],
  },
  {
    slug: "digital-marketing-growth",
    number: "03",
    name: "Digital Marketing & Growth",
    shortName: "Digital Marketing",
    summary: "SEO, social media and ads that bring the right customers.",
    description:
      "SEO, social media and paid campaigns that bring the right people to your business and measure every result.",
    items: [
      "Search Engine Optimization (SEO)",
      "Local SEO & Technical SEO",
      "AI Search Optimization (AEO & GEO)",
      "Social Media Marketing & Management",
      "Performance Marketing",
      "Meta Ads (Facebook & Instagram)",
      "Google Ads & YouTube Ads",
      "LinkedIn Advertising",
      "Lead Generation & Conversion Optimization",
      "Analytics & Conversion Tracking",
      "Content Strategy & Marketing",
    ],
  },
  {
    slug: "ai-automation",
    number: "04",
    name: "AI Automation & Integration",
    shortName: "AI Automation",
    summary: "Chatbots, WhatsApp and workflows that work for you 24/7.",
    description:
      "AI chatbots, WhatsApp flows and automated workflows that save time, answer customers instantly and cut manual work.",
    items: [
      "AI-Powered Business Automation",
      "Workflow Automation",
      "AI Chatbots & Virtual Assistants",
      "WhatsApp Automation",
      "CRM & Lead Management Automation",
      "AI Tool Integration",
      "Business Process Automation",
    ],
  },
  {
    slug: "custom-software",
    number: "05",
    name: "Custom Software & Dashboard Development",
    shortName: "Software & Dashboards",
    summary: "CRMs, dashboards and systems built around your business.",
    description:
      "Custom software, CRMs and dashboards built around how your business actually runs, so your team works from one clear system.",
    items: [
      "Custom Software Development",
      "Business Management Systems",
      "Custom Admin Dashboards",
      "CRM & ERP Solutions",
      "Data Analytics Dashboards",
      "API Development & Integration",
    ],
  },
  {
    slug: "mobile-app-development",
    number: "06",
    name: "Mobile App Development",
    shortName: "Mobile Apps",
    summary: "Android, iOS and cross-platform apps your customers love.",
    description:
      "Android, iOS and cross-platform apps that put your business in your customers' pockets.",
    items: [
      "Android Application Development",
      "iOS Application Development",
      "Cross-Platform App Development",
      "Business & E-commerce Apps",
      "Custom Mobile App Solutions",
      "App Maintenance & Support",
    ],
  },
];

export const KEY_PAGES = [
  {
    path: "/",
    name: "Home",
    description:
      "Overview of Webza's services, featured work, workflow process, and client testimonials.",
  },
  {
    path: "/services",
    name: "Services",
    description:
      "All six service areas in detail: branding & creative design, website development, digital marketing & growth, AI automation, custom software & dashboards, and mobile apps.",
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
      "Filterable portfolio and case studies across branding, websites, e-commerce and digital products.",
  },
  {
    path: "/digital-marketing-agency-kochi",
    name: "Digital Marketing Agency in Kochi",
    description:
      "SEO, Google Maps ranking, Instagram and Meta ads, websites and branding for businesses in Kochi and Ernakulam.",
  },
  {
    path: "/blog",
    name: "Blog",
    description:
      "Practical guides on digital marketing, SEO, website costs and Google Business Profile for businesses in Kerala.",
  },
  {
    path: "/contact",
    name: "Contact",
    description:
      "Email, phone and WhatsApp details, plus a project inquiry form.",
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

