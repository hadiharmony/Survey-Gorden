import {
  HnhCurvedRailId,
  HnhPipeId,
  HnhProfileId,
  HnhTrackShape,
} from '../types/gorden';

export interface HnhProfileSpec {
  id: HnhProfileId;
  name: string;
  shortName: string;
  page: '22' | '23';
  dimensions: string;
  colors: string[];
  hasSilentStrip: boolean;
  hasBearing: boolean;
  pricePerMeter: number; // <INC. STANDARD CARRIER> / komplit
  pricePerBar: number; // 6 m' + isi
  pricePerPack20: number; // 20 btg
  pricePerBarEmpty?: number; // Curvo only
  // Curved rail prices specific to profile
  curved45Price: number;
  curved90Price: number;
  // Connecting pipe prices specific to profile
  pipe35_60: number;
  pipe55_100: number;
  pipe75_140: number;
  // Hardware prices specific to profile
  carrierName: string;
  carrierPrice: number;
  endCupPrice: number;
  singleCeilingBracket: number;
  shortCeilingBracket: number;
  longBracket: number;
  singleWallBracket: number;
  wallUBracket: number;
  doubleRailConnector: number;
  curvedConnector: number;
}

export const HNH_PROFILES: Record<HnhProfileId, HnhProfileSpec> = {
  low_profile: {
    id: 'low_profile',
    name: 'Low Profile H&H',
    shortName: 'Low Profile',
    page: '22',
    dimensions: '2,0 × 1,9 cm',
    colors: ['Brown', 'Silver', 'White'],
    hasSilentStrip: false,
    hasBearing: false,
    pricePerMeter: 125000,
    pricePerBar: 550000,
    pricePerPack20: 9300000,
    curved45Price: 150000,
    curved90Price: 210000,
    pipe35_60: 156000,
    pipe55_100: 169000,
    pipe75_140: 204000,
    carrierName: 'Standard Carrier',
    carrierPrice: 2550,
    endCupPrice: 6500,
    singleCeilingBracket: 13500,
    shortCeilingBracket: 26500,
    longBracket: 46000,
    singleWallBracket: 13500,
    wallUBracket: 31000,
    doubleRailConnector: 60500,
    curvedConnector: 67000,
  },
  high_profile: {
    id: 'high_profile',
    name: 'High Profile H&H',
    shortName: 'High Profile',
    page: '22',
    dimensions: '2,3 × 1,9 cm',
    colors: ['White'],
    hasSilentStrip: false,
    hasBearing: false,
    pricePerMeter: 150000,
    pricePerBar: 720000,
    pricePerPack20: 12360000,
    curved45Price: 216000,
    curved90Price: 293000,
    pipe35_60: 156000,
    pipe55_100: 169000,
    pipe75_140: 204000,
    carrierName: 'Standard Carrier',
    carrierPrice: 2550,
    endCupPrice: 6500,
    singleCeilingBracket: 13500,
    shortCeilingBracket: 26500,
    longBracket: 46000,
    singleWallBracket: 13500,
    wallUBracket: 31000,
    doubleRailConnector: 60500,
    curvedConnector: 67000,
  },
  silent_pvc: {
    id: 'silent_pvc',
    name: 'Silent PVC Strip H&H',
    shortName: 'Silent PVC',
    page: '22',
    dimensions: '2,0 × 1,9 cm',
    colors: ['White'],
    hasSilentStrip: true,
    hasBearing: false,
    pricePerMeter: 156000,
    pricePerBar: 765000,
    pricePerPack20: 14100000,
    curved45Price: 187000,
    curved90Price: 259000,
    pipe35_60: 156000,
    pipe55_100: 169000,
    pipe75_140: 204000,
    carrierName: 'Standard Carrier',
    carrierPrice: 2550,
    endCupPrice: 6500,
    singleCeilingBracket: 13500,
    shortCeilingBracket: 26500,
    longBracket: 46000,
    singleWallBracket: 13500,
    wallUBracket: 31000,
    doubleRailConnector: 60500,
    curvedConnector: 67000,
  },
  curvo: {
    id: 'curvo',
    name: 'H&H Curvo (Bearing + PVC Strip)',
    shortName: 'H&H Curvo',
    page: '23',
    dimensions: '2,3 × 2,9 cm',
    colors: ['White'],
    hasSilentStrip: true,
    hasBearing: true,
    pricePerMeter: 390000,
    pricePerBar: 1900000,
    pricePerPack20: 34000000,
    pricePerBarEmpty: 1100000,
    curved45Price: 650000,
    curved90Price: 900000,
    pipe35_60: 192000,
    pipe55_100: 229000,
    pipe75_140: 284000,
    carrierName: 'Curvo Carrier (Bearing)',
    carrierPrice: 14500,
    endCupPrice: 14500,
    singleCeilingBracket: 13000,
    shortCeilingBracket: 26500,
    longBracket: 57000,
    singleWallBracket: 17000,
    wallUBracket: 31000,
    doubleRailConnector: 84000,
    curvedConnector: 87000,
  },
};

