import {
  RomanMotorOption,
  RomanShadeSystemId,
  RomanValanceStyle,
} from '../types/gorden';

export interface RomanBarsRow {
  id: string;
  series: string;
  label: string;
  codes: string[];
  colorHex: string;
  opacityLevel: 'Blackout' | 'Dimout' | 'Semi-Sheer' | 'Sunscreen';
  priceNoPoni: number; // Chain Deluxe / Pull Cord (tanpa poni) Rp/m²
  priceWithPoni: number; // Chain Deluxe / Pull Cord (dengan poni) Rp/m²
}

export interface RomanShadeRow {
  id: string;
  name: string;
  group: string;
  colorHex: string;
  opacityLevel: 'Blackout' | 'Dimout' | 'Semi-Sheer';
  prices: Record<RomanShadeSystemId, number>; // Rp/m²
}

export interface RomanTrackSpec {
  id: string;
  name: string;
  shortName: string;
  railSetPerMeter: number; // Rp/m¹
  paket10Price: number; // Paket 10 Batang + Isi
  highlights: string;
}

export const ROMAN_VALANCE_OPTIONS: {
  id: RomanValanceStyle;
  label: string;
  desc: string;
}[] = [
  { id: 'none', label: 'Tanpa Poni', desc: 'Tampilan minimalis lurus polos' },
  { id: 'A', label: 'Tipe A', desc: 'Lengkung ganda klasik (tinggi 20 cm)' },
  { id: 'B', label: 'Tipe B', desc: 'Kotak lurus modern (tinggi 20 cm)' },
  { id: 'C', label: 'Tipe C', desc: 'Gelombang mahkota bertingkat (20 cm)' },
  { id: 'D', label: 'Tipe D', desc: 'Scallop lengkung lebar (tinggi 20 cm)' },
  { id: 'E', label: 'Tipe E', desc: 'Scallop tiga gelombang (tinggi 20 cm)' },
];

export const ROMAN_SHADE_SYSTEMS: {
  id: RomanShadeSystemId;
  name: string;
  shortName: string;
}[] = [
  { id: 'chain_deluxe', name: 'Chain Deluxe Drum Plus', shortName: 'Chain Deluxe' },
  { id: 'pull_cord', name: 'Pull Cord System', shortName: 'Pull Cord' },
  { id: 'chain_hd', name: 'Chain Heavy Duty (HD)', shortName: 'Chain HD' },
  { id: 'self_release', name: 'Chain Self Release', shortName: 'Self Release' },
];

export const ROMAN_MOTOR_OPTIONS: {
  id: RomanMotorOption;
  label: string;
  pricePerUnit: number; // Sebelum diskon 20% motorized
}[] = [
  { id: 'none', label: 'Manual (Tanpa Motor)', pricePerUnit: 0 },
  { id: 'novo_wt', label: 'NOVO K 35-TP 6/28 WT (Motor + Receiver + Remote)', pricePerUnit: 3500000 },
  { id: 'novo_tuya', label: 'NOVO K 35-TP 6/28 TUYA (Smart WiFi)', pricePerUnit: 2800000 },
];

export const ROMAN_ADDONS = {
  minOrderM2: 1.0, // Lebar & tinggi < 1m dihitung 1m
  barsChainHDPerMeterWidth: 117000, // Non-motorized (diskon 30%)
  shadePoniFactor: 0.2, // Harga fabric/m² x 20% x Lebar(m)
  shadeDoubleFactor: 1.7, // Kain double shade = single x 1.7x
  shadeFuringPerM2Netto: 100000, // NETTO (termasuk jahit)
  backingBarPvcPerMeter: 29000, // Non-motorized (diskon 30%)
  backingBarAluPerMeter: 45000, // Non-motorized (diskon 30%)
  endCupPerPcs: 5000, // Non-motorized (diskon 30%)
  ringBarPerPcs: 6000, // Non-motorized (diskon 30%)
  metalConnector90PerPcs: 270000, // Non-motorized (diskon 30%)
  box50MotorizedPerMeter: 808000, // Motorized (diskon 20%)
  installRatePerM2Netto: 11000, // NETTO Jakarta
  installMinM2: 15,
} as const;

