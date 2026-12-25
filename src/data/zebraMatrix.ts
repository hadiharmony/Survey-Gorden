import { ZebraFamilyId, ZebraMatrixRow, ZebraSystemId, ZebraSystemSpec } from '../types/gorden';

export const ZEBRA_ADDONS = {
  minOrderWidthM: 1.0,
  minOrderHeightM: 1.0,
  systemOnlyMinWidthM: 1.6,
  systemOnlyMaxChainM: 2.0,
  fabricOnlyMinWidthM: 1.0,
  fabricOnlyMinHeightM: 1.6,
  installRatePerM2Netto: 11000,
  installMinM2: 15,
};

export interface ZebraFamilySpec {
  id: ZebraFamilyId;
  name: string;
  shortName: string;
  tagline: string;
  accentHex: string;
  defaultRowId: string;
  defaultSystemId: ZebraSystemId;
  systems: ZebraSystemSpec[];
}

export const ZEBRA_FAMILIES: ZebraFamilySpec[] = [
  {
    id: 'zebra',
    name: 'Zebra Blinds',
    shortName: 'Zebra',
    tagline: 'Kombinasi garis sheer & dimout/semi blackout dengan kontrol cahaya halus.',
    accentHex: '#C99A6B',
    defaultRowId: 'zb-78',
    defaultSystemId: 'xl_cover_box',
    systems: [
      {
        id: 'eco_slim',
        name: 'Zebra Eco Slim',
        shortName: 'Eco Slim',
        note: 'Profil ramping ekonomis untuk jendela standar.',
      },
      {
        id: 'xl_cover_box',
        name: 'Zebra XL Cover Box',
        shortName: 'XL Cover Box',
        note: 'Box kokoh menutupi gulungan kain atas.',
      },
      {
        id: 'xl_unity_color',
        name: 'Zebra XL Unity Color',
        shortName: 'XL Unity Color',
        note: 'Cover box senada dengan warna kain pilihan.',
      },
      {
        id: 'fabric_only',
        name: 'Fabric Only Double Side',
        shortName: 'Fabric Only',
        note: 'Kain ganda saja (min. order L 1,00 × T 1,60 = 1,6 m²).',
      },
    ],
  },
  {
    id: 'venus',
    name: 'Venus Blinds',
    shortName: 'Venus',
    tagline: 'Nuansa sheer lembut bergelombang dengan tampilan elegan untuk ruang tamu & kamar.',
    accentHex: '#D8C9B5',
    defaultRowId: 'vnz-vsg',
    defaultSystemId: 'cover_box',
    systems: [
      {
        id: 'cover_box',
        name: 'With Cover Box',
        shortName: 'Cover Box',
        note: 'Set komplit dengan cover box standar SharpPoint.',
      },
      {
        id: 'unity_color',
        name: 'Cover Box Unity Color',
        shortName: 'Unity Color',
        note: 'Cover box dengan finishing warna senada kain.',
      },
      {
        id: 'fabric_only',
        name: 'Fabric Only Double Side',
        shortName: 'Fabric Only',
        note: 'Kain ganda saja (min. order L 1,00 × T 1,60 = 1,6 m²).',
      },
    ],
  },
  {
    id: 'ares',
    name: 'Ares Blinds',
    shortName: 'Ares',
    tagline: 'Inovasi sheer horizontal yang dapat dilipat terbuka penuh untuk visibilitas maksimal.',
    accentHex: '#C96D59',
    defaultRowId: 'ars-ra',
    defaultSystemId: 'cover_box',
    systems: [
      {
        id: 'cover_box',
        name: 'With Cover Box',
        shortName: 'Cover Box',
        note: 'Set komplit dengan cover box standar SharpPoint.',
      },
      {
        id: 'unity_color',
        name: 'Cover Box Unity Color',
        shortName: 'Unity Color',
        note: 'Cover box dengan finishing warna senada kain.',
      },
      {
        id: 'fabric_only',
        name: 'Fabric Only Double Side',
        shortName: 'Fabric Only',
        note: 'Kain ganda saja (min. order L 1,00 × T 1,60 = 1,6 m²).',
      },
    ],
  },
];

