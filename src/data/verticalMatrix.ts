import { VerticalMatrixRow, VerticalSystemId, VerticalSystemSpec } from '../types/gorden';

export const VERTICAL_SYSTEMS: VerticalSystemSpec[] = [
  {
    id: 'box_og',
    name: 'Box OG Standard',
    shortName: 'Box OG Standard',
    note: 'Rel standard 127 / 90 mm',
  },
  {
    id: 'box_op',
    name: 'Box OP Heavy Duty Curved Square',
    shortName: 'Box OP Heavy Duty',
    note: 'Profil melengkung kokoh',
  },
  {
    id: 'fabric_only',
    name: 'Fabric Only (kain saja)',
    shortName: 'Fabric Only',
    note: 'Min. order T 100 cm',
  },
];

export const VERTICAL_SERIES_ORDER: string[] = [
  'System Only',
  'Dimout Deluxe',
  'Semi Black Out - Black Out Deluxe',
  'Black Out Superior Series',
  'Black Out Premium Series',
  'Solar Screen',
  'Silver Backing',
  'UV Protect Screen',
  'Luxury Line - Serge Ferrari',
];

export const VERTICAL_ADDONS = {
  slat90MarkupPct: 12,
  wandControlPerSet: 185000,
  slopedPerMeterWidth: 165000,
  curvedTrackPerMeterWidth: 610000,
  motorizedTrackPerMeter: 1125000,
  motorNovoTuya: 3260000,
  motorNovoRts: 2800000,
  remoteA13: 400000,
};

export const VERTICAL_SPARE_PARTS: { label: string; price: string }[] = [
  { label: 'Service potong lebar', price: 'Rp 35.000/set' },
  { label: 'Service potong tinggi', price: 'Rp 35.000/m¹ tinggi' },
  { label: 'Minimum charge service', price: 'Rp 60.000/set' },
  { label: 'Bottom weight', price: 'Rp 6.000/pcs' },
  { label: 'Bottom link chain', price: 'Rp 6.000/m¹' },
  { label: 'Slat holder', price: 'Rp 2.300/pcs' },
];

