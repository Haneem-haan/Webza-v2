import Image from "next/image";
import type { CaseStudyVisual } from "@/types/project";
import styles from "./CaseStudy.module.scss";

interface FrameProps {
  visual: CaseStudyVisual;
  /** Hostname shown in the browser bar. */
  host?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** A desktop screenshot inside a minimal browser window. */
export function BrowserFrame({
  visual,
  host,
  sizes,
  priority,
  className,
}: FrameProps) {
  return (
    <figure className={`${styles.browser} ${className ?? ""}`}>
      <div className={styles.browserBar} aria-hidden="true">
        <span className={styles.browserDots}>
          <i />
          <i />
          <i />
        </span>
        {host && <span className={styles.browserUrl}>{host}</span>}
      </div>
      <div className={styles.browserScreen}>
        <Image
          src={visual.src}
          alt={visual.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={styles.screenImage}
        />
      </div>
    </figure>
  );
}

/** A mobile screenshot inside a simple phone shell. */
export function PhoneFrame({ visual, sizes, priority, className }: FrameProps) {
  return (
    <figure className={`${styles.phone} ${className ?? ""}`}>
      <div className={styles.phoneScreen}>
        <Image
          src={visual.src}
          alt={visual.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={styles.screenImage}
        />
      </div>
    </figure>
  );
}
