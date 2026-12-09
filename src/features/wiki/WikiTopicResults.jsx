import { useEffect, useState } from "react";
import { buildMeetupPath, buildWikiPath } from "../../app/routes.js";
import RouteLink from "../../components/RouteLink.jsx";

function getSourceLinkLabel(href) {
  try {
    const url = new URL(href);
    return `${url.hostname}${url.pathname === "/" ? "" : url.pathname}`;
  } catch {
    return href;
  }
}

function getPageTypeLabel(type) {
  return type.replace(/-/g, " ");
}

function TopicWikiChip({ page, onOpenRoute }) {
  return (
    <RouteLink to={buildWikiPath(page.id)} onOpenRoute={onOpenRoute} className="wiki-topic-chip">
      <span>{page.title}</span>
      <small>{getPageTypeLabel(page.type)}</small>
    </RouteLink>
  );
}

function TopicSourceLink({ href }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="wiki-topic-source">
      {getSourceLinkLabel(href)}
    </a>
  );
}

export const TOPIC_RESULTS_ID = "wiki-topic-results";
export const TOPIC_PAGE_SIZE = 20;

/**
 * Left-pane pointer to the Topic results in the center column. The results
 * themselves render once, in WikiTopicResults.
 */
export function WikiTopicHitsLink({ count, onJump }) {
  return (
    <button type="button" className="wiki-topic-hits-link" onClick={onJump}>
      <span>
        <strong>{count.toLocaleString()}</strong> Topic hit{count === 1 ? "" : "s"}
      </span>
      <span aria-hidden="true">View ↗</span>
      <span className="sr-only">Jump to Topic results</span>
    </button>
  );
}

export function WikiTopicResults({
  topics,
  pagesById,
  activeFilterIds = [],
  onOpenRoute,
}) {
  const activePages = activeFilterIds.map((id) => pagesById[id]).filter(Boolean);
  const [shown, setShown] = useState(TOPIC_PAGE_SIZE);

  // A new query or filter starts the list over at the first page.
  useEffect(() => {
    setShown(TOPIC_PAGE_SIZE);
  }, [topics]);

  const visibleTopics = topics.slice(0, shown);
  const remaining = topics.length - visibleTopics.length;

  return (
    <section className="wiki-topic-results" id={TOPIC_RESULTS_ID} tabIndex={-1} aria-label="Topic Results">
      <div className="wiki-topic-results-heading">
        <div>
          <p className="eyebrow">Topic Results</p>
          <h3>{topics.length} matching Topic{topics.length === 1 ? "" : "s"}</h3>
        </div>
        {activePages.length > 0 ? (
          <div className="wiki-topic-active-filters" aria-label="Active topic filters">
            {activePages.map((page) => (
              <TopicWikiChip key={page.id} page={page} onOpenRoute={onOpenRoute} />
            ))}
          </div>
        ) : null}
      </div>

      {topics.length > 0 ? (
        <div className="wiki-topic-result-list">
          {visibleTopics.map((topic) => (
            <article key={topic.id} className="wiki-topic-result">
              <div className="wiki-topic-result-main">
                <p className="wiki-topic-result-meta">
                  <RouteLink to={buildMeetupPath(topic.meetupSlug)} onOpenRoute={onOpenRoute}>
                    {topic.meetupTitle}
                  </RouteLink>
                  <span>{topic.section}</span>
                </p>
                <h4>{topic.title}</h4>
              </div>

              <div className="wiki-topic-result-chips" aria-label={`${topic.title} wiki pages`}>
                {(topic.wikiIds ?? []).map((id) => {
                  const page = pagesById[id];
                  return page ? <TopicWikiChip key={id} page={page} onOpenRoute={onOpenRoute} /> : null;
                })}
              </div>

              <div className="wiki-topic-source-list" aria-label={`${topic.title} source links`}>
                {(topic.sourceLinks ?? []).map((href, index) => (
                  <TopicSourceLink key={`${href}-${index}`} href={href} />
                ))}
              </div>
            </article>
          ))}
          {remaining > 0 ? (
            <div className="wiki-topic-more">
              <span role="status">
                Showing {visibleTopics.length} of {topics.length}
              </span>
              <button type="button" className="wiki-topic-more-btn" onClick={() => setShown((count) => count + TOPIC_PAGE_SIZE)}>
                Show {Math.min(TOPIC_PAGE_SIZE, remaining)} more
              </button>
            </div>
          ) : null}
        </div>
      ) : (
        <p className="wiki-empty-copy">No past Topics match those filters yet.</p>
      )}
    </section>
  );
}
