import { useEffect, useMemo, useState } from "react";
import { buildMeetupPath, buildWikiPath, WIKI_EXPLORER_TYPE_ALL } from "../../app/routes.js";
import RouteLink from "../../components/RouteLink.jsx";
import { WikiBacklinksPanel } from "./WikiBacklinksPanel.jsx";
import { WikiHoverPreview } from "./WikiHoverPreview.jsx";
import { WikiMeetupTimeline } from "./WikiMeetupTimeline.jsx";
import { formatRelativeDate, shortMeetupTitleDate } from "./wikiDates.js";
import {
  getWikiLeadParagraph,
  hasWikiHeading,
  WikiInlineMarkdown,
  WikiMarkdownBody,
} from "./WikiMarkdownBody.jsx";
import {
  buildWikiSourceFilterOptions,
  buildWikiSourceItems,
  filterWikiSourceItems,
  getWikiSourceShortLabel,
  orderSourcesByDistinctLabel,
  groupWikiSourceItemsByTopic,
} from "./wikiSourceFilters.js";
import { buildMeetupTimeline, getMeetupSlug } from "./wikiTimeline.js";

function pluralize(count, singular) {
  return `${count} ${singular}${count === 1 ? "" : "s"}`;
}

function getPageTypeLabel(type) {
  return type.replace(/-/g, " ");
}

/** Meetup boards open with a generated "Related wiki pages: …" line that a link list renders better. */
const RELATED_EXCERPT_PATTERN = /^related wiki pages:/i;

function getConnectedPages(manifest, ids) {
  return ids.map((id) => manifest.pagesById[id]).filter(Boolean);
}

/** Keeps the first occurrence of each page id, preserving order. */
function dedupePages(pages) {
  const seen = new Set();
  return pages.filter((page) => (seen.has(page.id) ? false : seen.add(page.id)));
}

function PageLinkList({ title, pages, emptyLabel, onOpenRoute, className = "" }) {
  return (
    <section className={["wiki-detail-section", className].filter(Boolean).join(" ")}>
      <h3>{title}</h3>
      {pages.length > 0 ? (
        <div className="wiki-link-list">
          {pages.map((page) => (
            <RouteLink
              key={page.id}
              to={buildWikiPath(page.id)}
              onOpenRoute={onOpenRoute}
              className="wiki-relation-link"
              data-wiki-preview={page.id}
            >
              <span className="wiki-link-label">{page.title}</span>
              <small>{getPageTypeLabel(page.type)}</small>
            </RouteLink>
          ))}
        </div>
      ) : (
        <p className="wiki-empty-copy">{emptyLabel}</p>
      )}
    </section>
  );
}

function groupSourcesBySection(items) {
  const groups = new Map();

  for (const item of items) {
    const section = item.section || "source";
    if (!groups.has(section)) {
      groups.set(section, []);
    }
    groups.get(section).push(item);
  }

  const preferredOrder = [
    "source",
    "Local Builds & Projects",
    "Agent Infrastructure",
    "Models & Research",
    "Security",
    "Big Tech Moves",
  ];

  return [...groups.entries()].sort(([a], [b]) => {
    const aIndex = preferredOrder.indexOf(a);
    const bIndex = preferredOrder.indexOf(b);

    if (aIndex !== -1 && bIndex !== -1) {
      return aIndex - bIndex;
    }

    if (aIndex !== -1) {
      return -1;
    }

    if (bIndex !== -1) {
      return 1;
    }

    return a.localeCompare(b);
  });
}

/** Number of source rows actually rendered once Topic groups drop exact repeats. */
function countRenderedSources(items) {
  return groupSourcesBySection(items).reduce(
    (total, [, sectionItems]) =>
      total +
      groupWikiSourceItemsByTopic(sectionItems).reduce((sum, group) => sum + group.items.length, 0),
    0,
  );
}

function getSectionLabel(section) {
  if (section === "source") {
    return "Direct sources";
  }

  return section;
}

