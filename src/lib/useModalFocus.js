import { useEffect, useRef } from "react";

const FOCUSABLE = 'a[href], button, input, select, textarea, iframe, [tabindex]';

// Open surfaces, oldest first. Only the topmost one handles Escape/Tab, so a
// dialog opened over another (e.g. the Full Map over the phone context sheet)
// closes first instead of the one underneath it.
const openModalStack = [];

// Page locks are shared by every open surface, so closing one that is not the
// topmost (a sheet removed by a resize while the Full Map is up) can never
// restore a stale snapshot. Inert is reference-counted per element and the
// body overflow is captured by the first surface and restored by the last.
const inertHolds = new Map(); // element -> { count, original }
let bodyOverflowBeforeLock = "";

function holdInert(element) {
  const hold = inertHolds.get(element);
  if (hold) {
    hold.count += 1;
  } else {
    inertHolds.set(element, { count: 1, original: element.inert });
    element.inert = true;
  }
}

function releaseInert(element) {
  const hold = inertHolds.get(element);
  if (!hold) return;
  hold.count -= 1;
  if (hold.count <= 0) {
    inertHolds.delete(element);
    element.inert = hold.original;
  }
}

/** Keeps keyboard focus and page interaction inside either fullscreen surface. */
export function useModalFocus(ref, active, onClose) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const modal = ref.current;
    if (!active || !modal) return undefined;

    const previousFocus = document.activeElement;
    const held = [];
    // The graph is nested in the Wiki; make siblings inert at each ancestor.
    for (let branch = modal; branch.parentElement; branch = branch.parentElement) {
      for (const sibling of branch.parentElement.children) {
        if (sibling !== branch && sibling instanceof HTMLElement) {
          holdInert(sibling);
          held.push(sibling);
        }
      }
      if (branch.parentElement === document.body) break;
    }

    if (openModalStack.length === 0) bodyOverflowBeforeLock = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modal.focus({ preventScroll: true });

    openModalStack.push(modal);

    const handleTab = (event) => {
      if (openModalStack.at(-1) !== modal || event.key !== "Tab") return;
      const controls = [...modal.querySelectorAll(FOCUSABLE)].filter(
        (element) => element.tabIndex >= 0 && !element.matches(":disabled") &&
          !element.closest("[inert]") && element.getClientRects().length > 0,
      );
      const first = controls[0];
      const last = controls.at(-1);
      const current = document.activeElement;
      if (!first) {
        event.preventDefault();
        modal.focus();
      } else if (event.shiftKey && (current === first || current === modal)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (current === last || !modal.contains(current))) {
        event.preventDefault();
        first.focus();
      }
    };

    // Escape runs in the bubble phase so inner controls (a filter input that
    // stops propagation) can claim it first. It stays on document, ahead of the
    // app's window-level Escape route exit, which honours defaultPrevented. Menus
    // that listen on document after this hook are recognised by their open
    // trigger (aria-haspopup + aria-expanded) and left to close first.
    const handleEscape = (event) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (openModalStack.at(-1) !== modal) return;
      if (modal.querySelector('[aria-haspopup][aria-expanded="true"]')) return;
      event.preventDefault();
      onCloseRef.current();
    };

    document.addEventListener("keydown", handleTab, true);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleTab, true);
      document.removeEventListener("keydown", handleEscape);
      const stackIndex = openModalStack.lastIndexOf(modal);
      if (stackIndex >= 0) openModalStack.splice(stackIndex, 1);
      // An always-mounted layer that closes while another surface still holds it
      // inert must come back inert (closed), not as the open state we captured.
      const ownHold = inertHolds.get(modal);
      if (ownHold && modal.isConnected) ownHold.original = true;
      for (const element of held) releaseInert(element);
      if (openModalStack.length === 0) document.body.style.overflow = bodyOverflowBeforeLock;
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [active, ref]);
}
