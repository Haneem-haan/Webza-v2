import { buildLlmsTxt } from "@/lib/siteContent";

export const revalidate = 300;

export async function GET(): Promise<Response> {
  return new Response(await buildLlmsTxt(), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
