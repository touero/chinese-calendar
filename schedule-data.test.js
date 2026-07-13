import test from "node:test";
import assert from "node:assert/strict";

import { schedules } from "./data/index.js";
import schedule2025 from "./data/2025.js";
import schedule2026 from "./data/2026.js";
import { getDayInfo, isWorkday } from "./index.js";

function holidayRanges(schedule) {
  return schedule.holidays.map(({ name, start, end }) => [name, start, end]);
}

function adjustedWorkdayDates(schedule) {
  return schedule.adjustedWorkdays.map(({ date }) => date);
}

function datesInRange(start, end) {
  const dates = [];
  const oneDay = 24 * 60 * 60 * 1000;

  for (
    let timestamp = Date.parse(`${start}T00:00:00Z`);
    timestamp <= Date.parse(`${end}T00:00:00Z`);
    timestamp += oneDay
  ) {
    dates.push(new Date(timestamp).toISOString().slice(0, 10));
  }

  return dates;
}

test("schedule data covers every year from 2014 through 2026", () => {
  assert.deepEqual(
    schedules.map(({ year }) => year),
    [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026],
  );
});

test("2014 through 2024 schedules match the reviewed annual fixtures", () => {
  const expected = {
    2014: {
      holidays: [
        ["元旦", "2014-01-01", "2014-01-01"],
        ["春节", "2014-01-31", "2014-02-06"],
        ["清明节", "2014-04-05", "2014-04-07"],
        ["劳动节", "2014-05-01", "2014-05-03"],
        ["端午节", "2014-05-31", "2014-06-02"],
        ["中秋节", "2014-09-06", "2014-09-08"],
        ["国庆节", "2014-10-01", "2014-10-07"],
      ],
      workdays: ["2014-01-26", "2014-02-08", "2014-05-04", "2014-09-28", "2014-10-11"],
      sanyuesan: { daysOff: ["2014-04-02", "2014-04-03"], adjustedWorkdays: [] },
    },
    2015: {
      holidays: [
        ["元旦", "2015-01-01", "2015-01-03"],
        ["春节", "2015-02-18", "2015-02-24"],
        ["清明节", "2015-04-04", "2015-04-06"],
        ["劳动节", "2015-05-01", "2015-05-03"],
        ["端午节", "2015-06-20", "2015-06-22"],
        ["抗战胜利纪念日", "2015-09-03", "2015-09-05"],
        ["中秋节", "2015-09-26", "2015-09-27"],
        ["国庆节", "2015-10-01", "2015-10-07"],
      ],
      workdays: ["2015-01-04", "2015-02-15", "2015-02-28", "2015-09-06", "2015-10-10"],
      sanyuesan: { daysOff: ["2015-04-20", "2015-04-21"], adjustedWorkdays: [] },
    },
    2016: {
      holidays: [
        ["元旦", "2016-01-01", "2016-01-03"],
        ["春节", "2016-02-07", "2016-02-13"],
        ["清明节", "2016-04-02", "2016-04-04"],
        ["劳动节", "2016-04-30", "2016-05-02"],
        ["端午节", "2016-06-09", "2016-06-11"],
        ["中秋节", "2016-09-15", "2016-09-17"],
        ["国庆节", "2016-10-01", "2016-10-07"],
      ],
      workdays: ["2016-02-06", "2016-02-14", "2016-06-12", "2016-09-18", "2016-10-08", "2016-10-09"],
      sanyuesan: {
        daysOff: ["2016-04-08", "2016-04-09", "2016-04-10", "2016-04-11"],
        adjustedWorkdays: [],
      },
    },
    2017: {
      holidays: [
        ["元旦", "2016-12-31", "2017-01-02"],
        ["春节", "2017-01-27", "2017-02-02"],
        ["清明节", "2017-04-02", "2017-04-04"],
        ["劳动节", "2017-04-29", "2017-05-01"],
        ["端午节", "2017-05-28", "2017-05-30"],
        ["国庆节、中秋节", "2017-10-01", "2017-10-08"],
      ],
      workdays: ["2017-01-22", "2017-02-04", "2017-04-01", "2017-05-27", "2017-09-30"],
      sanyuesan: {
        daysOff: ["2017-03-30", "2017-03-31", "2017-04-01"],
        adjustedWorkdays: ["2017-04-08"],
      },
    },
    2018: {
      holidays: [
        ["元旦", "2017-12-30", "2018-01-01"],
        ["春节", "2018-02-15", "2018-02-21"],
        ["清明节", "2018-04-05", "2018-04-07"],
        ["劳动节", "2018-04-29", "2018-05-01"],
        ["端午节", "2018-06-16", "2018-06-18"],
        ["中秋节", "2018-09-22", "2018-09-24"],
        ["国庆节", "2018-10-01", "2018-10-07"],
      ],
      workdays: ["2018-02-11", "2018-02-24", "2018-04-08", "2018-04-28", "2018-09-29", "2018-09-30"],
      sanyuesan: {
        daysOff: ["2018-04-18", "2018-04-19", "2018-04-20"],
        adjustedWorkdays: ["2018-04-15"],
      },
    },
    2019: {
      holidays: [
        ["元旦", "2018-12-30", "2019-01-01"],
        ["春节", "2019-02-04", "2019-02-10"],
        ["清明节", "2019-04-05", "2019-04-07"],
        ["劳动节", "2019-05-01", "2019-05-04"],
        ["端午节", "2019-06-07", "2019-06-09"],
        ["中秋节", "2019-09-13", "2019-09-15"],
        ["国庆节", "2019-10-01", "2019-10-07"],
      ],
      workdays: ["2018-12-29", "2019-02-02", "2019-02-03", "2019-04-28", "2019-05-05", "2019-09-29", "2019-10-12"],
      sanyuesan: { daysOff: ["2019-04-04", "2019-04-08"], adjustedWorkdays: [] },
    },
    2020: {
      holidays: [
        ["元旦", "2020-01-01", "2020-01-01"],
        ["春节", "2020-01-24", "2020-02-02"],
        ["清明节", "2020-04-04", "2020-04-06"],
        ["劳动节", "2020-05-01", "2020-05-05"],
        ["端午节", "2020-06-25", "2020-06-27"],
        ["国庆节、中秋节", "2020-10-01", "2020-10-08"],
      ],
      workdays: ["2020-01-19", "2020-04-26", "2020-05-09", "2020-06-28", "2020-09-27", "2020-10-10"],
      sanyuesan: { daysOff: [], adjustedWorkdays: [] },
    },
    2021: {
      holidays: [
        ["元旦", "2021-01-01", "2021-01-03"],
        ["春节", "2021-02-11", "2021-02-17"],
        ["清明节", "2021-04-03", "2021-04-05"],
        ["劳动节", "2021-05-01", "2021-05-05"],
        ["端午节", "2021-06-12", "2021-06-14"],
        ["中秋节", "2021-09-19", "2021-09-21"],
        ["国庆节", "2021-10-01", "2021-10-07"],
      ],
      workdays: ["2021-02-07", "2021-02-20", "2021-04-25", "2021-05-08", "2021-09-18", "2021-09-26", "2021-10-09"],
      sanyuesan: {
        daysOff: ["2021-04-14", "2021-04-15", "2021-04-16"],
        adjustedWorkdays: ["2021-04-18"],
      },
    },
    2022: {
      holidays: [
        ["元旦", "2022-01-01", "2022-01-03"],
        ["春节", "2022-01-31", "2022-02-06"],
        ["清明节", "2022-04-03", "2022-04-05"],
        ["劳动节", "2022-04-30", "2022-05-04"],
        ["端午节", "2022-06-03", "2022-06-05"],
        ["中秋节", "2022-09-10", "2022-09-12"],
        ["国庆节", "2022-10-01", "2022-10-07"],
      ],
      workdays: ["2022-01-29", "2022-01-30", "2022-04-02", "2022-04-24", "2022-05-07", "2022-10-08", "2022-10-09"],
      sanyuesan: { daysOff: ["2022-04-02", "2022-04-06"], adjustedWorkdays: [] },
    },
    2023: {
      holidays: [
        ["元旦", "2022-12-31", "2023-01-02"],
        ["春节", "2023-01-21", "2023-01-27"],
        ["清明节", "2023-04-05", "2023-04-05"],
        ["劳动节", "2023-04-29", "2023-05-03"],
        ["端午节", "2023-06-22", "2023-06-24"],
        ["中秋节、国庆节", "2023-09-29", "2023-10-06"],
      ],
      workdays: ["2023-01-28", "2023-01-29", "2023-04-23", "2023-05-06", "2023-06-25", "2023-10-07", "2023-10-08"],
      sanyuesan: {
        daysOff: ["2023-04-21", "2023-04-22", "2023-04-23"],
        adjustedWorkdays: [],
      },
    },
    2024: {
      holidays: [
        ["元旦", "2024-01-01", "2024-01-01"],
        ["春节", "2024-02-10", "2024-02-17"],
        ["清明节", "2024-04-04", "2024-04-06"],
        ["劳动节", "2024-05-01", "2024-05-05"],
        ["端午节", "2024-06-10", "2024-06-10"],
        ["中秋节", "2024-09-15", "2024-09-17"],
        ["国庆节", "2024-10-01", "2024-10-07"],
      ],
      workdays: ["2024-02-04", "2024-02-18", "2024-04-07", "2024-04-28", "2024-05-11", "2024-09-14", "2024-09-29", "2024-10-12"],
      sanyuesan: { daysOff: ["2024-04-11", "2024-04-12"], adjustedWorkdays: [] },
    },
  };

  for (const schedule of schedules.filter(({ year }) => year <= 2024)) {
    assert.deepEqual(holidayRanges(schedule), expected[schedule.year].holidays);
    assert.deepEqual(
      adjustedWorkdayDates(schedule),
      expected[schedule.year].workdays,
    );
    assert.deepEqual(
      {
        daysOff: schedule.guangxiSanyuesan.daysOff,
        adjustedWorkdays: schedule.guangxiSanyuesan.adjustedWorkdays,
      },
      expected[schedule.year].sanyuesan,
    );
  }
});

