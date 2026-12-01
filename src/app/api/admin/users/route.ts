import { requireAdmin } from "@/lib/admin-auth";
import {
  createManagedUser,
  listManagedUsers,
  parseUserEmail,
  parseUserName,
  parseUserPassword,
  parseUserRole,
  toAdminRouteErrorResponse,
} from "@/lib/admin-users";
import { enforceAdminRateLimit } from "@/lib/rate-limit";

export async function GET(request: Request) {
  try {
    const access = await requireAdmin(request);
    if (!access.ok) return access.response;

    const rateLimited = enforceAdminRateLimit(request, "admin-users-read", {
      actorId: access.userId,
      max: 60,
    });
    if (rateLimited) return rateLimited;

    const users = await listManagedUsers();
    return Response.json({ users });
  } catch (error) {
    return toAdminRouteErrorResponse(
      error,
      "Administrator accounts could not be loaded."
    );
  }
}

export async function POST(request: Request) {
  try {
    const access = await requireAdmin(request);
    if (!access.ok) return access.response;

    const rateLimited = enforceAdminRateLimit(request, "admin-users-write", {
      actorId: access.userId,
      max: 25,
    });
    if (rateLimited) return rateLimited;

    const payload: unknown = await request.json();
    if (!payload || typeof payload !== "object") {
      return Response.json(
        { error: "Invalid administrator request payload." },
        { status: 400 }
      );
    }

    const body = payload as Record<string, unknown>;
    const name = parseUserName(body.name);
    const email = parseUserEmail(body.email);
    const password = parseUserPassword(body.password);
    const role = body.role === undefined ? "admin" : parseUserRole(body.role);

    const user = await createManagedUser({
      headers: request.headers,
      name,
      email,
      password,
      role,
    });

    return Response.json({ user }, { status: 201 });
  } catch (error) {
    return toAdminRouteErrorResponse(
      error,
      "The administrator could not be created."
    );
  }
}
