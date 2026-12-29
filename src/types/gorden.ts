export type ActiveTab = 'kalkulator' | 'proyek' | 'katalog' | 'pengaturan';

export type ProductCategory =
  | 'gorden'
  | 'vitrase'
  | 'roller'
  | 'zebra'
  | 'vertical'
  | 'wooden'
  | 'venetian';

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  gorden: 'Gorden',
  vitrase: 'Vitrase',
  roller: 'Roller Blinds',
  zebra: 'Zebra / Rainbow',
  vertical: 'Vertical Blinds',
  wooden: 'Wooden Blinds',
  venetian: 'Venetian Blinds',
};

export type OpacityLevel =
  | 'Blackout'
  | 'Dimout'
  | 'Semi-Sheer'
  | 'Sheer'
  | 'Sunscreen'
  | 'Solid';

export type MountType = 'inside' | 'outside';
export type CurtainStyle = 'smokering' | 'lipit' | 'ripple' | 'hook';
export type CurtainSewingMethod = 'standar' | 'hemat';
export type CurtainFabricWidthOption = 280 | 240 | 200 | 140 | 'custom';
export type CurtainFullnessOption = 2 | 2.5 | 3 | 'custom';
export type CurtainHematAllowance = 10 | 15 | 20 | 25;
export type CurtainPatternType = 'polos' | 'bermotif';
export type CurtainPatternMatchType = 'straight' | 'half-drop' | 'railroaded';
export type CurtainOpeningType = 'center' | 'one-way-left' | 'one-way-right';
export type CurtainMountingType = 'inside' | 'outside' | 'ceiling';
export type RailType = 'soka' | 'minimalis' | 'heavy_duty';

export type OrderStatus =
  | 'survei'
  | 'penawaran'
  | 'dp'
  | 'produksi'
  | 'pasang'
  | 'lunas';

export const ORDER_STATUS_SEQUENCE: OrderStatus[] = [
  'survei',
  'penawaran',
  'dp',
  'produksi',
  'pasang',
  'lunas',
];

export const STATUS_META: Record<
  OrderStatus,
  { label: string; textClass: string; bgClass: string; borderClass: string }
> = {
  survei: {
    label: 'Survei',
    textClass: 'text-slate-700',
    bgClass: 'bg-slate-100',
    borderClass: 'border-slate-300',
  },
  penawaran: {
    label: 'Penawaran',
    textClass: 'text-amber-800',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-300',
  },
  dp: {
    label: 'DP Masuk',
    textClass: 'text-sky-800',
    bgClass: 'bg-sky-50',
    borderClass: 'border-sky-300',
  },
  produksi: {
    label: 'Produksi',
    textClass: 'text-indigo-800',
    bgClass: 'bg-indigo-50',
    borderClass: 'border-indigo-300',
  },
  pasang: {
    label: 'Pasang',
    textClass: 'text-teal-800',
    bgClass: 'bg-teal-50',
    borderClass: 'border-teal-300',
  },
  lunas: {
    label: 'Lunas',
    textClass: 'text-emerald-800',
    bgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-300',
  },
};

export interface CatalogItem {
  id: string;
  code: string;
  name: string;
  category: ProductCategory;
  unit: 'meter' | 'm2';
  fabricWidthCm?: number;
  costPrice: number;
  sellPrice: number;
  colorHex: string;
  opacityLevel: OpacityLevel;
  imageUrl?: string;
  inStock: boolean;
  notes?: string;
}

/* ---------- SharpPoint Roller Matrix ---------- */
export type RollerSystemId =
  | 'flexi_stop'
  | 'frame_mount'
  | 'chain_hd_xl'
  | 'xl_pro'
  | 'one_touch'
  | 'jumbo'
  | 'cover_box'
  | 'windproof'
  | 'fabric_only';

export interface RollerSystemSpec {
  id: RollerSystemId;
  name: string;
  shortName: string;
  tubeSpec: string;
  chainSpec?: string;
  maxWidthCm?: number;
  maxHeightCm?: number;
  minWidthCm?: number;
  maxLoadKg?: number;
  maxVolSqm?: number;
}

