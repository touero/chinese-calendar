const INVALID_DATE_MESSAGE =
  "date must be a valid Date object or date string";

/**
 * Parse and validate a YYYY-MM-DD calendar date.
 *
 * @param {string} value
 * @returns {{ year: number, month: number, day: number, timestamp: number }}
 */
export function parseDateKey(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) {
    throw new TypeError(`invalid calendar date: ${value}`);
  }

  const [, year, month, day] = match.map(Number);
  const timestamp = Date.UTC(year, month - 1, day);
  const parsed = new Date(timestamp);

  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    throw new TypeError(`invalid calendar date: ${value}`);
  }

  return { year, month, day, timestamp };
}

/**
 * Parse a public Date or string input using local calendar semantics.
 *
 * @param {Date|string} input
 * @returns {Date}
 */
export function parseDateInput(input) {
  let date;

  if (input instanceof Date) {
    date = input;
  } else if (typeof input === "string" && input.trim() !== "") {
    const value = input.trim();

    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const { year, month, day } = parseDateKey(value);
      date = new Date(0);
      date.setHours(0, 0, 0, 0);
      date.setFullYear(year, month - 1, day);
    } else {
      date = new Date(value);
    }
  } else {
    throw new TypeError(INVALID_DATE_MESSAGE);
  }

  if (Number.isNaN(date.getTime())) {
    throw new TypeError(INVALID_DATE_MESSAGE);
  }

  return date;
}

/**
 * Format a Date as a local YYYY-MM-DD calendar key.
 *
 * @param {Date} date
 * @returns {string}
 */
export function toDateKey(date) {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Format a UTC timestamp as YYYY-MM-DD.
 *
 * @param {number} timestamp
 * @returns {string}
 */
export function utcTimestampToDateKey(timestamp) {
  return new Date(timestamp).toISOString().slice(0, 10);
}
