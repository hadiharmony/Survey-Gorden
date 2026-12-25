import { AwningArmId, AwningBracketCeilingId } from '../types/gorden';

export type AwningProjectionColId = 'p150' | 'p200' | 'p250' | 'p300' | 'p350' | 'p400';

export interface AwningGridCol {
  id: AwningProjectionColId;
  label: string;
  projectionCm: number;
}

export interface AwningGridRow {
  id: string;
  widthLabel: string;
  minCm: number;
  maxCm: number;
  sampleCm: number;
  prices: Record<AwningProjectionColId, number | null>;
}

export const AWNING_PROJECTION_COLS: AwningGridCol[] = [
  { id: 'p150', label: '1,50 m', projectionCm: 150 },
  { id: 'p200', label: '2,00 m', projectionCm: 200 },
  { id: 'p250', label: '2,50 m', projectionCm: 250 },
  { id: 'p300', label: '3,00 m', projectionCm: 300 },
  { id: 'p350', label: '3,50 m', projectionCm: 350 },
  { id: 'p400', label: '4,00 m', projectionCm: 400 },
];

export const AWNING_GRID_ROWS: AwningGridRow[] = [
  {
    id: 'w-200',
    widthLabel: '1,55–2,00 m',
    minCm: 155,
    maxCm: 200,
    sampleCm: 200,
    prices: { p150: 17212000, p200: null, p250: null, p300: null, p350: null, p400: null },
  },
  {
    id: 'w-300',
    widthLabel: '2,10–3,00 m',
    minCm: 201,
    maxCm: 300,
    sampleCm: 300,
    prices: { p150: 18900000, p200: 19777000, p250: 20965000, p300: null, p350: null, p400: null },
  },
  {
    id: 'w-400',
    widthLabel: '3,10–4,00 m',
    minCm: 301,
    maxCm: 400,
    sampleCm: 400,
    prices: { p150: 20655000, p200: 22086000, p250: 24300000, p300: 26224000, p350: 30375000, p400: null },
  },
  {
    id: 'w-500',
    widthLabel: '4,10–5,00 m',
    minCm: 401,
    maxCm: 500,
    sampleCm: 500,
    prices: { p150: 24219000, p200: 27459000, p250: 30118000, p300: 31455000, p350: 34830000, p400: 44820000 },
  },
  {
    id: 'w-600',
    widthLabel: '5,10–6,00 m',
    minCm: 501,
    maxCm: 600,
    sampleCm: 600,
    prices: { p150: 30618000, p200: 32670000, p250: 34830000, p300: 36315000, p350: 38475000, p400: 48600000 },
  },
  {
    id: 'w-700',
    widthLabel: '6,10–7,00 m',
    minCm: 601,
    maxCm: 700,
    sampleCm: 700,
    prices: { p150: 36045000, p200: 38745000, p250: 42795000, p300: 44820000, p350: 51300000, p400: 56295000 },
  },
  {
    id: 'w-800',
    widthLabel: '7,10–8,00 m',
    minCm: 701,
    maxCm: 800,
    sampleCm: 800,
    prices: { p150: 44550000, p200: 46575000, p250: 51840000, p300: 56160000, p350: 63180000, p400: 67230000 },
  },
  {
    id: 'w-900',
    widthLabel: '8,10–9,00 m',
    minCm: 801,
    maxCm: 900,
    sampleCm: 900,
    prices: { p150: 48600000, p200: 51975000, p250: 55350000, p300: 59535000, p350: 66150000, p400: 69997000 },
  },
  {
    id: 'w-1000',
    widthLabel: '9,10–10,00 m',
    minCm: 901,
    maxCm: 1000,
    sampleCm: 1000,
    prices: { p150: 52920000, p200: 56025000, p250: 59670000, p300: 64800000, p350: 68850000, p400: 72360000 },
  },
  {
    id: 'w-1100',
    widthLabel: '10,10–11,00 m',
    minCm: 1001,
    maxCm: 1100,
    sampleCm: 1100,
    prices: { p150: 54405000, p200: 58050000, p250: 62505000, p300: 68040000, p350: 75600000, p400: 81135000 },
  },
];

export interface AwningMotorPackage {
  id: string;
  brand: 'Somfy' | 'Dooya' | 'Novo';
  title: string;
  motor: string;
  receiver?: string;
  remote: string;
  components: string;
  pricePerSet: number;
}

