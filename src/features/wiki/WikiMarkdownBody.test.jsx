import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { WikiMarkdownBody } from "./WikiMarkdownBody.jsx";

function render(markdown, extra = {}) {
  return renderToStaticMarkup(
    <WikiMarkdownBody
      markdown={markdown}
      pageTitle="Test"
      pagesById={{ qwen: { id: "qwen", title: "Qwen", type: "entity" } }}
      onOpenRoute={() => {}}
      {...extra}
    />,
  );
}

describe("WikiMarkdownBody", () => {
  it("renders *italic* and _italic_ without touching snake_case or bold", () => {
    const html = render("Reported by *The Information* and _others_ with snake_case_name and **bold**.");
    expect(html).toContain("<em>The Information</em>");
    expect(html).toContain("<em>others</em>");
    expect(html).toContain("snake_case_name");
    expect(html).toContain("<strong>bold</strong>");
    expect(html).not.toContain("*");
  });

  it("renders nested lists as nested elements", () => {
    const html = render("- Parent one\n  - Child a\n  - Child b\n- Parent two\n\n1. First\n2. Second");
    expect(html).toContain(
      "<ul><li>Parent one<ul><li>Child a</li><li>Child b</li></ul></li><li>Parent two</li></ul>",
    );
    expect(html).toContain("<ol><li>First</li><li>Second</li></ol>");
  });

  it("gives headings unique slug ids and an anchor link", () => {
    const html = render("## Mentioned In\n\n## Related & More\n\n## Related & More");
    expect(html).toContain('id="mentioned-in"');
    expect(html).toContain('id="related-and-more"');
    expect(html).toContain('id="related-and-more-2"');
    expect(html).toContain('href="#related-and-more-2"');
  });

  it("marks unresolved wikilinks with a tooltip and external links with a cue class", () => {
    const html = render("See [[Qwen]], [[Missing Page]], and [site](https://example.com).");
    expect(html).toContain('data-wiki-preview="qwen"');
    expect(html).toContain('title="Not yet in the wiki"');
    expect(html).toContain('class="wiki-external-link"');
  });

  it("swaps an overridden section's content while keeping its heading", () => {
    const html = render("## Mentioned In\n\n- [[Qwen]] old list\n\n## Related\n\n- [[Qwen]]", {
      sectionOverrides: { "mentioned in": <p>TIMELINE</p> },
    });
    expect(html).toContain("TIMELINE");
    expect(html).not.toContain("old list");
    expect(html).toContain('id="related"');
  });

  it("starts a sibling ordered list when the nested marker type changes", () => {
    const html = render("- Parent\n  - Bullet\n  1. Number\n  2. Number two");
    expect(html).toContain(
      "<ul><li>Parent<ul><li>Bullet</li></ul><ol><li>Number</li><li>Number two</li></ol></li></ul>",
    );
  });

  it("stops a list continuation before a table", () => {
    const html = render("- Item\n  | A | B |\n  | --- | --- |\n  | 1 | 2 |");
    expect(html).toContain("<table");
    expect(html).toContain("<li>Item</li>");
  });

  it("treats inherited property names as ordinary headings with section overrides", () => {
    const html = render("## Constructor\n\nBody text.\n\n## toString\n\nMore.", {
      sectionOverrides: { "mentioned in": <span>OVERRIDE</span> },
    });
    expect(html).toContain("Body text.");
    expect(html).toContain("More.");
    expect(html).not.toContain("OVERRIDE");
  });

  it("keeps heading ids unique even when a slug collides with a suffixed repeat", () => {
    const html = render("## Foo\n\n## Foo\n\n## Foo 2\n\n## Foo");
    const ids = [...html.matchAll(/<h2 id="([^"]+)"/g)].map((match) => match[1]);
    expect(ids).toHaveLength(4);
    expect(new Set(ids).size).toBe(4);
  });
});
