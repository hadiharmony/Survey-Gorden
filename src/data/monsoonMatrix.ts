import {
  MonsoonAnchorId,
  MonsoonBackingColId,
  MonsoonBottomGuideId,
  MonsoonGridColumn,
  MonsoonGridRow,
  MonsoonHandCrankStickId,
  MonsoonJointId,
  MonsoonMode,
  MonsoonTubeId,
  MonsoonWireId,
} from '../types/gorden';

export const MONSOON_ADDONS = {
  rollerXlPerM2: 910000,
  rollerXlMaxWidthCm: 120,
  rollerXlMaxHeightCm: 250,
  rollerOversizePerM2: 1042000,
  rollerOversizeMinWidthCm: 157,
  rollerOversizeMaxWidthCm: 200,
  rollerOversizeMaxHeightCm: 300,
  minOrderM2: 1.0,
  dicksonTrimPerM2Netto: 59000,
  installPerSetNetto: 200000,
  handCrankControlUnit: 933000,
  // Page 3: Outdoor Roller Blinds Components
  sikuLStainlessPerPcs: 115000,
  mountBracketPerPcs: 243000,
  wireAdjustStainlessPerPcs: 385000,
  wireLockMountPerPcs: 1080000,
  bracketIdlerPerPcs: 150000,
  idlerTube65PerPcs: 175000,
  strengthAdjustPerPcs: 879000,
  carabinerHookPerPcs: 66000,
  ringDPerPcs: 61000,
  endCupNylonPerPcs: 23000,
  endCupSsPerPcs: 364000,
  pipe125PerMeter: 364000,
  endCup125SsPerPcs: 405000,
  sideGuidePipe05PerMeter: 162000,
};

export const MONSOON_GRID_COLUMNS: MonsoonGridColumn[] = [
  { id: 'br3', label: '3 BR', heightLabel: 's/d 2.00 m', minCm: 0, maxCm: 200, sampleCm: 200 },
  { id: 'br4', label: '4 BR', heightLabel: '2.01 – 2.80 m', minCm: 201, maxCm: 280, sampleCm: 260 },
  { id: 'br5', label: '5 BR', heightLabel: '2.81 – 3.60 m', minCm: 281, maxCm: 360, sampleCm: 320 },
  { id: 'br6', label: '6 BR', heightLabel: '3.61 – 4.40 m', minCm: 361, maxCm: 440, sampleCm: 400 },
  { id: 'br7', label: '7 BR', heightLabel: '4.41 – 5.20 m', minCm: 441, maxCm: 520, sampleCm: 480 },
];

export const MONSOON_GRID_ROWS: MonsoonGridRow[] = [
  {
    id: 'ms-w150',
    widthLabel: 's/d 1.50 m',
    hardwareSpec: '2P / 2LW',
    minCm: 0,
    maxCm: 150,
    sampleCm: 150,
    prices: {
      br3: 8881000,
      br4: 10001000,
      br5: 11174000,
      br6: 12360000,
      br7: 13520000,
    },
  },
  {
    id: 'ms-w250',
    widthLabel: '1.51 s/d 2.50 m',
    hardwareSpec: '3P / 2LW',
    minCm: 151,
    maxCm: 250,
    sampleCm: 220,
    prices: {
      br3: 12624000,
      br4: 13731000,
      br5: 14903000,
      br6: 16075000,
      br7: 17261000,
    },
  },
  {
    id: 'ms-w350',
    widthLabel: '2.51 s/d 3.50 m',
    hardwareSpec: '3P / 2LW',
    minCm: 251,
    maxCm: 350,
    sampleCm: 300,
    prices: {
      br3: 15193000,
      br4: 16379000,
      br5: 17552000,
      br6: 18724000,
      br7: 19883000,
    },
  },
  {
    id: 'ms-w450',
    widthLabel: '3.51 s/d 4.50 m',
    hardwareSpec: '4P / 3LW',
    minCm: 351,
    maxCm: 450,
    sampleCm: 400,
    prices: {
      br3: 19528000,
      br4: 20437000,
      br5: 21609000,
      br6: 22782000,
      br7: 23955000,
    },
  },
  {
    id: 'ms-w550',
    widthLabel: '4.51 s/d 5.50 m',
    hardwareSpec: '4P / 3LW',
    minCm: 451,
    maxCm: 550,
    sampleCm: 500,
    prices: {
      br3: 21755000,
      br4: 22927000,
      br5: 24100000,
      br6: 25285000,
      br7: 26471000,
    },
  },
];

