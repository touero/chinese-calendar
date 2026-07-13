# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

`@weiensong/chinese-calendar` — a zero-dependency ESM npm package that determines whether a given date is a workday in mainland China. It respects the State Council's official holiday and adjusted-workday schedule, with optional support for Guangxi Sanyuesan (广西三月三).

## Commands

```bash
npm test              # run all tests with Node's built-in test runner
node --test index.test.js        # run only the main API tests
node --test schedule-data.test.js # run only the data validation tests
```

No build step — the package is published as raw JS.

## Architecture

```
index.js              # public re-export barrel
lib/date.js           # date parsing (string→Date), formatting (Date→"YYYY-MM-DD"), validation
lib/schedule.js       # core: schedule registration, getDayInfo(), isWorkday()
data/index.js         # imports all year files, exports the `schedules` array
data/YYYY.js          # one file per year (2014–2026), each default-exports a schedule object
```

### Data flow

1. At import time, `lib/schedule.js` iterates over `data/index.js`'s `schedules` array and calls `registerSchedule()` on each entry.
2. `registerSchedule()` builds three module-level `Map`s keyed by `"YYYY-MM-DD"` date string:
   - `exceptionsByDate` — national holidays and adjusted workdays
   - `guangxiSanyuesanByDate` — Guangxi Sanyuesan days off
   - `guangxiSanyuesanWorkdaysByDate` — Guangxi Sanyuesan adjusted workdays
3. At query time, `getDayInfo(input, options)` resolves a date against Guangxi Sanyuesan maps (if enabled), then national exception maps, then falls back to the standard weekday/weekend rule. `isWorkday()` is a thin wrapper that returns only the boolean.

### Date handling

- `lib/date.js` treats `YYYY-MM-DD` strings as **local calendar dates** (constructed via `setFullYear`/`setMonth`/`setDate`), avoiding UTC offset shifts.
- Non-`YYYY-MM-DD` strings are parsed with `new Date(value)` and accept ISO 8601 / partial datetimes.
- Internally, schedule parsing uses UTC timestamps for range iteration but converts back to local date keys for map lookup.

### Year data file schema

Each `data/YYYY.js` default-exports an object with:
- `year`, `source` (title, documentNumber, publishedAt, url)
- `holidays[]` — each with `name`, `start`, `end` (dates inclusive), optional per-holiday `sourceUrl`
- `adjustedWorkdays[]` — each with `date`, `relatedHoliday`, optional `sourceUrl`
- `guangxiSanyuesan` — `{ name, daysOff[], adjustedWorkdays[] }` (arrays must exist, may be empty)

### Adding a new year

1. Create `data/YYYY.js` following the existing schema.
2. Register it in `data/index.js` (import + add to the `schedules` array).
3. Fill in the `guangxiSanyuesan` block even if arrays are empty.

### Error types

- `ScheduleNotFoundError` — thrown when `requireOfficialSchedule: true` is set and no schedule data exists for the requested year. Extends `Error`, has a `year` property.

### Test organization

- `index.test.js` — API tests for `isWorkday` and `getDayInfo`: input validation, option handling, schedule lookup, fallback behavior.
- `schedule-data.test.js` — data integrity tests: validates every year file's schema, date ranges, no conflicts, correct holiday names, source metadata.
