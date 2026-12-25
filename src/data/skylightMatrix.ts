import { SkylightBottomRailId, SkylightModel, SkylightTubeId, SkylightWireId } from '../types/gorden';

export interface SkylightGridColumn {
  id: string;
  label: string;
  minCm: number;
  maxCm: number;
  sampleCm: number;
}

export interface SkylightGridRow {
  id: string;
  widthLabel: string;
  minCm: number;
  maxCm: number;
  sampleCm: number;
  prices: Record<string, number | null>;
}

export interface SkylightFabricOption {
  id: string;
  group: 'Standar' | 'UV Protect Screen' | 'Luxury Line - Serge Ferrari';
  label: string;
  pricePerM2: number;
  swatchHex: string;
}

export interface SkylightMotorOption {
  id: string;
  brand: 'Somfy' | 'Novo' | 'SP Tube' | 'DOOYA';
  label: string;
  pricePerUnit: number;
}

export interface SkylightControllerOption {
  id: string;
  brand: 'Somfy' | 'Novo' | 'SP' | 'DOOYA';
  label: string;
  pricePerPcs: number;
}

/* ---------- Page 16: Skylight Flat Grid (Lebar × Panjang / Kedepan) ---------- */
export const SKYLIGHT_FLAT_COLS: SkylightGridColumn[] = [
  { id: 'l2', label: '0–2.00 m', minCm: 0, maxCm: 200, sampleCm: 200 },
  { id: 'l3', label: '2.01–3.00 m', minCm: 201, maxCm: 300, sampleCm: 280 },
  { id: 'l4', label: '3.01–4.00 m', minCm: 301, maxCm: 400, sampleCm: 360 },
  { id: 'l5', label: '4.01–5.00 m', minCm: 401, maxCm: 500, sampleCm: 460 },
  { id: 'l6', label: '5.01–6.00 m', minCm: 501, maxCm: 600, sampleCm: 560 },
  { id: 'l7', label: '6.01–7.00 m', minCm: 601, maxCm: 700, sampleCm: 660 },
  { id: 'l8', label: '7.01–8.00 m', minCm: 701, maxCm: 800, sampleCm: 760 },
];

export const SKYLIGHT_FLAT_ROWS: SkylightGridRow[] = [
  {
    id: 'fw150',
    widthLabel: 's/d 1.50 m',
    minCm: 0,
    maxCm: 150,
    sampleCm: 150,
    prices: {
      l2: 8223000,
      l3: 8407000,
      l4: 8605000,
      l5: 9040000,
      l6: 9224000,
      l7: 9421000,
      l8: 9922000,
    },
  },
  {
    id: 'fw200',
    widthLabel: '1.51 s/d 2.00 m',
    minCm: 151,
    maxCm: 200,
    sampleCm: 200,
    prices: {
      l2: 8934000,
      l3: 9119000,
      l4: 9304000,
      l5: 9804000,
      l6: 9988000,
      l7: 10173000,
      l8: 10687000,
    },
  },
  {
    id: 'fw250',
    widthLabel: '2.01 s/d 2.50 m',
    minCm: 201,
    maxCm: 250,
    sampleCm: 250,
    prices: {
      l2: 9646000,
      l3: 9831000,
      l4: 10014000,
      l5: 10528000,
      l6: 10713000,
      l7: 10898000,
      l8: 11412000,
    },
  },
  {
    id: 'fw300',
    widthLabel: '2.51 s/d 3.00 m',
    minCm: 251,
    maxCm: 300,
    sampleCm: 290,
    prices: {
      l2: 11055000,
      l3: 11319000,
      l4: 11569000,
      l5: 12136000,
      l6: 12386000,
      l7: null,
      l8: null,
    },
  },
];

