import { useEffect, useMemo, useState } from "react";
import { buildWikiPath } from "../../app/routes.js";
import RouteLink from "../../components/RouteLink.jsx";
import { CopyLinkButton } from "./WikiDetail.jsx";
import { WikiLocalGraph } from "./WikiLocalGraph.jsx";
import { UNRESOLVED_WIKILINK_TITLE } from "./WikiMarkdownBody.jsx";
import { getWikiTypeColor } from "./wikiLocalGraph.js";
import { shortMeetupTitleDate } from "./wikiDates.js";
import { buildRelatedPages } from "./wikiRelated.js";
import { getMeetupSlugFromTitle } from "./wikiTimeline.js";

const INITIAL_CHIP_LIMIT = 10;
const INITIAL_MEETUP_LIMIT = 8;

function dedupePages(pages) {
  const seen = new Set();
  return pages.filter((page) => (seen.has(page.id) ? false : seen.add(page.id)));
}

function getConnectedPages(manifest, ids) {
  return (ids ?? []).map((id) => manifest.pagesById[id]).filter(Boolean);
}

function isSemanticPage(page) {
  return page.type !== "meetup" && page.type !== "summary" && page.type !== undefined;
}

function pluralize(count, singular) {
  return `${count} ${singular}${count === 1 ? "" : "s"}`;
}

function PageChip({ page, onOpenRoute }) {
  return (
    <RouteLink
      to={buildWikiPath(page.id)}
      onOpenRoute={onOpenRoute}
      className={`wiki-rail-chip wiki-rail-chip--${page.type}`}
      data-wiki-preview={page.id}
    >
      <span
        className="wiki-rail-chip-dot"
        style={{ backgroundColor: getWikiTypeColor(page.type) }}
        aria-hidden="true"
      />
      <span>{page.title}</span>
    </RouteLink>
  );
}

/** A labelled, collapsible chip cloud ("Links to" / "Linked from"). */
function ChipGroup({ label, pages, emptyLabel, onOpenRoute }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? pages : pages.slice(0, INITIAL_CHIP_LIMIT);

  return (
    <div className="wiki-rail-group">
      <div className="wiki-rail-subheading">
        <span>{label}</span>
        <span className="wiki-rail-meta">{pages.length}</span>
      </div>
      {pages.length > 0 ? (
        <>
          <div className="wiki-rail-chips">
            {visible.map((page) => (
              <PageChip key={page.id} page={page} onOpenRoute={onOpenRoute} />
            ))}
          </div>
          {pages.length > INITIAL_CHIP_LIMIT ? (
            <button
              type="button"
              className="wiki-rail-toggle"
              aria-expanded={showAll}
              onClick={() => setShowAll((current) => !current)}
            >
              {showAll ? "Show fewer" : `Show all ${pages.length}`}
            </button>
          ) : null}
        </>
      ) : (
        <p className="wiki-empty-copy">{emptyLabel}</p>
      )}
    </div>
  );
}

/**
 * Sticky right context rail for the Obsidian Terminal wiki layout:
 * 1-hop local ego-graph, outgoing / incoming links, related pages, meetup appearances,
 * unresolved links, and page actions.
 */
