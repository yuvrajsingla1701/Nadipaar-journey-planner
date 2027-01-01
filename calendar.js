// calendar.js - which services and trips run on a date.
// Read rules R3 and R5 in docs/planner-rules.md before you change anything here.

/** Monday = 0, Tuesday = 1 ... Sunday = 6, for a "YYYY-MM-DD" date. */
export function weekdayIndex(dateStr) {
  return new Date(dateStr).getDay();
}

/** The ids of the services that run on dateStr, as a Set. */
export function activeServices(network, dateStr) {
  const i = weekdayIndex(dateStr);
  const active = new Set();
  for (const service of network.services) {
    if (service.days[i] === 1) active.add(service.id);
  }
  return active;
}

/** true if an alert of type "cancellation" cancels this trip on this date. */
export function isCancelled(alerts, tripId, dateStr) {
  // TODO
  return false;
}

/** true if the jetty is closed on this date ("from" and "to" are both inclusive). */
export function isJettyClosed(alerts, jettyCode, dateStr) {
  // TODO
  return false;
}