/* ---------- Page 17: Skylight Roman Grid (Lebar × Panjang / Kedepan) ---------- */
export const SKYLIGHT_ROMAN_COLS: SkylightGridColumn[] = [
  { id: 'r2', label: '0–2.00 m', minCm: 0, maxCm: 200, sampleCm: 200 },
  { id: 'r3', label: '2.01–3.00 m', minCm: 201, maxCm: 300, sampleCm: 280 },
  { id: 'r4', label: '3.01–4.00 m', minCm: 301, maxCm: 400, sampleCm: 360 },
  { id: 'r5', label: '4.01–5.00 m', minCm: 401, maxCm: 500, sampleCm: 460 },
  { id: 'r6', label: '5.01–6.00 m', minCm: 501, maxCm: 600, sampleCm: 560 },
  { id: 'r7', label: '6.01–7.00 m', minCm: 601, maxCm: 700, sampleCm: 660 },
  { id: 'r8', label: '7.01–8.00 m', minCm: 701, maxCm: 800, sampleCm: 760 },
  { id: 'r9', label: '8.01–9.00 m', minCm: 801, maxCm: 900, sampleCm: 860 },
  { id: 'r10', label: '9.01–10.00 m', minCm: 901, maxCm: 1000, sampleCm: 960 },
  { id: 'r11', label: '10.01–11.00 m', minCm: 1001, maxCm: 1100, sampleCm: 1060 },
  { id: 'r12', label: '11.01–12.00 m', minCm: 1101, maxCm: 1200, sampleCm: 1160 },
  { id: 'r13', label: '12.01–13.00 m', minCm: 1201, maxCm: 1300, sampleCm: 1260 },
];

export const SKYLIGHT_ROMAN_ROWS: SkylightGridRow[] = [
  {
    id: 'rw150',
    widthLabel: 's/d 1.50 m',
    minCm: 0,
    maxCm: 150,
    sampleCm: 150,
    prices: {
      r2: 8855000,
      r3: 9725000,
      r4: 10581000,
      r5: 11451000,
      r6: 13191000,
      r7: 14468000,
      r8: 15746000,
      r9: 16959000,
      r10: 18315000,
      r11: 19594000,
      r12: 20871000,
      r13: 22150000,
    },
  },
  {
    id: 'rw200',
    widthLabel: '1.51 s/d 2.00 m',
    minCm: 151,
    maxCm: 200,
    sampleCm: 200,
    prices: {
      r2: 9988000,
      r3: 10858000,
      r4: 11727000,
      r5: 13783000,
      r6: 15061000,
      r7: 16339000,
      r8: 17617000,
      r9: 18895000,
      r10: 21109000,
      r11: 22809000,
      r12: 24522000,
      r13: 26221000,
    },
  },
  {
    id: 'rw250',
    widthLabel: '2.01 s/d 2.50 m',
    minCm: 201,
    maxCm: 250,
    sampleCm: 250,
    prices: {
      r2: 12861000,
      r3: 14139000,
      r4: 15416000,
      r5: 16695000,
      r6: 19554000,
      r7: 20608000,
      r8: 22321000,
      r9: 24021000,
      r10: 25734000,
      r11: 27434000,
      r12: 29146000,
      r13: 30728000,
    },
  },
  {
    id: 'rw300',
    widthLabel: '2.51 s/d 3.00 m',
    minCm: 251,
    maxCm: 300,
    sampleCm: 290,
    prices: {
      r2: 16734000,
      r3: 18434000,
      r4: 20147000,
      r5: 21847000,
      r6: 23547000,
      r7: 25260000,
      r8: 26959000,
      r9: 28658000,
      r10: 30371000,
      r11: 32084000,
      r12: 33784000,
      r13: 35484000,
    },
  },
];

