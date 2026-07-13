# chinese-calendar

[![npm version](https://img.shields.io/npm/v/@weiensong/chinese-calendar)](https://www.npmjs.com/package/@weiensong/chinese-calendar)
[![license](https://img.shields.io/npm/l/@weiensong/chinese-calendar)](./LICENSE)

A zero-dependency ESM package that determines whether a given date is a workday in mainland China. It respects the State Council's official holiday and adjusted-workday (调休) schedules, with optional support for Guangxi Sanyuesan (广西三月三).

[中文文档](./README.zh-CN.md)

---

## Installation

```bash
npm install @weiensong/chinese-calendar
```

## Usage

```js
import { isWorkday, getDayInfo } from "@weiensong/chinese-calendar";
```

### `isWorkday(input, options?)`

Returns `true` if the date is a workday, `false` otherwise.

```js
isWorkday(new Date(2026, 0, 5));   // true  — Monday
isWorkday("2026-01-01");           // false — New Year holiday
isWorkday("2026-01-04");           // true  — adjusted workday for New Year
```

### `getDayInfo(input, options?)`

Returns a detailed result object explaining the classification.

```js
getDayInfo("2026-01-04");
// {
//   date: "2026-01-04",
//   isWorkday: true,
//   type: "adjusted-workday",
//   holidayName: "元旦",
//   scheduleYear: 2026,
//   scheduleStatus: "official",
//   sourceUrl: "https://www.gov.cn/..."
// }
```

| `type`             | Meaning                 |
| ------------------ | ----------------------- |
| `regular-workday`  | Regular weekday         |
| `weekend`          | Regular weekend         |
| `holiday`          | Official holiday        |
| `adjusted-workday` | Adjusted workday (调休) |

### Options

```ts
interface Options {
  requireOfficialSchedule?: boolean;  // throw if no data for the year
  enableGuangxiSanyuesan?: boolean;   // enable Guangxi Sanyuesan holidays
}
```

#### Strict mode

```js
import { isWorkday, ScheduleNotFoundError } from "@weiensong/chinese-calendar";

try {
  isWorkday("2027-01-04", { requireOfficialSchedule: true });
} catch (error) {
  console.log(error instanceof ScheduleNotFoundError); // true
}
```

#### Guangxi Sanyuesan

Disabled by default. When enabled, any date falling within the Sanyuesan period is resolved solely by Guangxi rules — national adjusted-workday schedules do not apply during this window.

```js
isWorkday("2025-03-31");                                   // true  — national workday
isWorkday("2025-03-31", { enableGuangxiSanyuesan: true }); // false — Guangxi Sanyuesan
```

## Date input

`isWorkday` and `getDayInfo` accept a `Date` object or a string. Strings in `YYYY-MM-DD` format are parsed as local calendar dates (no timezone offset). Other strings are parsed via `new Date()` and interpreted in the runtime's local timezone. Invalid input throws a `TypeError`.

## Coverage

Built-in data covers **2014–2026**, including subsequent adjustments such as the 2015 Victory Day holiday, 2019 Labor Day revision, and 2020 Spring Festival extension.

When no schedule data exists for a year, the package falls back to simple weekday/weekend rules. Set `requireOfficialSchedule: true` to throw a `ScheduleNotFoundError` instead.

## Adding a new year

1. Create `data/YYYY.js` following the schema below.
2. Register it in `data/index.js`.

```js
export default {
  year: 2026,
  source: {
    title: "国务院办公厅关于2026年部分节假日安排的通知",
    documentNumber: "国办发明电〔2025〕7号",
    publishedAt: "2025-11-04",
    url: "https://www.gov.cn/...",
  },
  holidays: [
    { name: "春节", start: "2026-02-15", end: "2026-02-23" },
  ],
  adjustedWorkdays: [
    { date: "2026-02-14", relatedHoliday: "春节" },
  ],
  guangxiSanyuesan: {
    name: "广西三月三",
    daysOff: [],
    adjustedWorkdays: [],
  },
};
```

The `guangxiSanyuesan` block is required; leave arrays empty if unused.

## Testing

```bash
npm test
```

Uses Node.js built-in test runner. No additional dependencies required.

## License

[MIT](./LICENSE)