export interface RollerMatrixRow {
  id: string;
  series: string;
  label: string;
  codes: string[];
  colorHex: string;
  opacityLevel: OpacityLevel;
  isSystemOnly?: boolean;
  prices: Record<RollerSystemId, number>;
}

export type RollerOutdoorOperation = 'manual_crank' | 'motorized';
export type RollerOutdoorMotorOption = 'novo_wt' | 'novo_tuya';

/* ---------- SharpPoint Vertical Matrix ---------- */
export type VerticalSystemId = 'box_og' | 'box_op' | 'fabric_only';
export type VerticalSlatSize = '127mm' | '90mm';
export type VerticalMotorOption = 'none' | 'novo_rts' | 'novo_tuya';

export interface VerticalSystemSpec {
  id: VerticalSystemId;
  name: string;
  shortName: string;
  note: string;
}

export interface VerticalMatrixRow {
  id: string;
  series: string;
  label: string;
  codes: string[];
  colorHex: string;
  opacityLevel: OpacityLevel;
  isSystemOnly?: boolean;
  prices: Record<VerticalSystemId, number>;
}

/* ---------- SharpPoint Venetian Matrix ---------- */
export type VenetianGroupId =
  | 'vb25_manual'
  | 'vb50_cord'
  | 'vb25_stick'
  | 'vb50_lantex'
  | 'vb25_chain'
  | 'vb25_antispy';

export type VenetianColorCombo = 'standard' | 'combo_3' | 'combo_5';
export type VenetianMotorOption = 'none' | 'novo_wt' | 'novo_tuya';

export interface VenetianGroupSpec {
  id: VenetianGroupId;
  name: string;
  shortName: string;
  slatLabel: string;
  isNew?: boolean;
  note: string;
}

export interface VenetianVariant {
  id: string;
  groupId: VenetianGroupId;
  slatName: string;
  slatWidthMm: 25 | 50;
  pricelistPerM2: number;
  colorHex: string;
  opacityLevel: OpacityLevel;
}

/* ---------- SharpPoint Wooden PVC Slat (WPS) Matrix ---------- */
export type WoodenSlatSize = 27 | 35 | 50;
export type WoodenMotorOption = 'none' | 'novo_wt' | 'novo_tuya';

export interface WoodenVariant {
  id: string;
  slatName: string;
  slatWidthMm: WoodenSlatSize;
  systemLabel: string;
  pricelistPerM2: number;
  colorHex: string;
  opacityLevel: OpacityLevel;
  note: string;
}

/* ---------- SharpPoint Zebra, Venus & Ares Matrix ---------- */
export type ZebraFamilyId = 'zebra' | 'venus' | 'ares';

export type ZebraSystemId =
  | 'eco_slim'
  | 'xl_cover_box'
  | 'xl_unity_color'
  | 'cover_box'
  | 'unity_color'
  | 'fabric_only';

export interface ZebraSystemSpec {
  id: ZebraSystemId;
  name: string;
  shortName: string;
  note: string;
}

export interface ZebraMatrixRow {
  id: string;
  family: ZebraFamilyId;
  series: string;
  label: string;
  codes: string[];
  colorHex: string;
  opacityLevel: OpacityLevel;
  isSystemOnly?: boolean;
  prices: Partial<Record<ZebraSystemId, number>>;
}