/* ---------- Fabrics (Page 16) — Non-Motorized (default diskon 30%) ---------- */
export const SKYLIGHT_FABRICS: SkylightFabricOption[] = [
  { id: 'none', group: 'Standar', label: 'System Only (Tanpa Kain)', pricePerM2: 0, swatchHex: '#E5E7EB' },
  { id: 'dx61', group: 'Standar', label: 'DX-61', pricePerM2: 769000, swatchHex: '#DCD3C2' },
  {
    id: 'duralex',
    group: 'Standar',
    label: 'Duralex Fiberglass for Jipproll',
    pricePerM2: 880000,
    swatchHex: '#C9C4BA',
  },
  {
    id: 'sf_s86_s92',
    group: 'UV Protect Screen',
    label: 'Serge Ferrari S86 | S92',
    pricePerM2: 1136000,
    swatchHex: '#B8B2A6',
  },
  {
    id: 'sf_w96',
    group: 'UV Protect Screen',
    label: 'Serge Ferrari W96',
    pricePerM2: 1500000,
    swatchHex: '#A8A59E',
  },
  {
    id: 'sf_s99',
    group: 'Luxury Line - Serge Ferrari',
    label: 'Serge Ferrari S99',
    pricePerM2: 1286000,
    swatchHex: '#8E949A',
  },
  {
    id: 'sf_s96',
    group: 'Luxury Line - Serge Ferrari',
    label: 'Serge Ferrari S96',
    pricePerM2: 1928000,
    swatchHex: '#686F77',
  },
];

/* ---------- System Components (Page 16 & 17) — Non-Motorized (default diskon 30%) ---------- */
export const SKYLIGHT_COMPONENTS = {
  doubleWire20PerMeter: 53000,
  doubleWire25PerMeter: 70000,
  directionalPulleySet: 238000, // 2 pcs/set
  sideBracketMotorPcs: 296000,
  squareAxleIdlerPcs: 150000,
  bracketLengthenMotorPcs: 350000,
  squareAxleLengthenIdlerPcs: 170000,
  tube50PerMeter: 460000,
  tube65CrownPerMeter: 630000,
  tube78CrownPerMeter: 975000,
  tube90CrownPerMeter: 1100000,
  bracketTube120Pcs: 1850000,
  tube120PerMeter: 4100000,
  bottomRailHeavyDutyPerMeter: 260000,
  bottomRailPeredamPerMeter: 350000,
  bottomRailPullingPerMeter: 370000,
  // Roman (Page 17)
  romanManualSpringSet: 1859000,
  romanBackingBarSlrPerMeter: 159000,
  romanHangerSlrPerPcs: 146000,
  romanMinSpacingCm: 60,
  romanMaxSpacingCm: 100,
  // Installation (Netto — Page 16 & 17 footnotes)
  installJakartaPerSetNetto: 250000,
  installBodetabekPerSetNetto: 450000,
};

export const SKYLIGHT_WIRES: { id: SkylightWireId; label: string; pricePerMeter: number }[] = [
  { id: 'none', label: 'Tanpa Tambahan Wire', pricePerMeter: 0 },
  { id: 'double_2.0', label: 'Double Wire 2.0 mm', pricePerMeter: SKYLIGHT_COMPONENTS.doubleWire20PerMeter },
  { id: 'double_2.5', label: 'Double Wire 2.5 mm', pricePerMeter: SKYLIGHT_COMPONENTS.doubleWire25PerMeter },
];

export const SKYLIGHT_TUBES: { id: SkylightTubeId; label: string; pricePerMeter: number }[] = [
  { id: 'none', label: 'Tanpa Tambahan Tube', pricePerMeter: 0 },
  { id: '50mm', label: '50 mm Tube', pricePerMeter: SKYLIGHT_COMPONENTS.tube50PerMeter },
  { id: '65mm', label: '65 mm Tube + Crown', pricePerMeter: SKYLIGHT_COMPONENTS.tube65CrownPerMeter },
  { id: '78mm', label: '78 mm Tube + Crown', pricePerMeter: SKYLIGHT_COMPONENTS.tube78CrownPerMeter },
  { id: '90mm', label: '90 mm Tube + Crown', pricePerMeter: SKYLIGHT_COMPONENTS.tube90CrownPerMeter },
  { id: '120mm', label: '120 mm Tube', pricePerMeter: SKYLIGHT_COMPONENTS.tube120PerMeter },
];

