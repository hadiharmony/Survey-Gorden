import {
  RailBendingToolId,
  RailDecorativeBrand,
  RailDecorativeFinish,
  RailMotorBrand,
} from '../types/gorden';

export interface ManualRailVariant {
  id: string;
  label: string;
  colors: string[];
  colorHex: string;
  perMeter?: number;
  perBatang?: number;
  paket20?: number;
  batangKosong?: number;
  perMeterCurved?: number; // Super Track direct curved rate
  allowCurve25x?: boolean; // SP 82 EP Cream curve 2.5x
}

export interface ManualRailProduct {
  id: string;
  name: string;
  family: string;
  page: number;
  profileDim: string;
  maxLoadKg?: number;
  minOrderM: number;
  systemType: 'CT' | 'ST' | 'HD' | 'Heavy Duty';
  highlights: string;
  variants: ManualRailVariant[];
  componentsSummary: string[];
}

export interface MotorizedItem {
  id: string;
  brand: RailMotorBrand;
  name: string;
  price: number; // before 20% motorized discount
  note?: string;
}

export interface MotorizedTrackItem {
  id: string;
  brand: RailMotorBrand;
  name: string;
  pricePerMeter: number; // before 20% motorized discount
  minChargeM: number;
}

export interface DecorativeRailSpec {
  id: RailDecorativeBrand;
  name: string;
  page: number;
  diameterNote: string;
  finishes: Record<
    RailDecorativeFinish,
    {
      label: string;
      colors: string[];
      rodPolos: number; // /btg (kosong)
      rodGaris: number; // /btg (kosong)
      endCapPolos: number; // /pcs
      endCapAster?: number; // /pcs (Vipo White/Brown)
      bracket: number; // /pcs
      ring: number; // /pcs
    }
  >;
  notes: string[];
}

export const RAIL_BROCHURE_PAGES = [
  { id: '24', label: 'Hal. 24 · Flexi CT / ST / HD', src: '/assets/aistudio/Screenshot_20261226-200141_2_fde2402e.jpg' },
  { id: '25', label: 'Hal. 25 · Grande / Pico / Smoothflow', src: '/assets/aistudio/Screenshot_20261226-200155_2_be189902.jpg' },
  { id: '26', label: 'Hal. 26 · Alpha & Focus', src: '/assets/aistudio/Screenshot_20261226-200205_2_30b00c9b.jpg' },
  { id: '27', label: 'Hal. 27 · 82 Track (CT / ST)', src: '/assets/aistudio/Screenshot_20261226-200226_2_0beb4c2b.jpg' },
  { id: '28', label: 'Hal. 28 · 81 & Silent Track', src: '/assets/aistudio/Screenshot_20261226-200239_2_1d1e80c6.jpg' },
  { id: '29', label: 'Hal. 29 · Prima & Econo', src: '/assets/aistudio/Screenshot_20261226-200249_2_6ab5119c.jpg' },
  { id: '30', label: 'Hal. 30 · Super Track', src: '/assets/aistudio/Screenshot_20261226-200258_2_f9ff89c3.jpg' },
  { id: '31', label: 'Hal. 31 · Motorized System', src: '/assets/aistudio/Screenshot_20261226-200311_2_d784ebf4.jpg' },
  { id: '32', label: 'Hal. 32 · Forta Track', src: '/assets/aistudio/Screenshot_20261226-200324_2_560f4944.jpg' },
  { id: '33', label: 'Hal. 33 · Vipo Track', src: '/assets/aistudio/Screenshot_20261226-200339_2_ffff9943.jpg' },
] as const;

export const RAIL_COMMON = {
  installManualPerMeterNetto: 11000,
  installManualMinM: 15,
  installMotorSurabayaPerSetNetto: 250000,
  installMotorBodetabekPerSetNetto: 450000,
  motorizedCurvedPct: 0.6, // +60% harga track reguler
  motorizedSnakeFoldPerMeter: 985000, // +Rp 985.000/m sebelum diskon 20%
} as const;

