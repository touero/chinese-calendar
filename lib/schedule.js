import { schedules } from "../data/index.js";
import {
  parseDateInput,
  parseDateKey,
  toDateKey,
  utcTimestampToDateKey,
} from "./date.js";

const ONE_DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;
const schedulesByYear = new Map();
const exceptionsByDate = new Map();
const guangxiSanyuesanByDate = new Map();
const guangxiSanyuesanWorkdaysByDate = new Map();
const guangxiSanyuesanPeriodDates = new Set();

export class ScheduleNotFoundError extends Error {
  /** @param {number} year */
  constructor(year) {
    super(`official workday schedule is not available for ${year}`);
    this.name = "ScheduleNotFoundError";
    this.year = year;
  }
}

function assertNonEmptyString(value, field) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError(`${field} must be a non-empty string`);
  }
}

function registerSchedule(schedule) {
  if (!Number.isInteger(schedule.year)) {
    throw new TypeError("schedule year must be an integer");
  }

  if (schedulesByYear.has(schedule.year)) {
    throw new TypeError(`duplicate schedule year: ${schedule.year}`);
  }

  assertNonEmptyString(schedule.source?.title, "schedule source title");
  assertNonEmptyString(schedule.source?.documentNumber, "schedule document number");
  parseDateKey(schedule.source?.publishedAt);
  assertNonEmptyString(schedule.source?.url, "schedule source URL");

  schedulesByYear.set(schedule.year, schedule);

  for (const holiday of schedule.holidays) {
    assertNonEmptyString(holiday.name, "holiday name");
    const start = parseDateKey(holiday.start);
    const end = parseDateKey(holiday.end);

    if (
      Math.abs(start.year - schedule.year) > 1 ||
      Math.abs(end.year - schedule.year) > 1
    ) {
      throw new TypeError(`holiday is too far from ${schedule.year}`);
    }

    if (end.timestamp < start.timestamp) {
      throw new TypeError(`holiday starts after it ends: ${holiday.name}`);
    }

    for (
      let timestamp = start.timestamp;
      timestamp <= end.timestamp;
      timestamp += ONE_DAY_IN_MILLISECONDS
    ) {
      const date = utcTimestampToDateKey(timestamp);

      if (exceptionsByDate.has(date)) {
        throw new TypeError(`conflicting schedule entry: ${date}`);
      }

      exceptionsByDate.set(date, {
        type: "holiday",
        isWorkday: false,
        holidayName: holiday.name,
        sourceUrl: holiday.sourceUrl ?? schedule.source.url,
        schedule,
      });
    }
  }

  for (const adjustedWorkday of schedule.adjustedWorkdays) {
    assertNonEmptyString(
      adjustedWorkday.relatedHoliday,
      "adjusted workday related holiday",
    );
    const { year } = parseDateKey(adjustedWorkday.date);

    if (Math.abs(year - schedule.year) > 1) {
      throw new TypeError(
        `adjusted workday is too far from ${schedule.year}`,
      );
    }

    if (exceptionsByDate.has(adjustedWorkday.date)) {
      throw new TypeError(`conflicting schedule entry: ${adjustedWorkday.date}`);
    }

    exceptionsByDate.set(adjustedWorkday.date, {
      type: "adjusted-workday",
      isWorkday: true,
      holidayName: adjustedWorkday.relatedHoliday,
      sourceUrl: adjustedWorkday.sourceUrl ?? schedule.source.url,
      schedule,
    });
  }

  assertNonEmptyString(
    schedule.guangxiSanyuesan?.name,
    "Guangxi Sanyuesan name",
  );

  if (!Array.isArray(schedule.guangxiSanyuesan?.daysOff)) {
    throw new TypeError("Guangxi Sanyuesan daysOff must be an array");
  }

  if (!Array.isArray(schedule.guangxiSanyuesan?.adjustedWorkdays)) {
    throw new TypeError(
      "Guangxi Sanyuesan adjustedWorkdays must be an array",
    );
  }

  for (const date of schedule.guangxiSanyuesan.daysOff) {
    const { year } = parseDateKey(date);

    if (year !== schedule.year) {
      throw new TypeError(
        `Guangxi Sanyuesan day off must be within ${schedule.year}`,
      );
    }

    if (guangxiSanyuesanByDate.has(date)) {
      throw new TypeError(`duplicate Guangxi Sanyuesan day off: ${date}`);
    }

    guangxiSanyuesanByDate.set(date, {
      holidayName: schedule.guangxiSanyuesan.name,
      schedule,
    });
  }

  for (const date of schedule.guangxiSanyuesan.adjustedWorkdays) {
    const { year } = parseDateKey(date);

    if (year !== schedule.year) {
      throw new TypeError(
        `Guangxi Sanyuesan adjusted workday must be within ${schedule.year}`,
      );
    }

    if (
      guangxiSanyuesanByDate.has(date) ||
      guangxiSanyuesanWorkdaysByDate.has(date)
    ) {
      throw new TypeError(`conflicting Guangxi Sanyuesan entry: ${date}`);
    }

    guangxiSanyuesanWorkdaysByDate.set(date, {
      holidayName: schedule.guangxiSanyuesan.name,
      schedule,
    });
  }

  const allSanyuesanDates = [
    ...schedule.guangxiSanyuesan.daysOff,
    ...schedule.guangxiSanyuesan.adjustedWorkdays,
  ];

  if (allSanyuesanDates.length > 0) {
    const timestamps = allSanyuesanDates.map((d) => parseDateKey(d).timestamp);
    const minTs = Math.min(...timestamps);
    const maxTs = Math.max(...timestamps);

    for (
      let ts = minTs;
      ts <= maxTs;
      ts += ONE_DAY_IN_MILLISECONDS
    ) {
      guangxiSanyuesanPeriodDates.add(utcTimestampToDateKey(ts));
    }
  }
}

