import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useModalFocus } from "../../lib/useModalFocus.js";
import { HighlightedText } from "./WikiHighlight.jsx";
import { getWikiTypeColor } from "./wikiLocalGraph.js";
import { getShortTitle } from "./wikiPageLabels.js";
import { rankQuickSwitcherPages } from "./wikiQuickSwitcher.js";

const TYPE_LABELS = {
  meetup: "Meetup",
  entity: "Entity",
  concept: "Concept",
  comparison: "Comparison",
  query: "Query",
  summary: "Source record",
};

export function getTypeLabel(type) {
  return TYPE_LABELS[type] ?? String(type).replace(/-/g, " ");
}

/**
 * Cmd/Ctrl+K page jumper. Fuzzy search over titles and tags, arrow keys to move,
 * Enter to open, Shift+Enter to search past Topics instead. With no query it
 * lists recently visited pages.
 */
export function WikiQuickSwitcher({ open, onClose, pages, pagesById, recentIds, onSelectPage, onSearchTopics }) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const listId = useId();
  useModalFocus(dialogRef, open, onClose);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      inputRef.current?.focus();
    }
  }, [open]);

  const results = useMemo(
    () => (open ? rankQuickSwitcherPages(pages, query, { recentIds, pagesById }) : []),
    [open, pages, query, recentIds, pagesById],
  );
  const safeIndex = Math.min(activeIndex, Math.max(0, results.length - 1));

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [safeIndex, results]);

  if (!open) {
    return null;
  }

  const choose = (index) => {
    const result = results[index];
    if (result) {
      onClose();
      onSelectPage(result.page.id);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown" || (event.ctrlKey && event.key === "n")) {
      event.preventDefault();
      setActiveIndex(results.length ? (safeIndex + 1) % results.length : 0);
    } else if (event.key === "ArrowUp" || (event.ctrlKey && event.key === "p")) {
      event.preventDefault();
      setActiveIndex(results.length ? (safeIndex - 1 + results.length) % results.length : 0);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (event.shiftKey) {
        if (query.trim()) {
          onClose();
          onSearchTopics(query.trim());
        }
      } else {
        choose(safeIndex);
      }
    }
  };

  const optionId = (index) => `${listId}-option-${index}`;
  const recentCount = results.filter((result) => result.recent).length;

  return (
    <div className="wiki-switcher-backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Quick switcher: jump to a wiki page"
        className="wiki-switcher"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="wiki-switcher-field">
          <span className="wiki-switcher-prompt" aria-hidden="true">
            ›
          </span>
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results.length ? optionId(safeIndex) : undefined}
            aria-autocomplete="list"
            aria-label="Jump to a wiki page"
            placeholder="Jump to a page, tag, or meetup…"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />
        </div>

        <ul ref={listRef} id={listId} role="listbox" aria-label="Pages" className="wiki-switcher-list">
          {results.map(({ page, recent }, index) => (
            <li key={page.id} role="presentation">
              {!query.trim() && (index === 0 || (index === recentCount && recentCount >= 0)) ? (
                <p className="wiki-switcher-group">{index < recentCount ? "Recent" : "Most connected"}</p>
              ) : null}
              <div
                id={optionId(index)}
                role="option"
                aria-selected={index === safeIndex ? "true" : "false"}
                className={`wiki-switcher-option ${index === safeIndex ? "wiki-switcher-option--active" : ""}`}
                title={page.title}
                onMouseMove={() => setActiveIndex(index)}
                onClick={() => choose(index)}
                data-recent={recent ? "true" : undefined}
              >
                <span
                  className="wiki-switcher-dot"
                  style={{ backgroundColor: getWikiTypeColor(page.type) }}
                  aria-hidden="true"
                />
                <span className="wiki-switcher-title">
                  <HighlightedText text={getShortTitle(page)} query={query} />
                </span>
                <span className="wiki-switcher-type">{getTypeLabel(page.type)}</span>
              </div>
            </li>
          ))}
          {results.length === 0 ? (
            <li role="presentation" className="wiki-switcher-empty">
              No page matches “{query.trim()}”. Press Shift+Enter to search past Topics.
            </li>
          ) : null}
        </ul>

        <div className="wiki-switcher-footer" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> move
          </span>
          <span>
            <kbd>↵</kbd> open
          </span>
          <span>
            <kbd>⇧↵</kbd> search Topics
          </span>
          <span>
            <kbd>esc</kbd> close
          </span>
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {results.length} {results.length === 1 ? "page" : "pages"}
        </p>
      </div>
    </div>
  );
}
