import { createElement } from "react";
import { buildWikiPath } from "../../app/routes.js";
import RouteLink from "../../components/RouteLink.jsx";
import { resolveWikiLinkTarget, stripWikiMarkdown } from "./wikiBacklinks.js";

const INLINE_PATTERN = new RegExp(
  [
    "\\[\\[[^\\]\\n]+\\]\\]", // [[wikilink]]
    "\\[[^\\]\\n]+\\]\\([^)\\n]+\\)", // [text](href)
    "\\*\\*[^*\\n]+\\*\\*", // **bold**
    "(?<![*\\w])\\*(?![\\s*])[^*\\n]+?(?<![\\s*])\\*(?![*\\w])", // *italic*
    "(?<![\\w])_(?![\\s_])[^_\\n]+?(?<![\\s_])_(?![\\w])", // _italic_
    "`[^`\\n]+`", // `code`
  ]
    .map((part) => `(?:${part})`)
    .join("|"),
  "g",
);

export const UNRESOLVED_WIKILINK_TITLE = "Not yet in the wiki";

function renderInline(text, onOpenRoute, pagesById) {
  const pattern = new RegExp(INLINE_PATTERN.source, "g");
  const parts = [];
  let cursor = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > cursor) {
      parts.push(text.slice(cursor, match.index));
    }

    const token = match[0];
    const key = `${match.index}-${token}`;

    if (token.startsWith("[[")) {
      const [rawTarget, alias] = token.slice(2, -2).split("|");
      const target = rawTarget.trim();
      const targetId = resolveWikiLinkTarget(target, pagesById);
      const label = (alias || target).trim();
      if (pagesById[targetId]) {
        parts.push(
          <RouteLink
            key={key}
            to={buildWikiPath(targetId)}
            onOpenRoute={onOpenRoute}
            className="wiki-markdown-wikilink"
            data-wiki-preview={targetId}
          >
            {label}
          </RouteLink>,
        );
      } else {
        parts.push(
          <span
            key={key}
            className="wiki-markdown-wikilink--unresolved"
            title={UNRESOLVED_WIKILINK_TITLE}
          >
            {label}
          </span>,
        );
      }
    } else if (token.startsWith("[")) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      const href = linkMatch[2];
      const external = /^https?:\/\//i.test(href);
      parts.push(
        <a
          key={key}
          href={href}
          className={external ? "wiki-external-link" : undefined}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {linkMatch[1]}
        </a>,
      );
    } else if (token.startsWith("**")) {
      parts.push(<strong key={key}>{renderInline(token.slice(2, -2), onOpenRoute, pagesById)}</strong>);
    } else if (token.startsWith("`")) {
      parts.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else {
      parts.push(<em key={key}>{renderInline(token.slice(1, -1), onOpenRoute, pagesById)}</em>);
    }

    cursor = pattern.lastIndex;
  }

  if (cursor < text.length) {
    parts.push(text.slice(cursor));
  }

  return parts;
}

/**
 * Leading headings that only restate the page title (e.g. "# Sovereign AI Club"
 * followed by "## April 1, 2026" on a page titled "Sovereign AI Club - April 1, 2026")
 * are chrome, not content; the detail heading already shows the title.
 */
function isTitleHeading(text, pageTitle, blocks) {
  if (blocks.length > 0) return false;
  const title = pageTitle.toLowerCase();
  const heading = text.toLowerCase();
  if (heading === title) return true;

  const meetupPrefix = "sovereign ai club - ";
  return title.startsWith(meetupPrefix) &&
    (heading === "sovereign ai club" || heading === title.slice(meetupPrefix.length));
}

const TABLE_DIVIDER_ROW = /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/;

