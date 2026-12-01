"use client";

import { useMemo, useState, type FormEvent } from "react";
import type { ManagedAdminUser, ManagedRole, UsersResponse } from "./types";
import styles from "./AdminDashboard.module.scss";

type ActivePanelMode =
  | { type: "edit"; userId: string }
  | { type: "password"; userId: string }
  | { type: "ban"; userId: string }
  | null;

type UserFilter = "all" | "active" | "banned" | "admins";

interface AdminManagersPanelProps {
  currentUserId: string;
  users: ManagedAdminUser[];
  isLoading: boolean;
  onRefresh: () => Promise<void>;
  onNotice: (message: string) => void;
  onError: (message: string) => void;
}

async function readJsonSafe<T>(response: Response): Promise<T> {
  try {
    return (await response.json()) as T;
  } catch {
    return {} as T;
  }
}

export default function AdminManagersPanel({
  currentUserId,
  users,
  isLoading,
  onRefresh,
  onNotice,
  onError,
}: AdminManagersPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<UserFilter>("all");
  const [activeMode, setActiveMode] = useState<ActivePanelMode>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activeAdminCount = useMemo(
    () => users.filter((u) => u.role === "admin" && !u.banned).length,
    [users]
  );

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return users.filter((user) => {
      if (filter === "active" && user.banned) return false;
      if (filter === "banned" && !user.banned) return false;
      if (filter === "admins" && user.role !== "admin") return false;
      if (!query) return true;
      return (
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
      );
    });
  }, [users, searchQuery, filter]);

  async function handleCreateUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    onError("");
    onNotice("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(formData.get("name") ?? ""),
          email: String(formData.get("email") ?? ""),
          password: String(formData.get("password") ?? ""),
          role: String(formData.get("role") ?? "admin"),
        }),
      });
      const result = await readJsonSafe<UsersResponse>(response);

      if (!response.ok) {
        throw new Error(
          result.error ?? "The administrator account could not be created."
        );
      }

      form.reset();
      onNotice("Administrator account created.");
      await onRefresh();
    } catch (err) {
      onError(
        err instanceof Error
          ? err.message
          : "The administrator account could not be created."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function patchUser(
    userId: string,
    payload: Record<string, unknown>,
    successMessage: string
  ) {
    onError("");
    onNotice("");
    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/admin/users/${encodeURIComponent(userId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await readJsonSafe<UsersResponse>(response);

      if (!response.ok) {
        throw new Error(result.error ?? "The account could not be updated.");
      }

      setActiveMode(null);
      onNotice(successMessage);
      await onRefresh();
    } catch (err) {
      onError(
        err instanceof Error ? err.message : "The account could not be updated."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleEditSubmit(
    event: FormEvent<HTMLFormElement>,
    user: ManagedAdminUser
  ) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const role = String(formData.get("role") ?? user.role) as ManagedRole;

    await patchUser(
      user.id,
      { name, email, role },
      `Updated profile for ${name || user.email}.`
    );
  }

  async function handlePasswordResetSubmit(
    event: FormEvent<HTMLFormElement>,
    user: ManagedAdminUser
  ) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newPassword = String(formData.get("newPassword") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (newPassword !== confirmPassword) {
      onError("The new passwords do not match.");
      return;
    }

    await patchUser(
      user.id,
      { newPassword },
      `Password reset for ${user.email}. Active sessions were signed out.`
    );
  }

  async function handleBanSubmit(
    event: FormEvent<HTMLFormElement>,
    user: ManagedAdminUser
  ) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const banReason = String(formData.get("banReason") ?? "").trim();

    await patchUser(
      user.id,
      { banned: true, banReason },
      `${user.email} has been banned and signed out.`
    );
  }

  async function handleUnban(user: ManagedAdminUser) {
    await patchUser(
      user.id,
      { banned: false },
      `${user.email} has been unbanned.`
    );
  }

  async function handleDelete(user: ManagedAdminUser) {
    if (
      !window.confirm(
        `Permanently delete "${user.name}" (${user.email})? This cannot be undone.`
      )
    ) {
      return;
    }

    onError("");
    onNotice("");
    setIsSubmitting(true);

    try {
      const response = await fetch(
        `/api/admin/users/${encodeURIComponent(user.id)}`,
        {
          method: "DELETE",
        }
      );
      const result = await readJsonSafe<UsersResponse>(response);

      if (!response.ok) {
        throw new Error(result.error ?? "The account could not be deleted.");
      }

      if (activeMode?.userId === user.id) {
        setActiveMode(null);
      }

      onNotice(`Deleted account ${user.email}.`);
      await onRefresh();
    } catch (err) {
      onError(
        err instanceof Error ? err.message : "The account could not be deleted."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={styles.managementGrid}>
      <section className={styles.panel} aria-labelledby="admins-create-title">
        <div className={styles.panelHeading}>
          <p className={styles.eyebrow}>TEAM ACCESS</p>
          <h2 id="admins-create-title">Add an administrator</h2>
        </div>
        <p className={styles.intro}>
          Create an account for a Webza team member. Administrators share equal
          access to projects and team settings.
        </p>
        <form className={styles.form} onSubmit={handleCreateUser}>
          <label>
            Name
            <input
              autoComplete="name"
              maxLength={120}
              name="name"
              placeholder="e.g. Haneem"
              required
            />
          </label>
          <label>
            Email
            <input
              autoComplete="email"
              maxLength={255}
              name="email"
              placeholder="name@webzainfotech.in"
              required
              type="email"
            />
          </label>
          <label>
            Role
            <select defaultValue="admin" name="role">
              <option value="admin">Administrator (Full Access)</option>
              <option value="user">Standard User (No Admin Access)</option>
            </select>
          </label>
          <label>
            Password
            <input
              autoComplete="new-password"
              maxLength={128}
              minLength={8}
              name="password"
              required
              type="password"
            />
            <span className={styles.hint}>
              Minimum 8 characters. Recommend enabling 2FA after sign-in.
            </span>
          </label>
          <button
            className={styles.primaryButton}
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Creating..." : "Create account"}
          </button>
        </form>
      </section>

      <section className={styles.panel} aria-labelledby="admins-manage-title">
        <div className={styles.listHeading}>
          <div className={styles.panelHeading}>
            <p className={styles.eyebrow}>DIRECTORY</p>
            <h2 id="admins-manage-title">
              Accounts ({filteredUsers.length} of {users.length})
            </h2>
          </div>
          <button
            className={styles.secondaryButton}
            disabled={isLoading || isSubmitting}
            onClick={() => void onRefresh()}
            type="button"
          >
            {isLoading ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        <div className={styles.filterBar}>
          <input
            aria-label="Search accounts by name or email"
            className={styles.searchInput}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or email..."
            type="search"
            value={searchQuery}
          />
          <select
            aria-label="Filter accounts"
            className={styles.filterSelect}
            onChange={(e) => setFilter(e.target.value as UserFilter)}
            value={filter}
          >
            <option value="all">All accounts</option>
            <option value="admins">Admins only</option>
            <option value="active">Active</option>
            <option value="banned">Banned</option>
          </select>
        </div>

        {filteredUsers.length === 0 ? (
          <p className={styles.emptyState}>No matching accounts found.</p>
        ) : (
          <div className={styles.userList}>
            {filteredUsers.map((user) => {
              const isSelf = user.id === currentUserId;
              const isLastActiveAdmin =
                user.role === "admin" && !user.banned && activeAdminCount <= 1;
              const lockReason = isSelf
                ? "You cannot ban or delete your own account."
                : isLastActiveAdmin
                  ? "At least one active administrator must remain."
                  : undefined;

              const modeForUser =
                activeMode?.userId === user.id ? activeMode.type : null;

              return (
                <article className={styles.userCard} key={user.id}>
                  <div className={styles.userHeader}>
                    <div className={styles.userIdentity}>
                      <div className={styles.userTitleRow}>
                        <h3>{user.name}</h3>
                        {isSelf && <span className={styles.badgeSelf}>You</span>}
                        <span
                          className={
                            user.role === "admin"
                              ? styles.badgeAdmin
                              : styles.badgeMuted
                          }
                        >
                          {user.role === "admin" ? "Admin" : "Standard"}
                        </span>
                        <span
                          className={
                            user.banned
                              ? styles.badgeDanger
                              : styles.badgeSuccess
                          }
                        >
                          {user.banned ? "Banned" : "Active"}
                        </span>
                        <span
                          className={
                            user.twoFactorEnabled
                              ? styles.badgeSuccess
                              : styles.badgeMuted
                          }
                        >
                          {user.twoFactorEnabled ? "2FA On" : "2FA Off"}
                        </span>
                      </div>
                      <p className={styles.userEmail}>{user.email}</p>
                      {user.banned && user.banReason && (
                        <p className={styles.banReason}>
                          Ban reason: {user.banReason}
                        </p>
                      )}
                    </div>

                    <div className={styles.userActions}>
                      <button
                        className={styles.secondaryButton}
                        disabled={isSubmitting}
                        onClick={() =>
                          setActiveMode(
                            modeForUser === "edit"
                              ? null
                              : { type: "edit", userId: user.id }
                          )
                        }
                        type="button"
                      >
                        {modeForUser === "edit" ? "Close" : "Edit"}
                      </button>
                      <button
                        className={styles.secondaryButton}
                        disabled={isSubmitting}
                        onClick={() =>
                          setActiveMode(
                            modeForUser === "password"
                              ? null
                              : { type: "password", userId: user.id }
                          )
                        }
                        type="button"
                      >
                        {modeForUser === "password" ? "Close" : "Reset password"}
                      </button>
                      {user.banned ? (
                        <button
                          className={styles.secondaryButton}
                          disabled={isSubmitting}
                          onClick={() => void handleUnban(user)}
                          type="button"
                        >
                          Unban
                        </button>
                      ) : (
                        <button
                          className={styles.dangerButton}
                          disabled={isSubmitting || Boolean(lockReason)}
                          onClick={() =>
                            setActiveMode(
                              modeForUser === "ban"
                                ? null
                                : { type: "ban", userId: user.id }
                            )
                          }
                          title={lockReason}
                          type="button"
                        >
                          {modeForUser === "ban" ? "Close" : "Ban"}
                        </button>
                      )}
                      <button
                        className={styles.dangerButton}
                        disabled={isSubmitting || Boolean(lockReason)}
                        onClick={() => void handleDelete(user)}
                        title={lockReason}
                        type="button"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  {modeForUser === "edit" && (
                    <form
                      className={`${styles.form} ${styles.inlineDrawer}`}
                      onSubmit={(e) => void handleEditSubmit(e, user)}
                    >
                      <div className={styles.inlineFields}>
                        <label>
                          Name
                          <input
                            defaultValue={user.name}
                            maxLength={120}
                            name="name"
                            required
                          />
                        </label>
                        <label>
                          Email
                          <input
                            defaultValue={user.email}
                            maxLength={255}
                            name="email"
                            required
                            type="email"
                          />
                        </label>
                      </div>
                      <label>
                        Role
                        <select
                          defaultValue={user.role}
                          disabled={isSelf || isLastActiveAdmin}
                          name="role"
                        >
                          <option value="admin">Administrator</option>
                          <option value="user">Standard User</option>
                        </select>
                        {(isSelf || isLastActiveAdmin) && (
                          <span className={styles.hint}>
                            {isSelf
                              ? "You cannot demote your own administrator role."
                              : "Role cannot be removed from the last active administrator."}
                          </span>
                        )}
                      </label>
                      <div className={styles.formActions}>
                        <button
                          className={styles.primaryButton}
                          disabled={isSubmitting}
                          type="submit"
                        >
                          Save changes
                        </button>
                        <button
                          className={styles.secondaryButton}
                          onClick={() => setActiveMode(null)}
                          type="button"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  {modeForUser === "password" && (
                    <form
                      className={`${styles.form} ${styles.inlineDrawer}`}
                      onSubmit={(e) => void handlePasswordResetSubmit(e, user)}
                    >
                      <div className={styles.inlineFields}>
                        <label>
                          New password
                          <input
                            autoComplete="new-password"
                            maxLength={128}
                            minLength={8}
                            name="newPassword"
                            required
                            type="password"
                          />
                        </label>
                        <label>
                          Confirm new password
                          <input
                            autoComplete="new-password"
                            maxLength={128}
                            minLength={8}
                            name="confirmPassword"
                            required
                            type="password"
                          />
                        </label>
                      </div>
                      <span className={styles.hint}>
                        Minimum 8 characters. Setting a new password signs out
                        other active sessions for this user.
                      </span>
                      <div className={styles.formActions}>
                        <button
                          className={styles.primaryButton}
                          disabled={isSubmitting}
                          type="submit"
                        >
                          Update password
                        </button>
                        <button
                          className={styles.secondaryButton}
                          onClick={() => setActiveMode(null)}
                          type="button"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  {modeForUser === "ban" && (
                    <form
                      className={`${styles.form} ${styles.inlineDrawer}`}
                      onSubmit={(e) => void handleBanSubmit(e, user)}
                    >
                      <label>
                        Ban reason
                        <input
                          maxLength={300}
                          name="banReason"
                          placeholder="e.g. Team member offboarded or account compromised"
                          required
                        />
                      </label>
                      <div className={styles.formActions}>
                        <button
                          className={styles.dangerButtonSolid}
                          disabled={isSubmitting}
                          type="submit"
                        >
                          Confirm ban &amp; revoke sessions
                        </button>
                        <button
                          className={styles.secondaryButton}
                          onClick={() => setActiveMode(null)}
                          type="button"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
