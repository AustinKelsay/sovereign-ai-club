import { describe, expect, it } from "vitest";
import {
  DEFAULT_GRAPH_SETTINGS,
  GRAPH_SETTINGS_STORAGE_KEY,
  loadGraphSettings,
  resetGraphSettings,
  sanitizeGraphSettings,
  saveGraphSettings,
} from "./wikiGraphSettings.js";

function memoryStorage(initial = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = String(value);
    },
  };
}

describe("wikiGraphSettings", () => {
  it("defaults keep meetups visible as faint links", () => {
    expect(DEFAULT_GRAPH_SETTINGS.meetups).toBe("links");
    expect(DEFAULT_GRAPH_SETTINGS.showOrphans).toBe(true);
  });

  it("clamps numbers and drops invalid values", () => {
    const result = sanitizeGraphSettings({ meetups: "bogus", nodeSize: 99, repel: -4, arrows: "yes", linkDistance: "60" });
    expect(result.meetups).toBe("links");
    expect(result.nodeSize).toBe(2.5);
    expect(result.repel).toBe(0);
    expect(result.arrows).toBe(false);
    expect(result.linkDistance).toBe(60);
  });

  it("round-trips through storage without persisting the search text", () => {
    const storage = memoryStorage();
    saveGraphSettings({ ...DEFAULT_GRAPH_SETTINGS, meetups: "off", search: "secret" }, storage);
    expect(storage.data[GRAPH_SETTINGS_STORAGE_KEY]).not.toContain("secret");
    expect(loadGraphSettings(storage).meetups).toBe("off");
    expect(loadGraphSettings(storage).search).toBe("");
  });

  it("survives broken storage and corrupt JSON", () => {
    const throwing = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    expect(loadGraphSettings(throwing)).toEqual(sanitizeGraphSettings(null));
    expect(() => saveGraphSettings(DEFAULT_GRAPH_SETTINGS, throwing)).not.toThrow();
    expect(loadGraphSettings(memoryStorage({ [GRAPH_SETTINGS_STORAGE_KEY]: "{nope" }))).toEqual(sanitizeGraphSettings(null));
  });

  it("reset restores defaults but keeps panel state and search", () => {
    const reset = resetGraphSettings({ ...DEFAULT_GRAPH_SETTINGS, panelOpen: true, search: "gpu", meetups: "off", repel: 1 });
    expect(reset.meetups).toBe("links");
    expect(reset.repel).toBe(DEFAULT_GRAPH_SETTINGS.repel);
    expect(reset.panelOpen).toBe(true);
    expect(reset.search).toBe("gpu");
  });
});
