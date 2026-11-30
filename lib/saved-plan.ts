import { CITIES, maxDaysFor, type City, type PlannedDay, type Slot } from './itineraries';
import { getVenueMeta } from './venue-meta';
import { isIsoDate } from './planner-input';

export const SAVED_PLAN_KEY = 'synodos_saved_plan_v1';

export type SavedPlan = { city: City; days: PlannedDay[]; travellers: number; startDate?: string };

type WireFormat = {
  v: number;
  cityId: string;
  days: PlannedDay[];
  travellers: number;
  startDate?: string;
};

/** Serialise only the city id + plan shape, so curated data stays authoritative on load. */
export function serializeSavedPlan(plan: SavedPlan): string {
  const wire: WireFormat = {
    v: 1,
    cityId: plan.city.id,
    days: plan.days,
    travellers: plan.travellers,
    startDate: plan.startDate,
  };
  return JSON.stringify(wire);
}

/** Restore the saved order with current catalog objects, including pre-ID v1 saves. */
export function parseSavedPlan(raw: string | null): SavedPlan | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<WireFormat>;
    if (value.v !== 1 || typeof value.cityId !== 'string') return null;
    if (value.startDate !== undefined && !isIsoDate(value.startDate)) return null;
    const city = CITIES.find((c) => c.id === value.cityId);
    if (!city || !Array.isArray(value.days)) return null;
    if (value.days.length < 2 || value.days.length > maxDaysFor(city)) return null;
    if (
      typeof value.travellers !== 'number' ||
      !Number.isInteger(value.travellers) ||
      value.travellers < 1 ||
      value.travellers > 4
    ) return null;

    const days = value.days.map((day, i): PlannedDay => {
      if (!day || typeof day !== 'object') throw new Error('bad day');
      const record = day as unknown as Record<string, unknown>;
      if (record.day !== i + 1) throw new Error('bad day number');
      const resolve = (slot: Slot) => {
        const item = record[slot] as { id?: unknown; title?: unknown } | undefined;
        if (!item) throw new Error('bad item');
        const known = city.items.find((entry) =>
          entry.slot === slot &&
          (item.id !== undefined
            ? entry.id === item.id
            : entry.title === item.title || getVenueMeta(entry.id).legacyTitle === item.title)
        );
        if (!known) throw new Error('unknown stop');
        return known;
      };
      return { day: i + 1, morning: resolve('morning'), afternoon: resolve('afternoon'), evening: resolve('evening') };
    });

    return { city, days, travellers: value.travellers, startDate: value.startDate };
  } catch {
    return null;
  }
}
