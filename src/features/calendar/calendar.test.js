import { afterEach, describe, expect, it, vi } from "vitest";
import { meetups } from "../../data.js";
import { buildCalendarEntries, getNextSubmissionTarget } from "./calendar.js";

const baseEvent = {
  title: "Sovereign AI Club",
  summary: "Quick AI news rundown, demos, and open discussion.",
  timezone: "America/Chicago",
  locationName: "Bitcoin Park Austin",
  locationAddress: "Austin, TX",
  reminderSendHour: 10,
};

function meetup(slug, startAt, endAt) {
  return {
    id: `meetup-${slug}`,
    slug,
    date: slug,
    event: {
      ...baseEvent,
      startAt,
      endAt,
    },
  };
}

describe("buildCalendarEntries", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("uses the most recent authored meetup time for generated future slots", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-07-09T12:00:00-05:00"));

    const entries = buildCalendarEntries([
      meetup("2026-03-18", "2026-03-18T17:00:00-05:00", "2026-03-18T19:00:00-05:00"),
      meetup("2026-07-08", "2026-07-08T18:00:00-05:00", "2026-07-08T20:00:00-05:00"),
    ], 1);

    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({
      kind: "generated",
      slug: "2026-07-22",
      event: {
        startAt: "2026-07-22T23:00:00.000Z",
        endAt: "2026-07-23T01:00:00.000Z",
      },
    });
  });

  it("replaces the November 4 slot with November 11 for calendars and submissions", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-11-02T12:00:00-06:00"));

    const entries = buildCalendarEntries(meetups);
    expect(entries.map((entry) => entry.slug)).not.toContain("2026-11-04");
    expect(entries[0]).toMatchObject({
      kind: "authored",
      slug: "2026-11-11",
      event: {
        startAt: "2026-11-11T17:30:00-06:00",
        endAt: "2026-11-11T19:30:00-06:00",
      },
    });
    expect(getNextSubmissionTarget(meetups).slug).toBe("2026-11-11");
  });

  it("keeps upcoming authored dates and continues their cadence across daylight saving", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-09-07T12:00:00-05:00"));
    const entries = buildCalendarEntries(meetups, 9);
    expect(entries.map((entry) => entry.slug)).toEqual([
      "2026-09-09", "2026-09-30", "2026-10-21", "2026-11-11", "2026-11-25", "2026-12-09", "2026-12-23", "2027-01-06", "2027-01-20",
    ]);
    expect(entries[0].kind).toBe("authored");
    expect(entries[7].kind).toBe("authored");
    expect(entries[8].event.startAt).toBe("2027-01-20T23:30:00.000Z");
  });

});

describe("getNextSubmissionTarget", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  const cadence = [
    meetup("2026-03-18", "2026-03-18T17:00:00-05:00", "2026-03-18T19:00:00-05:00"),
    meetup("2026-08-05", "2026-08-05T18:00:00-05:00", "2026-08-05T20:00:00-05:00"),
  ];

  it("targets the next authored meetup when one has not ended yet", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-25T13:08:00-05:00"));

    const target = getNextSubmissionTarget([
      ...cadence,
      meetup("2026-08-26", "2026-08-26T18:00:00-05:00", "2026-08-26T20:00:00-05:00"),
    ]);

    expect(target).toMatchObject({
      id: "meetup-2026-08-26",
      kind: "authored",
      slug: "2026-08-26",
    });
  });

  it("targets the default biweekly Meetup Slot after the last authored meetup", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-10T12:00:00-05:00"));

    const target = getNextSubmissionTarget(cadence);

    expect(target).toMatchObject({
      kind: "generated",
      slug: "2026-08-19",
      event: {
        startAt: "2026-08-19T23:00:00.000Z",
        endAt: "2026-08-20T01:00:00.000Z",
      },
    });
  });

  it("targets the next Wednesday when the biweekly slot passed unauthored", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-25T13:08:00-05:00"));

    const target = getNextSubmissionTarget(cadence);

    expect(target).toMatchObject({
      kind: "generated",
      slug: "2026-08-26",
      event: {
        startAt: "2026-08-26T23:00:00.000Z",
        endAt: "2026-08-27T01:00:00.000Z",
      },
    });
  });

  it("targets the following Wednesday after that slipped meeting has already ended", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-26T21:00:00-05:00"));

    const target = getNextSubmissionTarget(cadence);

    expect(target).toMatchObject({
      kind: "generated",
      slug: "2026-09-02",
    });
  });
});

describe("authored Sovereign AI Club event metadata", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("puts 2026-09-09 at AI Freedom Lab at 5:30 PM and keeps past venues", () => {
    const september = meetups.find((meetup) => meetup.slug === "2026-09-09");
    const march = meetups.find((meetup) => meetup.slug === "2026-03-18");

    expect(september.event).toMatchObject({
      title: "Sovereign AI Club",
      locationName: "AI Freedom Lab",
      locationAddress: "Austin, TX",
      startAt: "2026-09-09T17:30:00-05:00",
      endAt: "2026-09-09T19:30:00-05:00",
    });
    expect(march.event).toMatchObject({
      locationName: "Bitcoin Park Austin",
      startAt: "2026-03-18T17:00:00-05:00",
    });
  });

  it("uses the next public meetup and keeps its registration links off tentative slots", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-10-13T12:00:00-05:00"));
    const entries = buildCalendarEntries(meetups, 7);
    expect(entries[0]).toMatchObject({ kind: "authored", slug: "2026-10-21" });
    expect(entries[0].event.listings).toHaveLength(4);
    expect(getNextSubmissionTarget(meetups).slug).toBe("2026-10-21");
    expect(entries[1]).toMatchObject({ kind: "authored", slug: "2026-11-11" });
    expect(entries[2]).toMatchObject({ kind: "authored", slug: "2026-11-25" });
    expect(entries[3]).toMatchObject({ kind: "authored", slug: "2026-12-09" });
    expect(entries[4]).toMatchObject({ kind: "authored", slug: "2026-12-23" });
    expect(entries[5]).toMatchObject({ kind: "authored", slug: "2027-01-06" });
    expect(entries[6]).toMatchObject({
      kind: "generated", slug: "2027-01-20",
      event: { locationName: "Bitcoin Park Austin", startAt: "2027-01-20T23:30:00.000Z" },
    });
    expect(entries[6].event.listings).toBeUndefined();
    expect(entries[6].event.summary).toContain("not confirmed");
  });
});
