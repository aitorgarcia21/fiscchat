import type { JSX, ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * MarkdownLite — mini-moteur de rendu markdown sans aucune dépendance.
 *
 * Gère : paragraphes, **gras**, *italique*, listes `-`, listes numérotées,
 * tableaux `| a | b |` avec ligne de séparation `|---|`, titres `#` à `####`,
 * liens `[texte](url)` (http/https uniquement, target="_blank" rel="noreferrer").
 *
 * Sécurité : tout passe par React (aucun dangerouslySetInnerHTML), le contenu
 * est donc échappé nativement et seules les URL http(s) deviennent des liens.
 */

export interface MarkdownLiteProps {
  text: string;
  className?: string;
}

type Block =
  | { type: "heading"; level: number; text: string }
  | { type: "paragraph"; text: string }
  | { type: "unorderedList"; items: string[] }
  | { type: "orderedList"; items: string[]; start: number }
  | { type: "table"; header: string[]; rows: string[][] };

const INLINE_PATTERN =
  /(\*\*[^*\n]+?\*\*|\*[^*\n]+?\*|\[[^\]\n]+?\]\(https?:\/\/[^)\s]+?\))/g;

const LINK_PATTERN = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/;

/** Rendu inline récursif : gras, italique, liens. */
function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  for (const match of text.matchAll(INLINE_PATTERN)) {
    const index = match.index;
    if (index > lastIndex) {
      nodes.push(text.slice(lastIndex, index));
    }

    const token = match[0];
    if (token.startsWith("**")) {
      nodes.push(
        <strong key={key++} className="font-semibold">
          {renderInline(token.slice(2, -2))}
        </strong>,
      );
    } else if (token.startsWith("*")) {
      nodes.push(<em key={key++}>{renderInline(token.slice(1, -1))}</em>);
    } else {
      const link = token.match(LINK_PATTERN);
      if (link) {
        nodes.push(
          <a
            key={key++}
            href={link[2]}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[#1F5C4B] underline decoration-[#1F5C4B]/40 underline-offset-2 transition-colors hover:text-[#C4553B] hover:decoration-[#C4553B]/60"
          >
            {link[1]}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    }
    lastIndex = index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

const HEADING_PATTERN = /^\s*(#{1,6})\s+(.*)$/;
const UL_ITEM_PATTERN = /^\s*[-•]\s+(.*)$/;
const OL_ITEM_PATTERN = /^\s*(\d+)[.)]\s+(.*)$/;

function isTableRow(line: string): boolean {
  return /^\s*\|.*\|\s*$/.test(line);
}

function isTableSeparator(line: string): boolean {
  return /^\s*\|?[\s:|-]*-[\s:|-]*\|?\s*$/.test(line) && line.includes("-");
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

/** Découpe le texte en blocs (titres, paragraphes, listes, tableaux). */
function parseBlocks(text: string): Block[] {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const blocks: Block[] = [];
  let paragraph: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      blocks.push({ type: "paragraph", text: paragraph.join(" ") });
      paragraph = [];
    }
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === "") {
      flushParagraph();
      i += 1;
      continue;
    }

    const heading = line.match(HEADING_PATTERN);
    if (heading) {
      flushParagraph();
      blocks.push({
        type: "heading",
        level: Math.min(heading[1].length, 4),
        text: heading[2].trim(),
      });
      i += 1;
      continue;
    }

    if (isTableRow(line) && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      flushParagraph();
      const header = splitTableRow(line);
      const rows: string[][] = [];
      i += 2; // saute l'en-tête et la ligne |---|
      while (i < lines.length && isTableRow(lines[i])) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      blocks.push({ type: "table", header, rows });
      continue;
    }

    const ulItem = line.match(UL_ITEM_PATTERN);
    if (ulItem) {
      flushParagraph();
      const items: string[] = [];
      while (i < lines.length) {
        const item = lines[i].match(UL_ITEM_PATTERN);
        if (!item) break;
        items.push(item[1].trim());
        i += 1;
      }
      blocks.push({ type: "unorderedList", items });
      continue;
    }

    const olItem = line.match(OL_ITEM_PATTERN);
    if (olItem) {
      flushParagraph();
      const start = Number.parseInt(olItem[1], 10);
      const items: string[] = [];
      while (i < lines.length) {
        const item = lines[i].match(OL_ITEM_PATTERN);
        if (!item) break;
        items.push(item[2].trim());
        i += 1;
      }
      blocks.push({ type: "orderedList", items, start });
      continue;
    }

    paragraph.push(line.trim());
    i += 1;
  }

  flushParagraph();
  return blocks;
}

const HEADING_STYLES: Record<number, string> = {
  1: "text-lg font-bold",
  2: "text-base font-bold",
  3: "text-[15px] font-semibold",
  4: "text-sm font-semibold",
};

export function MarkdownLite({ text, className }: MarkdownLiteProps): JSX.Element {
  const blocks = parseBlocks(text);

  return (
    <div className={cn("space-y-3 text-[15px] leading-relaxed text-[#26211B]", className)}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading": {
            const headingClass = cn(
              "pt-1 text-[#26211B]",
              HEADING_STYLES[block.level] ?? HEADING_STYLES[4],
            );
            const content = renderInline(block.text);
            if (block.level === 1) {
              return (
                <h1 key={index} className={headingClass}>
                  {content}
                </h1>
              );
            }
            if (block.level === 2) {
              return (
                <h2 key={index} className={headingClass}>
                  {content}
                </h2>
              );
            }
            if (block.level === 3) {
              return (
                <h3 key={index} className={headingClass}>
                  {content}
                </h3>
              );
            }
            return (
              <h4 key={index} className={headingClass}>
                {content}
              </h4>
            );
          }

          case "paragraph":
            return <p key={index}>{renderInline(block.text)}</p>;

          case "unorderedList":
            return (
              <ul key={index} className="list-disc space-y-1 pl-5 marker:text-[#1F5C4B]">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item)}</li>
                ))}
              </ul>
            );

          case "orderedList":
            return (
              <ol
                key={index}
                start={block.start}
                className="list-decimal space-y-1 pl-5 marker:text-[#1F5C4B]"
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item)}</li>
                ))}
              </ol>
            );

          case "table":
            return (
              <div
                key={index}
                className="overflow-x-auto rounded-xl border border-[#E7E0D6] bg-white"
              >
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#FAF7F2]">
                      {block.header.map((cell, cellIndex) => (
                        <th
                          key={cellIndex}
                          className="px-3 py-2 text-left font-semibold text-[#26211B]"
                        >
                          {renderInline(cell)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr
                        key={rowIndex}
                        className={rowIndex % 2 === 0 ? "bg-white" : "bg-[#FAF7F2]/70"}
                      >
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className="border-t border-[#E7E0D6] px-3 py-1.5 align-top"
                          >
                            {renderInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
