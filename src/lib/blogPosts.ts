/**
 * Blog / Insights articles. Bodies use the Markdown subset rendered by
 * components/Blog/ArticleBody.tsx (## h2, ### h3, - list, 1. list, > callout,
 * **bold**, [link](/path)). Newest first.
 */

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** <title> without the "| Webza Infotech" suffix. */
  seoTitle: string;
  description: string;
  excerpt: string;
  category: string;
  /** ISO dates (YYYY-MM-DD). */
  published: string;
  updated: string;
  keywords: readonly string[];
  body: string;
  faqs: readonly BlogFaq[];
  /** Service slugs from siteInfo.ts to promote at the end. */
  relatedServices: readonly string[];
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "how-to-choose-a-digital-marketing-agency-in-kerala",
    title: "How to choose the right digital marketing agency in Kerala",
    seoTitle: "How to Choose the Best Digital Marketing Agency in Kerala (2026)",
    description:
      "A practical checklist for choosing a digital marketing agency in Kerala: questions to ask, red flags, pricing models and what good reporting looks like.",
    excerpt:
      "Every agency says it is the best. Here is a practical checklist to tell the difference before you sign a retainer.",
    category: "Digital Marketing",
    published: "2026-12-15",
    updated: "2026-12-15",
    keywords: [
      "best digital marketing agency in Kerala",
      "digital marketing agency Kerala",
      "marketing agency Kochi",
      "how to choose a marketing agency",
    ],
    body: `
Search "best digital marketing agency in Kerala" and you will find hundreds of agencies, every one of them claiming to be the best. Some are excellent. Some are one person with a Canva account. Most sit somewhere in between. The problem is that their websites all look similar, so it is hard to tell them apart before you have spent three months and a lot of money.

This guide is the checklist we would give a friend. It is written for business owners in Kerala, whether you run a clinic in Kozhikode, a real estate firm in Thiruvalla or a food brand selling across the Gulf.

## Start with your goal, not the agency

Before you talk to anyone, write down in one sentence what you want marketing to do. "More enquiries for villa plots in Pathanamthitta" is a goal. "Increase our social media presence" is not, because no one can tell you whether it worked.

A clear goal does two things. It lets you compare agencies on the same terms, and it immediately shows you which agencies are listening. A good agency will ask about your goal, your margins and your customers before talking about posts, reels or ad budgets.

## Six questions to ask every agency

1. **Can you show me work for a business like mine?** Ask for live websites, real campaigns and case studies, not only design mockups.
2. **What will you report on every month?** The answer should include enquiries, sales or cost per lead, not just reach and likes.
3. **Who will actually do the work?** Find out whether your account is handled in-house or passed to freelancers you never meet.
4. **Who owns the accounts?** Your Google Ads, Meta Business, Google Business Profile, domain and website should be in your name, with the agency added as a partner.
5. **What happens in the first 90 days?** A good answer is a specific plan: audit, fixes, tracking, then campaigns.
6. **How do we leave if it does not work?** Look for reasonable notice periods and a clean handover of files and access.

## Red flags to watch for

- **Guaranteed first-page rankings.** No one controls Google. Agencies that guarantee positions are either guessing or using tactics that can get your site penalised.
- **Follower and like targets as the main KPI.** Followers can be bought. Enquiries cannot.
- **Accounts created in the agency's name.** If they own your ad account or domain, leaving becomes painful.
- **No questions about your business.** If the proposal could be sent to any company, it probably was.
- **Very cheap packages with "everything included".** Thirty posts, SEO, ads and a website for a tiny monthly fee usually means templates and no strategy.

## Understand the pricing models

Most agencies in Kerala work in one of three ways:

- **Monthly retainer:** a fixed fee for an agreed scope, such as SEO, social media management and ad management. Your ad spend is paid separately, directly to Meta or Google.
- **Project fee:** for one-time work like a website, a brand identity or a campaign launch.
- **Performance-linked:** part of the fee depends on results. This can work for e-commerce, but make sure the tracking is agreed in writing first.

Whatever the model, ask for an itemised quote. You should know exactly what you are paying for each month.

## Why one team for website and marketing helps

Many businesses hire one company for the website, another for SEO and a freelancer for ads. When results are poor, each blames the others. Slow pages hurt ads, missing tracking hides what works, and forms that never reach anyone waste every rupee spent on traffic.

That is why we built Webza as a [complete digital growth partner](/services): branding, [website development](/services/website-development) and [digital marketing](/services/digital-marketing-growth) under one roof, so one team is responsible for the whole journey from first click to enquiry.

## What good reporting looks like

A useful monthly report fits on one or two pages and answers four questions:

- How many enquiries, calls, WhatsApp messages or sales came from each channel?
- What did each lead cost?
- What changed this month, and why?
- What will we do next month?

> If a report is twenty pages of charts but you still cannot answer "is this working?", ask for a simpler one. A good agency will be happy to give it to you.

## Local knowledge matters in Kerala

Kerala is a special market. Customers move between English and Malayalam, many buyers live in the Gulf, and local search ("near me", district names, Malayalam spellings) drives a large share of enquiries. An agency that understands this will plan content, ads and [Google Business Profile](/blog/google-business-profile-guide-for-kerala-businesses) work around it.

## A simple way to decide

Shortlist three agencies. Send each the same one-sentence goal and ask for a 90-day plan and an itemised quote. Compare how well they understood your business, how clear the plan is and whether the reporting answers the questions above. The best agency for you is the one that can explain exactly how it will reach your goal, and shows you honestly when it has.
`,
    faqs: [
      {
        question: "How much does a digital marketing agency cost in Kerala?",
        answer:
          "It depends on the channels and volume of work. Small businesses usually pay a monthly retainer for SEO, social media or ad management, plus their ad budget paid directly to Google or Meta. Always ask for an itemised quote.",
      },
      {
        question: "Should I choose a local agency in Kerala or a big national agency?",
        answer:
          "A local agency usually understands Malayalam audiences, Gulf buyers and district-level search better. What matters most is clear goals, honest reporting and real results for similar businesses.",
      },
      {
        question: "How long before digital marketing shows results?",
        answer:
          "Paid ads can bring enquiries within days. SEO usually takes 3 to 6 months for competitive searches. A good agency sets realistic monthly targets from the start.",
      },
    ],
    relatedServices: ["digital-marketing-growth", "website-development"],
  },
  {
    slug: "website-cost-in-kerala",
    title: "How much does a website cost in Kerala in 2026?",
    seoTitle: "Website Development Cost in Kerala (2026): Price Guide",
    description:
      "What a business website, e-commerce store or custom web app really costs in Kerala in 2026, what drives the price, and hidden costs to plan for.",
    excerpt:
      "From simple business sites to online stores and custom platforms: what you actually pay for, and how to avoid paying twice.",
    category: "Websites",
    published: "2026-12-15",
    updated: "2026-12-15",
    keywords: [
      "website cost in Kerala",
      "website development cost Kerala",
      "web design price Kerala",
      "e-commerce website cost India",
    ],
    body: `
"How much will a website cost?" is the first question almost every business owner asks us. The honest answer is that it depends on what the website needs to do. A five-page site for a clinic and an online store with 500 products are completely different projects.

This guide explains what drives the price, the typical ranges you will see in the Kerala market in 2026, and the costs people forget to budget for.

## The four types of website

### 1. Basic business website

A few pages (home, about, services, contact) with an enquiry form, WhatsApp button and Google Maps. Good for small service businesses that mainly need to look credible and be found on Google.

### 2. Dynamic business website

More pages, a blog, listings or a portfolio you can update yourself through an admin panel. Common for real estate, education, hospitals and growing service businesses.

### 3. E-commerce website

An online store with products, cart, payment gateway, shipping rules and order management, built on Shopify, WooCommerce or a custom platform.

### 4. Custom web application

Booking systems, customer portals, dashboards or anything with complex business logic. These are priced like [custom software](/services/custom-software), not like a website.

## Typical price ranges in Kerala (2026)

These are broad market ranges you will see from established agencies and experienced developers in Kerala. They are indicative, not a quote:

- **Basic business website:** roughly ₹15,000 to ₹40,000
- **Dynamic business website with admin panel:** roughly ₹40,000 to ₹1,20,000
- **E-commerce store:** roughly ₹60,000 to ₹2,50,000+
- **Custom web application:** usually ₹1,50,000 and above

> You will find quotes far below these ranges. They usually mean a template with your logo swapped in, no SEO setup and no support after launch. That can be fine for a very small budget, but know what you are buying.

## What drives the price

- **Design:** a custom design made for your brand costs more than adapting a template, but it is what makes you stand out.
- **Number of pages and content:** someone has to write and organise the text. If the agency writes it, that is real work.
- **Features:** booking, listings, multi-language (English and Malayalam), calculators, member logins and integrations all add time.
- **E-commerce setup:** number of products, variants, payment gateway, shipping zones and GST invoices.
- **SEO and speed:** proper titles, structured data, sitemaps and fast loading on mobile take effort, and they decide whether anyone finds the site.

## Costs people forget

- **Domain name:** renewed every year.
- **Hosting:** renewed every year; cheap shared hosting is often the reason sites are slow.
- **Business email:** if you want name@yourbusiness.com.
- **Maintenance:** updates, backups, security and small changes after launch.
- **Payment gateway fees:** a small percentage on every online payment.

Ask your developer to list all of these in the quote so there are no surprises in year two.

## Cheap now, expensive later

The most expensive website is the one you build twice. We regularly meet businesses whose first site was slow, could not be updated, was not mobile-friendly or was built in the developer's name. They end up paying for a new one within a year or two.

Before choosing on price alone, check:

1. Is the domain registered in your name?
2. Can you edit content yourself?
3. Is it fast and easy to use on a phone?
4. Are SEO basics (titles, descriptions, sitemap, Search Console) included?
5. What support do you get after launch, and at what cost?

## How to get an accurate quote

Write down what the website must do, the pages you need, a few websites you like, and whether you need online payments. Share that with two or three developers and compare itemised quotes, not just the total.

If you want a clear, itemised estimate, our [website development team](/services/website-development) can send one, usually within one working day. You can also see real examples in [our work](/work).
`,
    faqs: [
      {
        question: "What is the cheapest way to get a business website in Kerala?",
        answer:
          "A template-based basic website is the lowest-cost option. Make sure the domain is in your name, the site works well on mobile and basic SEO is included, or you may need to rebuild it later.",
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "A basic business website usually takes 2 to 4 weeks. E-commerce stores and custom platforms take 4 to 10 weeks, depending on features and how quickly content is ready.",
      },
      {
        question: "Is WordPress or Shopify better for an online store?",
        answer:
          "Shopify is simpler to run and maintain; WooCommerce on WordPress offers more flexibility and lower monthly fees. The right choice depends on your products, budget and who will manage the store.",
      },
    ],
    relatedServices: ["website-development", "digital-marketing-growth"],
  },
  {
    slug: "seo-for-small-businesses-in-kerala",
    title: "SEO for small businesses in Kerala: a practical guide",
    seoTitle: "SEO for Small Businesses in Kerala: A Practical 2026 Guide",
    description:
      "A plain-language SEO guide for Kerala businesses: local keywords, Google Business Profile, on-page basics, content, reviews and AI search, with a 90-day plan.",
    excerpt:
      "How Kerala businesses can show up on Google and in AI answers, without jargon, tricks or guaranteed rankings.",
    category: "SEO",
    published: "2026-12-15",
    updated: "2026-12-15",
    keywords: [
      "SEO Kerala",
      "SEO for small business Kerala",
      "local SEO Kerala",
      "SEO company Kerala",
    ],
    body: `
Search engine optimisation (SEO) is how your business shows up when someone in Kerala searches for what you sell. Done well, it brings a steady flow of enquiries without paying for every click. Done badly, it wastes months.

This guide covers what actually matters for a small or medium business in Kerala in 2026, in plain language.

## How people in Kerala search

Most searches happen on a phone, and many include a place: "dentist in Kakkanad", "plots for sale Thiruvalla", "catering service Kozhikode". Some are in Malayalam or in Manglish. Many come from Keralites in the Gulf looking for property, gifts or services back home.

So good SEO for Kerala starts with **local intent**: making sure Google understands what you do and where you do it.

## Step 1: Find the right keywords

List the services you sell and the places you serve. Combine them the way customers would search:

- service + district ("interior designer Thrissur")
- service + "near me"
- problem + solution ("how to sell land in Kerala from Dubai")
- brand-type questions ("best spice brand in Kerala")

Use Google's autocomplete and the "People also ask" box to find the exact phrases people use. Focus on searches that signal someone is ready to buy or enquire.

## Step 2: Fix the basics on your website

- **One clear page per service.** A single "Services" page cannot rank for six different searches. Give each main service its own page.
- **Titles and descriptions.** Every page needs a unique title with the main keyword and location, and a description that makes people want to click.
- **Headings that say what you do.** "Welcome to our website" tells Google nothing. "Real estate agent in Thiruvalla" does.
- **Speed and mobile.** Compress images and test on a real phone. Slow sites lose both rankings and customers.
- **Structured data.** Schema markup helps Google understand your business, services, reviews and FAQs.

## Step 3: Win on Google Maps

For local businesses, the map results often get more clicks than the websites below them. Your [Google Business Profile](/blog/google-business-profile-guide-for-kerala-businesses) is the single most important local SEO asset: complete every field, choose the right categories, add real photos and collect reviews.

## Step 4: Publish content that answers real questions

Every question a customer asks you on the phone is a potential article or FAQ. "How much does a website cost?", "What documents do I need to buy land in Kerala?", "Is our spice powder free from colour?" Write honest, useful answers. This builds trust and brings in people who are researching before they buy.

## Step 5: Earn links and mentions

Links from other relevant websites tell Google you are trusted. For Kerala businesses, good sources are:

- local directories and industry associations
- suppliers, partners and clients who can link to you
- local news, event and community websites
- business listings like JustDial, Sulekha and IndiaMART

Avoid buying bulk links. They can get a site penalised.

## Step 6: Prepare for AI search

More people now ask ChatGPT, Gemini or Google's AI Overviews instead of scrolling results. These tools prefer sites that state facts clearly: who you are, where you work, what you offer, prices or price factors, and direct answers to common questions. Clear structure, FAQs and schema help you get mentioned.

## A simple 90-day SEO plan

1. **Weeks 1–2:** keyword list, Google Business Profile cleanup, Search Console and analytics set up.
2. **Weeks 3–6:** fix titles, headings, speed and mobile issues; create one page per main service.
3. **Weeks 7–10:** publish 3 to 4 helpful articles; start asking every happy customer for a Google review.
4. **Weeks 11–13:** build a few quality local links; review what is ranking and double down.

> SEO is not a one-time task. The businesses that win are the ones that keep improving a little every month.

## Do it yourself or hire help?

You can do a lot of this yourself with time and patience. If you would rather focus on running your business, our [SEO and digital marketing team](/services/digital-marketing-growth) can handle it and report results in plain language every month.
`,
    faqs: [
      {
        question: "How long does SEO take in Kerala?",
        answer:
          "Low-competition local searches can improve in 6 to 12 weeks. Competitive, state-wide keywords usually take 4 to 6 months of consistent work.",
      },
      {
        question: "Is SEO better than Google Ads?",
        answer:
          "They work together. Ads bring traffic immediately but stop when you stop paying. SEO takes longer but keeps bringing visitors without paying per click.",
      },
      {
        question: "Do I need a blog for SEO?",
        answer:
          "Not always, but answering common customer questions on your site is one of the most reliable ways to attract people who are researching before they buy.",
      },
    ],
    relatedServices: ["digital-marketing-growth", "website-development"],
  },
  {
    slug: "google-business-profile-guide-for-kerala-businesses",
    title: "Google Business Profile: how Kerala businesses can rank on Google Maps",
    seoTitle: "Google Business Profile Guide: Rank on Google Maps in Kerala",
    description:
      "Step-by-step guide to setting up and optimising your Google Business Profile in Kerala: categories, service areas, photos, reviews and posts that win the map pack.",
    excerpt:
      "The free tool that decides whether customers find you on Google Maps, and how to set it up properly.",
    category: "Local SEO",
    published: "2026-12-15",
    updated: "2026-12-15",
    keywords: [
      "Google Business Profile Kerala",
      "Google Maps ranking Kerala",
      "local SEO Kerala",
      "Google My Business optimisation",
    ],
    body: `
When someone searches "bakery near me" or "real estate agent in Kottayam", Google usually shows a map with three businesses before any website. Those three get most of the calls. Which three appear is decided largely by one free tool: your **Google Business Profile** (previously called Google My Business).

Here is how to set it up and improve it, step by step.

## Step 1: Claim and verify your profile

Search your business name on Google. If a profile already exists, click "Own this business?" to claim it. If not, create one at business.google.com. Google will verify you by phone, email, video or postcard. Use an email account the business owns, not a staff member's personal account.

## Step 2: Choose the right categories

The **primary category** has the biggest effect on which searches you appear for. Choose the most specific one that matches your main service, for example "Marketing agency" rather than "Consultant". Then add a few secondary categories for your other services.

## Step 3: Address or service area?

- If customers visit you (shop, clinic, restaurant), show your address.
- If you visit customers or work remotely (contractors, agencies, consultants), hide the address and set **service areas** instead, such as the districts you serve.

Do not use a fake or virtual office address. Google regularly suspends profiles for it.

## Step 4: Complete every field

- business name exactly as it appears on your signboard and website (no keyword stuffing)
- phone number and WhatsApp
- website link
- opening hours, including holidays
- a clear description of what you do and where
- services and products with short descriptions

The more complete your profile, the more searches Google can match it to.

## Step 5: Add real photos

Upload your logo, a cover photo, your team, your premises and your work. Real photos build trust far more than stock images. Remove old logos and outdated photos so your brand looks consistent everywhere.

## Step 6: Get reviews, and reply to all of them

Reviews are one of the strongest local ranking signals, and they are what customers read before calling.

1. Ask every happy customer, right after a successful job or delivery.
2. Send your direct review link by WhatsApp so it takes one tap.
3. Reply to every review, positive or negative, politely and quickly.
4. Never buy reviews or post fake ones. Google removes them and can suspend the profile.

> A short, honest reply to a negative review often wins more trust than ten five-star reviews.

## Step 7: Post updates

Use posts for offers, new projects, events and festival greetings. They keep your profile active and give searchers a reason to choose you.

## Step 8: Keep your details consistent

Your business name, phone and location should match exactly across your website, Facebook, Instagram, JustDial and other directories. Inconsistent details confuse Google and customers.

## How to measure results

Inside the profile, check **Performance** each month: how many people found you, how many called, asked for directions or visited your website. Combine that with Google Search Console to see the full picture.

## Need help?

A well-managed profile is part of every [local SEO and digital marketing](/services/digital-marketing-growth) plan we run. If your profile shows an old logo, wrong details or no reviews, it is one of the quickest wins available to any Kerala business. Read our [SEO guide for Kerala businesses](/blog/seo-for-small-businesses-in-kerala) for the bigger picture.
`,
    faqs: [
      {
        question: "Is Google Business Profile free?",
        answer: "Yes. Creating and managing a Google Business Profile is completely free.",
      },
      {
        question: "Can I list my business without a shop address?",
        answer:
          "Yes. Service-area businesses can hide their address and show the areas they serve instead, such as specific districts in Kerala.",
      },
      {
        question: "How do I remove an old logo or photo from Google?",
        answer:
          "Sign in to the account that manages the profile, open Photos, select the photo uploaded by the owner and delete it. Photos uploaded by customers can only be reported, not deleted.",
      },
    ],
    relatedServices: ["digital-marketing-growth", "branding-creative-design"],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function readingMinutes(post: BlogPost): number {
  return Math.max(1, Math.round(post.body.split(/\s+/).length / 220));
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