test("every annual schedule entry affects workday classification", () => {
  for (const schedule of schedules) {
    for (const holiday of schedule.holidays) {
      for (const date of datesInRange(holiday.start, holiday.end)) {
        assert.equal(isWorkday(date), false, `${date} should be a holiday`);
      }
    }

    for (const { date } of schedule.adjustedWorkdays) {
      assert.equal(isWorkday(date), true, `${date} should be a workday`);
    }

    for (const date of schedule.guangxiSanyuesan.daysOff) {
      const info = getDayInfo(date, { enableGuangxiSanyuesan: true });
      assert.equal(info.isWorkday, false, `${date} should be off in Guangxi`);
      assert.equal(info.holidayName, "广西三月三");
    }

    for (const date of schedule.guangxiSanyuesan.adjustedWorkdays) {
      const info = getDayInfo(date, { enableGuangxiSanyuesan: true });
      assert.equal(info.isWorkday, true, `${date} should be worked in Guangxi`);
      assert.equal(info.holidayName, "广西三月三");
    }
  }
});

test("historical one-off adjustments are preserved", () => {
  assert.equal(isWorkday("2015-09-03"), false);
  assert.equal(isWorkday("2015-09-06"), true);
  assert.equal(isWorkday("2019-05-04"), false);
  assert.equal(isWorkday("2019-05-05"), true);
  assert.equal(isWorkday("2020-01-31"), false);
  assert.equal(isWorkday("2020-02-01"), false);
  assert.equal(isWorkday("2020-02-02"), false);
  assert.equal(isWorkday("2020-02-03"), true);
  assert.equal(
    isWorkday("2020-03-26", { enableGuangxiSanyuesan: true }),
    true,
  );
  assert.equal(isWorkday("2024-02-09"), true);
});

