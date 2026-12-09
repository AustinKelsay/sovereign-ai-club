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
});
