import { JipprollModel, JipprollStickId } from '../types/gorden';
import { SHARPPOINT_ROLLER_MATRIX } from './rollerMatrix';

export interface JipprollModelSpec {
  id: JipprollModel;
  name: string;
  formulaWidthRate: number; // Rp per m lebar
  formulaHeightRate: number; // Rp per m tinggi
  minWidthCm: number;
  minHeightCm: number;
  minVolM2: number;
  maxWidthCm: number;
  maxHeightCm: number;
  minInstallVolM2: number;
  tube78RequiredAboveWidthCm?: number;
  supportsManualStick: boolean;
}

export const JIPPROLL_MODELS: Record<JipprollModel, JipprollModelSpec> = {
  '110': {
    id: '110',
    name: 'Jipproll 110',
    formulaWidthRate: 5500000,
    formulaHeightRate: 2100000,
    minWidthCm: 300,
    minHeightCm: 200,
    minVolM2: 6,
    maxWidthCm: 600,
    maxHeightCm: 400,
    minInstallVolM2: 15,
    tube78RequiredAboveWidthCm: 450, // Footnote 2: > 4.5 m wajib upgrade Tube 78mm
    supportsManualStick: true,
  },
  '120': {
    id: '120',
    name: 'Jipproll 120',
    formulaWidthRate: 7500000,
    formulaHeightRate: 2500000,
    minWidthCm: 600,
    minHeightCm: 300,
    minVolM2: 18,
    maxWidthCm: 1500,
    maxHeightCm: 400,
    minInstallVolM2: 18,
    supportsManualStick: false,
  },
};

export const JIPPROLL_STICKS: { id: JipprollStickId; label: string; price: number }[] = [
  { id: 'none', label: 'Tanpa Stick Manual', price: 0 },
  { id: '100cm', label: '100 cm Stick', price: 725000 },
  { id: '150cm', label: '150 cm Stick', price: 1040000 },
];

export const JIPPROLL_TUBE_78_PER_METER = 975000;
export const JIPPROLL_INSTALL_RATE_PER_M2_NETTO = 60000;

export interface JipprollMotorOption {
  id: string;
  brand: 'Somfy' | 'Novo';
  label: string;
  pricePerUnit: number;
  supports110: boolean;
  supports120: boolean;
}

export const JIPPROLL_MOTORS: JipprollMotorOption[] = [
  {
    id: 'none',
    brand: 'Novo',
    label: 'Tanpa Motor',
    pricePerUnit: 0,
    supports110: true,
    supports120: true,
  },
  {
    id: 'somfy_altus_50_40',
    brand: 'Somfy',
    label: 'Somfy Altus 50 RTS 40/17',
    pricePerUnit: 14000000,
    supports110: true,
    supports120: true,
  },
  {
    id: 'somfy_altus_50_50',
    brand: 'Somfy',
    label: 'Somfy Altus 50 RTS 50/12',
    pricePerUnit: 13850000,
    supports110: true,
    supports120: true,
  },
  {
    id: 'somfy_sonesse_50_15',
    brand: 'Somfy',
    label: 'Somfy Sonesse 50 RTS 15/17',
    pricePerUnit: 16200000,
    supports110: true,
    supports120: true,
  },
  {
    id: 'novo_k45_el',
    brand: 'Novo',
    label: 'Novo K 45-EL 50/12',
    pricePerUnit: 3500000,
    supports110: true,
    supports120: true,
  },
];

export interface JipprollControllerOption {
  id: string;
  brand: 'Somfy' | 'Novo';
  label: string;
  pricePerPcs: number;
}

export const JIPPROLL_CONTROLLERS: JipprollControllerOption[] = [
  { id: 'none', brand: 'Novo', label: 'Tanpa Controller / Remote', pricePerPcs: 0 },
  { id: 'somfy_situo_rts_1', brand: 'Somfy', label: 'Somfy Remote Situo RTS - 1 Ch', pricePerPcs: 988000 },
  { id: 'somfy_situo_pure_1', brand: 'Somfy', label: 'Somfy Remote Situo Pure - 1 Ch', pricePerPcs: 1490000 },
  { id: 'somfy_situo_pure_2', brand: 'Somfy', label: 'Somfy Remote Situo Pure - 2 Ch', pricePerPcs: 2260000 },
  { id: 'somfy_situo_pure_5', brand: 'Somfy', label: 'Somfy Remote Situo Pure - 5 Ch', pricePerPcs: 2660000 },
  { id: 'somfy_smoove_origin', brand: 'Somfy', label: 'Somfy Smoove Origin RTS Frame', pricePerPcs: 1650000 },
  { id: 'novo_receiver_1ch', brand: 'Novo', label: 'Novo Receiver Novo Single - 1 Ch', pricePerPcs: 820000 },
  { id: 'novo_stick_1ch', brand: 'Novo', label: 'Novo Stick-on Transmitter - 1 Ch', pricePerPcs: 560000 },
  { id: 'novo_stick_5ch', brand: 'Novo', label: 'Novo Stick-on Transmitter - 5 Ch', pricePerPcs: 660000 },
];

export function getJipprollFabricOptions() {
  const rollerRows = SHARPPOINT_ROLLER_MATRIX.filter(
    (r) => !r.isSystemOnly && r.prices.fabric_only > 0
  ).map((r) => ({
    id: r.id,
    label: `${r.series} — ${r.label}`,
    series: r.series,
    pricePerM2: r.prices.fabric_only,
    colorHex: r.colorHex,
  }));

  return [
    {
      id: 'none',
      label: 'System Only (Tanpa Kain)',
      series: 'System',
      pricePerM2: 0,
      colorHex: '#3A4044',
    },
    {
      id: 'duralex-jipproll',
      label: 'Duralex Fiberglass for Jipproll',
      series: 'Rekomendasi Jipproll',
      pricePerM2: 880000,
      colorHex: '#4E5458',
    },
    ...rollerRows,
  ];
}
