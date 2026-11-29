import { CITIES, type Item } from './itineraries';

/**
 * M1-1 — per-stop verification ledger.
 *
 * A stop's evidence is keyed by its stable id (not its display title), so a
 * title rename preserves the link to its metadata and provenance. A provenance
 * record states which facts a source supports and at what confidence. A stop
 * with no source is an explicit "unknown" (never a silent generic fallback),
 * and the city-level dataset check date is never shown as per-stop evidence:
 * the generic fallback in `lib/venue-meta.ts` carries no provenance, and the
 * curated review date is reported only at the dataset level.
 */

/** Confidence in the curated evidence for a stop. */
export type Confidence = 'high' | 'medium' | 'low' | 'unknown';

/** Facts a source can speak to. Price is a USD-equivalent estimate, never verified. */
export type FactKey = 'hours' | 'closure' | 'location' | 'price';

export type Source = {
  /** Human-readable source name. */
  name: string;
  /** URL when a real (primary or secondary) source is known; absent = curated only. */
  url?: string;
  /** Facts this source supports. */
  supports: FactKey[];
};

export type Provenance = {
  /** Confidence in the curated evidence for this stop. */
  confidence: Confidence;
  /** Source of the evidence; at minimum the curated dataset. */
  source: Source;
  /** Optional independent corroboration (e.g. a public reference). */
  corroboration?: Source;
  /** When the evidence was independently checked; absent = not independently checked. */
  checkedAt?: string;
  /** Honest note shown to the user. */
  note: string;
};

export const FACT_LABELS: Record<FactKey, string> = {
  hours: 'opening hours',
  closure: 'closure days',
  location: 'location',
  price: 'price',
};

const CURATED_SOURCE: Source = { name: 'Synodos curated dataset' };
const VENUE_FACTS: FactKey[] = ['hours', 'closure', 'location'];
const LOCATION_ONLY: FactKey[] = ['location'];
const VENUE_NOTE = 'Curated estimate — confirm opening hours, closure days and travel times before booking.';
const ALWAYS_OPEN_NOTE = 'Open 24/7 by nature — no published hours to verify; confirm access before booking.';

/**
 * The per-stop ledger, keyed by stable id. One entry per catalog stop.
 * `provenanceFor` returns an explicit unknown for an id that is not recorded,
 * so a lookup can never silently degrade to a generic value.
 */
export const LEDGER: Record<string, Provenance> = {
  // Tokyo
  'tokyo-tsukiji-market': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'tokyo-meiji-jingu': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'tokyo-kappabashi': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'tokyo-teamlab-planets': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'tokyo-yanaka': { confidence: 'low', source: CURATED_SOURCE, supports: LOCATION_ONLY, note: ALWAYS_OPEN_NOTE },
  'tokyo-shibuya-daikanyama': { confidence: 'low', source: CURATED_SOURCE, supports: LOCATION_ONLY, note: ALWAYS_OPEN_NOTE },
  'tokyo-yakitori-shinjuku': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'tokyo-golden-gai': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'tokyo-onsen': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },

  // Lisbon
  'lisbon-miradouro-graca': { confidence: 'low', source: CURATED_SOURCE, supports: LOCATION_ONLY, note: ALWAYS_OPEN_NOTE },
  'lisbon-alfama-market': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'lisbon-lx-factory': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'lisbon-belem-river': {
    confidence: 'low',
    source: CURATED_SOURCE,
    supports: VENUE_FACTS,
    corroboration: { name: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Jer%C3%B3nimos_Monastery', supports: ['location'] },
    note: 'Location corroborated by Wikipedia; hours and closure are curated estimates — confirm before booking.',
  },
  'lisbon-sintra': {
    confidence: 'low',
    source: CURATED_SOURCE,
    supports: VENUE_FACTS,
    corroboration: { name: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Quinta_da_Regaleira', supports: ['location'] },
    note: 'Location corroborated by Wikipedia; hours and closure are curated estimates — confirm before booking.',
  },
  'lisbon-time-out-market': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'lisbon-fado-mouraria': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'lisbon-bairro-alto': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'lisbon-cais-sodre': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },

  // Bali
  'bali-tegallalang': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'bali-ubud-market': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'bali-sunrise-surf': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'bali-temple-blessing': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'bali-hidden-beach': { confidence: 'low', source: CURATED_SOURCE, supports: LOCATION_ONLY, note: ALWAYS_OPEN_NOTE },
  'bali-canggu-cafe': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'bali-jimbaran': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'bali-kecak-uluwatu': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'bali-beach-club': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },

  // Paris
  'paris-boulangerie': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'paris-marche-aligre': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'paris-montmartre': { confidence: 'low', source: CURATED_SOURCE, supports: LOCATION_ONLY, note: ALWAYS_OPEN_NOTE },
  'paris-museum': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'paris-seine-ile': { confidence: 'low', source: CURATED_SOURCE, supports: LOCATION_ONLY, note: ALWAYS_OPEN_NOTE },
  'paris-marais': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'paris-natural-wine': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
  'paris-canal-saint-martin': { confidence: 'low', source: CURATED_SOURCE, supports: LOCATION_ONLY, note: ALWAYS_OPEN_NOTE },
  'paris-jazz-saint-germain': { confidence: 'low', source: CURATED_SOURCE, supports: VENUE_FACTS, note: VENUE_NOTE },
};

/**
 * The explicit unknown: returned when a stop has no ledger entry. This is never
 * a generic venue-metadata fallback — it is a distinct, honest "unknown" state.
 */
export const UNKNOWN_PROVENANCE: Provenance = {
  confidence: 'unknown',
  source: CURATED_SOURCE,
  supports: [],
  note: 'No source recorded for this stop — not independently verified.',
};

/** Resolve a stop's provenance by its id. Never degrades to a generic value. */
export function provenanceFor(item: { id: string }): Provenance {
  return LEDGER[item.id] ?? UNKNOWN_PROVENANCE;
}

/** True when the stop has a real (non-unknown) provenance record. */
export function isVerified(p: Provenance): boolean {
  return p.confidence !== 'unknown';
}

export function confidenceLabel(c: Confidence): string {
  return { high: 'High', medium: 'Medium', low: 'Low', unknown: 'Unknown' }[c];
}

/** Whether a given fact is supported by the stop's provenance. */
export function supportsFact(p: Provenance, fact: FactKey): boolean {
  return p.source.supports.includes(fact);
}

/** True when a fact has no evidence — the UI must render an explicit unknown. */
export function factUnknown(p: Provenance, fact: FactKey): boolean {
  return !supportsFact(p, fact);
}

/** Look up a catalog item by its stable id, across every city. */
export function findStopById(id: string): Item | undefined {
  for (const city of CITIES) {
    const found = city.items.find((i) => i.id === id);
    if (found) return found;
  }
  return undefined;
}
