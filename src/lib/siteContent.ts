import { BLOG_POSTS } from "@/lib/blogPosts";
import { getPublishedProjectsSafe } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";
import {
  KEY_PAGES,
  SERVICES,
  SERVICES_CLOSING,
  SERVICES_INTRO,
  STUDIO,
} from "@/lib/siteInfo";

export { KEY_PAGES, SERVICES, STUDIO };

/**
 * Server-only builders for machine-readable views of the site (llms.txt, the
 * Markdown homepage, MCP tools). Static facts live in siteInfo.ts.
 */

export interface CaseStudySummary {
  title: string;
  url: string;
  category?: string;
  year?: string;
  client?: string;
  description?: string;
}

export async function getCaseStudies(): Promise<CaseStudySummary[]> {
  const projects = (await getPublishedProjectsSafe()) ?? [];
  return projects.map((project) => ({
    title: project.title,
    url: `${SITE_URL}/work/${project.slug}`,
    category: project.category || undefined,
    year: project.year || undefined,
    client: project.client || undefined,
    description: project.description
      ? project.description.replace(/\s+/g, " ").trim()
      : undefined,
  }));
}

function caseStudyLines(caseStudies: CaseStudySummary[]): string[] {
  if (caseStudies.length === 0) {
    return [
      `- [Selected Work Gallery](${SITE_URL}/work): Portfolio of client branding, website and digital product case studies.`,
    ];
  }
  return caseStudies.map((study) => {
    const meta = [study.category, study.year].filter(Boolean).join(", ");
    const suffix = meta ? ` (${meta})` : "";
    const summary = study.description ? `: ${study.description}` : "";
    return `- [${study.title}](${study.url})${suffix}${summary}`;
  });
}

/** llms.txt — https://llmstxt.org */
export async function buildLlmsTxt(): Promise<string> {
  const caseStudies = await getCaseStudies();
  return [
    `# ${STUDIO.name}`,
    "",
    `> ${STUDIO.summary}`,
    "",
    "## Studio Overview",
    `- Website: ${SITE_URL}`,
    `- Contact: ${STUDIO.email} (or ${SITE_URL}/contact)`,
    `- Location: ${STUDIO.location}`,
    `- Co-Founders: ${STUDIO.founders.map((f) => `${f.name} (${f.role})`).join(", ")}`,
    "",
    "## Core Services",
    `${SERVICES_INTRO.lead} Full details: ${SITE_URL}/services`,
    "",
    ...SERVICES.map(
      (s) =>
        `- **[${s.name}](${SITE_URL}/services/${s.slug})**: ${s.description} Includes: ${s.items.join("; ")}.`
    ),
    "",
    "## Key Pages",
    ...KEY_PAGES.map(
      (p) => `- [${p.name}](${SITE_URL}${p.path === "/" ? "/" : p.path}): ${p.description}`
    ),
    "",
    "## Guides & Articles",
    ...BLOG_POSTS.map(
      (post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.description}`
    ),
    "",
    "## Published Case Studies",
    ...caseStudyLines(caseStudies),
    "",
    "## Machine-Readable Resources",
    `- [Homepage as Markdown](${SITE_URL}/index.md): Also served from / when requested with \`Accept: text/markdown\`.`,
    `- [MCP Server Card](${SITE_URL}/.well-known/mcp/server-card.json): Read-only MCP server at ${SITE_URL}/mcp (Streamable HTTP).`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml)`,
    `- [Robots Directives](${SITE_URL}/robots.txt)`,
    "",
  ].join("\n");
}

/** Markdown representation of the homepage, served for Accept: text/markdown. */
export async function buildHomepageMarkdown(): Promise<string> {
  const caseStudies = await getCaseStudies();
  return [
    `# ${STUDIO.name} — ${STUDIO.tagline}`,
    "",
    `> ${STUDIO.summary}`,
    "",
    SERVICES_INTRO.lead,
    "",
    "## Services",
    "",
    ...SERVICES.flatMap((s) => [
      `### ${s.number}. ${s.name}`,
      "",
      s.description,
      "",
      ...s.items.map((item) => `- ${item}`),
      "",
    ]),
    `### ${SERVICES_CLOSING.title}`,
    "",
    SERVICES_CLOSING.body,
    "",
    `**${SERVICES_CLOSING.motto}**`,
    "",
    `Full service details: [${SITE_URL}/services](${SITE_URL}/services)`,
    "",
    "## Selected Work",
    "",
    ...caseStudyLines(caseStudies),
    "",
    `See the full portfolio at [${SITE_URL}/work](${SITE_URL}/work).`,
    "",
    "## About",
    "",
    `${STUDIO.name} is led by three co-founders:`,
    "",
    ...STUDIO.founders.map((f) => `- **${f.name}** — ${f.role}`),
    "",
    `Read more on the [About page](${SITE_URL}/about).`,
    "",
    "## Contact",
    "",
    `- Email: [${STUDIO.email}](mailto:${STUDIO.email})`,
    `- Phone: ${STUDIO.telephone}`,
    `- Location: ${STUDIO.location}`,
    `- Contact page: [${SITE_URL}/contact](${SITE_URL}/contact)`,
    "",
    "## Pages",
    "",
    ...KEY_PAGES.map(
      (p) => `- [${p.name}](${SITE_URL}${p.path === "/" ? "/" : p.path}): ${p.description}`
    ),
    "",
  ].join("\n");
}
