import { requireAdmin } from "@/lib/admin-auth";
import {
  AdminUserValidationError,
  deleteManagedUser,
  parseBanReason,
  parseUserEmail,
  parseUserName,
  parseUserPassword,
  parseUserRole,
  toAdminRouteErrorResponse,
  updateManagedUser,
} from "@/lib/admin-users";
import { enforceAdminRateLimit } from "@/lib/rate-limit";

interface UserRouteContext {
  params: Promise<{ id: string }>;
}

const userIdPattern = /^[A-Za-z0-9_-]{8,64}$/;

function validateUserId(id: string): string {
  const trimmed = id.trim();
  if (!userIdPattern.test(trimmed)) {
    throw new AdminUserValidationError("Invalid user ID.");
  }
  return trimmed;
}

export async function PATCH(request: Request, context: UserRouteContext) {
  try {
    const access = await requireAdmin(request);
    if (!access.ok) return access.response;

    const rateLimited = enforceAdminRateLimit(request, "admin-users-write", {
      actorId: access.userId,
      max: 25,
    });
    if (rateLimited) return rateLimited;

    const { id } = await context.params;
    const targetUserId = validateUserId(id);

    const payload: unknown = await request.json();
    if (!payload || typeof payload !== "object") {
      return Response.json(
        { error: "Invalid update payload." },
        { status: 400 }
      );
    }

    const body = payload as Record<string, unknown>;
    const name = body.name !== undefined ? parseUserName(body.name) : undefined;
    const email =
      body.email !== undefined ? parseUserEmail(body.email) : undefined;
    const role = body.role !== undefined ? parseUserRole(body.role) : undefined;
    const newPassword =
      body.newPassword !== undefined && body.newPassword !== ""
        ? parseUserPassword(body.newPassword)
        : undefined;
    const banned =
      body.banned !== undefined
        ? typeof body.banned === "boolean"
          ? body.banned
          : (() => {
              throw new AdminUserValidationError(
                "Banned status must be true or false."
              );
            })()
        : undefined;
    const banReason = parseBanReason(body.banReason);

    if (
      name === undefined &&
      email === undefined &&
      role === undefined &&
      newPassword === undefined &&
      banned === undefined
    ) {
      return Response.json(
        { error: "Provide at least one change to apply." },
        { status: 400 }
      );
    }

    const user = await updateManagedUser({
      headers: request.headers,
      actorUserId: access.userId,
      targetUserId,
      name,
      email,
      role,
      newPassword,
      banned,
      banReason,
    });

    return Response.json({ user });
  } catch (error) {
    return toAdminRouteErrorResponse(
      error,
      "The administrator account could not be updated."
    );
  }
}

export async function DELETE(request: Request, context: UserRouteContext) {
  try {
    const access = await requireAdmin(request);
    if (!access.ok) return access.response;

    const rateLimited = enforceAdminRateLimit(request, "admin-users-write", {
      actorId: access.userId,
      max: 25,
    });
    if (rateLimited) return rateLimited;

    const { id } = await context.params;
    const targetUserId = validateUserId(id);

    await deleteManagedUser({
      headers: request.headers,
      actorUserId: access.userId,
      targetUserId,
    });

    return Response.json({ deleted: true });
  } catch (error) {
    return toAdminRouteErrorResponse(
      error,
      "The administrator account could not be deleted."
    );
  }
}
