export default function RelatedWikiSpine({
  items,
  meetupCount,
  isOpen,
  onToggle,
  onClose,
}) {
  if (!items?.length) {
    return null;
  }

  return (
    <aside
      className={`pres-related-anchor${isOpen ? " is-open" : ""}`}
      aria-label="Related past meetup topics"
    >
      {!isOpen ? (
        <button
          type="button"
          className="pres-related-trigger"
          onClick={onToggle}
          aria-expanded="false"
          aria-controls="pres-related-spine"
        >
          <span className="pres-related-trigger-arrow" aria-hidden="true">
            ↩
          </span>
          <span>Previously on ({items.length})</span>
          <kbd className="pres-related-kbd">R</kbd>
        </button>
      ) : (
        <div
          id="pres-related-spine"
          className="pres-related-panel"
          role="region"
          aria-label="Previously on this thread"
        >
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
      )}
    </aside>
  );
}