/* ---------- SharpPoint Monsoon Blinds (Outdoor Clear PVC) ---------- */
export type MonsoonMode = 'grid' | 'roller_xl' | 'roller_oversize';
export type MonsoonBackingColId = 'br3' | 'br4' | 'br5' | 'br6' | 'br7';
export type MonsoonTubeId = 'none' | 'tube_50' | 'tube_62' | 'tube_65' | 'tube_78' | 'tube_90';
export type MonsoonJointId = 'none' | 'joint_50' | 'joint_65' | 'joint_90';
export type MonsoonHandCrankStickId = 'none' | '1.5m' | '2.0m' | '2.5m' | '3.0m';
export type MonsoonWireId =
  | 'none'
  | 'ss_1.5'
  | 'ss_2.0'
  | 'ss_2.5'
  | 'ss_3.0'
  | 'ss_4.0'
  | 'ss_6.0'
  | 'ss_8.0'
  | 'nylon_1.5'
  | 'nylon_2.5'
  | 'nylon_3.0'
  | 'nylon_4.0';
export type MonsoonAnchorId =
  | 'none'
  | 'span_6'
  | 'span_8'
  | 'span_12'
  | 'strength_adjust'
  | 'wire_lock_mount_set'
  | 'wire_lock_mount_only';
export type MonsoonBottomGuideId =
  | 'none'
  | 'end_cup_nylon'
  | 'end_cup_ss'
  | 'ss_pipe_guide';

/* ---------- SharpPoint PVC Strip Curtain (Cold Room / Door) ---------- */
export type PvcStripModel = 'reguler' | 'magnetic';
export type PvcStripOverlapId = 'overlap_25' | 'overlap_50' | 'none';

/* ---------- SharpPoint Skylight (Flat Hal. 16 & Roman Hal. 17) ---------- */
export type SkylightModel = 'flat' | 'roman';
export type SkylightInstallArea = 'jakarta' | 'bodetabek' | 'none';
export type SkylightRomanOperation = 'manual_spring' | 'motorized';
export type SkylightWireId = 'none' | 'double_2.0' | 'double_2.5';
export type SkylightTubeId = 'none' | '50mm' | '65mm' | '78mm' | '90mm' | '120mm';
export type SkylightBottomRailId = 'none' | 'heavy_duty' | 'peredam' | 'pulling';

/* ---------- SharpPoint Jipproll (Hal. 5) ---------- */
export type JipprollModel = '110' | '120';
export type JipprollOperation = 'manual' | 'motorized';
export type JipprollStickId = 'none' | '100cm' | '150cm';

/* ---------- SharpPoint Hospital & Hotel Track / H&H (Hal. 22 & 23) ---------- */
export type HnhProfileId = 'low_profile' | 'high_profile' | 'silent_pvc' | 'curvo';
export type HnhTrackShape = 'straight' | 'l_type' | 'u_type';
export type HnhCurvedRailId = 'none' | 'r45' | 'r90';
export type HnhPipeId = 'none' | '35_60' | '55_100' | '75_140';
export type HnhFabricMode = 'none' | 'home_curtain' | 'hospital_custom';

/* ---------- SharpPoint Awnings (Hal. 38) ---------- */
export type AwningOperation = 'manual' | 'motorized';
export type AwningValanceStyle = 'wave' | 'straight';
export type AwningBracketCeilingId = 'none' | 'big' | 'small';
export type AwningArmId = 'none' | '1.5m' | '2.0m' | '2.5m' | '3.0m' | '3.5m' | '4.0m';

/* ---------- SharpPoint Kanopi Lipat & Permanen (Hal. 36 & 37) ---------- */
export type KanopiKind = 'lipat' | 'permanen';
export type KanopiLipatModel = 'lengkung' | 'standart';
export type KanopiPermanenModel = 1 | 2 | 3 | 4 | 5 | 6;
export type KanopiFrameMaterial = 'aluminium' | 'alu_knockdown' | 'besi';

/* ---------- SharpPoint Roman Bars (Hal. 17), Roman Shade (Hal. 18) & Tracks (Hal. 19) ---------- */
export type RomanProductMode = 'bars' | 'shade' | 'tracks';
export type RomanValanceStyle = 'none' | 'A' | 'B' | 'C' | 'D' | 'E';
export type RomanShadeSystemId = 'chain_deluxe' | 'pull_cord' | 'chain_hd' | 'self_release';
export type RomanMotorOption = 'none' | 'novo_wt' | 'novo_tuya';
export type RomanBackingBarType = 'none' | 'pvc' | 'aluminium';
export type RomanTrackPurchaseMode = 'per_meter' | 'paket_10';

