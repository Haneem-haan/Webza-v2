import { betterAuth } from "better-auth";
import {
  APIError,
  createAuthMiddleware,
  getAuthoritativeSessionFromCtx,
} from "better-auth/api";
import { admin, twoFactor } from "better-auth/plugins";
import {
  AdminGuardError,
  assertCanModifyAdminStatus,
} from "@/lib/admin-guards";
import { getMysqlPool } from "@/lib/mysql";
import { SITE_URL, WWW_SITE_URL } from "@/lib/site";

const guardedAdminPaths = new Set([
  "/admin/ban-user",
  "/admin/remove-user",
  "/admin/set-role",
  "/admin/update-user",
]);

function extractTargetRole(
  path: string,
  body: Record<string, unknown>
): string | undefined {
  if (path === "/admin/set-role") {
    return typeof body.role === "string"
      ? body.role
      : Array.isArray(body.role)
        ? body.role.filter((item): item is string => typeof item === "string").join(",")
        : undefined;
  }

  if (path === "/admin/update-user" && body.data && typeof body.data === "object") {
    const data = body.data as Record<string, unknown>;
    if (typeof data.role === "string") return data.role;
    if (Array.isArray(data.role)) {
      return data.role.filter((item): item is string => typeof item === "string").join(",");
    }
  }

  return undefined;
}

function extractTargetBanned(
  path: string,
  body: Record<string, unknown>
): boolean | undefined {
  if (path === "/admin/ban-user") return true;
  if (path === "/admin/update-user" && body.data && typeof body.data === "object") {
    const data = body.data as Record<string, unknown>;
    if (typeof data.banned === "boolean") return data.banned;
  }
  return undefined;
}

export function createAuth() {
  const vercelURL = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : undefined;
  const baseURL =
    process.env.BETTER_AUTH_URL ??
    vercelURL ??
    (process.env.NODE_ENV === "development" ? "http://localhost:3000" : undefined);
  const secret = process.env.BETTER_AUTH_SECRET;

  if (!baseURL) {
    throw new Error("BETTER_AUTH_URL must be set outside development.");
  }

  if (!secret || secret.length < 32) {
    throw new Error("BETTER_AUTH_SECRET must contain at least 32 characters.");
  }

  return betterAuth({
    appName: "Webza Admin",
    baseURL,
    secret,
    database: getMysqlPool(),
    trustedOrigins: [
      SITE_URL,
      WWW_SITE_URL,
      "https://webza-v2.vercel.app",
      "https://webza.in",
      "http://localhost:3000",
    ],
    emailAndPassword: {
      enabled: true,
      disableSignUp: true,
      minPasswordLength: 8,
      maxPasswordLength: 128,
      revokeSessionsOnPasswordReset: true,
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
      freshAge: 60 * 60 * 2,
    },
    rateLimit: {
      enabled: true,
      storage: "database",
      window: 60,
      max: 60,
      customRules: {
        "/sign-in/email": { window: 900, max: 10 },
        "/two-factor/*": { window: 900, max: 10 },
        "/change-password": { window: 900, max: 10 },
        "/admin/*": { window: 60, max: 30 },
      },
    },
    advanced: {
      useSecureCookies: process.env.NODE_ENV === "production",
      defaultCookieAttributes: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
      },
      ipAddress: {
        ipAddressHeaders: ["cf-connecting-ip", "x-real-ip", "x-forwarded-for"],
      },
    },
    disabledPaths: [
      "/admin/impersonate-user",
      "/admin/stop-impersonating",
    ],
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        if (!ctx.path || !guardedAdminPaths.has(ctx.path)) {
          return;
        }

        const body =
          ctx.body && typeof ctx.body === "object"
            ? (ctx.body as Record<string, unknown>)
            : null;
        const targetUserId =
          body && typeof body.userId === "string" ? body.userId : "";

        if (!targetUserId) {
          return;
        }

        const session = await getAuthoritativeSessionFromCtx(ctx);
        if (!session?.user?.id) {
          return;
        }

        try {
          await assertCanModifyAdminStatus({
            actorUserId: session.user.id,
            targetUserId,
            nextRole: extractTargetRole(ctx.path, body ?? {}),
            nextBanned: extractTargetBanned(ctx.path, body ?? {}),
            isDelete: ctx.path === "/admin/remove-user",
          });
        } catch (guardError) {
          if (guardError instanceof AdminGuardError) {
            throw new APIError("BAD_REQUEST", {
              message: guardError.message,
            });
          }
          throw guardError;
        }
      }),
    },
    plugins: [
      admin({
        bannedUserMessage:
          "Your administrator account has been suspended. Contact another Webza administrator.",
      }),
      twoFactor({
        issuer: "Webza Admin",
        totpOptions: {
          digits: 6,
          period: 30,
        },
        backupCodeOptions: {
          amount: 10,
          length: 10,
          storeBackupCodes: "encrypted",
        },
        accountLockout: {
          enabled: true,
          maxFailedAttempts: 10,
          durationSeconds: 900,
        },
      }),
    ],
  });
}