export const RAIL_BENDING_TOOLS: {
  id: RailBendingToolId;
  label: string;
  priceNetto: number;
}[] = [
  { id: 'none', label: 'Tanpa Alat Lengkung', priceNetto: 0 },
  { id: 'flexi_std', label: 'Alat Lengkung Rel Flexi Std / Pico (netto)', priceNetto: 800000 },
  { id: 'flexi_hd', label: 'Alat Lengkung Rel Flexi HD / Grande (netto)', priceNetto: 1200000 },
];

/* ---------- Manual & Heavy Duty Tracks (Hal. 24–30) ---------- */
export const SHARPPOINT_MANUAL_RAILS: ManualRailProduct[] = [
  // Hal. 24 — Flexi Track
  {
    id: 'flexi-ct',
    name: 'Flexi Track CT',
    family: 'Flexi Track',
    page: 24,
    profileDim: '0.9 × 1.6 cm',
    minOrderM: 1,
    systemType: 'CT',
    highlights: 'Rel fleksibel lengkung CT (Manual / Wand). Isi 1 btg: rel 6m, 60 carrier, 6 end cup, 6/3 bracket.',
    variants: [
      { id: 'silver', label: 'Silver', colors: ['Silver'], colorHex: '#C8CFD6', perMeter: 140000, perBatang: 570000, paket20: 10400000, batangKosong: 265000 },
      { id: 'white-black', label: 'White / Black', colors: ['White', 'Black'], colorHex: '#F3F4F6', perMeter: 150000, perBatang: 630000, paket20: 11410000, batangKosong: 325000 },
      { id: 'cream', label: 'Cream', colors: ['Cream'], colorHex: '#F2EBD9', perMeter: 170000, perBatang: 665000, paket20: 13000000, batangKosong: 350000 },
    ],
    componentsSummary: ['Carrier/Roda 4.850/pcs', 'End Cup 6.000/pcs', 'Bracket Single 13.500/pcs', 'Bracket Double 32.000/pcs'],
  },
  {
    id: 'flexi-st',
    name: 'Flexi Track ST (S-Track)',
    family: 'Flexi Track',
    page: 24,
    profileDim: '0.9 × 1.6 cm',
    minOrderM: 1,
    systemType: 'ST',
    highlights: 'Rel fleksibel gelombang S-Track (Manual / Wand). Isi 1 btg: 96 ripple carrier, 90 hook single, 6 double, link 6m, tape 12m.',
    variants: [
      { id: 'silver', label: 'Silver', colors: ['Silver'], colorHex: '#C8CFD6', perMeter: 360000, perBatang: 1550000, paket20: 24700000, batangKosong: 265000 },
      { id: 'white', label: 'White', colors: ['White'], colorHex: '#F3F4F6', perMeter: 385000, perBatang: 1630000, paket20: 26000000, batangKosong: 325000 },
      { id: 'cream', label: 'Cream', colors: ['Cream'], colorHex: '#F2EBD9', perMeter: 395000, perBatang: 1700000, paket20: 27800000, batangKosong: 350000 },
    ],
    componentsSummary: ['Ripple Carrier 5.200/pcs', 'Ripple Hook S 2.650 / D 3.900', 'Link Chain 9.200/m', 'Ripple Tape 48.500/m', 'End Cup 6.500/pcs'],
  },
  {
    id: 'flexi-hd',
    name: 'Flexi Track HD',
    family: 'Flexi Track',
    page: 24,
    profileDim: '1.2 × 1.9 cm',
    minOrderM: 1,
    systemType: 'HD',
    highlights: 'Dapat menggunakan komponen H&H dan Carrier "G". Isi 1 btg: rel 6m, 60 carrier, 6 end cup, 6/3 bracket.',
    variants: [
      { id: 'std', label: 'White / Cream', colors: ['White', 'Cream'], colorHex: '#EDE8DC', perMeter: 198000, perBatang: 824000, paket20: 13700000, batangKosong: 440000 },
    ],
    componentsSummary: ['Carrier 6.800/pcs', 'End Cup 6.800/pcs', 'Bracket Wall 16.500 / Ceiling 21.200', 'Join Track 22.300/m', 'Carrier "G" 19.600/pcs', 'Wall Bracket "U" 28.900/pcs'],
  },
  // Hal. 25 — Flexi Grande, Pico, Smoothflow
  {
    id: 'flexi-grande',
    name: 'Flexi Grande',
    family: 'Flexi Track',
    page: 25,
    profileDim: '1.2 × 2.3 cm',
    minOrderM: 1,
    systemType: 'HD',
    highlights: 'Profil I-beam besar untuk gorden tinggi/berat. Isi 1 btg: rel 6m, 60 carrier, 6 end cup, 6/3 bracket.',
    variants: [
      { id: 'white', label: 'White', colors: ['White'], colorHex: '#F3F4F6', perMeter: 200000, perBatang: 854000, paket20: 13800000, batangKosong: 460000 },
    ],
    componentsSummary: ['Carrier 6.800/pcs', 'End Cup 6.800/pcs', 'Bracket Single 16.500/pcs', 'Bracket Double 32.000/pcs'],
  },
  {
    id: 'flexi-pico',
    name: 'Flexi Pico',
    family: 'Flexi Track',
    page: 25,
    profileDim: '0.8 × 0.9 cm',
    maxLoadKg: 7.5,
    minOrderM: 1,
    systemType: 'CT',
    highlights: 'Rel fleksibel ramping untuk vitrase/gorden ringan (max load 7,5 kg).',
    variants: [
      { id: 'cream', label: 'Cream', colors: ['Cream'], colorHex: '#F2EBD9', perMeter: 53000, perBatang: 325000, paket20: 5400000, batangKosong: 260000 },
    ],
    componentsSummary: ['Carrier 600/pcs', 'End Cup 4.500/pcs', 'Bracket Single 6.000/pcs'],
  },
  {
    id: 'smoothflow',
    name: 'Smoothflow Track',
    family: 'Smoothflow',
    page: 25,
    profileDim: '27 × 22 mm (tebal 3.0mm)',
    maxLoadKg: 60,
    minOrderM: 1,
    systemType: 'Heavy Duty',
    highlights: 'NEW! Carrier bearing + PVC strip di dalam rel untuk tarikan super halus (max load 60 kg).',
    variants: [
      { id: 'white', label: 'White', colors: ['White'], colorHex: '#F8FAFC', perMeter: 440000, perBatang: 2120000, paket20: 41800000, batangKosong: 1300000 },
    ],
    componentsSummary: ['Carrier Bearing 14.500/pcs', 'End Cap 14.500/pcs', 'Bracket Ceiling/Wall 19.500/pcs'],
  },
  // Hal. 26 — Alpha & Focus
  {
    id: 'alpha-ct',
    name: 'Alpha Track CT',
    family: 'Alpha & Focus',
    page: 26,
    profileDim: '20 × 20 mm',
    maxLoadKg: 60,
    minOrderM: 1,
    systemType: 'CT',
    highlights: 'Heavy duty CT track (max load 60 kg · Pulley / Stick / Manual).',
    variants: [
      { id: 'cream', label: 'Cream', colors: ['Cream'], colorHex: '#F2EBD9', perMeter: 280000, perBatang: 1285000, paket20: 23500000 },
    ],
    componentsSummary: ['End Controller 97.000/set', 'End Cap CT 3.900/pcs', 'Carrier Set 6.400/pcs', 'Master Carrier SS 360.000/set', 'Bracket Ceiling 19.600 / Wall 45.300'],
  },
  {
    id: 'alpha-st',
    name: 'Alpha Track ST (S-Track)',
    family: 'Alpha & Focus',
    page: 26,
    profileDim: '20 × 20 mm',
    maxLoadKg: 60,
    minOrderM: 1,
    systemType: 'ST',
    highlights: 'Heavy duty S-Track (max load 60 kg · Ripple fold elegan).',
    variants: [
      { id: 'cream', label: 'Cream', colors: ['Cream'], colorHex: '#F2EBD9', perMeter: 595000, perBatang: 3000000, paket20: 47000000 },
    ],
    componentsSummary: ['End Cap ST 11.200/pcs', 'Ripple Carrier 5.200/pcs', 'Rippler Master 124.000/set', 'Bracket Double Wall 68.000 / Long 86.000'],
  },
  {
    id: 'focus-track',
    name: 'Focus Track',
    family: 'Alpha & Focus',
    page: 26,
    profileDim: '22 × 24 mm',
    maxLoadKg: 30,
    minOrderM: 1,
    systemType: 'CT',
    highlights: 'Rel kokoh max load 30 kg (Pulley / Stick / Manual).',
    variants: [
      { id: 'cream', label: 'Cream', colors: ['Cream'], colorHex: '#F2EBD9', perMeter: 270000, perBatang: 1270000, paket20: 22700000 },
    ],
    componentsSummary: ['Carrier 5.760/pcs', 'End Cap 7.730/pcs', 'Master Carrier 59.000/set', 'Controller Set 82.400/set'],
  },
  // Hal. 27 — 82 Track
  {
    id: 'sp-82-ct',
    name: 'SP 82 CT',
    family: '82 Track',
    page: 27,
    profileDim: '25 × 24 mm',
    minOrderM: 1,
    systemType: 'CT',
    highlights: 'Carrier Brown/White: Carrier H&H · EP Cream: Carrier 3 lubang (EP Cream bisa lengkung 2,5×).',
    variants: [
      { id: 'bw', label: 'Brown / White', colors: ['Brown', 'White'], colorHex: '#7A543E', perMeter: 140000, perBatang: 645000, paket20: 11640000 },
      { id: 'ep-cream', label: 'EP Cream (Bisa Lengkung 2,5×)', colors: ['EP Cream'], colorHex: '#EAE0C8', perMeter: 215000, perBatang: 980000, paket20: 18540000, allowCurve25x: true },
    ],
    componentsSummary: ['Carrier 3.900/pcs', 'End Cup 13.500/pcs', 'Controller+End Cup 85.000/set', 'Master+Overlap 69.000/set', 'Tension Pulley 76.000/pcs'],
  },
  {
    id: 'sp-82-st',
    name: 'SP 82 ST (S-Track)',
    family: '82 Track',
    page: 27,
    profileDim: '25 × 24 mm',
    minOrderM: 1,
    systemType: 'ST',
    highlights: 'Gelombang S-Track 82 (EP Cream mendukung lengkung 2,5×). Isi 1 btg: 96 ripple carrier, 90 hook S, 6 D, tape 14m.',
    variants: [
      { id: 'bw', label: 'Brown / White', colors: ['Brown', 'White'], colorHex: '#7A543E', perMeter: 490000, perBatang: 1950000, paket20: 35500000 },
      { id: 'ep-cream', label: 'EP Cream (Bisa Lengkung 2,5×)', colors: ['EP Cream'], colorHex: '#EAE0C8', perMeter: 520000, perBatang: 2150000, paket20: 39100000, allowCurve25x: true },
    ],
    componentsSummary: ['Ripple Carrier 5.200/pcs', 'Ripple Hook S 2.650 / D 3.900', 'Master+Overlap 56.700/set', 'Link Chain 9.200/m', 'Ripple Tape 48.500/m'],
  },
  // Hal. 28 — 81 Track & Silent Track
  {
    id: 'sp-81-ct',
    name: 'SP 81 CT',
    family: '81 & Silent Track',
    page: 28,
    profileDim: '23 × 17 mm',
    minOrderM: 1,
    systemType: 'CT',
    highlights: 'Rel standar kuat & ekonomis (Manual / Wand / Pulley).',
    variants: [
      { id: 'bw', label: 'Brown / White', colors: ['Brown', 'White'], colorHex: '#8A6752', perMeter: 110000, perBatang: 540000, paket20: 9800000 },
    ],
    componentsSummary: ['Carrier 2.550/pcs', 'End Cup 9.200/pcs', 'Controller Set 48.500/set', 'Master+Overlap 47.000/set'],
  },
  {
    id: 'silent-ep-hd',
    name: 'Silent Track Electro Painting HD',
    family: '81 & Silent Track',
    page: 28,
    profileDim: '28 × 25 mm',
    minOrderM: 1,
    systemType: 'HD',
    highlights: 'Tarikan senyap HD (dapat menggunakan Master Carrier H&H).',
    variants: [
      { id: 'cream', label: 'Cream', colors: ['Cream'], colorHex: '#EDE6D4', perMeter: 270000, perBatang: 1300000, paket20: 22660000 },
    ],
    componentsSummary: ['Carrier 7.800/pcs', 'End Cup 9.200/pcs', 'Bracket Single 13.500/pcs', 'Master Carrier H&H 64.000/set'],
  },
  {
    id: 'silent-pc',
    name: 'Silent Track Powder Coating',
    family: '81 & Silent Track',
    page: 28,
    profileDim: '21 × 23 mm',
    minOrderM: 1,
    systemType: 'CT',
    highlights: 'Tarikan senyap powder coating (Manual / Wand).',
    variants: [
      { id: 'cw', label: 'Cream / White', colors: ['Cream', 'White'], colorHex: '#F2EEE4', perMeter: 215000, perBatang: 995000, paket20: 18540000 },
    ],
    componentsSummary: ['Carrier 5.900/pcs', 'End Cup 7.800/pcs', 'Bracket Ceiling 13.500 / Wall 21.200'],
  },
  // Hal. 29 — Prima & Econo Track
  {
    id: 'prima-track',
    name: 'Prima Track',
    family: 'Prima & Econo',
    page: 29,
    profileDim: '24 × 16 mm',
    maxLoadKg: 15,
    minOrderM: 1,
    systemType: 'CT',
    highlights: 'Pilihan paket Komponen Prima atau Komponen Econo (max load 15 kg).',
    variants: [
      { id: 'prima', label: 'Komponen Prima (Cream)', colors: ['Cream'], colorHex: '#F1E9D8', perMeter: 155000, perBatang: 765000, paket20: 13900000 },
      { id: 'econo', label: 'Komponen Econo (Cream)', colors: ['Cream'], colorHex: '#EAE2CE', perMeter: 112500, perBatang: 610000, paket20: 10800000 },
    ],
    componentsSummary: ['Carrier 5.760/pcs', 'End Cup 2.060/pcs', 'Bracket Ceiling 13.500 / Wall 21.200'],
  },
  {
    id: 'econo-track',
    name: 'Econo Track',
    family: 'Prima & Econo',
    page: 29,
    profileDim: '21 × 14 mm',
    minOrderM: 1,
    systemType: 'CT',
    highlights: 'Rel gorden ekonomis paling populer · 4 pilihan warna.',
    variants: [
      { id: 'all', label: 'Silver / Brown / White / Gold', colors: ['Silver', 'Brown', 'White', 'Gold'], colorHex: '#C9B27A', perMeter: 54000, perBatang: 280000, paket20: 5200000 },
    ],
    componentsSummary: ['Carrier 1.550/pcs', 'End Cup 2.060/pcs', 'Bracket Ceiling/Wall 13.500/pcs'],
  },
  // Hal. 30 — Super Track (min. order 2.50 m)
  {
    id: 'super-ct',
    name: 'Super Track CT',
    family: 'Super Track',
    page: 30,
    profileDim: '28 × 22 mm (base 34mm)',
    minOrderM: 2.5,
    systemType: 'Heavy Duty',
    highlights: 'Rel jumbo heavy-duty min. order 2,50 m. Tersedia Lurus & Lengkung.',
    variants: [
      { id: 'std', label: 'Manual / Wand', colors: ['White'], colorHex: '#F3F4F6', perMeter: 760000, perMeterCurved: 1270000 },
    ],
    componentsSummary: ['Min. order 2,50 m', 'Tersedia lurus & lengkung'],
  },
  {
    id: 'super-st',
    name: 'Super Track ST',
    family: 'Super Track',
    page: 30,
    profileDim: '28 × 22 mm (base 34mm)',
    minOrderM: 2.5,
    systemType: 'ST',
    highlights: 'Rel jumbo S-Track min. order 2,50 m. Tersedia Lurus & Lengkung.',
    variants: [
      { id: 'std', label: 'Manual / Wand', colors: ['White'], colorHex: '#F3F4F6', perMeter: 1424000, perMeterCurved: 1935000 },
    ],
    componentsSummary: ['Min. order 2,50 m', 'Sistem S-Track heavy duty'],
  },
  {
    id: 'super-ct-chain',
    name: 'Super Track CT (Chain)',
    family: 'Super Track',
    page: 30,
    profileDim: '28 × 22 mm (base 34mm)',
    minOrderM: 2.5,
    systemType: 'Heavy Duty',
    highlights: 'Operasi tarik rantai (Chain Operation) · min. order 2,50 m.',
    variants: [
      { id: 'chain', label: 'Chain Operation', colors: ['White'], colorHex: '#F3F4F6', perMeter: 1288000, perMeterCurved: 1800000 },
    ],
    componentsSummary: ['Min. order 2,50 m', 'Operasi rantai (Chain)'],
  },
  {
    id: 'super-st-chain',
    name: 'Super Track ST (Chain)',
    family: 'Super Track',
    page: 30,
    profileDim: '28 × 22 mm (base 34mm)',
    minOrderM: 2.5,
    systemType: 'ST',
    highlights: 'S-Track operasi tarik rantai (Chain Operation) · min. order 2,50 m.',
    variants: [
      { id: 'chain', label: 'Chain Operation', colors: ['White'], colorHex: '#F3F4F6', perMeter: 2000000, perMeterCurved: 2515000 },
    ],
    componentsSummary: ['Min. order 2,50 m', 'S-Track operasi rantai'],
  },
];