export const ROMAN_BROCHURE_IMAGES = {
  bars: '/assets/aistudio/Screenshot_20261225-204653_d9c23b16.jpg',
  shade: '/assets/aistudio/Screenshot_20261225-204727_cbf2e853.jpg',
  tracks: '/assets/aistudio/Screenshot_20261225-204754_e1a6c0a1.jpg',
} as const;

/* ---------- Page 17: Roman Bars (27 rows exact from SharpPoint Pricelist) ---------- */
export const SHARPPOINT_ROMAN_BARS_MATRIX: RomanBarsRow[] = [
  // Dimout Deluxe
  {
    id: 'rbars-dm-111',
    series: 'Dimout Deluxe',
    label: '111 | 208 | 707',
    codes: ['111', '208', '707'],
    colorHex: '#D8CFC2',
    opacityLevel: 'Dimout',
    priceNoPoni: 653000,
    priceWithPoni: 739000,
  },
  {
    id: 'rbars-dm-180',
    series: 'Dimout Deluxe',
    label: '180 | 202 | 268 | 9002',
    codes: ['180', '202', '268', '9002'],
    colorHex: '#C5B8A5',
    opacityLevel: 'Dimout',
    priceNoPoni: 708000,
    priceWithPoni: 805000,
  },
  {
    id: 'rbars-dm-222',
    series: 'Dimout Deluxe',
    label: '222 | 303 | 505 | 680 | 777',
    codes: ['222', '303', '505', '680', '777'],
    colorHex: '#B6A896',
    opacityLevel: 'Dimout',
    priceNoPoni: 764000,
    priceWithPoni: 872000,
  },
  {
    id: 'rbars-dm-223',
    series: 'Dimout Deluxe',
    label: '223 | 224 | 225 | 328 | ECO | REA | 606',
    codes: ['223', '224', '225', '328', 'ECO', 'REA', '606'],
    colorHex: '#9E9384',
    opacityLevel: 'Dimout',
    priceNoPoni: 804000,
    priceWithPoni: 918000,
  },
  // Semi Black Out - Black Out Deluxe
  {
    id: 'rbars-sbo-100b',
    series: 'Semi Black Out - Black Out Deluxe',
    label: '100B | 54',
    codes: ['100B', '54'],
    colorHex: '#8E8B84',
    opacityLevel: 'Blackout',
    priceNoPoni: 731000,
    priceWithPoni: 833000,
  },
  // Black Out Superior Series
  {
    id: 'rbars-bos-6011',
    series: 'Black Out Superior Series',
    label: '6011 | 6023 | 6024 | 6025 | 6033 | 6045 | 6046',
    codes: ['6011', '6023', '6024', '6025', '6033', '6045', '6046'],
    colorHex: '#6F747C',
    opacityLevel: 'Blackout',
    priceNoPoni: 743000,
    priceWithPoni: 848000,
  },
  {
    id: 'rbars-bos-6044',
    series: 'Black Out Superior Series',
    label: '6044 | 6055 | 6066 | 6077 | 6088 | 6007',
    codes: ['6044', '6055', '6066', '6077', '6088', '6007'],
    colorHex: '#5A5F66',
    opacityLevel: 'Blackout',
    priceNoPoni: 816000,
    priceWithPoni: 932000,
  },
  // Black Out Premium Series
  {
    id: 'rbars-bop-6022',
    series: 'Black Out Premium Series',
    label: '6022 | 6027 | 200',
    codes: ['6022', '6027', '200'],
    colorHex: '#4C5159',
    opacityLevel: 'Blackout',
    priceNoPoni: 921000,
    priceWithPoni: 1068000,
  },
  {
    id: 'rbars-bop-3003',
    series: 'Black Out Premium Series',
    label: '3003 | Projector Screen',
    codes: ['3003', 'Projector Screen'],
    colorHex: '#E9ECEF',
    opacityLevel: 'Blackout',
    priceNoPoni: 1005000,
    priceWithPoni: 1168000,
  },
  // Solar Screen
  {
    id: 'rbars-ss-insect',
    series: 'Solar Screen',
    label: 'Insect Screen 45%',
    codes: ['Insect 45%'],
    colorHex: '#B8BFC7',
    opacityLevel: 'Semi-Sheer',
    priceNoPoni: 686000,
    priceWithPoni: 787000,
  },
  {
    id: 'rbars-ss-4000',
    series: 'Solar Screen',
    label: 'Openness Factor 10% - 4000',
    codes: ['4000'],
    colorHex: '#9FA6AF',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 812000,
    priceWithPoni: 936000,
  },
  {
    id: 'rbars-ss-2600',
    series: 'Solar Screen',
    label: 'Openness Factor 5% - 2600',
    codes: ['2600'],
    colorHex: '#8E959E',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 795000,
    priceWithPoni: 916000,
  },
  {
    id: 'rbars-ss-3200',
    series: 'Solar Screen',
    label: 'Openness Factor 3% - 3200',
    codes: ['3200'],
    colorHex: '#7A828B',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 795000,
    priceWithPoni: 916000,
  },
  {
    id: 'rbars-ss-48-1',
    series: 'Solar Screen',
    label: 'Openness Factor 1% - 48-1',
    codes: ['48-1'],
    colorHex: '#636A73',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 942000,
    priceWithPoni: 1093000,
  },
  {
    id: 'rbars-ss-6221',
    series: 'Solar Screen',
    label: 'Openness Factor 0% - 6221',
    codes: ['6221'],
    colorHex: '#4E545C',
    opacityLevel: 'Blackout',
    priceNoPoni: 1047000,
    priceWithPoni: 1217000,
  },
  {
    id: 'rbars-ss-500',
    series: 'Solar Screen',
    label: '500 | 510 | SP.View',
    codes: ['500', '510', 'SP.View'],
    colorHex: '#87929B',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 905000,
    priceWithPoni: 1049000,
  },
  {
    id: 'rbars-ss-hz',
    series: 'Solar Screen',
    label: 'HZ | VW | 8110',
    codes: ['HZ', 'VW', '8110'],
    colorHex: '#7B848C',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 963000,
    priceWithPoni: 1118000,
  },
  {
    id: 'rbars-ss-clear',
    series: 'Solar Screen',
    label: 'Clear Vision (5%)',
    codes: ['Clear Vision 5%'],
    colorHex: '#9DA7AE',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 1006000,
    priceWithPoni: 1168000,
  },
  // Silver Backing
  {
    id: 'rbars-sb-3',
    series: 'Silver Backing',
    label: '8066-F 3%',
    codes: ['8066-F 3%'],
    colorHex: '#C4C9CE',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 932000,
    priceWithPoni: 1080000,
  },
  {
    id: 'rbars-sb-5',
    series: 'Silver Backing',
    label: '8066-F 5%',
    codes: ['8066-F 5%'],
    colorHex: '#B6BDC4',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 1131000,
    priceWithPoni: 1324000,
  },
  // Outdoor - Semi Outdoor
  {
    id: 'rbars-out-47',
    series: 'OUTDOOR - Semi Outdoor',
    label: '47',
    codes: ['47'],
    colorHex: '#A79985',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 980000,
    priceWithPoni: 1130000,
  },
  {
    id: 'rbars-out-dx61',
    series: 'OUTDOOR - Semi Outdoor',
    label: 'DX-61',
    codes: ['DX-61'],
    colorHex: '#8E8376',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 1127000,
    priceWithPoni: 1320000,
  },
  {
    id: 'rbars-out-duralex',
    series: 'OUTDOOR - Semi Outdoor',
    label: 'Duralex Fiberglass for Jipproll',
    codes: ['Duralex'],
    colorHex: '#6F6A63',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 1222000,
    priceWithPoni: 1442000,
  },
  // Outdoor - UV Protect Screen
  {
    id: 'rbars-uv-s86',
    series: 'OUTDOOR - UV Protect Screen',
    label: 'Serge Ferrari S86 | S92',
    codes: ['S86', 'S92'],
    colorHex: '#59636E',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 1635000,
    priceWithPoni: 1918000,
  },
  {
    id: 'rbars-uv-w96',
    series: 'OUTDOOR - UV Protect Screen',
    label: 'Serge Ferrari W96',
    codes: ['W96'],
    colorHex: '#48525C',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 2127000,
    priceWithPoni: 2499000,
  },
  // Luxury Line - Serge Ferrari
  {
    id: 'rbars-lux-s99',
    series: 'Luxury Line - Serge Ferrari',
    label: 'Serge Ferrari S99',
    codes: ['S99'],
    colorHex: '#3D4650',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 1859000,
    priceWithPoni: 2173000,
  },
  {
    id: 'rbars-lux-s96',
    series: 'Luxury Line - Serge Ferrari',
    label: 'Serge Ferrari S96',
    codes: ['S96'],
    colorHex: '#2F3740',
    opacityLevel: 'Sunscreen',
    priceNoPoni: 2748000,
    priceWithPoni: 3162000,
  },
];

