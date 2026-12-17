"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import type { ManagedProject } from "@/types/project";
import AdminEnquiriesPanel from "./AdminEnquiriesPanel";
import AdminManagersPanel from "./AdminManagersPanel";
import AdminSecurityPanel from "./AdminSecurityPanel";
import type {
  ManagedAdminUser,
  ProjectsResponse,
  UsersResponse,
} from "./types";
import styles from "./AdminDashboard.module.scss";

type DashboardTab = "enquiries" | "projects" | "admins" | "security";

export default function AdminDashboard() {
  const {
    data: session,
    isPending: isSessionPending,
    refetch: refetchSession,
  } = authClient.useSession();
  const [activeTab, setActiveTab] = useState<DashboardTab>("enquiries");
  const [newEnquiryCount, setNewEnquiryCount] = useState(0);
  const [projects, setProjects] = useState<ManagedProject[]>([]);
  const [users, setUsers] = useState<ManagedAdminUser[]>([]);
  const [editingProject, setEditingProject] =
    useState<ManagedProject | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loginError, setLoginError] = useState("");
  const [needsTwoFactor, setNeedsTwoFactor] = useState(false);
  const [useBackupCode, setUseBackupCode] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const fetchDashboard = useCallback(async () => {
    const [projectResponse, usersResponse] = await Promise.all([
      fetch("/api/admin/projects", { cache: "no-store" }),
      fetch("/api/admin/users", { cache: "no-store" }),
    ]);

    const projectResult: ProjectsResponse = await projectResponse.json();
    const usersResult: UsersResponse = await usersResponse.json();

    if (!projectResponse.ok || !Array.isArray(projectResult.projects)) {
      throw new Error(
        projectResult.error ?? "The project list could not be loaded."
      );
    }

    if (!usersResponse.ok || !Array.isArray(usersResult.users)) {
      throw new Error(
        usersResult.error ?? "Administrator accounts could not be loaded."
      );
    }

    return {
      projects: projectResult.projects,
      users: usersResult.users,
    };
  }, []);

  const loadDashboard = useCallback(async () => {
    try {
      const dashboard = await fetchDashboard();
      setError("");
      setProjects(dashboard.projects);
      setUsers(dashboard.users);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "The dashboard could not be loaded."
      );
    } finally {
      setIsLoading(false);
    }
  }, [fetchDashboard]);

  const refreshAll = useCallback(async () => {
    setIsLoading(true);
    await Promise.all([loadDashboard(), refetchSession()]);
  }, [loadDashboard, refetchSession]);

  useEffect(() => {
    if (session?.user.role !== "admin" || session.user.banned) {
      return;
    }

    let active = true;
    async function loadInitialDashboard() {
      try {
        const dashboard = await fetchDashboard();
        if (active) {
          setError("");
          setProjects(dashboard.projects);
          setUsers(dashboard.users);
        }
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "The dashboard could not be loaded."
          );
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadInitialDashboard();
    return () => {
      active = false;
    };
  }, [fetchDashboard, session?.user.banned, session?.user.id, session?.user.role]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError("");
    setIsSigningIn(true);
    const formData = new FormData(event.currentTarget);

    try {
      const result = await authClient.signIn.email({
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
      });

      if (result.error) {
        setLoginError(result.error.message ?? "Sign-in failed.");
        return;
      }

      const data = result.data as { twoFactorRedirect?: boolean } | null;
      if (data?.twoFactorRedirect) {
        setNeedsTwoFactor(true);
        setUseBackupCode(false);
      }
    } catch (signInError) {
      setLoginError(
        signInError instanceof Error ? signInError.message : "Sign-in failed."
      );
    } finally {
      setIsSigningIn(false);
    }
  }

  async function handleTwoFactorVerify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError("");
    setIsSigningIn(true);
    const formData = new FormData(event.currentTarget);
    const code = String(formData.get("code") ?? "").trim();
    const trustDevice = formData.get("trustDevice") === "on";

    try {
      const result = useBackupCode
        ? await authClient.twoFactor.verifyBackupCode({ code, trustDevice })
        : await authClient.twoFactor.verifyTotp({ code, trustDevice });

      if (result.error) {
        setLoginError(
          result.error.message ?? "Two-factor verification failed."
        );
        return;
      }

      setNeedsTwoFactor(false);
      setUseBackupCode(false);
      await refetchSession();
    } catch (verifyError) {
      setLoginError(
        verifyError instanceof Error
          ? verifyError.message
          : "Two-factor verification failed."
      );
    } finally {
      setIsSigningIn(false);
    }
  }

  async function handleProjectSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setError("");
    setMessage("");
    setIsSaving(true);

    try {
      const response = await fetch(
        editingProject
          ? `/api/admin/projects/${editingProject.id}`
          : "/api/admin/projects",
        {
          method: editingProject ? "PATCH" : "POST",
          body: formData,
        }
      );
      const result: ProjectsResponse = await response.json();

      if (!response.ok) {
        throw new Error(result.error ?? "The project could not be saved.");
      }

      setEditingProject(null);
      form.reset();
      setMessage(editingProject ? "Project updated." : "Project uploaded.");
      setIsLoading(true);
      await loadDashboard();
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "The project could not be saved."
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function handleProjectDelete(project: ManagedProject) {
    if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) {
      return;
    }

    setError("");
    setMessage("");

    try {
      const response = await fetch(`/api/admin/projects/${project.id}`, {
        method: "DELETE",
      });
      const result: ProjectsResponse = await response.json();

      if (!response.ok) {
        throw new Error(result.error ?? "The project could not be deleted.");
      }

      if (editingProject?.id === project.id) {
        setEditingProject(null);
      }

      setMessage(
        result.warning ??
          (result.deleted ? "Project deleted." : "Project removed.")
      );
      setIsLoading(true);
      await loadDashboard();
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "The project could not be deleted."
      );
    }
  }

  async function handleSignOut() {
    try {
      await authClient.signOut();
      setProjects([]);
      setUsers([]);
      setMessage("");
      setError("");
      setNeedsTwoFactor(false);
      setUseBackupCode(false);
    } catch (signOutError) {
      setError(
        signOutError instanceof Error
          ? signOutError.message
          : "Could not sign out."
      );
    }
  }

  if (isSessionPending) {
    return (
      <main className={styles.page}>
        <p className={styles.status} role="status">
          Checking administrator session...
        </p>
      </main>
    );
  }

  if (!session) {
    return (
      <main className={styles.page}>
        <section className={styles.loginCard} aria-labelledby="admin-title">
          <Link className={styles.brand} href="/">
            WEBZA<span>.</span>
          </Link>
          <p className={styles.eyebrow}>
            {needsTwoFactor ? "TWO-FACTOR VERIFICATION" : "SECURE WORKSPACE"}
          </p>
          <h1 id="admin-title">
            {needsTwoFactor ? "Verify your identity" : "Administrator sign in"}
          </h1>

          {!needsTwoFactor ? (
            <>
              <p className={styles.intro}>
                Sign in with an account created by a Webza administrator.
              </p>
              <form className={styles.form} onSubmit={handleLogin}>
                <label>
                  Email
                  <input
                    autoComplete="username"
                    name="email"
                    required
                    type="email"
                  />
                </label>
                <label>
                  Password
                  <input
                    autoComplete="current-password"
                    name="password"
                    required
                    type="password"
                  />
                </label>
                {loginError && (
                  <p className={styles.error} role="alert">
                    {loginError}
                  </p>
                )}
                <button
                  className={styles.primaryButton}
                  disabled={isSigningIn}
                  type="submit"
                >
                  {isSigningIn ? "Signing in..." : "Sign in"}
                </button>
              </form>
            </>
          ) : (
            <>
              <p className={styles.intro}>
                {useBackupCode
                  ? "Enter one of your saved recovery backup codes."
                  : "Enter the 6-digit code from your authenticator app."}
              </p>
              <form className={styles.form} onSubmit={handleTwoFactorVerify}>
                <label>
                  {useBackupCode ? "Backup code" : "Authentication code"}
                  <input
                    autoComplete="one-time-code"
                    inputMode={useBackupCode ? "text" : "numeric"}
                    maxLength={24}
                    name="code"
                    placeholder={useBackupCode ? "xxxx-xxxx" : "123456"}
                    required
                  />
                </label>
                <label className={styles.checkboxRow}>
                  <input name="trustDevice" type="checkbox" />
                  <span>Trust this device for 30 days</span>
                </label>
                {loginError && (
                  <p className={styles.error} role="alert">
                    {loginError}
                  </p>
                )}
                <button
                  className={styles.primaryButton}
                  disabled={isSigningIn}
                  type="submit"
                >
                  {isSigningIn ? "Verifying..." : "Verify & continue"}
                </button>
                <div className={styles.formActions}>
                  <button
                    className={styles.secondaryButton}
                    onClick={() => {
                      setLoginError("");
                      setUseBackupCode((prev) => !prev);
                    }}
                    type="button"
                  >
                    {useBackupCode ? "Use authenticator code" : "Use backup code"}
                  </button>
                  <button
                    className={styles.secondaryButton}
                    onClick={() => {
                      setLoginError("");
                      setNeedsTwoFactor(false);
                      setUseBackupCode(false);
                    }}
                    type="button"
                  >
                    Back
                  </button>
                </div>
              </form>
            </>
          )}

          <Link className={styles.backLink} href="/">
            Back to Webza
          </Link>
        </section>
      </main>
    );
  }

  if (session.user.role !== "admin" || session.user.banned) {
    return (
      <main className={styles.page}>
        <section className={styles.loginCard}>
          <p className={styles.eyebrow}>ACCESS DENIED</p>
          <h1>
            {session.user.banned
              ? "Account suspended"
              : "Administrator access required"}
          </h1>
          <button
            className={styles.secondaryButton}
            onClick={() => void handleSignOut()}
            type="button"
          >
            Sign out
          </button>
        </section>
      </main>
    );
  }

  const currentManagedUser = users.find((u) => u.id === session.user.id);
  const twoFactorEnabled =
    currentManagedUser?.twoFactorEnabled ??
    Boolean((session.user as { twoFactorEnabled?: boolean }).twoFactorEnabled);

  return (
    <main className={styles.page}>
      <div className={styles.dashboard}>
        <header className={styles.header}>
          <div>
            <Link className={styles.brand} href="/">
              WEBZA<span>.</span>
            </Link>
            <p className={styles.eyebrow}>PORTFOLIO CONTROL ROOM</p>
            <h1>Manage Webza</h1>
          </div>
          <div className={styles.account}>
            <span>{session.user.email}</span>
            <button
              className={styles.secondaryButton}
              onClick={() => void handleSignOut()}
              type="button"
            >
              Sign out
            </button>
          </div>
        </header>

        <nav className={styles.tabNav} aria-label="Dashboard sections">
          <button
            className={
              activeTab === "enquiries" ? styles.tabActive : styles.tabButton
            }
            onClick={() => {
              setActiveTab("enquiries");
              setError("");
              setMessage("");
            }}
            type="button"
          >
            Enquiries{newEnquiryCount > 0 ? ` (${newEnquiryCount} new)` : ""}
          </button>
          <button
            className={
              activeTab === "projects" ? styles.tabActive : styles.tabButton
            }
            onClick={() => {
              setActiveTab("projects");
              setError("");
              setMessage("");
            }}
            type="button"
          >
            Projects ({projects.length})
          </button>
          <button
            className={
              activeTab === "admins" ? styles.tabActive : styles.tabButton
            }
            onClick={() => {
              setActiveTab("admins");
              setError("");
              setMessage("");
            }}
            type="button"
          >
            Administrators ({users.length})
          </button>
          <button
            className={
              activeTab === "security" ? styles.tabActive : styles.tabButton
            }
            onClick={() => {
              setActiveTab("security");
              setError("");
              setMessage("");
            }}
            type="button"
          >
            Account &amp; Security {twoFactorEnabled ? "• 2FA" : ""}
          </button>
        </nav>

        {(error || message) && (
          <p className={error ? styles.error : styles.notice} role="status">
            {error || message}
          </p>
        )}

        {activeTab === "projects" && (
          <>
            <section className={styles.panel} aria-labelledby="project-form-title">
              <div className={styles.panelHeading}>
                <p className={styles.eyebrow}>
                  {editingProject ? "EDIT PROJECT" : "NEW PROJECT"}
                </p>
                <h2 id="project-form-title">
                  {editingProject ? "Update project" : "Upload a project"}
                </h2>
              </div>
              <form
                key={editingProject?.id ?? "new-project"}
                className={styles.form}
                onSubmit={handleProjectSave}
              >
                <label>
                  Project name
                  <input
                    autoComplete="off"
                    defaultValue={editingProject?.title ?? ""}
                    maxLength={120}
                    name="title"
                    required
                  />
                </label>
                <label>
                  Categories
                  <input
                    defaultValue={editingProject?.categories.join(", ") ?? ""}
                    maxLength={512}
                    name="categories"
                    placeholder="Branding, Web Design"
                    required
                  />
                  <span className={styles.hint}>
                    Separate categories with commas.
                  </span>
                </label>
                <div className={styles.inlineFields}>
                  <label>
                    Client / Company
                    <input
                      autoComplete="off"
                      defaultValue={editingProject?.client ?? ""}
                      maxLength={255}
                      name="client"
                      placeholder="e.g. Thekha Coffee"
                    />
                  </label>
                  <label>
                    Year
                    <input
                      autoComplete="off"
                      defaultValue={
                        editingProject?.year ??
                        new Date().getFullYear().toString()
                      }
                      maxLength={30}
                      name="year"
                      placeholder="2026"
                    />
                  </label>
                </div>
                <label>
                  Live Website URL (optional)
                  <input
                    autoComplete="off"
                    defaultValue={editingProject?.liveUrl ?? ""}
                    maxLength={512}
                    name="liveUrl"
                    placeholder="https://example.com"
                    type="url"
                  />
                </label>
                <label>
                  Short description
                  <textarea
                    defaultValue={editingProject?.description ?? ""}
                    maxLength={500}
                    name="description"
                    rows={3}
                  />
                </label>
                {!editingProject && (
                  <label>
                    Cover image
                    <input
                      accept="image/jpeg,image/png,image/webp"
                      name="image"
                      required
                      type="file"
                    />
                    <span className={styles.hint}>
                      JPEG, PNG, or WebP; maximum 10 MB.
                    </span>
                  </label>
                )}
                {editingProject && (
                  <p className={styles.hint}>
                    The current cover image is kept. Delete and recreate the
                    project to replace it.
                  </p>
                )}
                <div className={styles.inlineFields}>
                  <label>
                    Visibility
                    <select
                      defaultValue={
                        editingProject
                          ? editingProject.isPublished
                            ? "true"
                            : "false"
                          : "true"
                      }
                      name="isPublished"
                    >
                      <option value="true">Published</option>
                      <option value="false">Draft</option>
                    </select>
                  </label>
                  <label>
                    Display order
                    <input
                      defaultValue={editingProject?.sortOrder ?? 0}
                      max={10000}
                      min={0}
                      name="sortOrder"
                      type="number"
                    />
                  </label>
                </div>
                <div className={styles.formActions}>
                  <button
                    className={styles.primaryButton}
                    disabled={isSaving}
                    type="submit"
                  >
                    {isSaving
                      ? "Saving..."
                      : editingProject
                        ? "Save changes"
                        : "Upload project"}
                  </button>
                  {editingProject && (
                    <button
                      className={styles.secondaryButton}
                      onClick={() => setEditingProject(null)}
                      type="button"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </section>

            <section
              className={styles.projectList}
              aria-labelledby="projects-title"
            >
              <div className={styles.listHeading}>
                <div>
                  <p className={styles.eyebrow}>PORTFOLIO</p>
                  <h2 id="projects-title">Projects ({projects.length})</h2>
                </div>
                <button
                  className={styles.secondaryButton}
                  disabled={isLoading}
                  onClick={() => {
                    setIsLoading(true);
                    void loadDashboard();
                  }}
                  type="button"
                >
                  {isLoading ? "Refreshing..." : "Refresh"}
                </button>
              </div>
              {projects.length === 0 ? (
                <p className={styles.emptyState}>
                  {isLoading
                    ? "Loading projects..."
                    : "No projects uploaded yet."}
                </p>
              ) : (
                <div className={styles.projectListGrid}>
                  {projects.map((project) => (
                    <article className={styles.projectCard} key={project.id}>
                      <div className={styles.projectImage}>
                        <Image
                          alt=""
                          fill
                          sizes="(max-width: 700px) 40vw, 180px"
                          src={project.image}
                        />
                      </div>
                      <div className={styles.projectInfo}>
                        <span
                          className={
                            project.isPublished
                              ? styles.published
                              : styles.draft
                          }
                        >
                          {project.isPublished ? "Published" : "Draft"}
                        </span>
                        <h3>{project.title}</h3>
                        <p>{project.category}</p>
                      </div>
                      <div className={styles.projectActions}>
                        <button
                          className={styles.secondaryButton}
                          onClick={() => setEditingProject(project)}
                          type="button"
                        >
                          Edit
                        </button>
                        <button
                          className={styles.secondaryButton}
                          onClick={() => void handleProjectDelete(project)}
                          type="button"
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {activeTab === "enquiries" && (
          <AdminEnquiriesPanel
            onError={setError}
            onNewCount={setNewEnquiryCount}
            onNotice={setMessage}
          />
        )}

        {activeTab === "admins" && (
          <AdminManagersPanel
            currentUserId={session.user.id}
            isLoading={isLoading}
            onError={setError}
            onNotice={setMessage}
            onRefresh={refreshAll}
            users={users}
          />
        )}

        {activeTab === "security" && (
          <AdminSecurityPanel
            onError={setError}
            onNotice={setMessage}
            onRefresh={refreshAll}
            twoFactorEnabled={twoFactorEnabled}
            userEmail={session.user.email}
          />
        )}
      </div>
    </main>
  );
}
