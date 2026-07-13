import test from "node:test";
import assert from "node:assert/strict";

import {
  getDayInfo,
  isWorkday,
  ScheduleNotFoundError,
} from "./index.js";

test("Monday through Friday are workdays", () => {
  const weekdays = [
    new Date(2026, 0, 5),
    new Date(2026, 0, 6),
    new Date(2026, 0, 7),
    new Date(2026, 0, 8),
    new Date(2026, 0, 9),
  ];

  for (const date of weekdays) {
    assert.equal(isWorkday(date), true);
  }
});

test("Saturday and Sunday are rest days", () => {
  assert.equal(isWorkday(new Date(2026, 0, 10)), false);
  assert.equal(isWorkday(new Date(2026, 0, 11)), false);
});

test("date strings are accepted", () => {
  assert.equal(isWorkday("2026-01-05"), true);
  assert.equal(isWorkday("2026-01-10"), false);
  assert.equal(isWorkday("2026-01-05T12:00:00"), true);
});

test("2026 official holidays and adjusted workdays override weekdays", () => {
  assert.equal(isWorkday("2026-01-01"), false);
  assert.equal(isWorkday("2026-01-04"), true);
  assert.equal(isWorkday("2026-02-14"), true);
  assert.equal(isWorkday("2026-02-16"), false);
});

test("2025 official holidays and adjusted workdays are supported", () => {
  assert.equal(isWorkday("2025-01-03"), true);
  assert.equal(isWorkday("2025-01-28"), false);
  assert.equal(isWorkday("2025-10-01"), false);
  assert.equal(isWorkday("2025-10-11"), true);
});

test("Guangxi Sanyuesan is disabled by default and can be enabled", () => {
  assert.equal(isWorkday("2025-03-31"), true);
  assert.equal(
    isWorkday("2025-03-31", { enableGuangxiSanyuesan: true }),
    false,
  );
  assert.equal(
    isWorkday("2025-04-01", { enableGuangxiSanyuesan: true }),
    false,
  );
  assert.equal(
    isWorkday("2025-04-02", { enableGuangxiSanyuesan: true }),
    true,
  );
  assert.equal(
    isWorkday("2026-04-17", { enableGuangxiSanyuesan: true }),
    false,
  );
  assert.equal(
    isWorkday("2026-04-20", { enableGuangxiSanyuesan: true }),
    false,
  );
});

test("Guangxi Sanyuesan can override national and weekend schedules", () => {
  assert.equal(isWorkday("2017-04-01"), true);
  assert.equal(
    isWorkday("2017-04-01", { enableGuangxiSanyuesan: true }),
    false,
  );
  assert.equal(isWorkday("2017-04-08"), false);
  assert.equal(
    isWorkday("2017-04-08", { enableGuangxiSanyuesan: true }),
    true,
  );
  assert.equal(isWorkday("2022-04-02"), true);
  assert.equal(
    isWorkday("2022-04-02", { enableGuangxiSanyuesan: true }),
    false,
  );
  assert.equal(isWorkday("2023-04-23"), true);
  assert.equal(
    isWorkday("2023-04-23", { enableGuangxiSanyuesan: true }),
    false,
  );
});

test("getDayInfo explains Guangxi Sanyuesan without an extra source", () => {
  assert.deepEqual(
    getDayInfo("2025-03-31", { enableGuangxiSanyuesan: true }),
    {
      date: "2025-03-31",
      isWorkday: false,
      type: "holiday",
      holidayName: "广西三月三",
      scheduleYear: 2025,
      scheduleStatus: "official",
      sourceUrl: null,
    },
  );
});

test("getDayInfo explains an adjusted workday", () => {
  assert.deepEqual(getDayInfo("2026-01-04"), {
    date: "2026-01-04",
    isWorkday: true,
    type: "adjusted-workday",
    holidayName: "元旦",
    scheduleYear: 2026,
    scheduleStatus: "official",
    sourceUrl:
      "https://www.gov.cn/zhengce/zhengceku/202511/content_7047091.htm",
  });
});

test("getDayInfo explains an official holiday", () => {
  assert.deepEqual(getDayInfo("2026-01-01"), {
    date: "2026-01-01",
    isWorkday: false,
    type: "holiday",
    holidayName: "元旦",
    scheduleYear: 2026,
    scheduleStatus: "official",
    sourceUrl:
      "https://www.gov.cn/zhengce/zhengceku/202511/content_7047091.htm",
  });
});

test("getDayInfo reports official coverage for an ordinary date", () => {
  assert.deepEqual(getDayInfo("2026-01-05"), {
    date: "2026-01-05",
    isWorkday: true,
    type: "regular-workday",
    holidayName: null,
    scheduleYear: 2026,
    scheduleStatus: "official",
    sourceUrl:
      "https://www.gov.cn/zhengce/zhengceku/202511/content_7047091.htm",
  });
});

test("getDayInfo explains an ordinary weekend", () => {
  assert.deepEqual(getDayInfo("2026-01-10"), {
    date: "2026-01-10",
    isWorkday: false,
    type: "weekend",
    holidayName: null,
    scheduleYear: 2026,
    scheduleStatus: "official",
    sourceUrl:
      "https://www.gov.cn/zhengce/zhengceku/202511/content_7047091.htm",
  });
});

test("missing annual data falls back to weekday rules by default", () => {
  assert.deepEqual(getDayInfo("2027-01-04"), {
    date: "2027-01-04",
    isWorkday: true,
    type: "regular-workday",
    holidayName: null,
    scheduleYear: null,
    scheduleStatus: "weekday-fallback",
    sourceUrl: null,
  });
});

test("strict mode rejects a year without official schedule data", () => {
  assert.throws(
    () => isWorkday("2027-01-04", { requireOfficialSchedule: true }),
    ScheduleNotFoundError,
  );
});

test("official schedule coverage spans every year from 2014 through 2026", () => {
  for (let year = 2014; year <= 2026; year += 1) {
    const info = getDayInfo(`${year}-07-01`, {
      requireOfficialSchedule: true,
    });

    assert.equal(info.scheduleStatus, "official");
    assert.equal(info.scheduleYear, year);
  }
});

test("options are validated consistently", () => {
  assert.throws(() => getDayInfo("2026-01-05", null), TypeError);
  assert.throws(
    () => getDayInfo("2026-01-05", { requireOfficialSchedule: "yes" }),
    TypeError,
  );
  assert.throws(
    () => getDayInfo("2026-01-05", { enableGuangxiSanyuesan: "yes" }),
    TypeError,
  );
});

test("invalid input throws a TypeError", () => {
  assert.throws(() => isWorkday(20260105), TypeError);
  assert.throws(() => isWorkday(""), TypeError);
  assert.throws(() => isWorkday("not-a-date"), TypeError);
  assert.throws(() => isWorkday("2026-02-30"), TypeError);
  assert.throws(() => isWorkday(new Date(Number.NaN)), TypeError);
});
