import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Wiki workspace layout modes, keyed by the workspace's own inline size (not
 * the viewport). The same thresholds are mirrored by the `@container` rules in
 * src/styles/wiki-layout.css; keep both in sync.
 *   wide   >= 1500  three inline panes
 *   mid    1000-1500  reader + sticky rail, catalog is a slide-over drawer
 *   tablet 700-1000  reader only, rail content behind an Article | Graph tab
 *   phone  < 700  compact header, catalog sheet, rail bottom sheet
 */
export const WIKI_LAYOUT_BREAKPOINTS = { wide: 1500, mid: 1000, tablet: 700 };

/** @param {number} width workspace content width in px */
export function getWikiLayoutMode(width) {
  if (width >= WIKI_LAYOUT_BREAKPOINTS.wide) return "wide";
  if (width >= WIKI_LAYOUT_BREAKPOINTS.mid) return "mid";
  if (width >= WIKI_LAYOUT_BREAKPOINTS.tablet) return "tablet";
  return "phone";
}

/** Space the site header takes above a sticky pane: its top offset, height and gap (px). */
export function getStickyTop({ headerSticky, headerHeight, gap = 12 }) {
  return headerSticky ? gap + headerHeight + gap : gap;
}

function guessInitialMode() {
  if (typeof window === "undefined" || !Number.isFinite(window.innerWidth)) return "wide";
  const gutter = window.innerWidth <= 720 ? 16 : 48;
  return getWikiLayoutMode(window.innerWidth - gutter);
}

/**
 * Returns `[mode, workspaceRef]`. Attach `workspaceRef` (a callback ref) to the
 * workspace element; it also keeps `--wiki-sticky-top` on the Wiki `<main>` in
 * step with the real site-header height so sticky panes never hard-code it.
 */
export function useWikiLayout() {
  const [mode, setMode] = useState(guessInitialMode);
  const cleanupRef = useRef(null);

  const workspaceRef = useCallback((node) => {
    cleanupRef.current?.();
    cleanupRef.current = null;
    if (!node) return;

    const shell = node.closest(".shell");
    const header = shell?.querySelector(".topbar");
    const host = node.parentElement;
    // The container queries resolve against the frame's content box, so measure that,
    // not the (possibly bordered) workspace child.
    const frame = node.closest(".wiki-workspace-frame") ?? node;
    const measure = () => {
      const frameStyle = getComputedStyle(frame);
      const padding = (parseFloat(frameStyle.paddingLeft) || 0) + (parseFloat(frameStyle.paddingRight) || 0);
      setMode(getWikiLayoutMode(frame.clientWidth - padding));
      if (header && host) {
        const headerSticky = getComputedStyle(header).position === "sticky";
        const top = getStickyTop({ headerSticky, headerHeight: header.offsetHeight });
        host.style.setProperty("--wiki-sticky-top", `${top}px`);
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    if (header) observer.observe(header);
    cleanupRef.current = () => observer.disconnect();
  }, []);

  useEffect(() => () => cleanupRef.current?.(), []);

  return [mode, workspaceRef];
}
