// main.js - wires the page to the planner. Half done: finish it using docs/ui-requirements.md.
import { planJourney } from './planner.js';
import { readQuery, toSearch } from './url-state.js';

const form = document.querySelector('#search');
const results = document.querySelector('#results');
let data = null;

async function loadData() {
  const names = ['network', 'alerts', 'fares'];
  const [network, alerts, fares] = await Promise.all(
    names.map((name) => fetch(`data/${name}.json`).then((response) => response.json()))
  );
  return { network, alerts, fares };
}

function fillJetties(network) {
  for (const select of [form.elements.from, form.elements.to]) {
    for (const jetty of network.jetties) {
      const option = document.createElement('option');
      option.value = jetty.code;
      option.textContent = jetty.name;
      select.append(option);
    }
  }
}

function currentQuery() {
  const f = form.elements;
  return { from: f.from.value, to: f.to.value, date: f.date.value, time: f.time.value };
}
// Swap the starting and destination jetties.
document.querySelector('#swap').addEventListener('click', () => {
  const from = form.elements.from;
  const to = form.elements.to;

  const oldFrom = from.value;
  from.value = to.value;
  to.value = oldFrom;

  results.innerHTML = '';
});
function findDirectBoats(network, fromCode, toCode, date, time) {
  if (fromCode === toCode) {
    return { samePlace: true, boats: [] };
  }

  if (!date || !time) {
    return { samePlace: false, boats: [], missingDateTime: true };
  }

  const selectedDate = new Date(`${date}T12:00:00`);
  const dayIndex = (selectedDate.getDay() + 6) % 7;

  const exception = network.service_exceptions.find(
    item => item.date === date
  );

  const boats = [];

  for (const trip of network.trips) {
    const service = network.services.find(
      item => item.id === trip.service
    );

    if (!service) continue;

    let operates = service.days[dayIndex] === 1;

    if (exception) {
      if (exception.remove.includes(trip.service)) {
        operates = false;
      }

      if (exception.add.includes(trip.service)) {
        operates = true;
      }
    }

    if (!operates) continue;

    const fromIndex = trip.stops.findIndex(
      stop => stop.jetty === fromCode
    );

    const toIndex = trip.stops.findIndex(
      stop => stop.jetty === toCode
    );

    if (fromIndex === -1 || toIndex <= fromIndex) continue;

    const departure = trip.stops[fromIndex].dep;

    if (!departure || departure < time) continue;

    const route = network.routes.find(
      item => item.id === trip.route
    );

    boats.push({
      departure,
      arrival: trip.stops[toIndex].arr,
      route: route ? route.name : trip.route,
      days: service.label
    });
  }

  boats.sort((a, b) => a.departure.localeCompare(b.departure));

  return { samePlace: false, boats };
}

function render(result) {
  results.innerHTML = '';

  if (result.samePlace) {
    results.textContent = 'Please choose two different jetties.';
    return;
  }
  if (result.missingDateTime) {
  results.textContent = 'Please choose a date and time.';
  return;
}
  if (result.boats.length === 0) {
    results.textContent = 'No direct boats found between these jetties.';
    return;
  }

  const heading = document.createElement('h2');
  heading.textContent = 'Direct boats';
  results.append(heading);

  for (const boat of result.boats) {
    const item = document.createElement('article');

    const times = document.createElement('p');
    times.textContent =
      `Departure: ${boat.departure} | Arrival: ${boat.arrival}`;

    const route = document.createElement('p');
    route.textContent = `Route: ${boat.route}`;

    const days = document.createElement('p');
    days.textContent = `Days: ${boat.days}`;

    item.append(times, route, days);
    results.append(item);
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const query = currentQuery();

  render(
    findDirectBoats(
  data.network,
  query.from,
  query.to,
  query.date,
  query.time
)
  );
});

// TODO U2: Back and Forward buttons (popstate)
// TODO U1: Swap button
// TODO U8: Copy link button

loadData().then((loaded) => {
  data = loaded;
  fillJetties(loaded.network);
  // TODO U2: if the page was opened with ?from=...&to=...&date=...&time=..., fill the form and search
});
// TODO U9: what happens if a data file is missing or broken? Right now: nothing at all.
