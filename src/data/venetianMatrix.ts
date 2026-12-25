import { VenetianGroupId, VenetianGroupSpec, VenetianVariant } from '../types/gorden';

export const VENETIAN_ADDONS = {
  combo3MarkupPct: 10,
  combo5MarkupPct: 20,
  installRatePerM2Netto: 11000,
  installMinM2: 15,
  holdDownBracketPerPcs: 6500,
  slopedComponentPerSetNetto: 125000,
  motorInstallPerSetNetto: 250000,
  box50MotorizedPerMeter: 808000,
  motorNovoWt: 3500000,
  motorNovoTuya: 2800000,
};

export const VENETIAN_GROUPS: VenetianGroupSpec[] = [
  {
    id: 'vb25_manual',
    name: 'Venetian Blinds 25mm Manual',
    shortName: '25mm Manual',
    slatLabel: '25 mm',
    note: 'Stick akrilik & tali tarik standar',
  },
  {
    id: 'vb50_cord',
    name: 'Venetian Blinds 50mm Manual Cord System',
    shortName: '50mm Cord',
    slatLabel: '50 mm',
    note: 'Daun lebar 50 mm sistem tali',
  },
  {
    id: 'vb25_stick',
    name: 'Venetian Blinds 25mm One Control Acrylic Stick',
    shortName: '25mm One Control Stick',
    slatLabel: '25 mm',
    note: 'Kontrol putar & tarik dalam satu stik',
  },
  {
    id: 'vb50_lantex',
    name: 'Fabric Venetian Blinds LANTEX 50mm Manual',
    shortName: 'LANTEX 50mm',
    slatLabel: '50 mm',
    note: 'Daun bahan fabric Lantex 50 mm',
  },
  {
    id: 'vb25_chain',
    name: 'Venetian Blinds 25mm One Control Chain',
    shortName: 'One Control Chain',
    slatLabel: '25 / 50 mm',
    note: 'Satu rantai untuk tilt & angkat daun',
  },
  {
    id: 'vb25_antispy',
    name: 'Venetian Blinds Anti-Spy 25mm Manual Control',
    shortName: 'Anti-Spy 25mm',
    slatLabel: '25 mm',
    isNew: true,
    note: 'Tanpa lubang tali terlihat di depan (privasi ekstra)',
  },
];