for (const schedule of schedules) {
  registerSchedule(schedule);
}

function normalizeOptions(options) {
  if (options === undefined) {
    return {
      requireOfficialSchedule: false,
      enableGuangxiSanyuesan: false,
    };
  }

  if (options === null || typeof options !== "object" || Array.isArray(options)) {
    throw new TypeError("options must be an object");
  }

  const requireOfficialSchedule = options.requireOfficialSchedule ?? false;
  const enableGuangxiSanyuesan = options.enableGuangxiSanyuesan ?? false;

  if (typeof requireOfficialSchedule !== "boolean") {
    throw new TypeError("requireOfficialSchedule must be a boolean");
  }

  if (typeof enableGuangxiSanyuesan !== "boolean") {
    throw new TypeError("enableGuangxiSanyuesan must be a boolean");
  }

  return { requireOfficialSchedule, enableGuangxiSanyuesan };
}

/**
 * Return an explainable workday classification for a date.
 *
 * @param {Date|string} input
 * @param {{
 *   requireOfficialSchedule?: boolean,
 *   enableGuangxiSanyuesan?: boolean
 * }} [options]
 * @returns {{
 *   date: string,
 *   isWorkday: boolean,
 *   type: "regular-workday"|"weekend"|"holiday"|"adjusted-workday",
 *   holidayName: string|null,
 *   scheduleYear: number|null,
 *   scheduleStatus: "official"|"weekday-fallback",
 *   sourceUrl: string|null
 * }}
 */
export function getDayInfo(input, options) {
  const date = parseDateInput(input);
  const normalizedOptions = normalizeOptions(options);
  const dateKey = toDateKey(date);
  const year = date.getFullYear();
  const schedule = schedulesByYear.get(year);

  if (!schedule && normalizedOptions.requireOfficialSchedule) {
    throw new ScheduleNotFoundError(year);
  }

  const guangxiSanyuesanWorkday = normalizedOptions.enableGuangxiSanyuesan
    ? guangxiSanyuesanWorkdaysByDate.get(dateKey)
    : undefined;

  if (guangxiSanyuesanWorkday) {
    return {
      date: dateKey,
      isWorkday: true,
      type: "adjusted-workday",
      holidayName: guangxiSanyuesanWorkday.holidayName,
      scheduleYear: guangxiSanyuesanWorkday.schedule.year,
      scheduleStatus: "official",
      sourceUrl: null,
    };
  }

  const guangxiSanyuesan = normalizedOptions.enableGuangxiSanyuesan
    ? guangxiSanyuesanByDate.get(dateKey)
    : undefined;

  if (guangxiSanyuesan) {
    return {
      date: dateKey,
      isWorkday: false,
      type: "holiday",
      holidayName: guangxiSanyuesan.holidayName,
      scheduleYear: guangxiSanyuesan.schedule.year,
      scheduleStatus: "official",
      sourceUrl: null,
    };
  }

  const inSanyuesanPeriod =
    normalizedOptions.enableGuangxiSanyuesan &&
    guangxiSanyuesanPeriodDates.has(dateKey);

  if (!inSanyuesanPeriod) {
    const exception = exceptionsByDate.get(dateKey);

    if (exception) {
      return {
        date: dateKey,
        isWorkday: exception.isWorkday,
        type: exception.type,
        holidayName: exception.holidayName,
        scheduleYear: exception.schedule.year,
        scheduleStatus: "official",
        sourceUrl: exception.sourceUrl,
      };
    }
  }

  const isWorkday = date.getDay() >= 1 && date.getDay() <= 5;

  return {
    date: dateKey,
    isWorkday,
    type: isWorkday ? "regular-workday" : "weekend",
    holidayName: null,
    scheduleYear: schedule?.year ?? null,
    scheduleStatus: schedule ? "official" : "weekday-fallback",
    sourceUrl: schedule?.source.url ?? null,
  };
}

/**
 * Determine whether a date is a workday in mainland China's official schedule.
 *
 * @param {Date|string} input
 * @param {{
 *   requireOfficialSchedule?: boolean,
 *   enableGuangxiSanyuesan?: boolean
 * }} [options]
 * @returns {boolean}
 */
export function isWorkday(input, options) {
  return getDayInfo(input, options).isWorkday;
}
