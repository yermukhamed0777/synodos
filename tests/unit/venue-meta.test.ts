import test from 'node:test';
import assert from 'node:assert/strict';
import { CITIES } from '../../lib/itineraries';
import { isIsoDate } from '../../lib/planner-input';
import { getStopEvidence, getVenueMeta, VENUE_META } from '../../lib/venue-meta';

test('the real catalog has one metadata entry per stop and truthful evidence states', () => {
  const ids = new Set<string>();
  const legacyTitles = new Set<string>();
  const unknown = new Set<string>();
  for (const city of CITIES) {
    for (const stop of city.items) {
      assert.match(stop.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      assert.ok(!ids.has(stop.id), `Duplicate stop ID: ${stop.id}`);
      ids.add(stop.id);

      const meta = getVenueMeta(stop.id);
      assert.ok(meta, `Missing metadata for ${stop.title}`);
      assert.ok(meta.legacyTitle.trim());
      assert.ok(!legacyTitles.has(`${city.id}/${meta.legacyTitle}`));
      legacyTitles.add(`${city.id}/${meta.legacyTitle}`);

      const evidence = getStopEvidence(stop.id);
      if (evidence.status === 'sourced') {
        assert.equal(new URL(evidence.source.url).protocol, 'https:');
        assert.ok(evidence.source.name.trim());
        assert.ok(isIsoDate(evidence.checkedAt));
        assert.match(evidence.confidence, /^(high|medium)$/);
        assert.ok(evidence.supports.trim());
      } else {
        unknown.add(stop.id);
        assert.deepEqual(evidence, { status: 'unknown' });
      }
    }
  }
  assert.deepEqual(ids, new Set(Object.keys(VENUE_META)));
  assert.equal(ids.size - unknown.size, 30);
  assert.deepEqual(unknown, new Set([
    'onsen-and-early-night', 'alfama-market-breakfast', 'scooter-to-a-hidden-beach',
    'beach-club-sunset', 'boulangerie-breakfast', 'natural-wine-bar',
  ]));
});