export const MONSOON_TUBES: { id: MonsoonTubeId; label: string; pricePerMeter: number }[] = [
  { id: 'none', label: 'Tanpa Tube Tambahan', pricePerMeter: 0 },
  { id: 'tube_50', label: 'Tube 50 mm', pricePerMeter: 460000 },
  { id: 'tube_62', label: 'Tube 62 mm', pricePerMeter: 590000 },
  { id: 'tube_65', label: 'Tube 65 mm + Crown', pricePerMeter: 630000 },
  { id: 'tube_78', label: 'Tube 78 mm + Crown', pricePerMeter: 975000 },
  { id: 'tube_90', label: 'Tube 90 mm + Crown', pricePerMeter: 1100000 },
];

export const MONSOON_JOINTS: { id: MonsoonJointId; label: string; pricePerPcs: number }[] = [
  { id: 'none', label: 'Tanpa Joint Tube', pricePerPcs: 0 },
  { id: 'joint_50', label: '90° Joint Tube 50mm', pricePerPcs: 1555000 },
  { id: 'joint_65', label: '90° Joint Tube 65mm', pricePerPcs: 1620000 },
  { id: 'joint_90', label: '90° Joint Tube 90mm', pricePerPcs: 1957000 },
];

export const MONSOON_HAND_CRANK_STICKS: {
  id: MonsoonHandCrankStickId;
  label: string;
  pricePerPcs: number;
}[] = [
  { id: 'none', label: 'Tanpa Tongkat Hand Crank', pricePerPcs: 0 },
  { id: '1.5m', label: '1.5 m Hand Crank', pricePerPcs: 337000 },
  { id: '2.0m', label: '2.0 m Hand Crank', pricePerPcs: 405000 },
  { id: '2.5m', label: '2.5 m Hand Crank', pricePerPcs: 472000 },
  { id: '3.0m', label: '3.0 m Hand Crank', pricePerPcs: 540000 },
];

export const MONSOON_WIRES: {
  id: MonsoonWireId;
  label: string;
  group: 'none' | 'stainless' | 'nylon';
  pricePerMeter: number;
}[] = [
  { id: 'none', label: 'Tanpa Wire Tambahan', group: 'none', pricePerMeter: 0 },
  { id: 'ss_1.5', label: 'Stainless Steel Wire 1.5 mm', group: 'stainless', pricePerMeter: 38000 },
  { id: 'ss_2.0', label: 'Stainless Steel Wire 2.0 mm', group: 'stainless', pricePerMeter: 54000 },
  { id: 'ss_2.5', label: 'Stainless Steel Wire 2.5 mm', group: 'stainless', pricePerMeter: 71000 },
  { id: 'ss_3.0', label: 'Stainless Steel Wire 3.0 mm', group: 'stainless', pricePerMeter: 90000 },
  { id: 'ss_4.0', label: 'Stainless Steel Wire 4.0 mm', group: 'stainless', pricePerMeter: 143000 },
  { id: 'ss_6.0', label: 'Stainless Steel Wire 6.0 mm', group: 'stainless', pricePerMeter: 192000 },
  { id: 'ss_8.0', label: 'Stainless Steel Wire 8.0 mm', group: 'stainless', pricePerMeter: 337000 },
  { id: 'nylon_1.5', label: 'Nylon String 1.5–2.0 mm', group: 'nylon', pricePerMeter: 33000 },
  { id: 'nylon_2.5', label: 'Nylon String 2.5 mm', group: 'nylon', pricePerMeter: 39000 },
  { id: 'nylon_3.0', label: 'Nylon String 3.0 mm', group: 'nylon', pricePerMeter: 67000 },
  { id: 'nylon_4.0', label: 'Nylon String 4.0 mm', group: 'nylon', pricePerMeter: 92000 },
];

