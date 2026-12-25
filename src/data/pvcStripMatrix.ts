import { PvcStripModel, PvcStripOverlapId } from '../types/gorden';

export const PVC_STRIP_PRICES = {
  // PVC Strip Curtain Reguler (tebal 2.5mm, lebar 20 cm)
  reguler: {
    stripWidthCm: 20,
    thicknessMm: 2.5,
    coverPlatePerMeterWidth: 335000,
    headRailSsPerMeterWidth: 206000,
    claspSsPerPcs: 58000,
    pvcClearPerMeterHeight: 227000,
  },
  // PVC Strip Curtain Magnetic (lebar 35 cm, edge-to-edge seal)
  magnetic: {
    stripWidthCm: 35,
    topTrackSsPerMeterWidth: 141000,
    slatHangerSsPerPcs: 53000,
    pvcMagneticPerMeterHeight: 287000,
    bottomCoverPerPcs: 48000,
  },
  // Ketentuan umum halaman 7 (Incl. PPN)
  assemblyPerMeterWidthNetto: 70000,
  installRatePerM2Netto: 15000,
  installMinM2: 15,
};

export const PVC_STRIP_OVERLAP_OPTIONS: {
  id: PvcStripOverlapId;
  label: string;
  pitchCm: number;
  overlapCm: number;
  note: string;
}[] = [
  {
    id: 'overlap_25',
    label: 'Overlap 5 cm (25%)',
    pitchCm: 15,
    overlapCm: 5,
    note: 'Standar pintu ruang pendingin / gudang',
  },
  {
    id: 'overlap_50',
    label: 'Overlap 10 cm (50%)',
    pitchCm: 10,
    overlapCm: 10,
    note: 'Ekstra rapat untuk ruang freezer / suhu minus',
  },
  {
    id: 'none',
    label: 'Tanpa Overlap (0%)',
    pitchCm: 20,
    overlapCm: 0,
    note: 'Sekat ringan antar ruangan',
  },
];

export function computePvcStripCount(
  widthCm: number,
  model: PvcStripModel,
  overlap: PvcStripOverlapId = 'overlap_25'
): number {
  const safeW = Math.max(20, Number(widthCm) || 120);
  if (model === 'magnetic') {
    return Math.max(1, Math.ceil(safeW / PVC_STRIP_PRICES.magnetic.stripWidthCm));
  }
  const opt =
    PVC_STRIP_OVERLAP_OPTIONS.find((o) => o.id === overlap) ||
    PVC_STRIP_OVERLAP_OPTIONS[0];
  if (opt.overlapCm === 0) {
    return Math.max(1, Math.ceil(safeW / 20));
  }
  return Math.max(1, Math.ceil(Math.max(1, safeW - opt.overlapCm) / opt.pitchCm));
}