/* ---------- Motorized Curtain Track System (Hal. 31 — Diskon 20%) ---------- */
export const MOTORIZED_BRAND_LABELS: Record<RailMotorBrand, string> = {
  somfy: 'Somfy',
  raex: 'Raex',
  novo: 'NOVO',
  stage: 'Stage Track',
};

export const MOTORIZED_TRACKS: MotorizedTrackItem[] = [
  { id: 'smf-glydea-silent', brand: 'somfy', name: 'Glydea Track Silent', pricePerMeter: 2400000, minChargeM: 2.6 },
  { id: 'smf-glydea-reg', brand: 'somfy', name: 'Glydea Track Regular', pricePerMeter: 1100000, minChargeM: 2.6 },
  { id: 'raex-track', brand: 'raex', name: 'Raex Track', pricePerMeter: 1200000, minChargeM: 2.6 },
  { id: 'novo-track', brand: 'novo', name: 'Novo Track', pricePerMeter: 988000, minChargeM: 2.6 },
  { id: 'novo-n31-led', brand: 'novo', name: 'Novo N31 LED Track', pricePerMeter: 1230000, minChargeM: 2.6 },
  { id: 'stage-at7601-trk', brand: 'stage', name: 'Stage AT7601 Track', pricePerMeter: 2850000, minChargeM: 5.0 },
  { id: 'stage-mjl600-trk', brand: 'stage', name: 'Stage MJL600 Track', pricePerMeter: 1980000, minChargeM: 5.0 },
];

