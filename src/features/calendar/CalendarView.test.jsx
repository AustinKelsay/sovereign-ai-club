import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import CalendarView, { getRegistrationLinks } from "./CalendarView.jsx";

const originalWindow = globalThis.window;

afterEach(() => {
  globalThis.window = originalWindow;
  vi.useRealTimers();
});

const event = {
  title: "Sovereign AI Club",
  summary: "Quick AI news rundown, demos, and open discussion.",
  startAt: "2026-09-09T17:30:00-05:00",
  endAt: "2026-09-09T19:30:00-05:00",
  timezone: "America/Chicago",
  locationName: "AI Freedom Lab",
  locationAddress: "Austin, TX",
};

const entry = {
  id: "meetup-2026-09-09",
  kind: "authored",
  slug: "2026-09-09",
  date: "September 9, 2026",
  detailsHref: "/meetups/2026-09-09",
  event,
};

function renderCalendar(entries = [entry]) {
  globalThis.window = {
    location: { href: "https://sovereignai.club/calendar" },
  };

  return renderToStaticMarkup(
    <CalendarView
      calendarEntries={entries}
      nextMeetup={{ event }}
      onClose={() => {}}
      onOpenRoute={() => {}}
    />,
  );
}

describe("CalendarView", () => {
  it("names Sovereign AI Club and marks scheduled meetups", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-09-01T12:00:00-05:00"));
    const html = renderCalendar();

    expect(html).toContain("Sovereign AI Club calendar");
    expect(html).not.toContain("Austin AI Club");
    expect(html).toContain('role="group"');
    expect(html).toContain('aria-label="2026-09-09, scheduled meetup"');
    expect(html).toContain('aria-pressed="true"');
    expect(html).not.toContain('role="gridcell"');
    expect(html).toContain("download ICS");
  });

  it("marks ended meetups as past and drops their calendar actions", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-09-10T12:00:00-05:00"));
    const html = renderCalendar();

    expect(html).toContain('aria-label="2026-09-09, past meetup"');
    expect(html).not.toContain("download ICS");
    expect(html).toContain("open meetup page");
  });

  it("surfaces RSVP listings on upcoming scheduled meetups, minus the Signal group", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-09-01T12:00:00-05:00"));
    const listings = [
      { label: "Register on Luma", href: "https://luma.com/example" },
      { label: "Official public Signal group", href: "https://signal.group/example" },
    ];
    const html = renderCalendar([{ ...entry, event: { ...event, listings } }]);

    expect(html).toContain("Register on Luma");
    expect(html).toContain('class="calendar-event-rsvp"');
    expect(html).not.toContain("https://signal.group/example");
    expect(html).toContain('class="calendar-legend"');
    expect(html).toContain('aria-live="polite"');
  });

  it("hides RSVP listings once a meetup has ended", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-09-10T12:00:00-05:00"));
    const listings = [{ label: "Register on Luma", href: "https://luma.com/example" }];
    const html = renderCalendar([{ ...entry, event: { ...event, listings } }]);

    expect(html).not.toContain("Register on Luma");
    expect(html).toContain("calendar-day-event--past");
  });

  it("filters registration links defensively", () => {
    expect(getRegistrationLinks(undefined)).toEqual([]);
    expect(getRegistrationLinks({})).toEqual([]);
  });
});