/** One compact source row; Topic groups show the Topic title once above their rows. */
function SourceRow({ item, inTopic = false }) {
  const hostLabel = getWikiSourceShortLabel(item.href);
  const showTitle = !inTopic && Boolean(item.title) && item.title !== hostLabel;

  return (
    <a
      className="wiki-source-row"
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      title={item.href}
    >
      <span className="wiki-link-label">{showTitle ? item.title : hostLabel}</span>
      {showTitle ? <small className="wiki-source-row-host">{hostLabel}</small> : null}
      <span className="wiki-source-row-arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}

const TOPIC_SOURCE_LIMIT = 3;
const LOOSE_SOURCE_LIMIT = 6;

/** Source rows capped per Topic; the rest fold behind a "+N more" toggle. */
function SourceRows({ items, inTopic = false, limit }) {
  const [expanded, setExpanded] = useState(false);
  const ordered = useMemo(
    () => orderSourcesByDistinctLabel(items, (item) => getWikiSourceShortLabel(item.href)),
    [items],
  );
  const visible = expanded ? ordered : ordered.slice(0, limit);
  const hidden = ordered.length - limit;

  return (
    <div className="wiki-source-rows">
      {visible.map((item) => (
        <SourceRow key={`${item.href}\u0000${item.title ?? ""}`} item={item} inTopic={inTopic} />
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
    </div>
  );
}

function SourceTopicGroup({ group }) {
  if (!group.title) {
    return <SourceRows items={group.items} limit={LOOSE_SOURCE_LIMIT} />;
  }

  const provenance = group.items[0]?.provenance;

  return (
    <div className="wiki-source-topic">
      <div className="wiki-source-topic-head">
        <span className="wiki-source-topic-title">{group.title}</span>
        {group.meetup ? (
          <small className="wiki-source-topic-meetup" title={provenance}>
            {shortMeetupTitleDate(group.meetup)}
          </small>
        ) : null}
      </div>
      <SourceRows items={group.items} inTopic limit={TOPIC_SOURCE_LIMIT} />
    </div>
  );
}

/**
 * One source filter. A select with a single choice cannot narrow anything, so it
 * is not rendered unless a value is already applied (so it can still be cleared).
 */
function SourceFilterSelect({ label, value, options, onChange }) {
  if (options.length < 2 && !value) {
    return null;
  }

  return (
    <label className="wiki-source-filter">
      <span>{label}</span>
      <select
        aria-label={`Filter Sources by ${label}`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">All {label === "provenance" ? "sources" : `${label}s`}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function SourceReferenceList({
  items,
  allItems,
  allItemsCount,
  emptyLabel,
  filters,
  options,
  onFilterChange,
  defaultOpen = true,
}) {
  const grouped = groupSourcesBySection(items);
  const renderedCount = countRenderedSources(items);
  const totalCount = allItems ? countRenderedSources(allItems) : allItemsCount;
  const countLabel =
    renderedCount === totalCount
      ? pluralize(renderedCount, "source")
      : `${renderedCount} of ${totalCount} sources`;

  return (
    <details className="wiki-detail-section wiki-detail-section--sources" open={defaultOpen}>
      <summary className="wiki-source-heading">
        <h3>Sources</h3>
        <small>{allItemsCount > 0 ? countLabel : "none yet"}</small>
      </summary>
      {allItemsCount === 0 ? <p className="wiki-empty-copy">{emptyLabel}</p> : null}
      {allItemsCount > 0 ? (
        <SourceFilters filters={filters} options={options} onFilterChange={onFilterChange} />
      ) : null}
      {allItemsCount > 0 && items.length === 0 ? (
        <p className="wiki-empty-copy">No sources match these filters.</p>
      ) : null}
      {items.length > 0 ? (
        <div className="wiki-source-groups">
          {grouped.map(([section, sectionItems]) => (
            <div key={section} className="wiki-source-group">
              <h4 className="wiki-source-group-title">{getSectionLabel(section)}</h4>
              <div className="wiki-source-topics">
                {groupWikiSourceItemsByTopic(sectionItems).map((group) => (
                  <SourceTopicGroup key={group.key} group={group} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </details>
  );
}

function SourceFilters({ filters, options, onFilterChange }) {
  return (
    <div className="wiki-source-filters" aria-label="Source filters">
      <SourceFilterSelect
        label="provenance"
        value={filters.provenance}
        options={[
          { value: "direct", label: "Direct" },
          { value: "referenced", label: "Referenced Topic" },
        ]}
        onChange={(value) => onFilterChange("provenance", value)}
      />
      <SourceFilterSelect
        label="Meetup"
        value={filters.meetup}
        options={options.meetups.map((value) => ({ value, label: value }))}
        onChange={(value) => onFilterChange("meetup", value)}
      />
      <SourceFilterSelect
        label="Track"
        value={filters.track}
        options={options.tracks.map((value) => ({ value, label: value }))}
        onChange={(value) => onFilterChange("track", value)}
      />
      <SourceFilterSelect
        label="Topic Title"
        value={filters.topicTitle}
        options={options.topicTitles.map((value) => ({ value, label: value }))}
        onChange={(value) => onFilterChange("topicTitle", value)}
      />
    </div>
  );
}

export function CopyLinkButton({ page }) {
  const [copied, setCopied] = useState(false);

  if (!page) {
    return null;
  }

  const handleCopy = async () => {
    if (typeof window === "undefined") {
      return;
    }
    const url = `${window.location.origin}${buildWikiPath(page.id)}`;

    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = url;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className={`wiki-source-link wiki-copy-link wiki-detail-action ${copied ? "wiki-copy-link--copied" : ""}`}
      onClick={handleCopy}
    >
      {copied ? "Link copied" : "Copy link"}
    </button>
  );
}

export function WikiDetail({
  manifest,
  selectedPage,
  focusedWikiId,
  onOpenRoute,
  onTagClick,
  onTopicFilterClick,
  activeTag = null,
  showSideSections = true,
}) {
  const [sourceFilters, setSourceFilters] = useState({
    provenance: "",
    meetup: "",
    track: "",
    topicTitle: "",
  });

  useEffect(() => {
    setSourceFilters({ provenance: "", meetup: "", track: "", topicTitle: "" });
  }, [selectedPage?.id]);

  const sourceItems = useMemo(
    () => (selectedPage ? buildWikiSourceItems(selectedPage) : []),
    [selectedPage],
  );
  const sourceFilterOptions = useMemo(
    () => buildWikiSourceFilterOptions(sourceItems),
    [sourceItems],
  );
  const filteredSourceItems = useMemo(
    () => filterWikiSourceItems(sourceItems, sourceFilters),
    [sourceItems, sourceFilters],
  );
  const isTopicPage = selectedPage ? ["entity", "concept"].includes(selectedPage.type) : false;
  const meetupBacklinkIds = useMemo(
    () =>
      (selectedPage?.backlinkIds ?? []).filter(
        (id) => manifest.pagesById?.[id]?.type === "meetup",
      ),
    [manifest, selectedPage],
  );
  const timelineGroups = useMemo(
    () => (selectedPage && isTopicPage ? buildMeetupTimeline(manifest, selectedPage.id, meetupBacklinkIds) : []),
    [manifest, selectedPage, isTopicPage, meetupBacklinkIds],
  );

  if (!selectedPage) {
    return (
      <aside className="wiki-detail wiki-detail--missing">
        <p className="eyebrow">Page not found</p>
        <h2>{focusedWikiId}</h2>
        <p>
          No public LLM Wiki page currently matches this route. The explorer still has the
          published catalog below.
        </p>
      </aside>
    );
  }

  const hasBody = Boolean(selectedPage.bodyMarkdown);
  const backlinkPages = getConnectedPages(manifest, selectedPage.backlinkIds);
  const meetupBacklinks = backlinkPages.filter((page) => page.type === "meetup");
  const updatedLabel = formatRelativeDate(selectedPage.updated || selectedPage.created);
  // The authored body usually opens with a summary paragraph and carries its own
  // "Mentioned In" and "Related" sections; show each once rather than in both the
  // header/sidebar and the body.
  const leadParagraph = getWikiLeadParagraph(selectedPage.bodyMarkdown, selectedPage.title);
  const bodyListsMentions = hasWikiHeading(selectedPage.bodyMarkdown, "Mentioned In", 2);
  // Pages without an authored body (meetup boards, queries, source records) get one
  // merged "Connected Pages" list instead of near-identical outgoing and backlink lists.
  const connectedPages = hasBody
    ? []
    : dedupePages([...getConnectedPages(manifest, selectedPage.outgoingIds), ...backlinkPages]);
  const excerptIsRelatedList = RELATED_EXCERPT_PATTERN.test(selectedPage.excerpt ?? "");
  const summary = leadParagraph ? (
    <WikiInlineMarkdown text={leadParagraph} pagesById={manifest.pagesById} onOpenRoute={onOpenRoute} />
  ) : excerptIsRelatedList && connectedPages.length > 0 ? null : (
    selectedPage.excerpt || "No excerpt is available yet."
  );

  const meetupCount = timelineGroups.length || meetupBacklinks.length;
  const hasTimeline = timelineGroups.length > 0;
  const timeline = hasTimeline ? (
    <WikiMeetupTimeline
      key={selectedPage.id}
      groups={timelineGroups}
      pagesById={manifest.pagesById}
      onOpenRoute={onOpenRoute}
    />
  ) : null;
  // The timeline takes over the authored "Mentioned In" list; pages without that
  // section get it as its own block after the body.
  const sectionOverrides = hasTimeline && bodyListsMentions ? { "mentioned in": timeline } : null;
  const showStandaloneTimeline = hasTimeline && !bodyListsMentions;
  const showMentionedList = !hasTimeline && !bodyListsMentions && meetupBacklinks.length > 0;
  const meetupSlug = selectedPage.type === "meetup" ? getMeetupSlug(manifest, selectedPage) : null;

  return (
    <article className={`wiki-detail ${showSideSections ? "" : "wiki-detail--reader"}`}>
      <header className="wiki-detail-summary">
        <div className="wiki-detail-heading-row">
          <h2>{selectedPage.title}</h2>
          <span className="wiki-detail-badges">
            <span className={`wiki-type-badge wiki-type-badge--${selectedPage.type}`}>
              {getPageTypeLabel(selectedPage.type)}
            </span>
            {selectedPage.type !== "meetup" && meetupCount > 0 ? (
              <span className="wiki-detail-meetup-count">in {pluralize(meetupCount, "meetup")}</span>
            ) : null}
          </span>
        </div>
        {updatedLabel ? (
          <p className="wiki-detail-freshness" aria-label={`Last updated ${updatedLabel}`}>
            Updated {updatedLabel}
          </p>
        ) : null}
        {meetupSlug ? (
          <RouteLink
            to={buildMeetupPath(meetupSlug)}
            onOpenRoute={onOpenRoute}
            className="wiki-meetup-board-link"
          >
            Open Meetup board <span aria-hidden="true">→</span>
          </RouteLink>
        ) : null}
      </header>

      <div className="wiki-detail-meta-bar">
        <div className="wiki-tags" aria-label={`${selectedPage.title} tags`}>
          {selectedPage.tags.map((tag) =>
            onTagClick ? (
              <button
                key={tag}
                type="button"
                className={`wiki-tag wiki-tag--clickable ${tag === activeTag ? "wiki-tag--active" : ""}`}
                aria-pressed={tag === activeTag}
                title={
                  tag === activeTag
                    ? `Clear the “${tag}” tag filter in the page list`
                    : `Filter the page list by the “${tag}” tag`
                }
                onClick={() => onTagClick(tag === activeTag ? WIKI_EXPLORER_TYPE_ALL : tag)}
              >
                {tag}
              </button>
            ) : (
              <span key={tag} className="wiki-tag">
                {tag}
              </span>
            ),
          )}
        </div>

        {onTopicFilterClick && isTopicPage ? (
          <button
            type="button"
            className="wiki-source-link wiki-topic-filter-button wiki-detail-topic-filter"
            title={`List the Topics tagged with ${selectedPage.title} in the left pane`}
            onClick={() => onTopicFilterClick(selectedPage)}
          >
            Filter Topics by this page
          </button>
        ) : null}
      </div>

      {summary ? <p className="wiki-detail-copy">{summary}</p> : null}

      <WikiMarkdownBody
        markdown={selectedPage.bodyMarkdown}
        pageTitle={selectedPage.title}
        pagesById={manifest.pagesById}
        onOpenRoute={onOpenRoute}
        omitLeadParagraph={Boolean(leadParagraph)}
        sectionOverrides={sectionOverrides}
      />

      {hasBody ? (
        <WikiBacklinksPanel manifest={manifest} page={selectedPage} onOpenRoute={onOpenRoute} />
      ) : null}

      {showStandaloneTimeline ? (
        <section className="wiki-detail-section wiki-detail-section--mentioned">
          <h3>Mentioned In</h3>
          {timeline}
        </section>
      ) : null}

      {!showSideSections && showMentionedList ? (
        <PageLinkList
          title="Mentioned In"
          pages={meetupBacklinks}
          emptyLabel=""
          onOpenRoute={onOpenRoute}
          className="wiki-detail-section--mentioned"
        />
      ) : null}

      <SourceReferenceList
        key={selectedPage.id}
        items={filteredSourceItems}
        allItems={sourceItems}
        allItemsCount={sourceItems.length}
        emptyLabel="No sources captured yet."
        filters={sourceFilters}
        options={sourceFilterOptions}
        defaultOpen={!hasTimeline}
        onFilterChange={(key, value) =>
          setSourceFilters((current) => ({ ...current, [key]: value }))
        }
      />

      {showSideSections ? (
        <div className="wiki-detail-side">
          {showMentionedList ? (
            <PageLinkList
              title="Mentioned In"
              pages={meetupBacklinks}
              emptyLabel=""
              onOpenRoute={onOpenRoute}
              className="wiki-detail-section--mentioned"
            />
          ) : null}
          {hasBody ? null : (
            <PageLinkList
              title="Connected Pages"
              pages={connectedPages}
              emptyLabel="No connected pages yet."
              onOpenRoute={onOpenRoute}
              className="wiki-detail-section--backlinks"
            />
          )}

          <div className="wiki-detail-actions">
            <a className="wiki-source-link wiki-detail-action" href={selectedPage.rawHref}>
              Open Markdown source
            </a>
            <CopyLinkButton page={selectedPage} />
          </div>
        </div>
      ) : null}

      <WikiHoverPreview manifest={manifest} />
    </article>
  );
}