export const MOTORIZED_MOTORS: MotorizedItem[] = [
  // Somfy
  { id: 'smf-movelite-wt', brand: 'somfy', name: 'Movelite 35 WT', price: 7660000 },
  { id: 'smf-movelite-rts', brand: 'somfy', name: 'Movelite 35 RTS', price: 9800000 },
  { id: 'smf-irismo-wt', brand: 'somfy', name: 'Irismo Plus 35 WT', price: 7660000 },
  { id: 'smf-irismo-rts', brand: 'somfy', name: 'Irismo Plus 35 RTS', price: 9800000 },
  { id: 'smf-glydea-35wt', brand: 'somfy', name: 'Glydea Ultra 35e WT', price: 14000000 },
  { id: 'smf-glydea-35rts', brand: 'somfy', name: 'Glydea Ultra 35e RTS', price: 11650000 },
  { id: 'smf-glydea-60wt', brand: 'somfy', name: 'Glydea Ultra 60e WT', price: 15300000 },
  { id: 'smf-glydea-60rts', brand: 'somfy', name: 'Glydea Ultra 60e RTS', price: 17700000 },
  // Raex
  { id: 'raex-mp82', brand: 'raex', name: 'DC MP 82 Tuya', price: 2100000 },
  { id: 'raex-p35-30', brand: 'raex', name: 'P35 Extendable 1.8–3.0 m', price: 4100000 },
  { id: 'raex-p35-40', brand: 'raex', name: 'P35 Extendable 2.3–4.0 m', price: 4500000 },
  { id: 'raex-p35-45', brand: 'raex', name: 'P35 Extendable 2.5–4.5 m', price: 5100000 },
  // Novo
  { id: 'novo-n21-4a5', brand: 'novo', name: 'Curtain N21-4A5 -1.2N', price: 2200000 },
  { id: 'novo-n21-tuya', brand: 'novo', name: 'Curtain N21-3E -1.2N TUYA', price: 2800000 },
  { id: 'novo-n21-3e', brand: 'novo', name: 'Curtain N21-3E -1.2N', price: 2000000 },
  { id: 'novo-ext-300', brand: 'novo', name: 'Curtain Extendable 167–300', price: 3750000 },
  { id: 'novo-ext-450', brand: 'novo', name: 'Curtain Extendable 242–450', price: 4250000 },
  { id: 'novo-n31-led', brand: 'novo', name: 'N31-3E-1.5 LED TUYA', price: 2500000 },
  // Stage
  { id: 'stage-at7601', brand: 'stage', name: 'Stage AT7601 [200 kg]', price: 19800000 },
  { id: 'stage-mjl600', brand: 'stage', name: 'Stage MJL600 WT [120 kg]', price: 18600000 },
];