export const AWNING_MOTOR_PACKAGES: AwningMotorPackage[] = [
  {
    id: 'somfy_solus_inteo',
    brand: 'Somfy',
    title: 'SOMFY Solus 2 PA 40/12 + Somfy Receiver',
    motor: 'SOMFY Solus 2 PA 40/12',
    receiver: 'Somfy Universal Receiver Inteo',
    remote: 'Somfy Situo 1 RTS Pure',
    components: 'crown + wheel + idler + kabel power 2m + steker',
    pricePerSet: 14598000,
  },
  {
    id: 'somfy_solus_sp',
    brand: 'Somfy',
    title: 'SOMFY Solus 2 PA 40/12 + SP Receiver',
    motor: 'SOMFY Solus 2 PA 40/12',
    receiver: 'Sharp Point Receiver',
    remote: 'Sharp Point Remote 1-5 Ch',
    components: 'crown + wheel + idler + kabel power 2m + steker',
    pricePerSet: 9098000,
  },
  {
    id: 'somfy_altus_60',
    brand: 'Somfy',
    title: 'SOMFY Altus 60 RTS 85/17',
    motor: 'SOMFY Altus 60 RTS 85/17',
    remote: 'Somfy Situo 1 RTS Pure',
    components: 'crown + wheel + idler + kabel power 2m + steker',
    pricePerSet: 22688000,
  },
  {
    id: 'dooya_dm45m',
    brand: 'Dooya',
    title: 'DOOYA DM-45-M 50/12 (manual override)',
    motor: 'DOOYA DM-45-M 50/12 (manual override)',
    receiver: 'Dooya Receiver',
    remote: 'Dooya Remote',
    components: 'crown + wheel + idler + kabel power 2m + steker',
    pricePerSet: 5922000,
  },
  {
    id: 'novo_k45el',
    brand: 'Novo',
    title: 'NOVO K-45-EL 50/12',
    motor: 'NOVO K-45-EL 50/12',
    receiver: 'NOVO Receiver',
    remote: 'NOVO Remote',
    components: 'crown + wheel + idler + kabel power 2m + steker',
    pricePerSet: 4880000,
  },
];

export const AWNING_COMPONENTS = {
  flassingCoverBoxPerMeter: 710000,
  bracketBoxCoverPerPcs: 300000,
  endCapBoxCoverPerPcs: 495000, // 2 pcs/set biasanya (kiri + kanan)
  bracketCeilingBigPerPcs: 1566000,
  bracketCeilingSmallPerPcs: 1458000,
  centralSupportingWheelPerPcs: 1059000,
  minWidthCm: 200,
  minProjectionCm: 150,
  installRatePerM2Netto: 35000,
  installMinM2: 10,
};

export const AWNING_CEILING_BRACKETS: {
  id: AwningBracketCeilingId;
  label: string;
  pricePerPcs: number;
}[] = [
  { id: 'none', label: 'Tanpa Bracket Ceiling', pricePerPcs: 0 },
  { id: 'small', label: 'Bracket Ceiling Small', pricePerPcs: 1458000 },
  { id: 'big', label: 'Bracket Ceiling Big', pricePerPcs: 1566000 },
];

export const AWNING_ARMS: {
  id: AwningArmId;
  label: string;
  pricePerPair: number;
}[] = [
  { id: 'none', label: 'Tanpa Tambahan Arm', pricePerPair: 0 },
  { id: '1.5m', label: '1,5 m Arm (pasang)', pricePerPair: 4698000 },
  { id: '2.0m', label: '2,0 m Arm (pasang)', pricePerPair: 4990000 },
  { id: '2.5m', label: '2,5 m Arm (pasang)', pricePerPair: 5886000 },
  { id: '3.0m', label: '3,0 m Arm (pasang)', pricePerPair: 6507000 },
  { id: '3.5m', label: '3,5 m Arm (pasang)', pricePerPair: 8640000 },
  { id: '4.0m', label: '4,0 m Arm (pasang)', pricePerPair: 9288000 },
];

export const AWNING_FABRIC_PRESETS = [
  { name: 'Kuning Kafe', hex: '#EAB308', striped: false },
  { name: 'Hitam Elegan', hex: '#262B30', striped: false },
  { name: 'Putih-Abu Garis', hex: '#64748B', striped: true },
  { name: 'Hijau Botol', hex: '#1E5C53', striped: true },
  { name: 'Merah Marun', hex: '#88343B', striped: true },
  { name: 'Navy Laut', hex: '#1F3A52', striped: false },
  { name: 'Krem Terracotta', hex: '#B48E6D', striped: false },
];

export function matchAwningGridCell(widthCm: number, projectionCm: number) {
  const safeW = Math.max(10, Number(widthCm) || 300);
  const safeP = Math.max(10, Number(projectionCm) || 200);

  const row =
    AWNING_GRID_ROWS.find((r) => safeW <= r.maxCm) ||
    AWNING_GRID_ROWS[AWNING_GRID_ROWS.length - 1];
  const col =
    AWNING_PROJECTION_COLS.find((c) => safeP <= c.projectionCm) ||
    AWNING_PROJECTION_COLS[AWNING_PROJECTION_COLS.length - 1];

  const exactPrice = row.prices[col.id];
  // If exact cell is empty (e.g. 2.00m x 2.00m), find the first valid row >= widthCm that supports this projection
  let fallbackPrice = exactPrice;
  let fallbackRow = row;
  if (fallbackPrice === null) {
    for (const candidateRow of AWNING_GRID_ROWS) {
      if (candidateRow.maxCm >= row.maxCm && candidateRow.prices[col.id] !== null) {
        fallbackPrice = candidateRow.prices[col.id];
        fallbackRow = candidateRow;
        break;
      }
    }
  }

  return {
    row: fallbackRow,
    col,
    price: fallbackPrice ?? 0,
    adjustedForProjection: exactPrice === null,
    outOfWidth: safeW > 1100,
    outOfProjection: safeP > 400,
    belowMinimum: safeW < 200 || safeP < 150,
  };
}