/* ---------- Page 18: Roman Shade + Fabric (21 rows exact from SharpPoint Pricelist) ---------- */
export const SHARPPOINT_ROMAN_SHADE_MATRIX: RomanShadeRow[] = [
  {
    id: 'rsh-fiore',
    name: 'Fiore',
    group: 'Classic Collection',
    colorHex: '#D5C7B6',
    opacityLevel: 'Dimout',
    prices: { chain_deluxe: 642000, pull_cord: 661000, chain_hd: 737000, self_release: 724000 },
  },
  {
    id: 'rsh-almaz',
    name: 'Almaz',
    group: 'Classic Collection',
    colorHex: '#BFA995',
    opacityLevel: 'Dimout',
    prices: { chain_deluxe: 764000, pull_cord: 783000, chain_hd: 845000, self_release: 830000 },
  },
  {
    id: 'rsh-pastel',
    name: 'Pastel',
    group: 'Classic Collection',
    colorHex: '#DED6CC',
    opacityLevel: 'Dimout',
    prices: { chain_deluxe: 669000, pull_cord: 688000, chain_hd: 764000, self_release: 751000 },
  },
  {
    id: 'rsh-wish',
    name: 'Wish / Dream',
    group: 'Classic Collection',
    colorHex: '#C8B9A6',
    opacityLevel: 'Dimout',
    prices: { chain_deluxe: 791000, pull_cord: 810000, chain_hd: 872000, self_release: 859000 },
  },
  {
    id: 'rsh-ferre-velmo',
    name: 'Ferre - Velmo',
    group: 'Ferre Series',
    colorHex: '#9C8D7E',
    opacityLevel: 'Blackout',
    prices: { chain_deluxe: 922000, pull_cord: 940000, chain_hd: 1016000, self_release: 1003000 },
  },
  {
    id: 'rsh-ferre-lisa',
    name: 'Ferre - Lisa',
    group: 'Ferre Series',
    colorHex: '#8E8277',
    opacityLevel: 'Blackout',
    prices: { chain_deluxe: 960000, pull_cord: 976000, chain_hd: 1053000, self_release: 1041000 },
  },
  {
    id: 'rsh-ferre-lindra',
    name: 'Ferre - Lindra',
    group: 'Ferre Series',
    colorHex: '#7D736B',
    opacityLevel: 'Blackout',
    prices: { chain_deluxe: 960000, pull_cord: 976000, chain_hd: 1053000, self_release: 1041000 },
  },
  {
    id: 'rsh-ferre-lizzo',
    name: 'Ferre - Lizzo',
    group: 'Ferre Series',
    colorHex: '#69625C',
    opacityLevel: 'Blackout',
    prices: { chain_deluxe: 1041000, pull_cord: 1057000, chain_hd: 1132000, self_release: 1117000 },
  },
  {
    id: 'rsh-ferre-aldo',
    name: 'Ferre - Aldo',
    group: 'Ferre Series',
    colorHex: '#5A5550',
    opacityLevel: 'Blackout',
    prices: { chain_deluxe: 1041000, pull_cord: 1057000, chain_hd: 1132000, self_release: 1117000 },
  },
  {
    id: 'rsh-snow-v1',
    name: 'Snow - V1',
    group: 'Snow Series',
    colorHex: '#ECE8E0',
    opacityLevel: 'Semi-Sheer',
    prices: { chain_deluxe: 501000, pull_cord: 519000, chain_hd: 594000, self_release: 582000 },
  },
  {
    id: 'rsh-snow-v2',
    name: 'Snow - V2',
    group: 'Snow Series',
    colorHex: '#E1DBD0',
    opacityLevel: 'Semi-Sheer',
    prices: { chain_deluxe: 537000, pull_cord: 546000, chain_hd: 631000, self_release: 618000 },
  },
  {
    id: 'rsh-snow-v3',
    name: 'Snow - V3 / Fresh',
    group: 'Snow Series',
    colorHex: '#D5CFC3',
    opacityLevel: 'Dimout',
    prices: { chain_deluxe: 577000, pull_cord: 594000, chain_hd: 672000, self_release: 658000 },
  },
  {
    id: 'rsh-shine-1',
    name: 'Ferre - Shine SH 1',
    group: 'Ferre Shine',
    colorHex: '#D8CEBF',
    opacityLevel: 'Dimout',
    prices: { chain_deluxe: 532000, pull_cord: 549000, chain_hd: 626000, self_release: 614000 },
  },
  {
    id: 'rsh-shine-2',
    name: 'Ferre - Shine SH 2',
    group: 'Ferre Shine',
    colorHex: '#C9C0B3',
    opacityLevel: 'Dimout',
    prices: { chain_deluxe: 517000, pull_cord: 534000, chain_hd: 611000, self_release: 598000 },
  },
  {
    id: 'rsh-shine-3',
    name: 'Ferre - Shine SH 3',
    group: 'Ferre Shine',
    colorHex: '#B7AEA1',
    opacityLevel: 'Dimout',
    prices: { chain_deluxe: 577000, pull_cord: 599000, chain_hd: 672000, self_release: 658000 },
  },
  {
    id: 'rsh-shine-4',
    name: 'Ferre - Shine SH 4',
    group: 'Ferre Shine',
    colorHex: '#A69D91',
    opacityLevel: 'Dimout',
    prices: { chain_deluxe: 511000, pull_cord: 530000, chain_hd: 605000, self_release: 592000 },
  },
  {
    id: 'rsh-boston-harvard',
    name: 'Boston - Harvard',
    group: 'Boston Series',
    colorHex: '#7A838C',
    opacityLevel: 'Dimout',
    prices: { chain_deluxe: 692000, pull_cord: 713000, chain_hd: 778000, self_release: 769000 },
  },
  {
    id: 'rsh-boston-fenway',
    name: 'Boston - Fenway',
    group: 'Boston Series',
    colorHex: '#636D77',
    opacityLevel: 'Blackout',
    prices: { chain_deluxe: 740000, pull_cord: 761000, chain_hd: 822000, self_release: 818000 },
  },
  {
    id: 'rsh-boston-quincy',
    name: 'Boston - Quincy',
    group: 'Boston Series',
    colorHex: '#4E5863',
    opacityLevel: 'Blackout',
    prices: { chain_deluxe: 773000, pull_cord: 793000, chain_hd: 854000, self_release: 852000 },
  },
  {
    id: 'rsh-lumiere',
    name: 'Lumiere',
    group: 'Premium',
    colorHex: '#A99C8B',
    opacityLevel: 'Blackout',
    prices: { chain_deluxe: 983000, pull_cord: 1010000, chain_hd: 1064000, self_release: 1059000 },
  },
  {
    id: 'rsh-shera',
    name: 'Shera',
    group: 'Value',
    colorHex: '#CFC7BA',
    opacityLevel: 'Dimout',
    prices: { chain_deluxe: 461000, pull_cord: 478000, chain_hd: 546000, self_release: 536000 },
  },
];

