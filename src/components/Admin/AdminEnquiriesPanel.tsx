"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import styles from "./AdminDashboard.module.scss";

type EnquiryStatus = "new" | "contacted" | "closed";

interface Enquiry {
  id: number;
  company: string;
  email: string;
  phone: string | null;
  message: string | null;
  source: string;
  pageUrl: string | null;
  emailSent: boolean;
  status: EnquiryStatus;
  createdAt: string;
}

const STATUS_LABELS: Record<EnquiryStatus, string> = {
  new: "New",
  contacted: "Contacted",
  closed: "Closed",
};

const STATUS_BADGES: Record<EnquiryStatus, string> = {
  new: styles.badgeAdmin,
  contacted: styles.badgeSuccess,
  closed: styles.badgeMuted,
};

const SOURCE_LABELS: Record<string, string> = {
  "start-project": "Start a Project popup",
  "contact-page": "Contact page",
};

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

function whatsappLink(phone: string): string {
  let digits = phone.replace(/\D/g, "");
  if (digits.length === 10) digits = `91${digits}`;
  return `https://wa.me/${digits}`;
}

function pagePath(url: string): string {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

async function readError(response: Response, fallback: string): Promise<string> {
  const body = (await response.json().catch(() => null)) as { error?: string } | null;
  return body?.error ?? fallback;
}

async function fetchEnquiries(): Promise<Enquiry[] | string> {
  try {
    const response = await fetch("/api/admin/enquiries", { cache: "no-store" });
    if (!response.ok) return readError(response, "Enquiries could not be loaded.");
    const body = (await response.json()) as { enquiries: Enquiry[] };
    return body.enquiries;
  } catch {
    return "Enquiries could not be loaded.";
  }
}

interface AdminEnquiriesPanelProps {
  onNotice: (message: string) => void;
  onError: (message: string) => void;
  onNewCount: (count: number) => void;
}

export default function AdminEnquiriesPanel({
  onNotice,
  onError,
  onNewCount,
}: AdminEnquiriesPanelProps) {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [filter, setFilter] = useState<"all" | EnquiryStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const applyResult = useCallback(
    (result: Enquiry[] | string) => {
      if (typeof result === "string") onError(result);
      else setEnquiries(result);
      setIsLoading(false);
    },
    [onError]
  );

  useEffect(() => {
    let active = true;
    fetchEnquiries().then((result) => {
      if (active) applyResult(result);
    });
    return () => {
      active = false;
    };
  }, [applyResult]);

  const reload = () => {
    setIsLoading(true);
    void fetchEnquiries().then(applyResult);
  };

  useEffect(() => {
    onNewCount(enquiries.filter((e) => e.status === "new").length);
  }, [enquiries, onNewCount]);

  const visible = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return enquiries.filter((enquiry) => {
      if (filter !== "all" && enquiry.status !== filter) return false;
      if (!query) return true;
      return [enquiry.company, enquiry.email, enquiry.phone ?? "", enquiry.message ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [enquiries, filter, searchQuery]);

  const changeStatus = async (enquiry: Enquiry, status: EnquiryStatus) => {
    setBusyId(enquiry.id);
    try {
      const response = await fetch(`/api/admin/enquiries/${enquiry.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) {
        onError(await readError(response, "The enquiry could not be updated."));
        return;
      }
      setEnquiries((list) => list.map((e) => (e.id === enquiry.id ? { ...e, status } : e)));
      onNotice(`${enquiry.company} marked as ${STATUS_LABELS[status].toLowerCase()}.`);
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (enquiry: Enquiry) => {
    if (!window.confirm(`Delete the enquiry from ${enquiry.company}? This cannot be undone.`)) return;
    setBusyId(enquiry.id);
    try {
      const response = await fetch(`/api/admin/enquiries/${enquiry.id}`, { method: "DELETE" });
      if (!response.ok) {
        onError(await readError(response, "The enquiry could not be deleted."));
        return;
      }
      setEnquiries((list) => list.filter((e) => e.id !== enquiry.id));
      onNotice(`Enquiry from ${enquiry.company} deleted.`);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className={styles.panel} aria-labelledby="enquiries-title">
      <div className={styles.listHeading}>
        <div>
          <p className={styles.eyebrow}>Leads</p>
          <h2 id="enquiries-title">Website enquiries</h2>
        </div>
        <button
          className={styles.secondaryButton}
          disabled={isLoading}
          onClick={reload}
          type="button"
        >
          {isLoading ? "Loading…" : "Refresh"}
        </button>
      </div>

      <div className={styles.filterBar}>
        <input
          aria-label="Search enquiries"
          className={styles.searchInput}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search name, email, phone or message"
          type="search"
          value={searchQuery}
        />
        <select
          aria-label="Filter by status"
          className={styles.filterSelect}
          onChange={(event) => setFilter(event.target.value as "all" | EnquiryStatus)}
          value={filter}
        >
          <option value="all">All ({enquiries.length})</option>
          {(Object.keys(STATUS_LABELS) as EnquiryStatus[]).map((status) => (
            <option key={status} value={status}>
              {STATUS_LABELS[status]} ({enquiries.filter((e) => e.status === status).length})
            </option>
          ))}
        </select>
      </div>

      {!isLoading && visible.length === 0 && (
        <p className={styles.emptyState}>
          {enquiries.length === 0 ? "No enquiries yet." : "No enquiries match this filter."}
        </p>
      )}

      <div className={styles.userList}>
        {visible.map((enquiry) => (
          <article className={styles.userCard} key={enquiry.id}>
            <div className={styles.userHeader}>
              <div className={styles.userIdentity}>
                <div className={styles.userTitleRow}>
                  <h3>{enquiry.company}</h3>
                  <span className={STATUS_BADGES[enquiry.status]}>
                    {STATUS_LABELS[enquiry.status]}
                  </span>
                  {!enquiry.emailSent && (
                    <span className={styles.badgeDanger} title="The email alert for this lead was not sent">
                      No email alert
                    </span>
                  )}
                </div>
                <p className={styles.userEmail}>
                  <a href={`mailto:${enquiry.email}`}>{enquiry.email}</a>
                  {enquiry.phone && (
                    <>
                      {" · "}
                      <a href={`tel:${enquiry.phone.replace(/[^+\d]/g, "")}`}>{enquiry.phone}</a>
                      {" · "}
                      <a href={whatsappLink(enquiry.phone)} rel="noopener noreferrer" target="_blank">
                        WhatsApp
                      </a>
                    </>
                  )}
                </p>
                <p className={styles.userEmail}>
                  {dateFormat.format(new Date(enquiry.createdAt))} ·{" "}
                  {SOURCE_LABELS[enquiry.source] ?? enquiry.source}
                  {enquiry.pageUrl && <> · {pagePath(enquiry.pageUrl)}</>}
                </p>
                {enquiry.message && (
                  <p className={styles.hint} style={{ whiteSpace: "pre-wrap" }}>
                    {enquiry.message}
                  </p>
                )}
              </div>

              <div className={styles.userActions}>
                <select
                  aria-label={`Status of ${enquiry.company}`}
                  className={styles.filterSelect}
                  disabled={busyId === enquiry.id}
                  onChange={(event) => void changeStatus(enquiry, event.target.value as EnquiryStatus)}
                  value={enquiry.status}
                >
                  {(Object.keys(STATUS_LABELS) as EnquiryStatus[]).map((status) => (
                    <option key={status} value={status}>
                      {STATUS_LABELS[status]}
                    </option>
                  ))}
                </select>
                <button
                  className={styles.dangerButton}
                  disabled={busyId === enquiry.id}
                  onClick={() => void remove(enquiry)}
                  type="button"
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
