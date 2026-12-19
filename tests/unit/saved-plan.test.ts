import test from 'node:test';
import assert from 'node:assert/strict';
import { buildItinerary, CITIES, maxDaysFor, SLOTS } from '../../lib/itineraries';
import { parseSavedPlan, SAVED_PLAN_KEY, serializeSavedPlan } from '../../lib/saved-plan';

const city = CITIES[0];
const plan = {
  city,
  days: buildItinerary(city, maxDaysFor(city), ['food', 'culture'], '2026-11-27'),
  travellers: 2,
  startDate: '2026-11-27',
};

test('a saved plan round-trips with its city reconstructed from curated data', () => {
  const restored = parseSavedPlan(serializeSavedPlan(plan));
  assert.ok(restored);
  assert.equal(restored.city.id, city.id);
  assert.equal(restored.travellers, 2);
  assert.equal(restored.startDate, '2026-11-27');
  assert.deepEqual(restored.days, plan.days);
  assert.match(SAVED_PLAN_KEY, /_v1$/);
});

test('pre-ID v1 plans recover canonical stops and preserve the itinerary order', () => {
  const lisbon = CITIES.find((entry) => entry.id === 'lisbon')!;
  const days = buildItinerary(lisbon, 2, ['food', 'culture'], '2026-11-27');
  const legacy = JSON.parse(serializeSavedPlan({ city: lisbon, days, travellers: 2 }));
  for (const day of legacy.days) {
    for (const slot of SLOTS) {
      delete day[slot].id;
      day[slot].detail = 'Old saved copy';
    }
  }
  assert.ok(legacy.days.some((day: Record<string, { title: string }>) =>
    SLOTS.some((slot) => /[éç]/.test(day[slot].title))
  ));
  const restored = parseSavedPlan(JSON.stringify(legacy));
  assert.ok(restored);
  assert.deepEqual(restored.days, days);
  assert.equal(restored.startDate, undefined);
  assert.equal(restored.days[0].afternoon, days[0].afternoon);

  legacy.days[0].afternoon.title = 'Unrecognised legacy stop';
  assert.equal(parseSavedPlan(JSON.stringify(legacy)), null);
});

test('corrupt, wrong-version and unknown-city payloads are rejected', () => {
  assert.equal(parseSavedPlan(null), null);
  assert.equal(parseSavedPlan('not json'), null);
  assert.equal(parseSavedPlan('{}'), null);
  assert.equal(parseSavedPlan(JSON.stringify({ v: 2, cityId: city.id, days: [], travellers: 2 })), null);
  assert.equal(parseSavedPlan(JSON.stringify({ v: 1, cityId: 'atlantis', days: [], travellers: 2 })), null);
});

test('v1 stops with stable IDs restore in the saved order after a title change', () => {
  const saved = JSON.parse(serializeSavedPlan(plan)) as { days: { morning: { title: string } }[] };
  saved.days[0].morning.title = 'A previously published display title';
  const restored = parseSavedPlan(JSON.stringify(saved));
  assert.ok(restored);
  assert.deepEqual(restored.days, plan.days);
});

test('a payload with an unknown stop or bad traveller count is rejected', () => {
  const badStop = JSON.parse(serializeSavedPlan(plan)) as { days: { morning: { id: string } }[] };
  badStop.days[0].morning.id = 'invented-rooftop';
  assert.equal(parseSavedPlan(JSON.stringify(badStop)), null);

  const badTravellers = JSON.parse(serializeSavedPlan(plan)) as { travellers: number };
  badTravellers.travellers = 99;
  assert.equal(parseSavedPlan(JSON.stringify(badTravellers)), null);

  const invalidDate = { ...JSON.parse(serializeSavedPlan(plan)), startDate: '2026-02-30' };
  assert.equal(parseSavedPlan(JSON.stringify(invalidDate)), null);
});

test('alternate ledger IDs restore canonical stops and upgrade on the next save', () => {
  const saved = JSON.parse(serializeSavedPlan(plan));
  delete saved.startDate;
  saved.days[0].morning = { id: 'tokyo-meiji-jingu', title: 'Old title', price: 999 };
  const restored = parseSavedPlan(JSON.stringify(saved));
  assert.ok(restored);
  assert.equal(restored.days[0].morning, city.items.find((item) => item.id === 'meiji-jingu-forest-walk'));
  assert.equal(restored.startDate, undefined);
  assert.equal(JSON.parse(serializeSavedPlan(restored)).days[0].morning.id, 'meiji-jingu-forest-walk');
});

test('ID aliases cannot bypass city or slot checks or fall back to a valid title', () => {
  const saved = JSON.parse(serializeSavedPlan(plan));
  for (const id of ['lisbon-alfama-market', 'tokyo-onsen', 'tokyo-missing', null, ['tokyo-meiji-jingu']]) {
    saved.days[0].morning.id = id;
    assert.equal(parseSavedPlan(JSON.stringify(saved)), null);
  }
});