export const SHARPPOINT_VERTICAL_MATRIX: VerticalMatrixRow[] = [
  {
    id: 'sv-sys-only',
    series: 'System Only',
    label: 'System Only 90/127mm (min. L 1.60 m, rantai T 1.70 m)',
    codes: ['SYSTEM'],
    colorHex: '#94A3B8',
    opacityLevel: 'Solid',
    isSystemOnly: true,
    prices: { box_og: 230000, box_op: 325000, fabric_only: 0 },
  },
  // Dimout Deluxe
  {
    id: 'sv-dim-80',
    series: 'Dimout Deluxe',
    label: '80',
    codes: ['80'],
    colorHex: '#D5D8DC',
    opacityLevel: 'Dimout',
    prices: { box_og: 362000, box_op: 401000, fabric_only: 27000 },
  },
  {
    id: 'sv-dim-88',
    series: 'Dimout Deluxe',
    label: '88',
    codes: ['88'],
    colorHex: '#C9CDD3',
    opacityLevel: 'Dimout',
    prices: { box_og: 419000, box_op: 457000, fabric_only: 33000 },
  },
  {
    id: 'sv-dim-111',
    series: 'Dimout Deluxe',
    label: '111 | 180 | 202 | 208 | 268 | 707 | 9002',
    codes: ['111', '180', '202', '208', '268', '707', '9002'],
    colorHex: '#C4B9AA',
    opacityLevel: 'Dimout',
    prices: { box_og: 476000, box_op: 516000, fabric_only: 35000 },
  },
  {
    id: 'sv-dim-222',
    series: 'Dimout Deluxe',
    label: '222 | 303 | 505 | 680 | 777',
    codes: ['222', '303', '505', '680', '777'],
    colorHex: '#B6ACA0',
    opacityLevel: 'Dimout',
    prices: { box_og: 539000, box_op: 579000, fabric_only: 38000 },
  },
  {
    id: 'sv-dim-223',
    series: 'Dimout Deluxe',
    label: '223 | 224 | 225 | 606',
    codes: ['223', '224', '225', '606'],
    colorHex: '#A6ABA5',
    opacityLevel: 'Dimout',
    prices: { box_og: 554000, box_op: 594000, fabric_only: 41000 },
  },
  {
    id: 'sv-dim-328',
    series: 'Dimout Deluxe',
    label: '328 | ECO | REA',
    codes: ['328', 'ECO', 'REA'],
    colorHex: '#8E998E',
    opacityLevel: 'Dimout',
    prices: { box_og: 635000, box_op: 675000, fabric_only: 44000 },
  },
  // Semi Black Out - Black Out Deluxe
  {
    id: 'sv-sbo-54',
    series: 'Semi Black Out - Black Out Deluxe',
    label: '54',
    codes: ['54'],
    colorHex: '#888F97',
    opacityLevel: 'Dimout',
    prices: { box_og: 574000, box_op: 614000, fabric_only: 40000 },
  },
  // Black Out Superior Series
  {
    id: 'sv-bos-6011',
    series: 'Black Out Superior Series',
    label: '6011 | 6023 | 6024 | 6025 | 6033 | 6045 | 6046',
    codes: ['6011', '6023', '6024', '6025', '6033', '6045', '6046'],
    colorHex: '#4F565E',
    opacityLevel: 'Blackout',
    prices: { box_og: 586000, box_op: 626000, fabric_only: 41000 },
  },
  {
    id: 'sv-bos-6044',
    series: 'Black Out Superior Series',
    label: '6044 | 6066 | 6077 | 6088',
    codes: ['6044', '6066', '6077', '6088'],
    colorHex: '#3D444C',
    opacityLevel: 'Blackout',
    prices: { box_og: 677000, box_op: 716000, fabric_only: 47000 },
  },
  // Black Out Premium Series
  {
    id: 'sv-bop-6022',
    series: 'Black Out Premium Series',
    label: '6022 | 6027 | 200',
    codes: ['6022', '6027', '200'],
    colorHex: '#4A4641',
    opacityLevel: 'Blackout',
    prices: { box_og: 817000, box_op: 857000, fabric_only: 57000 },
  },
  {
    id: 'sv-bop-3003',
    series: 'Black Out Premium Series',
    label: '3003 | Projector Screen',
    codes: ['3003', 'Projector Screen'],
    colorHex: '#E8E6E1',
    opacityLevel: 'Blackout',
    prices: { box_og: 915000, box_op: 955000, fabric_only: 63000 },
  },
  // Solar Screen
  {
    id: 'sv-ss-4000',
    series: 'Solar Screen',
    label: 'Openness Factor 10% — 4000',
    codes: ['4000', '10%'],
    colorHex: '#8E949C',
    opacityLevel: 'Sunscreen',
    prices: { box_og: 629000, box_op: 669000, fabric_only: 44000 },
  },
  {
    id: 'sv-ss-2600',
    series: 'Solar Screen',
    label: 'Openness Factor 5% — 2600',
    codes: ['2600', '5%'],
    colorHex: '#7D858E',
    opacityLevel: 'Sunscreen',
    prices: { box_og: 568000, box_op: 608000, fabric_only: 40000 },
  },
  {
    id: 'sv-ss-3200',
    series: 'Solar Screen',
    label: 'Openness Factor 3% — 3200',
    codes: ['3200', '3%'],
    colorHex: '#6E767E',
    opacityLevel: 'Sunscreen',
    prices: { box_og: 629000, box_op: 669000, fabric_only: 44000 },
  },
  {
    id: 'sv-ss-48-1',
    series: 'Solar Screen',
    label: 'Openness Factor 1% — 48-1',
    codes: ['48-1', '1%'],
    colorHex: '#596068',
    opacityLevel: 'Sunscreen',
    prices: { box_og: 787000, box_op: 827000, fabric_only: 55000 },
  },
  {
    id: 'sv-ss-500',
    series: 'Solar Screen',
    label: '500 | 510 | SP. View',
    codes: ['500', '510', 'SP. View'],
    colorHex: '#7B7F85',
    opacityLevel: 'Sunscreen',
    prices: { box_og: 746000, box_op: 786000, fabric_only: 52000 },
  },
  {
    id: 'sv-ss-hz',
    series: 'Solar Screen',
    label: 'HZ | VW | 8110',
    codes: ['HZ', 'VW', '8110'],
    colorHex: '#636B73',
    opacityLevel: 'Sunscreen',
    prices: { box_og: 787000, box_op: 827000, fabric_only: 55000 },
  },
  {
    id: 'sv-ss-dx61',
    series: 'Solar Screen',
    label: 'DX61 | 47HT',
    codes: ['DX61', '47HT'],
    colorHex: '#5A6260',
    opacityLevel: 'Sunscreen',
    prices: { box_og: 830000, box_op: 870000, fabric_only: 58000 },
  },
  // Silver Backing
  {
    id: 'sv-sb-8066',
    series: 'Silver Backing',
    label: '8066',
    codes: ['8066'],
    colorHex: '#A8B0B8',
    opacityLevel: 'Sunscreen',
    prices: { box_og: 1186000, box_op: 1226000, fabric_only: 82000 },
  },
  // UV Protect Screen
  {
    id: 'sv-uv-s86',
    series: 'UV Protect Screen',
    label: 'Serge Ferrari S86 | S92',
    codes: ['S86', 'S92', 'Serge Ferrari'],
    colorHex: '#455159',
    opacityLevel: 'Sunscreen',
    prices: { box_og: 1165000, box_op: 1206000, fabric_only: 81000 },
  },
  {
    id: 'sv-uv-w96',
    series: 'UV Protect Screen',
    label: 'Serge Ferrari W96',
    codes: ['W96', 'Serge Ferrari'],
    colorHex: '#3B464F',
    opacityLevel: 'Sunscreen',
    prices: { box_og: 1414000, box_op: 1454000, fabric_only: 98000 },
  },
  // Luxury Line - Serge Ferrari
  {
    id: 'sv-lux-s99',
    series: 'Luxury Line - Serge Ferrari',
    label: 'Serge Ferrari S99 | S96',
    codes: ['S99', 'S96', 'Serge Ferrari'],
    colorHex: '#5B5650',
    opacityLevel: 'Sunscreen',
    prices: { box_og: 1303000, box_op: 1344000, fabric_only: 91000 },
  },
];

export function getVerticalMatrixRow(id: string): VerticalMatrixRow {
  return (
    SHARPPOINT_VERTICAL_MATRIX.find((r) => r.id === id) ||
    SHARPPOINT_VERTICAL_MATRIX.find((r) => r.id === 'sv-bos-6011') ||
    SHARPPOINT_VERTICAL_MATRIX[0]
  );
}

export function getVerticalSystem(id: VerticalSystemId): VerticalSystemSpec {
  return (
    VERTICAL_SYSTEMS.find((s) => s.id === id) ||
    VERTICAL_SYSTEMS[0]
  );
}
