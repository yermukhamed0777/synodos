import { CITIES, maxDaysFor, SLOTS, type City, type Item, type PlannedDay } from './itineraries';

export const SAVED_PLAN_KEY = 'synodos_saved_plan_v1';

export type SavedPlan = { city: City; days: PlannedDay[]; travellers: number };

type WireFormat = {
  v: number;
  cityId: string;
  days: PlannedDay[];
  travellers: number;
};

/** Serialise only the city id + plan shape, so curated data stays authoritative on load. */
export function serializeSavedPlan(plan: SavedPlan): string {
  const wire: WireFormat = {
    v: 1,
    cityId: plan.city.id,
    days: plan.days,
    travellers: plan.travellers,
  };
  return JSON.stringify(wire);
}

/**
 * Resolve a stored stop to its canonical catalog item, recovering the id.
 * A stable id matches first (so it survives a display-title rename); the title
 * is the legacy fallback for v1 saves that predate ids. Returns undefined when
 * the stop cannot be resolved, so the caller can handle it explicitly rather
 * than silently assigning generic venue metadata.
 */
function resolveToCanonical(
  city: City,
  stored: { id?: unknown; title?: unknown },
): Item | undefined {
  if (typeof stored.id === 'string') {
    const byId = city.items.find((k) => k.id === stored.id);
    if (byId) return byId;
  }
  if (typeof stored.title === 'string') {
    return city.items.find((k) => k.title === stored.title);
  }
  return undefined;
}

/**
 * Reject anything that is not a v1 payload made only of known cities and stops.
 * Each stored stop is resolved to the canonical catalog item (recovering its id);
 * an unresolvable stop rejects the whole restore instead of being given generic
 * venue metadata. The saved itinerary (stop order and day structure) is preserved.
 */
export function parseSavedPlan(raw: string | null): SavedPlan | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<WireFormat>;
    if (value.v !== 1 || typeof value.cityId !== 'string') return null;
    const city = CITIES.find((c) => c.id === value.cityId);
    if (!city || !Array.isArray(value.days)) return null;
    if (value.days.length < 2 || value.days.length > maxDaysFor(city)) return null;
    if (
      typeof value.travellers !== 'number' ||
      !Number.isInteger(value.travellers) ||
      value.travellers < 1 ||
      value.travellers > 4
    ) return null;

    const days: PlannedDay[] = [];
    value.days.forEach((day, i) => {
      if (!day || typeof day !== 'object') throw new Error('bad day');
      const record = day as unknown as Record<string, unknown>;
      if (record.day !== i + 1) throw new Error('bad day number');
      const resolved: PlannedDay = { day: i + 1 } as PlannedDay;
      SLOTS.forEach((slot) => {
        const stored = record[slot] as { id?: unknown; title?: unknown } | undefined;
        if (!stored) throw new Error('bad item');
        const canonical = resolveToCanonical(city, stored);
        if (!canonical) throw new Error('unknown stop');
        (resolved as Record<string, Item>)[slot] = canonical;
      });
      days.push(resolved);
    });

    return { city, days, travellers: value.travellers };
  } catch {
    return null;
  }
}
