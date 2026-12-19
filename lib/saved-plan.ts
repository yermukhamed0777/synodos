import { CITIES, maxDaysFor, type City, type PlannedDay, type Slot } from './itineraries';
import { getVenueMeta, type VenueId } from './venue-meta';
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

// The alternate ledger used city-prefixed IDs under the same v1 storage key.
// Translate on read so future saves use current catalog IDs.
const ledgerIds = new Map<string, VenueId>([
  ['tokyo-tsukiji-market', 'tsukiji-outer-market-breakfast'],
  ['tokyo-meiji-jingu', 'meiji-jingu-forest-walk'],
  ['tokyo-kappabashi', 'kappabashi-kitchen-street'],
  ['tokyo-teamlab-planets', 'teamlab-planets'],
  ['tokyo-yanaka', 'yanaka-backstreets'],
  ['tokyo-shibuya-daikanyama', 'shibuya-to-daikanyama-walk'],
  ['tokyo-yakitori-shinjuku', 'yakitori-alley-shinjuku'],
  ['tokyo-golden-gai', 'golden-gai-bar-hop'],
  ['tokyo-onsen', 'onsen-and-early-night'],
  ['lisbon-miradouro-graca', 'miradouro-da-graca-sunrise'],
  ['lisbon-alfama-market', 'alfama-market-breakfast'],
  ['lisbon-lx-factory', 'lx-factory-browse'],
  ['lisbon-belem-river', 'belem-and-the-river'],
  ['lisbon-sintra', 'sintra-day-trip'],
  ['lisbon-time-out-market', 'time-out-market-tasting'],
  ['lisbon-fado-mouraria', 'fado-in-mouraria'],
  ['lisbon-bairro-alto', 'bairro-alto-rooftop'],
  ['lisbon-cais-sodre', 'cais-do-sodre-seafood'],
  ['bali-tegallalang', 'tegallalang-terrace-walk'],
  ['bali-ubud-market', 'ubud-morning-market'],
  ['bali-sunrise-surf', 'sunrise-surf-lesson'],
  ['bali-temple-blessing', 'temple-and-water-blessing'],
  ['bali-hidden-beach', 'scooter-to-a-hidden-beach'],
  ['bali-canggu-cafe', 'canggu-cafe-afternoon'],
  ['bali-jimbaran', 'jimbaran-seafood-grill'],
  ['bali-kecak-uluwatu', 'kecak-dance-at-uluwatu'],
  ['bali-beach-club', 'beach-club-sunset'],
  ['paris-boulangerie', 'boulangerie-breakfast'],
  ['paris-marche-aligre', 'marche-daligre'],
  ['paris-montmartre', 'montmartre-before-crowds'],
  ['paris-museum', 'one-museum-properly'],
  ['paris-seine-ile', 'seine-walk-to-ile-saint-louis'],
  ['paris-marais', 'le-marais-browsing'],
  ['paris-natural-wine', 'natural-wine-bar'],
  ['paris-canal-saint-martin', 'canal-saint-martin-picnic'],
  ['paris-jazz-saint-germain', 'jazz-cellar-in-saint-germain'],
]);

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
        if (!item || typeof item !== 'object') throw new Error('bad item');
        if (item.id !== undefined && typeof item.id !== 'string') throw new Error('bad stop ID');
        const id = item.id === undefined ? undefined : ledgerIds.get(item.id) ?? item.id;
        const known = city.items.find((entry) =>
          entry.slot === slot &&
          (id !== undefined
            ? entry.id === id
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
