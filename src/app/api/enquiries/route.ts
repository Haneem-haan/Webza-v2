import { enforceAdminRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  markEnquiryEmailed,
  parseEnquiry,
  saveEnquiry,
  sendLeadEmail,
} from "@/lib/enquiries";

export async function POST(request: Request) {
  const limited = enforceAdminRateLimit(request, "enquiry", {
    windowMs: 10 * 60_000,
    max: 5,
  });
  if (limited) return limited;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill the "website" field.
  if (body && typeof body === "object" && (body as Record<string, unknown>).website) {
    return Response.json({ ok: true });
  }

  const enquiry = parseEnquiry(body);
  if (typeof enquiry === "string") {
    return Response.json({ error: enquiry }, { status: 400 });
  }

  let id: number;
  try {
    id = await saveEnquiry(enquiry, {
      ip: getClientIp(request),
      userAgent: request.headers.get("user-agent") ?? "",
    });
  } catch (error) {
    console.error("[enquiries] save failed", error);
    return Response.json(
      { error: "Something went wrong. Please WhatsApp or email us instead." },
      { status: 500 }
    );
  }

  // The lead is already saved, so a mail problem never fails the visitor.
  try {
    await sendLeadEmail(id, enquiry);
    await markEnquiryEmailed(id);
  } catch (error) {
    console.error(`[enquiries] email for #${id} failed`, error);
  }

  return Response.json({ ok: true });
}
