import { useId, useMemo, useState } from "react";
import { WIKI_EXPLORER_TYPE_ALL } from "../../app/routes.js";
import { filterTagCounts } from "./wikiTags.js";

const COLLAPSED_CHIP_COUNT = 8;

/**
 * Compact replacement for the 47-option tag select: count-sorted chips, a
 * filter box and "all tags" expansion. The active tag always shows first and
 * clears with one click.
 * @param {{ tagCounts: Array<{ tag: string, count: number }>, activeTag: string, onSelectTag: (tag: string) => void }} props
 */
export function WikiTagPane({ tagCounts, activeTag, onSelectTag }) {
  const [expanded, setExpanded] = useState(false);
  const [filterText, setFilterText] = useState("");
  const listId = useId();
  const hasActive = activeTag !== WIKI_EXPLORER_TYPE_ALL;

  const visible = useMemo(() => {
    const others = tagCounts.filter(({ tag }) => tag !== activeTag);
    return expanded ? filterTagCounts(others, filterText) : others.slice(0, COLLAPSED_CHIP_COUNT);
  }, [tagCounts, activeTag, expanded, filterText]);
  const hiddenCount = Math.max(0, tagCounts.filter(({ tag }) => tag !== activeTag).length - COLLAPSED_CHIP_COUNT);

  const toggle = () => {
    setExpanded((open) => !open);
    setFilterText("");
  };

  return (
    <section className="wiki-tag-pane" aria-label="Filter by tag" data-expanded={expanded ? "true" : "false"}>
      <div className="wiki-tag-pane-head">
        <span className="wiki-tag-pane-label">Tags</span>
        {hasActive ? (
          <button
            type="button"
            className="wiki-tag-chip wiki-tag-chip--active"
            onClick={() => onSelectTag(WIKI_EXPLORER_TYPE_ALL)}
            aria-label={`Clear tag filter: ${activeTag}`}
          >
            <span>{activeTag}</span>
            <span aria-hidden="true">×</span>
          </button>
        ) : null}
        {hiddenCount > 0 || expanded ? (
          <button
            type="button"
            className="wiki-tag-pane-toggle"
            aria-expanded={expanded ? "true" : "false"}
            aria-controls={listId}
            onClick={toggle}
          >
            {expanded ? "Fewer" : `+${hiddenCount} more`}
          </button>
        ) : null}
      </div>

      {expanded ? (
        <input
          type="search"
          className="wiki-tag-pane-filter"
          value={filterText}
          onChange={(event) => setFilterText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && filterText) {
              event.preventDefault();
              event.stopPropagation();
              setFilterText("");
            }
          }}
          placeholder="Filter tags…"
          aria-label="Filter tags"
        />
      ) : null}

      <div className="wiki-tag-chips" id={listId} role="group" aria-label="Tags by page count">
        {visible.map(({ tag, count }) => (
          <button
            key={tag}
            type="button"
            className="wiki-tag-chip"
            aria-pressed="false"
            onClick={() => onSelectTag(tag)}
            title={`${count} page${count === 1 ? "" : "s"} tagged ${tag}`}
          >
            <span>{tag}</span>
            <small>{count}</small>
          </button>
        ))}
        {visible.length === 0 ? <span className="wiki-tag-empty">No tags match.</span> : null}
      </div>
    </section>
  );
}
