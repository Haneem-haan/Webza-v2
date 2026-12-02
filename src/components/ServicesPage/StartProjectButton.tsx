"use client";

import { useContactModal } from "@/components/layout/ContactModalProvider";
import { ArrowUpRight } from "@/components/ui/Icons";
import styles from "./ServicesPage.module.scss";

interface StartProjectButtonProps {
  label?: string;
  variant?: "primary" | "ghost";
}

export default function StartProjectButton({
  label = "Start a Project",
  variant = "primary",
}: StartProjectButtonProps) {
  const openContactModal = useContactModal();

  return (
    <button
      type="button"
      className={variant === "primary" ? styles.primaryBtn : styles.ghostBtn}
      onClick={openContactModal}
    >
      <span>{label}</span>
      <ArrowUpRight size={14} strokeWidth={2.2} />
    </button>
  );
}
