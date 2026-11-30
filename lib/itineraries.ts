import { getVenueMeta, type VenueId } from './venue-meta';
import { validateDay } from './feasibility';

export type Slot = 'morning' | 'afternoon' | 'evening';

export type Interest = 'food' | 'culture' | 'nature' | 'nightlife' | 'shopping' | 'relax';

export type Item = {
  id: VenueId;
  title: string;
  detail: string;
  slot: Slot;
  tags: Interest[];
  /** USD-equivalent estimate, not a local-currency price. No FX conversion is performed. */
  price: number;
};

export type City = {
  id: string;
  name: string;
  country: string;
  tagline: string;
  /** Typical on-ground spend per person per day, in USD-equivalent. */
  dailyBudget: number;
  items: Item[];
};

export type BudgetLine = { label: string; low: number; high: number; share: number };

export type Handoff = { label: string; href: string; note: string };

export const INTERESTS: { id: Interest; label: string }[] = [
  { id: 'food', label: 'Food' },
  { id: 'culture', label: 'Culture' },
  { id: 'nature', label: 'Nature' },
  { id: 'nightlife', label: 'Nightlife' },
  { id: 'shopping', label: 'Shopping' },
  { id: 'relax', label: 'Slow travel' },
];

export const CITIES: City[] = [
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    tagline: 'Neon calm, old temples, late-night noodles.',
    dailyBudget: 145,
    items: [
      { id: 'tsukiji-outer-market-breakfast', title: 'Tsukiji outer market breakfast', detail: 'Tamago skewers, uni and a standing counter coffee before the crowds.', slot: 'morning', tags: ['food', 'culture'], price: 18 },
      { id: 'meiji-jingu-forest-walk', title: 'Meiji Jingu forest walk', detail: 'Cedar avenue into the shrine, then a quiet loop through Yoyogi Park.', slot: 'morning', tags: ['nature', 'culture', 'relax'], price: 0 },
      { id: 'kappabashi-kitchen-street', title: 'Kappabashi kitchen street', detail: 'Knives, ceramics and the sample-food shops of Asakusa.', slot: 'morning', tags: ['shopping', 'culture'], price: 5 },
      { id: 'teamlab-planets', title: 'TeamLab Planets', detail: 'Barefoot digital rooms; book the first slot to avoid queues.', slot: 'afternoon', tags: ['culture'], price: 26 },
      { id: 'yanaka-backstreets', title: 'Yanaka backstreets', detail: 'Low-rise Tokyo, tiny galleries and a cemetery lined with cherry trees.', slot: 'afternoon', tags: ['culture', 'relax'], price: 0 },
      { id: 'shibuya-to-daikanyama-walk', title: 'Shibuya to Daikanyama walk', detail: 'Crossing, then side streets downhill into bookshops and coffee.', slot: 'afternoon', tags: ['shopping', 'food'], price: 8 },
      { id: 'yakitori-alley-shinjuku', title: 'Yakitori alley, Shinjuku', detail: 'Six-seat counters under the tracks; order by skewer.', slot: 'evening', tags: ['food', 'nightlife'], price: 32 },
      { id: 'golden-gai-bar-hop', title: 'Golden Gai bar hop', detail: 'Two or three tiny bars, one drink each, talk to the owner.', slot: 'evening', tags: ['nightlife', 'food'], price: 28 },
      { id: 'onsen-and-early-night', title: 'Onsen and early night', detail: 'A neighbourhood sento, then convenience-store desserts in the room.', slot: 'evening', tags: ['relax', 'culture'], price: 12 },
    ],
  },
  {
    id: 'lisbon',
    name: 'Lisbon',
    country: 'Portugal',
    tagline: 'Tiled hills, Atlantic light, custard tarts.',
    dailyBudget: 105,
    items: [
      { id: 'miradouro-da-graca-sunrise', title: 'Miradouro da Graça sunrise', detail: 'The city before the tour groups, with a coffee from the kiosk.', slot: 'morning', tags: ['relax', 'culture'], price: 3 },
      { id: 'alfama-market-breakfast', title: 'Alfama market breakfast', detail: 'Pastéis de nata and a galão in a tiled corner café.', slot: 'morning', tags: ['food', 'culture'], price: 7 },
      { id: 'lx-factory-browse', title: 'LX Factory browse', detail: 'Bookshops, print studios and rooftop views under the bridge.', slot: 'morning', tags: ['shopping', 'culture'], price: 0 },
      { id: 'belem-and-the-river', title: 'Belém and the river', detail: 'Jerónimos cloisters, then walk the waterfront to the tower.', slot: 'afternoon', tags: ['culture', 'nature'], price: 12 },
      { id: 'sintra-day-trip', title: 'Sintra day trip', detail: 'Train out, Quinta da Regaleira wells, back before dinner.', slot: 'afternoon', tags: ['nature', 'culture'], price: 28 },
      { id: 'time-out-market-tasting', title: 'Time Out Market tasting', detail: 'One small plate from three different counters.', slot: 'afternoon', tags: ['food'], price: 22 },
      { id: 'fado-in-mouraria', title: 'Fado in Mouraria', detail: 'A small room, two singers, no amplification.', slot: 'evening', tags: ['culture', 'nightlife'], price: 25 },
      { id: 'bairro-alto-rooftop', title: 'Bairro Alto rooftop', detail: 'Sunset over the Tagus, then bar-hop downhill.', slot: 'evening', tags: ['nightlife', 'relax'], price: 18 },
      { id: 'cais-do-sodre-seafood', title: 'Cais do Sodré seafood', detail: 'Grilled sardines and vinho verde at a standing counter.', slot: 'evening', tags: ['food'], price: 24 },
    ],
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    tagline: 'Rice terraces, reef breaks, long slow afternoons.',
    dailyBudget: 78,
    items: [
      { id: 'tegallalang-terrace-walk', title: 'Tegallalang terrace walk', detail: 'Start at 7am, walk the ridge path before the heat and buses.', slot: 'morning', tags: ['nature', 'relax'], price: 6 },
      { id: 'ubud-morning-market', title: 'Ubud morning market', detail: 'Fruit, incense and offerings; breakfast at a warung nearby.', slot: 'morning', tags: ['food', 'culture'], price: 5 },
      { id: 'sunrise-surf-lesson', title: 'Sunrise surf lesson', detail: 'Soft-top and a local instructor at Batu Bolong.', slot: 'morning', tags: ['nature', 'relax'], price: 22 },
      { id: 'temple-and-water-blessing', title: 'Temple and water blessing', detail: 'Tirta Empul with a guide who explains the ritual properly.', slot: 'afternoon', tags: ['culture', 'relax'], price: 15 },
      { id: 'scooter-to-a-hidden-beach', title: 'Scooter to a hidden beach', detail: 'South coast limestone coves; go early and carry water.', slot: 'afternoon', tags: ['nature'], price: 10 },
      { id: 'canggu-cafe-afternoon', title: 'Canggu café afternoon', detail: 'Work, read, swim; the point is to do very little.', slot: 'afternoon', tags: ['relax', 'food'], price: 12 },
      { id: 'jimbaran-seafood-grill', title: 'Jimbaran seafood grill', detail: 'Tables on the sand, snapper and sambal, bare feet.', slot: 'evening', tags: ['food'], price: 26 },
      { id: 'kecak-dance-at-uluwatu', title: 'Kecak dance at Uluwatu', detail: 'Cliff temple at sunset, then dinner on the way back.', slot: 'evening', tags: ['culture'], price: 18 },
      { id: 'beach-club-sunset', title: 'Beach club sunset', detail: 'One drink, a lounger and the indian ocean going dark.', slot: 'evening', tags: ['nightlife', 'relax'], price: 20 },
    ],
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    tagline: 'Bakery mornings, long walks, one perfect museum.',
    dailyBudget: 165,
    items: [
      { id: 'boulangerie-breakfast', title: 'Boulangerie breakfast', detail: 'Croissant, pain au chocolat, a bench in a small square.', slot: 'morning', tags: ['food', 'relax'], price: 8 },
      { id: 'marche-daligre', title: 'Marché d’Aligre', detail: 'Cheese, olives and a coffee among the market stalls.', slot: 'morning', tags: ['food', 'culture'], price: 10 },
      { id: 'montmartre-before-crowds', title: 'Montmartre before crowds', detail: 'Up the side streets, down through the vineyard.', slot: 'morning', tags: ['culture', 'relax'], price: 0 },
      { id: 'one-museum-properly', title: 'One museum, properly', detail: 'Pick Orsay or l’Orangerie; two hours, one wing, no rush.', slot: 'afternoon', tags: ['culture'], price: 16 },
      { id: 'seine-walk-to-ile-saint-louis', title: 'Seine walk to Île Saint-Louis', detail: 'Booksellers, bridges, an ice cream on the way.', slot: 'afternoon', tags: ['relax', 'culture'], price: 5 },
      { id: 'le-marais-browsing', title: 'Le Marais browsing', detail: 'Vintage, concept stores and a falafel stop.', slot: 'afternoon', tags: ['shopping', 'food'], price: 14 },
      { id: 'natural-wine-bar', title: 'Natural wine bar', detail: 'A small list, a plate of comté, no reservation needed early.', slot: 'evening', tags: ['food', 'nightlife'], price: 30 },
      { id: 'canal-saint-martin-picnic', title: 'Canal Saint-Martin picnic', detail: 'Bread, cheese and a bottle from the corner shop.', slot: 'evening', tags: ['relax', 'food'], price: 18 },
      { id: 'jazz-cellar-in-saint-germain', title: 'Jazz cellar in Saint-Germain', detail: 'Tight room, late set, one drink minimum.', slot: 'evening', tags: ['nightlife', 'culture'], price: 24 },
    ],
  },
];