export const SKYLIGHT_BOTTOM_RAILS: { id: SkylightBottomRailId; label: string; pricePerMeter: number }[] = [
  { id: 'none', label: 'Standar (Tanpa Upgrade)', pricePerMeter: 0 },
  { id: 'heavy_duty', label: 'Bottom Rail Heavy Duty', pricePerMeter: SKYLIGHT_COMPONENTS.bottomRailHeavyDutyPerMeter },
  { id: 'peredam', label: 'Bottom Rail Peredam', pricePerMeter: SKYLIGHT_COMPONENTS.bottomRailPeredamPerMeter },
  { id: 'pulling', label: 'Bottom Rail Pulling [Skylight]', pricePerMeter: SKYLIGHT_COMPONENTS.bottomRailPullingPerMeter },
];

/* ---------- Motor Type (Page 16) — Motorized System (default diskon 20%) ---------- */
export const SKYLIGHT_MOTORS: SkylightMotorOption[] = [
  { id: 'none', brand: 'Novo', label: 'Tanpa Motor (System / Manual)', pricePerUnit: 0 },
  { id: 'somfy_altus_50_40', brand: 'Somfy', label: 'Somfy Altus 50 RTS 40/17', pricePerUnit: 14000000 },
  { id: 'somfy_altus_50_50', brand: 'Somfy', label: 'Somfy Altus 50 RTS 50/12', pricePerUnit: 13850000 },
  { id: 'somfy_altus_60_85', brand: 'Somfy', label: 'Somfy Altus 60 RTS 85/17', pricePerUnit: 21700000 },
  { id: 'somfy_altus_60_100', brand: 'Somfy', label: 'Somfy Altus 60 RTS 100/12', pricePerUnit: 24200000 },
  { id: 'somfy_altus_60_120', brand: 'Somfy', label: 'Somfy Altus 60 RTS 120/12', pricePerUnit: 26600000 },
  { id: 'novo_k45_el', brand: 'Novo', label: 'Novo K 45-EL-50-12', pricePerUnit: 3500000 },
  { id: 'sp_tube_45_wt', brand: 'SP Tube', label: 'SP Tube 45 WT 40/12', pricePerUnit: 4300000 },
  { id: 'sp_tube_59_wt', brand: 'SP Tube', label: 'SP Tube 59 WT 100/12', pricePerUnit: 6500000 },
  { id: 'dooya_dm45', brand: 'DOOYA', label: 'DOOYA DM-45-M 50/12', pricePerUnit: 4200000 },
];

