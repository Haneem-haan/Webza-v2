import { getPublishedProjectsSafe } from "@/lib/projects";

export async function GET() {
  // Case studies live in code, so this always returns at least those even
  // when the database is unreachable.
  const projects = await getPublishedProjectsSafe();
  return Response.json({ projects });
}
