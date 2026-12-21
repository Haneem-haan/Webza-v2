import type { Metadata, Viewport } from "next";
import { Epilogue } from "next/font/google";
import { preload } from "react-dom";
import SmoothScroll from "@/components/layout/SmoothScroll";
import WebMcpTools from "@/components/agents/WebMcpTools";
import { SITE_URL } from "@/lib/site";
import { SERVICES, SOCIAL_PROFILES, STUDIO } from "@/lib/siteInfo";
import { AREA_SERVED } from "@/lib/serviceSchema";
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
    default: "Webza Infotech — Digital Marketing & Web Design Agency in Kerala",
    template: "%s | Webza Infotech",
  },
  description:
    "Webza Infotech is a digital marketing, branding and website development agency in Kerala. SEO, social media, ads, websites, e-commerce, AI automation, software and apps from one remote-first team.",
  keywords: [
    "digital marketing agency in Kerala",
    "marketing agency Kerala",
    "website development company in Kerala",
    "web design company Kerala",
    "branding agency Kerala",
    "SEO company Kerala",
    "digital agency Kerala",
    "remote digital agency",
    "branding and logo design",
    "website development",
    "e-commerce website development",
    "digital marketing",
    "SEO and AI search optimization",
    "AI automation",
    "WhatsApp automation",
    "custom software development",
    "CRM and dashboards",
    "mobile app development",
    "Webza Infotech",
  ],
  authors: [{ name: "Webza Studio", url: SITE_URL }],
  creator: "Webza Infotech",
  publisher: "Webza Infotech",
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
    title: "Webza Infotech — Digital Marketing & Web Design Agency in Kerala",
    description:
      "Digital marketing, branding, websites, AI automation, software and apps. One Kerala team for complete business growth.",
    url: SITE_URL,
    siteName: "Webza Infotech",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/link-preview-og-1200x630.png",
        width: 1200,
        height: 630,
        alt: "Webza Infotech — Digital Marketing & Web Agency in Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Webza Infotech — Digital Marketing & Web Design Agency in Kerala",
    description:
      "Digital marketing, branding, websites, AI automation, software and apps. One Kerala team for complete business growth.",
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

/** Google Tag Manager container. */
const GTM_ID = "GTM-5J3MSCXN";

const ORG_ID = `${SITE_URL}/#organization`;
const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;
const sameAs = Object.values(SOCIAL_PROFILES);

const postalAddress = {
  "@type": "PostalAddress",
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
      alternateName: ["Webza", "Webza Infotech Kerala"],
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
        "Complete digital growth partner offering branding & creative design, website development, digital marketing & growth, AI automation & integration, custom software & dashboards, and mobile app development.",
      url: SITE_URL,
      image: `${SITE_URL}/link-preview-og-1200x630.png`,
      logo: `${SITE_URL}/android-chrome-512x512.png`,
      telephone: STUDIO.telephone,
      email: STUDIO.email,
      address: postalAddress,
      areaServed: AREA_SERVED,
      parentOrganization: { "@id": ORG_ID },
      sameAs,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Webza Services",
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
      alternateName: ["Webza", "webzainfotech.in"],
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
  // next/font's automatic preload is not emitted in this build (its font
  // manifest comes out empty), so the Latin Epilogue file is preloaded by hand.
  // The file name is a content hash of Google's font and only changes with it.
  preload("/_next/static/media/5c9b804ec7dd51d9-s.p.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });

  return (
    <html lang="en" className={epilogue.variable}>
      <head>
        {/* Google Tag Manager */}
        {/* GTM is loaded after the page has loaded and gone idle, so its
            ~1 s of main-thread work no longer delays the first render. The
            gtm.js event is queued first, as in Google's standard snippet. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
(function(){
  function loadGtm(){
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
    document.head.appendChild(s);
  }
  function schedule(){
    if ('requestIdleCallback' in window) { requestIdleCallback(loadGtm, { timeout: 3000 }); }
    else { setTimeout(loadGtm, 1500); }
  }
  if (document.readyState === 'complete') { schedule(); }
  else { window.addEventListener('load', schedule, { once: true }); }
})();`,
          }}
        />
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
