"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import QRCode from "qrcode";
import { authClient } from "@/lib/auth-client";
import styles from "./AdminDashboard.module.scss";

interface AdminSecurityPanelProps {
  userEmail: string;
  twoFactorEnabled: boolean;
  onRefresh: () => Promise<void>;
  onNotice: (message: string) => void;
  onError: (message: string) => void;
}

interface PendingTwoFactorSetup {
  totpURI: string;
  secret: string;
  backupCodes: string[];
}

function extractTotpSecret(totpURI: string): string {
  try {
    return new URL(totpURI).searchParams.get("secret") ?? "";
  } catch {
    return "";
  }
}

export default function AdminSecurityPanel({
  userEmail,
  twoFactorEnabled,
  onRefresh,
  onNotice,
  onError,
}: AdminSecurityPanelProps) {
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [isUpdating2FA, setIsUpdating2FA] = useState(false);
  const [pendingSetup, setPendingSetup] =
    useState<PendingTwoFactorSetup | null>(null);
  const [generatedBackupCodes, setGeneratedBackupCodes] = useState<
    string[] | null
  >(null);
  const [disableMode, setDisableMode] = useState(false);
  const [regenMode, setRegenMode] = useState(false);
  const qrCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!pendingSetup?.totpURI || !qrCanvasRef.current) return;

    void QRCode.toCanvas(qrCanvasRef.current, pendingSetup.totpURI, {
      width: 184,
      margin: 2,
      color: { dark: "#090909", light: "#ffffff" },
    });
  }, [pendingSetup?.totpURI]);

  async function handleChangeOwnPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const currentPassword = String(formData.get("currentPassword") ?? "");
    const newPassword = String(formData.get("newPassword") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");
    const revokeOtherSessions =
      formData.get("revokeOtherSessions") === "on";

    onError("");
    onNotice("");

    if (newPassword.length < 8 || newPassword.length > 128) {
      onError("New password must be between 8 and 128 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      onError("New password and confirmation do not match.");
      return;
    }

    setIsUpdatingPassword(true);
    try {
      const result = await authClient.changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions,
      });

      if (result.error) {
        throw new Error(
          result.error.message ?? "Your password could not be updated."
        );
      }

      form.reset();
      onNotice("Your password has been updated.");
    } catch (err) {
      onError(
        err instanceof Error
          ? err.message
          : "Your password could not be updated."
      );
    } finally {
      setIsUpdatingPassword(false);
    }
  }

  async function handleStart2FASetup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const password = String(formData.get("password") ?? "");

    onError("");
    onNotice("");
    setIsUpdating2FA(true);

    try {
      const result = await authClient.twoFactor.enable({ password });
      if (result.error) {
        throw new Error(
          result.error.message ?? "Could not start 2FA setup."
        );
      }

      const data = result.data as {
        totpURI?: string;
        backupCodes?: string[];
      } | null;

      if (!data?.totpURI) {
        throw new Error("Authenticator URI was not returned by the server.");
      }

      form.reset();
      setPendingSetup({
        totpURI: data.totpURI,
        secret: extractTotpSecret(data.totpURI),
        backupCodes: data.backupCodes ?? [],
      });
    } catch (err) {
      onError(
        err instanceof Error ? err.message : "Could not start 2FA setup."
      );
    } finally {
      setIsUpdating2FA(false);
    }
  }

  async function handleVerify2FASetup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const code = String(formData.get("code") ?? "").trim();

    onError("");
    onNotice("");
    setIsUpdating2FA(true);

    try {
      const result = await authClient.twoFactor.verifyTotp({ code });
      if (result.error) {
        throw new Error(result.error.message ?? "Invalid 6-digit code.");
      }

      setGeneratedBackupCodes(pendingSetup?.backupCodes ?? null);
      setPendingSetup(null);
      onNotice("Two-factor authentication is now enabled for your account.");
      await onRefresh();
    } catch (err) {
      onError(
        err instanceof Error ? err.message : "Could not verify TOTP code."
      );
    } finally {
      setIsUpdating2FA(false);
    }
  }

  async function handleRegenerateBackupCodes(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") ?? "");

    onError("");
    onNotice("");
    setIsUpdating2FA(true);

    try {
      const result = await authClient.twoFactor.generateBackupCodes({
        password,
      });
      if (result.error) {
        throw new Error(
          result.error.message ?? "Could not regenerate backup codes."
        );
      }

      const codes =
        (result.data as { backupCodes?: string[] } | null)?.backupCodes ?? [];
      setGeneratedBackupCodes(codes);
      setRegenMode(false);
      onNotice(
        "Generated fresh backup codes. Save them somewhere safe — previous codes no longer work."
      );
    } catch (err) {
      onError(
        err instanceof Error
          ? err.message
          : "Could not regenerate backup codes."
      );
    } finally {
      setIsUpdating2FA(false);
    }
  }

  async function handleDisable2FA(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") ?? "");

    onError("");
    onNotice("");
    setIsUpdating2FA(true);

    try {
      const result = await authClient.twoFactor.disable({ password });
      if (result.error) {
        throw new Error(result.error.message ?? "Could not disable 2FA.");
      }

      setDisableMode(false);
      setPendingSetup(null);
      setGeneratedBackupCodes(null);
      onNotice("Two-factor authentication has been disabled.");
      await onRefresh();
    } catch (err) {
      onError(
        err instanceof Error ? err.message : "Could not disable 2FA."
      );
    } finally {
      setIsUpdating2FA(false);
    }
  }

  async function handleCopyText(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      onNotice(`${label} copied to clipboard.`);
    } catch {
      onError(`Could not copy ${label.toLowerCase()} automatically.`);
    }
  }

  return (
    <div className={styles.managementGrid}>
      <section className={styles.panel} aria-labelledby="own-password-title">
        <div className={styles.panelHeading}>
          <p className={styles.eyebrow}>YOUR CREDENTIALS</p>
          <h2 id="own-password-title">Change your password</h2>
        </div>
        <p className={styles.intro}>
          Signed in as <strong>{userEmail}</strong>. Enter your current password
          to set a new one.
        </p>
        <form className={styles.form} onSubmit={handleChangeOwnPassword}>
          <label>
            Current password
            <input
              autoComplete="current-password"
              name="currentPassword"
              required
              type="password"
            />
          </label>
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
          <label className={styles.checkboxRow}>
            <input
              defaultChecked
              name="revokeOtherSessions"
              type="checkbox"
            />
            <span>Sign out all other active devices</span>
          </label>
          <button
            className={styles.primaryButton}
            disabled={isUpdatingPassword}
            type="submit"
          >
            {isUpdatingPassword ? "Updating..." : "Update my password"}
          </button>
        </form>
      </section>

      <section className={styles.panel} aria-labelledby="twofa-title">
        <div className={styles.listHeading}>
          <div className={styles.panelHeading}>
            <p className={styles.eyebrow}>TWO-FACTOR AUTHENTICATION</p>
            <h2 id="twofa-title">Authenticator App (TOTP)</h2>
          </div>
          <span
            className={
              twoFactorEnabled ? styles.badgeSuccess : styles.badgeMuted
            }
          >
            {twoFactorEnabled ? "Enabled" : "Not enabled"}
          </span>
        </div>

        <p className={styles.intro}>
          Protect your administrator account with a 6-digit code from Google
          Authenticator, 1Password, or Authy when signing in.
        </p>

        {!twoFactorEnabled && !pendingSetup && (
          <form className={styles.form} onSubmit={handleStart2FASetup}>
            <label>
              Confirm your current password to begin
              <input
                autoComplete="current-password"
                name="password"
                required
                type="password"
              />
            </label>
            <button
              className={styles.primaryButton}
              disabled={isUpdating2FA}
              type="submit"
            >
              {isUpdating2FA ? "Generating secret..." : "Set up 2FA"}
            </button>
          </form>
        )}

        {pendingSetup && (
          <div className={styles.twoFactorBox}>
            <p className={styles.hint}>
              1. Scan this QR code with your authenticator app, or enter the
              setup key manually.
            </p>
            <div className={styles.qrLayout}>
              <canvas
                aria-label="Two-factor setup QR code"
                className={styles.qrCanvas}
                ref={qrCanvasRef}
              />
              <div className={styles.qrDetails}>
                {pendingSetup.secret && (
                  <div>
                    <span className={styles.hint}>Manual setup key:</span>
                    <code className={styles.secretCode}>
                      {pendingSetup.secret}
                    </code>
                    <button
                      className={styles.secondaryButton}
                      onClick={() =>
                        void handleCopyText(pendingSetup.secret, "Setup key")
                      }
                      type="button"
                    >
                      Copy key
                    </button>
                  </div>
                )}
              </div>
            </div>

            {pendingSetup.backupCodes.length > 0 && (
              <div className={styles.backupBox}>
                <div className={styles.backupHeader}>
                  <span>2. Save your recovery backup codes</span>
                  <button
                    className={styles.secondaryButton}
                    onClick={() =>
                      void handleCopyText(
                        pendingSetup.backupCodes.join("\n"),
                        "Backup codes"
                      )
                    }
                    type="button"
                  >
                    Copy all
                  </button>
                </div>
                <div className={styles.backupGrid}>
                  {pendingSetup.backupCodes.map((code) => (
                    <code key={code}>{code}</code>
                  ))}
                </div>
              </div>
            )}

            <form className={styles.form} onSubmit={handleVerify2FASetup}>
              <label>
                3. Enter the 6-digit code from your authenticator app
                <input
                  autoComplete="one-time-code"
                  inputMode="numeric"
                  maxLength={10}
                  name="code"
                  placeholder="123456"
                  required
                />
              </label>
              <div className={styles.formActions}>
                <button
                  className={styles.primaryButton}
                  disabled={isUpdating2FA}
                  type="submit"
                >
                  {isUpdating2FA ? "Verifying..." : "Verify & enable 2FA"}
                </button>
                <button
                  className={styles.secondaryButton}
                  onClick={() => setPendingSetup(null)}
                  type="button"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {twoFactorEnabled && (
          <div className={styles.twoFactorBox}>
            <div className={styles.formActions}>
              <button
                className={styles.secondaryButton}
                disabled={isUpdating2FA}
                onClick={() => {
                  setRegenMode((prev) => !prev);
                  setDisableMode(false);
                }}
                type="button"
              >
                {regenMode ? "Cancel" : "Regenerate backup codes"}
              </button>
              <button
                className={styles.dangerButton}
                disabled={isUpdating2FA}
                onClick={() => {
                  setDisableMode((prev) => !prev);
                  setRegenMode(false);
                }}
                type="button"
              >
                {disableMode ? "Cancel" : "Disable 2FA"}
              </button>
            </div>

            {regenMode && (
              <form
                className={`${styles.form} ${styles.inlineDrawer}`}
                onSubmit={handleRegenerateBackupCodes}
              >
                <label>
                  Confirm your password to regenerate backup codes
                  <input
                    autoComplete="current-password"
                    name="password"
                    required
                    type="password"
                  />
                </label>
                <button
                  className={styles.primaryButton}
                  disabled={isUpdating2FA}
                  type="submit"
                >
                  Generate new backup codes
                </button>
              </form>
            )}

            {disableMode && (
              <form
                className={`${styles.form} ${styles.inlineDrawer}`}
                onSubmit={handleDisable2FA}
              >
                <label>
                  Confirm your password to disable 2FA
                  <input
                    autoComplete="current-password"
                    name="password"
                    required
                    type="password"
                  />
                </label>
                <button
                  className={styles.dangerButtonSolid}
                  disabled={isUpdating2FA}
                  type="submit"
                >
                  Confirm disable 2FA
                </button>
              </form>
            )}
          </div>
        )}

        {generatedBackupCodes && generatedBackupCodes.length > 0 && (
          <div className={styles.backupBox}>
            <div className={styles.backupHeader}>
              <span>Recovery backup codes (store offline)</span>
              <button
                className={styles.secondaryButton}
                onClick={() =>
                  void handleCopyText(
                    generatedBackupCodes.join("\n"),
                    "Backup codes"
                  )
                }
                type="button"
              >
                Copy all
              </button>
            </div>
            <div className={styles.backupGrid}>
              {generatedBackupCodes.map((code) => (
                <code key={code}>{code}</code>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
