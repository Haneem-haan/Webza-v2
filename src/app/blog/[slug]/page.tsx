import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar/Navbar";
import ContactModalProvider from "@/components/layout/ContactModalProvider";
import Footer from "@/components/Footer/Footer";
import StartProjectButton from "@/components/ServicesPage/StartProjectButton";
import ArticleBody, { extractHeadings } from "@/components/Blog/ArticleBody";
import { ArrowLeft, ArrowUpRight } from "@/components/ui/Icons";
import { SITE_URL } from "@/lib/site";
import { SERVICES } from "@/lib/siteInfo";
import { servicePath } from "@/lib/serviceSchema";
import {
  BLOG_POSTS,
  formatPostDate,
  getBlogPost,
  readingMinutes,
} from "@/lib/blogPosts";
import shared from "@/components/ServicesPage/ServicesPage.module.scss";
import detail from "@/components/ServicesPage/ServiceDetail.module.scss";
import styles from "@/components/Blog/Blog.module.scss";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.seoTitle,
    description: post.description,
    keywords: [...post.keywords],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.published,
      modifiedTime: post.updated,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const headings = extractHeadings(post.body);
  const services = post.relatedServices
    .map((serviceSlug) => SERVICES.find((s) => s.slug === serviceSlug))
    .filter((s) => s !== undefined);
  const more = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        headline: post.title,
        description: post.description,
        datePublished: post.published,
        dateModified: post.updated,
        inLanguage: "en",
        keywords: post.keywords.join(", "),
        articleSection: post.category,
        image: `${SITE_URL}/link-preview-og-1200x630.png`,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        isPartOf: { "@id": `${SITE_URL}/blog#blog` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <ContactModalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main-content" className={shared.servicesPage}>
        <article>
          <header className={styles.articleHero}>
            <div className={shared.container}>
              <nav aria-label="Breadcrumb" className={detail.breadcrumb}>
                <Link href="/blog">
                  <ArrowLeft size={12} strokeWidth={2} />
                  <span>All articles</span>
                </Link>
                <span aria-hidden="true">/</span>
                <span>{post.category}</span>
              </nav>
              <h1 className={styles.articleTitle}>{post.title}</h1>
              <p className={styles.articleLead}>{post.description}</p>
              <p className={styles.byline}>
                By the Webza team · <time dateTime={post.published}>{formatPostDate(post.published)}</time>
                {" · "}
                {readingMinutes(post)} min read
              </p>
            </div>
          </header>

          <div className={`${shared.container} ${styles.articleLayout}`}>
            <aside className={styles.toc} aria-label="On this page">
              <p className={detail.label}>On this page</p>
              <ol>
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`}>{heading.text}</a>
                  </li>
                ))}
              </ol>
            </aside>

            <div className={styles.articleMain}>
              <ArticleBody body={post.body} />

              <section className={styles.articleFaq} aria-labelledby="faq-title">
                <h2 id="faq-title">Frequently asked questions</h2>
                <div className={detail.faqList}>
                  {post.faqs.map((faq) => (
                    <details key={faq.question} className={detail.faq}>
                      <summary>
                        <h3>{faq.question}</h3>
                        <span className={detail.faqIcon} aria-hidden="true" />
                      </summary>
                      <p>{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <aside className={styles.ctaBox} aria-label="Work with Webza">
                <p className={detail.label}>Need help with this?</p>
                <p className={styles.ctaText}>
                  Webza is a remote-first digital agency based in Kerala. Tell us your goal and
                  we&apos;ll send a clear plan and itemised quote.
                </p>
                <div className={shared.heroActions}>
                  <StartProjectButton label="Get a free consultation" />
                  {services.map((service) => (
                    <Link key={service.slug} href={servicePath(service.slug)} className={shared.ghostBtn}>
                      <span>{service.shortName}</span>
                      <ArrowUpRight size={13} strokeWidth={2} />
                    </Link>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </article>

        <section className={shared.container} aria-labelledby="more-title">
          <div className={detail.section}>
            <h2 id="more-title" className={detail.label}>More articles</h2>
            <div className={detail.relatedGrid}>
              {more.map((item) => (
                <Link key={item.slug} href={`/blog/${item.slug}`} className={detail.relatedCard}>
                  <span className={detail.stepNum}>{item.category}</span>
                  <strong>{item.title}</strong>
                  <span>{item.excerpt}</span>
                  <ArrowUpRight size={14} strokeWidth={2} />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </ContactModalProvider>
  );
}
