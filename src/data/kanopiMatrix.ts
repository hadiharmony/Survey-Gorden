import {
  KanopiFrameMaterial,
  KanopiLipatModel,
  KanopiPermanenModel,
} from '../types/gorden';

export const KANOPI_ASSETS = {
  brochureLipat: '/assets/aistudio/Screenshot_20261225-213255_2_ef1ff630.jpg',
  brochurePermanen: '/assets/aistudio/Screenshot_20261225-213302_2_d59b9306.jpg',
  photoStandart: '/assets/aistudio/Screenshot_20261225-213451_2_bb6c7e15.jpg',
  photoLengkung: '/assets/aistudio/Screenshot_20261225-213524_2_74185423.jpg',
};

export const KANOPI_COMMON = {
  fabricNote: 'Dickson - Acrylic | Mehler - Tivoli (Garansi 5 Tahun)',
  warrantyYears: 5,
  minOrderVolumeM2: 6, // Kanopi Permanen minimal order 6.00 m²
  installRatePerM2Netto: 35000, // Rp 35.000/m² netto
  installMinM2: 6, // minimal 6 m²
};

/* ---------- Kanopi Lipat (Hal. 36) ---------- */
export type KanopiLipatProjectionColId = 'p100' | 'p120' | 'p140';

export interface KanopiLipatProjectionCol {
  id: KanopiLipatProjectionColId;
  label: string;
  projectionCm: number;
}

export interface KanopiLipatGridRow {
  id: string;
  widthLabel: string;
  widthCm: number;
  prices: Record<KanopiLipatProjectionColId, number | null>;
}

export const KANOPI_LIPAT_PROJECTION_COLS: KanopiLipatProjectionCol[] = [
  { id: 'p100', label: '1,00 m', projectionCm: 100 },
  { id: 'p120', label: '1,20 m', projectionCm: 120 },
  { id: 'p140', label: '1,40 m', projectionCm: 140 },
];

export const KANOPI_LIPAT_GRID_ROWS: KanopiLipatGridRow[] = [
  { id: 'kl-180', widthLabel: '1,80 m', widthCm: 180, prices: { p100: 8189000, p120: null, p140: null } },
  { id: 'kl-210', widthLabel: '2,10 m', widthCm: 210, prices: { p100: 9327000, p120: null, p140: null } },
  { id: 'kl-240', widthLabel: '2,40 m', widthCm: 240, prices: { p100: 10425000, p120: 11714000, p140: null } },
  { id: 'kl-270', widthLabel: '2,70 m', widthCm: 270, prices: { p100: 11468000, p120: 12894000, p140: 14320000 } },
  { id: 'kl-300', widthLabel: '3,00 m', widthCm: 300, prices: { p100: 12469000, p120: 14019000, p140: 15555000 } },
  { id: 'kl-330', widthLabel: '3,30 m', widthCm: 330, prices: { p100: 13415000, p120: 15088000, p140: 16734000 } },
  { id: 'kl-360', widthLabel: '3,60 m', widthCm: 360, prices: { p100: 14334000, p120: 16117000, p140: 17900000 } },
  { id: 'kl-390', widthLabel: '3,90 m', widthCm: 390, prices: { p100: 15212000, p120: 17104000, p140: 18998000 } },
  { id: 'kl-420', widthLabel: '4,20 m', widthCm: 420, prices: { p100: 16062000, p120: 17188000, p140: 20040000 } },
  { id: 'kl-450', widthLabel: '4,50 m', widthCm: 450, prices: { p100: 17036000, p120: 19135000, p140: 21247000 } },
  { id: 'kl-480', widthLabel: '4,80 m', widthCm: 480, prices: { p100: 17968000, p120: 20205000, p140: 22413000 } },
  { id: 'kl-510', widthLabel: '5,10 m', widthCm: 510, prices: { p100: 18902000, p120: 21096000, p140: 23071000 } },
  { id: 'kl-540', widthLabel: '5,40 m', widthCm: 540, prices: { p100: 19848000, p120: 22193000, p140: 24772000 } },
  { id: 'kl-570', widthLabel: '5,70 m', widthCm: 570, prices: { p100: 20547000, p120: 23071000, p140: 25608000 } },
  { id: 'kl-600', widthLabel: '6,00 m', widthCm: 600, prices: { p100: 21233000, p120: 23866000, p140: 26486000 } },
];

