import type { Metadata, Viewport } from "next";
import { Epilogue } from "next/font/google";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";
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
        url: "/og-image-1200x630.png",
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
    images: ["/og-image-1200x630.png"],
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Webza",
  description:
    "Digital creative studio specializing in web development, brand identity, and UI/UX design.",
  url: SITE_URL,
  telephone: "+91 98765 43210",
  email: CONTACT_EMAIL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kozhikode",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  sameAs: [
    "https://instagram.com",
    "https://behance.net",
    "https://linkedin.com",
    "https://dribbble.com",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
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
      </body>
    </html>
  );
}
