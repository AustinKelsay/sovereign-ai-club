import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { buildWikiManifest } from "../../../scripts/wiki-manifest.mjs";
import { compactWikiManifest } from "../../../scripts/wiki-manifest-compact.mjs";
import { hydrateWikiManifest } from "./wikiManifestClient.js";

const topicsDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../public/topics",
);

describe("hydrateWikiManifest", () => {
  it("round-trips the real archive to exactly the full manifest shape", async () => {
    const full = await buildWikiManifest({ topicsDir });
    const wire = JSON.parse(JSON.stringify(compactWikiManifest(full)));

    expect(wire.formatVersion).toBe(1);
    expect(wire).not.toHaveProperty("pagesById");
    expect(wire).not.toHaveProperty("topicsById");
    expect(wire).not.toHaveProperty("graph");

    const started = performance.now();
    const hydrated = hydrateWikiManifest(wire);
    const elapsed = performance.now() - started;

    expect(hydrated).toEqual(JSON.parse(JSON.stringify(full)));
    expect(hydrated.pagesById[hydrated.pages[0].id]).toBe(hydrated.pages[0]);
    expect(elapsed).toBeLessThan(250);
  });

  it("rejects unknown format versions", () => {
    expect(() => hydrateWikiManifest({ formatVersion: 99 })).toThrow(/Unsupported/);
    expect(() => hydrateWikiManifest(null)).toThrow();
  });
});