/* ---------- SharpPoint Curtain Tracks & Rails (Hal. 24–33) ---------- */
export type RailCatalogMode = 'manual' | 'motorized' | 'dekoratif';
export type RailPurchaseUnit = 'per_meter' | 'per_batang' | 'paket_20' | 'batang_kosong';
export type RailMotorBrand = 'somfy' | 'raex' | 'novo' | 'stage';
export type RailDecorativeBrand = 'forta' | 'vipo';
export type RailDecorativeFinish = 'standard' | 'metallic'; // Forta: Brown/White/Black vs Silver/Gold; Vipo: White/Brown vs Silver/Gold
export type RailDecorativeStyle = 'polos' | 'garis';
export type RailBendingToolId = 'none' | 'flexi_std' | 'flexi_hd';

export interface MonsoonGridColumn {
  id: MonsoonBackingColId;
  label: string;
  heightLabel: string;
  minCm: number;
  maxCm: number;
  sampleCm: number;
}

export interface MonsoonGridRow {
  id: string;
  widthLabel: string;
  hardwareSpec: string;
  minCm: number;
  maxCm: number;
  sampleCm: number;
  prices: Record<MonsoonBackingColId, number>;
}

/* ---------- Calculation & Orders ---------- */
export interface CalculationResult {
  actualAreaM2: number;
  billingQty: number;
  fabricMetersMain: number;
  fabricMetersSheer: number;
  railMetersMain: number;
  railMetersSheer: number;
  ringsOrHooks: number;
  bracketsCount: number;
  materialSell: number;
  materialCost: number;
  sheerSell: number;
  sheerCost: number;
  railSell: number;
  railCost: number;
  sewingSell: number;
  sewingCost: number;
  addonsSell?: number;
  addonsCost?: number;
  addonsLabel?: string;
  installSell: number;
  installCost: number;
  totalSell: number;
  totalCost: number;
  estimatedProfit: number;
  marginPercent: number;
  breakdownText: string;
  warnings?: string[];
  recommendedSystemId?: RollerSystemId;
}

export interface RoomDimensionUnit {
  id: string;
  label: string;
  widthCm: number;
  heightCm: number;
  qty: number;
}

