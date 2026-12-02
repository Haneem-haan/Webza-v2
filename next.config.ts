import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Google Tag Manager + Google Analytics 4 (incl. GTM preview / Tag Assistant).
const GOOGLE_TAG_SCRIPT =
  "https://www.googletagmanager.com https://*.googletagmanager.com https://tagassistant.google.com";
const GOOGLE_TAG_CONNECT =
  "https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com";
const GOOGLE_TAG_IMG =
  "https://*.google-analytics.com https://*.googletagmanager.com https://ssl.gstatic.com https://www.gstatic.com";

const cspDirectives = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${GOOGLE_TAG_SCRIPT}`,
  "style-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://tagassistant.google.com",
  `img-src 'self' https://res.cloudinary.com data: blob: ${GOOGLE_TAG_IMG}`,
  "media-src 'self'",
  "font-src 'self' https://fonts.gstatic.com",
  `connect-src 'self' ${GOOGLE_TAG_CONNECT}`,
  "frame-src https://www.googletagmanager.com https://tagassistant.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: cspDirectives },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ...(isDev
    ? []
    : [
        {
          key: "Strict-Transport-Security",
          value: "max-age=31536000; includeSubDomains",
        },
      ]),
];

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/videos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // RFC 8288 Link header advertising agent-friendly resources.
        source: "/",
        headers: [
          {
            key: "Link",
            value: [
              '</index.md>; rel="alternate"; type="text/markdown"',
              '</llms.txt>; rel="describedby"; type="text/plain"',
              '</.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"',
              '</sitemap.xml>; rel="sitemap"; type="application/xml"',
            ].join(", "),
          },
          // "/" returns HTML or Markdown depending on the Accept header.
          { key: "Vary", value: "Accept" },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/api/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Cache-Control", value: "no-store, max-age=0" },
        ],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          // Content negotiation: agents asking for Markdown get /index.md.
          source: "/",
          has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
          destination: "/index.md",
        },
        {
          source: "/.well-known/mcp/server-card.json",
          destination: "/mcp/server-card",
        },
      ],
      afterFiles: [
      {
        source: "/works",
        destination: "/work",
      },
      {
        source: "/projects",
        destination: "/work",
      },
      {
        source: "/works/:slug*",
        destination: "/work/:slug*",
      },
      {
        source: "/projects/:slug*",
        destination: "/work/:slug*",
      },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