export const SHARPPOINT_VENETIAN_VARIANTS: VenetianVariant[] = [
  // 25mm Manual
  {
    id: 'vn-25m-deluxe',
    groupId: 'vb25_manual',
    slatName: 'Deluxe Slat',
    slatWidthMm: 25,
    pricelistPerM2: 415000,
    colorHex: '#B6BDC4',
    opacityLevel: 'Solid',
  },
  {
    id: 'vn-25m-perf',
    groupId: 'vb25_manual',
    slatName: 'Perforated Slat',
    slatWidthMm: 25,
    pricelistPerM2: 491000,
    colorHex: '#9DA5AE',
    opacityLevel: 'Semi-Sheer',
  },
  {
    id: 'vn-25m-wood',
    groupId: 'vb25_manual',
    slatName: 'Wooden Motive Slat',
    slatWidthMm: 25,
    pricelistPerM2: 572000,
    colorHex: '#8E684A',
    opacityLevel: 'Solid',
  },
  // 50mm Manual Cord System
  {
    id: 'vn-50c-deluxe',
    groupId: 'vb50_cord',
    slatName: 'Deluxe Slat',
    slatWidthMm: 50,
    pricelistPerM2: 676000,
    colorHex: '#7FA5C2',
    opacityLevel: 'Solid',
  },
  // 25mm One Control Acrylic Stick
  {
    id: 'vn-25s-deluxe',
    groupId: 'vb25_stick',
    slatName: 'Deluxe Slat',
    slatWidthMm: 25,
    pricelistPerM2: 508000,
    colorHex: '#C2534D',
    opacityLevel: 'Solid',
  },
  {
    id: 'vn-25s-perf',
    groupId: 'vb25_stick',
    slatName: 'Perforated Slat',
    slatWidthMm: 25,
    pricelistPerM2: 597000,
    colorHex: '#B97875',
    opacityLevel: 'Semi-Sheer',
  },
  {
    id: 'vn-25s-wood',
    groupId: 'vb25_stick',
    slatName: 'Wooden Motive Slat',
    slatWidthMm: 25,
    pricelistPerM2: 676000,
    colorHex: '#8B6549',
    opacityLevel: 'Solid',
  },
  // Fabric Venetian Blinds LANTEX 50mm Manual
  {
    id: 'vn-50l-fabric',
    groupId: 'vb50_lantex',
    slatName: 'Fabric Slat',
    slatWidthMm: 50,
    pricelistPerM2: 1450000,
    colorHex: '#E5E2DC',
    opacityLevel: 'Dimout',
  },
  // 25mm One Control Chain (includes 50mm Deluxe & 50mm Lantex)
  {
    id: 'vn-ch-25-deluxe',
    groupId: 'vb25_chain',
    slatName: 'Deluxe Slat',
    slatWidthMm: 25,
    pricelistPerM2: 508000,
    colorHex: '#C6A3A0',
    opacityLevel: 'Solid',
  },
  {
    id: 'vn-ch-25-perf',
    groupId: 'vb25_chain',
    slatName: 'Perforated Slat',
    slatWidthMm: 25,
    pricelistPerM2: 597000,
    colorHex: '#B69492',
    opacityLevel: 'Semi-Sheer',
  },
  {
    id: 'vn-ch-25-wood',
    groupId: 'vb25_chain',
    slatName: 'Wooden Motive Slat',
    slatWidthMm: 25,
    pricelistPerM2: 676000,
    colorHex: '#8A6449',
    opacityLevel: 'Solid',
  },
  {
    id: 'vn-ch-50-deluxe',
    groupId: 'vb25_chain',
    slatName: '50 mm Deluxe Slat',
    slatWidthMm: 50,
    pricelistPerM2: 971000,
    colorHex: '#92A4B4',
    opacityLevel: 'Solid',
  },
  {
    id: 'vn-ch-50-lantex',
    groupId: 'vb25_chain',
    slatName: '50 mm Lantex',
    slatWidthMm: 50,
    pricelistPerM2: 1548000,
    colorHex: '#DFDCD5',
    opacityLevel: 'Dimout',
  },
  // Anti-Spy 25mm Manual Control
  {
    id: 'vn-as-deluxe',
    groupId: 'vb25_antispy',
    slatName: 'Deluxe Slat',
    slatWidthMm: 25,
    pricelistPerM2: 460000,
    colorHex: '#B7CFD8',
    opacityLevel: 'Blackout',
  },
  {
    id: 'vn-as-perf',
    groupId: 'vb25_antispy',
    slatName: 'Perforated Slat',
    slatWidthMm: 25,
    pricelistPerM2: 545000,
    colorHex: '#9EB8C3',
    opacityLevel: 'Semi-Sheer',
  },
  {
    id: 'vn-as-wood',
    groupId: 'vb25_antispy',
    slatName: 'Wooden Motive Slat',
    slatWidthMm: 25,
    pricelistPerM2: 634000,
    colorHex: '#8B664B',
    opacityLevel: 'Blackout',
  },
];

export function getVenetianVariant(id: string): VenetianVariant {
  return (
    SHARPPOINT_VENETIAN_VARIANTS.find((v) => v.id === id) ||
    SHARPPOINT_VENETIAN_VARIANTS[0]
  );
}

export function getVenetianGroup(id: VenetianGroupId): VenetianGroupSpec {
  return (
    VENETIAN_GROUPS.find((g) => g.id === id) ||
    VENETIAN_GROUPS[0]
  );
}
