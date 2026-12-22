import type { CaseStudy, CaseStudyVisual } from "@/types/project";

/*
 * Long-form client case studies shown at /work/[slug].
 *
 * Content lives in code (reviewed and versioned with the site) so these pages
 * never depend on the database being reachable. Projects added through the
 * admin dashboard still appear on /work with the simpler project layout.
 *
 * Numbers in `numbers` are facts each brand states on its own website, not
 * claims about results Webza produced.
 */

const shot = (
  slug: string,
  file: string,
  alt: string,
  kind: CaseStudyVisual["kind"] = "desktop"
): CaseStudyVisual => ({
  src: `/images/work/${slug}/${file}.webp`,
  alt,
  kind,
});

const SUKHA = "sukha-soothika";
const HONEST = "honest-properties";
const LAL = "lalfresh";
const ARABIAN = "arabian-palace";
const JIHRD = "jihrd";
const PRIME = "prime-properties";
const PRINT = "printstore";
const KAD = "kad-solution";

export const CASE_STUDIES: readonly CaseStudy[] = [
  /* ---------------------------------------------------------------- */
  {
    slug: SUKHA,
    client: "Sukha Soothika",
    subtitle: "A calm, trustworthy home online for Ayurvedic care of mother and baby.",
    summary:
      "Website for an Ayurveda clinic in Pathanamthitta that specialises in Prasava Raksha, traditional postnatal care for new mothers.",
    industry: "Healthcare · Ayurveda",
    location: "Pathanamthitta, Kerala",
    services: ["website-development", "digital-marketing-growth"],
    deliverables: [
      "Website design & development",
      "Content structure & copy flow",
      "Appointment & WhatsApp enquiries",
      "Local SEO foundations",
    ],
    year: "2026",
    status: "Live",
    liveUrl: "https://sukhasoothika.in/",
    accent: "#1d4026",
    accentInk: "#fdf8ec",
    cover: shot(SUKHA, "desktop-0", "Sukha Soothika homepage with a mother holding her baby and the headline Personalized Ayurvedic Postnatal Care"),
    heroPhone: shot(SUKHA, "mobile-0", "Sukha Soothika homepage on a phone", "mobile"),
    intro:
      "Sukha Soothika is an Ayurveda clinic in Pathanamthitta that cares for women through pregnancy and after childbirth. New mothers and their families needed a place to understand the treatment, trust the doctor and book a visit without a single phone call of guesswork.",
    chapters: [
      {
        eyebrow: "The challenge",
        title: "Explaining a traditional treatment to a modern family.",
        body: [
          "Prasava Raksha is well known in Kerala, but most young parents search for it on their phone, late at night, with a newborn in their arms. They want to know three things: is it safe, who will treat me, and what happens next.",
          "The clinic's old presence answered none of these clearly. Our job was to turn a deeply personal service into a website that feels as gentle as the care itself.",
        ],
        blocks: [
          { type: "wide", visual: shot(SUKHA, "desktop-1", "About section introducing the clinic, the treatments and Dr. Anjali Raju") },
        ],
      },
      {
        eyebrow: "The approach",
        title: "A soft palette, a clear path and the doctor up front.",
        body: [
          "We built the brand around warm cream, deep herbal green and real photography of mothers and babies. Nothing clinical, nothing loud.",
          "The page walks a visitor through the care in four simple steps, from the first consultation to follow-up support, and puts the supervising BAMS doctor right where trust is decided.",
        ],
        blocks: [
          {
            type: "pair",
            visuals: [
              shot(SUKHA, "desktop-2", "Four-step approach to Ayurvedic postnatal care"),
              shot(SUKHA, "desktop-4", "Antenatal and Panchakarma treatment cards"),
            ],
          },
        ],
      },
      {
        eyebrow: "Mobile first",
        title: "Designed for one hand and a sleeping baby.",
        body: [
          "Almost every visit comes from a phone. Every section stacks cleanly, text stays readable without zooming, and a WhatsApp button is always one tap away for a quick question.",
        ],
        blocks: [
          {
            type: "phones",
            visuals: [
              shot(SUKHA, "mobile-0", "Mobile homepage hero", "mobile"),
              shot(SUKHA, "mobile-2", "Mobile treatment steps", "mobile"),
              shot(SUKHA, "mobile-3", "Mobile services list", "mobile"),
            ],
          },
        ],
      },
      {
        eyebrow: "Built to be found",
        title: "Answering the questions mothers actually ask.",
        body: [
          "Real patient stories and a plain-language FAQ answer the common worries before anyone has to ask. Each page is structured for local search, so a family looking for postnatal care in Pathanamthitta finds the clinic first.",
        ],
        blocks: [
          {
            type: "pair",
            visuals: [
              shot(SUKHA, "desktop-5", "Wellness therapies and patient experiences"),
              shot(SUKHA, "desktop-6", "Frequently asked questions about Prasava Raksha"),
            ],
          },
        ],
      },
    ],
    pullQuote: {
      text: "Personalized Ayurvedic postnatal care for mother and baby.",
      source: "The promise we led the homepage with",
    },
    numbers: [
      { value: "4", label: "Step care journey, explained simply" },
      { value: "1 yr", label: "Free doctor consultation after treatment" },
      { value: "5+", label: "Years of clinical experience behind every plan" },
    ],
    faqs: [
      {
        question: "What did Webza build for Sukha Soothika?",
        answer:
          "We designed and developed the clinic's website: the visual style, page structure, content flow, appointment and WhatsApp enquiry paths, and the local SEO setup.",
      },
      {
        question: "Who is the website designed for?",
        answer:
          "Expecting and new mothers and their families in and around Pathanamthitta who want to understand Ayurvedic postnatal care and book a consultation.",
      },
      {
        question: "Does the website work well on phones?",
        answer:
          "Yes. It was designed mobile first, with readable text, stacked sections and a WhatsApp button that is always within reach.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: HONEST,
    client: "Honest Properties",
    subtitle: "Real estate that lives up to its name, online as much as offline.",
    summary:
      "Website for a K-RERA registered real estate agency in Thiruvalla that helps people buy, sell and lease property across Pathanamthitta, Kottayam and Alappuzha.",
    industry: "Real Estate",
    location: "Thiruvalla, Kerala",
    services: ["website-development", "digital-marketing-growth"],
    deliverables: [
      "Website design & development",
      "Property listing pages",
      "Blog for property guides",
      "Lead capture via call & WhatsApp",
      "Local SEO foundations",
    ],
    year: "2026",
    status: "Live",
    liveUrl: "https://honestpropertieskerala.com/",
    accent: "#e8f243",
    accentInk: "#142611",
    cover: shot(HONEST, "desktop-0", "Honest Properties homepage with the headline Trusted Real Estate Agent In Thiruvalla"),
    heroPhone: shot(HONEST, "mobile-0", "Honest Properties homepage on a phone", "mobile"),
    intro:
      "Honest Properties has helped families in central Travancore buy, sell and lease land and homes since 2010. Their business runs on reputation, and the website had to carry that same reputation to people who have never met them, including NRIs buying back home from abroad.",
    chapters: [
      {
        eyebrow: "The challenge",
        title: "In property, trust comes before the listing.",
        body: [
          "Buying land is often the biggest decision a family makes. Visitors arrive cautious, comparing agents and checking credentials before they look at a single plot.",
          "So the website had to prove three things in seconds: the agency is registered, it has a long track record, and it handles the paperwork properly.",
        ],
        blocks: [
          { type: "wide", visual: shot(HONEST, "desktop-1", "Track record in numbers: years of experience, happy clients and deals") },
        ],
      },
      {
        eyebrow: "The approach",
        title: "Proof first, properties next, paperwork made simple.",
        body: [
          "We placed the K-RERA registration and track record right in the opening screen, then let the properties do the talking with clear price, size and location details.",
          "Services are grouped the way a buyer thinks: buying and selling, legal documentation, and loan and utility support, all in one place.",
        ],
        blocks: [
          {
            type: "pair",
            visuals: [
              shot(HONEST, "desktop-3", "Featured property card with price, rooms and area"),
              shot(HONEST, "desktop-4", "Complete real estate services across three districts"),
            ],
          },
        ],
      },
      {
        eyebrow: "Mobile first",
        title: "Every listing, one tap from a call.",
        body: [
          "Most enquiries happen on the move. On a phone the listings stay easy to scan, and calling or messaging the team never takes more than a tap.",
        ],
        blocks: [
          {
            type: "phones",
            visuals: [
              shot(HONEST, "mobile-0", "Mobile homepage hero", "mobile"),
              shot(HONEST, "mobile-2", "Mobile property listing", "mobile"),
              shot(HONEST, "mobile-4", "Mobile services list", "mobile"),
            ],
          },
        ],
      },
      {
        eyebrow: "Built to be found",
        title: "Guides that bring buyers in through search.",
        body: [
          "A built-in blog lets the team publish plain-language property and legal guides, such as how to buy land in Thiruvalla. Each article brings in people searching for exactly that, and points them to a real conversation.",
        ],
        blocks: [
          {
            type: "pair",
            visuals: [
              shot(HONEST, "desktop-6", "Property insights and legal guidance blog"),
              shot(HONEST, "desktop-7", "Closing call to action and contact details"),
            ],
          },
        ],
      },
    ],
    pullQuote: {
      text: "Safe. Transparent. Trusted real estate services.",
      source: "The line the whole site is built around",
    },
    numbers: [
      { value: "15+", label: "Years serving Thiruvalla and nearby" },
      { value: "100+", label: "Successful property deals" },
      { value: "3", label: "Districts covered in Kerala" },
    ],
    faqs: [
      {
        question: "What did Webza build for Honest Properties?",
        answer:
          "We designed and developed their website, including property listing pages, a blog for property and legal guides, call and WhatsApp lead capture, and the local SEO setup.",
      },
      {
        question: "Who uses the website?",
        answer:
          "People looking to buy, sell or lease land, houses, flats and commercial property in Pathanamthitta, Kottayam and Alappuzha, including NRIs buying from abroad.",
      },
      {
        question: "Can the team add new properties and articles themselves?",
        answer:
          "Yes. New listings and blog posts can be published by the Honest Properties team without touching code.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: LAL,
    client: "Lalfresh",
    subtitle: "Freshly ground Kerala spices, with a website as honest as the product.",
    summary:
      "Website for Lalfresh, an MSME-certified spice and flour mill in Pathanamthitta making preservative-free powders for families in Kerala and NRIs abroad.",
    industry: "Food & FMCG",
    location: "Pathanamthitta, Kerala",
    services: ["website-development", "digital-marketing-growth"],
    deliverables: [
      "Website design & development",
      "Product showcase in English & Malayalam",
      "Order & bulk enquiry flow",
      "Local SEO foundations",
    ],
    year: "2025",
    status: "Live",
    liveUrl: "https://lalfresh.com/",
    accent: "#fcc81c",
    accentInk: "#15200f",
    cover: shot(LAL, "desktop-0", "Lalfresh homepage with spices and the headline The Best Spices in Kerala"),
    heroPhone: shot(LAL, "mobile-0", "Lalfresh homepage on a phone", "mobile"),
    intro:
      "Lalfresh grinds spices and flours in its own mills, every spice in a separate machine, with no preservatives. Families across Kerala and NRIs abroad already trusted the taste. The website needed to show why, and make ordering easy.",
    chapters: [
      {
        eyebrow: "The challenge",
        title: "Every brand says pure. Lalfresh can prove it.",
        body: [
          "The spice shelf is crowded and every pack promises purity. What sets Lalfresh apart is real: its own mills, sun-drying, separate machines for each spice and MSME certification.",
          "The website had to make those facts feel tangible, not like another slogan.",
        ],
        blocks: [
          { type: "wide", visual: shot(LAL, "desktop-1", "About Lalfresh with satisfied clients and MSME certification") },
        ],
      },
      {
        eyebrow: "The approach",
        title: "Rich, earthy and bilingual.",
        body: [
          "We paired deep forest green with turmeric yellow and close-up photography of the spices themselves. Every product carries its Malayalam name, the way it is asked for in a Kerala kitchen.",
          "The process, from farm to mill to pack, is shown in four clear steps so the quality story is easy to follow.",
        ],
        blocks: [
          {
            type: "pair",
            visuals: [
              shot(LAL, "desktop-2", "Signature products with English and Malayalam names"),
              shot(LAL, "desktop-5", "Four-step hygienic processing story"),
            ],
          },
        ],
      },
      {
        eyebrow: "Mobile first",
        title: "Shop the shelf from a phone.",
        body: [
          "Product cards stay big and readable on small screens, and ordering or a quick WhatsApp question is always a tap away, wherever in the world the customer is.",
        ],
        blocks: [
          {
            type: "phones",
            visuals: [
              shot(LAL, "mobile-0", "Mobile homepage hero", "mobile"),
              shot(LAL, "mobile-2", "Mobile product cards in Malayalam", "mobile"),
              shot(LAL, "mobile-4", "Mobile quality and packing details", "mobile"),
            ],
          },
        ],
      },
      {
        eyebrow: "Built to be found",
        title: "From a search to the spice rack.",
        body: [
          "Pages are structured around what people search, like the best spices in Kerala, and close with clear routes for both home orders and bulk enquiries.",
        ],
        blocks: [
          {
            type: "pair",
            visuals: [
              shot(LAL, "desktop-4", "Bringing the best spices in Kerala to every home"),
              shot(LAL, "desktop-7", "Order now and bulk order call to action"),
            ],
          },
        ],
      },
    ],
    pullQuote: {
      text: "No shortcuts. No additives. Just honest, freshly ground quality.",
      source: "Lalfresh's promise, front and centre",
    },
    numbers: [
      { value: "50k+", label: "Satisfied customers" },
      { value: "100%", label: "Preservative-free products" },
      { value: "5+", label: "Years of sourcing and milling" },
    ],
    faqs: [
      {
        question: "What did Webza build for Lalfresh?",
        answer:
          "We designed and developed the Lalfresh website, including the bilingual product showcase, the processing story, the order and bulk enquiry flow, and the local SEO setup.",
      },
      {
        question: "Why are product names in Malayalam too?",
        answer:
          "Customers in Kerala ask for spices by their Malayalam names. Showing both makes the products instantly familiar to local families and NRIs alike.",
      },
      {
        question: "How do customers place an order?",
        answer:
          "Home orders and bulk enquiries go straight to the Lalfresh team by phone or WhatsApp, from a button that is never more than a scroll away.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: ARABIAN,
    client: "Arabian Palace",
    subtitle: "A grand venue for life's biggest days, now just as grand online.",
    summary:
      "Website for Arabian Palace Convention Centre in Chowwannur, Thrissur: AC and non-AC halls with 1,000+ seats for weddings, corporate events and celebrations.",
    industry: "Events & Hospitality",
    location: "Kunnamkulam, Thrissur",
    services: ["website-development", "digital-marketing-growth"],
    deliverables: [
      "Website design & development",
      "Halls & facilities showcase",
      "Booking enquiry flow",
      "Local SEO foundations",
    ],
    year: "2025",
    status: "Live",
    liveUrl: "https://arabianpalace.in/",
    accent: "#ff9437",
    accentInk: "#171717",
    cover: shot(ARABIAN, "desktop-0", "Arabian Palace homepage with the convention centre and a play button"),
    heroPhone: shot(ARABIAN, "mobile-0", "Arabian Palace homepage on a phone", "mobile"),
    intro:
      "Arabian Palace Convention Centre hosts weddings, conferences and family celebrations on the Kunnamkulam–Wadakkanchery road. Families choose a venue months ahead, often from a phone, and they want to see the halls before they ever visit.",
    chapters: [
      {
        eyebrow: "The challenge",
        title: "Selling a feeling before the first visit.",
        body: [
          "A wedding venue is chosen with the heart, then checked with the head: seats, parking, catering, air-conditioning, location.",
          "The website had to deliver both, the sense of occasion and the hard facts, without making anyone dig for them.",
        ],
        blocks: [
          { type: "wide", visual: shot(ARABIAN, "desktop-1", "About section with venue photos and key numbers") },
        ],
      },
      {
        eyebrow: "The approach",
        title: "Let the halls take the stage.",
        body: [
          "Large photography and video lead the way, with each hall presented by what it is best for: weddings, corporate events or birthdays, AC or non-AC.",
          "The practical reasons to choose the venue, from parking to the kitchen, are laid out as a simple numbered list.",
        ],
        blocks: [
          {
            type: "pair",
            visuals: [
              shot(ARABIAN, "desktop-3", "Jannah Lounge main hall and facilities"),
              shot(ARABIAN, "desktop-4", "Five reasons to choose the venue"),
            ],
          },
        ],
      },
      {
        eyebrow: "Mobile first",
        title: "Plan the big day from the sofa.",
        body: [
          "Families browse together on their phones. Halls, seating and facilities are easy to compare on a small screen, with a booking button always close by.",
        ],
        blocks: [
          {
            type: "phones",
            visuals: [
              shot(ARABIAN, "mobile-0", "Mobile homepage hero", "mobile"),
              shot(ARABIAN, "mobile-2", "Mobile hall cards", "mobile"),
              shot(ARABIAN, "mobile-3", "Mobile facilities gallery", "mobile"),
            ],
          },
        ],
      },
      {
        eyebrow: "Built to be found",
        title: "First in line for a Thrissur venue search.",
        body: [
          "Guest stories and a detailed FAQ answer the usual questions on capacity, location and booking. The pages are structured for local search, so couples looking for a convention centre near Thrissur and Kunnamkulam find Arabian Palace.",
        ],
        blocks: [
          {
            type: "pair",
            visuals: [
              shot(ARABIAN, "desktop-6", "Guest testimonials and frequently asked questions"),
              shot(ARABIAN, "desktop-7", "Ready to celebrate call to action"),
            ],
          },
        ],
      },
    ],
    pullQuote: {
      text: "Moments that matter deserve a venue that inspires.",
      source: "The idea behind every page",
    },
    numbers: [
      { value: "1,000+", label: "Seating capacity" },
      { value: "2", label: "Grand event halls, AC & non-AC" },
      { value: "5 lakh+", label: "Guests welcomed" },
    ],
    faqs: [
      {
        question: "What did Webza build for Arabian Palace?",
        answer:
          "We designed and developed the convention centre's website, including the halls and facilities showcase, gallery, booking enquiry flow and the local SEO setup.",
      },
      {
        question: "Who is the website for?",
        answer:
          "Families planning weddings and celebrations, and companies planning conferences, in and around Thrissur and Kunnamkulam.",
      },
      {
        question: "How do visitors book the venue?",
        answer:
          "Every page leads to a booking enquiry by phone, email or the contact form, so planning a visit takes only a moment.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: JIHRD,
    client: "JIHRD",
    subtitle: "One clear website for a workforce company that hires across borders.",
    summary:
      "Website for Jobin International Human Resources Development, the HR arm of the JIC Group, covering recruitment, HR outsourcing, compliance and facility management.",
    industry: "HR & Recruitment",
    location: "Changanacherry, Kerala",
    services: ["website-development"],
    deliverables: [
      "Website design & development",
      "Service structure & page flow",
      "Employer & candidate enquiry form",
      "Responsive layouts for every screen",
    ],
    year: "2026",
    status: "Live",
    liveUrl: "https://jihrd.in/",
    accent: "#6d2583",
    accentInk: "#ffffff",
    cover: shot(JIHRD, "desktop-0", "JIHRD homepage with the headline Empowering People, Powering Progress"),
    heroPhone: shot(JIHRD, "mobile-0", "JIHRD homepage on a phone", "mobile"),
    intro:
      "JIHRD supplies and manages people for companies across the Gulf, the United Kingdom and India. It speaks to two very different visitors: an employer who needs a team, and a professional looking for work overseas. The website had to make sense to both.",
    chapters: [
      {
        eyebrow: "The challenge",
        title: "Many services, two audiences, one front door.",
        body: [
          "Recruitment, payroll, labour compliance, transport, facility management: the company does a lot, and a long list can easily confuse a first-time visitor.",
          "The site needed to explain who JIHRD is and show its scale before asking anyone to get in touch.",
        ],
        blocks: [
          { type: "wide", visual: shot(JIHRD, "desktop-2", "About section with core staff, employees deployed and working hours") },
        ],
      },
      {
        eyebrow: "The approach",
        title: "Four service groups instead of a long list.",
        body: [
          "Everything the company offers sits in four plain groups: HR and administration, government relations, facility management, and transport and field operations.",
          "A confident purple, large type and real team photography carry the brand from the first screen to the last.",
        ],
        blocks: [
          {
            type: "pair",
            visuals: [
              shot(JIHRD, "desktop-3", "Four workforce service groups shown as cards"),
              shot(JIHRD, "desktop-5", "Reasons global businesses choose JIHRD, beside a world map"),
            ],
          },
        ],
      },
      {
        eyebrow: "On the phone",
        title: "The same story, one thumb-scroll long.",
        body: [
          "On a phone, the numbers and services stack into short, readable cards, so the page stays easy to follow on a small screen.",
        ],
        blocks: [
          {
            type: "phones",
            visuals: [
              shot(JIHRD, "mobile-0", "Mobile homepage hero", "mobile"),
              shot(JIHRD, "mobile-2", "Mobile company numbers", "mobile"),
              shot(JIHRD, "mobile-4", "Mobile workforce solutions section", "mobile"),
            ],
          },
        ],
      },
    ],
    pullQuote: {
      text: "The right people. At the right time.",
      source: "From the JIHRD website",
    },
    numbers: [
      { value: "9,000+", label: "Employees deployed" },
      { value: "130+", label: "Core staff" },
      { value: "2019", label: "Founded" },
    ],
    faqs: [
      {
        question: "What did Webza build for JIHRD?",
        answer:
          "We designed and developed the company website, including the service structure, company story, enquiry form and responsive layouts.",
      },
      {
        question: "Who is the website for?",
        answer:
          "Employers looking for skilled manpower and HR support, and professionals looking for opportunities overseas.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: PRIME,
    client: "Prime Properties",
    subtitle: "A black and gold home online for Ernakulam real estate.",
    summary:
      "Website for Prime Properties, an Ernakulam real estate agency that helps people buy, sell and rent homes, land, offices and warehouses.",
    industry: "Real Estate",
    location: "Edappally, Ernakulam",
    services: ["website-development"],
    deliverables: [
      "Website design & development",
      "Property category showcase",
      "Service & process pages",
      "Call and enquiry flow",
    ],
    year: "2026",
    status: "Live",
    liveUrl: "https://primepropertiesernakulam.com/",
    accent: "#c9a14a",
    accentInk: "#14110a",
    cover: shot(PRIME, "desktop-0", "Prime Properties homepage with the headline Find Your Dream Property in Ernakulam"),
    heroPhone: shot(PRIME, "mobile-0", "Prime Properties homepage on a phone", "mobile"),
    intro:
      "Prime Properties, founded by Antony Jofin, deals in everything from family flats to godowns and commercial buildings. The website brings that range together and gives it a premium look, without hiding the personal service behind it.",
    chapters: [
      {
        eyebrow: "The challenge",
        title: "One agency, very different buyers.",
        body: [
          "A family looking for its first flat and a company looking for a warehouse ask different questions. Both need to feel, quickly, that they have come to the right place.",
          "The design had to look premium and still feel approachable.",
        ],
        blocks: [
          { type: "wide", visual: shot(PRIME, "desktop-1", "Agency track record and About Prime Properties section") },
        ],
      },
      {
        eyebrow: "The approach",
        title: "Trust first, then a clear path to the deal.",
        body: [
          "Track record and reasons to choose the agency come early. After that, a four-step process shows what happens from the first requirement to the final registration.",
          "Services are split by what people are looking for: homes, commercial space, warehouses, land and loan support.",
        ],
        blocks: [
          {
            type: "pair",
            visuals: [
              shot(PRIME, "desktop-3", "Four-step work process from requirement to deal closure"),
              shot(PRIME, "desktop-4", "Six property services in a clean grid"),
            ],
          },
          { type: "wide", visual: shot(PRIME, "desktop-5", "Property types the agency deals with, from land to apartments") },
        ],
      },
      {
        eyebrow: "On the phone",
        title: "Premium on a small screen too.",
        body: [
          "The black and gold look carries over to mobile, with the headline and contact buttons on the very first screen.",
        ],
        blocks: [
          {
            type: "phones",
            visuals: [
              shot(PRIME, "mobile-0", "Mobile homepage hero", "mobile"),
              shot(PRIME, "mobile-1", "Mobile property categories", "mobile"),
              shot(PRIME, "mobile-5", "Mobile reasons to choose Prime Properties", "mobile"),
            ],
          },
        ],
      },
    ],
    numbers: [
      { value: "15+", label: "Years of experience" },
      { value: "350+", label: "Properties sold" },
      { value: "400+", label: "Satisfied clients" },
    ],
    faqs: [
      {
        question: "What did Webza build for Prime Properties?",
        answer:
          "We designed and developed the agency's website, including its service sections, property categories, work process and contact flow.",
      },
      {
        question: "What kind of properties does the website cover?",
        answer:
          "Houses, flats, villas, land, offices, shops, showrooms, godowns and commercial buildings across Ernakulam.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: PRINT,
    client: "Printstore",
    subtitle: "A bright online storefront for custom printing in Qatar.",
    summary:
      "Online store for Printstore Qatar, offering custom mugs, t-shirts, business cards, flyers, brochures and more.",
    industry: "Printing & E-commerce",
    location: "Qatar",
    services: ["website-development"],
    deliverables: [
      "Online store design & development",
      "Product categories & listings",
      "Quote request form",
      "Responsive layouts for every screen",
    ],
    year: "2026",
    status: "Live",
    liveUrl: "https://printstore.qa/",
    accent: "#ff7a1a",
    accentInk: "#1a0d02",
    cover: shot(PRINT, "desktop-0", "Printstore homepage with the headline Bring Your Ideas to Life with Custom Printing"),
    heroPhone: shot(PRINT, "mobile-0", "Printstore homepage on a phone", "mobile"),
    intro:
      "Printstore prints almost anything a business or a family might need, from a single mug to a stack of brochures. The website turns that wide range into a shop that is simple to browse and easy to ask for a quote from.",
    chapters: [
      {
        eyebrow: "The challenge",
        title: "A big catalogue that still feels simple.",
        body: [
          "Some visitors want one personalised gift. Others need stationery for a whole office. The store had to serve both without making either of them search.",
        ],
        blocks: [
          { type: "wide", visual: shot(PRINT, "desktop-1", "Premium product categories with badges, posters and flyers") },
        ],
      },
      {
        eyebrow: "The approach",
        title: "Categories up front, colour everywhere.",
        body: [
          "Shop categories stay open beside the main banner, so the first click already leads to a product. Bright, print-inspired colour gives the store its energy.",
          "For custom work, a quote button sits right in the opening screen.",
        ],
        blocks: [
          { type: "wide", visual: shot(PRINT, "desktop-4", "Printing features: offset quality, low minimums and faster delivery") },
        ],
      },
      {
        eyebrow: "On the phone",
        title: "A shop that fits in one hand.",
        body: [
          "On mobile, the cart, categories and quote button stay within easy reach, and products are shown large enough to judge at a glance.",
        ],
        blocks: [
          {
            type: "phones",
            visuals: [
              shot(PRINT, "mobile-0", "Mobile homepage hero", "mobile"),
              shot(PRINT, "mobile-2", "Mobile product showcase", "mobile"),
              shot(PRINT, "mobile-3", "Mobile product range with prices", "mobile"),
            ],
          },
        ],
      },
    ],
    numbers: [
      { value: "100+", label: "Brands in Qatar" },
      { value: "8", label: "Shop categories" },
      { value: "15", label: "Print products to request a quote for" },
    ],
    faqs: [
      {
        question: "What did Webza build for Printstore?",
        answer:
          "We designed and developed the online store, including product categories, listings, the quote request form and responsive layouts.",
      },
      {
        question: "What can customers order?",
        answer:
          "Mugs, pillows, t-shirts, puzzles, keychains, nameplates and corporate items, along with business cards, flyers, brochures and other print work.",
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: KAD,
    client: "KAD Solution",
    subtitle: "A bold, dark website for a creative agency with a lot to show.",
    summary:
      "Website for KAD Solution, a branding and digital marketing agency offering brand identity, websites, SEO and paid advertising.",
    industry: "Branding & Marketing",
    location: "India",
    services: ["website-development"],
    deliverables: [
      "Website design & development",
      "Service & portfolio showcase",
      "Process and pricing sections",
      "Responsive layouts for every screen",
    ],
    year: "2026",
    status: "Live",
    liveUrl: "https://kadsolution.in/",
    accent: "#109a94",
    accentInk: "#ffffff",
    cover: shot(KAD, "desktop-0", "KAD Solution homepage with a crystal award and a bold brand headline"),
    heroPhone: shot(KAD, "mobile-0", "KAD Solution homepage on a phone", "mobile"),
    intro:
      "An agency's own website is its first piece of work a client sees. KAD Solution needed one with enough personality to stand out, and enough structure to explain a full range of branding and marketing services.",
    chapters: [
      {
        eyebrow: "The challenge",
        title: "Show the creativity without losing the message.",
        body: [
          "Creative sites often look striking but leave visitors unsure what is on offer. This one had to do both jobs: make an impression, then explain the services clearly.",
        ],
        blocks: [
          { type: "wide", visual: shot(KAD, "desktop-1", "About section with the KAD team at work and key numbers") },
        ],
      },
      {
        eyebrow: "The approach",
        title: "Deep teal, strong type and a clear order.",
        body: [
          "A dark stage with teal highlights lets the work and the photography stand out. Large headings lead the eye from services to portfolio to process.",
          "Each service has its own card and its own next step, so visitors can go straight to what they need.",
        ],
        blocks: [
          {
            type: "pair",
            visuals: [
              shot(KAD, "desktop-2", "Branding and digital services shown as dark cards"),
              shot(KAD, "desktop-4", "Portfolio grid with logo, website and marketing work"),
            ],
          },
          { type: "wide", visual: shot(KAD, "desktop-7", "Three-step branding and digital growth process") },
        ],
      },
      {
        eyebrow: "On the phone",
        title: "Just as bold at 390 pixels.",
        body: [
          "The headline, contact button and phone number all sit on the first mobile screen, followed by service cards that are easy to tap.",
        ],
        blocks: [
          {
            type: "phones",
            visuals: [
              shot(KAD, "mobile-0", "Mobile homepage hero", "mobile"),
              shot(KAD, "mobile-1", "Mobile award and brand numbers", "mobile"),
              shot(KAD, "mobile-4", "Mobile services section", "mobile"),
            ],
          },
        ],
      },
    ],
    numbers: [
      { value: "90+", label: "Brands transformed" },
      { value: "100+", label: "Happy clients" },
      { value: "4.9", label: "Average client rating" },
    ],
    faqs: [
      {
        question: "What did Webza build for KAD Solution?",
        answer:
          "We designed and developed the agency's website, including its services, portfolio, process and pricing sections.",
      },
      {
        question: "Who is the website for?",
        answer:
          "Businesses looking for brand identity, a website, SEO or paid advertising from one team.",
      },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  const normalized = slug.toLowerCase().trim();
  return CASE_STUDIES.find((study) => study.slug === normalized);
}
