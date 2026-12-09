import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { buildPreviewData, computePopoverPosition } from "./wikiHoverPreview.js";

const SHOW_DELAY_MS = 300;
const HIDE_DELAY_MS = 140;
const POPOVER_ID = "wiki-hover-preview";
const LINK_SELECTOR = "a[data-wiki-preview]";
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

/** Only one layer may own the document listeners at a time. */
let activeLayer = null;

function pluralize(count, singular) {
  return `${count} ${singular}${count === 1 ? "" : "s"}`;
}

/**
 * One shared hover / focus preview card for every `a[data-wiki-preview="<page id>"]` in the
 * document: body wikilinks, rail chips, and related-page links. It opens after a short
 * delay, stays inside the viewport, closes on Escape / pointer leave / scroll, and pointer
 * hover never runs on touch devices (taps keep navigating).
 * @param {{ manifest: object }} props
 */
export function WikiHoverPreview({ manifest }) {
  const [preview, setPreview] = useState(null);
  const [position, setPosition] = useState(null);
  const popoverRef = useRef(null);
  const anchorRef = useRef(null);
  const manifestRef = useRef(manifest);
  manifestRef.current = manifest;

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const token = Symbol("wiki-hover-preview");
    if (activeLayer) {
      return undefined;
    }
    activeLayer = token;

    let showTimer = null;
    let hideTimer = null;
    let pendingAnchor = null;

    const clearTimers = () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
      showTimer = null;
      hideTimer = null;
    };

    const hide = () => {
      clearTimers();
      pendingAnchor = null;
      anchorRef.current?.removeAttribute("aria-describedby");
      anchorRef.current = null;
      setPreview(null);
      setPosition(null);
    };

    const show = (anchor) => {
      const data = buildPreviewData(manifestRef.current, anchor.dataset.wikiPreview);
      if (!data) return;
      anchorRef.current?.removeAttribute("aria-describedby");
      anchorRef.current = anchor;
      anchor.setAttribute("aria-describedby", POPOVER_ID);
      setPosition(null);
      setPreview({ data, rect: anchor.getBoundingClientRect() });
    };

    const schedule = (anchor) => {
      window.clearTimeout(hideTimer);
      if (anchor === anchorRef.current || anchor === pendingAnchor) return;
      window.clearTimeout(showTimer);
      pendingAnchor = anchor;
      showTimer = window.setTimeout(() => {
        pendingAnchor = null;
        show(anchor);
      }, SHOW_DELAY_MS);
    };

    const scheduleHide = () => {
      window.clearTimeout(showTimer);
      pendingAnchor = null;
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(hide, HIDE_DELAY_MS);
    };

    const findAnchor = (target) => (target instanceof Element ? target.closest(LINK_SELECTOR) : null);

    // Pointer handlers stay off on touch-first devices; keyboard focus previews still work.
    const hasFinePointer = () => Boolean(window.matchMedia?.(FINE_POINTER_QUERY).matches);

    const onPointerOver = (event) => {
      if (!hasFinePointer()) return;
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      const anchor = findAnchor(event.target);
      if (anchor) {
        schedule(anchor);
      } else if (event.target instanceof Element && event.target.closest(`#${POPOVER_ID}`)) {
        window.clearTimeout(hideTimer);
      }
    };

    const onPointerOut = (event) => {
      if (!hasFinePointer()) return;
      const leaving = findAnchor(event.target) ?? (event.target instanceof Element ? event.target.closest(`#${POPOVER_ID}`) : null);
      if (!leaving) return;
      const next = event.relatedTarget;
      if (next instanceof Element && (leaving.contains(next) || next.closest(`#${POPOVER_ID}`) || findAnchor(next) === leaving)) {
        return;
      }
      scheduleHide();
    };

    const onFocusIn = (event) => {
      const anchor = findAnchor(event.target);
      if (anchor && anchor.matches(":focus-visible")) {
        schedule(anchor);
      }
    };

    const onFocusOut = (event) => {
      if (findAnchor(event.target)) hide();
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape" && (anchorRef.current || pendingAnchor)) {
        event.preventDefault();
        hide();
      }
    };

    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerout", onPointerOut);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    // Capture phase: runs before bubble-phase Escape handlers (e.g. the explorer's
    // clear-filters), which skip events that are already defaultPrevented.
    document.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);

    return () => {
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
      anchorRef.current?.removeAttribute("aria-describedby");
      anchorRef.current = null;
      clearTimers();
      activeLayer = null;
    };
  }, []);

  useLayoutEffect(() => {
    if (!preview || !popoverRef.current) return;
    const box = popoverRef.current.getBoundingClientRect();
    setPosition(
      computePopoverPosition(
        preview.rect,
        { width: box.width, height: box.height },
        { width: window.innerWidth, height: window.innerHeight },
      ),
    );
  }, [preview]);

  if (!preview) {
    return null;
  }

  const { data } = preview;

  return createPortal(
    <div
      ref={popoverRef}
      id={POPOVER_ID}
      role="tooltip"
      className="wiki-hover-card"
      data-placement={position?.placement}
      style={{
        left: position?.left ?? 0,
        top: position?.top ?? 0,
        visibility: position ? "visible" : "hidden",
      }}
    >
      <div className="wiki-hover-card-head">
        <span className={`wiki-type-badge wiki-type-badge--${data.type}`}>
          {data.type.replace(/-/g, " ")}
        </span>
        <strong>{data.title}</strong>
      </div>
      {data.excerpt ? <p className="wiki-hover-card-excerpt">{data.excerpt}</p> : null}
      <p className="wiki-hover-card-counts">
        <span>{pluralize(data.linksIn, "link")} in</span>
        <span>{pluralize(data.linksOut, "link")} out</span>
        {data.meetups > 0 ? <span>{pluralize(data.meetups, "meetup")}</span> : null}
      </p>
    </div>,
    document.body,
  );
}
