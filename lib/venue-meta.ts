export type VenueMeta = {
  /** Original v1 save title. Keep this when editing the display title. */
  legacyTitle: string;
  lat: number;
  lng: number;
  /** Typical visit length in minutes. */
  duration: number;
  /** Local opening time, HH:MM. */
  open: string;
  /** Local closing time, HH:MM. */
  close: string;
  /** 0 = Sunday … 6 = Saturday. */
  closedDays: number[];
  /** Optional last entry time, HH:MM. */
  lastEntry?: string;
};

// Curated scheduling inputs. Source claims are recorded separately below.
export const VENUE_META = {
  // Tokyo
  'tsukiji-outer-market-breakfast': { legacyTitle: 'Tsukiji outer market breakfast', lat: 35.6655, lng: 139.7708, duration: 90, open: '06:00', close: '13:00', closedDays: [0] },
  'meiji-jingu-forest-walk': { legacyTitle: 'Meiji Jingu forest walk', lat: 35.6764, lng: 139.6993, duration: 90, open: '06:40', close: '17:00', closedDays: [] },
  'kappabashi-kitchen-street': { legacyTitle: 'Kappabashi kitchen street', lat: 35.7148, lng: 139.7869, duration: 75, open: '09:00', close: '17:00', closedDays: [0] },
  'teamlab-planets': { legacyTitle: 'TeamLab Planets', lat: 35.6491, lng: 139.79, duration: 120, open: '09:00', close: '22:00', closedDays: [], lastEntry: '21:00' },
  'yanaka-backstreets': { legacyTitle: 'Yanaka backstreets', lat: 35.7275, lng: 139.766, duration: 120, open: '00:00', close: '23:59', closedDays: [] },
  'shibuya-to-daikanyama-walk': { legacyTitle: 'Shibuya to Daikanyama walk', lat: 35.658, lng: 139.7016, duration: 120, open: '00:00', close: '23:59', closedDays: [] },
  'yakitori-alley-shinjuku': { legacyTitle: 'Yakitori alley, Shinjuku', lat: 35.6938, lng: 139.7034, duration: 90, open: '17:00', close: '23:30', closedDays: [0] },
  'golden-gai-bar-hop': { legacyTitle: 'Golden Gai bar hop', lat: 35.6938, lng: 139.7034, duration: 120, open: '19:00', close: '02:00', closedDays: [] },
  'onsen-and-early-night': { legacyTitle: 'Onsen and early night', lat: 35.7148, lng: 139.7967, duration: 90, open: '10:00', close: '23:00', closedDays: [] },

  // Lisbon
  'miradouro-da-graca-sunrise': { legacyTitle: 'Miradouro da Graça sunrise', lat: 38.7167, lng: -9.131, duration: 45, open: '00:00', close: '23:59', closedDays: [] },
  'alfama-market-breakfast': { legacyTitle: 'Alfama market breakfast', lat: 38.711, lng: -9.13, duration: 60, open: '07:00', close: '14:00', closedDays: [0] },
  'lx-factory-browse': { legacyTitle: 'LX Factory browse', lat: 38.7033, lng: -9.1786, duration: 90, open: '10:00', close: '20:00', closedDays: [1] },
  'belem-and-the-river': { legacyTitle: 'Belém and the river', lat: 38.6979, lng: -9.2063, duration: 150, open: '10:00', close: '18:00', closedDays: [1] },
  'sintra-day-trip': { legacyTitle: 'Sintra day trip', lat: 38.797, lng: -9.387, duration: 300, open: '09:00', close: '18:00', closedDays: [] },
  'time-out-market-tasting': { legacyTitle: 'Time Out Market tasting', lat: 38.7069, lng: -9.1458, duration: 90, open: '10:00', close: '23:00', closedDays: [] },
  'fado-in-mouraria': { legacyTitle: 'Fado in Mouraria', lat: 38.7139, lng: -9.135, duration: 90, open: '20:00', close: '01:00', closedDays: [1] },
  'bairro-alto-rooftop': { legacyTitle: 'Bairro Alto rooftop', lat: 38.7128, lng: -9.1454, duration: 120, open: '17:00', close: '00:00', closedDays: [] },
  'cais-do-sodre-seafood': { legacyTitle: 'Cais do Sodré seafood', lat: 38.7069, lng: -9.1458, duration: 90, open: '12:00', close: '23:00', closedDays: [1] },

  // Bali
  'tegallalang-terrace-walk': { legacyTitle: 'Tegallalang terrace walk', lat: -8.4312, lng: 115.279, duration: 120, open: '06:00', close: '18:00', closedDays: [] },
  'ubud-morning-market': { legacyTitle: 'Ubud morning market', lat: -8.5069, lng: 115.2625, duration: 75, open: '06:00', close: '18:00', closedDays: [] },
  'sunrise-surf-lesson': { legacyTitle: 'Sunrise surf lesson', lat: -8.6553, lng: 115.129, duration: 120, open: '06:00', close: '10:00', closedDays: [] },
  'temple-and-water-blessing': { legacyTitle: 'Temple and water blessing', lat: -8.4156, lng: 115.3153, duration: 120, open: '08:00', close: '18:00', closedDays: [] },
  'scooter-to-a-hidden-beach': { legacyTitle: 'Scooter to a hidden beach', lat: -8.79, lng: 115.13, duration: 180, open: '00:00', close: '23:59', closedDays: [] },
  'canggu-cafe-afternoon': { legacyTitle: 'Canggu café afternoon', lat: -8.6478, lng: 115.1385, duration: 120, open: '07:00', close: '22:00', closedDays: [] },
  'jimbaran-seafood-grill': { legacyTitle: 'Jimbaran seafood grill', lat: -8.7906, lng: 115.165, duration: 120, open: '17:00', close: '23:00', closedDays: [] },
  'kecak-dance-at-uluwatu': { legacyTitle: 'Kecak dance at Uluwatu', lat: -8.8291, lng: 115.0849, duration: 90, open: '17:00', close: '19:00', closedDays: [] },
  'beach-club-sunset': { legacyTitle: 'Beach club sunset', lat: -8.69, lng: 115.16, duration: 180, open: '10:00', close: '00:00', closedDays: [] },

  // Paris
  'boulangerie-breakfast': { legacyTitle: 'Boulangerie breakfast', lat: 48.8566, lng: 2.3522, duration: 45, open: '07:00', close: '14:00', closedDays: [1] },
  'marche-daligre': { legacyTitle: 'Marché d’Aligre', lat: 48.8496, lng: 2.378, duration: 60, open: '07:30', close: '13:30', closedDays: [1] },
  'montmartre-before-crowds': { legacyTitle: 'Montmartre before crowds', lat: 48.8867, lng: 2.3431, duration: 120, open: '00:00', close: '23:59', closedDays: [] },
  'one-museum-properly': { legacyTitle: 'One museum, properly', lat: 48.86, lng: 2.3266, duration: 150, open: '09:30', close: '18:00', closedDays: [1], lastEntry: '17:00' },
  'seine-walk-to-ile-saint-louis': { legacyTitle: 'Seine walk to Île Saint-Louis', lat: 48.8515, lng: 2.356, duration: 120, open: '00:00', close: '23:59', closedDays: [] },
  'le-marais-browsing': { legacyTitle: 'Le Marais browsing', lat: 48.859, lng: 2.362, duration: 120, open: '10:00', close: '20:00', closedDays: [0] },
  'natural-wine-bar': { legacyTitle: 'Natural wine bar', lat: 48.865, lng: 2.37, duration: 90, open: '17:00', close: '00:00', closedDays: [0, 1] },
  'canal-saint-martin-picnic': { legacyTitle: 'Canal Saint-Martin picnic', lat: 48.871, lng: 2.365, duration: 120, open: '00:00', close: '23:59', closedDays: [] },
  'jazz-cellar-in-saint-germain': { legacyTitle: 'Jazz cellar in Saint-Germain', lat: 48.854, lng: 2.334, duration: 120, open: '20:00', close: '02:00', closedDays: [] },
} satisfies Record<string, VenueMeta>;

