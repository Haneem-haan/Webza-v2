import { buildHomepageMarkdown } from "@/lib/siteContent";
import { SITE_URL } from "@/lib/site";

export const revalidate = 300;

// Markdown representation of the homepage. Also served from "/" when the
// request carries `Accept: text/markdown` (see rewrites in next.config.ts).
export async function GET(): Promise<Response> {
  const markdown = await buildHomepageMarkdown();
  return new Response(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Location": "/index.md",
      Link: `<${SITE_URL}/>; rel="canonical"`,
      Vary: "Accept",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
