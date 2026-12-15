import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar/Navbar";
import ContactModalProvider from "@/components/layout/ContactModalProvider";
import Footer from "@/components/Footer/Footer";
import { ArrowUpRight } from "@/components/ui/Icons";
import { SITE_URL } from "@/lib/site";
import { BLOG_POSTS, formatPostDate, readingMinutes } from "@/lib/blogPosts";
import shared from "@/components/ServicesPage/ServicesPage.module.scss";
import styles from "@/components/Blog/Blog.module.scss";

const PAGE_URL = `${SITE_URL}/blog`;
const description =
  "Practical guides on digital marketing, SEO, websites and branding for businesses in Kerala, from the Webza team.";

export const metadata: Metadata = {
  title: "Blog — Digital Marketing, SEO & Web Guides for Kerala Businesses",
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Webza Blog — Digital Marketing, SEO & Web Guides for Kerala Businesses",
    description,
    url: PAGE_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${PAGE_URL}#blog`,
  url: PAGE_URL,
  name: "Webza Blog",
  description,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
  blogPost: BLOG_POSTS.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: `${PAGE_URL}/${post.slug}`,
    datePublished: post.published,
    dateModified: post.updated,
  })),
};

export default function BlogIndexPage() {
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
        <section className={styles.indexHero} aria-labelledby="blog-title">
          <div className={shared.container}>
            <div className={shared.eyebrow}>
              <span className={shared.eyebrowDot} />
              <span>Insights · {BLOG_POSTS.length} guides</span>
            </div>
            <h1 id="blog-title" className={shared.heroTitle}>
              Blog<span className={shared.accent}>.</span>
              <span className={shared.heroTitleSoft}>
                Digital marketing, SEO &amp; web guides for Kerala businesses.
              </span>
            </h1>
          </div>
        </section>

        <div className={shared.container}>
          <ul className={styles.postGrid}>
            {BLOG_POSTS.map((post, index) => (
              <li key={post.slug} className={index === 0 ? styles.featured : undefined}>
                <Link href={`/blog/${post.slug}`} className={styles.postCard}>
                  <span className={styles.postMeta}>
                    {post.category} · {readingMinutes(post)} min read
                  </span>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                  <span className={styles.postFoot}>
                    <time dateTime={post.published}>{formatPostDate(post.published)}</time>
                    <ArrowUpRight size={14} strokeWidth={2} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Footer />
      </main>
    </ContactModalProvider>
  );
}