export const KANOPI_LIPAT_MODELS: {
  id: KanopiLipatModel;
  name: string;
  desc: string;
}[] = [
  {
    id: 'lengkung',
    name: '1. Kanopi Lipat Lengkung',
    desc: 'Profil busur setengah kubah yang dapat dilipat rapat ke dinding atau dibuka penuh.',
  },
  {
    id: 'standart',
    name: '2. Kanopi Lipat Standart',
    desc: 'Profil miring kotak dengan lis rimpel gelombang yang bisa dilipat ke atas.',
  },
];

export function matchKanopiLipatCell(widthCm: number, projectionCm: number) {
  const safeW = Math.max(50, Number(widthCm) || 270);
  const safeP = Math.max(50, Number(projectionCm) || 120);

  const row =
    KANOPI_LIPAT_GRID_ROWS.find((r) => safeW <= r.widthCm) ||
    KANOPI_LIPAT_GRID_ROWS[KANOPI_LIPAT_GRID_ROWS.length - 1];
  const col =
    KANOPI_LIPAT_PROJECTION_COLS.find((c) => safeP <= c.projectionCm) ||
    KANOPI_LIPAT_PROJECTION_COLS[KANOPI_LIPAT_PROJECTION_COLS.length - 1];

  const exactPrice = row.prices[col.id];
  let fallbackPrice = exactPrice;
  let fallbackRow = row;
  if (fallbackPrice === null) {
    for (const candidateRow of KANOPI_LIPAT_GRID_ROWS) {
      if (candidateRow.widthCm >= row.widthCm && candidateRow.prices[col.id] !== null) {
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
    outOfWidth: safeW > 600,
    outOfProjection: safeP > 140,
    belowMinimum: safeW < 180 || safeP < 100,
  };
}

/* ---------- Kanopi Permanen (Hal. 37) ---------- */
export interface KanopiFrameSpec {
  id: KanopiFrameMaterial;
  label: string;
  shortLabel: string;
  spec: string;
}

export const KANOPI_FRAME_MATERIALS: KanopiFrameSpec[] = [
  {
    id: 'aluminium',
    label: 'Alumunium',
    shortLabel: 'Alumunium',
    spec: 'hollow 1" × 1.2mm',
  },
  {
    id: 'alu_knockdown',
    label: 'Alu Knock-down',
    shortLabel: 'Alu Knock-down',
    spec: 'hollow 1" × 1.2mm',
  },
  {
    id: 'besi',
    label: 'Besi',
    shortLabel: 'Besi',
    spec: 'hollow 2×4 / 4×4 sambung las finishing cat',
  },
];

export interface KanopiPermanenModelSpec {
  id: KanopiPermanenModel;
  name: string;
  shortName: string;
  shape: 'triangle' | 'curve' | 'tunnel' | 'dome';
  hasRimpel: boolean;
  formulaType: 'standard' | 'dome';
  formulaLabel: string;
  pricesPerM2: Record<KanopiFrameMaterial, number>;
}

export const KANOPI_PERMANEN_MODELS: KanopiPermanenModelSpec[] = [
  {
    id: 1,
    name: 'Model 1 — Segitiga Polos',
    shortName: 'Segitiga Polos',
    shape: 'triangle',
    hasRimpel: false,
    formulaType: 'standard',
    formulaLabel: '(L × B) + (A × B × 2)',
    pricesPerM2: {
      aluminium: 2401000,
      alu_knockdown: 3841000,
      besi: 2538000,
    },
  },
  {
    id: 2,
    name: 'Model 2 — Segitiga Rimpel',
    shortName: 'Segitiga Rimpel',
    shape: 'triangle',
    hasRimpel: true,
    formulaType: 'standard',
    formulaLabel: '(L × B) + (A × B × 2)',
    pricesPerM2: {
      aluminium: 2401000,
      alu_knockdown: 3841000,
      besi: 2538000,
    },
  },
  {
    id: 3,
    name: 'Model 3 — Lengkung Polos',
    shortName: 'Lengkung Polos',
    shape: 'curve',
    hasRimpel: false,
    formulaType: 'standard',
    formulaLabel: '(L × B) + (A × B × 2)',
    pricesPerM2: {
      aluminium: 2401000,
      alu_knockdown: 3841000,
      besi: 2538000,
    },
  },
  {
    id: 4,
    name: 'Model 4 — Lengkung Rimpel',
    shortName: 'Lengkung Rimpel',
    shape: 'curve',
    hasRimpel: true,
    formulaType: 'standard',
    formulaLabel: '(L × B) + (A × B × 2)',
    pricesPerM2: {
      aluminium: 2401000,
      alu_knockdown: 3841000,
      besi: 2538000,
    },
  },
  {
    id: 5,
    name: 'Model 5 — Kubah Panjang / Tunnel',
    shortName: 'Kubah Tunnel',
    shape: 'tunnel',
    hasRimpel: false,
    formulaType: 'dome',
    formulaLabel: '(1 + 2) × L',
    pricesPerM2: {
      aluminium: 3073000,
      alu_knockdown: 4911000,
      besi: 3265000,
    },
  },
  {
    id: 6,
    name: 'Model 6 — Kubah Bundar / Dome',
    shortName: 'Kubah Dome',
    shape: 'dome',
    hasRimpel: true,
    formulaType: 'dome',
    formulaLabel: '(1 + 2) × L',
    pricesPerM2: {
      aluminium: 3073000,
      alu_knockdown: 4911000,
      besi: 3265000,
    },
  },
];

export function getKanopiPermanenModel(id: KanopiPermanenModel): KanopiPermanenModelSpec {
  return KANOPI_PERMANEN_MODELS.find((m) => m.id === id) || KANOPI_PERMANEN_MODELS[0];
}

export function computeKanopiPermanenVolumeM2(
  modelId: KanopiPermanenModel,
  widthCm: number, // L (meter = widthCm / 100)
  dimACm: number, // A (model 1-4) atau 1 (model 5-6)
  dimBCm: number // B (model 1-4) atau 2 (model 5-6)
): { rawVolumeM2: number; billedVolumeM2: number; belowMin: boolean } {
  const model = getKanopiPermanenModel(modelId);
  const L = Math.max(0.1, (Number(widthCm) || 250) / 100);
  const A = Math.max(0.1, (Number(dimACm) || 100) / 100);
  const B = Math.max(0.1, (Number(dimBCm) || 120) / 100);

  const rawVolumeM2 =
    model.formulaType === 'standard'
      ? Math.round(((L * B) + (A * B * 2)) * 100) / 100
      : Math.round(((A + B) * L) * 100) / 100;

  const belowMin = rawVolumeM2 < KANOPI_COMMON.minOrderVolumeM2;
  const billedVolumeM2 = Math.max(KANOPI_COMMON.minOrderVolumeM2, rawVolumeM2);
  return { rawVolumeM2, billedVolumeM2, belowMin };
}

export const KANOPI_FABRIC_PRESETS = [
  { name: 'Hijau SharpPoint', hex: '#008C6A' },
  { name: 'Hijau Botol', hex: '#1E5C53' },
  { name: 'Merah Marun', hex: '#88343B' },
  { name: 'Navy Klasik', hex: '#1F3A52' },
  { name: 'Hitam Elegan', hex: '#262B30' },
  { name: 'Cokelat Kopi', hex: '#5D4037' },
  { name: 'Krem Pasir', hex: '#B48E6D' },
];
