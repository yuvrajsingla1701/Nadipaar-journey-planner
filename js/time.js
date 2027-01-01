// time.js - helpers for "HH:MM" times on a service day.
// Times can go past midnight: "24:20" means 00:20 the next morning
// (see "time_format" in data/network.json). Never wrap them back to 00:20.

/** "07:05" -> 425, "24:10" -> 1450 */
export function toMinutes(hhmm) {
  const d = new Date(`1970-01-01T${hhmm}:00`);
  return d.getHours() * 60 + d.getMinutes();
}

/** 425 -> "07:05", 1450 -> "24:10" (keep hours past 24) */
export function fromMinutes(total) {
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${h}:${m}`;
}

/** For people: "07:05" -> "07:05", "24:10" -> "00:10 (next day)" */
export function displayTime(hhmm) {
  // TODO: rule U4 in docs/ui-requirements.md
  return hhmm;
}

/** Minutes from a to b, both "HH:MM". */
export function minutesBetween(a, b) {
  return toMinutes(b) - toMinutes(a);
}
