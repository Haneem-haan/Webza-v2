"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight } from "@/components/ui/Icons";
import { CONTACT_EMAIL } from "@/lib/site";
import styles from "./ContactPage.module.scss";

// Declarative WebMCP annotations: lets in-browser agents discover this form
// as a tool. Lower-case attributes are passed through to the DOM by React.
const webMcpFormAttributes = {
  toolname: "draft_contact_inquiry",
  tooldescription:
    "Fill in a project inquiry to Webza (company, email, phone, project details). Submitting opens the user's email app with the message ready; the user sends it themselves.",
} as Record<string, string>;

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const submitInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const company = String(formData.get("company") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Project inquiry from ${company}`);
    const body = encodeURIComponent(
      `Company Name: ${company}\nEmail: ${email}\nPhone Number: ${phone}\n\n${message}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className={styles.confirmation} role="status">
        <h2>Thanks for reaching out.</h2>
        <p>
          Your email app should open with your inquiry details. Send the message
          there to complete your request. If it didn&apos;t open, email us at{" "}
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
      <button className={styles.submitButton} type="submit">
        Send inquiry{" "}
        <span aria-hidden="true">
          <ArrowUpRight size={14} strokeWidth={2} />
        </span>
      </button>
      <p className={styles.formNote}>
        Your email app will open with these details ready to send.
      </p>
    </form>
  );
}
