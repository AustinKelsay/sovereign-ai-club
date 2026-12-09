/**
 * Full Map settings: defaults, validation and localStorage persistence.
 * Pure helpers; storage access is wrapped so private windows never throw.
 */

export const GRAPH_SETTINGS_STORAGE_KEY = "wiki-graph-settings-v1";

export const MEETUP_MODES = ["off", "links", "nodes"];
export const COLOR_BY_MODES = ["type", "tag"];

/** Slider ranges shared by the panel and the sanitizer. */
export const SETTING_RANGES = {
  textFade: { min: 0, max: 1, step: 0.05 },
  nodeSize: { min: 0.5, max: 2.5, step: 0.05 },
  linkThickness: { min: 0.4, max: 3, step: 0.1 },
  center: { min: 0, max: 1, step: 0.01 },
  repel: { min: 0, max: 20, step: 0.5 },
  linkForce: { min: 0, max: 1, step: 0.01 },
  linkDistance: { min: 20, max: 200, step: 1 },
};

export const DEFAULT_GRAPH_SETTINGS = Object.freeze({
  panelOpen: false,
  search: "",
  showOrphans: true,
  showWikiLinks: true,
  showTopicLinks: true,
  meetups: "links",
  colorBy: "type",
  arrows: false,
  textFade: 0.45,
  nodeSize: 1,
  linkThickness: 1,
  animate: true,
  center: 0.35,
  repel: 9,
  linkForce: 0.6,
  linkDistance: 52,
});

/** Keys that survive a reload (search text is deliberately transient). */
const PERSISTED_KEYS = Object.keys(DEFAULT_GRAPH_SETTINGS).filter((key) => key !== "search");

function clampNumber(value, { min, max }, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) {
    return fallback;
  }
  return Math.min(max, Math.max(min, number));
}

function pickBoolean(value, fallback) {
  return typeof value === "boolean" ? value : fallback;
}

/**
 * Merges untrusted input over the defaults, dropping anything invalid.
 * @param {unknown} input
 * @returns {typeof DEFAULT_GRAPH_SETTINGS}
 */
export function sanitizeGraphSettings(input) {
  const source = input && typeof input === "object" ? input : {};
  const defaults = DEFAULT_GRAPH_SETTINGS;

  return {
    panelOpen: pickBoolean(source.panelOpen, defaults.panelOpen),
    search: typeof source.search === "string" ? source.search.slice(0, 120) : defaults.search,
    showOrphans: pickBoolean(source.showOrphans, defaults.showOrphans),
    showWikiLinks: pickBoolean(source.showWikiLinks, defaults.showWikiLinks),
    showTopicLinks: pickBoolean(source.showTopicLinks, defaults.showTopicLinks),
    meetups: MEETUP_MODES.includes(source.meetups) ? source.meetups : defaults.meetups,
    colorBy: COLOR_BY_MODES.includes(source.colorBy) ? source.colorBy : defaults.colorBy,
    arrows: pickBoolean(source.arrows, defaults.arrows),
    textFade: clampNumber(source.textFade, SETTING_RANGES.textFade, defaults.textFade),
    nodeSize: clampNumber(source.nodeSize, SETTING_RANGES.nodeSize, defaults.nodeSize),
    linkThickness: clampNumber(source.linkThickness, SETTING_RANGES.linkThickness, defaults.linkThickness),
    animate: pickBoolean(source.animate, defaults.animate),
    center: clampNumber(source.center, SETTING_RANGES.center, defaults.center),
    repel: clampNumber(source.repel, SETTING_RANGES.repel, defaults.repel),
    linkForce: clampNumber(source.linkForce, SETTING_RANGES.linkForce, defaults.linkForce),
    linkDistance: clampNumber(source.linkDistance, SETTING_RANGES.linkDistance, defaults.linkDistance),
  };
}

/**
 * Loads saved settings; any storage failure yields the defaults.
 * @param {Storage | undefined} [storage]
 */
export function loadGraphSettings(storage) {
  try {
    const store = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
    const raw = store?.getItem(GRAPH_SETTINGS_STORAGE_KEY);
    return sanitizeGraphSettings(raw ? JSON.parse(raw) : null);
  } catch {
    return sanitizeGraphSettings(null);
  }
}

/**
 * Saves the persisted subset of the settings. Failures are swallowed.
 * @param {typeof DEFAULT_GRAPH_SETTINGS} settings
 * @param {Storage | undefined} [storage]
 */
export function saveGraphSettings(settings, storage) {
  try {
    const store = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
    const payload = Object.fromEntries(PERSISTED_KEYS.map((key) => [key, settings[key]]));
    store?.setItem(GRAPH_SETTINGS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    /* storage unavailable: settings simply do not persist */
  }
}

/** Resets everything except UI chrome (panel state, search text). */
export function resetGraphSettings(current) {
  return {
    ...DEFAULT_GRAPH_SETTINGS,
    panelOpen: current?.panelOpen ?? DEFAULT_GRAPH_SETTINGS.panelOpen,
    search: current?.search ?? "",
  };
}
