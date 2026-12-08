import { COMMUNITY_SLOT_LABEL, TRACK_CATEGORY } from "../../app/constants.js";
import { buildMeetupPath, buildWikiPath } from "../../app/routes.js";
import { slugify } from "../../lib/meetup-ui.js";

const TRACK_WIKI_IDS = new Set([
  "local-builds-projects",
  "agent-infrastructure",
  "models-research",
  "security",
  "big-tech-moves",
]);

const RELEASE_ROUNDUP_TITLES = new Set([
  "closed model releases",
  "open model releases",
]);

const SHORT_TRACK_LABELS = {
  "Local Builds & Projects": "Local Builds",
  "Agent Infrastructure": "Agent Infra",
  "Models & Research": "Models",
  Security: "Security",
  "Big Tech Moves": "Big Tech",
  "Community Slot": COMMUNITY_SLOT_LABEL,
  [COMMUNITY_SLOT_LABEL]: COMMUNITY_SLOT_LABEL,
};

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function normalizeTitleKey(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function isReleaseRoundupTitle(title) {
  return RELEASE_ROUNDUP_TITLES.has(normalizeTitleKey(title));
}

export function formatShortMeetupDate(slug, referenceSlug = "") {
  const match = String(slug ?? "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) {
    return String(slug ?? "");
  }

  const [, year, monthStr, dayStr] = match;
  const monthIndex = Number(monthStr) - 1;
  const day = Number(dayStr);
  const month = SHORT_MONTHS[monthIndex] ?? monthStr;
  const refYear = String(referenceSlug ?? "").slice(0, 4);

  if (refYear && refYear !== year) {
    return `${month} ${day}, ${year}`;
  }

  return `${month} ${day}`;
}

function getSectionTrackSlug(section) {
  if (!section) {
    return "local-builds";
  }

  if (section === "Community Slot" || section === COMMUNITY_SLOT_LABEL) {
    return "community";
  }

  return TRACK_CATEGORY[section] ?? "local-builds";
}

function getSectionRouteSlug(section) {
  if (!section) {
    return "welcome";
  }

  if (section === "Community Slot" || section === COMMUNITY_SLOT_LABEL) {
    return "community";
  }

  return slugify(section);
}

function buildPastTopicSlideHref(topic) {
  const meetupSlug = topic.meetupSlug;
  const trackRouteSlug = getSectionRouteSlug(topic.section);
  const slideRouteSlug = slugify(topic.title);

  return `${buildMeetupPath(meetupSlug)}#/slides/${meetupSlug}/${trackRouteSlug}/${slideRouteSlug}`;
}

function findMatchingManifestTopic(topics, meetup, slide) {
  if (!meetup?.slug || !slide?.item?.title) {
    return null;
  }

  const meetupTopics = topics.filter((topic) => topic.meetupSlug === meetup.slug);
  if (meetupTopics.length === 0) {
    return null;
  }

  const targetNormalized = normalizeTitleKey(slide.item.title);
  const exact = meetupTopics.find(
    (topic) => normalizeTitleKey(topic.normalizedTitle || topic.title) === targetNormalized,
  );
  if (exact) {
    return exact;
  }

  const targetSlug = slugify(slide.item.title);
  return meetupTopics.find((topic) => slugify(topic.title) === targetSlug) ?? null;
}

function buildDocumentFrequency(topics) {
  const df = new Map();

  for (const topic of topics) {
    const uniqueIds = new Set(topic.wikiIds ?? []);
    for (const wikiId of uniqueIds) {
      if (!TRACK_WIKI_IDS.has(wikiId)) {
        df.set(wikiId, (df.get(wikiId) ?? 0) + 1);
      }
    }
  }

  return df;
}

function scoreWikiNode(wikiId, df, totalTopics, pagesById) {
  const idf = Math.log((totalTopics + 1) / ((df.get(wikiId) ?? 1) + 1));
  const page = pagesById[wikiId];
  const entityBonus = page?.type === "entity" ? 1.5 : 0;
  return idf + entityBonus;
}

function describeWikiNode(wikiId, pagesById, indirectViaTitle = null) {
  const page = pagesById[wikiId];
  const title = page?.title ?? wikiId;
  const type = page?.type === "entity" ? "entity" : "concept";

  return {
    id: wikiId,
    title,
    type,
    wikiHref: buildWikiPath(wikiId),
    indirectViaTitle,
  };
}

/**
 * Finds past-meetup topics connected to the active presentation slide via the LLM Wiki manifest.
 * Ranks candidates by IDF-weighted entity/concept overlap (downweighting generic release roundups),
 * falls back to 1-hop related wiki pages when direct overlap is sparse, and orders the selected
 * results chronologically newest -> oldest for the "Previously On..." timeline spine.
 */
export function findRelatedPastTopics(manifest, meetup, slide, options = {}) {
  const { limit = 5 } = options;

  if (
    !manifest?.topics?.length ||
    !meetup?.slug ||
    !slide ||
    (slide.type !== "topic" && slide.type !== "community-topic")
  ) {
    return { items: [], meetupCount: 0, currentTopic: null };
  }

  const topics = manifest.topics;
  const pagesById = manifest.pagesById ?? {};
  const currentTopic = findMatchingManifestTopic(topics, meetup, slide);

  if (!currentTopic) {
    return { items: [], meetupCount: 0, currentTopic: null };
  }

  const currentWikiIds = (currentTopic.wikiIds ?? []).filter(
    (wikiId) => !TRACK_WIKI_IDS.has(wikiId),
  );

  if (currentWikiIds.length === 0) {
    return { items: [], meetupCount: 0, currentTopic };
  }

  const currentWikiSet = new Set(currentWikiIds);
  const currentIsRoundup =
    Boolean(slide.item?.releaseRoundup) || isReleaseRoundupTitle(currentTopic.title);
  const df = buildDocumentFrequency(topics);
  const totalTopics = topics.length;

  const priorTopics = topics.filter(
    (candidate) =>
      candidate.id !== currentTopic.id &&
      candidate.meetupSlug &&
      candidate.meetupSlug < currentTopic.meetupSlug,
  );

  const scoredDirect = [];
  const directIds = new Set();

  for (const candidate of priorTopics) {
    const overlap = (candidate.wikiIds ?? []).filter((wikiId) => currentWikiSet.has(wikiId));
    if (overlap.length === 0) {
      continue;
    }

    const uniqueOverlap = [...new Set(overlap)];
    const rankedNodes = uniqueOverlap
      .map((wikiId) => ({
        wikiId,
        weight: scoreWikiNode(wikiId, df, totalTopics, pagesById),
      }))
      .sort((a, b) => b.weight - a.weight || a.wikiId.localeCompare(b.wikiId));

    let score = rankedNodes.reduce((sum, entry) => sum + entry.weight, 0);
    if (!currentIsRoundup && isReleaseRoundupTitle(candidate.title)) {
      score *= 0.32;
    }

    directIds.add(candidate.id);
    scoredDirect.push({
      candidate,
      score,
      primaryLink: describeWikiNode(rankedNodes[0].wikiId, pagesById, null),
      sharedLinks: rankedNodes.map((entry) => describeWikiNode(entry.wikiId, pagesById, null)),
    });
  }

  scoredDirect.sort(
    (a, b) =>
      b.score - a.score ||
      b.candidate.meetupSlug.localeCompare(a.candidate.meetupSlug) ||
      a.candidate.title.localeCompare(b.candidate.title),
  );

  const selected = scoredDirect.slice(0, limit);

  // 1-hop fallback via outgoingIds when direct overlap has fewer than 2 matches
  if (selected.length < Math.min(2, limit)) {
    const oneHopMap = new Map();

    for (const sourceWikiId of currentWikiIds) {
      const sourcePage = pagesById[sourceWikiId];
      if (!sourcePage?.outgoingIds?.length) {
        continue;
      }

      for (const hopId of sourcePage.outgoingIds) {
        if (TRACK_WIKI_IDS.has(hopId) || currentWikiSet.has(hopId)) {
          continue;
        }
        const hopPage = pagesById[hopId];
        if (!hopPage || (hopPage.type !== "entity" && hopPage.type !== "concept")) {
          continue;
        }
        if (!oneHopMap.has(hopId)) {
          oneHopMap.set(hopId, sourcePage.title ?? sourceWikiId);
        }
      }
    }

    if (oneHopMap.size > 0) {
      const scoredIndirect = [];

      for (const candidate of priorTopics) {
        if (directIds.has(candidate.id)) {
          continue;
        }

        const hopMatches = [...new Set(candidate.wikiIds ?? [])].filter((wikiId) =>
          oneHopMap.has(wikiId),
        );
        if (hopMatches.length === 0) {
          continue;
        }

        const rankedHops = hopMatches
          .map((wikiId) => ({
            wikiId,
            weight: scoreWikiNode(wikiId, df, totalTopics, pagesById) * 0.45,
          }))
          .sort((a, b) => b.weight - a.weight || a.wikiId.localeCompare(b.wikiId));

        let score = rankedHops.reduce((sum, entry) => sum + entry.weight, 0);
        if (!currentIsRoundup && isReleaseRoundupTitle(candidate.title)) {
          score *= 0.32;
        }

        const topHop = rankedHops[0].wikiId;
        scoredIndirect.push({
          candidate,
          score,
          primaryLink: describeWikiNode(topHop, pagesById, oneHopMap.get(topHop)),
          sharedLinks: rankedHops.map((entry) =>
            describeWikiNode(entry.wikiId, pagesById, oneHopMap.get(entry.wikiId)),
          ),
        });
      }

      scoredIndirect.sort(
        (a, b) =>
          b.score - a.score ||
          b.candidate.meetupSlug.localeCompare(a.candidate.meetupSlug) ||
          a.candidate.title.localeCompare(b.candidate.title),
      );

      for (const entry of scoredIndirect) {
        if (selected.length >= limit) {
          break;
        }
        selected.push(entry);
      }
    }
  }

  // Order the chosen matches chronologically newest -> oldest for the timeline spine
  selected.sort(
    (a, b) =>
      b.candidate.meetupSlug.localeCompare(a.candidate.meetupSlug) ||
      b.score - a.score ||
      a.candidate.title.localeCompare(b.candidate.title),
  );

  const items = selected.map(({ candidate, score, primaryLink, sharedLinks }) => ({
    id: candidate.id,
    title: candidate.title,
    meetupSlug: candidate.meetupSlug,
    dateLabel: formatShortMeetupDate(candidate.meetupSlug, currentTopic.meetupSlug),
    section: candidate.section,
    shortTrack: SHORT_TRACK_LABELS[candidate.section] ?? candidate.section,
    trackSlug: getSectionTrackSlug(candidate.section),
    slideHref: buildPastTopicSlideHref(candidate),
    primaryLink,
    sharedLinks,
    score: Number(score.toFixed(2)),
  }));

  const meetupCount = new Set(items.map((item) => item.meetupSlug)).size;

  return { items, meetupCount, currentTopic };
}