export const MOTORIZED_CONTROLLERS: MotorizedItem[] = [
  // Somfy
  { id: 'smf-situo-1', brand: 'somfy', name: 'Remote Situo RTS - 1 Ch', price: 988000 },
  { id: 'smf-pure-1', brand: 'somfy', name: 'Remote Situo Pure - 1 Ch', price: 1490000 },
  { id: 'smf-pure-2', brand: 'somfy', name: 'Remote Situo Pure - 2 Ch', price: 2260000 },
  { id: 'smf-pure-5', brand: 'somfy', name: 'Remote Situo Pure - 5 Ch', price: 2660000 },
  { id: 'smf-telis-16', brand: 'somfy', name: 'Telis RTS Pure - 16 Ch', price: 9300000 },
  { id: 'smf-smoove', brand: 'somfy', name: 'Smoove Origin RTS Frame', price: 1650000 },
  { id: 'smf-recv', brand: 'somfy', name: 'Universal Receiver RTS', price: 7050000 },
  // Raex
  { id: 'raex-yr5302', brand: 'raex', name: 'Raex YR 5302 - 1 Ch', price: 360000 },
  // Novo
  { id: 'novo-btn-5', brand: 'novo', name: 'Transmitter Button Black - 5 Ch', price: 660000 },
  { id: 'novo-stick-1', brand: 'novo', name: 'Stick-on Transmitter - 1 Ch', price: 560000 },
  { id: 'novo-stick-5', brand: 'novo', name: 'Stick-on Transmitter - 5 Ch', price: 660000 },
  { id: 'novo-n13-1', brand: 'novo', name: 'Transmitter N13 LED - 1 Ch', price: 520000 },
  { id: 'novo-n13-6', brand: 'novo', name: 'Transmitter N13 LED - 6 Ch', price: 650000 },
  // Stage
  { id: 'stage-at7601-rmt', brand: 'stage', name: 'Stage AT7601 Remote', price: 650000 },
  { id: 'stage-mjl600-rmt', brand: 'stage', name: 'Stage MJL600 Remote', price: 621000 },
];

