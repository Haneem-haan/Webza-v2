import type { RowDataPacket } from "mysql2";
import { getMysqlPool } from "@/lib/mysql";

interface AdminRow extends RowDataPacket {
  id: string;
  role: string | null;
  banned: number | null;
}

export class AdminGuardError extends Error {
  readonly status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = "AdminGuardError";
    this.status = status;
  }
}

export interface AdminMutationCheck {
  actorUserId: string;
  targetUserId: string;
  nextRole?: string;
  nextBanned?: boolean;
  isDelete?: boolean;
}

function normalizeRoles(roleValue: string | string[] | null | undefined): string[] {
  if (!roleValue) return [];
  const raw = Array.isArray(roleValue) ? roleValue : roleValue.split(",");
  return raw.map((item) => item.trim()).filter(Boolean);
}

export function isAdminRole(roleValue: string | string[] | null | undefined): boolean {
  return normalizeRoles(roleValue).includes("admin");
}

/**
 * Prevents self-lockout (self-ban, self-delete, self-demotion) and ensures
 * the system always retains at least one active, unbanned administrator.
 */
export async function assertCanModifyAdminStatus({
  actorUserId,
  targetUserId,
  nextRole,
  nextBanned,
  isDelete = false,
}: AdminMutationCheck): Promise<void> {
  const isSelf = actorUserId === targetUserId;
  const removesAdminRole = nextRole !== undefined && !isAdminRole(nextRole);
  const bansTarget = nextBanned === true;

  if (isSelf) {
    if (isDelete) {
      throw new AdminGuardError("You cannot delete your own account.");
    }
    if (bansTarget) {
      throw new AdminGuardError("You cannot ban your own account.");
    }
    if (removesAdminRole) {
      throw new AdminGuardError(
        "You cannot remove administrator access from your own account."
      );
    }
  }

  if (!isDelete && !bansTarget && !removesAdminRole) {
    return;
  }

  const [rows] = await getMysqlPool().execute<AdminRow[]>(
    "SELECT id, role, banned FROM `user` WHERE id = ? LIMIT 1",
    [targetUserId]
  );

  const target = rows[0];
  if (!target) {
    throw new AdminGuardError("User account not found.", 404);
  }

  const isTargetActiveAdmin =
    isAdminRole(target.role) && !Boolean(target.banned);

  if (!isTargetActiveAdmin) {
    return;
  }

  const [activeAdmins] = await getMysqlPool().execute<AdminRow[]>(
    "SELECT id, role, banned FROM `user` WHERE (banned IS NULL OR banned = 0)"
  );

  const remainingActiveAdmins = activeAdmins.filter(
    (row) => row.id !== targetUserId && isAdminRole(row.role)
  );

  if (remainingActiveAdmins.length === 0) {
    throw new AdminGuardError(
      "At least one active administrator must remain in the system."
    );
  }
}