export function WikiContextRail({
  manifest,
  selectedPage,
  onSelectPage,
  onOpenRoute,
  onOpenFullMap,
}) {
  const [showAllMeetups, setShowAllMeetups] = useState(false);

  useEffect(() => {
    setShowAllMeetups(false);
  }, [selectedPage?.id]);

  const { linksTo, linkedFrom, meetupLinks, related } = useMemo(() => {
    if (!selectedPage || !manifest?.pagesById) {
      return { linksTo: [], linkedFrom: [], meetupLinks: [], related: [] };
    }

    const outgoing = dedupePages(getConnectedPages(manifest, selectedPage.outgoingIds)).filter(
      (page) => page.id !== selectedPage.id,
    );
    const incoming = dedupePages(getConnectedPages(manifest, selectedPage.backlinkIds)).filter(
      (page) => page.id !== selectedPage.id,
    );
    const meetups = dedupePages([...outgoing, ...incoming])
      .filter((page) => page.type === "meetup")
      .sort((a, b) =>
        (getMeetupSlugFromTitle(b.title) ?? b.title).localeCompare(
          getMeetupSlugFromTitle(a.title) ?? a.title,
        ),
      );

    return {
      linksTo: outgoing.filter(isSemanticPage),
      linkedFrom: incoming.filter(isSemanticPage),
      meetupLinks: meetups,
      related: isSemanticPage(selectedPage) ? buildRelatedPages(manifest, selectedPage.id, 5) : [],
    };
  }, [manifest, selectedPage]);

  if (!selectedPage) {
    return null;
  }

  const visibleMeetups = showAllMeetups ? meetupLinks : meetupLinks.slice(0, INITIAL_MEETUP_LIMIT);
  const meetupYears = new Set(meetupLinks.map((page) => shortMeetupTitleDate(page.title).slice(-4)));
  const showMeetupYear = meetupYears.size > 1;
  const connectedCount = new Set([...linksTo, ...linkedFrom].map((page) => page.id)).size;

  return (
    <aside className="wiki-context-rail" aria-label="Page context and connections">
      <WikiLocalGraph
        graph={manifest.graph}
        pagesById={manifest.pagesById}
        selectedPage={selectedPage}
        onSelectPage={onSelectPage}
        onOpenFullMap={onOpenFullMap}
      />

      <section className="wiki-rail-section" aria-label="Connected entities and concepts">
        <div className="wiki-rail-heading">
          <span className="wiki-rail-label">Connected Pages</span>
          <span className="wiki-rail-meta">{connectedCount}</span>
        </div>
        <ChipGroup
          label="Links to"
          pages={linksTo}
          emptyLabel="This page links to no other entity or concept."
          onOpenRoute={onOpenRoute}
        />
        <ChipGroup
          label="Linked from"
          pages={linkedFrom}
          emptyLabel="No entity or concept links here yet."
          onOpenRoute={onOpenRoute}
        />
      </section>

      {related.length > 0 ? (
        <section className="wiki-rail-section" aria-label="Related pages">
          <div className="wiki-rail-heading">
            <span className="wiki-rail-label">Related pages</span>
            <span className="wiki-rail-meta" title="Ranked by Topics both pages appear in">
              by shared Topics
            </span>
          </div>
          <ol className="wiki-rail-related">
            {related.map(({ page, sharedTopics }) => (
              <li key={page.id}>
                <RouteLink
                  to={buildWikiPath(page.id)}
                  onOpenRoute={onOpenRoute}
                  className="wiki-rail-related-link"
                  data-wiki-preview={page.id}
                >
                  <span
                    className="wiki-rail-chip-dot"
                    style={{ backgroundColor: getWikiTypeColor(page.type) }}
                    aria-hidden="true"
                  />
                  <span className="wiki-rail-related-title">{page.title}</span>
                  <small>{pluralize(sharedTopics, "Topic")}</small>
                </RouteLink>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {meetupLinks.length > 0 ? (
        <section className="wiki-rail-section" aria-label="Connected meetups">
          <div className="wiki-rail-heading">
            <span className="wiki-rail-label">Meetup Appearances</span>
            <span className="wiki-rail-meta">{meetupLinks.length}</span>
          </div>
          <div className="wiki-rail-chips">
            {visibleMeetups.map((page) => (
              <RouteLink
                key={page.id}
                to={buildWikiPath(page.id)}
                onOpenRoute={onOpenRoute}
                className="wiki-rail-chip wiki-rail-chip--meetup"
                title={page.title}
              >
                <span
                  className="wiki-rail-chip-dot"
                  style={{ backgroundColor: getWikiTypeColor("meetup") }}
                  aria-hidden="true"
                />
                <span>{shortMeetupTitleDate(page.title, { year: showMeetupYear })}</span>
              </RouteLink>
            ))}
          </div>
          {meetupLinks.length > INITIAL_MEETUP_LIMIT ? (
            <button
              type="button"
              className="wiki-rail-toggle"
              aria-expanded={showAllMeetups}
              onClick={() => setShowAllMeetups((current) => !current)}
            >
              {showAllMeetups ? "Show fewer" : `Show all ${meetupLinks.length} meetups`}
            </button>
          ) : null}
        </section>
      ) : null}

      {selectedPage.unresolvedLinks?.length > 0 ? (
        <section className="wiki-rail-section">
          <div className="wiki-rail-heading">
            <span className="wiki-rail-label">Unresolved</span>
            <span className="wiki-rail-meta">{selectedPage.unresolvedLinks.length}</span>
          </div>
          <div className="wiki-tags wiki-tags--quiet">
            {selectedPage.unresolvedLinks.map((link) => (
              <span key={link} className="wiki-tag" title={UNRESOLVED_WIKILINK_TITLE}>
                {link}
              </span>
            ))}
          </div>
        </section>
      ) : null}

      <div className="wiki-rail-actions">
        <a className="wiki-source-link wiki-detail-action" href={selectedPage.rawHref}>
          Open .md
        </a>
        <CopyLinkButton page={selectedPage} />
      </div>
    </aside>
  );
}
