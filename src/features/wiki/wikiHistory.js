export const WIKI_HISTORY_KEY = "wiki-history";
export const WIKI_HISTORY_LIMIT = 10;

/** Moves id to the end of the trail (most recent), dropping older repeats and the oldest overflow. */
export function pushVisit(stack, id, limit = WIKI_HISTORY_LIMIT) {
  if (!id) {
    return stack;
  }
  if (stack.at(-1) === id) {
    return stack;
  }
  return [...stack.filter((entry) => entry !== id), id].slice(-limit);
}

export function readHistory(storage) {
  try {
    const parsed = JSON.parse(storage?.getItem(WIKI_HISTORY_KEY) ?? "[]");
    return Array.isArray(parsed)
      ? parsed.filter((entry) => typeof entry === "string").slice(-WIKI_HISTORY_LIMIT)
      : [];
  } catch {
    return [];
  }
}

export function writeHistory(storage, stack) {
  try {
    storage?.setItem(WIKI_HISTORY_KEY, JSON.stringify(stack));
  } catch {
    // Private mode or blocked storage: the trail just lives in memory.
  }
}

export function getSessionStorage() {
  try {
    return typeof window !== "undefined" ? (window.sessionStorage ?? null) : null;
  } catch {
    return null;
  }
}

/** Recently visited ids, newest first, without the page being read now. */
export function getRecentIds(stack, currentId, limit = 8) {
  return stack.filter((id) => id !== currentId).reverse().slice(0, limit);
}

/**
 * Breadcrumb ids: up to `pastLimit` earlier pages then the current one.
 * `truncated` is true when older visits were dropped from the front.
 */
export function getTrail(stack, currentId, pastLimit = 4) {
  const past = stack.filter((id) => id !== currentId);
  return { past: past.slice(-pastLimit), truncated: past.length > pastLimit, currentId };
}

/** Browser history reach. Uses the Navigation API where it exists. */
export function getHistoryReach(win = typeof window !== "undefined" ? window : null) {
  if (!win) {
    return { canGoBack: false, canGoForward: false };
  }
  const nav = win.navigation;
  if (nav && typeof nav.canGoBack === "boolean") {
    return { canGoBack: nav.canGoBack, canGoForward: nav.canGoForward };
  }
  // Without the Navigation API forward reach is unknowable; a one-entry session
  // certainly has none, so only offer Forward when there is history to move through.
  const length = win.history?.length ?? 0;
  return { canGoBack: length > 1, canGoForward: length > 1 };
}