/* ---------- Decorative Rod Tracks: Forta (Hal. 32) & Vipo (Hal. 33) ---------- */
export const DECORATIVE_RAILS: Record<RailDecorativeBrand, DecorativeRailSpec> = {
  forta: {
    id: 'forta',
    name: 'Forta Track',
    page: 32,
    diameterNote: 'Batang dekoratif aluminium · Endcap Minimalis / Crown',
    finishes: {
      standard: {
        label: 'Brown / White / Black',
        colors: ['Brown', 'White', 'Black'],
        rodPolos: 626000,
        rodGaris: 495000,
        endCapPolos: 40000,
        bracket: 47500,
        ring: 1500,
      },
      metallic: {
        label: 'Gold / Silver',
        colors: ['Gold', 'Silver'],
        rodPolos: 730000,
        rodGaris: 588000,
        endCapPolos: 62500,
        bracket: 88000,
        ring: 5500,
      },
    },
    notes: [
      'Endcap minimalis Brown/White/Black: pilihan art ring Silver / Gold.',
      'Endcap minimalis Gold/Silver: pilihan art ring Black / Gold.',
      'Bracket besi single tersedia 5 warna · Ring PP Plastic 5 warna.',
    ],
  },
  vipo: {
    id: 'vipo',
    name: 'Vipo Track (Ø 28 mm)',
    page: 33,
    diameterNote: 'Batang dekoratif diameter 28 mm · Endcap Polos / Aster',
    finishes: {
      standard: {
        label: 'White / Brown',
        colors: ['White', 'Brown'],
        rodPolos: 520000,
        rodGaris: 450000,
        endCapPolos: 15000,
        endCapAster: 36000,
        bracket: 47500,
        ring: 1500,
      },
      metallic: {
        label: 'Silver / Gold',
        colors: ['Silver', 'Gold'],
        rodPolos: 600000,
        rodGaris: 550000,
        endCapPolos: 35000,
        bracket: 88000,
        ring: 5500,
      },
    },
    notes: [
      'Headrail Vipo Garis & Polos diameter 28 mm (Gold / Silver / White / Dark Brown).',
      'Endcap Aster tersedia untuk White-Silver, White-Gold, Brown-Silver, Brown-Gold.',
      'Bracket besi single 4 warna · Ring PP Plastic 5 warna.',
    ],
  },
};

export function getManualRail(id?: string): ManualRailProduct {
  return SHARPPOINT_MANUAL_RAILS.find((r) => r.id === id) || SHARPPOINT_MANUAL_RAILS[0];
}

export function getManualRailVariant(product: ManualRailProduct, variantId?: string): ManualRailVariant {
  return product.variants.find((v) => v.id === variantId) || product.variants[0];
}

export function getMotorTrack(id?: string): MotorizedTrackItem {
  return MOTORIZED_TRACKS.find((t) => t.id === id) || MOTORIZED_TRACKS[0];
}

export function getMotorItem(id?: string): MotorizedItem {
  return MOTORIZED_MOTORS.find((m) => m.id === id) || MOTORIZED_MOTORS[0];
}

export function getControllerItem(id?: string): MotorizedItem | undefined {
  if (!id || id === 'none') return undefined;
  return MOTORIZED_CONTROLLERS.find((c) => c.id === id);
}
