import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ArchiveShell, { isActiveNavPath } from "./ArchiveShell.jsx";

describe("ArchiveShell", () => {
  it("exposes the Sovereign AI Club wordmark and omits the retired name", () => {
    const html = renderToStaticMarkup(<ArchiveShell onOpenRoute={() => {}} />);

    expect(html).toContain('aria-label="Sovereign AI Club"');
    expect(html).toContain("Sovereign AI Club");
    expect(html).not.toContain("Austin AI Club");
    expect(html).not.toContain(">$<");
  });

  it("names the club once visibly: the wordmark, with no repeated title or domain text", () => {
    const html = renderToStaticMarkup(<ArchiveShell onOpenRoute={() => {}} />);

    expect(html).toContain('<h1 class="sr-only">Sovereign AI Club</h1>');
    expect(html).not.toContain("austinai.club");
    expect(html).not.toContain("Meetup topics, demos, and notes");
    expect(html.match(/sovereign-wordmark-ascii/g)).toHaveLength(2);
  });

  it("does not offer a theme toggle", () => {
    const html = renderToStaticMarkup(<ArchiveShell onOpenRoute={() => {}} />);

    expect(html).not.toContain("theme-toggle");
    expect(html).not.toContain("Switch to light theme");
    expect(html).not.toContain("Switch to dark theme");
  });

  it("marks the matching nav link as the current page, including sub-routes", () => {
    const html = renderToStaticMarkup(
      <ArchiveShell onOpenRoute={() => {}} activePath="/wiki/entities/openai" />,
    );

    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
    expect(html).toMatch(/aria-current="page"[^>]*href="\/wiki"/);
  });

  it("renders every internal nav destination with the same link style", () => {
    const html = renderToStaticMarkup(<ArchiveShell onOpenRoute={() => {}} />);

    for (const href of ["/wiki", "/submit-link", "/submit-showcase", "/calendar"]) {
      expect(html).toMatch(new RegExp(`href="${href}"[^>]*class="topbar-link"|class="topbar-link"[^>]*href="${href}"`));
    }
    expect(html).not.toContain('aria-current="page"');
  });

  it("matches nav destinations by exact path or path prefix only", () => {
    expect(isActiveNavPath("/calendar", "/calendar")).toBe(true);
    expect(isActiveNavPath("/wiki/concepts/mcp", "/wiki")).toBe(true);
    expect(isActiveNavPath("/wikipedia", "/wiki")).toBe(false);
    expect(isActiveNavPath(undefined, "/wiki")).toBe(false);
  });
});
