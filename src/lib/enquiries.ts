import "server-only";
import nodemailer from "nodemailer";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { getMysqlPool } from "@/lib/mysql";
import { CONTACT_EMAIL } from "@/lib/site";

export interface Enquiry {
  company: string;
  email: string;
  phone: string;
  message: string;
  source: string;
  pageUrl: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+0-9().\s-]{7,20}$/;
const SOURCES = new Set(["start-project", "contact-page"]);

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Returns the cleaned enquiry, or an error message for the visitor. */
export function parseEnquiry(body: unknown): Enquiry | string {
  const data = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const enquiry: Enquiry = {
    company: text(data.company, 160),
    email: text(data.email, 254).toLowerCase(),
    phone: text(data.phone, 32),
    message: text(data.message, 5000),
    source: text(data.source, 40),
    pageUrl: text(data.pageUrl, 500),
  };

  if (!enquiry.company) return "Please enter your company or name.";
  if (!EMAIL_PATTERN.test(enquiry.email)) return "Please enter a valid email address.";
  if (enquiry.phone && !PHONE_PATTERN.test(enquiry.phone)) return "Please enter a valid phone number.";
  if (!SOURCES.has(enquiry.source)) enquiry.source = "website";
  return enquiry;
}

export async function saveEnquiry(
  enquiry: Enquiry,
  meta: { ip: string; userAgent: string }
): Promise<number> {
  const [result] = await getMysqlPool().execute<ResultSetHeader>(
    `INSERT INTO enquiries (company, email, phone, message, source, page_url, ip, user_agent)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      enquiry.company,
      enquiry.email,
      enquiry.phone || null,
      enquiry.message || null,
      enquiry.source,
      enquiry.pageUrl || null,
      meta.ip.slice(0, 64),
      meta.userAgent.slice(0, 300),
    ]
  );
  return result.insertId;
}

export async function markEnquiryEmailed(id: number): Promise<void> {
  await getMysqlPool().execute("UPDATE enquiries SET email_sent = 1 WHERE id = ?", [id]);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string
  );
}

const SOURCE_LABELS: Record<string, string> = {
  "start-project": "Start a Project popup",
  "contact-page": "Contact page form",
  website: "Website",
};

/**
 * Emails the team about a new lead through Hostinger SMTP. Needs SMTP_USER
 * and SMTP_PASS (the mailbox and its password); SMTP_HOST/SMTP_PORT default
 * to Hostinger, LEAD_NOTIFY_TO defaults to the contact address.
 */
export async function sendLeadEmail(id: number, enquiry: Enquiry): Promise<void> {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) throw new Error("SMTP_USER / SMTP_PASS are not set.");

  const port = Number(process.env.SMTP_PORT ?? "465");
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.hostinger.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const rows: [string, string][] = [
    ["Company / name", enquiry.company],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone || "—"],
    ["Message", enquiry.message || "—"],
    ["Form", SOURCE_LABELS[enquiry.source] ?? enquiry.source],
    ["Page", enquiry.pageUrl || "—"],
    ["Enquiry #", String(id)],
  ];

  const textBody = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  const htmlBody = `<h2 style="font-family:sans-serif">New lead from webzainfotech.in</h2>
<table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top">${label}</td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
    )
    .join("")}</table>`;

  await transporter.sendMail({
    from: `"Webza Infotech Website" <${user}>`,
    to: process.env.LEAD_NOTIFY_TO ?? CONTACT_EMAIL,
    replyTo: enquiry.email,
    subject: `New lead: ${enquiry.company}`,
    text: textBody,
    html: htmlBody,
  });
}

export const ENQUIRY_STATUSES = ["new", "contacted", "closed"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export interface StoredEnquiry {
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

export async function listEnquiries(limit = 500): Promise<StoredEnquiry[]> {
  const [rows] = await getMysqlPool().query<RowDataPacket[]>(
    `SELECT id, company, email, phone, message, source, page_url, email_sent, status, created_at
     FROM enquiries ORDER BY created_at DESC, id DESC LIMIT ?`,
    [limit]
  );
  return rows.map((row) => ({
    id: Number(row.id),
    company: String(row.company),
    email: String(row.email),
    phone: row.phone ? String(row.phone) : null,
    message: row.message ? String(row.message) : null,
    source: String(row.source),
    pageUrl: row.page_url ? String(row.page_url) : null,
    emailSent: Boolean(row.email_sent),
    status: (ENQUIRY_STATUSES as readonly string[]).includes(String(row.status))
      ? (row.status as EnquiryStatus)
      : "new",
    createdAt: new Date(row.created_at).toISOString(),
  }));
}

export async function updateEnquiryStatus(id: number, status: EnquiryStatus): Promise<boolean> {
  const [result] = await getMysqlPool().execute<ResultSetHeader>(
    "UPDATE enquiries SET status = ? WHERE id = ?",
    [status, id]
  );
  return result.affectedRows > 0;
}

export async function deleteEnquiry(id: number): Promise<boolean> {
  const [result] = await getMysqlPool().execute<ResultSetHeader>(
    "DELETE FROM enquiries WHERE id = ?",
    [id]
  );
  return result.affectedRows > 0;
}
