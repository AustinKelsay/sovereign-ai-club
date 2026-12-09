const TYPING_TAGS = new Set(["INPUT", "TEXTAREA", "SELECT"]);

/** True when key presses are text entry (or a native picker), so shortcuts must stand down. */
export function isTypingTarget(element) {
  if (!element) {
    return false;
  }
  return TYPING_TAGS.has(element.tagName) || Boolean(element.isContentEditable);
}

/** True while any modal dialog is open, so page shortcuts must not act underneath it. */
export function hasOpenModal(doc = typeof document !== "undefined" ? document : null) {
  return Boolean(doc?.querySelector('[role="dialog"][aria-modal="true"]'));
}

/**
 * Next index in a roving list. `step` of +1/-1 clamps at the ends;
 * returns -1 when the list is empty.
 */
export function stepIndex(current, step, length) {
  if (length <= 0) {
    return -1;
  }
  if (current < 0) {
    return step > 0 ? 0 : length - 1;
  }
  return Math.min(length - 1, Math.max(0, current + step));
}

export function isPlainKey(event) {
  return !event.metaKey && !event.ctrlKey && !event.altKey;
}
