import { requireAdmin } from "@/lib/admin-auth";
import {
  deleteEnquiry,
  ENQUIRY_STATUSES,
  type EnquiryStatus,
  updateEnquiryStatus,
} from "@/lib/enquiries";
import { enforceAdminRateLimit } from "@/lib/rate-limit";

interface EnquiryRouteContext {
  params: Promise<{ id: string }>;
}

async function authorise(request: Request, context: EnquiryRouteContext) {
  const access = await requireAdmin(request);
  if (!access.ok) return { response: access.response };

  const rateLimited = enforceAdminRateLimit(request, "admin-enquiries-write", {
    actorId: access.userId,
    max: 60,
  });
  if (rateLimited) return { response: rateLimited };

  const id = Number((await context.params).id);
  if (!Number.isInteger(id) || id < 1) {
    return { response: Response.json({ error: "Invalid enquiry id." }, { status: 400 }) };
  }
  return { id };
}

export async function PATCH(request: Request, context: EnquiryRouteContext) {
  const auth = await authorise(request, context);
  if ("response" in auth) return auth.response;

  const body = (await request.json().catch(() => null)) as { status?: unknown } | null;
  const status = body?.status;
  if (typeof status !== "string" || !(ENQUIRY_STATUSES as readonly string[]).includes(status)) {
    return Response.json({ error: "Invalid status." }, { status: 400 });
  }

  try {
    const updated = await updateEnquiryStatus(auth.id, status as EnquiryStatus);
    if (!updated) return Response.json({ error: "Enquiry not found." }, { status: 404 });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("[admin/enquiries] update failed", error);
    return Response.json({ error: "The enquiry could not be updated." }, { status: 500 });
  }
}

export async function DELETE(request: Request, context: EnquiryRouteContext) {
  const auth = await authorise(request, context);
  if ("response" in auth) return auth.response;

  try {
    const deleted = await deleteEnquiry(auth.id);
    if (!deleted) return Response.json({ error: "Enquiry not found." }, { status: 404 });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("[admin/enquiries] delete failed", error);
    return Response.json({ error: "The enquiry could not be deleted." }, { status: 500 });
  }
}
