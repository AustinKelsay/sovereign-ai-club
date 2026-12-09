export const RELATED_SPINE_ID = "pres-related-spine";

/**
 * Top-bar toggle for the "Previously on" spine. It stays mounted while the
 * panel is open so focus can return to it and `aria-expanded` stays truthful.
 */
export function RelatedWikiTrigger({ count, isOpen, onToggle, triggerRef }) {
  if (!count) {
    return null;
  }

  return (
    <button
      ref={triggerRef}
      type="button"
      className={`pres-related-trigger${isOpen ? " is-open" : ""}`}
      onClick={onToggle}
      aria-expanded={isOpen ? "true" : "false"}
      aria-controls={RELATED_SPINE_ID}
      title={isOpen ? "Hide previous meetups (R)" : "Show previous meetups (R)"}
    >
      <span className="pres-related-trigger-arrow" aria-hidden="true">
        ↩
      </span>
      <span>Previously on ({count})</span>
      <kbd className="pres-related-kbd">R</kbd>
    </button>
  );
}

/**
 * Docked side panel listing past meetup topics that share wiki pages with the
 * current slide. Renders nothing while collapsed.
 */
export default function RelatedWikiSpine({
  items,
  meetupCount,
  isOpen,
  onClose,
}) {
  if (!items?.length || !isOpen) {
    return null;
  }

  return (
    <aside
      id={RELATED_SPINE_ID}
      className="pres-related-dock"
      aria-label="Previously on this thread"
    >
      <div className="pres-related-panel">
        <div className="pres-related-header">
          <span className="pres-related-title">
            <span aria-hidden="true">↩ </span>Previously on this thread
          </span>
          <div className="pres-related-header-meta">
            <span className="pres-related-count">
              {meetupCount} meetup{meetupCount !== 1 ? "s" : ""}
            </span>
            <button
              type="button"
              className="pres-related-close"
              onClick={onClose}
              aria-label="Collapse related topics"
              title="Close (R or Esc)"
            >
              ×
            </button>
          </div>
        </div>

        <ol className="pres-related-timeline">
          {items.map((item) => {
            const link = item.primaryLink;
            const badgeTitle = link.indirectViaTitle
              ? `Connected via ${link.indirectViaTitle} → ${link.title} (opens wiki in new tab)`
              : `Shared wiki page: ${link.title} (opens in new tab)`;

            return (
              <li
                key={item.id}
                className="pres-related-item"
                data-track={item.trackSlug}
              >
                <div className="pres-related-meta">
                  <span className="pres-related-date">
                    {item.dateLabel} · {item.shortTrack}
                  </span>
                  <a
                    className="pres-related-wiki-tag"
                    data-wiki-type={link.type}
                    href={link.wikiHref}
                    target="_blank"
                    rel="noreferrer"
                    title={badgeTitle}
                  >
                    [[{link.title}]]
                  </a>
                </div>
                <a
                  className="pres-related-link"
                  href={item.slideHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.title}
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </aside>
  );
}