/* ---------- Controllers (Page 16) — Motorized System (default diskon 20%) ---------- */
export const SKYLIGHT_CONTROLLERS: SkylightControllerOption[] = [
  { id: 'none', brand: 'Novo', label: 'Tanpa Controller / Remote', pricePerPcs: 0 },
  { id: 'somfy_situo_rts_1', brand: 'Somfy', label: 'Somfy Remote Situo RTS - 1 Ch', pricePerPcs: 988000 },
  { id: 'somfy_situo_pure_1', brand: 'Somfy', label: 'Somfy Remote Situo Pure - 1 Ch', pricePerPcs: 1490000 },
  { id: 'somfy_situo_pure_2', brand: 'Somfy', label: 'Somfy Remote Situo Pure - 2 Ch', pricePerPcs: 2260000 },
  { id: 'somfy_situo_pure_5', brand: 'Somfy', label: 'Somfy Remote Situo Pure - 5 Ch', pricePerPcs: 2660000 },
  { id: 'somfy_telis_16', brand: 'Somfy', label: 'Somfy Telis RTS Pure - 16 Ch', pricePerPcs: 9300000 },
  { id: 'somfy_smoove_origin', brand: 'Somfy', label: 'Somfy Smoove Origin RTS Frame', pricePerPcs: 1650000 },
  { id: 'somfy_univ_receiver', brand: 'Somfy', label: 'Somfy Universal Receiver RTS', pricePerPcs: 7050000 },
  { id: 'somfy_dry_contact', brand: 'Somfy', label: 'Somfy Dry Contact Transmitter', pricePerPcs: 10500000 },
  { id: 'somfy_dct2_5ch', brand: 'Somfy', label: 'Somfy DCT 2 RTS Interface - 5 Ch', pricePerPcs: 8580000 },
  { id: 'somfy_smoove_uno_wt', brand: 'Somfy', label: 'Somfy Smoove Uno WT 5P', pricePerPcs: 1558000 },
  { id: 'somfy_smoove_duo_wt', brand: 'Somfy', label: 'Somfy Smoove Duo WT 5P', pricePerPcs: 2050000 },
  { id: 'novo_receiver_1ch', brand: 'Novo', label: 'Novo Receiver Novo Single - 1 Ch', pricePerPcs: 820000 },
  { id: 'novo_stick_1ch', brand: 'Novo', label: 'Novo Stick-on Transmitter - 1 Ch', pricePerPcs: 560000 },
  { id: 'novo_stick_5ch', brand: 'Novo', label: 'Novo Stick-on Transmitter - 5 Ch', pricePerPcs: 660000 },
  { id: 'novo_btn_black_5ch', brand: 'Novo', label: 'Novo Transmitter Button Black (Remote) - 5 Ch', pricePerPcs: 660000 },
  { id: 'sp_mini_receiver', brand: 'SP', label: 'Mini Receiver SP Motor', pricePerPcs: 1782000 },
  { id: 'sp_remote_1ch', brand: 'SP', label: 'SP Remote SCE R - 1 Ch', pricePerPcs: 756000 },
  { id: 'sp_remote_5ch', brand: 'SP', label: 'SP Remote SCE R - 5 Ch', pricePerPcs: 856000 },
  { id: 'dooya_remote', brand: 'DOOYA', label: 'DOOYA Remote', pricePerPcs: 860000 },
  { id: 'dooya_receiver', brand: 'DOOYA', label: 'DOOYA Receiver', pricePerPcs: 875000 },
];

export function matchSkylightGridCell(
  model: SkylightModel,
  widthCm: number,
  lengthCm: number
): {
  row: SkylightGridRow;
  col: SkylightGridColumn;
  price: number | null;
  outOfWidth: boolean;
  outOfLength: boolean;
  unavailableCell: boolean;
} {
  const rows = model === 'roman' ? SKYLIGHT_ROMAN_ROWS : SKYLIGHT_FLAT_ROWS;
  const cols = model === 'roman' ? SKYLIGHT_ROMAN_COLS : SKYLIGHT_FLAT_COLS;
  const maxW = 300;
  const maxL = model === 'roman' ? 1300 : 800;

  const outOfWidth = widthCm > maxW;
  const outOfLength = lengthCm > maxL;

  const row =
    rows.find((r) => widthCm <= r.maxCm) || rows[rows.length - 1];
  const col =
    cols.find((c) => lengthCm <= c.maxCm) || cols[cols.length - 1];
  const price = row.prices[col.id];

  return {
    row,
    col,
    price,
    outOfWidth,
    outOfLength,
    unavailableCell: price === null,
  };
}

export function getSkylightRomanBackingCount(
  lengthCm: number,
  spacingCm = 80
): number {
  const safeSpacing = Math.max(
    SKYLIGHT_COMPONENTS.romanMinSpacingCm,
    Math.min(SKYLIGHT_COMPONENTS.romanMaxSpacingCm, Number(spacingCm) || 80)
  );
  return Math.max(2, Math.ceil(Math.max(60, lengthCm) / safeSpacing) + 1);
}
