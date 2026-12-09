import { describe, expect, it } from "vitest";
import {
  buildLinkedMentions,
  buildUnlinkedMentions,
  extractLinkSentences,
  findSentenceSpan,
  resolveWikiLinkTarget,
  stripWikiMarkdown,
} from "./wikiBacklinks.js";

const pagesById = {
  "open-models": { id: "open-models", title: "Open Models", type: "concept" },
  qwen: { id: "qwen", title: "Qwen", type: "entity" },
};

describe("stripWikiMarkdown", () => {
  it("removes wikilinks, links, emphasis, and code", () => {
    expect(
      stripWikiMarkdown(
        "See [[Open Models|open weights]] and [[Qwen]], **bold**, *italic*, `code`, [site](https://x.dev).",
      ),
    ).toBe("See open weights and Qwen, bold, italic, code, site.");
  });
});

describe("findSentenceSpan", () => {
  it("returns the sentence around an index", () => {
    const text = "First one. Second has [[Qwen]] in it. Third follows.";
    const [start, end] = findSentenceSpan(text, text.indexOf("[[Qwen"));
    expect(text.slice(start, end)).toBe("Second has [[Qwen]] in it.");
  });
});

describe("resolveWikiLinkTarget", () => {
  it("prefers known ids and falls back to the normalized title", () => {
    expect(resolveWikiLinkTarget("Open Models", pagesById)).toBe("open-models");
    expect(resolveWikiLinkTarget("Not There", pagesById)).toBe("not-there");
  });
});

describe("extractLinkSentences", () => {
  const body = `# Gemma

Gemma is a family of weights. Google ships it as part of the [[Open Models]] push, alongside [[Qwen]].

- Notes mention [[Open Models|open weights]] again. Unrelated sentence.

## Related

- [[Open Models]]
`;

  it("returns the plain sentence containing the link and skips Related lists", () => {
    const result = extractLinkSentences(body, "open-models", pagesById);
    expect(result.snippets).toEqual([
      "Google ships it as part of the Open Models push, alongside Qwen.",
      "Notes mention open weights again.",
    ]);
    expect(result.listedOnly).toBe(false);
  });

  it("flags pages that only list the link under Related", () => {
    const result = extractLinkSentences("## Related\n\n- [[Qwen]]\n", "qwen", pagesById);
    expect(result).toEqual({ snippets: [], listedOnly: true });
  });

  it("returns nothing when the page is not linked", () => {
    expect(extractLinkSentences(body, "missing", pagesById)).toEqual({
      snippets: [],
      listedOnly: false,
    });
  });
});

describe("buildLinkedMentions / buildUnlinkedMentions", () => {
  const manifest = {
    pagesById: {
      ...pagesById,
      gemma: {
        id: "gemma",
        title: "Gemma",
        type: "entity",
        bodyMarkdown: "Gemma leans on [[Open Models]] for reach. It is fast.",
      },
      llama: {
        id: "llama",
        title: "Llama",
        type: "entity",
        bodyMarkdown: "Llama is one of the best open models around. Unrelated.",
      },
      "meetup-1": { id: "meetup-1", title: "Sovereign AI Club - Dec 9", type: "meetup" },
    },
    topics: [
      {
        id: "t1",
        title: "Qwen ships weights",
        section: "Models & Research",
        meetupId: "meetup-1",
        wikiIds: ["open-models", "qwen"],
      },
    ],
  };
  const page = { ...manifest.pagesById["open-models"], backlinkIds: ["gemma", "meetup-1"] };

  it("groups linked mentions by source page and by Meetup Topic", () => {
    const { pages, meetups } = buildLinkedMentions(manifest, page);
    expect(pages).toHaveLength(1);
    expect(pages[0].page.id).toBe("gemma");
    expect(pages[0].snippets).toEqual(["Gemma leans on Open Models for reach."]);
    expect(meetups[0].topics).toEqual([
      { id: "t1", title: "Qwen ships weights", section: "Models & Research" },
    ]);
  });

  it("finds unlinked title mentions case-insensitively and skips linked pages", () => {
    const results = buildUnlinkedMentions(manifest, page);
    expect(results.map((entry) => entry.page.id)).toEqual(["llama"]);
    expect(results[0].snippet).toBe("Llama is one of the best open models around.");
  });

  it("ignores titles shorter than four characters", () => {
    expect(buildUnlinkedMentions(manifest, { id: "ai", title: "AI", backlinkIds: [] })).toEqual([]);
  });
});

describe("backlink ordering and snippets", () => {
  it("sorts linked Meetups newest first by date, not by title", () => {
    const m = {
      pagesById: {
        target: { id: "target", title: "Target", type: "concept" },
        a: { id: "a", title: "Sovereign AI Club - April 1, 2026", type: "meetup" },
        b: { id: "b", title: "Sovereign AI Club - December 9, 2026", type: "meetup" },
        c: { id: "c", title: "Sovereign AI Club - May 13, 2026", type: "meetup" },
      },
      topics: [],
    };
    const { meetups } = buildLinkedMentions(m, { id: "target", backlinkIds: ["a", "b", "c"] });
    expect(meetups.map((entry) => entry.page.id)).toEqual(["b", "c", "a"]);
  });

  it("does not split a snippet inside a complete wikilink", () => {
    const body = "Intro here. We met [[Dr. Smith|Dr. Smith]] and [[Open Models]] today. Next sentence.";
    const { snippets } = extractLinkSentences(body, "open-models", pagesById);
    expect(snippets).toEqual(["We met Dr. Smith and Open Models today."]);

    const spaced = "Before [[Dr. Smith Lab|the lab]] studies [[Open Models]]. After.";
    expect(extractLinkSentences(spaced, "open-models", pagesById).snippets).toEqual([
      "Before the lab studies Open Models.",
    ]);
  });

  it("keeps a sentence boundary out of wikilink text", () => {
    const text = "One. See [[Dr. Smith]] now. Two.";
    const [start, end] = findSentenceSpan(text, text.indexOf("[[Dr"));
    expect(text.slice(start, end)).toBe("See [[Dr. Smith]] now.");
  });
});
