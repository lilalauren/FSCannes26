import { describe, it } from "node:test";
import assert from "node:assert/strict";

import type { ScheduleRow } from "./airtable.server";
import { tripFromRecords } from "./airtable.server";
import { filterRows, groupByDay, isNoCoverage, nowAndNext } from "./schedule";
import { dayToDate, isEventPast, parseTimeRange } from "./time";

const row = (over: Partial<ScheduleRow>): ScheduleRow => ({
  id: "r",
  func: "Function",
  sort: 0,
  day: "Tue Dec 1",
  time: "",
  callTime: "",
  coverageWindow: "",
  location: "",
  type: "",
  priority: "Must Cover",
  rushSocial: false,
  rushKeyShots: "",
  rushDelivery: "",
  keyShotsBy: "",
  photographers: [],
  photographerConfirmed: false,
  sessionTitle: "",
  speakers: "",
  sponsor: "",
  separateGallery: "",
  runOfShow: "",
  shotList: "",
  quantity: "",
  notes: "",
  lastModified: "",
  ...over,
});

describe("Cannes time", () => {
  it("reads the Day values as dates", () => {
    assert.equal(dayToDate("Mon Nov 30"), "2026-11-30");
    assert.equal(dayToDate("Thu Dec 3"), "2026-12-03");
  });

  it("reads the Time values", () => {
    assert.deepEqual(parseTimeRange("12:00 PM - 3:00 PM"), { start: 12 * 60, end: 15 * 60 });
    assert.deepEqual(parseTimeRange("12:30 PM at the latest").start, 12 * 60 + 30);
    assert.deepEqual(parseTimeRange("Time TBC"), { start: null, end: null });
    assert.deepEqual(parseTimeRange("After the Lunch Reception"), { start: null, end: null });
  });

  it("uses Cannes time for past events", () => {
    const r = row({ day: "Tue Dec 1", time: "1:10 PM - 2:30 PM" });
    // 2:45 PM in Cannes (CET, UTC+1) on Dec 1 = 13:45 UTC
    assert.equal(isEventPast(r, new Date("2026-12-01T13:45:00Z")), true);
    assert.equal(isEventPast(r, new Date("2026-12-01T13:00:00Z")), false);
  });
});

describe("Schedule", () => {
  it("filters by day and groups days in order", () => {
    const rows = [
      row({ id: "w", day: "Wed Dec 2" }),
      row({ id: "m", day: "Mon Nov 30" }),
      row({ id: "t", day: "Tue Dec 1" }),
    ];
    assert.deepEqual(
      filterRows(rows, "", "Wed Dec 2").map((r) => r.id),
      ["w"],
    );
    assert.deepEqual(
      groupByDay(rows).map(([d]) => d),
      ["Mon Nov 30", "Tue Dec 1", "Wed Dec 2"],
    );
  });

  it("counts down to the Call Time and skips No Coverage", () => {
    const rows = [
      row({ id: "toast", day: "Tue Dec 1", priority: "No Coverage", time: "9:30 AM" }),
      row({ id: "setup", day: "Tue Dec 1", time: "7:00 AM - 8:15 AM", callTime: "7:00 AM" }),
    ];
    assert.equal(isNoCoverage(rows[0]!), true);
    // 6:15 AM in Cannes on Dec 1 = 05:15 UTC
    const { upNext, minutes } = nowAndNext(rows, new Date("2026-12-01T05:15:00Z"));
    assert.equal(upNext?.id, "setup");
    assert.equal(minutes, 45);
  });
});

describe("Airtable mapping", () => {
  it("sorts by Sort, keeps line breaks and maps Briefing and Lookbook", () => {
    const trip = tripFromRecords({
      SCHEDULE: [
        { id: "b", createdTime: "", fields: { Function: "Second", Sort: 20, Day: "Tue Dec 1" } },
        {
          id: "a",
          createdTime: "",
          fields: { Function: "First", Sort: 10, Day: "Tue Dec 1", Notes: "• one\n• two" },
        },
      ],
      BRIEFING: [
        { id: "x", createdTime: "", fields: { Topic: "Chefs", Sort: 1, Details: "• Yoric" } },
      ],
      LOOKBOOK: [{ id: "l", createdTime: "", fields: { Event: "A Legacy of Light", Sort: 1 } }],
    });
    assert.deepEqual(
      trip.schedule.map((r) => r.id),
      ["a", "b"],
    );
    assert.equal(trip.schedule[0]!.notes, "• one\n• two");
    assert.equal(trip.briefing[0]!.topic, "Chefs");
    assert.equal(trip.lookbook[0]!.event, "A Legacy of Light");
    assert.equal(trip.loaded.TEAM, false);
  });
});
