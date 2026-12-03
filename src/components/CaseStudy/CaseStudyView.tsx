import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { SERVICES } from "@/lib/siteInfo";
import type { PortfolioLink } from "@/lib/projects";
import type { CaseStudy, CaseStudyBlock } from "@/types/project";
import { BrowserFrame, PhoneFrame } from "./Frames";
import styles from "./CaseStudy.module.scss";

interface CaseStudyViewProps {
  study: CaseStudy;
  /** Position of this project in the portfolio, e.g. 1 of 5. */
  index: number;
  total: number;
  nextProject: PortfolioLink | null;
}

const pad = (value: number) => String(value).padStart(2, "0");

function hostOf(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function Block({ block, host }: { block: CaseStudyBlock; host: string }) {
  if (block.type === "wide") {
    return (
      <div className={styles.blockWide}>
        <BrowserFrame
          visual={block.visual}
          host={host}
          sizes="(max-width: 768px) 100vw, (max-width: 1440px) 92vw, 1328px"
        />
      </div>
    );
  }

  if (block.type === "pair") {
    return (
      <div className={styles.blockPair}>
        {block.visuals.map((visual) => (
          <BrowserFrame
            key={visual.src}
            visual={visual}
            host={host}
            sizes="(max-width: 768px) 100vw, (max-width: 1440px) 46vw, 660px"
          />
        ))}
      </div>
    );
  }

  return (
    <div className={styles.blockPhones}>
      {block.visuals.map((visual) => (
        <PhoneFrame
          key={visual.src}
          visual={visual}
          sizes="(max-width: 768px) 30vw, 280px"
        />
      ))}
    </div>
  );
}

export default function CaseStudyView({
  study,
  index,
  total,
  nextProject,
}: CaseStudyViewProps) {
  const host = hostOf(study.liveUrl);
  const services = study.services
    .map((slug) => SERVICES.find((service) => service.slug === slug))
    .filter((service) => service !== undefined);
  const primaryService = services[0]?.shortName ?? study.industry;

  const theme = {
    "--cs-accent": study.accent,
    "--cs-accent-ink": study.accentInk,
  } as CSSProperties;

  const nextTheme = {
    "--cs-accent": nextProject?.accent ?? "#ffd21f",
  } as CSSProperties;

  return (
    <article className={styles.caseStudy} style={theme}>
      {/* ============ HERO ============ */}
      <section className={styles.hero} aria-labelledby="case-title">
        <div className={styles.container}>
          <div className={styles.heroTop}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/work" className={styles.breadcrumbBack}>
                <ArrowLeft size={13} strokeWidth={2} />
                <span>Work</span>
              </Link>
              <span aria-hidden="true">/</span>
              <span>{primaryService}</span>
            </nav>
            <span className={styles.heroIndex}>
              {pad(index)} / {pad(total)}
            </span>
          </div>

          <div className={styles.heroHead}>
            <h1 id="case-title" className={styles.title}>
              {study.client}
              <span className={styles.titleDot}>.</span>
            </h1>
            <p className={styles.subtitle}>{study.subtitle}</p>
          </div>
        </div>

        <div className={styles.heroStageWrap}>
          <div className={styles.heroStage}>
            <BrowserFrame
              visual={study.cover}
              host={host}
              priority
              sizes="(max-width: 768px) 92vw, 1200px"
              className={styles.heroBrowser}
            />
            <PhoneFrame
              visual={study.heroPhone}
              priority
              sizes="(max-width: 768px) 34vw, 240px"
              className={styles.heroPhone}
            />
          </div>
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section className={styles.about} aria-label={`About the ${study.client} project`}>
        <div className={`${styles.container} ${styles.aboutGrid}`}>
          <dl className={styles.meta}>
            <div>
              <dt>Client</dt>
              <dd>{study.client}</dd>
            </div>
            <div>
              <dt>Industry</dt>
              <dd>{study.industry}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{study.location}</dd>
            </div>
            <div>
              <dt>Services</dt>
              <dd className={styles.metaLinks}>
                {services.map((service) => (
                  <Link key={service.slug} href={`/services#${service.slug}`}>
                    {service.shortName}
                  </Link>
                ))}
              </dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{study.year}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd className={styles.status}>
                <span aria-hidden="true" />
                {study.status}
              </dd>
            </div>
          </dl>

          <div className={styles.aboutCopy}>
            <span className={styles.eyebrow}>
              <span aria-hidden="true" />
              ABOUT THE PROJECT
            </span>
            <p className={styles.intro}>{study.intro}</p>

            <ul className={styles.deliverables} aria-label="What we delivered">
              {study.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.liveButton}
            >
              <span>Visit {host}</span>
              <span className={styles.liveIcon} aria-hidden="true">
                <ArrowUpRight size={14} strokeWidth={2.2} />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ============ STORY ============ */}
      {study.chapters.map((chapter, chapterIndex) => (
        <div key={chapter.title}>
          <section
            className={styles.chapter}
            aria-labelledby={`chapter-${chapterIndex + 1}`}
          >
            <div className={styles.container}>
              <div className={styles.chapterHead}>
                <span className={styles.chapterLabel}>
                  <span className={styles.chapterNumber}>
                    {pad(chapterIndex + 1)}
                  </span>
                  {chapter.eyebrow}
                </span>
                <div className={styles.chapterCopy}>
                  <h2 id={`chapter-${chapterIndex + 1}`}>{chapter.title}</h2>
                  {chapter.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {chapter.blocks.map((block, blockIndex) => (
                <Block key={blockIndex} block={block} host={host} />
              ))}
            </div>
          </section>

          {chapterIndex === 1 && study.pullQuote && (
            <section className={styles.pullQuote} aria-label="Key message">
              <div className={styles.container}>
                <blockquote>
                  <p>&ldquo;{study.pullQuote.text}&rdquo;</p>
                  <footer>{study.pullQuote.source}</footer>
                </blockquote>
              </div>
            </section>
          )}
        </div>
      ))}

      {/* ============ NUMBERS ============ */}
      <section className={styles.numbers} aria-labelledby="numbers-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>
              <span aria-hidden="true" />
              THE BRAND IN NUMBERS
            </span>
            <h2 id="numbers-title">What {study.client} stands on.</h2>
          </div>
          <ul className={styles.numbersGrid}>
            {study.numbers.map((item) => (
              <li key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className={styles.faq} aria-labelledby="faq-title">
        <div className={`${styles.container} ${styles.faqGrid}`}>
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>
              <span aria-hidden="true" />
              FAQS
            </span>
            <h2 id="faq-title">Questions about this project.</h2>
          </div>
          <div className={styles.faqList}>
            {study.faqs.map((faq, faqIndex) => (
              <details key={faq.question} open={faqIndex === 0}>
                <summary>
                  <span>{faq.question}</span>
                  <span className={styles.faqIcon} aria-hidden="true" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ NEXT PROJECT ============ */}
      {nextProject && (
        <section className={styles.next} style={nextTheme} aria-label="Next project">
          <Link href={`/work/${nextProject.slug}`} className={styles.nextLink}>
            <Image
              src={nextProject.image}
              alt=""
              fill
              sizes="100vw"
              className={styles.nextImage}
            />
            <span className={styles.nextShade} aria-hidden="true" />
            <span className={`${styles.container} ${styles.nextInner}`}>
              <span className={styles.nextLabel}>
                NEXT PROJECT
                <ArrowRight size={14} strokeWidth={2} />
              </span>
              <span className={styles.nextTitle}>
                {nextProject.title}
                <span className={styles.titleDot}>.</span>
              </span>
              {nextProject.subtitle && (
                <span className={styles.nextSubtitle}>{nextProject.subtitle}</span>
              )}
            </span>
          </Link>
        </section>
      )}
    </article>
  );
}