function splitTableRow(line) {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  const cells = [];
  let current = "";
  let inWikiLink = false;

  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    const next = trimmed[i + 1];
    if (ch === "[" && next === "[") {
      inWikiLink = true;
      current += "[[";
      i += 1;
    } else if (ch === "]" && next === "]" && inWikiLink) {
      inWikiLink = false;
      current += "]]";
      i += 1;
    } else if (ch === "|" && !inWikiLink) {
      cells.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function isTableStart(lines, index) {
  const headerLine = lines[index]?.trim() ?? "";
  const dividerLine = lines[index + 1]?.trim() ?? "";
  return headerLine.includes("|") && TABLE_DIVIDER_ROW.test(dividerLine);
}

const LIST_LINE = /^(\s*)([-*+]|\d+\.)\s+(.+)$/;

function indentWidth(whitespace) {
  return whitespace.replace(/\t/g, "    ").length;
}

/**
 * Parses a (possibly nested) list starting at `start`. Nesting follows indentation; an
 * indented non-marker line continues the previous item.
 * @returns {{ ordered: boolean, items: { text: string, children: object[], trailing?: string }[], nextIndex: number }}
 */
function parseList(lines, start) {
  const first = lines[start].match(LIST_LINE);
  const root = { ordered: /^\d/.test(first[2]), items: [] };
  const stack = [{ indent: indentWidth(first[1]), list: root, parentItem: null }];
  let lastItem = null;
  let index = start;

  while (index < lines.length) {
    const raw = lines[index];
    const match = raw.match(LIST_LINE);

    if (!match) {
      if (
        lastItem &&
        /^\s+\S/.test(raw) &&
        !/^\s*(#{1,6}\s|\|)/.test(raw) &&
        !isTableStart(lines, index)
      ) {
        // Attach to the deepest item this line is indented under: a line at or
        // left of a nested list's markers belongs to that list's parent item
        // (e.g. a Topic's "Source:" lines after its bullet points).
        const lineIndent = indentWidth(raw.match(/^\s*/)[0]);
        let level = stack.length - 1;
        while (level > 0 && lineIndent <= stack[level].indent) {
          level -= 1;
        }
        const target = level === stack.length - 1 ? lastItem : stack[level + 1].parentItem;
        if (target.children.length > 0) {
          target.trailing = target.trailing ? `${target.trailing} ${raw.trim()}` : raw.trim();
        } else {
          target.text += ` ${raw.trim()}`;
        }
        index += 1;
        continue;
      }
      break;
    }

    const indent = indentWidth(match[1]);
    const ordered = /^\d/.test(match[2]);

    while (stack.length > 1 && indent < stack[stack.length - 1].indent) {
      stack.pop();
    }

    const top = stack[stack.length - 1];
    if (indent > top.indent && top.list.items.length > 0) {
      const nested = { ordered, items: [] };
      const parentItem = top.list.items[top.list.items.length - 1];
      parentItem.children.push(nested);
      stack.push({ indent, list: nested, parentItem });
    } else if (stack.length > 1 && indent === top.indent && ordered !== top.list.ordered) {
      // A different marker type at the same nested indent starts a sibling list.
      const sibling = { ordered, items: [] };
      top.parentItem.children.push(sibling);
      stack[stack.length - 1] = { indent, list: sibling, parentItem: top.parentItem };
    } else if (stack.length === 1 && ordered !== root.ordered) {
      break;
    }

    lastItem = { text: match[3], children: [] };
    stack[stack.length - 1].list.items.push(lastItem);
    index += 1;
  }

  return { ordered: root.ordered, items: root.items, nextIndex: index };
}

function renderList(list, key, onOpenRoute, pagesById) {
  const List = list.ordered ? "ol" : "ul";
  return (
    <List key={key}>
      {list.items.map((item, itemIndex) => (
        <li key={`${itemIndex}-${item.text}`}>
          {renderInline(item.text, onOpenRoute, pagesById)}
          {item.children.map((child, childIndex) =>
            renderList(child, `child-${childIndex}`, onOpenRoute, pagesById),
          )}
          {item.trailing ? (
            <div className="wiki-list-trailing">
              {renderInline(item.trailing, onOpenRoute, pagesById)}
            </div>
          ) : null}
        </li>
      ))}
    </List>
  );
}

function slugifyHeading(text) {
  return (
    stripWikiMarkdown(text)
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "section"
  );
}

/** Heading ids for a block list: slugified text, `-2`, `-3` for repeats. */
function assignHeadingIds(blocks) {
  const emitted = new Set();
  const counts = new Map();
  return blocks.map((block) => {
    if (block.type !== "heading") return block;
    const base = slugifyHeading(block.text);
    let count = counts.get(base) ?? 0;
    let id;
    do {
      count += 1;
      id = count === 1 ? base : `${base}-${count}`;
    } while (emitted.has(id));
    counts.set(base, count);
    emitted.add(id);
    return { ...block, id };
  });
}

function jumpToHeading(event, id) {
  event.preventDefault();
  const target = document.getElementById(id);
  if (!target) return;
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  try {
    window.history.replaceState(window.history.state, "", `#${id}`);
  } catch {
    // Hash updates are a convenience; scrolling already happened.
  }
}

function parseMarkdownBlocks(markdown, pageTitle) {
  const lines = markdown.split("\n");
  const blocks = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();

    if (!line) {
      index += 1;
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      if (!isTitleHeading(text, pageTitle, blocks)) {
        blocks.push({ type: "heading", level, text });
      }
      index += 1;
      continue;
    }

    if (isTableStart(lines, index)) {
      const headers = splitTableRow(lines[index]);
      index += 2;
      const rows = [];
      while (index < lines.length) {
        const rowLine = lines[index].trim();
        if (!rowLine || !rowLine.includes("|")) {
          break;
        }
        rows.push(splitTableRow(rowLine));
        index += 1;
      }
      blocks.push({ type: "table", headers, rows });
      continue;
    }

    if (LIST_LINE.test(lines[index])) {
      const list = parseList(lines, index);
      index = list.nextIndex;
      blocks.push({ type: "list", ordered: list.ordered, items: list.items });
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (index < lines.length) {
      const next = lines[index].trim();
      if (
        !next ||
        /^(#{1,6})\s+/.test(next) ||
        /^([-*+]\s+|\d+\.\s+)/.test(next) ||
        isTableStart(lines, index)
      ) {
        break;
      }
      paragraph.push(next);
      index += 1;
    }
    blocks.push({ type: "paragraph", text: paragraph.join(" ") });
  }

  return blocks;
}

/**
 * Returns the raw Markdown of the page's opening paragraph, or null when the
 * body does not start with one. The detail header renders this as the summary
 * so the body can skip it instead of repeating it.
 * @param {string | undefined} markdown
 * @param {string} pageTitle
 */
export function getWikiLeadParagraph(markdown, pageTitle) {
  if (!markdown) {
    return null;
  }

  const [first] = parseMarkdownBlocks(markdown, pageTitle);
  return first?.type === "paragraph" ? first.text : null;
}

/**
 * Reports whether the body contains a heading with the given text, so structured
 * sidebars can skip sections the authored Markdown already covers.
 * @param {string | undefined} markdown
 * @param {string} headingText
 * @param {number | null} [level] Match only this heading level (section overrides use 2).
 */
export function hasWikiHeading(markdown, headingText, level = null) {
  if (!markdown) {
    return false;
  }

  const wanted = headingText.toLowerCase();
  return parseMarkdownBlocks(markdown, "").some(
    (block) => block.type === "heading" &&
      block.text.toLowerCase() === wanted &&
      (level === null || block.level === level),
  );
}

/**
 * Renders one line of wiki Markdown (wikilinks, links, bold, code) as inline React.
 * @param {{ text: string, pagesById: Record<string, object>, onOpenRoute: Function }} props
 */
export function WikiInlineMarkdown({ text, pagesById, onOpenRoute }) {
  return renderInline(text, onOpenRoute, pagesById);
}

/**
 * Renders the authored wiki body. Pass `omitLeadParagraph` when the caller has
 * already shown the opening paragraph via `getWikiLeadParagraph`.
 */
export function WikiMarkdownBody({
  markdown,
  pageTitle,
  pagesById,
  onOpenRoute,
  omitLeadParagraph = false,
  sectionOverrides = null,
}) {
  if (!markdown) {
    return null;
  }

  const parsed = parseMarkdownBlocks(markdown, pageTitle);
  const blocks = assignHeadingIds(
    omitLeadParagraph && parsed[0]?.type === "paragraph" ? parsed.slice(1) : parsed,
  );

  if (blocks.length === 0) {
    return null;
  }

  const rendered = [];
  let index = 0;

  while (index < blocks.length) {
    const block = blocks[index];

    if (block.type === "heading") {
      const key = `heading-${index}`;
      rendered.push(
        createElement(
          `h${block.level}`,
          { key, id: block.id, className: "wiki-markdown-heading" },
          renderInline(block.text, onOpenRoute, pagesById),
          <a
            className="wiki-heading-anchor"
            href={`#${block.id}`}
            aria-label="Link to this section"
            title="Link to this section"
            onClick={(event) => jumpToHeading(event, block.id)}
          >
            #
          </a>,
        ),
      );

      const overrideKey = block.text.toLowerCase();
      const override =
        block.level === 2 &&
        sectionOverrides &&
        Object.prototype.hasOwnProperty.call(sectionOverrides, overrideKey)
          ? sectionOverrides[overrideKey]
          : null;
      index += 1;
      if (override) {
        rendered.push(<div key={`override-${index}`}>{override}</div>);
        while (
          index < blocks.length &&
          !(blocks[index].type === "heading" && blocks[index].level <= block.level)
        ) {
          index += 1;
        }
      }
      continue;
    }

    if (block.type === "table") {
      rendered.push(
        <div key={`table-${index}`} className="wiki-markdown-table-wrap">
          <table className="wiki-markdown-table">
            <thead>
              <tr>
                {block.headers.map((header, headerIndex) => (
                  <th key={`${headerIndex}-${header}`}>
                    {renderInline(header, onOpenRoute, pagesById)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={`row-${rowIndex}`}>
                  {block.headers.map((_, cellIndex) => (
                    <td key={`cell-${rowIndex}-${cellIndex}`}>
                      {renderInline(row[cellIndex] ?? "", onOpenRoute, pagesById)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
    } else if (block.type === "list") {
      rendered.push(renderList(block, `list-${index}`, onOpenRoute, pagesById));
    } else {
      rendered.push(
        <p key={`paragraph-${index}`}>{renderInline(block.text, onOpenRoute, pagesById)}</p>,
      );
    }

    index += 1;
  }

  return (
    <section className="wiki-markdown-reading" aria-label={`${pageTitle} Wiki page body`}>
      <div className="wiki-markdown-body">{rendered}</div>
    </section>
  );
}
