"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight } from "@/components/ui/Icons";
import { CONTACT_EMAIL } from "@/lib/site";
import { submitEnquiry } from "@/lib/submitEnquiry";
import styles from "./ContactPage.module.scss";

// Declarative WebMCP annotations: lets in-browser agents discover this form
// as a tool. Lower-case attributes are passed through to the DOM by React.
const webMcpFormAttributes = {
  toolname: "draft_contact_inquiry",
  tooldescription:
    "Fill in a project inquiry to Webza (company, email, phone, project details). Submitting sends the enquiry to the Webza Infotech team, who reply within one working day.",
} as Record<string, string>;

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState("");

  const submitInquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;
    const form = event.currentTarget;
    setIsSending(true);
    setSendError("");
    const error = await submitEnquiry(form, "contact-page");
    setIsSending(false);
    if (error) {
      setSendError(error);
      return;
    }
    form.reset();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className={styles.confirmation} role="status">
        <h2>Thanks for reaching out.</h2>
        <p>
          We&apos;ve received your enquiry and will get back to you within one
          working day. For anything urgent, email us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        <button
          type="button"
          className={styles.submitButton}
          onClick={() => setIsSubmitted(false)}
        >
          Write another
        </button>
      </div>
    );
  }

  return (
    <form
      className={styles.form}
      onSubmit={submitInquiry}
      aria-label="Project inquiry"
      {...webMcpFormAttributes}
    >
      <label>
        Company Name
        <input
          type="text"
          name="company"
          autoComplete="organization"
          required
          {...({ toolparamdescription: "Company or client name" } as Record<string, string>)}
        />
      </label>
      <label>
        Email
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          {...({ toolparamdescription: "Email address Webza should reply to" } as Record<string, string>)}
        />
      </label>
      <label>
        Phone Number
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          pattern="[+0-9().\s-]{7,20}"
          title="Use 7 to 20 characters: digits, spaces, +, parentheses, periods or hyphens."
          {...({ toolparamdescription: "Optional phone number" } as Record<string, string>)}
        />
      </label>
      <label>
        Project Details
        <textarea
          name="message"
          rows={5}
          required
          {...({
            toolparamdescription: "What to build, goals, timeline and budget",
          } as Record<string, string>)}
        />
      </label>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
      />
      {sendError && (
        <p className={styles.formNote} role="alert">
          {sendError}
        </p>
      )}
      <button className={styles.submitButton} type="submit" disabled={isSending}>
        {isSending ? "Sending…" : "Send inquiry"}{" "}
        <span aria-hidden="true">
          <ArrowUpRight size={14} strokeWidth={2} />
        </span>
      </button>
      <p className={styles.formNote}>
        We&apos;ll get back to you within one working day.
      </p>
    </form>
  );
}
