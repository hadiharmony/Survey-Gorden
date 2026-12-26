import {
  CurtainFabricWidthOption,
  CurtainFullnessOption,
  CurtainHematAllowance,
  CurtainMountingType,
  CurtainOpeningType,
  CurtainPatternMatchType,
  CurtainPatternType,
  CurtainSewingMethod,
  CurtainStyle,
} from '../types/gorden';

export const CURTAIN_FULLNESS_STANDARD = 2.5;
export const CURTAIN_VITRASE_FULLNESS_STANDARD = 2.0;
export const CURTAIN_VITRASE_WIDTH_DEFAULT = 280;
export const CURTAIN_FABRIC_WIDTH_PRESETS = [280, 240, 200, 140] as const;
export const CURTAIN_STANDARD_ALLOWANCE = 30;
export const CURTAIN_HEMAT_ALLOWANCES: CurtainHematAllowance[] = [10, 15, 20, 25];
export const CURTAIN_RAIL_EXTRA_CM = 20;
export const CURTAIN_DEFAULT_TASSEL_PER_PASANG = 50000;

export interface FabricCalculationDetail {
  valid: boolean;
  mode: 'utuh' | 'panel';
  isExactEdgePanel: boolean;
  lebarBidangCm: number;
  tinggiJadiCm: number;
  lebarKainCm: number;
  toleransiCm: number;
  fullness: number;
  lebarKebutuhanCm: number;
  tinggiPotongCm: number;
  adjustedCutHeightCm: number;
  patternType: CurtainPatternType;
  patternMatch: CurtainPatternMatchType;
  patternRepeatCm: number;
  repeatCount: number;
  forcedPanelByPattern: boolean;
  wasteMeterPerUnit: number;
  jumlahPanel: number;
  meterPerUnit: number;
  totalMeter: number;
}

export function resolveCurtainFabricWidth(
  option: CurtainFabricWidthOption | undefined,
  customCm: number | undefined,
  fallbackCm = 280
): number {
  if (option === 'custom') {
    return customCm && customCm > 0 ? customCm : fallbackCm;
  }
  return typeof option === 'number' && option > 0 ? option : fallbackCm;
}

export function resolveCurtainFullness(
  option: CurtainFullnessOption | undefined,
  customFullness: number | undefined,
  fallback = CURTAIN_FULLNESS_STANDARD
): number {
  if (option === 'custom') {
    return customFullness && customFullness > 0 ? customFullness : fallback;
  }
  return typeof option === 'number' && option > 0 ? option : fallback;
}

export function resolveCurtainAllowance(
  sewingMethod: CurtainSewingMethod | undefined,
  hematAllowance: CurtainHematAllowance | undefined
): number {
  return sewingMethod === 'hemat'
    ? hematAllowance || 15
    : CURTAIN_STANDARD_ALLOWANCE;
}

export function formatCurtainHeadingStyle(style: CurtainStyle): string {
  switch (style) {
    case 'smokering':
      return 'Smokering (Eyelet)';
    case 'lipit':
      return 'Lipit / Plisket (Pinch Pleat)';
    case 'ripple':
      return 'S-Fold (Ripple Fold)';
    case 'hook':
      return 'Cantol / Hook';
  }
}

export function formatCurtainOpeningType(opening: CurtainOpeningType): string {
  switch (opening) {
    case 'center':
      return 'Belah Tengah';
    case 'one-way-left':
      return 'Satu Arah (Tarik Kiri)';
    case 'one-way-right':
      return 'Satu Arah (Tarik Kanan)';
  }
}

export function formatCurtainMountingType(mounting: CurtainMountingType): string {
  switch (mounting) {
    case 'inside':
      return 'Dalam Kusen (Inside Mount)';
    case 'outside':
      return 'Luar Kusen (Outside Mount)';
    case 'ceiling':
      return 'Plafon / Box Gorden';
  }
}

export function formatCurtainFullness(value: number): string {
  if (!Number.isFinite(value)) return '2,5';
  const rounded1 = Math.round(value * 10) / 10;
  const decimals = Math.abs(value - rounded1) < 1e-6 ? 1 : 2;
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatCurtainDimension(value: number): string {
  if (!Number.isFinite(value)) return '0';
  return Number.isInteger(value)
    ? String(value)
    : new Intl.NumberFormat('id-ID', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }).format(value);
}

export function formatCurtainMeter(meters: number): string {
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(meters) ? meters : 0);
}

/**
 * Mesin perhitungan kebutuhan kain dinamis (Harmony Curtain Measure):
 * - Kain Utuh: bila tinggi potong (T + A) < lebar kain (W) dan tidak dipaksa panel oleh motif vertikal.
 * - Metode Panel: bila T + A >= W (termasuk tepat sama W agar pinggiran/selvage aman)
 *   atau kain bermotif Straight Match / Half-Drop Match dengan repeat > 0.
 * - Half-Drop menambahkan +1 repeat penuh per panel untuk keamanan pemesanan.
 * - Railroaded membulatkan lebar kebutuhan ke kelipatan repeat horizontal saat tetap utuh.
 */