test("historical one-off adjustments report their actual source", () => {
  assert.equal(
    getDayInfo("2015-09-03").sourceUrl,
    "https://www.ndrc.gov.cn/xxgk/zcfb/qt/201505/t20150513_967883.html",
  );
  assert.equal(
    getDayInfo("2019-05-01").sourceUrl,
    "https://app.www.gov.cn/govdata/gov/201903/22/436883/article.html",
  );
  assert.equal(
    getDayInfo("2020-02-01").sourceUrl,
    "https://app.www.gov.cn/govdata/gov/202001/27/453442/article.html",
  );
});

test("cross-year entries retain the year of the notice that defines them", () => {
  assert.equal(getDayInfo("2016-12-31").scheduleYear, 2017);
  assert.equal(getDayInfo("2017-12-30").scheduleYear, 2018);
  assert.equal(getDayInfo("2018-12-29").scheduleYear, 2019);
  assert.equal(getDayInfo("2022-12-31").scheduleYear, 2023);
});

test("2025 schedule matches the State Council notice", () => {
  assert.equal(schedule2025.source.documentNumber, "国办发明电〔2024〕12号");
  assert.deepEqual(holidayRanges(schedule2025), [
    ["元旦", "2025-01-01", "2025-01-01"],
    ["春节", "2025-01-28", "2025-02-04"],
    ["清明节", "2025-04-04", "2025-04-06"],
    ["劳动节", "2025-05-01", "2025-05-05"],
    ["端午节", "2025-05-31", "2025-06-02"],
    ["国庆节、中秋节", "2025-10-01", "2025-10-08"],
  ]);
  assert.deepEqual(adjustedWorkdayDates(schedule2025), [
    "2025-01-26",
    "2025-02-08",
    "2025-04-27",
    "2025-09-28",
    "2025-10-11",
  ]);
  assert.deepEqual(schedule2025.guangxiSanyuesan, {
    name: "广西三月三",
    daysOff: ["2025-03-31", "2025-04-01"],
    adjustedWorkdays: [],
  });
});

test("2026 schedule matches the State Council notice", () => {
  assert.equal(schedule2026.source.documentNumber, "国办发明电〔2025〕7号");
  assert.deepEqual(holidayRanges(schedule2026), [
    ["元旦", "2026-01-01", "2026-01-03"],
    ["春节", "2026-02-15", "2026-02-23"],
    ["清明节", "2026-04-04", "2026-04-06"],
    ["劳动节", "2026-05-01", "2026-05-05"],
    ["端午节", "2026-06-19", "2026-06-21"],
    ["中秋节", "2026-09-25", "2026-09-27"],
    ["国庆节", "2026-10-01", "2026-10-07"],
  ]);
  assert.deepEqual(adjustedWorkdayDates(schedule2026), [
    "2026-01-04",
    "2026-02-14",
    "2026-02-28",
    "2026-05-09",
    "2026-09-20",
    "2026-10-10",
  ]);
  assert.deepEqual(schedule2026.guangxiSanyuesan, {
    name: "广西三月三",
    daysOff: [
      "2026-04-17",
      "2026-04-18",
      "2026-04-19",
      "2026-04-20",
    ],
    adjustedWorkdays: [],
  });
});
