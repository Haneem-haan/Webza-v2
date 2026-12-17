/**
 * Long-form landing page content for each service category (/services/[slug]).
 * Each page targets one search intent ("digital marketing agency in Kerala",
 * "website development company in Kerala" ...) with plain, honest copy.
 * Category names and item lists stay in siteInfo.ts (SERVICES).
 */

export interface ServiceStep {
  title: string;
  body: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePageContent {
  slug: string;
  /** <title> without the "| Webza Infotech" suffix. */
  seoTitle: string;
  metaDescription: string;
  /** Visible H1, carries the main keyword. */
  heading: string;
  /** Soft second line under the H1. */
  headingSoft: string;
  lead: string;
  intro: readonly string[];
  outcomesTitle: string;
  outcomes: readonly ServiceStep[];
  process: readonly ServiceStep[];
  pricingIntro: string;
  pricingFactors: readonly string[];
  faqs: readonly ServiceFaq[];
  /** Case study slugs from caseStudies.ts that show this service. */
  relatedWork: readonly string[];
  /** Other service slugs worth linking to. */
  relatedServices: readonly string[];
}

export const SERVICE_PAGES: readonly ServicePageContent[] = [
  {
    slug: "digital-marketing-growth",
    seoTitle: "Digital Marketing Agency in Kerala — SEO, Social Media & Ads",
    metaDescription:
      "Webza is a digital marketing agency in Kerala for SEO, local SEO, social media marketing, Meta and Google Ads, lead generation and analytics. Clear reports, real enquiries.",
    heading: "Digital marketing agency in Kerala",
    headingSoft: "SEO, social media and ads that bring real enquiries.",
    lead:
      "We help Kerala businesses get found on Google, stay visible on Instagram and turn ad spend into calls, WhatsApp messages and sales, with reporting you can actually read.",
    intro: [
      "Most businesses in Kerala don't need more posts or more ad spend. They need the right people to find them at the moment they are ready to buy: when someone searches \"best spice brand in Kerala\", \"plots for sale in Thiruvalla\" or \"restaurant near me\". Our digital marketing work starts there, with what your customers search for and where they spend time, and builds outwards.",
      "Because we also design and build websites, we fix the things that quietly waste marketing money: slow pages, unclear calls to action, missing tracking and forms that never reach anyone. Every campaign is measured against enquiries and sales, not likes.",
    ],
    outcomesTitle: "What you get",
    outcomes: [
      {
        title: "SEO & local SEO",
        body:
          "Keyword research for your district and industry, on-page fixes, technical SEO, Google Business Profile optimisation and content that answers what customers ask, so you show up in search and on Google Maps.",
      },
      {
        title: "AI search optimisation",
        body:
          "Structured data, clear answers and clean site architecture so ChatGPT, Gemini, Perplexity and Google's AI Overviews can understand and recommend your business.",
      },
      {
        title: "Social media marketing",
        body:
          "A content plan, on-brand creatives and reels for Instagram and Facebook, in English and Malayalam, built around what makes people message you, not just follow you.",
      },
      {
        title: "Performance ads",
        body:
          "Meta, Google, YouTube and LinkedIn campaigns with proper conversion tracking, landing pages and weekly optimisation, so you know your cost per lead and cost per sale.",
      },
    ],
    process: [
      { title: "Audit", body: "We review your website, Google presence, social accounts and competitors, and show you where enquiries are being lost." },
      { title: "Plan", body: "A 90-day plan with target keywords, channels, budget split and the numbers we will report on every month." },
      { title: "Launch", body: "Fixes go live, tracking is set up, content and campaigns start. You approve creatives before they are published." },
      { title: "Report & improve", body: "Monthly reports in plain language: traffic, rankings, leads and cost per lead, plus what we will change next." },
    ],
    pricingIntro:
      "Digital marketing is usually a monthly retainer plus your ad budget (paid directly to Meta or Google). What changes the price:",
    pricingFactors: [
      "Number of channels (SEO only, or SEO + social + ads)",
      "How competitive your industry and location are",
      "Content volume: posts, reels and blog articles per month",
      "Ad budget size and the number of campaigns to manage",
      "Whether your website needs fixes before marketing starts",
    ],
    faqs: [
      {
        question: "How long does SEO take to show results in Kerala?",
        answer:
          "Local searches with lower competition can improve within 6 to 12 weeks. Competitive, state-wide keywords usually take 4 to 6 months of steady work. Anyone promising first-page rankings in a few days is not being honest with you.",
      },
      {
        question: "Do you guarantee rankings or a number of leads?",
        answer:
          "No one controls Google, so we don't guarantee positions. We do commit to a clear plan, transparent reporting and measurable targets like traffic, enquiries and cost per lead.",
      },
      {
        question: "Can you run ads in Malayalam?",
        answer:
          "Yes. We write and design creatives in English, Malayalam or both, depending on who your customers are and where they are.",
      },
      {
        question: "Do you only work with businesses in Kerala?",
        answer:
          "We are a remote-first team based in Kerala and work with clients across India and abroad, but we know the Kerala market especially well, including Gulf audiences with family ties to Kerala.",
      },
      {
        question: "What do I need to get started?",
        answer:
          "Access to your website, Google Business Profile and social accounts, and a short call about your goals. We handle the audit and plan from there.",
      },
    ],
    relatedWork: ["honest-properties", "lalfresh"],
    relatedServices: ["website-development", "branding-creative-design", "ai-automation"],
  },
  {
    slug: "website-development",
    seoTitle: "Website Development Company in Kerala — Business & E-commerce Websites",
    metaDescription:
      "Webza builds fast, mobile-first business websites, e-commerce stores, WordPress and Shopify sites for brands in Kerala. SEO-ready from day one, with maintenance and support.",
    heading: "Website development company in Kerala",
    headingSoft: "Fast, mobile-first websites that turn visitors into customers.",
    lead:
      "From a five-page business website to a full online store, we design and build sites that load quickly, look sharp on every phone and are ready to rank on Google from launch.",
    intro: [
      "Most of your customers will see your website on a phone, often on a patchy mobile connection. So we design for that first: clear headlines, big tap targets, WhatsApp and call buttons where people expect them, and images that load fast. Then we make sure it looks just as good on a laptop.",
      "Every site we build is SEO-ready from day one: clean page structure, proper titles and descriptions, structured data, a sitemap and fast loading. You get a website that can be found, not just one that looks nice in a portfolio.",
    ],
    outcomesTitle: "What we build",
    outcomes: [
      {
        title: "Business & corporate websites",
        body:
          "Clear, credible sites for service businesses, clinics, real estate, manufacturers and professionals, with enquiry forms that actually reach your inbox and WhatsApp.",
      },
      {
        title: "E-commerce stores",
        body:
          "Online stores on Shopify, WordPress/WooCommerce or custom builds, with payment gateways, shipping rules and product pages designed to sell.",
      },
      {
        title: "Custom & dynamic websites",
        body:
          "Next.js and custom builds with admin dashboards, so your team can update listings, products, blogs and offers without calling a developer.",
      },
      {
        title: "Landing pages & maintenance",
        body:
          "High-converting landing pages for campaigns, plus ongoing updates, backups, security and hosting support after launch.",
      },
    ],
    process: [
      { title: "Discover", body: "We learn your business, customers and competitors, and agree on pages, features and goals." },
      { title: "Design", body: "Mobile-first page designs in your brand style. You review and request changes before any code is written." },
      { title: "Build", body: "Development, content entry, SEO setup, speed optimisation and testing on real phones and browsers." },
      { title: "Launch & support", body: "We go live, connect Google Search Console and analytics, train your team and stay on for support." },
    ],
    pricingIntro:
      "Website cost in Kerala varies a lot, from simple brochure sites to custom platforms. What drives the price:",
    pricingFactors: [
      "Number of pages and how much content we write for you",
      "Custom design vs. a template-based design",
      "E-commerce: number of products, payment and shipping setup",
      "Admin dashboard, booking or listing features",
      "Integrations: CRM, WhatsApp, payment gateways, APIs",
    ],
    faqs: [
      {
        question: "How long does it take to build a website?",
        answer:
          "A standard business website usually takes 2 to 4 weeks. E-commerce stores and custom platforms with dashboards take 4 to 10 weeks depending on features and how quickly content is ready.",
      },
      {
        question: "Will my website be mobile-friendly and SEO-ready?",
        answer:
          "Yes. Every site is designed mobile-first and launched with page titles, descriptions, structured data, a sitemap and Google Search Console set up.",
      },
      {
        question: "Can I update the website myself?",
        answer:
          "Yes. We build on WordPress, Shopify or a custom admin dashboard so you can edit text, images, products and blog posts yourself. We also train your team.",
      },
      {
        question: "Do you provide hosting and domain?",
        answer:
          "We can set up hosting and your domain for you, or deploy to hosting you already own. Either way the domain stays in your name.",
      },
      {
        question: "Do you redesign existing websites?",
        answer:
          "Yes. We can redesign an old or slow website while keeping your existing Google rankings safe with proper redirects.",
      },
    ],
    relatedWork: ["sukha-soothika", "honest-properties", "lalfresh", "arabian-palace"],
    relatedServices: ["digital-marketing-growth", "branding-creative-design", "custom-software"],
  },
  {
    slug: "branding-creative-design",
    seoTitle: "Branding Agency in Kerala — Logo Design, Brand Identity & Creatives",
    metaDescription:
      "Webza is a branding agency in Kerala for logo design, brand identity, brand guidelines, packaging, brochures and social media creatives that make your business memorable.",
    heading: "Branding agency in Kerala",
    headingSoft: "Logos, identities and creatives people remember.",
    lead:
      "We create brand identities that look consistent everywhere, from your logo and packaging to your Instagram grid and website, so customers recognise you instantly.",
    intro: [
      "A strong brand is more than a logo. It is the colours, type, tone of voice and visual style that make every touchpoint feel like the same business. Without that system, each new poster, post or brochure looks different, and customers struggle to remember you.",
      "We start with your story, customers and competitors, then design a complete identity and a simple brand kit your team (or any printer, developer or marketer) can follow. Everything is delivered in print-ready and digital formats.",
    ],
    outcomesTitle: "What you get",
    outcomes: [
      {
        title: "Logo & brand identity",
        body: "A distinctive logo with variations for dark and light backgrounds, favicons and social profile pictures.",
      },
      {
        title: "Brand guidelines & kit",
        body: "Colour palette, typography, logo usage rules and examples, in one document your whole team can use.",
      },
      {
        title: "Print & packaging",
        body: "Business cards, letterheads, brochures, flyers, labels and packaging designed to look premium on the shelf and in hand.",
      },
      {
        title: "Social media creatives",
        body: "Post and reel templates, festival creatives and campaign designs that keep your feed consistent and on-brand.",
      },
    ],
    process: [
      { title: "Discover", body: "A short workshop about your business, audience, competitors and the feeling your brand should carry." },
      { title: "Concepts", body: "Two or three logo and identity directions with clear reasoning, shown in real-world mockups." },
      { title: "Refine", body: "We develop the chosen direction with your feedback until it feels right." },
      { title: "Deliver", body: "Final files in every format, plus a brand guide and ready-to-use templates." },
    ],
    pricingIntro: "Branding projects range from a logo refresh to a full identity system. What affects the cost:",
    pricingFactors: [
      "Logo only, or a complete identity with guidelines",
      "Number of concepts and revision rounds",
      "Packaging and print items needed",
      "Social media template sets and campaign creatives",
      "Naming or tagline work, if required",
    ],
    faqs: [
      {
        question: "How long does a branding project take?",
        answer:
          "A logo and basic identity usually takes 2 to 3 weeks. A complete identity with guidelines, packaging and templates takes 4 to 6 weeks.",
      },
      {
        question: "Do I own the logo and design files?",
        answer: "Yes. Once the project is paid, you own the final designs and receive all source and export files.",
      },
      {
        question: "Can you refresh our existing logo instead of replacing it?",
        answer:
          "Yes. If your current logo has recognition, we can modernise it while keeping what customers already know.",
      },
      {
        question: "Do you design packaging and labels?",
        answer:
          "Yes. We design labels, boxes and pouches with print-ready files, and can coordinate with your printer.",
      },
    ],
    relatedWork: ["lalfresh", "arabian-palace"],
    relatedServices: ["website-development", "digital-marketing-growth", "mobile-app-development"],
  },
  {
    slug: "ai-automation",
    seoTitle: "AI Automation & WhatsApp Chatbots for Businesses in Kerala",
    metaDescription:
      "Webza builds AI chatbots, WhatsApp automation, CRM and lead management workflows that answer customers instantly, save hours of manual work and help Kerala businesses scale.",
    heading: "AI automation for businesses in Kerala",
    headingSoft: "Chatbots, WhatsApp and workflows that work 24/7.",
    lead:
      "We connect AI and automation to the tools you already use, so enquiries get answered instantly, leads never slip through, and your team spends less time on repetitive work.",
    intro: [
      "In Kerala, most customers reach businesses on WhatsApp first. When replies take hours, leads go cold. AI chatbots and WhatsApp automation can answer common questions, share prices and catalogues, book appointments and pass serious enquiries to your team, any time of day.",
      "Behind the scenes, workflow automation moves data between your website, forms, CRM, spreadsheets and email, so nobody has to copy and paste. We start with the tasks that eat most of your team's time and automate those first.",
    ],
    outcomesTitle: "What we automate",
    outcomes: [
      {
        title: "AI chatbots & assistants",
        body: "Website and WhatsApp assistants trained on your services, prices and FAQs, in English and Malayalam, that hand over to a human when needed.",
      },
      {
        title: "WhatsApp automation",
        body: "Auto-replies, catalogues, order and booking updates, reminders and broadcast campaigns through the official WhatsApp Business API.",
      },
      {
        title: "CRM & lead management",
        body: "Every enquiry from ads, website and WhatsApp captured in one place, assigned to your team, with automatic follow-ups.",
      },
      {
        title: "Workflow automation",
        body: "Invoices, reports, notifications and data entry automated across the tools you already use.",
      },
    ],
    process: [
      { title: "Map", body: "We map how enquiries and work flow through your business today and find the biggest time drains." },
      { title: "Design", body: "A simple automation plan with the tools, conversations and hand-off rules, approved by you." },
      { title: "Build & train", body: "We build the bots and workflows, train them on your information and test with real scenarios." },
      { title: "Monitor", body: "We review conversations and results, then improve answers and add automations over time." },
    ],
    pricingIntro: "Automation projects are priced on scope, with optional monthly support. What changes the cost:",
    pricingFactors: [
      "Number of channels: website, WhatsApp, Instagram",
      "How many workflows and integrations are needed",
      "AI model usage and message volume",
      "CRM setup or integration with an existing system",
      "Ongoing monitoring and improvement",
    ],
    faqs: [
      {
        question: "Can the chatbot reply in Malayalam?",
        answer: "Yes. We can set up assistants that understand and reply in Malayalam, English or both.",
      },
      {
        question: "Will customers know they are talking to a bot?",
        answer:
          "We recommend being transparent. The assistant handles common questions quickly and hands over to your team for anything it is unsure about.",
      },
      {
        question: "Do I need the WhatsApp Business API?",
        answer:
          "For automation at scale, yes. We help you apply and set it up through an official provider so your number stays compliant.",
      },
      {
        question: "Is my customer data safe?",
        answer:
          "We use reputable platforms, keep access limited and only connect the data each workflow needs. You stay the owner of your data.",
      },
    ],
    relatedWork: [],
    relatedServices: ["custom-software", "digital-marketing-growth", "website-development"],
  },
  {
    slug: "custom-software",
    seoTitle: "Custom Software Development in Kerala — CRM, ERP & Dashboards",
    metaDescription:
      "Webza develops custom software, CRMs, ERPs, admin dashboards and APIs for businesses in Kerala. Systems built around how your team works, not the other way round.",
    heading: "Custom software development in Kerala",
    headingSoft: "CRMs, dashboards and systems built around your business.",
    lead:
      "When spreadsheets and off-the-shelf tools stop keeping up, we build software that fits exactly how your business runs, so your whole team works from one clear system.",
    intro: [
      "Many growing businesses run on a mix of Excel sheets, WhatsApp groups and software that almost fits. Information gets lost between them, reports take days, and nobody has a clear picture. Custom software brings it into one place.",
      "We build web-based systems that work on any device: admin panels, booking and inventory tools, CRMs, reporting dashboards and integrations with the apps you already pay for. You get exactly the features you need, and nothing you don't.",
    ],
    outcomesTitle: "What we build",
    outcomes: [
      {
        title: "Business management systems",
        body: "Inventory, orders, bookings, staff and billing, managed from one secure web app.",
      },
      {
        title: "CRM & ERP solutions",
        body: "Custom CRMs and lightweight ERPs designed around your sales and operations process.",
      },
      {
        title: "Admin & analytics dashboards",
        body: "Live dashboards that pull data from your systems and show the numbers that matter at a glance.",
      },
      {
        title: "APIs & integrations",
        body: "APIs and connectors that link your website, apps, payment gateways and third-party tools.",
      },
    ],
    process: [
      { title: "Requirements", body: "We study your current process and write down exactly what the system must do." },
      { title: "Prototype", body: "Clickable screens so you can see and test the workflow before development starts." },
      { title: "Build in stages", body: "Development in short milestones, with a working version to review at each step." },
      { title: "Launch & support", body: "Data migration, team training, deployment and ongoing maintenance." },
    ],
    pricingIntro: "Custom software is quoted per project after a requirements session. Main cost factors:",
    pricingFactors: [
      "Number of modules and user roles",
      "Complexity of business rules and reports",
      "Integrations with other software and APIs",
      "Data migration from existing systems",
      "Hosting, security and maintenance needs",
    ],
    faqs: [
      {
        question: "Why custom software instead of an off-the-shelf tool?",
        answer:
          "Off-the-shelf tools are great when they fit. Custom software makes sense when you are paying for features you don't use, working around missing ones, or juggling several tools that don't talk to each other.",
      },
      {
        question: "Who owns the code?",
        answer: "You do. On completion you receive the source code and full access to your hosting and data.",
      },
      {
        question: "Can it work on mobile?",
        answer:
          "Yes. Our systems are web-based and responsive, so they work on phones, tablets and laptops. We can also build a companion mobile app.",
      },
      {
        question: "Do you provide support after launch?",
        answer: "Yes. We offer maintenance plans for updates, backups, security and new features.",
      },
    ],
    relatedWork: ["honest-properties"],
    relatedServices: ["ai-automation", "mobile-app-development", "website-development"],
  },
  {
    slug: "mobile-app-development",
    seoTitle: "Mobile App Development Company in Kerala — Android & iOS Apps",
    metaDescription:
      "Webza builds Android, iOS and cross-platform mobile apps for businesses in Kerala: e-commerce, booking and business apps, from design and development to Play Store and App Store launch.",
    heading: "Mobile app development in Kerala",
    headingSoft: "Android, iOS and cross-platform apps your customers love.",
    lead:
      "We design and build mobile apps that are simple to use, fast and reliable, and take care of everything from the first sketch to launch on the Play Store and App Store.",
    intro: [
      "An app is worth building when your customers use your service again and again: ordering, booking, tracking, learning or managing an account. Done well, it keeps your brand one tap away and lets you reach customers with notifications instead of paid ads.",
      "We build cross-platform apps that run on both Android and iOS from one codebase, which keeps cost and timelines sensible, and native apps when performance or device features demand it.",
    ],
    outcomesTitle: "What we build",
    outcomes: [
      { title: "Android & iOS apps", body: "Native and cross-platform apps with clean, intuitive interfaces." },
      { title: "E-commerce & business apps", body: "Shopping, ordering, booking and customer account apps connected to your store or system." },
      { title: "Custom app solutions", body: "Field staff, delivery, loyalty and internal team apps built for a specific job." },
      { title: "Maintenance & updates", body: "OS updates, bug fixes, new features and store compliance after launch." },
    ],
    process: [
      { title: "Scope", body: "We define the users, core features and what version one must do well." },
      { title: "Design", body: "User flows and screen designs, tested as a clickable prototype." },
      { title: "Develop", body: "App and backend development in milestones, with test builds on your phone." },
      { title: "Launch", body: "Store listings, submission to Google Play and the App Store, and post-launch support." },
    ],
    pricingIntro: "App cost depends mainly on features and platforms. What affects it:",
    pricingFactors: [
      "Android only, iOS only, or both",
      "Number of screens and features",
      "Backend, admin panel and integrations",
      "Payments, maps, notifications and other device features",
      "Ongoing maintenance and updates",
    ],
    faqs: [
      {
        question: "How long does it take to build an app?",
        answer:
          "A focused first version usually takes 8 to 14 weeks including design, development, testing and store approval. Larger apps are built in phases.",
      },
      {
        question: "Should I build for Android or iOS first?",
        answer:
          "In Kerala most users are on Android, but Gulf and premium audiences often use iPhones. Cross-platform development lets you launch on both at once.",
      },
      {
        question: "Do you publish the app to the stores?",
        answer: "Yes. We prepare store listings and handle submission to Google Play and the Apple App Store under your developer account.",
      },
      {
        question: "Do I need a website as well as an app?",
        answer:
          "Usually yes. The website helps people discover you on Google; the app serves customers who come back often. We can build both on the same backend.",
      },
    ],
    relatedWork: [],
    relatedServices: ["custom-software", "branding-creative-design", "ai-automation"],
  },
];

export function getServicePage(slug: string): ServicePageContent | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}
