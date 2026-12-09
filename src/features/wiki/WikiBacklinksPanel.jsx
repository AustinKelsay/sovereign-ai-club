import { useMemo, useState } from "react";
import { buildWikiPath } from "../../app/routes.js";
import RouteLink from "../../components/RouteLink.jsx";
import { buildLinkedMentions, buildUnlinkedMentions } from "./wikiBacklinks.js";

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Wraps case-insensitive occurrences of `term` in <mark>. */
function Highlighted({ text, term }) {
  if (!term || term.length < 2) {
    return text;
  }

  const parts = text.split(new RegExp(`(${escapeRegExp(term)})`, "i"));
  return parts.map((part, index) =>
    index % 2 === 1 ? <mark key={index}>{part}</mark> : part,
  );
}

const BACKLINK_PREVIEW_LIMIT = 8;

/** Caps a long list at BACKLINK_PREVIEW_LIMIT rows with a "+N more" toggle. */
function CappedList({ items, render }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, BACKLINK_PREVIEW_LIMIT);
  const hidden = items.length - BACKLINK_PREVIEW_LIMIT;

  return (
    <>
      <ul className="wiki-backlinks-list">{visible.map(render)}</ul>
      {hidden > 0 ? (
        <button
          type="button"
          className="wiki-more-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((current) => !current)}
        >
          {expanded ? "Show fewer" : `+${hidden} more`}
        </button>
      ) : null}
    </>
  );
}

function SourcePageLink({ page, onOpenRoute }) {
  return (
    <RouteLink
      to={buildWikiPath(page.id)}
      onOpenRoute={onOpenRoute}
      className="wiki-backlink-source"
      data-wiki-preview={page.id}
    >
      {page.title}
      <small>{page.type.replace(/-/g, " ")}</small>
    </RouteLink>
  );
}

function UnlinkedMentions({ manifest, page, onOpenRoute }) {
  const [open, setOpen] = useState(false);
  // Computed only once the section is opened; results are memoized per manifest + page.
  const results = useMemo(
    () => (open ? buildUnlinkedMentions(manifest, page) : null),
    [open, manifest, page],
  );

  return (
    <details
      className="wiki-backlinks-group"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>
        <span>Unlinked mentions</span>
        {results ? <span className="wiki-backlinks-count">{results.length}</span> : null}
      </summary>
      {results ? (
        results.length > 0 ? (
          <CappedList
            items={results}
            render={({ page: source, snippet }) => (
              <li key={source.id} className="wiki-backlink">
                <SourcePageLink page={source} onOpenRoute={onOpenRoute} />
                <p className="wiki-backlink-snippet">
                  <Highlighted text={snippet} term={page.title} />
                </p>
              </li>
            )}
          />
        ) : (
          <p className="wiki-empty-copy">No other pages mention this title in plain text.</p>
        )
      ) : null}
    </details>
  );
}

/**
 * Obsidian-style backlinks under the article: "Linked mentions" (the sentence around each
 * wikilink, or the Topic title and Track for Meetups) and a collapsed "Unlinked mentions".
 * @param {{ manifest: object, page: object, onOpenRoute: Function }} props
 */
export function WikiBacklinksPanel({ manifest, page, onOpenRoute }) {
  const linked = useMemo(() => buildLinkedMentions(manifest, page), [manifest, page]);
  const total = linked.pages.length + linked.meetups.length;
  const listedOnly = linked.pages.filter((entry) => entry.listedOnly);
  const withSnippets = linked.pages.filter((entry) => !entry.listedOnly);

  return (
    <section className="wiki-detail-section wiki-backlinks" aria-label="Backlinks">
      <div className="wiki-backlinks-heading">
        <h3>Linked mentions</h3>
        <span className="wiki-backlinks-count">{total}</span>
      </div>

      {withSnippets.length > 0 ? (
        <CappedList
          items={withSnippets}
          render={({ page: source, snippets }) => (
            <li key={source.id} className="wiki-backlink">
              <SourcePageLink page={source} onOpenRoute={onOpenRoute} />
              {snippets.map((snippet) => (
                <p key={snippet} className="wiki-backlink-snippet">
                  {snippet}
                </p>
              ))}
            </li>
          )}
        />
      ) : null}

      {listedOnly.length > 0 ? (
        <div className="wiki-backlinks-listed">
          <span className="wiki-backlink-listed">Also linked from lists on</span>
          <div className="wiki-rail-chips">
            {listedOnly.map(({ page: source }) => (
              <RouteLink
                key={source.id}
                to={buildWikiPath(source.id)}
                onOpenRoute={onOpenRoute}
                className={`wiki-rail-chip wiki-rail-chip--${source.type}`}
                data-wiki-preview={source.id}
              >
                <span>{source.title}</span>
              </RouteLink>
            ))}
          </div>
        </div>
      ) : null}

      {linked.meetups.length > 0 ? (
        <details className="wiki-backlinks-group">
          <summary>
            <span>From Meetups</span>
            <span className="wiki-backlinks-count">{linked.meetups.length}</span>
          </summary>
          <CappedList
            items={linked.meetups}
            render={({ page: meetup, topics }) => (
              <li key={meetup.id} className="wiki-backlink">
                <SourcePageLink page={meetup} onOpenRoute={onOpenRoute} />
                {topics.map((topic) => (
                  <p key={topic.id ?? topic.title} className="wiki-backlink-snippet">
                    {topic.title}
                    {topic.section ? <span className="wiki-timeline-track">{topic.section}</span> : null}
                  </p>
                ))}
              </li>
            )}
          />
        </details>
      ) : null}

      {total === 0 ? <p className="wiki-empty-copy">No linked mentions yet.</p> : null}

      <UnlinkedMentions manifest={manifest} page={page} onOpenRoute={onOpenRoute} />
    </section>
  );
}
