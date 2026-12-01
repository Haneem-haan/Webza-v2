import type { Metadata, Viewport } from "next";
import { Epilogue } from "next/font/google";
import SmoothScroll from "@/components/layout/SmoothScroll";
import WebMcpTools from "@/components/agents/WebMcpTools";
import { SITE_URL } from "@/lib/site";
import { SERVICES, SOCIAL_PROFILES, STUDIO } from "@/lib/siteInfo";
import "../styles/globals.scss";

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-epilogue",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Webza — Digital Creative Studio",
    template: "%s | Webza",
  },
  description:
    "Webza creates digital experiences, brands, and technology for ambitious businesses. Full-service web development, UI/UX design, and brand identity.",
  keywords: [
    "digital studio",
    "web development",
    "creative agency",
    "UI/UX design",
    "brand identity",
    "Next.js agency",
    "ecommerce",
    "modern websites",
  ],
  authors: [{ name: "Webza Studio", url: SITE_URL }],
  creator: "Webza",
  publisher: "Webza",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Webza — Digital Creative Studio",
    description:
      "Webza creates digital experiences, brands, and technology for ambitious businesses.",
    url: SITE_URL,
    siteName: "Webza",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/link-preview-og-1200x630.png",
        width: 1200,
        height: 630,
        alt: "Webza — Digital Creative Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Webza — Digital Creative Studio",
    description:
      "Webza creates digital experiences, brands, and technology for ambitious businesses.",
    images: ["/link-preview-og-1200x630.png"],
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const ORG_ID = `${SITE_URL}/#organization`;
const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;
const sameAs = Object.values(SOCIAL_PROFILES);

const postalAddress = {
  "@type": "PostalAddress",
  addressLocality: STUDIO.locality,
  addressRegion: STUDIO.region,
  addressCountry: STUDIO.country,
};

// Site-wide entities. Page-specific nodes (WebPage, Service, etc.) are emitted
// by the individual pages and reference these by @id.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: STUDIO.name,
      alternateName: ["Webza Infotech", "Webza Studio"],
      description: STUDIO.summary,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/android-chrome-512x512.png`,
        width: 512,
        height: 512,
      },
      image: `${SITE_URL}/link-preview-og-1200x630.png`,
      email: STUDIO.email,
      telephone: STUDIO.telephone,
      address: postalAddress,
      founder: STUDIO.founders.map((founder) => ({
        "@type": "Person",
        name: founder.name,
        jobTitle: `Co-Founder — ${founder.role}`,
      })),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: STUDIO.email,
        telephone: STUDIO.telephone,
        url: `${SITE_URL}/contact`,
        sameAs: STUDIO.whatsapp,
        availableLanguage: ["English"],
      },
      knowsAbout: SERVICES.map((service) => service.name),
      sameAs,
    },
    {
      "@type": "ProfessionalService",
      "@id": LOCAL_BUSINESS_ID,
      name: STUDIO.name,
      description:
        "Digital creative studio specializing in web development, digital marketing strategies, creative design, and e-commerce solutions.",
      url: SITE_URL,
      image: `${SITE_URL}/link-preview-og-1200x630.png`,
      logo: `${SITE_URL}/android-chrome-512x512.png`,
      telephone: STUDIO.telephone,
      email: STUDIO.email,
      address: postalAddress,
      parentOrganization: { "@id": ORG_ID },
      sameAs,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Webza Digital Studio Services",
        itemListElement: SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@id": `${SITE_URL}/#service-${service.slug}` },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: STUDIO.name,
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={epilogue.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className={`${epilogue.variable} ${epilogue.className}`}>
        <a href="#main-content" className="skipToContent">
          Skip to main content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
        <WebMcpTools />
      </body>
    </html>
  );
}