/* ---------- Page 19: Roman Shade Tracks (5 tracks exact from SharpPoint Pricelist) ---------- */
export const SHARPPOINT_ROMAN_TRACKS: RomanTrackSpec[] = [
  {
    id: 'rtrk-chain-deluxe',
    name: 'Roman Shade Chain Deluxe Drum Plus',
    shortName: 'Chain Deluxe Drum Plus',
    railSetPerMeter: 452000,
    paket10Price: 20704000,
    highlights: '10 btg rel @5.8m, magic tape 60m, 60 control unit, 120 bracket & drum, 500 cord ring, chain 200m',
  },
  {
    id: 'rtrk-chain-hd',
    name: 'Roman Shade Chain Heavy Duty',
    shortName: 'Chain Heavy Duty',
    railSetPerMeter: 533000,
    paket10Price: 24378000,
    highlights: '10 btg rel HD @5.8m, magic tape 60m, 60 control unit HD, 120 bracket & drum, 500 cord ring, chain 200m',
  },
  {
    id: 'rtrk-self-release',
    name: 'Roman Shade Chain Self Released',
    shortName: 'Chain Self Released',
    railSetPerMeter: 510000,
    paket10Price: 24057000,
    highlights: '10 btg rel @5.8m, magic tape 60m, 60 control self-release, 120 bracket & drum, 500 cord ring, 60 connector',
  },
  {
    id: 'rtrk-pull-cord',
    name: 'Roman Shade Pull Cord',
    shortName: 'Pull Cord',
    railSetPerMeter: 463000,
    paket10Price: 21118000,
    highlights: '10 btg rel @5.8m, magic tape 60m, 60 control unit, 120 tassel, 120 bracket & drum, 500 cord ring, nylon 500m+50m',
  },
  {
    id: 'rtrk-double-cord',
    name: 'Roman Shade Double Cord',
    shortName: 'Double Cord',
    railSetPerMeter: 650000,
    paket10Price: 27702000,
    highlights: '10 btg rel @5.8m, magic tape 120m, 120 control unit, 240 tassel & drum, 1000 cord ring, nylon 1000m+100m',
  },
];

export function getRomanBarsRow(id?: string): RomanBarsRow {
  return (
    SHARPPOINT_ROMAN_BARS_MATRIX.find((r) => r.id === id) ||
    SHARPPOINT_ROMAN_BARS_MATRIX[0]
  );
}

export function getRomanShadeRow(id?: string): RomanShadeRow {
  return (
    SHARPPOINT_ROMAN_SHADE_MATRIX.find((r) => r.id === id) ||
    SHARPPOINT_ROMAN_SHADE_MATRIX[0]
  );
}

export function getRomanTrackSpec(id?: string): RomanTrackSpec {
  return (
    SHARPPOINT_ROMAN_TRACKS.find((t) => t.id === id) ||
    SHARPPOINT_ROMAN_TRACKS[0]
  );
}

export function getRomanShadeSystem(id?: RomanShadeSystemId) {
  return (
    ROMAN_SHADE_SYSTEMS.find((s) => s.id === id) || ROMAN_SHADE_SYSTEMS[0]
  );
}
