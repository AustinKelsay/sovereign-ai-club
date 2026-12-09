import { describe, expect, it } from "vitest";
import { getHistoryReach, getRecentIds, getTrail, pushVisit, readHistory, writeHistory } from "./wikiHistory.js";

function memoryStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: (key) => data[key] ?? null,
    setItem: (key, value) => {
      data[key] = value;
    },
  };
}

describe("pushVisit", () => {
  it("appends, dedupes, and caps the trail", () => {
    expect(pushVisit(["a", "b"], "c")).toEqual(["a", "b", "c"]);
    expect(pushVisit(["a", "b", "c"], "a")).toEqual(["b", "c", "a"]);
    expect(pushVisit(["a"], "a")).toEqual(["a"]);
    expect(pushVisit(["a", "b", "c"], "d", 3)).toEqual(["b", "c", "d"]);
    expect(pushVisit(["a"], "")).toEqual(["a"]);
  });
});

describe("storage", () => {
  it("round-trips and survives bad data or missing storage", () => {
    const storage = memoryStorage();
    writeHistory(storage, ["a", "b"]);
    expect(readHistory(storage)).toEqual(["a", "b"]);
    expect(readHistory(memoryStorage({ "wiki-history": "{nope" }))).toEqual([]);
    expect(readHistory(memoryStorage({ "wiki-history": '{"a":1}' }))).toEqual([]);
    expect(readHistory(null)).toEqual([]);
    expect(() =>
      writeHistory(
        {
          setItem() {
            throw new Error("full");
          },
        },
        ["a"],
      ),
    ).not.toThrow();
  });
});

describe("trail helpers", () => {
  it("lists recent ids newest first, excluding the current page", () => {
    expect(getRecentIds(["a", "b", "c"], "c")).toEqual(["b", "a"]);
  });

  it("limits the trail and flags truncation", () => {
    const stack = ["a", "b", "c", "d", "e", "f"];
    expect(getTrail(stack, "f", 3)).toEqual({ past: ["c", "d", "e"], truncated: true, currentId: "f" });
    expect(getTrail(["a"], "a").past).toEqual([]);
  });

  it("reads reach from the Navigation API or falls back to history length", () => {
    expect(getHistoryReach({ navigation: { canGoBack: true, canGoForward: false } })).toEqual({
      canGoBack: true,
      canGoForward: false,
    });
    expect(getHistoryReach({ history: { length: 1 } })).toEqual({ canGoBack: false, canGoForward: false });
    expect(getHistoryReach({ history: { length: 3 } })).toEqual({ canGoBack: true, canGoForward: true });
    expect(getHistoryReach(null)).toEqual({ canGoBack: false, canGoForward: false });
  });
});
