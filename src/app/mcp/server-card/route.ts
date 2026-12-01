import { buildServerCard } from "@/lib/mcp";

// Served publicly at /.well-known/mcp/server-card.json via a rewrite in
// next.config.ts.
export const dynamic = "force-static";

export function GET(): Response {
  return new Response(JSON.stringify(buildServerCard(), null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