export function calculateFabricNeeds(
  lebarBidangCm: number,
  tinggiJadiCm: number,
  lebarKainCm: number,
  toleransiCm: number,
  fullness: number,
  jumlahUnit: number,
  patternOptions?: {
    patternType?: CurtainPatternType;
    patternMatch?: CurtainPatternMatchType;
    patternRepeatCm?: number;
  }
): FabricCalculationDetail {
  const safeQty = Math.max(1, Math.floor(jumlahUnit) || 1);
  const lebarKebutuhanCm = lebarBidangCm * fullness;
  const tinggiPotongCm = tinggiJadiCm + toleransiCm;
  const patternType: CurtainPatternType = patternOptions?.patternType ?? 'polos';
  const patternMatch: CurtainPatternMatchType = patternOptions?.patternMatch ?? 'straight';
  const patternRepeatCm =
    patternType === 'bermotif' &&
    patternOptions?.patternRepeatCm &&
    patternOptions.patternRepeatCm > 0
      ? patternOptions.patternRepeatCm
      : 0;

  if (lebarBidangCm <= 0 || tinggiJadiCm <= 0 || lebarKainCm <= 0) {
    return {
      valid: false,
      mode: 'utuh',
      isExactEdgePanel: false,
      lebarBidangCm,
      tinggiJadiCm,
      lebarKainCm,
      toleransiCm,
      fullness,
      lebarKebutuhanCm,
      tinggiPotongCm,
      adjustedCutHeightCm: tinggiPotongCm,
      patternType,
      patternMatch,
      patternRepeatCm,
      repeatCount: 0,
      forcedPanelByPattern: false,
      wasteMeterPerUnit: 0,
      jumlahPanel: 0,
      meterPerUnit: 0,
      totalMeter: 0,
    };
  }

  const isExactEdgePanel = Math.abs(tinggiPotongCm - lebarKainCm) < 1e-9;
  const isVerticalPattern =
    patternType === 'bermotif' &&
    patternRepeatCm > 0 &&
    (patternMatch === 'straight' || patternMatch === 'half-drop');
  const forcedPanelByPattern = isVerticalPattern && tinggiPotongCm < lebarKainCm;
  const usePanel = isVerticalPattern || tinggiPotongCm >= lebarKainCm;

  if (!usePanel) {
    const baseMeterPerUnit = lebarKebutuhanCm / 100;
    if (patternType === 'bermotif' && patternRepeatCm > 0 && patternMatch === 'railroaded') {
      const repeatCount = Math.ceil(lebarKebutuhanCm / patternRepeatCm);
      const meterPerUnit = (repeatCount * patternRepeatCm) / 100;
      return {
        valid: true,
        mode: 'utuh',
        isExactEdgePanel: false,
        lebarBidangCm,
        tinggiJadiCm,
        lebarKainCm,
        toleransiCm,
        fullness,
        lebarKebutuhanCm,
        tinggiPotongCm,
        adjustedCutHeightCm: tinggiPotongCm,
        patternType,
        patternMatch,
        patternRepeatCm,
        repeatCount,
        forcedPanelByPattern: false,
        wasteMeterPerUnit: Math.max(0, meterPerUnit - baseMeterPerUnit),
        jumlahPanel: 1,
        meterPerUnit,
        totalMeter: meterPerUnit * safeQty,
      };
    }

    return {
      valid: true,
      mode: 'utuh',
      isExactEdgePanel: false,
      lebarBidangCm,
      tinggiJadiCm,
      lebarKainCm,
      toleransiCm,
      fullness,
      lebarKebutuhanCm,
      tinggiPotongCm,
      adjustedCutHeightCm: tinggiPotongCm,
      patternType,
      patternMatch,
      patternRepeatCm,
      repeatCount: 0,
      forcedPanelByPattern: false,
      wasteMeterPerUnit: 0,
      jumlahPanel: 1,
      meterPerUnit: baseMeterPerUnit,
      totalMeter: baseMeterPerUnit * safeQty,
    };
  }

  const jumlahPanel = Math.ceil(lebarKebutuhanCm / lebarKainCm);
  const basePanelMeter = jumlahPanel * (tinggiPotongCm / 100);

  if (patternType === 'bermotif' && patternRepeatCm > 0) {
    const baseRepeats = Math.ceil(tinggiPotongCm / patternRepeatCm);
    const repeatCount = patternMatch === 'half-drop' ? baseRepeats + 1 : baseRepeats;
    const adjustedCutHeightCm = repeatCount * patternRepeatCm;
    const meterPerUnit = jumlahPanel * (adjustedCutHeightCm / 100);
    return {
      valid: true,
      mode: 'panel',
      isExactEdgePanel: !forcedPanelByPattern && isExactEdgePanel,
      lebarBidangCm,
      tinggiJadiCm,
      lebarKainCm,
      toleransiCm,
      fullness,
      lebarKebutuhanCm,
      tinggiPotongCm,
      adjustedCutHeightCm,
      patternType,
      patternMatch,
      patternRepeatCm,
      repeatCount,
      forcedPanelByPattern,
      wasteMeterPerUnit: Math.max(0, meterPerUnit - basePanelMeter),
      jumlahPanel,
      meterPerUnit,
      totalMeter: meterPerUnit * safeQty,
    };
  }

  return {
    valid: true,
    mode: 'panel',
    isExactEdgePanel,
    lebarBidangCm,
    tinggiJadiCm,
    lebarKainCm,
    toleransiCm,
    fullness,
    lebarKebutuhanCm,
    tinggiPotongCm,
    adjustedCutHeightCm: tinggiPotongCm,
    patternType,
    patternMatch,
    patternRepeatCm,
    repeatCount: 0,
    forcedPanelByPattern: false,
    wasteMeterPerUnit: 0,
    jumlahPanel,
    meterPerUnit: basePanelMeter,
    totalMeter: basePanelMeter * safeQty,
  };
}