export type PlannedDay = {
  day: number;
  morning: Item;
  afternoon: Item;
  evening: Item;
};

export const SLOTS: Slot[] = ['morning', 'afternoon', 'evening'];

function closedOn(item: Item, date: string | undefined): boolean {
  if (!date) return false;
  const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
  return getVenueMeta(item.id).closedDays.includes(weekday);
}

function dayDate(startDate: string | undefined, index: number): string | undefined {
  if (!startDate) return undefined;
  const d = new Date(`${startDate}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + index);
  return d.toISOString().slice(0, 10);
}

const SLOT_START_MINUTES: Record<Slot, number> = { morning: 8 * 60, afternoon: 13 * 60, evening: 18 * 60 };

function minutes(value: string) {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
}

/** Can this stop fit its slot at all, using curated hours and visit length? */
function fitsSlot(item: Item, slot: Slot): boolean {
  const meta = getVenueMeta(item.id);
  const open = minutes(meta.open);
  const rawClose = minutes(meta.close);
  const close = rawClose <= open ? rawClose + 1440 : rawClose;
  const start = Math.max(SLOT_START_MINUTES[slot], open);
  if (meta.lastEntry && start > minutes(meta.lastEntry)) return false;
  return start + meta.duration <= close;
}

/**
 * The curated dataset holds a finite number of distinct stops per slot.
 * Trip length is clamped to that number rather than inventing data or
 * silently repeating a stop on a longer trip.
 */
export function maxDaysFor(city: City): number {
  return Math.min(
    ...SLOTS.map((slot) => city.items.filter((i) => i.slot === slot && fitsSlot(i, slot)).length)
  );
}

export type BuildResult = {
  days: PlannedDay[];
  /** Requested days that could not be filled from curated, open stops. */
  limited: boolean;
};

export function buildItineraryWithStatus(
  city: City,
  nights: number,
  interests: Interest[],
  startDate?: string
): BuildResult {
  const score = (item: Item) => item.tags.filter((t) => interests.includes(t)).length;
  const used = new Set<string>();
  const total = Math.max(0, Math.min(nights, maxDaysFor(city)));
  const dates = Array.from({ length: total }, (_, d) => dayDate(startDate, d));
  const picksByDay = Array.from(
    { length: total },
    () => ({}) as Record<Slot, Item>
  );
  let limited = false;

  SLOTS.forEach((slot) => {
    const items = city.items.filter((i) => i.slot === slot);
    const openDayCount = (item: Item) => dates.filter((date) => !date || !closedOn(item, date)).length;

    // Fill the most constrained date first, with the most constrained stop,
    // so a stop that is closed on Sunday is not forced onto Sunday.
    const dateOrder = dates
      .map((date, d) => ({
        d,
        choices: items.filter((i) => !closedOn(i, date) && fitsSlot(i, slot)).length,
      }))
      .sort((a, b) => a.choices - b.choices || a.d - b.d);

    dateOrder.forEach(({ d }) => {
      const date = dates[d];
      const available = items.filter((i) => !used.has(i.title));
      const open = available.filter((i) => !closedOn(i, date) && fitsSlot(i, slot));
      if (!open.length) {
        limited = true;
        return;
      }
      const chosen = [...open].sort(
        (a, b) => openDayCount(a) - openDayCount(b) || score(b) - score(a) || a.price - b.price
      )[0];
      used.add(chosen.title);
      picksByDay[d][slot] = chosen;
    });
  });

  // Only complete days are published. A partially filled day would force a
  // closed stop into the plan, which is exactly the fabrication we avoid.
  const complete = picksByDay.filter((picks) => SLOTS.every((slot) => picks[slot]));
  return {
    days: complete.map((picks, i) => ({ day: i + 1, ...picks })),
    limited: limited || complete.length < total,
  };
}

/** Backward-compatible wrapper returning only the built days. */
export function buildItinerary(
  city: City,
  nights: number,
  interests: Interest[],
  startDate?: string
): PlannedDay[] {
  return buildItineraryWithStatus(city, nights, interests, startDate).days;
}

export type RebuildResult = {
  days: PlannedDay[];
  changed: boolean;
  /** A slot had no open, unused alternative on that date, so it was left alone. */
  limited: boolean;
};

/**
 * Rebuild a single day while keeping every other day untouched.
 * A stop that is closed on that date is never substituted: the curated set is
 * finite, and inventing a replacement would be a false claim. `limited` tells
 * the UI to say so instead of silently showing an impossible plan.
 */
export function rebuildDayWithStatus(
  city: City,
  currentDays: PlannedDay[],
  index: number,
  interests: Interest[],
  startDate?: string
): RebuildResult {
  if (index < 0 || index >= currentDays.length)
    return { days: currentDays, changed: false, limited: false };
  const score = (item: Item) => item.tags.filter((t) => interests.includes(t)).length;
  // Deep-ish copy so the caller's state is never mutated.
  const days = currentDays.map((d) => ({ ...d }));
  const date = dayDate(startDate, index);
  let changed = false;
  let limited = false;

  SLOTS.forEach((slot) => {
    const current = days[index][slot];
    const open = city.items
      .filter((i) => i.slot === slot && i.title !== current.title)
      .filter((i) => !closedOn(i, date) && fitsSlot(i, slot));
    if (!open.length) {
      limited = true;
      return;
    }
    const candidates = open.sort((a, b) => score(b) - score(a) || a.price - b.price);
    const pick = candidates[0];

    // If the preferred stop already sits on another day, swap it with this
    // day's current stop. No stop is duplicated and no day is lost — the rest
    // of the trip is rebalanced rather than discarded. A swap that would put
    // the current stop on a closed day is rejected.
    let placed = !days.some(
      (d, di) => di !== index && SLOTS.some((s) => d[s].title === pick.title)
    );
    for (let di = 0; di < days.length && !placed; di += 1) {
      if (di === index) continue;
      for (const s of SLOTS) {
        if (
          days[di][s].title === pick.title &&
          !closedOn(current, dayDate(startDate, di)) &&
          fitsSlot(current, s)
        ) {
          days[di][s] = current;
          placed = true;
          break;
        }
      }
    }
    if (placed) {
      days[index][slot] = pick;
      changed = true;
    } else {
      limited = true;
    }
  });

  return { days, changed, limited };
}

/** Backward-compatible wrapper returning only the rebuilt days. */
export function rebuildDay(
  city: City,
  currentDays: PlannedDay[],
  index: number,
  interests: Interest[],
  startDate?: string
): PlannedDay[] {
  return rebuildDayWithStatus(city, currentDays, index, interests, startDate).days;
}

/** Replace one unavailable stop using the trip's calendar date and curated timings. */
export function replaceStop(
  city: City, days: PlannedDay[], index: number, slot: Slot, interests: Interest[], startDate: string
) {
  const current = days[index];
  const date = Number.isInteger(index) && current ? dayDate(startDate, index) : undefined;
  if (!date) return null;

  const used = new Set(days.flatMap((day) => SLOTS.map((key) => day[key].id)));
  const score = (item: Item) => item.tags.filter((tag) => interests.includes(tag)).length;
  const candidates = city.items
    .filter((item) => item.slot === slot && !used.has(item.id) && fitsSlot(item, slot))
    .sort((a, b) => score(b) - score(a) || a.price - b.price);
  for (const item of candidates) {
    const revised = { ...current, [slot]: item };
    if (validateDay(revised, date).feasible) {
      return {
        days: days.map((day, i) => i === index ? revised : day),
        previous: current[slot],
        replacement: item,
      };
    }
  }
  return null;
}

export function estimateBudget(city: City, days: number, travellers: number) {
  const low = Math.round(city.dailyBudget * days * travellers * 0.8);
  const high = Math.round(city.dailyBudget * days * travellers * 1.35);
  // dailyBudget is USD-equivalent, so the aggregate is shown in USD rather than
  // mislabelling it in the city's local currency.
  return { low, high, currency: 'USD' };
}

const SHARES: { label: string; share: number }[] = [
  { label: 'Stay', share: 0.45 },
  { label: 'Food', share: 0.25 },
  { label: 'Activities', share: 0.2 },
  { label: 'Local transport', share: 0.1 },
];

export function budgetBreakdown(city: City, days: number, travellers: number): BudgetLine[] {
  const { low, high } = estimateBudget(city, days, travellers);
  return SHARES.map((s) => ({
    label: s.label,
    share: s.share,
    low: Math.round(low * s.share),
    high: Math.round(high * s.share),
  }));
}

export function mapLink(city: City, item: Item) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.title}, ${city.name}`)}`;
}

export function handoffLinks(city: City): Handoff[] {
  const q = encodeURIComponent(city.name);
  return [
    {
      label: 'Compare flights',
      href: `https://www.google.com/travel/flights?q=${encodeURIComponent(`Flights to ${city.name}`)}`,
      note: 'Google Flights search',
    },
    {
      label: 'Find stays',
      href: `https://www.booking.com/searchresults.html?ss=${q}`,
      note: 'Booking.com search',
    },
    {
      label: 'Activities',
      href: `https://www.getyourguide.com/s/?q=${q}`,
      note: 'GetYourGuide search',
    },
    {
      label: 'City map',
      href: `https://www.google.com/maps/search/?api=1&query=${q}`,
      note: 'Google Maps',
    },
  ];
}

export function itineraryToMarkdown(city: City, days: PlannedDay[], travellers: number) {
  const lines = [
    `# Synodos — ${city.name}, ${city.country}`,
    `${days.length} days · ${travellers} traveller${travellers > 1 ? 's' : ''}`,
    '',
  ];
  days.forEach((d) => {
    lines.push(`## Day ${d.day}`);
    lines.push(`- Morning: ${d.morning.title} — ${d.morning.detail}`);
    lines.push(`- Afternoon: ${d.afternoon.title} — ${d.afternoon.detail}`);
    lines.push(`- Evening: ${d.evening.title} — ${d.evening.detail}`);
    lines.push('');
  });
  lines.push('Draft plan generated by the Synodos prototype. Verify opening hours and prices before booking.');
  return lines.join('\n');
}
