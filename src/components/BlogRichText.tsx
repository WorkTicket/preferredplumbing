import type { ReactNode } from "react";

function withTrailingSlash(href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (href === "/" || href.includes("?") || href.includes("#")) return href;
  if (/\.[a-z0-9]+$/i.test(href)) return href;
  return href.endsWith("/") ? href : `${href}/`;
}

/** Visible text of a markdown string. FAQ JSON-LD uses this so it matches the page. */
export function markdownToPlain(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1");
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let cursor = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > cursor) parts.push(text.slice(cursor, match.index));
    if (match[1] != null) {
      const href = withTrailingSlash(match[2]);
      parts.push(
        <a key={`${keyPrefix}-${match.index}-${href}`} href={href}>
          {renderInline(match[1], `${keyPrefix}-${match.index}`)}
        </a>,
      );
    } else {
      parts.push(
        <strong key={`${keyPrefix}-b-${match.index}`}>{match[3]}</strong>,
      );
    }
    cursor = match.index + match[0].length;
  }
  if (cursor < text.length) parts.push(text.slice(cursor));
  return parts;
}

export function RichInline({ text }: { text: string }) {
  return <>{renderInline(text, "t")}</>;
}

export function BlogRichText({ text }: { text: string }) {
  return <p>{renderInline(text, "p")}</p>;
}