export const HNH_PROFILE_LIST: HnhProfileSpec[] = [
  HNH_PROFILES.low_profile,
  HNH_PROFILES.high_profile,
  HNH_PROFILES.silent_pvc,
  HNH_PROFILES.curvo,
];

export const HNH_SHAPES: {
  id: HnhTrackShape;
  label: string;
  shortLabel: string;
  defaultCurvedQty: number;
  desc: string;
}[] = [
  {
    id: 'straight',
    label: 'Tipe Lurus (--)',
    shortLabel: 'Lurus',
    defaultCurvedQty: 0,
    desc: 'Bentang lurus dinding ke dinding',
  },
  {
    id: 'l_type',
    label: 'Tipe L (1 sudut)',
    shortLabel: 'L Type',
    defaultCurvedQty: 1,
    desc: 'Sekat 2 sisi dengan 1 lengkungan sudut',
  },
  {
    id: 'u_type',
    label: 'Tipe U (2 sudut)',
    shortLabel: 'U Type',
    defaultCurvedQty: 2,
    desc: 'Sekat 3 sisi mengelilingi bed pasien',
  },
];

export const HNH_COMMON_COMPONENTS = {
  // Isi 1 Batang <CT HEAD RAIL>
  barLengthM: 6,
  carriersPerBar: 60,
  endCupsPerBar: 6,
  bracketsSinglePerBar: 6,
  bracketsDoublePerBar: 3,
  // Komponen tambahan Hal. 22
  gCarrierPerPcs: 10500,
  doubleCeilingBracketPerPcs: 32000,
  doubleWallBracketPerPcs: 32000,
  masterCarrierOverlapPerSet: 64000,
  jointInsidePerPcs: 22200,
  controllerEndCupPerSet: 49500,
  jointPlasticPerPcs: 17500,
  // Custom bending (Hal. 22 & 23)
  seamlessBend90PerPoint: 140000,
  malBendMultiplier: 2.5, // 2.5× harga per meter/m
  // Footnotes (Hal. 22 & 23)
  minChargeWidthCm: 100,
  installRatePerMNetto: 11000,
  installMinM: 15,
};

export function getHnhCurvedRailOptions(profileId: HnhProfileId): {
  id: HnhCurvedRailId;
  label: string;
  price: number;
}[] {
  const p = HNH_PROFILES[profileId];
  return [
    { id: 'none', label: 'Tanpa Curved Rail', price: 0 },
    { id: 'r45', label: `Curved Rail 45 cm (${p.shortName})`, price: p.curved45Price },
    { id: 'r90', label: `Curved Rail 90 cm (${p.shortName})`, price: p.curved90Price },
  ];
}

export function getHnhPipeOptions(profileId: HnhProfileId): {
  id: HnhPipeId;
  label: string;
  price: number;
}[] {
  const p = HNH_PROFILES[profileId];
  return [
    { id: 'none', label: 'Tanpa Connecting Pipe (Tempel Plafon/Dinding)', price: 0 },
    { id: '35_60', label: 'Connecting Pipe 35–60 cm', price: p.pipe35_60 },
    { id: '55_100', label: 'Connecting Pipe 55–100 cm', price: p.pipe55_100 },
    { id: '75_140', label: 'Connecting Pipe 75–140 cm', price: p.pipe75_140 },
  ];
}

export function getRecommendedHnhPipeCount(
  totalTrackM: number,
  shape: HnhTrackShape
): number {
  const base = Math.max(2, Math.ceil(totalTrackM / 1.5) + 1);
  if (shape === 'u_type') return Math.max(4, base);
  if (shape === 'l_type') return Math.max(3, base);
  return base;
}