export interface WindowItem {
  id: string;
  roomName: string;
  unitLabel?: string;
  widthCm: number;
  heightCm: number;
  qty: number;
  mountType: MountType;
  productId: string;
  productNameSnapshot: string;
  category: ProductCategory;
  colorHexSnapshot: string;
  pleatRatio: number;
  curtainStyle: CurtainStyle;
  railType: RailType;
  includeRail: boolean;
  includeSheer: boolean;
  sheerProductId?: string;
  sheerProductNameSnapshot?: string;
  includeBoxCover: boolean;
  includeInstall: boolean;
  // Roller Matrix metadata
  useRollerMatrix?: boolean;
  isRollerOutdoor?: boolean;
  rollerOutdoorOperation?: RollerOutdoorOperation;
  rollerOutdoorMotorOption?: RollerOutdoorMotorOption;
  rollerOutdoorIncludeMotorInstall?: boolean;
  rollerRowId?: string;
  rollerSystemId?: RollerSystemId;
  rollerFabricCode?: string;
  // Vertical Matrix metadata
  useVerticalMatrix?: boolean;
  verticalRowId?: string;
  verticalSystemId?: VerticalSystemId;
  verticalFabricCode?: string;
  verticalSlatSize?: VerticalSlatSize;
  verticalWandControl?: boolean;
  verticalSloped?: boolean;
  verticalCurved?: boolean;
  verticalMotorOption?: VerticalMotorOption;
  verticalAddRemote?: boolean;
  // Venetian Matrix metadata
  useVenetianMatrix?: boolean;
  venetianVariantId?: string;
  venetianColorCombo?: VenetianColorCombo;
  venetianHoldDownQty?: number;
  venetianSloped?: boolean;
  venetianMotorOption?: VenetianMotorOption;
  venetianIncludeMotorInstall?: boolean;
  // Wooden PVC Slat (WPS) Matrix metadata
  useWoodenMatrix?: boolean;
  woodenVariantId?: string;
  woodenUpgradeBox35?: boolean;
  woodenMotorOption?: WoodenMotorOption;
  woodenIncludeMotorInstall?: boolean;
  // Zebra, Venus & Ares Matrix metadata
  useZebraMatrix?: boolean;
  zebraFamily?: ZebraFamilyId;
  zebraRowId?: string;
  zebraSystemId?: ZebraSystemId;
  // Monsoon Blinds metadata
  useMonsoonMatrix?: boolean;
  monsoonMode?: MonsoonMode;
  monsoonTubeId?: MonsoonTubeId;
  monsoonJointId?: MonsoonJointId;
  monsoonJointQty?: number;
  monsoonIncludeHandCrankUnit?: boolean;
  monsoonHandCrankStick?: MonsoonHandCrankStickId;
  monsoonIncludeDicksonTrim?: boolean;
  monsoonWireId?: MonsoonWireId;
  monsoonAnchorId?: MonsoonAnchorId;
  monsoonIncludeSikuL?: boolean;
  monsoonIncludeBracketIdler?: boolean;
  monsoonIncludeCarabiner?: boolean;
  monsoonBottomGuideId?: MonsoonBottomGuideId;
  // PVC Strip Curtain metadata
  usePvcStripMatrix?: boolean;
  pvcStripModel?: PvcStripModel;
  pvcStripOverlap?: PvcStripOverlapId;
  pvcStripIncludeCoverPlate?: boolean;
  pvcStripIncludeBottomCover?: boolean;
  pvcStripIncludeAssembly?: boolean;
  // Skylight Flat & Roman metadata
  useSkylightMatrix?: boolean;
  skylightModel?: SkylightModel;
  skylightFabricId?: string;
  skylightMotorId?: string;
  skylightControllerId?: string;
  skylightWireId?: SkylightWireId;
  skylightTubeId?: SkylightTubeId;
  skylightBottomRailId?: SkylightBottomRailId;
  skylightIncludePulley?: boolean;
  skylightIncludeSideBracket?: boolean;
  skylightIncludeSquareAxle?: boolean;
  skylightIncludeBracketLengthen?: boolean;
  skylightIncludeSquareAxleLengthen?: boolean;
  skylightIncludeBracketTube120?: boolean;
  skylightRomanOperation?: SkylightRomanOperation;
  skylightRomanBackingSpacingCm?: number;
  skylightRomanIncludeHangers?: boolean;
  skylightInstallArea?: SkylightInstallArea;
  // Jipproll 110 & 120 metadata
  useJipprollMatrix?: boolean;
  jipprollModel?: JipprollModel;
  jipprollOperation?: JipprollOperation;
  jipprollStickId?: JipprollStickId;
  jipprollFabricRowId?: string;
  jipprollMotorId?: string;
  jipprollControllerId?: string;
  jipprollIncludeTube78?: boolean;
  // Hospital & Hotel Track (H&H) metadata
  useHnhMatrix?: boolean;
  hnhProfileId?: HnhProfileId;
  hnhShape?: HnhTrackShape;
  hnhSideDepthCm?: number; // Panjang sisi belokan untuk L (1 sisi) atau U (2 sisi)
  hnhCurvedRailId?: HnhCurvedRailId;
  hnhCurvedQty?: number;
  hnhPipeId?: HnhPipeId;
  hnhPipeQty?: number;
  hnhSeamlessBendQty?: number;
  hnhIncludeMasterCarrier?: boolean;
  hnhIncludeGCarrier?: boolean;
  hnhIncludeWallU?: boolean;
  hnhIncludeJointInside?: boolean;
  hnhIncludeCurvedConnector?: boolean;
  hnhFabricMode?: HnhFabricMode;
  hnhHomeCatalogId?: string;
  hnhCustomFabricPricePerM?: number;
  hnhPleatRatio?: number;
  hnhIncludeSewing?: boolean;
  // Awning (Hal. 38) metadata
  useAwningMatrix?: boolean;
  awningOperation?: AwningOperation;
  awningMotorId?: string;
  awningIncludeBoxCover?: boolean;
  awningBracketBoxQty?: number;
  awningIncludeEndCap?: boolean;
  awningBracketCeilingId?: AwningBracketCeilingId;
  awningBracketCeilingQty?: number;
  awningCentralWheelQty?: number;
  awningExtraArmId?: AwningArmId;
  awningExtraArmQty?: number;
  awningValanceStyle?: AwningValanceStyle;
  awningStripedPattern?: boolean;
  // Kanopi Lipat & Permanen (Hal. 36 & 37) metadata
  useKanopiMatrix?: boolean;
  kanopiKind?: KanopiKind;
  kanopiLipatModel?: KanopiLipatModel;
  kanopiPermanenModel?: KanopiPermanenModel;
  kanopiFrameMaterial?: KanopiFrameMaterial;
  kanopiSideHeightCm?: number; // A (Model 1-4) atau tinggi lengkung 1 (Model 5-6)
  kanopiSlopeDepthCm?: number; // B miring/kedepan (Model 1-4) atau panjang 2 (Model 5-6)
  kanopiPipingWhite?: boolean;
  // SharpPoint Roman Bars (Hal. 17), Roman Shade + Fabric (Hal. 18) & Tracks (Hal. 19)
  useRomanMatrix?: boolean;
  romanMode?: RomanProductMode;
  romanBarsRowId?: string;
  romanBarsChainHD?: boolean;
  romanShadeRowId?: string;
  romanShadeSystemId?: RomanShadeSystemId;
  romanShadeDouble?: boolean;
  romanShadeIncludeFuring?: boolean;
  romanValanceStyle?: RomanValanceStyle;
  romanBackingBarType?: RomanBackingBarType;
  romanBackingBarMeters?: number;
  romanEndCupQty?: number;
  romanRingBarQty?: number;
  romanMetalConnectorQty?: number;
  romanIncludeBox50Motorized?: boolean;
  romanMotorOption?: RomanMotorOption;
  romanTrackId?: string;
  romanTrackPurchaseMode?: RomanTrackPurchaseMode;
  romanTrackPaketQty?: number;
  // SharpPoint Curtain Tracks & Rails (Hal. 24–33) metadata
  useRailMatrix?: boolean;
  railMode?: RailCatalogMode;
  railManualId?: string;
  railManualVariantId?: string;
  railPurchaseUnit?: RailPurchaseUnit;
  railManualUnitQty?: number;
  railCurved?: boolean;
  railBendingToolId?: RailBendingToolId;
  railMotorBrand?: RailMotorBrand;
  railMotorTrackId?: string;
  railMotorId?: string;
  railControllerId?: string;
  railSnakeFold?: boolean;
  railMotorInstallArea?: 'surabaya' | 'bodetabek' | 'none';
  railDecoBrand?: RailDecorativeBrand;
  railDecoFinish?: RailDecorativeFinish;
  railDecoStyle?: RailDecorativeStyle;
  railDecoRodQty?: number;
  railDecoEndCapType?: 'polos' | 'aster';
  railDecoEndCapQty?: number;
  railDecoBracketQty?: number;
  railDecoRingQty?: number;
  // Harmony Curtain Measure (Umum — Gorden Kain) metadata
  curtainFabricWidthOption?: CurtainFabricWidthOption;
  curtainCustomFabricWidthCm?: number;
  curtainFullnessOption?: CurtainFullnessOption;
  curtainCustomFullness?: number;
  curtainPatternType?: CurtainPatternType;
  curtainPatternMatch?: CurtainPatternMatchType;
  curtainPatternRepeatCm?: number;
  curtainSewingMethod?: CurtainSewingMethod;
  curtainHematAllowance?: CurtainHematAllowance;
  curtainOpeningType?: CurtainOpeningType;
  curtainMountingType?: CurtainMountingType;
  curtainFabricCode?: string;
  curtainPriceOverridePerMeter?: number;
  curtainVitraseWidthOption?: CurtainFabricWidthOption;
  curtainVitraseCustomWidthCm?: number;
  curtainVitraseFullness?: number;
  curtainVitraseCode?: string;
  curtainVitrasePriceOverridePerMeter?: number;
  curtainRailName?: string;
  curtainRailPriceOverridePerMeter?: number;
  curtainIncludeTassel?: boolean;
  curtainTasselPricePerPasang?: number;
  curtainIncludeSewingFee?: boolean;
  curtainInstallFeeOverridePerUnit?: number;
  notes: string;
  calc: CalculationResult;
}

