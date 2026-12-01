import "server-only";

import type { RowDataPacket } from "mysql2";
import { APIError } from "better-auth/api";
import {
  AdminGuardError,
  assertCanModifyAdminStatus,
  isAdminRole,
} from "@/lib/admin-guards";
import { getAuth } from "@/lib/auth";
import { getMysqlPool } from "@/lib/mysql";

export type ManagedRole = "admin" | "user";

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: ManagedRole;
  banned: boolean;
  banReason: string | null;
  banExpires: string | null;
  twoFactorEnabled: boolean;
  createdAt: string;
}

interface UserRow extends RowDataPacket {
  id: string;
  name: string;
  email: string;
  role: string | null;
  banned: number | null;
  banReason: string | null;
  banExpires: Date | string | null;
  twoFactorEnabled: number | null;
  createdAt: Date | string;
}

export class AdminUserValidationError extends Error {
  readonly status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = "AdminUserValidationError";
    this.status = status;
  }
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseUserName(value: unknown): string {
  if (typeof value !== "string") {
    throw new AdminUserValidationError("Name is required.");
  }
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 120) {
    throw new AdminUserValidationError(
      "Name must be between 1 and 120 characters."
    );
  }
  return trimmed;
}

export function parseUserEmail(value: unknown): string {
  if (typeof value !== "string") {
    throw new AdminUserValidationError("Email is required.");
  }
  const normalized = value.trim().toLowerCase();
  if (!normalized || normalized.length > 255 || !emailPattern.test(normalized)) {
    throw new AdminUserValidationError("Enter a valid email address.");
  }
  return normalized;
}

export function parseUserRole(value: unknown): ManagedRole {
  if (value === "admin" || value === "user") {
    return value;
  }
  throw new AdminUserValidationError('Role must be "admin" or "user".');
}

export function parseUserPassword(value: unknown): string {
  if (typeof value !== "string") {
    throw new AdminUserValidationError("Password is required.");
  }
  if (value.length < 8 || value.length > 128) {
    throw new AdminUserValidationError(
      "Password must be between 8 and 128 characters."
    );
  }
  return value;
}

export function parseBanReason(value: unknown): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "string") {
    throw new AdminUserValidationError("Ban reason must be plain text.");
  }
  const trimmed = value.trim().slice(0, 300);
  return trimmed || undefined;
}

function toManagedUser(row: UserRow): ManagedUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: isAdminRole(row.role) ? "admin" : "user",
    banned: Boolean(row.banned),
    banReason: row.banReason ?? null,
    banExpires: row.banExpires ? new Date(row.banExpires).toISOString() : null,
    twoFactorEnabled: Boolean(row.twoFactorEnabled),
    createdAt: new Date(row.createdAt).toISOString(),
  };
}

export function toAdminRouteErrorResponse(
  error: unknown,
  fallbackMessage: string
): Response {
  if (
    error instanceof AdminGuardError ||
    error instanceof AdminUserValidationError
  ) {
    return Response.json({ error: error.message }, { status: error.status });
  }

  if (error instanceof APIError) {
    const status =
      typeof error.statusCode === "number" && error.statusCode >= 400
        ? error.statusCode
        : 400;
    const message =
      (error.body && typeof error.body.message === "string"
        ? error.body.message
        : error.message) || fallbackMessage;
    return Response.json({ error: message }, { status });
  }

  console.error(fallbackMessage, error);
  return Response.json({ error: fallbackMessage }, { status: 500 });
}

export async function listManagedUsers(): Promise<ManagedUser[]> {
  const [rows] = await getMysqlPool().execute<UserRow[]>(
    `SELECT id, name, email, role, banned, banReason, banExpires, twoFactorEnabled, createdAt
     FROM \`user\`
     ORDER BY createdAt ASC`
  );

  return rows.map(toManagedUser);
}

export async function getManagedUserById(
  id: string
): Promise<ManagedUser | null> {
  const [rows] = await getMysqlPool().execute<UserRow[]>(
    `SELECT id, name, email, role, banned, banReason, banExpires, twoFactorEnabled, createdAt
     FROM \`user\`
     WHERE id = ?
     LIMIT 1`,
    [id]
  );

  return rows[0] ? toManagedUser(rows[0]) : null;
}

export async function createManagedUser(input: {
  headers: Headers;
  name: string;
  email: string;
  password: string;
  role: ManagedRole;
}): Promise<ManagedUser | null> {
  const created = await getAuth().api.createUser({
    headers: input.headers,
    body: {
      name: input.name,
      email: input.email,
      password: input.password,
      role: input.role,
    },
  });

  return getManagedUserById(created.user.id);
}

export async function updateManagedUser(input: {
  headers: Headers;
  actorUserId: string;
  targetUserId: string;
  name?: string;
  email?: string;
  role?: ManagedRole;
  newPassword?: string;
  banned?: boolean;
  banReason?: string;
}): Promise<ManagedUser | null> {
  const {
    headers,
    actorUserId,
    targetUserId,
    name,
    email,
    role,
    newPassword,
    banned,
    banReason,
  } = input;

  await assertCanModifyAdminStatus({
    actorUserId,
    targetUserId,
    nextRole: role,
    nextBanned: banned,
  });

  const existing = await getManagedUserById(targetUserId);
  if (!existing) {
    throw new AdminUserValidationError("User account not found.", 404);
  }

  const profileUpdates: Record<string, unknown> = {};
  if (name !== undefined && name !== existing.name) {
    profileUpdates.name = name;
  }
  if (email !== undefined && email !== existing.email) {
    profileUpdates.email = email;
  }
  if (role !== undefined && role !== existing.role) {
    profileUpdates.role = role;
  }

  if (Object.keys(profileUpdates).length > 0) {
    await getAuth().api.adminUpdateUser({
      headers,
      body: {
        userId: targetUserId,
        data: profileUpdates,
      },
    });
  }

  if (newPassword !== undefined) {
    await getAuth().api.setUserPassword({
      headers,
      body: {
        userId: targetUserId,
        newPassword,
      },
    });
    if (actorUserId !== targetUserId) {
      await getAuth().api.revokeUserSessions({
        headers,
        body: { userId: targetUserId },
      });
    }
  }

  if (banned === true) {
    await getAuth().api.banUser({
      headers,
      body: {
        userId: targetUserId,
        banReason: banReason ?? "Suspended by administrator",
      },
    });
  } else if (banned === false) {
    await getAuth().api.unbanUser({
      headers,
      body: {
        userId: targetUserId,
      },
    });
  }

  return getManagedUserById(targetUserId);
}

export async function deleteManagedUser(input: {
  headers: Headers;
  actorUserId: string;
  targetUserId: string;
}): Promise<void> {
  await assertCanModifyAdminStatus({
    actorUserId: input.actorUserId,
    targetUserId: input.targetUserId,
    isDelete: true,
  });

  await getAuth().api.removeUser({
    headers: input.headers,
    body: {
      userId: input.targetUserId,
    },
  });
}
