"use client";

import {
  createContext,
  FormEvent,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { ArrowUpRight } from "@/components/ui/Icons";
import { CONTACT_EMAIL } from "@/lib/site";
import { submitEnquiry } from "@/lib/submitEnquiry";
import styles from "./ContactModal.module.scss";

const ContactModalContext = createContext<(() => void) | null>(null);

export function useContactModal() {
  const openContactModal = useContext(ContactModalContext);
  if (!openContactModal) {
    throw new Error("useContactModal must be used within ContactModalProvider");
  }
  return openContactModal;
}

export default function ContactModalProvider({
  children,
}: {
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const companyInputRef = useRef<HTMLInputElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const openModal = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsSubmitted(false);
    setIsVisible(false);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsVisible(false);
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
      const frame = requestAnimationFrame(() => {
        setIsVisible(true);
        companyInputRef.current?.focus();
      });
      return () => cancelAnimationFrame(frame);
    }

    if (dialog.open) {
      closeTimerRef.current = setTimeout(() => {
        dialog.close();
        closeTimerRef.current = null;
      }, 220);
    }

    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [isOpen]);

  useEffect(
    () => () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    },
    []
  );

  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState("");

  const submitInquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;
    setIsSending(true);
    setSendError("");
    const error = await submitEnquiry(event.currentTarget, "start-project");
    setIsSending(false);
    if (error) {
      setSendError(error);
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <ContactModalContext.Provider value={openModal}>
      {children}
      <dialog
        ref={dialogRef}
        className={`${styles.dialog} ${isVisible ? styles.visible : ""}`}
        aria-labelledby="contact-modal-title"
        onCancel={(event) => {
          event.preventDefault();
          closeModal();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeModal();
        }}
      >
        <div className={styles.panel}>
          <button
            type="button"
            className={styles.closeButton}
            onClick={closeModal}
            aria-label="Close contact form"
          >
            <span aria-hidden="true">&times;</span>
          </button>

          {!isSubmitted ? (
            <>
              <span className={styles.eyebrow}>LET&apos;S BUILD SOMETHING</span>
              <h2 id="contact-modal-title">Tell us about your project.</h2>
              <p className={styles.intro}>
                Share a few details and we&apos;ll help you take the next step.
              </p>

              <form className={styles.form} onSubmit={submitInquiry}>
                <label>
                  Company Name
                  <input
                    ref={companyInputRef}
                    type="text"
                    name="company"
                    autoComplete="organization"
                    required
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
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
                    required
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
                  <span className={styles.submitArrow} aria-hidden="true">
                    <ArrowUpRight size={14} strokeWidth={2} />
                  </span>
                </button>
                <p className={styles.formNote}>
                  We&apos;ll get back to you within one working day.
                </p>
              </form>
            </>
          ) : (
            <div className={styles.confirmation} role="status">
              <span className={styles.confirmationMark} aria-hidden="true">
                ✓
              </span>
              <h2 id="contact-modal-title">Thanks for reaching out.</h2>
              <p>
                We&apos;ve received your enquiry and will get back to you within
                one working day. For anything urgent, email us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
              <button
                type="button"
                className={styles.submitButton}
                onClick={closeModal}
              >
                Done
              </button>
            </div>
          )}
        </div>
      </dialog>
    </ContactModalContext.Provider>
  );
}