export interface ProjectOrder {
  id: string;
  code: string;
  clientName: string;
  clientPhone: string;
  address: string;
  surveyDate: string;
  installDate?: string;
  status: OrderStatus;
  windows: WindowItem[];
  discountType: 'percent' | 'nominal';
  discountValue: number;
  transportFee: number;
  includeTax: boolean;
  dpPaid: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface RailPriceSpec {
  label: string;
  costPerMeter: number;
  sellPerMeter: number;
}

export interface BusinessSettings {
  businessName: string;
  tagline: string;
  phone: string;
  address: string;
  bankInfo: string;
  quoteTerms: string;
  warrantyNote: string;
  defaultPleatRatio: number;
  minBlindsM2: number;
  sewingSellPerMeter: number;
  sewingCostPerMeter: number;
  installFeePerUnit: number;
  installCostPerUnit: number;
  boxCoverPricePerMeter: number;
  boxCoverCostPerMeter: number;
  taxPercent: number;
  railPrices: Record<RailType, RailPriceSpec>;
  rollerDealerDiscountPct: number;
  rollerClientDiscountPct: number;
  rollerMotorizedClientDiscountPct: number;
  rollerInstallRatePerM2: number;
  rollerInstallMinM2: number;
}

export interface AppDataState {
  version: number;
  catalog: CatalogItem[];
  projects: ProjectOrder[];
  settings: BusinessSettings;
}

export const WALL_PRESETS: { id: string; name: string; hex: string }[] = [
  { id: 'putih-hangat', name: 'Putih Hangat', hex: '#F4F1EC' },
  { id: 'abu-terang', name: 'Abu Muda', hex: '#E6E8EC' },
  { id: 'greige', name: 'Greige', hex: '#DCD5CA' },
  { id: 'sage', name: 'Sage Lembut', hex: '#D8E0D7' },
  { id: 'biru-abu', name: 'Biru Abu', hex: '#D6DEE5' },
  { id: 'gelap', name: 'Aksen Gelap', hex: '#434A54' },
];

export const FABRIC_PRESETS: { id: string; name: string; hex: string }[] = [
  { id: 'charcoal', name: 'Charcoal', hex: '#4B5056' },
  { id: 'sand', name: 'Sand Beige', hex: '#B8A995' },
  { id: 'ivory', name: 'Ivory Cream', hex: '#EFEAE0' },
  { id: 'silver', name: 'Silver Grey', hex: '#9BA2AB' },
  { id: 'sage-leaf', name: 'Sage Green', hex: '#7A8C7D' },
  { id: 'navy', name: 'Slate Navy', hex: '#2F4450' },
  { id: 'walnut', name: 'Walnut', hex: '#6F4E37' },
  { id: 'terracotta', name: 'Terracotta', hex: '#9A6351' },
  { id: 'taupe', name: 'Taupe', hex: '#8F8478' },
  { id: 'black', name: 'Matte Black', hex: '#282C32' },
];
