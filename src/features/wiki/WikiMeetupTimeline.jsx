import { useEffect, useState } from "react";
import RouteLink from "../../components/RouteLink.jsx";

const INITIAL_OPEN_COUNT = 3;
const JUMP_STRIP_THRESHOLD = 6;
const SOURCE_PREVIEW_LIMIT = 3;

function pluralize(count, singular) {
  return `${count} ${singular}${count === 1 ? "" : "s"}`;
}

function getInitialOpen(groups) {
  return new Set(groups.slice(0, INITIAL_OPEN_COUNT).map((group) => group.meetupId));
}

/** At most three short domain links per Topic; the rest fold behind "+N more". */
function TopicSources({ sources }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? sources : sources.slice(0, SOURCE_PREVIEW_LIMIT);
  const hidden = sources.length - SOURCE_PREVIEW_LIMIT;

  return (
    <span className="wiki-timeline-sources">
      {visible.map((source) => (
        <a
          key={source.href}
          href={source.href}
          target="_blank"
          rel="noopener noreferrer"
          className="wiki-timeline-source"
          title={source.href}
        >
          {source.label}
        </a>
      ))}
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
    </span>
  );
}

/**
 * Vertical Meetup timeline for an entity/concept page. Replaces the authored
 * "Mentioned In" list: each Meetup (newest first) links to its board and wiki page and
 * lists the Topics (title, Track) that tag this page with compact source links.
 * @param {{ groups: ReturnType<import("./wikiTimeline.js").buildMeetupTimeline>, pageId: string, pagesById: object, onOpenRoute: Function }} props
 */
export function WikiMeetupTimeline({ groups, pageId, pagesById, onOpenRoute }) {
  const [openIds, setOpenIds] = useState(() => getInitialOpen(groups));

  useEffect(() => {
    setOpenIds(getInitialOpen(groups));
    // Reset only when the page changes; groups are derived from it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageId]);

  const topicCount = groups.reduce((total, group) => total + group.topics.length, 0);
  const allOpen = openIds.size === groups.length;

  const toggle = (meetupId) =>
    setOpenIds((current) => {
      const next = new Set(current);
      if (next.has(meetupId)) next.delete(meetupId);
      else next.add(meetupId);
      return next;
    });

  const jumpTo = (group) => {
    setOpenIds((current) => new Set(current).add(group.meetupId));
    window.requestAnimationFrame(() => {
      const element = document.getElementById(`timeline-${group.meetupId}`);
      const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      element?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  };

  return (
    <div className="wiki-timeline">
      <div className="wiki-timeline-toolbar">
        <p className="wiki-timeline-summary">
          {pluralize(groups.length, "meetup")} · {pluralize(topicCount, "Topic")}
        </p>
        <button
          type="button"
          className="wiki-rail-toggle"
          onClick={() =>
            setOpenIds(allOpen ? new Set() : new Set(groups.map((group) => group.meetupId)))
          }
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      {groups.length > JUMP_STRIP_THRESHOLD ? (
        <nav className="wiki-timeline-jump" aria-label="Jump to a Meetup date">
          {groups.map((group, index) => {
            const year = group.slug.slice(0, 4);
            const newYear = index === 0 || groups[index - 1].slug.slice(0, 4) !== year;
            return (
              <span key={group.meetupId} className="wiki-timeline-jump-item">
                {newYear ? <span className="wiki-timeline-jump-year">{year}</span> : null}
                <button
                  type="button"
                  className="wiki-timeline-jump-chip"
                  onClick={() => jumpTo(group)}
                  title={group.meetupTitle}
                  aria-label={`Jump to ${group.dateLabel}`}
                >
                  {group.shortDateLabel}
                </button>
              </span>
            );
          })}
        </nav>
      ) : null}

      <ol className="wiki-timeline-list">
        {groups.map((group) => {
          const open = openIds.has(group.meetupId);
          const panelId = `timeline-panel-${group.meetupId}`;

          return (
            <li
              key={group.meetupId}
              id={`timeline-${group.meetupId}`}
              className={`wiki-timeline-item ${open ? "wiki-timeline-item--open" : ""}`}
            >
              <div className="wiki-timeline-head">
                <button
                  type="button"
                  className="wiki-timeline-toggle"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => toggle(group.meetupId)}
                >
                  <span className="wiki-timeline-chevron" aria-hidden="true" />
                  <span className="wiki-timeline-date">{group.dateLabel}</span>
                  <span className="wiki-timeline-count">{pluralize(group.topics.length, "Topic")}</span>
                </button>
                <span className="wiki-timeline-links">
                  {group.boardPath ? (
                    <RouteLink
                      to={group.boardPath}
                      onOpenRoute={onOpenRoute}
                      className="wiki-timeline-link"
                      title={`Open the ${group.meetupTitle} board`}
                    >
                      Board
                    </RouteLink>
                  ) : null}
                  {pagesById?.[group.meetupId] ? (
                    <RouteLink
                      to={group.wikiPath}
                      onOpenRoute={onOpenRoute}
                      className="wiki-timeline-link"
                      title={`Open the ${group.meetupTitle} wiki page`}
                      data-wiki-preview={group.meetupId}
                    >
                      Wiki page
                    </RouteLink>
                  ) : null}
                </span>
              </div>

              <ul id={panelId} className="wiki-timeline-topics" hidden={!open}>
                {group.topics.map((topic) => (
                  <li key={topic.id} className="wiki-timeline-topic">
                    <div className="wiki-timeline-topic-head">
                      <span className="wiki-timeline-topic-title">{topic.title}</span>
                      {topic.section ? (
                        <span className="wiki-timeline-track">{topic.section}</span>
                      ) : null}
                    </div>
                    {topic.sources.length > 0 ? <TopicSources sources={topic.sources} /> : null}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
