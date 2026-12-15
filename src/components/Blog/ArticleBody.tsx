import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Blog.module.scss";

/**
 * Tiny renderer for the trusted, in-repo article format (a Markdown subset):
 *   ## Heading / ### Subheading / - bullet / 1. numbered / > callout
 *   inline **bold** and [text](href). Blocks are separated by blank lines.
 * No HTML is injected; everything becomes React elements.
 */

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function extractHeadings(body: string): { id: string; text: string }[] {
  return body
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => {
      const text = line.slice(3).trim();
      return { id: slugifyHeading(text), text };
    });
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const key = `${keyPrefix}-${i++}`;
    if (match[1]) {
      nodes.push(<strong key={key}>{match[1]}</strong>);
    } else {
      const href = match[3];
      nodes.push(
        href.startsWith("/") ? (
          <Link key={key} href={href}>
            {match[2]}
          </Link>
        ) : (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer">
            {match[2]}
          </a>
        )
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export default function ArticleBody({ body }: { body: string }) {
  const blocks = body.trim().split(/\n\s*\n/);

  return (
    <div className={styles.articleBody}>
      {blocks.map((raw, index) => {
        const block = raw.trim();
        const key = `b${index}`;
        const lines = block.split("\n").map((line) => line.trim());

        if (block.startsWith("## ")) {
          const text = block.slice(3).trim();
          return (
            <h2 key={key} id={slugifyHeading(text)}>
              {text}
            </h2>
          );
        }
        if (block.startsWith("### ")) {
          return <h3 key={key}>{renderInline(block.slice(4).trim(), key)}</h3>;
        }
        if (lines.every((line) => line.startsWith("- "))) {
          return (
            <ul key={key}>
              {lines.map((line, j) => (
                <li key={j}>{renderInline(line.slice(2), `${key}-${j}`)}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((line) => /^\d+\.\s/.test(line))) {
          return (
            <ol key={key}>
              {lines.map((line, j) => (
                <li key={j}>{renderInline(line.replace(/^\d+\.\s/, ""), `${key}-${j}`)}</li>
              ))}
            </ol>
          );
        }
        if (block.startsWith("> ")) {
          return (
            <aside key={key} className={styles.callout}>
              {renderInline(lines.map((line) => line.replace(/^>\s?/, "")).join(" "), key)}
            </aside>
          );
        }
        return <p key={key}>{renderInline(lines.join(" "), key)}</p>;
      })}
    </div>
  );
}
