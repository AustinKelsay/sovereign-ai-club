import { describe, expect, it } from "vitest";
import { hasOpenModal, isPlainKey, isTypingTarget, stepIndex } from "./wikiKeyboard.js";

describe("isTypingTarget", () => {
  it("covers inputs, textareas, selects, and contenteditable", () => {
    expect(isTypingTarget({ tagName: "INPUT" })).toBe(true);
    expect(isTypingTarget({ tagName: "TEXTAREA" })).toBe(true);
    expect(isTypingTarget({ tagName: "SELECT" })).toBe(true);
    expect(isTypingTarget({ tagName: "DIV", isContentEditable: true })).toBe(true);
    expect(isTypingTarget({ tagName: "A" })).toBe(false);
    expect(isTypingTarget(null)).toBe(false);
  });
});

describe("hasOpenModal", () => {
  it("looks for an aria-modal dialog", () => {
    expect(hasOpenModal({ querySelector: (selector) => (selector.includes("aria-modal") ? {} : null) })).toBe(true);
    expect(hasOpenModal({ querySelector: () => null })).toBe(false);
    expect(hasOpenModal(null)).toBe(false);
  });
});

describe("stepIndex", () => {
  it("clamps at both ends and handles the empty list", () => {
    expect(stepIndex(0, -1, 3)).toBe(0);
    expect(stepIndex(2, 1, 3)).toBe(2);
    expect(stepIndex(1, 1, 3)).toBe(2);
    expect(stepIndex(-1, 1, 3)).toBe(0);
    expect(stepIndex(-1, -1, 3)).toBe(2);
    expect(stepIndex(0, 1, 0)).toBe(-1);
  });
});

describe("isPlainKey", () => {
  it("rejects modified keys", () => {
    expect(isPlainKey({})).toBe(true);
    expect(isPlainKey({ metaKey: true })).toBe(false);
    expect(isPlainKey({ ctrlKey: true })).toBe(false);
  });
});