export type VenueId = keyof typeof VENUE_META;

export function getVenueMeta(id: VenueId): VenueMeta {
  return VENUE_META[id];
}

type SourceEvidence = {
  status: 'sourced';
  source: { name: string; url: string };
  checkedAt: string;
  confidence: 'high' | 'medium';
  supports: string;
};

export type StopEvidence = SourceEvidence | { status: 'unknown' };

// Confidence applies to the stated claim. Times and costs in the planner are estimates.
const SOURCES: Partial<Record<VenueId, SourceEvidence>> = {
  'tsukiji-outer-market-breakfast': {
    status: 'sourced',
    source: { name: 'GO TOKYO', url: 'https://www.gotokyo.org/en/spot/65/' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Confirms the market and its food stalls. Individual stall hours vary.',
  },
  'meiji-jingu-forest-walk': {
    status: 'sourced',
    source: { name: 'Meiji Jingu', url: 'https://www.meijijingu.or.jp/en/visit/' },
    checkedAt: '2026-11-29', confidence: 'high',
    supports: 'Confirms daily shrine access and seasonally changing gate hours.',
  },
  'teamlab-planets': {
    status: 'sourced',
    source: { name: 'teamLab', url: 'https://art.team-lab.cn/en/e/planets/' },
    checkedAt: '2026-11-29', confidence: 'high',
    supports: 'Confirms the museum in Toyosu. Check the operator’s calendar for your visit date.',
  },
  'belem-and-the-river': {
    status: 'sourced',
    source: { name: 'Visit Lisboa', url: 'https://www.visitlisboa.com/en/places/jeronimos-monastery' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Lists Monday as closed for Jerónimos Monastery. The schedule refers to the monastery.',
  },
  'time-out-market-tasting': {
    status: 'sourced',
    source: { name: 'Time Out Market Lisboa', url: 'https://www.timeout.com/time-out-market-lisboa/things-to-do/time-out-market-lisboa' },
    checkedAt: '2026-11-29', confidence: 'high',
    supports: 'Confirms the market on Praça Dom Luís I and publishes opening hours by weekday.',
  },
  'temple-and-water-blessing': {
    status: 'sourced',
    source: { name: 'Indonesia Travel', url: 'https://www.indonesia.travel/id/id/travel-ideas/pilgrimage/pura-tirta-empul' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Confirms the Tirta Empul site and describes the purification ritual.',
  },
  'kecak-dance-at-uluwatu': {
    status: 'sourced',
    source: { name: 'Indonesia Travel', url: 'https://www.indonesia.travel/id/id/travel-ideas/pilgrimage/pura-uluwatu' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Lists the evening Kecak performance at Uluwatu. Confirm tickets for your date.',
  },
  'marche-daligre': {
    status: 'sourced',
    source: { name: 'Ville de Paris', url: 'https://www.paris.fr/lieux/marche-d-aligre-5481' },
    checkedAt: '2026-11-29', confidence: 'high',
    supports: 'Lists the outdoor market and Monday closure. Weekend closing times differ.',
  },
  'kappabashi-kitchen-street': {
    status: 'sourced',
    source: { name: 'GO TOKYO', url: 'https://www.gotokyo.org/jp/spot/59/index.html' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Identifies Kappabashi as a kitchenware shopping street. Shop hours vary.',
  },
  'yanaka-backstreets': {
    status: 'sourced',
    source: { name: 'GO TOKYO', url: 'https://www.gotokyo.org/en/story/walks-and-tours/yanaka-and-nezu/' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Publishes a Yanaka and Nezu walking route. Individual venues set their own hours.',
  },
  'shibuya-to-daikanyama-walk': {
    status: 'sourced',
    source: { name: 'GO TOKYO', url: 'https://www.gotokyo.org/en/spot/289/index.html' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Identifies Log Road Daikanyama as a shopping and café stop. This is one part of the suggested walk.',
  },
  'yakitori-alley-shinjuku': {
    status: 'sourced',
    source: { name: 'GO TOKYO', url: 'https://www.gotokyo.org/en/spot/63/index.html' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Identifies Omoide Yokocho as a Shinjuku food alley. Individual stall hours vary.',
  },
  'golden-gai-bar-hop': {
    status: 'sourced',
    source: { name: 'GO TOKYO', url: 'https://www.gotokyo.org/en/spot/62/index.html' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Identifies Golden Gai as a bar district. Individual bars set hours and entry conditions.',
  },
  'miradouro-da-graca-sunrise': {
    status: 'sourced',
    source: { name: 'Visit Lisboa', url: 'https://www.visitlisboa.com/en/places/miradouro-da-graca' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Identifies the Graça viewpoint. Early-morning kiosk service is unconfirmed.',
  },
  'sintra-day-trip': {
    status: 'sourced',
    source: { name: 'Parques de Sintra', url: 'https://bilheteirafree.parquesdesintra.pt/info/quinta-da-regaleira-visitas-livres/881/pt' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Lists visits to Quinta da Regaleira. Check train and admission details for your date.',
  },
  'cais-do-sodre-seafood': {
    status: 'sourced',
    source: { name: 'Visit Lisboa', url: 'https://www.visitlisboa.com/en/places/cais-do-sodre' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Identifies the Cais do Sodré district. The plan leaves the restaurant and its hours open.',
  },
  'tegallalang-terrace-walk': {
    status: 'sourced',
    source: { name: 'Indonesia Travel', url: 'https://www.indonesia.travel/gb/en/destination/bali-nusa-tenggara/bali/ubud---tegallalang-rice-terrace-a-charm-of-the-green-in-ubud' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Confirms the Tegallalang rice terraces near Ubud. Early entry and the exact route are unconfirmed.',
  },
  'jimbaran-seafood-grill': {
    status: 'sourced',
    source: { name: 'Indonesia Travel', url: 'https://www.indonesia.travel/sg/en/destination/bali-nusa-tenggara/bali/jimbaran' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Describes Jimbaran beach and its seafood dining. Restaurant hours and prices vary.',
  },
  'montmartre-before-crowds': {
    status: 'sourced',
    source: { name: 'Paris je t’aime', url: 'https://parisjetaime.com/eng/article/village-paris-a922' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Publishes a Montmartre walking route. Crowd levels and shop hours vary.',
  },
  'seine-walk-to-ile-saint-louis': {
    status: 'sourced',
    source: { name: 'Paris je t’aime', url: 'https://parisjetaime.com/eng/article/discovering-the-islands-of-paris-a702' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Publishes a walk around Île Saint-Louis and Île de la Cité. Check individual venue hours.',
  },
  'le-marais-browsing': {
    status: 'sourced',
    source: { name: 'Paris je t’aime', url: 'https://parisjetaime.com/eng/article/a-walk-in-the-marais-a838' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Publishes a walk through Le Marais. Individual shops set their own hours.',
  },
  'canal-saint-martin-picnic': {
    status: 'sourced',
    source: { name: 'Paris je t’aime', url: 'https://parisjetaime.com/eng/article/cosmopolitan-paris-a920' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Publishes a walk along Canal Saint-Martin. Check local conditions before planning a picnic.',
  },
  'lx-factory-browse': {
    status: 'sourced',
    source: { name: 'Visit Lisboa', url: 'https://www.visitlisboa.com/en/places/lx-fabricas' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Identifies the event spaces within LX Factory. Shop and studio hours remain unconfirmed.',
  },
  'fado-in-mouraria': {
    status: 'sourced',
    source: { name: 'Visit Lisboa', url: 'https://www.visitlisboa.com/en/about-turismo-lisboa/associates/maria-da-mouraria' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Lists live fado at Maria da Mouraria as a local option. The plan leaves the room and performers open.',
  },
  'bairro-alto-rooftop': {
    status: 'sourced',
    source: { name: 'Bairro Alto Hotel dining directory', url: 'https://www.lhw.com/hotel/Bairro-Alto-Hotel-Lisbon-Portugal/services-amenities/dining' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Lists the hotel rooftop as an option with views over the Tagus. Sunset access and service hours remain unconfirmed.',
  },
  'ubud-morning-market': {
    status: 'sourced',
    source: { name: 'The Bali Tourism Board', url: 'https://balitourismboard.or.id/destinasi-wisata/ubud-art-market-oleh-oleh/' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Identifies Ubud Art Market in central Ubud. Early stall hours and breakfast vendors remain unconfirmed.',
  },
  'sunrise-surf-lesson': {
    status: 'sourced',
    source: { name: 'Indonesia Travel', url: 'https://www.indonesia.travel/id/en/destination/bali-nusa-tenggara/bali/surfing-old-mans' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Lists Batu Bolong as a beginner surf spot. Instructor availability and conditions for your date remain unconfirmed.',
  },
  'canggu-cafe-afternoon': {
    status: 'sourced',
    source: { name: 'BWork Canggu', url: 'https://bwork.id/membership/canggu/' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'The operator lists a café and coworking space in Canggu. This is one option for the stop. Swimming access remains unconfirmed.',
  },
  'one-museum-properly': {
    status: 'sourced',
    source: { name: 'Paris je t’aime', url: 'https://parisjetaime.com/eng/culture/musee-d-orsay-p3592' },
    checkedAt: '2026-11-30', confidence: 'medium',
    supports: 'The Paris tourism office lists visitor information for Orsay. Consult the Orangerie separately if you choose it.',
  },
  'jazz-cellar-in-saint-germain': {
    status: 'sourced',
    source: { name: 'Café Laurent', url: 'https://www.hoteldaubusson.com/fr/cafe-laurent' },
    checkedAt: '2026-11-29', confidence: 'medium',
    supports: 'Lists live jazz at a Saint-Germain bar as one option. The plan leaves the room, showtime and minimum spend open.',
  },
};

export function getStopEvidence(id: VenueId): StopEvidence {
  return SOURCES[id] ?? { status: 'unknown' };
}