export const SHARPPOINT_ZEBRA_MATRIX: ZebraMatrixRow[] = [
  /* ----- ZEBRA BLINDS ----- */
  {
    id: 'zb-system',
    family: 'zebra',
    series: 'System Only',
    label: 'System Only (min. L 1,60 m, maks. rantai 2,00 m)',
    codes: ['SYS'],
    colorHex: '#CBD2DC',
    opacityLevel: 'Solid',
    isSystemOnly: true,
    prices: {
      eco_slim: 492000,
      xl_cover_box: 680000,
      xl_unity_color: 780000,
    },
  },
  {
    id: 'zb-78',
    family: 'zebra',
    series: 'Z-78 | Z-79 | Z-81',
    label: 'Z-78 | Z-79 | Z-81',
    codes: ['Z-78', 'Z-79', 'Z-81'],
    colorHex: '#C99A6B',
    opacityLevel: 'Dimout',
    prices: {
      eco_slim: 650000,
      xl_cover_box: 798000,
      xl_unity_color: 978000,
      fabric_only: 440000,
    },
  },
  {
    id: 'zb-88',
    family: 'zebra',
    series: 'Z-88 Polyester Dim Out',
    label: 'Z-88 Polyester Dim Out',
    codes: ['Z-88'],
    colorHex: '#B6A896',
    opacityLevel: 'Dimout',
    prices: {
      eco_slim: 696000,
      xl_cover_box: 850000,
      xl_unity_color: 1030000,
      fabric_only: 448000,
    },
  },
  {
    id: 'zb-77',
    family: 'zebra',
    series: 'Z-77 Polyester Dim Out',
    label: 'Z-77 Polyester Dim Out',
    codes: ['Z-77'],
    colorHex: '#9E9386',
    opacityLevel: 'Dimout',
    prices: {
      eco_slim: 818000,
      xl_cover_box: 990000,
      xl_unity_color: 1170000,
      fabric_only: 530000,
    },
  },
  {
    id: 'zb-rhea',
    family: 'zebra',
    series: 'Z-BO Rhea Semi Black Out',
    label: 'Z-BO Rhea Semi Black Out',
    codes: ['RHEA'],
    colorHex: '#636870',
    opacityLevel: 'Blackout',
    prices: {
      eco_slim: 1150000,
      xl_cover_box: 1330000,
      xl_unity_color: 1510000,
      fabric_only: 896000,
    },
  },
  {
    id: 'zb-mirage',
    family: 'zebra',
    series: 'Z-BO Mirage Semi Black Out',
    label: 'Z-BO Mirage Semi Black Out',
    codes: ['MIRAGE'],
    colorHex: '#4E5660',
    opacityLevel: 'Blackout',
    prices: {
      eco_slim: 1100000,
      xl_cover_box: 1290000,
      xl_unity_color: 1460000,
      fabric_only: 840000,
    },
  },
  {
    id: 'zb-33',
    family: 'zebra',
    series: 'Z-33 Solar Screen',
    label: 'Z-33 Solar Screen',
    codes: ['Z-33'],
    colorHex: '#8C929A',
    opacityLevel: 'Sunscreen',
    prices: {
      eco_slim: 1360000,
      xl_cover_box: 1580000,
      xl_unity_color: 1878000,
      fabric_only: 900000,
    },
  },

  /* ----- VENUS BLINDS ----- */
  {
    id: 'vnz-system',
    family: 'venus',
    series: 'System Only',
    label: 'System Only (min. L 1,60 m, maks. rantai 2,00 m)',
    codes: ['SYS'],
    colorHex: '#CBD2DC',
    opacityLevel: 'Solid',
    isSystemOnly: true,
    prices: {
      cover_box: 864000,
      unity_color: 999000,
    },
  },
  {
    id: 'vnz-vsg',
    family: 'venus',
    series: 'VSG',
    label: 'VSG',
    codes: ['VSG'],
    colorHex: '#E6DAC9',
    opacityLevel: 'Semi-Sheer',
    prices: {
      cover_box: 1508000,
      unity_color: 1806000,
      fabric_only: 996000,
    },
  },
  {
    id: 'vnz-bo-dolce',
    family: 'venus',
    series: 'VSG Black Out, Dolce Metallic',
    label: 'VSG Black Out, Dolce Metallic',
    codes: ['VSG-BO', 'DOLCE'],
    colorHex: '#8A8076',
    opacityLevel: 'Blackout',
    prices: {
      cover_box: 2376000,
      unity_color: 2668000,
      fabric_only: 1414000,
    },
  },
  {
    id: 'vnz-seri6',
    family: 'venus',
    series: 'VSG Seri 6',
    label: 'VSG Seri 6',
    codes: ['VSG-6'],
    colorHex: '#D8C7B2',
    opacityLevel: 'Dimout',
    prices: {
      cover_box: 1306000,
      unity_color: 1501000,
      fabric_only: 856000,
    },
  },
  {
    id: 'vnz-seri9',
    family: 'venus',
    series: 'VSG Seri 9',
    label: 'VSG Seri 9',
    codes: ['VSG-9'],
    colorHex: '#BFA995',
    opacityLevel: 'Dimout',
    prices: {
      cover_box: 1900000,
      unity_color: 2155000,
      fabric_only: 1242000,
    },
  },
  {
    id: 'vnz-seri10',
    family: 'venus',
    series: 'VSG Seri 10',
    label: 'VSG Seri 10',
    codes: ['VSG-10'],
    colorHex: '#A79383',
    opacityLevel: 'Dimout',
    prices: {
      cover_box: 1976000,
      unity_color: 2224000,
      fabric_only: 1306000,
    },
  },

  /* ----- ARES BLINDS ----- */
  {
    id: 'ars-system',
    family: 'ares',
    series: 'System Only',
    label: 'System Only (min. L 1,60 m, maks. rantai 2,00 m)',
    codes: ['SYS'],
    colorHex: '#CBD2DC',
    opacityLevel: 'Solid',
    isSystemOnly: true,
    prices: {
      cover_box: 820000,
      unity_color: 930000,
    },
  },
  {
    id: 'ars-ra',
    family: 'ares',
    series: 'RA',
    label: 'RA',
    codes: ['RA'],
    colorHex: '#C96D59',
    opacityLevel: 'Dimout',
    prices: {
      cover_box: 1307000,
      unity_color: 1660000,
      fabric_only: 820000,
    },
  },
  {
    id: 'ars-eq35',
    family: 'ares',
    series: 'EQ35-6 Tawn',
    label: 'EQ35-6 Tawn',
    codes: ['EQ35-6'],
    colorHex: '#A79A8B',
    opacityLevel: 'Dimout',
    prices: {
      cover_box: 897000,
      unity_color: 1156000,
      fabric_only: 620000,
    },
  },
];

export function getZebraFamily(family: ZebraFamilyId): ZebraFamilySpec {
  return ZEBRA_FAMILIES.find((f) => f.id === family) || ZEBRA_FAMILIES[0];
}

export function getZebraRowsByFamily(family: ZebraFamilyId): ZebraMatrixRow[] {
  return SHARPPOINT_ZEBRA_MATRIX.filter((r) => r.family === family);
}

export function getZebraMatrixRow(rowId: string): ZebraMatrixRow {
  return (
    SHARPPOINT_ZEBRA_MATRIX.find((r) => r.id === rowId) ||
    SHARPPOINT_ZEBRA_MATRIX.find((r) => r.id === 'zb-78')!
  );
}

export function getZebraSystem(family: ZebraFamilyId, systemId: ZebraSystemId): ZebraSystemSpec {
  const fam = getZebraFamily(family);
  return fam.systems.find((s) => s.id === systemId) || fam.systems[0];
}
