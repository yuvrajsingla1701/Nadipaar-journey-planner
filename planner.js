// planner.js - the journey planner. Follow docs/planner-rules.md exactly.
import { toMinutes, fromMinutes } from './time.js';
import { activeServices, isCancelled, isJettyClosed } from './calendar.js';

/**
 * Find the best journey.
 * @param {{network: object, alerts: object, fares: object}} data  the three files in data/
 * @param {{from: string, to: string, date: string, time: string}} query
 * @returns {object} see "Result format" in docs/planner-rules.md
 *
 * Keep this function pure: no DOM, no fetch, no Date.now(), and do not change `data`.
 * The tests call it directly, in the browser and in Node.
 */
export function planJourney(data, query) {
  const trips = data.network.trips;

for (const trip of trips) {
  const fromIndex = trip.stops.findIndex(
    stop => stop.jetty === query.from
  );

  const toIndex = trip.stops.findIndex(
    stop => stop.jetty === query.to
  );

  if (fromIndex !== -1 && toIndex > fromIndex) {
    console.log("Direct boat found:", trip.id);
  }
}
  return { found: false, reason: 'not-implemented' };
}

/**
 * Adult fare in rupees for one leg (rule R9).
 * @param {object} fares            data/fares.json
 * @param {string} routeId          "R1" ... "R4"
 * @param {number} stopsTravelled   1 = got off at the next stop
 * @param {string} departHHMM       departure time of this leg, e.g. "22:40" or "24:00"
 */
export function legFare(fares, routeId, stopsTravelled, departHHMM) {
  // TODO
  return 0;
}