export const MONSOON_ANCHORS: {
  id: MonsoonAnchorId;
  label: string;
  shortLabel: string;
  pricePerLine: number;
  note: string;
}[] = [
  {
    id: 'none',
    label: 'Tanpa Angkur Tambahan',
    shortLabel: '-',
    pricePerLine: 0,
    note: 'Sudah termasuk di paket Roman standar',
  },
  {
    id: 'span_6',
    label: 'Wire Lock Span 6 mm',
    shortLabel: 'Span 6mm',
    pricePerLine: 216000,
    note: 'Jarum keras penegang kawat sling 6 mm',
  },
  {
    id: 'span_8',
    label: 'Wire Lock Span 8 mm',
    shortLabel: 'Span 8mm',
    pricePerLine: 237000,
    note: 'Jarum keras penegang kawat sling 8 mm',
  },
  {
    id: 'span_12',
    label: 'Wire Lock Span 12 mm',
    shortLabel: 'Span 12mm',
    pricePerLine: 513000,
    note: 'Jarum keras heavy-duty 12 mm',
  },
  {
    id: 'strength_adjust',
    label: 'Strength Adjust Part (Lantai/Tembok)',
    shortLabel: 'Strength Adjust',
    pricePerLine: 879000,
    note: 'Pengencang sling posisi lantai atau tembok',
  },
  {
    id: 'wire_lock_mount_set',
    label: 'Wire Lock Mount + S/S Wire Adjust',
    shortLabel: 'Lock Mount + Adjust',
    pricePerLine: 1080000 + 385000,
    note: 'Wire Lock Mount (1.080k) + S/S Wire Adjust (385k) per jalur',
  },
  {
    id: 'wire_lock_mount_only',
    label: 'Wire Lock Mount Saja',
    shortLabel: 'Wire Lock Mount',
    pricePerLine: 1080000,
    note: 'Dudukan pengunci bawah tanpa adjust',
  },
];

export const MONSOON_BOTTOM_GUIDES: {
  id: MonsoonBottomGuideId;
  label: string;
  note: string;
}[] = [
  { id: 'none', label: 'Tanpa Bottom / Guide Tambahan', note: '' },
  {
    id: 'end_cup_nylon',
    label: 'End Cup Nylon (2 pcs/set)',
    note: 'Rp 23.000/pcs · lubang untuk nylon string',
  },
  {
    id: 'end_cup_ss',
    label: 'S/S End Cup Stainless (2 pcs/set)',
    note: 'Rp 364.000/pcs · heavy bottom stainless',
  },
  {
    id: 'ss_pipe_guide',
    label: 'Stainless Bottom Pipe 1.25" + Side Guide 0.5"',
    note: 'Pipe 364k/m¹ lebar + 2× End Cup 405k + 2× Guide 162k/m¹ tinggi',
  },
];

export const MONSOON_MOUNT_SET_COMPONENTS = [
  { code: 'A', label: 'Bracket', price: 243000, unit: '/pcs' },
  { code: 'B', label: 'Stainless Wire Adjust', price: 385000, unit: '/pcs' },
  { code: 'C', label: 'Wire Lock Mount', price: 1080000, unit: '/pcs' },
  { code: 'D', label: 'Bracket Idler', price: 150000, unit: '/pcs' },
  { code: 'E', label: 'Idler tube 65mm', price: 175000, unit: '/pcs' },
];

export const MONSOON_INCLUDED_ITEMS = [
  'P : Pully',
  'LW : Line Wire Stainless',
  'BR : Backing Bar',
  'Ring U / W / D (Stainless)',
  'Bahan PVC Clear Korea',
  'Lis bahan Dickson (Acrylic Fabric, Anti UV)',
  'Siku "L" 5 × 5 cm',
  'Magic Tape / Velcro',
];

export const MONSOON_EXCLUDED_ITEMS = [
  'Manual Chain System + Control Mechanism set HD',
  'Strength Adjust Part + Siku L',
  'Motorized System',
  'Komponen Outdoor (terpisah · harga halaman 3)',
];

export function matchMonsoonGridCell(widthCm: number, heightCm: number): {
  row: MonsoonGridRow;
  col: MonsoonGridColumn;
  outOfWidth: boolean;
  outOfHeight: boolean;
} {
  const row =
    MONSOON_GRID_ROWS.find((r) => widthCm <= r.maxCm) ||
    MONSOON_GRID_ROWS[MONSOON_GRID_ROWS.length - 1];
  const col =
    MONSOON_GRID_COLUMNS.find((c) => heightCm <= c.maxCm) ||
    MONSOON_GRID_COLUMNS[MONSOON_GRID_COLUMNS.length - 1];
  return {
    row,
    col,
    outOfWidth: widthCm > 550,
    outOfHeight: heightCm > 520,
  };
}

export function getMonsoonBackingCount(heightCm: number): number {
  const match = MONSOON_GRID_COLUMNS.find((c) => heightCm <= c.maxCm);
  const id: MonsoonBackingColId = match ? match.id : 'br7';
  return Number(id.replace('br', ''));
}

export function getMonsoonWireLineCount(widthCm: number, mode: MonsoonMode): number {
  if (mode === 'grid') {
    return widthCm > 350 ? 3 : 2;
  }
  return 2;
}
