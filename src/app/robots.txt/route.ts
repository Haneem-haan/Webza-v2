import { SITE_URL } from "@/lib/site";

// Hand-written robots.txt (instead of the robots.ts metadata file) so we can
// declare Content Signals — https://contentsignals.org
// search:   building a search index and showing links/snippets
// ai-input: using content as input to AI answers (RAG, grounding, agents)
// ai-train: training or fine-tuning AI models
const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=no";

const aiCrawlerAgents = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
];

const disallow = ["/admin", "/api/"];

function group(agents: string[]): string {
  return [
    ...agents.map((agent) => `User-agent: ${agent}`),
    `Content-Signal: ${CONTENT_SIGNAL}`,
    "Allow: /",
    ...disallow.map((path) => `Disallow: ${path}`),
  ].join("\n");
}

export function GET(): Response {
  const body = [
    "# As a condition of accessing this website, you agree to abide by the",
    "# following content signals:",
    "# search=yes   content may be used to build a search index and show links/snippets",
    "# ai-input=yes content may be used as input to AI answers (e.g. RAG, agents)",
    "# ai-train=no  content may not be used to train or fine-tune AI models",
    "",
    group(aiCrawlerAgents),
    "",
    group(["*"]),
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
