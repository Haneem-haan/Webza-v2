import { requireAdmin } from "@/lib/admin-auth";
import { listEnquiries } from "@/lib/enquiries";
import { enforceAdminRateLimit } from "@/lib/rate-limit";

export async function GET(request: Request) {
  const access = await requireAdmin(request);
  if (!access.ok) return access.response;

  const rateLimited = enforceAdminRateLimit(request, "admin-enquiries-read", {
    actorId: access.userId,
    max: 60,
  });
  if (rateLimited) return rateLimited;

  try {
    return Response.json({ enquiries: await listEnquiries() });
  } catch (error) {
    console.error("[admin/enquiries] list failed", error);
    return Response.json({ error: "Enquiries could not be loaded." }, { status: 500 });
  }
}
