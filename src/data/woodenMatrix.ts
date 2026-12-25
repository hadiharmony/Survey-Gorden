import { WoodenVariant } from '../types/gorden';

export const WOODEN_ADDONS = {
  minOrderM2: 1.0,
  upgradeBox27To35PerMeter: 50000,
  motorInstallPerSetNetto: 250000,
  installRatePerM2Netto: 11000,
  installMinM2: 15,
  box50MotorizedPerMeter: 808000,
  motorNovoWt: 3500000,
  motorNovoTuya: 2800000,
};

export const SHARPPOINT_WOODEN_VARIANTS: WoodenVariant[] = [
  {
    id: 'wps-27',
    slatName: 'WPS 27 mm',
    slatWidthMm: 27,
    systemLabel: 'Manual String Tape',
    pricelistPerM2: 1210000,
    colorHex: '#9D6E41',
    opacityLevel: 'Solid',
    note: 'Daun ramping 27 mm PVC motif kayu, cocok untuk jendela minimalis & ruang kering/lembap.',
  },
  {
    id: 'wps-35',
    slatName: 'WPS 35 mm',
    slatWidthMm: 35,
    systemLabel: 'Manual String Tape',
    pricelistPerM2: 1210000,
    colorHex: '#6F4733',
    opacityLevel: 'Solid',
    note: 'Daun medium 35 mm dengan proporsi seimbang untuk ruang kerja, kamar & ruang makan.',
  },
  {
    id: 'wps-50',
    slatName: 'WPS 50 mm',
    slatWidthMm: 50,
    systemLabel: 'Manual String Tape',
    pricelistPerM2: 1210000,
    colorHex: '#3C2B27',
    opacityLevel: 'Solid',
    note: 'Daun lebar 50 mm berkesan tegas & elegan, kompatibel dengan sistem Box 50mm Motorized.',
  },
];

export function getWoodenVariant(id: string): WoodenVariant {
  return (
    SHARPPOINT_WOODEN_VARIANTS.find((v) => v.id === id) ||
    SHARPPOINT_WOODEN_VARIANTS[2]
  );
}
