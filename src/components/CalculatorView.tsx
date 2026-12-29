import { useCallback, useMemo, useState } from 'react';
import { NumberInput } from './NumberInput';
import {
  AlertTriangle,
  Check,
  Copy,
  Eye,
  EyeOff,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
} from 'lucide-react';
import {
  BusinessSettings,
  CatalogItem,
  CATEGORY_LABELS,
  CurtainFabricWidthOption,
  CurtainFullnessOption,
  CurtainHematAllowance,
  CurtainMountingType,
  CurtainOpeningType,
  CurtainPatternMatchType,
  CurtainPatternType,
  CurtainSewingMethod,
  CurtainStyle,
  MonsoonAnchorId,
  MonsoonBottomGuideId,
  MonsoonHandCrankStickId,
  MonsoonJointId,
  MonsoonMode,
  MonsoonTubeId,
  MonsoonWireId,
  MountType,
  ProjectOrder,
  PvcStripModel,
  PvcStripOverlapId,
  RailType,
  RollerOutdoorMotorOption,
  RollerOutdoorOperation,
  RollerSystemId,
  SkylightBottomRailId,
  SkylightInstallArea,
  SkylightModel,
  SkylightRomanOperation,
  SkylightTubeId,
  SkylightWireId,
  JipprollModel,
  JipprollOperation,
  JipprollStickId,
  HnhCurvedRailId,
  HnhFabricMode,
  HnhPipeId,
  HnhProfileId,
  HnhTrackShape,
  AwningArmId,
  AwningBracketCeilingId,
  AwningOperation,
  AwningValanceStyle,
  KanopiFrameMaterial,
  KanopiKind,
  KanopiLipatModel,
  KanopiPermanenModel,
  RomanBackingBarType,
  RomanMotorOption,
  RomanProductMode,
  RomanShadeSystemId,
  RomanTrackPurchaseMode,
  RomanValanceStyle,
  RailBendingToolId,
  RailCatalogMode,
  RailDecorativeBrand,
  RailDecorativeFinish,
  RailDecorativeStyle,
  RailMotorBrand,
  RailPurchaseUnit,
  VenetianColorCombo,
  VenetianMotorOption,
  VerticalMotorOption,
  VerticalSlatSize,
  VerticalSystemId,
  WindowItem,
  WoodenMotorOption,
  ZebraFamilyId,
  ZebraSystemId,
} from '../types/gorden';
import {
  calculateSharpPointAwning,
  calculateSharpPointHnh,
  calculateSharpPointKanopi,
  calculateSharpPointJipproll,
  calculateSharpPointMonsoon,
  calculateSharpPointPvcStrip,
  calculateSharpPointRail,
  calculateSharpPointRoller,
  calculateSharpPointRollerOutdoor,
  calculateSharpPointRoman,
  calculateSharpPointSkylight,
  calculateSharpPointVenetian,
  calculateSharpPointVertical,
  calculateSharpPointWooden,
  calculateSharpPointZebra,
  calculateWindowItem,
  formatNumber,
  formatRupiah,
  isSharpPointItem,
} from '../utils/calculator';
import {
  OUTDOOR_ROLLER_SYSTEM_IDS,
  ROLLER_OUTDOOR_MOTOR_INSTALL_NETTO,
  ROLLER_OUTDOOR_MOTOR_OPTIONS,
  SHARPPOINT_ROLLER_MATRIX,
  SHARPPOINT_SYSTEMS,
  applyDiscount,
  getOutdoorRollerRows,
  getRollerMatrixRow,
  getRollerSystem,
  isSergeFerrariRow,
} from '../data/rollerMatrix';
import {
  SHARPPOINT_VERTICAL_MATRIX,
  VERTICAL_ADDONS,
  VERTICAL_SYSTEMS,
  getVerticalMatrixRow,
  getVerticalSystem,
} from '../data/verticalMatrix';
import {
  SHARPPOINT_VENETIAN_VARIANTS,
  VENETIAN_ADDONS,
  VENETIAN_GROUPS,
  getVenetianGroup,
  getVenetianVariant,
} from '../data/venetianMatrix';
import {
  SHARPPOINT_WOODEN_VARIANTS,
  WOODEN_ADDONS,
  getWoodenVariant,
} from '../data/woodenMatrix';
import {
  ZEBRA_FAMILIES,
  getZebraFamily,
  getZebraMatrixRow,
  getZebraRowsByFamily,
  getZebraSystem,
} from '../data/zebraMatrix';
import {
  MONSOON_ADDONS,
  MONSOON_ANCHORS,
  MONSOON_BOTTOM_GUIDES,
  MONSOON_HAND_CRANK_STICKS,
  MONSOON_JOINTS,
  MONSOON_TUBES,
  MONSOON_WIRES,
  getMonsoonBackingCount,
  getMonsoonWireLineCount,
  matchMonsoonGridCell,
} from '../data/monsoonMatrix';
import {
  PVC_STRIP_OVERLAP_OPTIONS,
  PVC_STRIP_PRICES,
  computePvcStripCount,
} from '../data/pvcStripMatrix';
import {
  SKYLIGHT_BOTTOM_RAILS,
  SKYLIGHT_COMPONENTS,
  SKYLIGHT_CONTROLLERS,
  SKYLIGHT_FABRICS,
  SKYLIGHT_MOTORS,
  SKYLIGHT_TUBES,
  SKYLIGHT_WIRES,
  getSkylightRomanBackingCount,
  matchSkylightGridCell,
} from '../data/skylightMatrix';
import {
  JIPPROLL_CONTROLLERS,
  JIPPROLL_INSTALL_RATE_PER_M2_NETTO,
  JIPPROLL_MODELS,
  JIPPROLL_MOTORS,
  JIPPROLL_STICKS,
  JIPPROLL_TUBE_78_PER_METER,
  getJipprollFabricOptions,
} from '../data/jipprollMatrix';
import {
  HNH_COMMON_COMPONENTS,
  HNH_PROFILES,
  HNH_PROFILE_LIST,
  HNH_SHAPES,
  getHnhCurvedRailOptions,
  getHnhPipeOptions,
  getRecommendedHnhPipeCount,
} from '../data/hnhMatrix';
import {
  AWNING_ARMS,
  AWNING_CEILING_BRACKETS,
  AWNING_COMPONENTS,
  AWNING_MOTOR_PACKAGES,
  matchAwningGridCell,
} from '../data/awningMatrix';
import {
  KANOPI_COMMON,
  KANOPI_FRAME_MATERIALS,
  KANOPI_LIPAT_MODELS,
  KANOPI_PERMANEN_MODELS,
  computeKanopiPermanenVolumeM2,
  getKanopiPermanenModel,
  matchKanopiLipatCell,
} from '../data/kanopiMatrix';
import { WindowVisualizer } from './WindowVisualizer';
import { CatalogSwatch } from './CatalogSwatch';
import { UmumGordenPanel } from './UmumGordenPanel';
import { RomanCalculatorPanel } from './RomanCalculatorPanel';
import {
  ROMAN_ADDONS,
  getRomanBarsRow,
  getRomanShadeRow,
  getRomanShadeSystem,
  getRomanTrackSpec,
} from '../data/romanMatrix';
import { RailCalculatorPanel } from './RailCalculatorPanel';
import {
  DECORATIVE_RAILS,
  MOTORIZED_BRAND_LABELS,
  RAIL_COMMON,
  getManualRail,
  getManualRailVariant,
  getMotorTrack,
} from '../data/railMatrix';
import {
  CURTAIN_FULLNESS_STANDARD,
  CURTAIN_VITRASE_WIDTH_DEFAULT,
  resolveCurtainAllowance,
  resolveCurtainFabricWidth,
  resolveCurtainFullness,
} from '../utils/curtainMeasure';

export interface CalculatorDraft {
  editingWindowId: string | null;
  roomName: string;
  unitLabel: string;
  widthCm: number;
  heightCm: number;
  qty: number;
  mountType: MountType;
  productId: string;
  pleatRatio: number;
  curtainStyle: CurtainStyle;
  railType: RailType;
  includeRail: boolean;
  includeSheer: boolean;
  sheerProductId: string;
  includeBoxCover: boolean;
  includeInstall: boolean;
  // SharpPoint Roller Matrix fields
  useRollerMatrix: boolean;
  isRollerOutdoor: boolean;
  rollerOutdoorOperation: RollerOutdoorOperation;
  rollerOutdoorMotorOption: RollerOutdoorMotorOption;
  rollerOutdoorIncludeMotorInstall: boolean;
  rollerRowId: string;
  rollerSystemId: RollerSystemId;
  rollerFabricCode: string;
  rollerInstallMode: 'per_m2' | 'per_unit';
  // SharpPoint Vertical Matrix fields
  useVerticalMatrix: boolean;
  verticalRowId: string;
  verticalSystemId: VerticalSystemId;
  verticalFabricCode: string;
  verticalSlatSize: VerticalSlatSize;
  verticalWandControl: boolean;
  verticalSloped: boolean;
  verticalCurved: boolean;
  verticalMotorOption: VerticalMotorOption;
  verticalAddRemote: boolean;
  // SharpPoint Venetian Blinds fields
  useVenetianMatrix: boolean;
  venetianVariantId: string;
  venetianColorCombo: VenetianColorCombo;
  venetianHoldDownQty: number;
  venetianSloped: boolean;
  venetianMotorOption: VenetianMotorOption;
  venetianIncludeMotorInstall: boolean;
  // SharpPoint Wooden PVC Slat (WPS) Blinds fields
  useWoodenMatrix: boolean;
  woodenVariantId: string;
  woodenUpgradeBox35: boolean;
  woodenMotorOption: WoodenMotorOption;
  woodenIncludeMotorInstall: boolean;
  // SharpPoint Zebra, Venus & Ares Blinds fields
  useZebraMatrix: boolean;
  zebraFamily: ZebraFamilyId;
  zebraRowId: string;
  zebraSystemId: ZebraSystemId;
  // SharpPoint Monsoon Blinds fields
  useMonsoonMatrix: boolean;
  monsoonMode: MonsoonMode;
  monsoonTubeId: MonsoonTubeId;
  monsoonJointId: MonsoonJointId;
  monsoonJointQty: number;
  monsoonIncludeHandCrankUnit: boolean;
  monsoonHandCrankStick: MonsoonHandCrankStickId;
  monsoonIncludeDicksonTrim: boolean;
  monsoonWireId: MonsoonWireId;
  monsoonAnchorId: MonsoonAnchorId;
  monsoonIncludeSikuL: boolean;
  monsoonIncludeBracketIdler: boolean;
  monsoonIncludeCarabiner: boolean;
  monsoonBottomGuideId: MonsoonBottomGuideId;
  // SharpPoint PVC Strip Curtain fields
  usePvcStripMatrix: boolean;
  pvcStripModel: PvcStripModel;
  pvcStripOverlap: PvcStripOverlapId;
  pvcStripIncludeCoverPlate: boolean;
  pvcStripIncludeBottomCover: boolean;
  pvcStripIncludeAssembly: boolean;
  // SharpPoint Skylight Flat & Roman fields
  useSkylightMatrix: boolean;
  skylightModel: SkylightModel;
  skylightFabricId: string;
  skylightMotorId: string;
  skylightControllerId: string;
  skylightWireId: SkylightWireId;
  skylightTubeId: SkylightTubeId;
  skylightBottomRailId: SkylightBottomRailId;
  skylightIncludePulley: boolean;
  skylightIncludeSideBracket: boolean;
  skylightIncludeSquareAxle: boolean;
  skylightIncludeBracketLengthen: boolean;
  skylightIncludeSquareAxleLengthen: boolean;
  skylightIncludeBracketTube120: boolean;
  skylightRomanOperation: SkylightRomanOperation;
  skylightRomanBackingSpacingCm: number;
  skylightRomanIncludeHangers: boolean;
  skylightInstallArea: SkylightInstallArea;
  // SharpPoint Jipproll 110 & 120 fields
  useJipprollMatrix: boolean;
  jipprollModel: JipprollModel;
  jipprollOperation: JipprollOperation;
  jipprollStickId: JipprollStickId;
  jipprollFabricRowId: string;
  jipprollMotorId: string;
  jipprollControllerId: string;
  jipprollIncludeTube78: boolean;
  // SharpPoint Hospital & Hotel Track (H&H) fields
  useHnhMatrix: boolean;
  hnhProfileId: HnhProfileId;
  hnhShape: HnhTrackShape;
  hnhSideDepthCm: number;
  hnhCurvedRailId: HnhCurvedRailId;
  hnhCurvedQty: number;
  hnhPipeId: HnhPipeId;
  hnhPipeQty: number;
  hnhSeamlessBendQty: number;
  hnhIncludeMasterCarrier: boolean;
  hnhIncludeGCarrier: boolean;
  hnhIncludeWallU: boolean;
  hnhIncludeJointInside: boolean;
  hnhIncludeCurvedConnector: boolean;
  hnhFabricMode: HnhFabricMode;
  hnhHomeCatalogId: string;
  hnhCustomFabricPricePerM: number;
  hnhPleatRatio: number;
  hnhIncludeSewing: boolean;
  // SharpPoint Awnings (Hal. 38) fields
  useAwningMatrix: boolean;
  awningOperation: AwningOperation;
  awningMotorId: string;
  awningIncludeBoxCover: boolean;
  awningBracketBoxQty: number;
  awningIncludeEndCap: boolean;
  awningBracketCeilingId: AwningBracketCeilingId;
  awningBracketCeilingQty: number;
  awningCentralWheelQty: number;
  awningExtraArmId: AwningArmId;
  awningExtraArmQty: number;
  awningValanceStyle: AwningValanceStyle;
  awningStripedPattern: boolean;
  // SharpPoint Kanopi Lipat & Permanen (Hal. 36 & 37) fields
  useKanopiMatrix: boolean;
  kanopiKind: KanopiKind;
  kanopiLipatModel: KanopiLipatModel;
  kanopiPermanenModel: KanopiPermanenModel;
  kanopiFrameMaterial: KanopiFrameMaterial;
  kanopiSideHeightCm: number;
  kanopiSlopeDepthCm: number;
  kanopiPipingWhite: boolean;
  // SharpPoint Roman Bars, Roman Shade & Tracks (Hal. 17–19) fields
  useRomanMatrix: boolean;
  romanMode: RomanProductMode;
  romanBarsRowId: string;
  romanBarsChainHD: boolean;
  romanShadeRowId: string;
  romanShadeSystemId: RomanShadeSystemId;
  romanShadeDouble: boolean;
  romanShadeIncludeFuring: boolean;
  romanValanceStyle: RomanValanceStyle;
  romanBackingBarType: RomanBackingBarType;
  romanBackingBarMeters: number;
  romanEndCupQty: number;
  romanRingBarQty: number;
  romanMetalConnectorQty: number;
  romanIncludeBox50Motorized: boolean;
  romanMotorOption: RomanMotorOption;
  romanTrackId: string;
  romanTrackPurchaseMode: RomanTrackPurchaseMode;
  romanTrackPaketQty: number;
  // SharpPoint Curtain Tracks / Rail (Hal. 24–33) fields
  useRailMatrix: boolean;
  railMode: RailCatalogMode;
  railManualId: string;
  railManualVariantId: string;
  railPurchaseUnit: RailPurchaseUnit;
  railManualUnitQty: number;
  railCurved: boolean;
  railBendingToolId: RailBendingToolId;
  railMotorBrand: RailMotorBrand;
  railMotorTrackId: string;
  railMotorId: string;
  railControllerId: string;
  railSnakeFold: boolean;
  railMotorInstallArea: 'surabaya' | 'bodetabek' | 'none';
  railDecoBrand: RailDecorativeBrand;
  railDecoFinish: RailDecorativeFinish;
  railDecoStyle: RailDecorativeStyle;
  railDecoRodQty: number;
  railDecoEndCapType: 'polos' | 'aster';
  railDecoEndCapQty: number;
  railDecoBracketQty: number;
  railDecoRingQty: number;
  // Harmony Curtain Measure (Umum — Gorden Kain) fields
  curtainFabricWidthOption: CurtainFabricWidthOption;
  curtainCustomFabricWidthCm?: number;
  curtainFullnessOption: CurtainFullnessOption;
  curtainCustomFullness?: number;
  curtainPatternType: CurtainPatternType;
  curtainPatternMatch: CurtainPatternMatchType;
  curtainPatternRepeatCm?: number;
  curtainSewingMethod: CurtainSewingMethod;
  curtainHematAllowance: CurtainHematAllowance;
  curtainOpeningType: CurtainOpeningType;
  curtainMountingType: CurtainMountingType;
  curtainFabricCode: string;
  curtainPriceOverridePerMeter?: number;
  curtainVitraseWidthOption: CurtainFabricWidthOption;
  curtainVitraseCustomWidthCm?: number;
  curtainVitraseFullness?: number;
  curtainVitraseCode: string;
  curtainVitrasePriceOverridePerMeter?: number;
  curtainRailName: string;
  curtainRailPriceOverridePerMeter?: number;
  curtainIncludeTassel: boolean;
  curtainTasselPricePerPasang?: number;
  curtainIncludeSewingFee: boolean;
  curtainInstallFeeOverridePerUnit?: number;
  customFabricColor?: string | null;
  notes: string;
}

export interface RoomQueueEntry {
  id: string;
  draft: CalculatorDraft;
  item: WindowItem;
}

interface CalculatorViewProps {
  catalog: CatalogItem[];
  projects: ProjectOrder[];
  activeProjectId: string;
  onSelectActiveProject: (id: string) => void;
  onCreateQuickProject: (clientName: string, phone: string, address: string) => string;
  settings: BusinessSettings;
  draft: CalculatorDraft;
  onChangeDraft: (patch: Partial<CalculatorDraft>) => void;
  onResetDraft: () => void;
  roomQueue: RoomQueueEntry[];
  activeUnitId: string | null;
  onAddRoomUnit: (currentItem: WindowItem) => void;
  onSwitchRoomUnit: (targetId: string, currentItem: WindowItem) => void;
  onDuplicateRoomUnit: (targetId: string, currentItem: WindowItem) => void;
  onRemoveRoomUnit: (targetId: string, currentItem: WindowItem) => void;
  onSaveWindow: (projectId: string, items: WindowItem[], isEdit: boolean) => void;
  onOpenProject: (projectId: string) => void;
}

export function CalculatorView({
  catalog,
  projects,
  activeProjectId,
  onSelectActiveProject,
  onCreateQuickProject,
  settings,
  draft,
  onChangeDraft,
  onResetDraft,
  roomQueue,
  activeUnitId,
  onAddRoomUnit,
  onSwitchRoomUnit,
  onDuplicateRoomUnit,
  onRemoveRoomUnit,
  onSaveWindow,
  onOpenProject,
}: CalculatorViewProps) {
  const [showCostMargin, setShowCostMargin] = useState(false);
  const [showQuickCreate, setShowQuickCreate] = useState(false);
  const [matrixSearch, setMatrixSearch] = useState('');
  const [verticalSearch, setVerticalSearch] = useState('');
  const [showSemiOutdoor, setShowSemiOutdoor] = useState(false);
  const [newClientName, setNewClientName] = useState('');
  const [newClientPhone, setNewClientPhone] = useState('');
  const [newClientAddress, setNewClientAddress] = useState('');

  const gordenCatalog = useMemo(
    () => catalog.filter((c) => c.category === 'gorden' || c.category === 'vitrase'),
    [catalog]
  );

  const selectedProduct = useMemo(() => {
    const exact = catalog.find((c) => c.id === draft.productId);
    if (exact && (exact.category === 'gorden' || exact.category === 'vitrase')) {
      return exact;
    }
    return gordenCatalog[0] || exact || catalog[0];
  }, [catalog, gordenCatalog, draft.productId]);

  const selectedRollerRow = useMemo(
    () => getRollerMatrixRow(draft.rollerRowId),
    [draft.rollerRowId]
  );

  const selectedRollerSystem = useMemo(
    () => getRollerSystem(draft.rollerSystemId),
    [draft.rollerSystemId]
  );

  const filteredRollerRows = useMemo(() => {
    const q = matrixSearch.trim().toLowerCase();
    if (!q) return SHARPPOINT_ROLLER_MATRIX;
    return SHARPPOINT_ROLLER_MATRIX.filter(
      (r) =>
        r.label.toLowerCase().includes(q) ||
        r.series.toLowerCase().includes(q) ||
        r.codes.some((c) => c.toLowerCase().includes(q))
    );
  }, [matrixSearch]);

  const selectedVerticalRow = useMemo(
    () => getVerticalMatrixRow(draft.verticalRowId),
    [draft.verticalRowId]
  );

  const selectedVerticalSystem = useMemo(
    () => getVerticalSystem(draft.verticalSystemId),
    [draft.verticalSystemId]
  );

  const filteredVerticalRows = useMemo(() => {
    const q = verticalSearch.trim().toLowerCase();
    if (!q) return SHARPPOINT_VERTICAL_MATRIX;
    return SHARPPOINT_VERTICAL_MATRIX.filter(
      (r) =>
        r.label.toLowerCase().includes(q) ||
        r.series.toLowerCase().includes(q) ||
        r.codes.some((c) => c.toLowerCase().includes(q))
    );
  }, [verticalSearch]);

  const sheerProducts = useMemo(
    () => catalog.filter((c) => c.category === 'vitrase'),
    [catalog]
  );

  const selectedSheer = useMemo(
    () => sheerProducts.find((c) => c.id === draft.sheerProductId) || sheerProducts[0],
    [sheerProducts, draft.sheerProductId]
  );

  const selectedVenetianVariant = useMemo(
    () => getVenetianVariant(draft.venetianVariantId),
    [draft.venetianVariantId]
  );

  const selectedVenetianGroup = useMemo(
    () => getVenetianGroup(selectedVenetianVariant.groupId),
    [selectedVenetianVariant.groupId]
  );

  const venetianVariantsInGroup = useMemo(
    () =>
      SHARPPOINT_VENETIAN_VARIANTS.filter(
        (v) => v.groupId === selectedVenetianVariant.groupId
      ),
    [selectedVenetianVariant.groupId]
  );

  const selectedWoodenVariant = useMemo(
    () => getWoodenVariant(draft.woodenVariantId),
    [draft.woodenVariantId]
  );

  const selectedZebraFamily = useMemo(
    () => getZebraFamily(draft.zebraFamily),
    [draft.zebraFamily]
  );

  const zebraRowsInFamily = useMemo(
    () => getZebraRowsByFamily(draft.zebraFamily),
    [draft.zebraFamily]
  );

  const selectedZebraRow = useMemo(() => {
    const r = getZebraMatrixRow(draft.zebraRowId);
    return r.family === draft.zebraFamily
      ? r
      : getZebraMatrixRow(selectedZebraFamily.defaultRowId);
  }, [draft.zebraRowId, draft.zebraFamily, selectedZebraFamily.defaultRowId]);

  const effectiveZebraSystemId: ZebraSystemId =
    selectedZebraRow.prices[draft.zebraSystemId] !== undefined
      ? draft.zebraSystemId
      : selectedZebraFamily.defaultSystemId;

  const selectedZebraSystem = useMemo(
    () => getZebraSystem(draft.zebraFamily, effectiveZebraSystemId),
    [draft.zebraFamily, effectiveZebraSystemId]
  );

  const monsoonMatch = useMemo(
    () => matchMonsoonGridCell(draft.widthCm, draft.heightCm),
    [draft.widthCm, draft.heightCm]
  );

  const isRollerMode = draft.useRollerMatrix && !draft.isRollerOutdoor;
  const isRollerOutdoorMode = draft.useRollerMatrix && draft.isRollerOutdoor;
  const isVerticalMode = !draft.useRollerMatrix && draft.useVerticalMatrix;
  const isVenetianMode =
    !draft.useRollerMatrix && !draft.useVerticalMatrix && draft.useVenetianMatrix;
  const isWoodenMode =
    !draft.useRollerMatrix &&
    !draft.useVerticalMatrix &&
    !draft.useVenetianMatrix &&
    draft.useWoodenMatrix;
  const isZebraMode =
    !draft.useRollerMatrix &&
    !draft.useVerticalMatrix &&
    !draft.useVenetianMatrix &&
    !draft.useWoodenMatrix &&
    draft.useZebraMatrix;
  const isMonsoonMode =
    !draft.useRollerMatrix &&
    !draft.useVerticalMatrix &&
    !draft.useVenetianMatrix &&
    !draft.useWoodenMatrix &&
    !draft.useZebraMatrix &&
    draft.useMonsoonMatrix;
  const isPvcStripMode =
    !draft.useRollerMatrix &&
    !draft.useVerticalMatrix &&
    !draft.useVenetianMatrix &&
    !draft.useWoodenMatrix &&
    !draft.useZebraMatrix &&
    !draft.useMonsoonMatrix &&
    !draft.useSkylightMatrix &&
    draft.usePvcStripMatrix;
  const isSkylightMode =
    !draft.useRollerMatrix &&
    !draft.useVerticalMatrix &&
    !draft.useVenetianMatrix &&
    !draft.useWoodenMatrix &&
    !draft.useZebraMatrix &&
    !draft.useMonsoonMatrix &&
    !draft.usePvcStripMatrix &&
    !draft.useJipprollMatrix &&
    draft.useSkylightMatrix;
  const isJipprollMode =
    !draft.useRollerMatrix &&
    !draft.useVerticalMatrix &&
    !draft.useVenetianMatrix &&
    !draft.useWoodenMatrix &&
    !draft.useZebraMatrix &&
    !draft.useMonsoonMatrix &&
    !draft.usePvcStripMatrix &&
    !draft.useSkylightMatrix &&
    !draft.useHnhMatrix &&
    draft.useJipprollMatrix;
  const isHnhMode =
    !draft.useRollerMatrix &&
    !draft.useVerticalMatrix &&
    !draft.useVenetianMatrix &&
    !draft.useWoodenMatrix &&
    !draft.useZebraMatrix &&
    !draft.useMonsoonMatrix &&
    !draft.usePvcStripMatrix &&
    !draft.useSkylightMatrix &&
    !draft.useJipprollMatrix &&
    !draft.useAwningMatrix &&
    draft.useHnhMatrix;
  const isAwningMode =
    !draft.useRollerMatrix &&
    !draft.useVerticalMatrix &&
    !draft.useVenetianMatrix &&
    !draft.useWoodenMatrix &&
    !draft.useZebraMatrix &&
    !draft.useMonsoonMatrix &&
    !draft.usePvcStripMatrix &&
    !draft.useSkylightMatrix &&
    !draft.useJipprollMatrix &&
    !draft.useHnhMatrix &&
    !draft.useKanopiMatrix &&
    draft.useAwningMatrix;
  const isKanopiMode =
    !draft.useRollerMatrix &&
    !draft.useVerticalMatrix &&
    !draft.useVenetianMatrix &&
    !draft.useWoodenMatrix &&
    !draft.useZebraMatrix &&
    !draft.useMonsoonMatrix &&
    !draft.usePvcStripMatrix &&
    !draft.useSkylightMatrix &&
    !draft.useJipprollMatrix &&
    !draft.useHnhMatrix &&
    !draft.useAwningMatrix &&
    !draft.useRomanMatrix &&
    draft.useKanopiMatrix;
  const isRomanMode =
    !draft.useRollerMatrix &&
    !draft.useVerticalMatrix &&
    !draft.useVenetianMatrix &&
    !draft.useWoodenMatrix &&
    !draft.useZebraMatrix &&
    !draft.useMonsoonMatrix &&
    !draft.usePvcStripMatrix &&
    !draft.useSkylightMatrix &&
    !draft.useJipprollMatrix &&
    !draft.useHnhMatrix &&
    !draft.useAwningMatrix &&
    !draft.useKanopiMatrix &&
    !draft.useRailMatrix &&
    draft.useRomanMatrix;
  const isRailMode =
    !draft.useRollerMatrix &&
    !draft.useVerticalMatrix &&
    !draft.useVenetianMatrix &&
    !draft.useWoodenMatrix &&
    !draft.useZebraMatrix &&
    !draft.useMonsoonMatrix &&
    !draft.usePvcStripMatrix &&
    !draft.useSkylightMatrix &&
    !draft.useJipprollMatrix &&
    !draft.useHnhMatrix &&
    !draft.useAwningMatrix &&
    !draft.useKanopiMatrix &&
    !draft.useRomanMatrix &&
    draft.useRailMatrix;
  const railManualSpec = getManualRail(draft.railManualId);
  const railManualVariant = getManualRailVariant(railManualSpec, draft.railManualVariantId);
  const railMotorTrackSpec = getMotorTrack(draft.railMotorTrackId);
  const railDecoSpec = DECORATIVE_RAILS[draft.railDecoBrand];
  const romanBarsRow = getRomanBarsRow(draft.romanBarsRowId);
  const romanShadeRow = getRomanShadeRow(draft.romanShadeRowId);
  const romanShadeSys = getRomanShadeSystem(draft.romanShadeSystemId);
  const romanTrackSpec = getRomanTrackSpec(draft.romanTrackId);
  const kanopiLipatMatch = useMemo(
    () => matchKanopiLipatCell(draft.widthCm, draft.heightCm),
    [draft.widthCm, draft.heightCm]
  );
  const kanopiPermanenModel = getKanopiPermanenModel(draft.kanopiPermanenModel);
  const kanopiPermanenVol = useMemo(
    () =>
      computeKanopiPermanenVolumeM2(
        draft.kanopiPermanenModel,
        draft.widthCm,
        draft.kanopiSideHeightCm,
        draft.kanopiSlopeDepthCm
      ),
    [draft.kanopiPermanenModel, draft.widthCm, draft.kanopiSideHeightCm, draft.kanopiSlopeDepthCm]
  );
  const kanopiFrameSpec =
    KANOPI_FRAME_MATERIALS.find((f) => f.id === draft.kanopiFrameMaterial) ||
    KANOPI_FRAME_MATERIALS[0];
  const awningMatch = useMemo(
    () => matchAwningGridCell(draft.widthCm, draft.heightCm),
    [draft.widthCm, draft.heightCm]
  );
  const hnhProfile = HNH_PROFILES[draft.hnhProfileId];
  const hnhHomeCatalogList = useMemo(
    () => catalog.filter((c) => c.category === 'gorden' || c.category === 'vitrase'),
    [catalog]
  );
  const hnhHomeProduct = useMemo(
    () =>
      hnhHomeCatalogList.find((c) => c.id === draft.hnhHomeCatalogId) ||
      hnhHomeCatalogList[0] ||
      selectedProduct,
    [hnhHomeCatalogList, draft.hnhHomeCatalogId, selectedProduct]
  );
  const hnhSideCount = draft.hnhShape === 'u_type' ? 2 : draft.hnhShape === 'l_type' ? 1 : 0;
  const hnhTotalTrackM =
    Math.max(HNH_COMMON_COMPONENTS.minChargeWidthCm, draft.widthCm + draft.hnhSideDepthCm * hnhSideCount) /
    100;
  const jipprollSpec = JIPPROLL_MODELS[draft.jipprollModel];
  const jipprollFabricOptions = useMemo(() => getJipprollFabricOptions(), []);
  const jipprollFabric =
    jipprollFabricOptions.find((f) => f.id === draft.jipprollFabricRowId) ||
    jipprollFabricOptions[0];
  const jipprollTube78Forced = Boolean(
    jipprollSpec.tube78RequiredAboveWidthCm &&
      draft.widthCm > jipprollSpec.tube78RequiredAboveWidthCm
  );
  const skylightMatch = useMemo(
    () => matchSkylightGridCell(draft.skylightModel, draft.widthCm, draft.heightCm),
    [draft.skylightModel, draft.widthCm, draft.heightCm]
  );
  const skylightBackingCount =
    draft.skylightModel === 'roman'
      ? getSkylightRomanBackingCount(draft.heightCm, draft.skylightRomanBackingSpacingCm)
      : 0;
  const skylightFabric =
    SKYLIGHT_FABRICS.find((f) => f.id === draft.skylightFabricId) || SKYLIGHT_FABRICS[0];
  const pvcStripCount = computePvcStripCount(
    draft.widthCm,
    draft.pvcStripModel,
    draft.pvcStripOverlap
  );
  const isAnyMatrixMode =
    isRollerMode ||
    isRollerOutdoorMode ||
    isVerticalMode ||
    isVenetianMode ||
    isWoodenMode ||
    isZebraMode ||
    isMonsoonMode ||
    isPvcStripMode ||
    isSkylightMode ||
    isJipprollMode ||
    isHnhMode ||
    isAwningMode ||
    isKanopiMode ||
    isRomanMode ||
    isRailMode;
  const isCurtain =
    !isAnyMatrixMode &&
    (selectedProduct.category === 'gorden' || selectedProduct.category === 'vitrase');
  const isBoxAllowed =
    !isAnyMatrixMode &&
    (selectedProduct.category === 'roller' || selectedProduct.category === 'zebra');

  const visualizerProduct: CatalogItem = useMemo(() => {
    if (isRollerMode) {
      return {
        id: selectedRollerRow.id,
        code: draft.rollerFabricCode || selectedRollerRow.codes[0] || 'SP',
        name: `SharpPoint ${selectedRollerRow.series} (${draft.rollerFabricCode || selectedRollerRow.codes[0]})`,
        category: 'roller',
        unit: 'm2',
        costPrice: applyDiscount(
          selectedRollerRow.prices[draft.rollerSystemId],
          settings.rollerDealerDiscountPct
        ),
        sellPrice: applyDiscount(
          selectedRollerRow.prices[draft.rollerSystemId],
          settings.rollerClientDiscountPct
        ),
        colorHex: selectedRollerRow.colorHex,
        opacityLevel: selectedRollerRow.opacityLevel,
        inStock: true,
      };
    }
    if (isVerticalMode) {
      const effectiveSys =
        selectedVerticalRow.isSystemOnly && draft.verticalSystemId === 'fabric_only'
          ? 'box_og'
          : draft.verticalSystemId;
      return {
        id: selectedVerticalRow.id,
        code: draft.verticalFabricCode || selectedVerticalRow.codes[0] || 'SV',
        name: `SharpPoint Vertical ${selectedVerticalRow.series} (${draft.verticalFabricCode || selectedVerticalRow.codes[0]})`,
        category: 'vertical',
        unit: 'm2',
        costPrice: applyDiscount(
          selectedVerticalRow.prices[effectiveSys],
          settings.rollerDealerDiscountPct
        ),
        sellPrice: applyDiscount(
          selectedVerticalRow.prices[effectiveSys],
          settings.rollerClientDiscountPct
        ),
        colorHex: selectedVerticalRow.colorHex,
        opacityLevel: selectedVerticalRow.opacityLevel,
        inStock: true,
      };
    }
    if (isVenetianMode) {
      return {
        id: selectedVenetianVariant.id,
        code: `${selectedVenetianVariant.slatWidthMm}MM`,
        name: `SharpPoint ${selectedVenetianGroup.shortName} · ${selectedVenetianVariant.slatName}`,
        category: 'venetian',
        unit: 'm2',
        costPrice: applyDiscount(
          selectedVenetianVariant.pricelistPerM2,
          settings.rollerDealerDiscountPct
        ),
        sellPrice: applyDiscount(
          selectedVenetianVariant.pricelistPerM2,
          settings.rollerClientDiscountPct
        ),
        colorHex: selectedVenetianVariant.colorHex,
        opacityLevel: selectedVenetianVariant.opacityLevel,
        inStock: true,
      };
    }
    if (isWoodenMode) {
      return {
        id: selectedWoodenVariant.id,
        code: `${selectedWoodenVariant.slatWidthMm}MM`,
        name: `SharpPoint Wooden ${selectedWoodenVariant.slatName}`,
        category: 'wooden',
        unit: 'm2',
        costPrice: applyDiscount(
          selectedWoodenVariant.pricelistPerM2,
          settings.rollerDealerDiscountPct
        ),
        sellPrice: applyDiscount(
          selectedWoodenVariant.pricelistPerM2,
          settings.rollerClientDiscountPct
        ),
        colorHex: selectedWoodenVariant.colorHex,
        opacityLevel: selectedWoodenVariant.opacityLevel,
        inStock: true,
      };
    }
    if (isZebraMode) {
      const rawPrice = selectedZebraRow.prices[effectiveZebraSystemId] || 0;
      return {
        id: selectedZebraRow.id,
        code: selectedZebraRow.codes[0] || selectedZebraFamily.shortName.toUpperCase(),
        name: `SharpPoint ${selectedZebraFamily.name} ${selectedZebraRow.series}`,
        category: 'zebra',
        unit: 'm2',
        costPrice: applyDiscount(rawPrice, settings.rollerDealerDiscountPct),
        sellPrice: applyDiscount(rawPrice, settings.rollerClientDiscountPct),
        colorHex: selectedZebraRow.colorHex,
        opacityLevel: selectedZebraRow.opacityLevel,
        inStock: true,
      };
    }
    if (isMonsoonMode) {
      const rawPrice =
        draft.monsoonMode === 'grid'
          ? monsoonMatch.row.prices[monsoonMatch.col.id]
          : draft.monsoonMode === 'roller_xl'
          ? MONSOON_ADDONS.rollerXlPerM2
          : MONSOON_ADDONS.rollerOversizePerM2;
      return {
        id: `monsoon-${draft.monsoonMode}`,
        code: draft.monsoonMode === 'grid' ? monsoonMatch.col.label.replace(' ', '') : 'PVC',
        name:
          draft.monsoonMode === 'grid'
            ? `SharpPoint Monsoon ${monsoonMatch.row.widthLabel} × ${monsoonMatch.col.label}`
            : draft.monsoonMode === 'roller_xl'
            ? 'SharpPoint Monsoon Roller XL'
            : 'SharpPoint Monsoon Roller Oversize',
        category: 'roller',
        unit: 'm2',
        costPrice: applyDiscount(rawPrice, settings.rollerDealerDiscountPct),
        sellPrice: applyDiscount(rawPrice, settings.rollerClientDiscountPct),
        colorHex: '#4B5056',
        opacityLevel: 'Sunscreen',
        inStock: true,
      };
    }
    if (isPvcStripMode) {
      const rawPrice =
        draft.pvcStripModel === 'reguler'
          ? PVC_STRIP_PRICES.reguler.pvcClearPerMeterHeight
          : PVC_STRIP_PRICES.magnetic.pvcMagneticPerMeterHeight;
      return {
        id: `pvc-strip-${draft.pvcStripModel}`,
        code: 'PVC',
        name:
          draft.pvcStripModel === 'reguler'
            ? 'SharpPoint PVC Strip Curtain Reguler (20cm · 2,5mm)'
            : 'SharpPoint PVC Strip Curtain Magnetic (35cm)',
        category: 'roller',
        unit: 'meter',
        costPrice: applyDiscount(rawPrice, settings.rollerDealerDiscountPct),
        sellPrice: applyDiscount(rawPrice, settings.rollerClientDiscountPct),
        colorHex: '#EDF6F9',
        opacityLevel: 'Sunscreen',
        inStock: true,
      };
    }
    if (isRollerOutdoorMode) {
      const rawPrice = selectedRollerRow.prices[draft.rollerSystemId];
      return {
        id: selectedRollerRow.id,
        code: 'OUTDOOR',
        name: `SharpPoint Roller Outdoor · ${selectedRollerRow.label}`,
        category: 'roller',
        unit: 'm2',
        costPrice: applyDiscount(rawPrice, settings.rollerDealerDiscountPct),
        sellPrice: applyDiscount(rawPrice, settings.rollerClientDiscountPct),
        colorHex: selectedRollerRow.colorHex,
        opacityLevel: selectedRollerRow.opacityLevel,
        inStock: true,
      };
    }
    if (isSkylightMode) {
      const rawPrice = skylightMatch.price ?? 0;
      return {
        id: `skylight-${draft.skylightModel}`,
        code: 'SKY',
        name: `SharpPoint Skylight ${draft.skylightModel === 'roman' ? 'Roman' : 'Flat'}`,
        category: 'roller',
        unit: 'm2',
        costPrice: applyDiscount(rawPrice, settings.rollerDealerDiscountPct),
        sellPrice: applyDiscount(rawPrice, settings.rollerClientDiscountPct),
        colorHex: skylightFabric.swatchHex,
        opacityLevel: 'Sunscreen',
        inStock: true,
      };
    }
    if (isJipprollMode) {
      return {
        id: `jipproll-${draft.jipprollModel}`,
        code: `JP${draft.jipprollModel}`,
        name: jipprollSpec.name,
        category: 'roller',
        unit: 'm2',
        costPrice: applyDiscount(
          jipprollSpec.formulaWidthRate,
          settings.rollerDealerDiscountPct
        ),
        sellPrice: applyDiscount(
          jipprollSpec.formulaWidthRate,
          settings.rollerClientDiscountPct
        ),
        colorHex: jipprollFabric.colorHex,
        opacityLevel: 'Blackout',
        inStock: true,
      };
    }
    if (isHnhMode) {
      return {
        id: `hnh-${draft.hnhProfileId}`,
        code: 'HNH',
        name: hnhProfile.name,
        category: 'gorden',
        unit: 'meter',
        costPrice: applyDiscount(hnhProfile.pricePerMeter, settings.rollerDealerDiscountPct),
        sellPrice: applyDiscount(hnhProfile.pricePerMeter, settings.rollerClientDiscountPct),
        colorHex:
          draft.hnhFabricMode === 'home_curtain'
            ? hnhHomeProduct.colorHex
            : '#E9C9B3',
        opacityLevel: 'Dimout',
        inStock: true,
      };
    }
    if (isAwningMode) {
      return {
        id: 'awning-sp',
        code: 'AWN',
        name: `SharpPoint Awning (${awningMatch.row.widthLabel} × ${awningMatch.col.label})`,
        category: 'roller',
        unit: 'm2',
        costPrice: applyDiscount(awningMatch.price, settings.rollerDealerDiscountPct),
        sellPrice: applyDiscount(awningMatch.price, settings.rollerClientDiscountPct),
        colorHex: draft.customFabricColor || '#EAB308',
        opacityLevel: 'Sunscreen',
        inStock: true,
      };
    }
    if (isKanopiMode) {
      const rawRate =
        draft.kanopiKind === 'lipat'
          ? kanopiLipatMatch.price
          : kanopiPermanenModel.pricesPerM2[kanopiFrameSpec.id];
      return {
        id: `kanopi-${draft.kanopiKind}`,
        code: 'KNP',
        name:
          draft.kanopiKind === 'lipat'
            ? `Kanopi Lipat ${draft.kanopiLipatModel === 'lengkung' ? 'Lengkung' : 'Standart'}`
            : `Kanopi Permanen ${kanopiPermanenModel.shortName}`,
        category: 'roller',
        unit: 'm2',
        costPrice: applyDiscount(rawRate, settings.rollerDealerDiscountPct),
        sellPrice: applyDiscount(rawRate, settings.rollerClientDiscountPct),
        colorHex: draft.customFabricColor || '#008C6A',
        opacityLevel: 'Sunscreen',
        inStock: true,
      };
    }
    if (isRomanMode) {
      const colorHex =
        draft.customFabricColor ||
        (draft.romanMode === 'bars'
          ? romanBarsRow.colorHex
          : draft.romanMode === 'shade'
          ? romanShadeRow.colorHex
          : '#D5C7B6');
      const rawRate =
        draft.romanMode === 'bars'
          ? draft.romanValanceStyle !== 'none'
            ? romanBarsRow.priceWithPoni
            : romanBarsRow.priceNoPoni
          : draft.romanMode === 'shade'
          ? romanShadeRow.prices[romanShadeSys.id]
          : romanTrackSpec.railSetPerMeter;
      const opacityLevel =
        draft.romanMode === 'bars'
          ? romanBarsRow.opacityLevel
          : draft.romanMode === 'shade'
          ? romanShadeRow.opacityLevel
          : 'Dimout';
      return {
        id: `roman-${draft.romanMode}`,
        code: draft.romanMode === 'bars' ? 'RBR' : draft.romanMode === 'shade' ? 'RSH' : 'RTK',
        name:
          draft.romanMode === 'bars'
            ? `Roman Bars ${romanBarsRow.label}`
            : draft.romanMode === 'shade'
            ? `Roman Shade ${romanShadeRow.name}`
            : romanTrackSpec.shortName,
        category: 'roller',
        unit: 'm2',
        costPrice: applyDiscount(rawRate, settings.rollerDealerDiscountPct),
        sellPrice: applyDiscount(rawRate, settings.rollerClientDiscountPct),
        colorHex,
        opacityLevel,
        inStock: true,
      };
    }
    if (isRailMode) {
      const colorHex =
        draft.customFabricColor ||
        (draft.railMode === 'manual'
          ? railManualVariant.colorHex
          : draft.railMode === 'motorized'
          ? '#D1D5DB'
          : draft.railDecoFinish === 'metallic'
          ? '#C8A44A'
          : '#8B7355');
      const decoFinishSpec = railDecoSpec.finishes[draft.railDecoFinish];
      const rawRate =
        draft.railMode === 'manual'
          ? railManualVariant.perMeter ?? railManualVariant.perBatang ?? 0
          : draft.railMode === 'motorized'
          ? railMotorTrackSpec.pricePerMeter
          : draft.railDecoStyle === 'polos'
          ? decoFinishSpec.rodPolos
          : decoFinishSpec.rodGaris;
      const disc =
        draft.railMode === 'motorized'
          ? settings.rollerMotorizedClientDiscountPct
          : settings.rollerClientDiscountPct;
      return {
        id: `rail-${draft.railMode}`,
        code: draft.railMode === 'manual' ? 'RLM' : draft.railMode === 'motorized' ? 'RLMT' : 'RLD',
        name:
          draft.railMode === 'manual'
            ? `${railManualSpec.name} (${railManualVariant.label})`
            : draft.railMode === 'motorized'
            ? `${MOTORIZED_BRAND_LABELS[draft.railMotorBrand]} ${railMotorTrackSpec.name}`
            : `${railDecoSpec.name} (${decoFinishSpec.label})`,
        category: 'gorden',
        unit: 'meter',
        costPrice: applyDiscount(rawRate, settings.rollerDealerDiscountPct),
        sellPrice: applyDiscount(rawRate, disc),
        colorHex,
        opacityLevel: 'Blackout',
        inStock: true,
      };
    }
    return selectedProduct;
  }, [
    isRollerMode,
    isRollerOutdoorMode,
    isVerticalMode,
    isVenetianMode,
    isWoodenMode,
    isZebraMode,
    isMonsoonMode,
    isPvcStripMode,
    isSkylightMode,
    isJipprollMode,
    isHnhMode,
    isAwningMode,
    isKanopiMode,
    isRomanMode,
    isRailMode,
    draft.railMode,
    draft.railMotorBrand,
    draft.railDecoFinish,
    draft.railDecoStyle,
    railManualSpec,
    railManualVariant,
    railMotorTrackSpec,
    railDecoSpec,
    settings.rollerMotorizedClientDiscountPct,
    draft.romanMode,
    draft.romanValanceStyle,
    romanBarsRow,
    romanShadeRow,
    romanShadeSys.id,
    romanTrackSpec,
    draft.kanopiKind,
    draft.kanopiLipatModel,
    kanopiLipatMatch.price,
    kanopiPermanenModel.shortName,
    kanopiPermanenModel.pricesPerM2,
    kanopiFrameSpec.id,
    awningMatch.price,
    awningMatch.row.widthLabel,
    awningMatch.col.label,
    draft.customFabricColor,
    hnhProfile.name,
    hnhProfile.pricePerMeter,
    draft.hnhProfileId,
    draft.hnhFabricMode,
    hnhHomeProduct.colorHex,
    jipprollSpec.name,
    jipprollSpec.formulaWidthRate,
    jipprollFabric.colorHex,
    draft.jipprollModel,
    skylightMatch.price,
    skylightFabric.swatchHex,
    draft.skylightModel,
    selectedProduct,
    selectedRollerRow,
    selectedVerticalRow,
    selectedVenetianVariant,
    selectedVenetianGroup.shortName,
    selectedWoodenVariant,
    selectedZebraFamily,
    selectedZebraRow,
    effectiveZebraSystemId,
    monsoonMatch,
    draft.monsoonMode,
    draft.pvcStripModel,
    draft.rollerFabricCode,
    draft.rollerSystemId,
    draft.verticalFabricCode,
    draft.verticalSystemId,
    settings.rollerDealerDiscountPct,
    settings.rollerClientDiscountPct,
  ]);

  const computeCalcForDimensions = useCallback(
    (wCm: number, hCm: number, uQty: number) => {
      const missingDims = isRailMode ? !wCm || wCm <= 0 : !wCm || wCm <= 0 || !hCm || hCm <= 0;
      if (missingDims) {
        return {
          actualAreaM2: 0,
          billingQty: 0,
          fabricMetersMain: 0,
          fabricMetersSheer: 0,
          railMetersMain: 0,
          railMetersSheer: 0,
          ringsOrHooks: 0,
          bracketsCount: 0,
          materialSell: 0,
          materialCost: 0,
          sheerSell: 0,
          sheerCost: 0,
          railSell: 0,
          railCost: 0,
          sewingSell: 0,
          sewingCost: 0,
          addonsSell: 0,
          addonsCost: 0,
          installSell: 0,
          installCost: 0,
          totalSell: 0,
          totalCost: 0,
          estimatedProfit: 0,
          marginPercent: 0,
          breakdownText: isRailMode
            ? 'Isi lebar rel terlebih dahulu.'
            : 'Isi ukuran lebar & tinggi untuk melihat estimasi.',
        };
      }
      if (isRollerMode) {
        return calculateSharpPointRoller({
          widthCm: wCm,
          heightCm: hCm,
          qty: uQty,
          row: selectedRollerRow,
          systemId: draft.rollerSystemId,
        fabricCode: draft.rollerFabricCode || selectedRollerRow.codes[0],
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isRollerOutdoorMode) {
      return calculateSharpPointRollerOutdoor({
        widthCm: wCm,
        heightCm: hCm,
        qty: uQty,
        row: selectedRollerRow,
        systemId: draft.rollerSystemId,
        fabricCode: draft.rollerFabricCode || selectedRollerRow.codes[0],
        operation: draft.rollerOutdoorOperation,
        motorOption: draft.rollerOutdoorMotorOption,
        includeMotorInstall: draft.rollerOutdoorIncludeMotorInstall,
        tubeId: draft.monsoonTubeId,
        includeHandCrankUnit: draft.monsoonIncludeHandCrankUnit,
        handCrankStick: draft.monsoonHandCrankStick,
        wireId: draft.monsoonWireId,
        anchorId: draft.monsoonAnchorId,
        includeSikuL: draft.monsoonIncludeSikuL,
        includeBracketIdler: draft.monsoonIncludeBracketIdler,
        includeCarabiner: draft.monsoonIncludeCarabiner,
        bottomGuideId: draft.monsoonBottomGuideId,
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isVerticalMode) {
      return calculateSharpPointVertical({
        widthCm: wCm,
        heightCm: hCm,
        qty: uQty,
        row: selectedVerticalRow,
        systemId: draft.verticalSystemId,
        slatSize: draft.verticalSlatSize,
        fabricCode: draft.verticalFabricCode || selectedVerticalRow.codes[0],
        wandControl: draft.verticalWandControl,
        sloped: draft.verticalSloped,
        curved: draft.verticalCurved,
        motorOption: draft.verticalMotorOption,
        addRemote: draft.verticalAddRemote,
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isVenetianMode) {
      return calculateSharpPointVenetian({
        widthCm: wCm,
        heightCm: hCm,
        qty: uQty,
        variant: selectedVenetianVariant,
        colorCombo: draft.venetianColorCombo,
        holdDownQty: draft.venetianHoldDownQty,
        sloped: draft.venetianSloped,
        motorOption: draft.venetianMotorOption,
        includeMotorInstall: draft.venetianIncludeMotorInstall,
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isWoodenMode) {
      return calculateSharpPointWooden({
        widthCm: wCm,
        heightCm: hCm,
        qty: uQty,
        variant: selectedWoodenVariant,
        upgradeBox35: draft.woodenUpgradeBox35,
        motorOption: draft.woodenMotorOption,
        includeMotorInstall: draft.woodenIncludeMotorInstall,
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isZebraMode) {
      return calculateSharpPointZebra({
        widthCm: wCm,
        heightCm: hCm,
        qty: uQty,
        row: selectedZebraRow,
        systemId: effectiveZebraSystemId,
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isMonsoonMode) {
      return calculateSharpPointMonsoon({
        widthCm: wCm,
        heightCm: hCm,
        qty: uQty,
        mode: draft.monsoonMode,
        tubeId: draft.monsoonTubeId,
        jointId: draft.monsoonJointId,
        jointQty: draft.monsoonJointQty,
        includeHandCrankUnit: draft.monsoonIncludeHandCrankUnit,
        handCrankStick: draft.monsoonHandCrankStick,
        includeDicksonTrim: draft.monsoonIncludeDicksonTrim,
        wireId: draft.monsoonWireId,
        anchorId: draft.monsoonAnchorId,
        includeSikuL: draft.monsoonIncludeSikuL,
        includeBracketIdler: draft.monsoonIncludeBracketIdler,
        includeCarabiner: draft.monsoonIncludeCarabiner,
        bottomGuideId: draft.monsoonBottomGuideId,
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isPvcStripMode) {
      return calculateSharpPointPvcStrip({
        widthCm: wCm,
        heightCm: hCm,
        qty: uQty,
        model: draft.pvcStripModel,
        overlap: draft.pvcStripOverlap,
        includeCoverPlate: draft.pvcStripIncludeCoverPlate,
        includeBottomCover: draft.pvcStripIncludeBottomCover,
        includeAssembly: draft.pvcStripIncludeAssembly,
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isSkylightMode) {
      return calculateSharpPointSkylight({
        widthCm: wCm,
        heightCm: hCm,
        qty: uQty,
        model: draft.skylightModel,
        fabricId: draft.skylightFabricId,
        motorId: draft.skylightMotorId,
        controllerId: draft.skylightControllerId,
        wireId: draft.skylightWireId,
        tubeId: draft.skylightTubeId,
        bottomRailId: draft.skylightBottomRailId,
        includePulley: draft.skylightIncludePulley,
        includeSideBracket: draft.skylightIncludeSideBracket,
        includeSquareAxle: draft.skylightIncludeSquareAxle,
        includeBracketLengthen: draft.skylightIncludeBracketLengthen,
        includeSquareAxleLengthen: draft.skylightIncludeSquareAxleLengthen,
        includeBracketTube120: draft.skylightIncludeBracketTube120,
        romanOperation: draft.skylightRomanOperation,
        romanBackingSpacingCm: draft.skylightRomanBackingSpacingCm,
        romanIncludeHangers: draft.skylightRomanIncludeHangers,
        installArea: draft.skylightInstallArea,
        settings,
      });
    }
    if (isJipprollMode) {
      return calculateSharpPointJipproll({
        widthCm: wCm,
        heightCm: hCm,
        qty: uQty,
        model: draft.jipprollModel,
        operation: draft.jipprollOperation,
        stickId: draft.jipprollStickId,
        fabricRowId: draft.jipprollFabricRowId,
        motorId: draft.jipprollMotorId,
        controllerId: draft.jipprollControllerId,
        includeTube78: draft.jipprollIncludeTube78,
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isHnhMode) {
      return calculateSharpPointHnh({
        widthCm: wCm,
        heightCm: hCm,
        qty: uQty,
        profileId: draft.hnhProfileId,
        shape: draft.hnhShape,
        sideDepthCm: draft.hnhSideDepthCm,
        curvedRailId: draft.hnhCurvedRailId,
        curvedQty: draft.hnhCurvedQty,
        pipeId: draft.hnhPipeId,
        pipeQty: draft.hnhPipeQty,
        seamlessBendQty: draft.hnhSeamlessBendQty,
        includeMasterCarrier: draft.hnhIncludeMasterCarrier,
        includeGCarrier: draft.hnhIncludeGCarrier,
        includeWallU: draft.hnhIncludeWallU,
        includeJointInside: draft.hnhIncludeJointInside,
        includeCurvedConnector: draft.hnhIncludeCurvedConnector,
        fabricMode: draft.hnhFabricMode,
        homeCurtainProduct: hnhHomeProduct,
        customFabricPricePerM: draft.hnhCustomFabricPricePerM,
        pleatRatio: draft.hnhPleatRatio,
        includeSewing: draft.hnhIncludeSewing,
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isAwningMode) {
      return calculateSharpPointAwning({
        widthCm: wCm,
        heightCm: hCm,
        qty: uQty,
        operation: draft.awningOperation,
        motorId: draft.awningMotorId,
        includeBoxCover: draft.awningIncludeBoxCover,
        bracketBoxQty: draft.awningBracketBoxQty,
        includeEndCap: draft.awningIncludeEndCap,
        bracketCeilingId: draft.awningBracketCeilingId,
        bracketCeilingQty: draft.awningBracketCeilingQty,
        centralWheelQty: draft.awningCentralWheelQty,
        extraArmId: draft.awningExtraArmId,
        extraArmQty: draft.awningExtraArmQty,
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isKanopiMode) {
      return calculateSharpPointKanopi({
        widthCm: wCm,
        heightCm: hCm,
        qty: uQty,
        kind: draft.kanopiKind,
        lipatModel: draft.kanopiLipatModel,
        permanenModel: draft.kanopiPermanenModel,
        frameMaterial: draft.kanopiFrameMaterial,
        sideHeightCm: draft.kanopiSideHeightCm,
        slopeDepthCm: draft.kanopiSlopeDepthCm,
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isRomanMode) {
      return calculateSharpPointRoman({
        widthCm: wCm,
        heightCm: hCm,
        qty: uQty,
        mode: draft.romanMode,
        barsRowId: draft.romanBarsRowId,
        barsChainHD: draft.romanBarsChainHD,
        shadeRowId: draft.romanShadeRowId,
        shadeSystemId: draft.romanShadeSystemId,
        shadeDouble: draft.romanShadeDouble,
        shadeIncludeFuring: draft.romanShadeIncludeFuring,
        valanceStyle: draft.romanValanceStyle,
        backingBarType: draft.romanBackingBarType,
        backingBarMeters: draft.romanBackingBarMeters,
        endCupQty: draft.romanEndCupQty,
        ringBarQty: draft.romanRingBarQty,
        metalConnectorQty: draft.romanMetalConnectorQty,
        includeBox50Motorized: draft.romanIncludeBox50Motorized,
        motorOption: draft.romanMotorOption,
        trackId: draft.romanTrackId,
        trackPurchaseMode: draft.romanTrackPurchaseMode,
        trackPaketQty: draft.romanTrackPaketQty,
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isRailMode) {
      return calculateSharpPointRail({
        widthCm: wCm,
        qty: uQty,
        mode: draft.railMode,
        manualId: draft.railManualId,
        manualVariantId: draft.railManualVariantId,
        purchaseUnit: draft.railPurchaseUnit,
        manualUnitQty: draft.railManualUnitQty,
        curved: draft.railCurved,
        bendingToolId: draft.railBendingToolId,
        motorBrand: draft.railMotorBrand,
        motorTrackId: draft.railMotorTrackId,
        motorId: draft.railMotorId,
        controllerId: draft.railControllerId,
        snakeFold: draft.railSnakeFold,
        motorInstallArea: draft.railMotorInstallArea,
        decoBrand: draft.railDecoBrand,
        decoFinish: draft.railDecoFinish,
        decoStyle: draft.railDecoStyle,
        decoRodQty: draft.railDecoRodQty,
        decoEndCapType: draft.railDecoEndCapType,
        decoEndCapQty: draft.railDecoEndCapQty,
        decoBracketQty: draft.railDecoBracketQty,
        decoRingQty: draft.railDecoRingQty,
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    const resolvedFabricWidth = resolveCurtainFabricWidth(
      draft.curtainFabricWidthOption,
      draft.curtainCustomFabricWidthCm,
      selectedProduct.fabricWidthCm || 280
    );
    const resolvedFullness = resolveCurtainFullness(
      draft.curtainFullnessOption,
      draft.curtainCustomFullness,
      draft.pleatRatio || CURTAIN_FULLNESS_STANDARD
    );
    const resolvedAllowance = resolveCurtainAllowance(
      draft.curtainSewingMethod,
      draft.curtainHematAllowance
    );
    const resolvedVitraseWidth = resolveCurtainFabricWidth(
      draft.curtainVitraseWidthOption,
      draft.curtainVitraseCustomWidthCm,
      selectedSheer?.fabricWidthCm || CURTAIN_VITRASE_WIDTH_DEFAULT
    );

    return calculateWindowItem({
      widthCm: wCm,
      heightCm: hCm,
      qty: uQty,
      product: selectedProduct,
      pleatRatio: resolvedFullness,
      curtainStyle: draft.curtainStyle,
      railType: draft.railType,
      includeRail: draft.includeRail,
      includeSheer: draft.includeSheer,
      sheerProduct: undefined,
      includeBoxCover: draft.includeBoxCover,
      includeInstall: draft.includeInstall,
      settings,
      fabricWidthCm: resolvedFabricWidth,
      allowanceCm: resolvedAllowance,
      patternType: draft.curtainPatternType,
      patternMatch: draft.curtainPatternMatch,
      patternRepeatCm: draft.curtainPatternRepeatCm,
      openingType: draft.curtainOpeningType,
      priceOverridePerMeter: draft.curtainPriceOverridePerMeter,
      vitraseFabricWidthCm: resolvedVitraseWidth,
      vitraseFullness: draft.curtainVitraseFullness,
      vitrasePriceOverridePerMeter: draft.curtainVitrasePriceOverridePerMeter,
      railName: draft.curtainRailName,
      railPriceOverridePerMeter: draft.curtainRailPriceOverridePerMeter,
      includeTassel: draft.curtainIncludeTassel,
      tasselPricePerPasang: draft.curtainTasselPricePerPasang,
      includeSewingFee: draft.curtainIncludeSewingFee,
      installFeeOverridePerUnit: draft.curtainInstallFeeOverridePerUnit,
    });
  }, [
    draft,
    isRollerMode,
    isRollerOutdoorMode,
    isVerticalMode,
    isVenetianMode,
    isWoodenMode,
    isZebraMode,
    isMonsoonMode,
    isPvcStripMode,
    isSkylightMode,
    isJipprollMode,
    isHnhMode,
    isAwningMode,
    isKanopiMode,
    isRomanMode,
    isRailMode,
    hnhHomeProduct,
    selectedProduct,
    selectedRollerRow,
    selectedVerticalRow,
    selectedVenetianVariant,
    selectedWoodenVariant,
    selectedZebraRow,
    effectiveZebraSystemId,
    selectedSheer,
    settings,
  ]);

  const calc = useMemo(
    () => computeCalcForDimensions(draft.widthCm, draft.heightCm, draft.qty),
    [computeCalcForDimensions, draft.widthCm, draft.heightCm, draft.qty]
  );

  const isMultiUnit = !draft.editingWindowId && roomQueue.length > 1;

  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0] || null;

  const existingRoomNames = useMemo(() => {
    if (!activeProject) return [];
    const seen = new Set<string>();
    const names: string[] = [];
    for (const w of activeProject.windows) {
      const clean = (w.roomName || '').trim();
      const key = clean.toLowerCase();
      if (clean && !seen.has(key)) {
        seen.add(key);
        names.push(clean);
      }
    }
    return names;
  }, [activeProject]);

  const existingInCurrentRoom = useMemo(() => {
    if (!activeProject) return 0;
    const key = draft.roomName.trim().toLowerCase();
    if (!key) return 0;
    return activeProject.windows.filter(
      (w) => (w.roomName || '').trim().toLowerCase() === key && w.id !== draft.editingWindowId
    ).length;
  }, [activeProject, draft.roomName, draft.editingWindowId]);

  const buildCurrentWindowItem = (idOverride?: string): WindowItem => {
    const rollerCodeLabel = draft.rollerFabricCode || selectedRollerRow.codes[0] || '';
    const rollerProductName = selectedRollerRow.isSystemOnly
      ? `SharpPoint System Only · ${selectedRollerSystem.shortName}`
      : `SharpPoint Roller ${selectedRollerRow.series} (${rollerCodeLabel}) · ${selectedRollerSystem.shortName}`;

    const verticalCodeLabel = draft.verticalFabricCode || selectedVerticalRow.codes[0] || '';
    const verticalProductName = selectedVerticalRow.isSystemOnly
      ? `SharpPoint Vertical System Only · ${selectedVerticalSystem.shortName}`
      : `SharpPoint Vertical ${selectedVerticalRow.series} (${verticalCodeLabel}) · ${selectedVerticalSystem.shortName} · ${draft.verticalSlatSize}`;

    const venetianComboSuffix =
      draft.venetianColorCombo === 'combo_5'
        ? ' · 5+ Warna'
        : draft.venetianColorCombo === 'combo_3'
        ? ' · 3+ Warna'
        : '';
    const venetianProductName = `SharpPoint Venetian ${selectedVenetianGroup.shortName} (${selectedVenetianVariant.slatName}${venetianComboSuffix})`;
    const woodenProductName = `SharpPoint Wooden ${selectedWoodenVariant.slatName} (${selectedWoodenVariant.systemLabel})`;
    const zebraProductName = selectedZebraRow.isSystemOnly
      ? `SharpPoint ${selectedZebraFamily.name} System Only · ${selectedZebraSystem.shortName}`
      : `SharpPoint ${selectedZebraFamily.name} ${selectedZebraRow.series} · ${selectedZebraSystem.shortName}`;
    const rollerOutdoorProductName = `SharpPoint Roller Outdoor ${selectedRollerRow.label} · ${selectedRollerSystem.shortName}`;
    const jipprollProductName = `SharpPoint ${jipprollSpec.name} (${
      draft.jipprollOperation === 'motorized' ? 'Motorized' : 'Manual'
    })`;
    const hnhShapeTag =
      draft.hnhShape === 'u_type'
        ? 'U Type'
        : draft.hnhShape === 'l_type'
        ? 'L Type'
        : 'Lurus';
    const hnhProductName = `SharpPoint ${hnhProfile.shortName} H&H (${hnhShapeTag})`;
    const romanProductName =
      draft.romanMode === 'bars'
        ? `SharpPoint Roman Bars ${romanBarsRow.label}${
            draft.romanValanceStyle !== 'none' ? ` + Poni ${draft.romanValanceStyle}` : ''
          }`
        : draft.romanMode === 'shade'
        ? `SharpPoint Roman Shade ${romanShadeRow.name} (${romanShadeSys.shortName})`
        : `SharpPoint ${romanTrackSpec.shortName}`;
    const railProductName =
      draft.railMode === 'manual'
        ? `SharpPoint ${railManualSpec.name} (${railManualVariant.label})`
        : draft.railMode === 'motorized'
        ? `Motorized ${MOTORIZED_BRAND_LABELS[draft.railMotorBrand]} ${railMotorTrackSpec.name}`
        : `Rel Dekoratif ${railDecoSpec.name} (${railDecoSpec.finishes[draft.railDecoFinish].label}/${draft.railDecoStyle})`;

    const roomClean = draft.roomName.trim() || 'Jendela Baru';
    const unitW = Math.max(10, Number(draft.widthCm) || 100);
    const unitH = Math.max(10, Number(draft.heightCm) || 100);
    const unitQty = Math.max(1, Math.floor(Number(draft.qty) || 1));
    const unitCalc = calc;

    const unitMonsoonMatch = isMonsoonMode ? matchMonsoonGridCell(unitW, unitH) : monsoonMatch;
    const unitPvcStripCount = isPvcStripMode
      ? computePvcStripCount(unitW, draft.pvcStripModel, draft.pvcStripOverlap)
      : pvcStripCount;
    const unitSkylightMatch = isSkylightMode
      ? matchSkylightGridCell(draft.skylightModel, unitW, unitH)
      : skylightMatch;
    const unitAwningMatch = isAwningMode ? matchAwningGridCell(unitW, unitH) : awningMatch;
    const unitKanopiLipatMatch =
      isKanopiMode && draft.kanopiKind === 'lipat'
        ? matchKanopiLipatCell(unitW, unitH)
        : kanopiLipatMatch;

    const monsoonProductName =
      draft.monsoonMode === 'grid'
        ? `SharpPoint Monsoon (${unitMonsoonMatch.row.widthLabel} × ${unitMonsoonMatch.col.label} · ${unitMonsoonMatch.row.hardwareSpec})`
        : draft.monsoonMode === 'roller_xl'
        ? 'SharpPoint Monsoon Roller Type XL + Spring (0,6mm PVC)'
        : 'SharpPoint Monsoon Roller Type + Spring Oversize 50mm';
    const pvcStripProductName =
      draft.pvcStripModel === 'reguler'
        ? `SharpPoint PVC Strip Curtain Reguler 20cm (2,5mm · ${unitPvcStripCount} daun)`
        : `SharpPoint PVC Strip Curtain Magnetic 35cm (${unitPvcStripCount} daun)`;
    const skylightProductName = `SharpPoint Skylight ${
      draft.skylightModel === 'roman' ? 'Roman' : 'Flat'
    } (${unitSkylightMatch.row.widthLabel} × ${unitSkylightMatch.col.label})`;
    const awningProductName = `SharpPoint Awning (${unitAwningMatch.row.widthLabel} × ${unitAwningMatch.col.label} · ${
      draft.awningOperation === 'motorized' ? 'Motorized' : 'Manual'
    })`;
    const kanopiProductName =
      draft.kanopiKind === 'lipat'
        ? `SharpPoint Kanopi Lipat ${
            draft.kanopiLipatModel === 'lengkung' ? 'Lengkung' : 'Standart'
          } (${unitKanopiLipatMatch.row.widthLabel} × ${unitKanopiLipatMatch.col.label})`
        : `SharpPoint Kanopi Permanen ${kanopiPermanenModel.shortName} · ${kanopiFrameSpec.shortLabel}`;

    const cleanUnitLabel = draft.unitLabel.trim();

    return {
      id: idOverride || draft.editingWindowId || `win-${Date.now()}`,
      roomName: roomClean,
      unitLabel: cleanUnitLabel || undefined,
      widthCm: unitW,
      heightCm: unitH,
      qty: unitQty,
      mountType: draft.mountType,
      productId: isRollerMode || isRollerOutdoorMode
        ? selectedRollerRow.id
        : isVerticalMode
        ? selectedVerticalRow.id
        : isVenetianMode
        ? selectedVenetianVariant.id
        : isWoodenMode
        ? selectedWoodenVariant.id
        : isZebraMode
        ? selectedZebraRow.id
        : isMonsoonMode
        ? `monsoon-${draft.monsoonMode}`
        : isPvcStripMode
        ? `pvc-strip-${draft.pvcStripModel}`
        : isSkylightMode
        ? `skylight-${draft.skylightModel}`
        : isJipprollMode
        ? `jipproll-${draft.jipprollModel}`
        : isHnhMode
        ? `hnh-${draft.hnhProfileId}`
        : isAwningMode
        ? 'awning-sp'
        : isKanopiMode
        ? `kanopi-${draft.kanopiKind}`
        : isRomanMode
        ? `roman-${draft.romanMode}`
        : isRailMode
        ? `rail-${draft.railMode}`
        : selectedProduct.id,
      productNameSnapshot: isRollerMode
        ? rollerProductName
        : isRollerOutdoorMode
        ? rollerOutdoorProductName
        : isVerticalMode
        ? verticalProductName
        : isVenetianMode
        ? venetianProductName
        : isWoodenMode
        ? woodenProductName
        : isZebraMode
        ? zebraProductName
        : isMonsoonMode
        ? monsoonProductName
        : isPvcStripMode
        ? pvcStripProductName
        : isSkylightMode
        ? skylightProductName
        : isJipprollMode
        ? jipprollProductName
        : isHnhMode
        ? hnhProductName
        : isAwningMode
        ? awningProductName
        : isKanopiMode
        ? kanopiProductName
        : isRomanMode
        ? romanProductName
        : isRailMode
        ? railProductName
        : selectedProduct.name,
      category:
        isRollerMode ||
        isRollerOutdoorMode ||
        isMonsoonMode ||
        isPvcStripMode ||
        isSkylightMode ||
        isJipprollMode ||
        isAwningMode ||
        isKanopiMode ||
        isRomanMode
        ? 'roller'
        : isHnhMode || isRailMode
        ? 'gorden'
        : isVerticalMode
        ? 'vertical'
        : isVenetianMode
        ? 'venetian'
        : isWoodenMode
        ? 'wooden'
        : isZebraMode
        ? 'zebra'
        : selectedProduct.category,
      colorHexSnapshot:
        draft.customFabricColor ||
        (isRollerMode || isRollerOutdoorMode
          ? selectedRollerRow.colorHex
          : isVerticalMode
          ? selectedVerticalRow.colorHex
          : isVenetianMode
          ? selectedVenetianVariant.colorHex
          : isWoodenMode
          ? selectedWoodenVariant.colorHex
          : isZebraMode
          ? selectedZebraRow.colorHex
          : isMonsoonMode
          ? '#4B5056'
          : isPvcStripMode
          ? '#EDF6F9'
          : isSkylightMode
          ? skylightFabric.swatchHex
          : isJipprollMode
          ? jipprollFabric.colorHex
          : isHnhMode
          ? draft.hnhFabricMode === 'home_curtain'
            ? hnhHomeProduct.colorHex
            : '#E9C9B3'
          : isAwningMode
          ? '#EAB308'
          : isKanopiMode
          ? '#008C6A'
          : isRomanMode
          ? draft.romanMode === 'bars'
            ? romanBarsRow.colorHex
            : draft.romanMode === 'shade'
            ? romanShadeRow.colorHex
            : '#D5C7B6'
          : isRailMode
          ? draft.railMode === 'manual'
            ? railManualVariant.colorHex
            : draft.railMode === 'motorized'
            ? '#D1D5DB'
            : draft.railDecoFinish === 'metallic'
            ? '#C8A44A'
            : '#8B7355'
          : selectedProduct.colorHex),
      pleatRatio: draft.pleatRatio,
      curtainStyle: draft.curtainStyle,
      railType: draft.railType,
      includeRail: isCurtain || isHnhMode ? (isHnhMode ? true : draft.includeRail) : false,
      includeSheer:
        !isAnyMatrixMode && selectedProduct.category === 'gorden' ? draft.includeSheer : false,
      sheerProductId: undefined,
      sheerProductNameSnapshot:
        !isAnyMatrixMode &&
        selectedProduct.category === 'gorden' &&
        draft.includeSheer
          ? draft.curtainVitraseCode.trim() || 'Vitrase'
          : undefined,
      includeBoxCover: isRollerMode || isRollerOutdoorMode
        ? draft.rollerSystemId === 'cover_box'
        : isZebraMode
        ? effectiveZebraSystemId !== 'eco_slim' && effectiveZebraSystemId !== 'fabric_only'
        : isJipprollMode
        ? true
        : isAwningMode
        ? draft.awningIncludeBoxCover
        : isVerticalMode || isVenetianMode || isWoodenMode || isMonsoonMode || isPvcStripMode || isSkylightMode || isHnhMode || isKanopiMode
        ? false
        : isBoxAllowed
        ? draft.includeBoxCover
        : false,
      includeInstall: draft.includeInstall,
      useRollerMatrix: isRollerMode || isRollerOutdoorMode,
      isRollerOutdoor: isRollerOutdoorMode,
      rollerOutdoorOperation: isRollerOutdoorMode ? draft.rollerOutdoorOperation : undefined,
      rollerOutdoorMotorOption: isRollerOutdoorMode ? draft.rollerOutdoorMotorOption : undefined,
      rollerOutdoorIncludeMotorInstall: isRollerOutdoorMode
        ? draft.rollerOutdoorIncludeMotorInstall
        : undefined,
      rollerRowId: isRollerMode || isRollerOutdoorMode ? selectedRollerRow.id : undefined,
      rollerSystemId: isRollerMode || isRollerOutdoorMode ? draft.rollerSystemId : undefined,
      rollerFabricCode: isRollerMode || isRollerOutdoorMode ? rollerCodeLabel : undefined,
      useVerticalMatrix: isVerticalMode,
      verticalRowId: isVerticalMode ? selectedVerticalRow.id : undefined,
      verticalSystemId: isVerticalMode ? draft.verticalSystemId : undefined,
      verticalFabricCode: isVerticalMode ? verticalCodeLabel : undefined,
      verticalSlatSize: isVerticalMode ? draft.verticalSlatSize : undefined,
      verticalWandControl: isVerticalMode ? draft.verticalWandControl : undefined,
      verticalSloped: isVerticalMode ? draft.verticalSloped : undefined,
      verticalCurved: isVerticalMode ? draft.verticalCurved : undefined,
      verticalMotorOption: isVerticalMode ? draft.verticalMotorOption : undefined,
      verticalAddRemote: isVerticalMode ? draft.verticalAddRemote : undefined,
      useVenetianMatrix: isVenetianMode,
      venetianVariantId: isVenetianMode ? selectedVenetianVariant.id : undefined,
      venetianColorCombo: isVenetianMode ? draft.venetianColorCombo : undefined,
      venetianHoldDownQty: isVenetianMode ? draft.venetianHoldDownQty : undefined,
      venetianSloped: isVenetianMode ? draft.venetianSloped : undefined,
      venetianMotorOption: isVenetianMode ? draft.venetianMotorOption : undefined,
      venetianIncludeMotorInstall: isVenetianMode ? draft.venetianIncludeMotorInstall : undefined,
      useWoodenMatrix: isWoodenMode,
      woodenVariantId: isWoodenMode ? selectedWoodenVariant.id : undefined,
      woodenUpgradeBox35: isWoodenMode ? draft.woodenUpgradeBox35 : undefined,
      woodenMotorOption: isWoodenMode ? draft.woodenMotorOption : undefined,
      woodenIncludeMotorInstall: isWoodenMode ? draft.woodenIncludeMotorInstall : undefined,
      useZebraMatrix: isZebraMode,
      zebraFamily: isZebraMode ? draft.zebraFamily : undefined,
      zebraRowId: isZebraMode ? selectedZebraRow.id : undefined,
      zebraSystemId: isZebraMode ? effectiveZebraSystemId : undefined,
      useMonsoonMatrix: isMonsoonMode,
      monsoonMode: isMonsoonMode ? draft.monsoonMode : undefined,
      monsoonTubeId: isMonsoonMode || isRollerOutdoorMode ? draft.monsoonTubeId : undefined,
      monsoonJointId: isMonsoonMode ? draft.monsoonJointId : undefined,
      monsoonJointQty: isMonsoonMode ? draft.monsoonJointQty : undefined,
      monsoonIncludeHandCrankUnit:
        isMonsoonMode || isRollerOutdoorMode ? draft.monsoonIncludeHandCrankUnit : undefined,
      monsoonHandCrankStick:
        isMonsoonMode || isRollerOutdoorMode ? draft.monsoonHandCrankStick : undefined,
      monsoonIncludeDicksonTrim: isMonsoonMode ? draft.monsoonIncludeDicksonTrim : undefined,
      monsoonWireId: isMonsoonMode || isRollerOutdoorMode ? draft.monsoonWireId : undefined,
      monsoonAnchorId: isMonsoonMode || isRollerOutdoorMode ? draft.monsoonAnchorId : undefined,
      monsoonIncludeSikuL:
        isMonsoonMode || isRollerOutdoorMode ? draft.monsoonIncludeSikuL : undefined,
      monsoonIncludeBracketIdler:
        isMonsoonMode || isRollerOutdoorMode ? draft.monsoonIncludeBracketIdler : undefined,
      monsoonIncludeCarabiner:
        isMonsoonMode || isRollerOutdoorMode ? draft.monsoonIncludeCarabiner : undefined,
      monsoonBottomGuideId:
        isMonsoonMode || isRollerOutdoorMode ? draft.monsoonBottomGuideId : undefined,
      usePvcStripMatrix: isPvcStripMode,
      pvcStripModel: isPvcStripMode ? draft.pvcStripModel : undefined,
      pvcStripOverlap: isPvcStripMode ? draft.pvcStripOverlap : undefined,
      pvcStripIncludeCoverPlate: isPvcStripMode ? draft.pvcStripIncludeCoverPlate : undefined,
      pvcStripIncludeBottomCover: isPvcStripMode ? draft.pvcStripIncludeBottomCover : undefined,
      pvcStripIncludeAssembly: isPvcStripMode ? draft.pvcStripIncludeAssembly : undefined,
      useSkylightMatrix: isSkylightMode,
      skylightModel: isSkylightMode ? draft.skylightModel : undefined,
      skylightFabricId: isSkylightMode ? draft.skylightFabricId : undefined,
      skylightMotorId: isSkylightMode ? draft.skylightMotorId : undefined,
      skylightControllerId: isSkylightMode ? draft.skylightControllerId : undefined,
      skylightWireId: isSkylightMode ? draft.skylightWireId : undefined,
      skylightTubeId: isSkylightMode ? draft.skylightTubeId : undefined,
      skylightBottomRailId: isSkylightMode ? draft.skylightBottomRailId : undefined,
      skylightIncludePulley: isSkylightMode ? draft.skylightIncludePulley : undefined,
      skylightIncludeSideBracket: isSkylightMode ? draft.skylightIncludeSideBracket : undefined,
      skylightIncludeSquareAxle: isSkylightMode ? draft.skylightIncludeSquareAxle : undefined,
      skylightIncludeBracketLengthen: isSkylightMode
        ? draft.skylightIncludeBracketLengthen
        : undefined,
      skylightIncludeSquareAxleLengthen: isSkylightMode
        ? draft.skylightIncludeSquareAxleLengthen
        : undefined,
      skylightIncludeBracketTube120: isSkylightMode
        ? draft.skylightIncludeBracketTube120
        : undefined,
      skylightRomanOperation: isSkylightMode ? draft.skylightRomanOperation : undefined,
      skylightRomanBackingSpacingCm: isSkylightMode
        ? draft.skylightRomanBackingSpacingCm
        : undefined,
      skylightRomanIncludeHangers: isSkylightMode
        ? draft.skylightRomanIncludeHangers
        : undefined,
      skylightInstallArea: isSkylightMode ? draft.skylightInstallArea : undefined,
      useJipprollMatrix: isJipprollMode,
      jipprollModel: isJipprollMode ? draft.jipprollModel : undefined,
      jipprollOperation: isJipprollMode ? draft.jipprollOperation : undefined,
      jipprollStickId: isJipprollMode ? draft.jipprollStickId : undefined,
      jipprollFabricRowId: isJipprollMode ? draft.jipprollFabricRowId : undefined,
      jipprollMotorId: isJipprollMode ? draft.jipprollMotorId : undefined,
      jipprollControllerId: isJipprollMode ? draft.jipprollControllerId : undefined,
      jipprollIncludeTube78: isJipprollMode
        ? draft.jipprollIncludeTube78 || jipprollTube78Forced
        : undefined,
      useHnhMatrix: isHnhMode,
      hnhProfileId: isHnhMode ? draft.hnhProfileId : undefined,
      hnhShape: isHnhMode ? draft.hnhShape : undefined,
      hnhSideDepthCm: isHnhMode ? draft.hnhSideDepthCm : undefined,
      hnhCurvedRailId: isHnhMode ? draft.hnhCurvedRailId : undefined,
      hnhCurvedQty: isHnhMode ? draft.hnhCurvedQty : undefined,
      hnhPipeId: isHnhMode ? draft.hnhPipeId : undefined,
      hnhPipeQty: isHnhMode ? draft.hnhPipeQty : undefined,
      hnhSeamlessBendQty: isHnhMode ? draft.hnhSeamlessBendQty : undefined,
      hnhIncludeMasterCarrier: isHnhMode ? draft.hnhIncludeMasterCarrier : undefined,
      hnhIncludeGCarrier: isHnhMode ? draft.hnhIncludeGCarrier : undefined,
      hnhIncludeWallU: isHnhMode ? draft.hnhIncludeWallU : undefined,
      hnhIncludeJointInside: isHnhMode ? draft.hnhIncludeJointInside : undefined,
      hnhIncludeCurvedConnector: isHnhMode ? draft.hnhIncludeCurvedConnector : undefined,
      hnhFabricMode: isHnhMode ? draft.hnhFabricMode : undefined,
      hnhHomeCatalogId: isHnhMode ? draft.hnhHomeCatalogId : undefined,
      hnhCustomFabricPricePerM: isHnhMode ? draft.hnhCustomFabricPricePerM : undefined,
      hnhPleatRatio: isHnhMode ? draft.hnhPleatRatio : undefined,
      hnhIncludeSewing: isHnhMode ? draft.hnhIncludeSewing : undefined,
      useAwningMatrix: isAwningMode,
      awningOperation: isAwningMode ? draft.awningOperation : undefined,
      awningMotorId: isAwningMode ? draft.awningMotorId : undefined,
      awningIncludeBoxCover: isAwningMode ? draft.awningIncludeBoxCover : undefined,
      awningBracketBoxQty: isAwningMode ? draft.awningBracketBoxQty : undefined,
      awningIncludeEndCap: isAwningMode ? draft.awningIncludeEndCap : undefined,
      awningBracketCeilingId: isAwningMode ? draft.awningBracketCeilingId : undefined,
      awningBracketCeilingQty: isAwningMode ? draft.awningBracketCeilingQty : undefined,
      awningCentralWheelQty: isAwningMode ? draft.awningCentralWheelQty : undefined,
      awningExtraArmId: isAwningMode ? draft.awningExtraArmId : undefined,
      awningExtraArmQty: isAwningMode ? draft.awningExtraArmQty : undefined,
      awningValanceStyle: isAwningMode ? draft.awningValanceStyle : undefined,
      awningStripedPattern: isAwningMode ? draft.awningStripedPattern : undefined,
      useKanopiMatrix: isKanopiMode,
      kanopiKind: isKanopiMode ? draft.kanopiKind : undefined,
      kanopiLipatModel: isKanopiMode ? draft.kanopiLipatModel : undefined,
      kanopiPermanenModel: isKanopiMode ? draft.kanopiPermanenModel : undefined,
      kanopiFrameMaterial: isKanopiMode ? draft.kanopiFrameMaterial : undefined,
      kanopiSideHeightCm: isKanopiMode ? draft.kanopiSideHeightCm : undefined,
      kanopiSlopeDepthCm: isKanopiMode ? draft.kanopiSlopeDepthCm : undefined,
      kanopiPipingWhite: isKanopiMode ? draft.kanopiPipingWhite : undefined,
      useRomanMatrix: isRomanMode,
      romanMode: isRomanMode ? draft.romanMode : undefined,
      romanBarsRowId: isRomanMode ? draft.romanBarsRowId : undefined,
      romanBarsChainHD: isRomanMode ? draft.romanBarsChainHD : undefined,
      romanShadeRowId: isRomanMode ? draft.romanShadeRowId : undefined,
      romanShadeSystemId: isRomanMode ? draft.romanShadeSystemId : undefined,
      romanShadeDouble: isRomanMode ? draft.romanShadeDouble : undefined,
      romanShadeIncludeFuring: isRomanMode ? draft.romanShadeIncludeFuring : undefined,
      romanValanceStyle: isRomanMode ? draft.romanValanceStyle : undefined,
      romanBackingBarType: isRomanMode ? draft.romanBackingBarType : undefined,
      romanBackingBarMeters: isRomanMode ? draft.romanBackingBarMeters : undefined,
      romanEndCupQty: isRomanMode ? draft.romanEndCupQty : undefined,
      romanRingBarQty: isRomanMode ? draft.romanRingBarQty : undefined,
      romanMetalConnectorQty: isRomanMode ? draft.romanMetalConnectorQty : undefined,
      romanIncludeBox50Motorized: isRomanMode ? draft.romanIncludeBox50Motorized : undefined,
      romanMotorOption: isRomanMode ? draft.romanMotorOption : undefined,
      romanTrackId: isRomanMode ? draft.romanTrackId : undefined,
      romanTrackPurchaseMode: isRomanMode ? draft.romanTrackPurchaseMode : undefined,
      romanTrackPaketQty: isRomanMode ? draft.romanTrackPaketQty : undefined,
      useRailMatrix: isRailMode,
      railMode: isRailMode ? draft.railMode : undefined,
      railManualId: isRailMode ? draft.railManualId : undefined,
      railManualVariantId: isRailMode ? draft.railManualVariantId : undefined,
      railPurchaseUnit: isRailMode ? draft.railPurchaseUnit : undefined,
      railManualUnitQty: isRailMode ? draft.railManualUnitQty : undefined,
      railCurved: isRailMode ? draft.railCurved : undefined,
      railBendingToolId: isRailMode ? draft.railBendingToolId : undefined,
      railMotorBrand: isRailMode ? draft.railMotorBrand : undefined,
      railMotorTrackId: isRailMode ? draft.railMotorTrackId : undefined,
      railMotorId: isRailMode ? draft.railMotorId : undefined,
      railControllerId: isRailMode ? draft.railControllerId : undefined,
      railSnakeFold: isRailMode ? draft.railSnakeFold : undefined,
      railMotorInstallArea: isRailMode ? draft.railMotorInstallArea : undefined,
      railDecoBrand: isRailMode ? draft.railDecoBrand : undefined,
      railDecoFinish: isRailMode ? draft.railDecoFinish : undefined,
      railDecoStyle: isRailMode ? draft.railDecoStyle : undefined,
      railDecoRodQty: isRailMode ? draft.railDecoRodQty : undefined,
      railDecoEndCapType: isRailMode ? draft.railDecoEndCapType : undefined,
      railDecoEndCapQty: isRailMode ? draft.railDecoEndCapQty : undefined,
      railDecoBracketQty: isRailMode ? draft.railDecoBracketQty : undefined,
      railDecoRingQty: isRailMode ? draft.railDecoRingQty : undefined,
      curtainFabricWidthOption: !isAnyMatrixMode ? draft.curtainFabricWidthOption : undefined,
      curtainCustomFabricWidthCm: !isAnyMatrixMode ? draft.curtainCustomFabricWidthCm : undefined,
      curtainFullnessOption: !isAnyMatrixMode ? draft.curtainFullnessOption : undefined,
      curtainCustomFullness: !isAnyMatrixMode ? draft.curtainCustomFullness : undefined,
      curtainPatternType: !isAnyMatrixMode ? draft.curtainPatternType : undefined,
      curtainPatternMatch: !isAnyMatrixMode ? draft.curtainPatternMatch : undefined,
      curtainPatternRepeatCm: !isAnyMatrixMode ? draft.curtainPatternRepeatCm : undefined,
      curtainSewingMethod: !isAnyMatrixMode ? draft.curtainSewingMethod : undefined,
      curtainHematAllowance: !isAnyMatrixMode ? draft.curtainHematAllowance : undefined,
      curtainOpeningType: !isAnyMatrixMode ? draft.curtainOpeningType : undefined,
      curtainMountingType: !isAnyMatrixMode ? draft.curtainMountingType : undefined,
      curtainFabricCode: !isAnyMatrixMode ? draft.curtainFabricCode : undefined,
      curtainPriceOverridePerMeter: !isAnyMatrixMode ? draft.curtainPriceOverridePerMeter : undefined,
      curtainVitraseWidthOption: !isAnyMatrixMode ? draft.curtainVitraseWidthOption : undefined,
      curtainVitraseCustomWidthCm: !isAnyMatrixMode ? draft.curtainVitraseCustomWidthCm : undefined,
      curtainVitraseFullness: !isAnyMatrixMode ? draft.curtainVitraseFullness : undefined,
      curtainVitraseCode: !isAnyMatrixMode ? draft.curtainVitraseCode : undefined,
      curtainVitrasePriceOverridePerMeter: !isAnyMatrixMode
        ? draft.curtainVitrasePriceOverridePerMeter
        : undefined,
      curtainRailName: !isAnyMatrixMode ? draft.curtainRailName : undefined,
      curtainRailPriceOverridePerMeter: !isAnyMatrixMode
        ? draft.curtainRailPriceOverridePerMeter
        : undefined,
      curtainIncludeTassel: !isAnyMatrixMode ? draft.curtainIncludeTassel : undefined,
      curtainTasselPricePerPasang: !isAnyMatrixMode ? draft.curtainTasselPricePerPasang : undefined,
      curtainIncludeSewingFee: !isAnyMatrixMode ? draft.curtainIncludeSewingFee : undefined,
      curtainInstallFeeOverridePerUnit: !isAnyMatrixMode
        ? draft.curtainInstallFeeOverridePerUnit
        : undefined,
      notes: draft.notes.trim(),
      calc: unitCalc,
    };
  };

  const currentWindowItem = buildCurrentWindowItem();

  const liveRoomEntries = useMemo<RoomQueueEntry[]>(() => {
    if (!isMultiUnit) return [];
    const sharedRoom = draft.roomName.trim() || 'Jendela Baru';
    return roomQueue.map((entry, idx) => {
      if (entry.id === activeUnitId) {
        const label = draft.unitLabel.trim() || `Unit ${idx + 1}`;
        return {
          id: entry.id,
          draft: { ...draft, roomName: sharedRoom },
          item: { ...currentWindowItem, id: entry.item.id, roomName: sharedRoom, unitLabel: label },
        };
      }
      return {
        ...entry,
        draft: { ...entry.draft, roomName: sharedRoom },
        item: { ...entry.item, roomName: sharedRoom },
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMultiUnit, roomQueue, activeUnitId, draft, calc]);

  const totalRoomUnitsCount = useMemo(() => {
    if (!isMultiUnit) return Math.max(1, Math.floor(Number(draft.qty) || 1));
    return liveRoomEntries.reduce(
      (sum, e) => sum + Math.max(1, Math.floor(Number(e.item.qty) || 1)),
      0
    );
  }, [isMultiUnit, liveRoomEntries, draft.qty]);

  const multiCalcSummary = useMemo(() => {
    if (!isMultiUnit) {
      const sp = isSharpPointItem(draft);
      return {
        totalSell: calc.totalSell,
        totalCost: calc.totalCost,
        actualAreaM2: calc.actualAreaM2,
        bracketsCount: calc.bracketsCount,
        estimatedProfit: calc.estimatedProfit,
        marginPercent: calc.marginPercent,
        sharpPointUnitCount: sp ? 1 : 0,
        sharpPointTotalSell: sp ? calc.totalSell : 0,
        sharpPointTotalCost: sp ? calc.totalCost : 0,
        sharpPointEstimatedProfit: sp ? calc.estimatedProfit : 0,
        sharpPointMarginPercent: sp ? calc.marginPercent : 0,
      };
    }
    let totalSell = 0;
    let totalCost = 0;
    let actualAreaM2 = 0;
    let bracketsCount = 0;
    let sharpPointUnitCount = 0;
    let sharpPointTotalSell = 0;
    let sharpPointTotalCost = 0;
    for (const e of liveRoomEntries) {
      totalSell += e.item.calc.totalSell;
      totalCost += e.item.calc.totalCost;
      actualAreaM2 += e.item.calc.actualAreaM2;
      bracketsCount += e.item.calc.bracketsCount;
      if (isSharpPointItem(e.draft)) {
        sharpPointUnitCount += 1;
        sharpPointTotalSell += e.item.calc.totalSell;
        sharpPointTotalCost += e.item.calc.totalCost;
      }
    }
    const estimatedProfit = totalSell - totalCost;
    const marginPercent = totalSell > 0 ? Math.round((estimatedProfit / totalSell) * 100) : 0;
    const sharpPointEstimatedProfit = sharpPointTotalSell - sharpPointTotalCost;
    const sharpPointMarginPercent =
      sharpPointTotalSell > 0
        ? Math.round((sharpPointEstimatedProfit / sharpPointTotalSell) * 100)
        : 0;
    return {
      totalSell,
      totalCost,
      actualAreaM2,
      bracketsCount,
      estimatedProfit,
      marginPercent,
      sharpPointUnitCount,
      sharpPointTotalSell,
      sharpPointTotalCost,
      sharpPointEstimatedProfit,
      sharpPointMarginPercent,
    };
  }, [isMultiUnit, liveRoomEntries, calc, draft]);

  const hasSharpPointInView = isMultiUnit
    ? multiCalcSummary.sharpPointUnitCount > 0
    : isSharpPointItem(draft);

  const hasIncompleteUnit = isMultiUnit
    ? liveRoomEntries.some((entry) =>
        entry.draft.useRailMatrix
          ? entry.item.widthCm <= 0
          : entry.item.widthCm <= 0 || entry.item.heightCm <= 0
      )
    : isRailMode
    ? draft.widthCm <= 0
    : draft.widthCm <= 0 || draft.heightCm <= 0;

  const handleSaveToProject = () => {
    if (hasIncompleteUnit) return;
    let targetProjectId = activeProject?.id;
    if (!targetProjectId) {
      targetProjectId = onCreateQuickProject('Survei Baru', '', '');
    }

    const baseNow = Date.now();
    const sharedRoom = draft.roomName.trim() || 'Jendela Baru';

    if (isMultiUnit) {
      const itemsToSave: WindowItem[] = liveRoomEntries.map((entry, idx) => ({
        ...entry.item,
        id: `win-${baseNow}-${idx}`,
        roomName: sharedRoom,
        unitLabel: entry.item.unitLabel?.trim() || `Unit ${idx + 1}`,
      }));
      onSaveWindow(targetProjectId, itemsToSave, false);
    } else {
      const single = buildCurrentWindowItem(draft.editingWindowId || `win-${baseNow}`);
      onSaveWindow(targetProjectId, [single], Boolean(draft.editingWindowId));
    }
  };

  const handleQuickProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName.trim()) return;
    const createdId = onCreateQuickProject(
      newClientName.trim(),
      newClientPhone.trim(),
      newClientAddress.trim()
    );
    onSelectActiveProject(createdId);
    setNewClientName('');
    setNewClientPhone('');
    setNewClientAddress('');
    setShowQuickCreate(false);
  };

  return (
    <div className="space-y-5">
      {/* 1. Header, Deskripsi & Reset */}
      <div className="pb-3 border-b border-[#E2E5EC] flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#141921]">
            {draft.editingWindowId ? 'Edit Ukuran Jendela' : 'Kalkulator & Survei'}
          </h1>
          <p className="text-sm text-[#525B6B] mt-0.5">
            Hitung estimasi gorden &amp; blinds dengan cepat.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetDraft}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#525B6B] bg-white border border-[#E2E5EC] rounded-lg hover:text-[#141921] hover:border-[#CBD2DC] transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* 2. Mode Harga Modal (hanya muncul untuk produk SharpPoint) */}
      {hasSharpPointInView && (
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setShowCostMargin((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              showCostMargin
                ? 'bg-[#E9F7EF] hover:bg-[#D7F0E3] text-[#1E5C53] border-[#B7DFC9]'
                : 'bg-white hover:text-[#141921] hover:border-[#CBD2DC] text-[#525B6B] border-[#E2E5EC]'
            }`}
          >
            {showCostMargin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showCostMargin ? 'Sembunyikan Modal' : 'Mode Harga Modal'}
          </button>
        </div>
      )}

      {/* 3. Simpan ke Proyek Klien */}
      <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <label
            htmlFor="active-project-select"
            className="text-sm font-semibold text-[#141921]"
          >
            Simpan ke Proyek Klien
          </label>
          <button
            type="button"
            onClick={() => setShowQuickCreate((v) => !v)}
            className="text-xs font-medium text-[#1E5C53] hover:underline whitespace-nowrap"
          >
            {showQuickCreate ? 'Batal' : '+ Klien Baru'}
          </button>
        </div>

        {showQuickCreate ? (
          <form onSubmit={handleQuickProjectSubmit} className="space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                required
                placeholder="Nama klien (misal: Ibu Rina)"
                value={newClientName}
                onChange={(e) => setNewClientName(e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
              />
              <input
                type="tel"
                placeholder="No. WhatsApp (08...)"
                value={newClientPhone}
                onChange={(e) => setNewClientPhone(e.target.value)}
                className="w-full px-3 py-2.5 text-sm font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Alamat singkat lokasi survei"
                value={newClientAddress}
                onChange={(e) => setNewClientAddress(e.target.value)}
                className="flex-1 px-3 py-2.5 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2.5 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg whitespace-nowrap shrink-0"
              >
                Buat
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col sm:flex-row gap-2.5">
            <select
              id="active-project-select"
              value={activeProject?.id || ''}
              onChange={(e) => onSelectActiveProject(e.target.value)}
              className="flex-1 px-3 py-2.5 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
            >
              {projects.length === 0 ? (
                <option value="">Belum ada proyek (otomatis dibuat)</option>
              ) : (
                projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.clientName} · {p.code} ({p.windows.length} jendela)
                  </option>
                ))
              )}
            </select>
            {activeProject && (
              <button
                type="button"
                onClick={() => onOpenProject(activeProject.id)}
                className="px-3.5 py-2.5 text-xs font-medium text-[#141921] bg-[#EEF0F4] hover:bg-[#E3E6EC] rounded-lg whitespace-nowrap shrink-0 transition-colors"
              >
                Lihat Penawaran ({activeProject.windows.length})
              </button>
            )}
          </div>
        )}
      </section>

      {/* 4. Simulasi Visual */}
      <div className="w-full">
        <WindowVisualizer
          widthCm={draft.widthCm}
          heightCm={draft.heightCm}
          mountType={draft.mountType}
          product={visualizerProduct}
          curtainStyle={draft.curtainStyle}
          pleatRatio={draft.pleatRatio}
          includeSheer={
            !isAnyMatrixMode && selectedProduct.category === 'gorden' && draft.includeSheer
          }
          sheerProduct={selectedSheer}
          includeRail={!isAnyMatrixMode && draft.includeRail}
          curtainOpeningType={!isAnyMatrixMode ? draft.curtainOpeningType : undefined}
          curtainMountingType={!isAnyMatrixMode ? draft.curtainMountingType : undefined}
          curtainIncludeTassel={!isAnyMatrixMode ? draft.curtainIncludeTassel : undefined}
          includeBoxCover={
            isRollerMode || isRollerOutdoorMode
              ? draft.rollerSystemId === 'cover_box'
              : isZebraMode
              ? effectiveZebraSystemId !== 'eco_slim' && effectiveZebraSystemId !== 'fabric_only'
              : isVerticalMode || isVenetianMode || isWoodenMode || isMonsoonMode || isPvcStripMode
              ? false
              : draft.includeBoxCover
          }
          slatWidthMm={
            isVenetianMode
              ? selectedVenetianVariant.slatWidthMm
              : isWoodenMode
              ? selectedWoodenVariant.slatWidthMm
              : undefined
          }
          zebraFamily={isZebraMode ? draft.zebraFamily : undefined}
          isMonsoon={isMonsoonMode}
          isRollerOutdoor={isRollerOutdoorMode}
          outdoorOperation={isRollerOutdoorMode ? draft.rollerOutdoorOperation : undefined}
          onChangeOutdoorOperation={
            isRollerOutdoorMode
              ? (op) =>
                  onChangeDraft({
                    rollerOutdoorOperation: op,
                    ...(op === 'manual_crank'
                      ? {
                          monsoonIncludeHandCrankUnit: true,
                          monsoonHandCrankStick:
                            draft.monsoonHandCrankStick === 'none'
                              ? '1.5m'
                              : draft.monsoonHandCrankStick,
                        }
                      : {}),
                  })
              : undefined
          }
          monsoonModel={
            isMonsoonMode
              ? draft.monsoonMode === 'grid'
                ? 'roman'
                : 'roller'
              : undefined
          }
          onChangeMonsoonModel={
            isMonsoonMode
              ? (model) => {
                  if (model === 'roman') {
                    onChangeDraft({ monsoonMode: 'grid' });
                  } else if (draft.monsoonWireId === 'none' && draft.monsoonAnchorId === 'none') {
                    onChangeDraft({
                      monsoonMode:
                        draft.monsoonMode === 'roller_xl' ? 'roller_xl' : 'roller_oversize',
                      monsoonWireId: 'ss_2.0',
                      monsoonAnchorId: 'span_6',
                      monsoonIncludeSikuL: true,
                    });
                  } else {
                    onChangeDraft({
                      monsoonMode:
                        draft.monsoonMode === 'roller_xl' ? 'roller_xl' : 'roller_oversize',
                    });
                  }
                }
              : undefined
          }
          monsoonBackingCount={
            isMonsoonMode ? getMonsoonBackingCount(draft.heightCm) : undefined
          }
          isPvcStrip={isPvcStripMode}
          pvcStripModel={isPvcStripMode ? draft.pvcStripModel : undefined}
          onChangePvcStripModel={
            isPvcStripMode
              ? (model) => onChangeDraft({ pvcStripModel: model })
              : undefined
          }
          pvcStripCount={isPvcStripMode ? pvcStripCount : undefined}
          pvcStripIncludeCoverPlate={
            isPvcStripMode ? draft.pvcStripIncludeCoverPlate : undefined
          }
          pvcStripIncludeBottomCover={
            isPvcStripMode ? draft.pvcStripIncludeBottomCover : undefined
          }
          isSkylight={isSkylightMode}
          skylightModel={isSkylightMode ? draft.skylightModel : undefined}
          onChangeSkylightModel={
            isSkylightMode
              ? (model) => onChangeDraft({ skylightModel: model })
              : undefined
          }
          skylightBackingCount={
            isSkylightMode && draft.skylightModel === 'roman'
              ? skylightBackingCount
              : undefined
          }
          skylightIsMotorized={
            isSkylightMode
              ? draft.skylightModel === 'flat' ||
                draft.skylightRomanOperation === 'motorized'
              : undefined
          }
          isJipproll={isJipprollMode}
          jipprollModel={isJipprollMode ? draft.jipprollModel : undefined}
          onChangeJipprollModel={
            isJipprollMode
              ? (model) => onChangeDraft({ jipprollModel: model })
              : undefined
          }
          jipprollIsMotorized={
            isJipprollMode ? draft.jipprollOperation === 'motorized' : undefined
          }
          isHnh={isHnhMode}
          hnhShape={isHnhMode ? draft.hnhShape : undefined}
          onChangeHnhShape={
            isHnhMode
              ? (shape) =>
                  onChangeDraft({
                    hnhShape: shape,
                    hnhCurvedQty: shape === 'u_type' ? 2 : shape === 'l_type' ? 1 : 0,
                    hnhCurvedRailId:
                      shape === 'straight'
                        ? 'none'
                        : draft.hnhCurvedRailId === 'none'
                        ? 'r45'
                        : draft.hnhCurvedRailId,
                  })
              : undefined
          }
          hnhProfileLabel={isHnhMode ? hnhProfile.shortName : undefined}
          hnhHasMeshTop={
            isHnhMode ? draft.hnhFabricMode === 'hospital_custom' : undefined
          }
          hnhSideDepthCm={
            isHnhMode && draft.hnhShape !== 'straight' ? draft.hnhSideDepthCm : undefined
          }
          hnhHasPipes={
            isHnhMode ? draft.hnhPipeId !== 'none' && draft.hnhPipeQty > 0 : undefined
          }
          isAwning={isAwningMode}
          awningValanceStyle={isAwningMode ? draft.awningValanceStyle : undefined}
          onChangeAwningValanceStyle={
            isAwningMode ? (s) => onChangeDraft({ awningValanceStyle: s }) : undefined
          }
          awningStriped={isAwningMode ? draft.awningStripedPattern : undefined}
          onChangeAwningStriped={
            isAwningMode ? (v) => onChangeDraft({ awningStripedPattern: v }) : undefined
          }
          awningHasBoxCover={isAwningMode ? draft.awningIncludeBoxCover : undefined}
          awningIsMotorized={
            isAwningMode ? draft.awningOperation === 'motorized' : undefined
          }
          isKanopi={isKanopiMode}
          kanopiKind={isKanopiMode ? draft.kanopiKind : undefined}
          kanopiLipatModel={isKanopiMode ? draft.kanopiLipatModel : undefined}
          onChangeKanopiLipatModel={
            isKanopiMode ? (m) => onChangeDraft({ kanopiLipatModel: m }) : undefined
          }
          kanopiPermanenModel={isKanopiMode ? draft.kanopiPermanenModel : undefined}
          onChangeKanopiPermanenModel={
            isKanopiMode ? (m) => onChangeDraft({ kanopiPermanenModel: m }) : undefined
          }
          kanopiFrameLabel={isKanopiMode ? kanopiFrameSpec.shortLabel : undefined}
          kanopiPipingWhite={isKanopiMode ? draft.kanopiPipingWhite : undefined}
          onChangeKanopiPipingWhite={
            isKanopiMode ? (v) => onChangeDraft({ kanopiPipingWhite: v }) : undefined
          }
          kanopiSideHeightCm={isKanopiMode ? draft.kanopiSideHeightCm : undefined}
          kanopiSlopeDepthCm={isKanopiMode ? draft.kanopiSlopeDepthCm : undefined}
          isRoman={isRomanMode}
          romanMode={isRomanMode ? draft.romanMode : undefined}
          romanValanceStyle={isRomanMode ? draft.romanValanceStyle : undefined}
          romanIsMotorized={
            isRomanMode
              ? draft.romanMotorOption !== 'none' || draft.romanIncludeBox50Motorized
              : undefined
          }
          venetianColorCombo={
            isVenetianMode ? draft.venetianColorCombo : undefined
          }
          onChangeVenetianColorCombo={
            isVenetianMode
              ? (combo) => onChangeDraft({ venetianColorCombo: combo })
              : undefined
          }
          fabricColorOverride={draft.customFabricColor}
          onChangeFabricColor={(hex) => onChangeDraft({ customFabricColor: hex })}
        />
      </div>

      {/* 5. Detail Unit */}
      <section
        id="detail-unit-section"
        className="bg-white border border-[#E2E5EC] rounded-lg p-4 sm:p-5 space-y-5"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-[#141921]">
            Detail Unit
          </h2>
          {isMultiUnit && (
            <span className="text-xs font-medium text-[#1E5C53]">
              Unit aktif: {draft.unitLabel.trim() || `Unit ${liveRoomEntries.findIndex((e) => e.id === activeUnitId) + 1}`}
            </span>
          )}
        </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="room-name" className="block text-xs font-medium text-[#525B6B]">
                  Nama Ruangan
                </label>
                {existingInCurrentRoom > 0 && activeProject && (
                  <button
                    type="button"
                    onClick={() => onOpenProject(activeProject.id)}
                    className="text-[11px] font-medium text-[#1E5C53] hover:underline"
                  >
                    Sudah ada {existingInCurrentRoom} item di ruangan ini
                  </button>
                )}
              </div>
              <input
                id="room-name"
                type="text"
                list="existing-room-names"
                value={draft.roomName}
                onChange={(e) => onChangeDraft({ roomName: e.target.value })}
                placeholder="Misal: Ruang Tamu Utama"
                className="w-full px-3 py-2.5 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
              />
              {existingRoomNames.length > 0 && (
                <datalist id="existing-room-names">
                  {existingRoomNames.map((name) => (
                    <option key={name} value={name} />
                  ))}
                </datalist>
              )}
            </div>

            {isMultiUnit && (
              <div className="space-y-2 pb-2 border-b border-[#E2E5EC]">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#141921]">
                    Unit di {draft.roomName.trim() || 'Ruangan Ini'} ({liveRoomEntries.length} unit · {totalRoomUnitsCount} set)
                  </span>
                  <span className="text-[11px] text-[#525B6B]">
                    Klik unit untuk ubah kain &amp; aksesoris
                  </span>
                </div>
                <div className="space-y-1.5">
                  {liveRoomEntries.map((entry, idx) => {
                    const isActive = entry.id === activeUnitId;
                    const displayLabel = entry.item.unitLabel?.trim() || `Unit ${idx + 1}`;
                    return (
                      <div
                        key={entry.id}
                        onClick={() => onSwitchRoomUnit(entry.id, currentWindowItem)}
                        className={`p-2.5 rounded-lg border transition-colors cursor-pointer flex items-center gap-2.5 ${
                          isActive
                            ? 'bg-[#F2F7F6] border-[#1E5C53] shadow-2xs'
                            : 'bg-[#FAFBFC] border-[#E2E5EC] hover:border-[#CBD2DC]'
                        }`}
                      >
                        <div
                          className="w-6 h-6 rounded border border-black/15 shrink-0 fabric-weave"
                          style={{ backgroundColor: entry.item.colorHexSnapshot }}
                          aria-hidden="true"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 text-xs">
                            <span
                              className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded shrink-0 ${
                                isActive
                                  ? 'bg-[#1E5C53] text-white'
                                  : 'bg-[#EEF0F4] text-[#525B6B]'
                              }`}
                            >
                              #{idx + 1}
                            </span>
                            <span className="font-semibold text-[#141921] truncate">
                              {displayLabel}
                            </span>
                            <span className="font-mono text-[11px] text-[#525B6B] tabular-nums whitespace-nowrap shrink-0">
                              {entry.item.widthCm > 0 && (entry.draft.useRailMatrix || entry.item.heightCm > 0)
                                ? `${entry.item.widthCm}×${entry.item.heightCm} cm`
                                : 'Belum diisi'}
                              {entry.item.qty > 1 ? ` ×${entry.item.qty}` : ''}
                            </span>
                          </div>
                          <div className="text-[11px] text-[#525B6B] truncate mt-0.5">
                            {entry.item.productNameSnapshot}
                            {entry.item.includeSheer && entry.item.sheerProductNameSnapshot
                              ? ` + ${entry.item.sheerProductNameSnapshot}`
                              : ''}
                          </div>
                        </div>
                        <div className="font-mono text-xs font-semibold text-[#141921] tabular-nums whitespace-nowrap shrink-0">
                          {formatRupiah(entry.item.calc.totalSell)}
                        </div>
                        <div className="flex items-center gap-0.5 shrink-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDuplicateRoomUnit(entry.id, currentWindowItem);
                            }}
                            className="p-1 text-[#525B6B] hover:text-[#141921] hover:bg-white rounded transition-colors"
                            title="Duplikat unit"
                            aria-label="Duplikat unit"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onRemoveRoomUnit(entry.id, currentWindowItem);
                            }}
                            className="p-1 text-[#525B6B] hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Hapus unit ini"
                            aria-label="Hapus unit ini"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-3">
              {isMultiUnit && (
                <div className="text-[11px] font-semibold text-[#1E5C53]">
                  Sedang mengedit:{' '}
                  {draft.unitLabel.trim() ||
                    `Unit ${liveRoomEntries.findIndex((e) => e.id === activeUnitId) + 1}`}{' '}
                  — perubahan ukuran, kain &amp; aksesoris hanya berlaku untuk unit ini.
                </div>
              )}
              <div>
                <label htmlFor="unit-label" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                  Label Unit / Posisi <span className="text-[#8B93A1] font-normal">(opsional)</span>
                </label>
                <input
                  id="unit-label"
                  type="text"
                  value={draft.unitLabel}
                  onChange={(e) => onChangeDraft({ unitLabel: e.target.value })}
                  placeholder="Misal: Jendela Kiri, Pintu Balkon, Jendela Samping"
                  className="w-full px-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label htmlFor="width-cm" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                    Lebar (cm)
                  </label>
                  <NumberInput
                    id="width-cm"
                    min={10}
                    max={1500}
                    value={draft.widthCm}
                    showZero={false}
                    emptyFallback={0}
                    placeholder=""
                    onValueChange={(val) => onChangeDraft({ widthCm: val ?? 0 })}
                    className="w-full px-3 py-2.5 text-base font-mono font-medium tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="height-cm" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                    {isSkylightMode || isAwningMode || (isKanopiMode && draft.kanopiKind === 'lipat')
                      ? 'Panjang / Kedepan (cm)'
                      : 'Tinggi (cm)'}
                  </label>
                  <NumberInput
                    id="height-cm"
                    min={10}
                    max={isSkylightMode ? 1500 : 800}
                    value={draft.heightCm}
                    showZero={false}
                    emptyFallback={0}
                    placeholder=""
                    onValueChange={(val) => onChangeDraft({ heightCm: val ?? 0 })}
                    className="w-full px-3 py-2.5 text-base font-mono font-medium tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="qty-unit" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                    Jumlah (unit)
                  </label>
                  <NumberInput
                    id="qty-unit"
                    integer
                    min={1}
                    max={100}
                    value={draft.qty}
                    emptyFallback={1}
                    onValueChange={(val) => onChangeDraft({ qty: val ?? 0 })}
                    className="w-full px-3 py-2.5 text-base font-mono font-medium tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
                Tipe Pemasangan
              </span>
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#EEF0F4] rounded-lg">
                <button
                  type="button"
                  onClick={() => onChangeDraft({ mountType: 'outside' })}
                  className={`py-2 px-3 text-xs font-medium rounded-md transition-colors ${
                    draft.mountType === 'outside'
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Luar Kusen (Outside Mount)
                </button>
                <button
                  type="button"
                  onClick={() => onChangeDraft({ mountType: 'inside' })}
                  className={`py-2 px-3 text-xs font-medium rounded-md transition-colors ${
                    draft.mountType === 'inside'
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Dalam Kusen (Inside Mount)
                </button>
              </div>
            </div>

          {/* Pilihan Kain / Jenis Blinds (inside Detail Unit) */}
          <div className="pt-5 border-t border-[#E2E5EC] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <h3 className="text-sm font-semibold text-[#141921]">
                Pilihan Kain / Jenis Blinds
              </h3>

              <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-lg w-fit overflow-x-auto max-w-full">
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      isRollerOutdoor: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: false,
                      useJipprollMatrix: false,
                      useHnhMatrix: false,
                      useAwningMatrix: false,
                      useKanopiMatrix: false,
                      useRomanMatrix: false,
                      useRailMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    !isAnyMatrixMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Gorden Kain
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: true,
                      isRollerOutdoor: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: false,
                      useJipprollMatrix: false,
                      useHnhMatrix: false,
                      useAwningMatrix: false,
                      useKanopiMatrix: false,
                      useRomanMatrix: false,
                      useRailMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isRollerMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Roller
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: true,
                      isRollerOutdoor: true,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: false,
                      useJipprollMatrix: false,
                      useHnhMatrix: false,
                      useAwningMatrix: false,
                      useKanopiMatrix: false,
                      useRomanMatrix: false,
                      useRailMatrix: false,
                      rollerRowId: isSergeFerrariRow(selectedRollerRow)
                        ? selectedRollerRow.id
                        : 'sp-uv-s86',
                      rollerSystemId: OUTDOOR_ROLLER_SYSTEM_IDS.includes(draft.rollerSystemId)
                        ? draft.rollerSystemId
                        : 'jumbo',
                      monsoonWireId: draft.monsoonWireId === 'none' ? 'ss_2.0' : draft.monsoonWireId,
                      monsoonAnchorId:
                        draft.monsoonAnchorId === 'none' ? 'span_6' : draft.monsoonAnchorId,
                      monsoonIncludeSikuL: true,
                      monsoonIncludeHandCrankUnit:
                        draft.rollerOutdoorOperation === 'manual_crank'
                          ? true
                          : draft.monsoonIncludeHandCrankUnit,
                      monsoonHandCrankStick:
                        draft.rollerOutdoorOperation === 'manual_crank' &&
                        draft.monsoonHandCrankStick === 'none'
                          ? '1.5m'
                          : draft.monsoonHandCrankStick,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isRollerOutdoorMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Roller Outdoor
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      isRollerOutdoor: false,
                      useVerticalMatrix: true,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: false,
                      useJipprollMatrix: false,
                      useHnhMatrix: false,
                      useAwningMatrix: false,
                      useKanopiMatrix: false,
                      useRomanMatrix: false,
                      useRailMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isVerticalMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Vertical
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      isRollerOutdoor: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: true,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: false,
                      useJipprollMatrix: false,
                      useHnhMatrix: false,
                      useAwningMatrix: false,
                      useKanopiMatrix: false,
                      useRomanMatrix: false,
                      useRailMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isVenetianMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Venetian
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      isRollerOutdoor: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: true,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: false,
                      useJipprollMatrix: false,
                      useHnhMatrix: false,
                      useAwningMatrix: false,
                      useKanopiMatrix: false,
                      useRomanMatrix: false,
                      useRailMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isWoodenMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Wooden
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      isRollerOutdoor: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: true,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: false,
                      useJipprollMatrix: false,
                      useHnhMatrix: false,
                      useAwningMatrix: false,
                      useKanopiMatrix: false,
                      useRomanMatrix: false,
                      useRailMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isZebraMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Zebra
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      isRollerOutdoor: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: true,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: false,
                      useJipprollMatrix: false,
                      useHnhMatrix: false,
                      useAwningMatrix: false,
                      useKanopiMatrix: false,
                      useRomanMatrix: false,
                      useRailMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isMonsoonMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Monsoon
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      isRollerOutdoor: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: true,
                      useSkylightMatrix: false,
                      useJipprollMatrix: false,
                      useHnhMatrix: false,
                      useAwningMatrix: false,
                      useKanopiMatrix: false,
                      useRomanMatrix: false,
                      useRailMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isPvcStripMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  PVC Strip
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      isRollerOutdoor: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: true,
                      useJipprollMatrix: false,
                      useHnhMatrix: false,
                      useAwningMatrix: false,
                      useKanopiMatrix: false,
                      useRomanMatrix: false,
                      useRailMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isSkylightMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Skylight
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      isRollerOutdoor: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: false,
                      useJipprollMatrix: true,
                      useHnhMatrix: false,
                      useAwningMatrix: false,
                      useKanopiMatrix: false,
                      useRomanMatrix: false,
                      useRailMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isJipprollMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Jipproll
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      isRollerOutdoor: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: false,
                      useJipprollMatrix: false,
                      useHnhMatrix: true,
                      useAwningMatrix: false,
                      useKanopiMatrix: false,
                      useRomanMatrix: false,
                      useRailMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isHnhMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  H&amp;H
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      isRollerOutdoor: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: false,
                      useJipprollMatrix: false,
                      useHnhMatrix: false,
                      useAwningMatrix: true,
                      useKanopiMatrix: false,
                      useRomanMatrix: false,
                      useRailMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isAwningMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Awning
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      isRollerOutdoor: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: false,
                      useJipprollMatrix: false,
                      useHnhMatrix: false,
                      useAwningMatrix: false,
                      useKanopiMatrix: true,
                      useRomanMatrix: false,
                      useRailMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isKanopiMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Kanopi
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      isRollerOutdoor: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: false,
                      useJipprollMatrix: false,
                      useHnhMatrix: false,
                      useAwningMatrix: false,
                      useKanopiMatrix: false,
                      useRomanMatrix: true,
                      useRailMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isRomanMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Roman
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      isRollerOutdoor: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      usePvcStripMatrix: false,
                      useSkylightMatrix: false,
                      useJipprollMatrix: false,
                      useHnhMatrix: false,
                      useAwningMatrix: false,
                      useKanopiMatrix: false,
                      useRomanMatrix: false,
                      useRailMatrix: true,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isRailMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Rel / Rail
                </button>
              </div>
            </div>

            {isRollerMode ? (
              <div className="space-y-4">
                {/* Quick fabric code search */}
                <div className="relative">
                  <Search className="w-4 h-4 text-[#525B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={matrixSearch}
                    onChange={(e) => setMatrixSearch(e.target.value)}
                    placeholder="Cari kode kain SharpPoint (misal: 6011, 2600, ECO, S86)..."
                    className="w-full pl-9 pr-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Fabric Row Picker */}
                <div>
                  <label
                    htmlFor="sp-row-select"
                    className="block text-xs font-medium text-[#525B6B] mb-1.5"
                  >
                    Seri &amp; Baris Bahan ({filteredRollerRows.length})
                  </label>
                  <select
                    id="sp-row-select"
                    value={selectedRollerRow.id}
                    onChange={(e) => {
                      const row = getRollerMatrixRow(e.target.value);
                      onChangeDraft({
                        rollerRowId: row.id,
                        rollerFabricCode: row.codes[0] || '',
                        customFabricColor: null,
                      });
                    }}
                    className="w-full px-3 py-2.5 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                  >
                    {filteredRollerRows.map((row) => (
                      <option key={row.id} value={row.id}>
                        {row.series} — {row.label}
                      </option>
                    ))}
                  </select>

                  {/* Select exact code inside the chosen row */}
                  {selectedRollerRow.codes.length > 1 && (
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] text-[#525B6B] mr-1">Kode kain:</span>
                      {selectedRollerRow.codes.map((code) => {
                        const active = (draft.rollerFabricCode || selectedRollerRow.codes[0]) === code;
                        return (
                          <button
                            key={code}
                            type="button"
                            onClick={() => onChangeDraft({ rollerFabricCode: code })}
                            className={`px-2.5 py-1 text-[11px] font-mono font-medium rounded border transition-colors ${
                              active
                                ? 'border-[#1E5C53] bg-[#1E5C53] text-white'
                                : 'border-[#D4D8E1] text-[#334155] hover:border-[#1E5C53]'
                            }`}
                          >
                            {code}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* System Selector Grid */}
                <div>
                  <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
                    Pilih Sistem / Mekanisme Roller
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {SHARPPOINT_SYSTEMS.map((sys) => {
                      const active = sys.id === draft.rollerSystemId;
                      const sellUnit = applyDiscount(
                        selectedRollerRow.prices[sys.id],
                        settings.rollerClientDiscountPct
                      );
                      const unitTag =
                        selectedRollerRow.isSystemOnly && sys.id === 'windproof'
                          ? '/mL'
                          : selectedRollerRow.isSystemOnly && sys.id === 'fabric_only'
                          ? '/mT'
                          : '/m²';
                      return (
                        <button
                          key={sys.id}
                          type="button"
                          onClick={() => onChangeDraft({ rollerSystemId: sys.id })}
                          className={`p-2.5 rounded-lg border text-left transition-all ${
                            active
                              ? 'border-[#1E5C53] bg-[#1E5C53]/[0.05]'
                              : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-semibold text-[#141921] truncate">
                              {sys.shortName}
                            </span>
                            {active && <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />}
                          </div>
                          <div className="font-mono text-[11px] font-medium text-[#141921] tabular-nums mt-0.5">
                            {formatRupiah(sellUnit)}
                            <span className="text-[#525B6B] font-normal">{unitTag}</span>
                          </div>
                          <div className="text-[10px] font-mono text-[#525B6B] mt-0.5">
                            {sys.maxWidthCm && sys.maxHeightCm
                              ? `Maks ${sys.maxWidthCm}×${sys.maxHeightCm} cm`
                              : `Tube ${sys.tubeSpec}`}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Dimension Limit Warnings */}
                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1.5 text-xs text-amber-900">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        {calc.warnings.map((msg, i) => (
                          <div key={i}>{msg}</div>
                        ))}
                      </div>
                    </div>
                    {calc.recommendedSystemId && (
                      <div className="pl-6 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            onChangeDraft({ rollerSystemId: calc.recommendedSystemId! })
                          }
                          className="px-3 py-1 text-xs font-semibold text-amber-950 bg-amber-200/80 hover:bg-amber-300 rounded-md transition-colors"
                        >
                          Ganti otomatis ke {getRollerSystem(calc.recommendedSystemId).shortName}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : isRollerOutdoorMode ? (
              <div className="space-y-4">
                {/* Recommendation Note */}
                <div className="p-3 rounded-lg bg-[#F0F7F6] border border-[#C6E2DE] text-xs text-[#1D3B37] space-y-0.5">
                  <div className="font-semibold text-[#1E5C53]">
                    Rekomendasi: Kain Seri Serge Ferrari + Komponen Outdoor (Hal. 3)
                  </div>
                  <p className="text-[11px] text-[#355A55]">
                    Gunakan kain mesh <strong>Serge Ferrari</strong> (tahan UV, cuaca &amp; tampias hujan) beserta kawat sling stainless dan angkur agar unit stabil saat tertiup angin.
                  </p>
                </div>

                {/* Fabric Picker (Serge Ferrari default) */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-medium text-[#525B6B]">
                      Pilih Kain Outdoor (Serge Ferrari)
                    </span>
                    <label className="inline-flex items-center gap-1.5 text-[11px] text-[#525B6B] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showSemiOutdoor}
                        onChange={(e) => setShowSemiOutdoor(e.target.checked)}
                        className="accent-[#1E5C53] w-3.5 h-3.5"
                      />
                      <span>Tampilkan Semi Outdoor</span>
                    </label>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {getOutdoorRollerRows(showSemiOutdoor).map((row) => {
                      const active = selectedRollerRow.id === row.id;
                      const isFerrari = isSergeFerrariRow(row);
                      return (
                        <button
                          key={row.id}
                          type="button"
                          onClick={() =>
                            onChangeDraft({
                              rollerRowId: row.id,
                              rollerFabricCode: row.codes[0] || '',
                              customFabricColor: null,
                            })
                          }
                          className={`p-2.5 rounded-lg border text-left transition-all flex items-center gap-2.5 ${
                            active
                              ? 'border-[#1E5C53] bg-[#1E5C53]/[0.04]'
                              : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                          }`}
                        >
                          <span
                            className="w-6 h-6 rounded border border-black/15 shrink-0"
                            style={{ backgroundColor: row.colorHex }}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-xs font-semibold text-[#141921] truncate">
                                {row.label}
                              </span>
                              {active && <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />}
                            </div>
                            <div className="text-[11px] text-[#525B6B] flex items-center gap-1.5">
                              <span>{row.opacityLevel}</span>
                              {isFerrari && (
                                <span className="text-[10px] font-medium text-[#1E5C53]">
                                  · Rekomendasi
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] font-mono font-medium text-[#141921] tabular-nums">
                              {formatRupiah(
                                applyDiscount(
                                  row.prices[draft.rollerSystemId],
                                  settings.rollerClientDiscountPct
                                )
                              )}
                              /m²
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* System Picker */}
                <div>
                  <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
                    Pilih Sistem Roller Outdoor
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {OUTDOOR_ROLLER_SYSTEM_IDS.map((sysId) => {
                      const sys = getRollerSystem(sysId);
                      const active = draft.rollerSystemId === sysId;
                      return (
                        <button
                          key={sysId}
                          type="button"
                          onClick={() => onChangeDraft({ rollerSystemId: sysId })}
                          className={`p-2.5 rounded-lg border text-left transition-all ${
                            active
                              ? 'border-[#1E5C53] bg-[#1E5C53]/[0.04]'
                              : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                          }`}
                        >
                          <div className="text-xs font-semibold text-[#141921]">{sys.shortName}</div>
                          <div className="text-[10px] text-[#525B6B]">
                            Tube {sys.tubeSpec}
                            {sys.maxWidthCm ? ` · maks ${sys.maxWidthCm}cm` : ''}
                          </div>
                          <div className="text-[11px] font-mono font-medium text-[#1E5C53] tabular-nums mt-0.5">
                            {formatRupiah(
                              applyDiscount(
                                selectedRollerRow.prices[sysId],
                                settings.rollerClientDiscountPct
                              )
                            )}
                            /m²
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Page 3 Outdoor Components */}
                {(() => {
                  const hM = Math.max(0.5, (Number(draft.heightCm) || 200) / 100);
                  const qty = Math.max(1, Math.floor(Number(draft.qty) || 1));
                  const wireMeters = Math.round(2 * hM * qty * 100) / 100;
                  const anchorQty = 2 * qty;
                  const sikuQty = 4 * qty;
                  return (
                    <div className="p-3.5 rounded-lg bg-[#FAFBFC] border border-[#E2E5EC] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#141921]">
                          Komponen Outdoor — Kawat Sling &amp; Pengunci (Hal. 3)
                        </span>
                        <span className="text-[11px] font-mono text-[#525B6B]">
                          2 jalur × {formatNumber(hM, 2)} m = {formatNumber(wireMeters, 1)} m¹
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                            Wire / Kawat Sling Stainless
                          </label>
                          <select
                            value={draft.monsoonWireId}
                            onChange={(e) =>
                              onChangeDraft({ monsoonWireId: e.target.value as MonsoonWireId })
                            }
                            className="w-full px-2.5 py-2 text-xs bg-white border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                          >
                            {MONSOON_WIRES.map((w) => (
                              <option key={w.id} value={w.id}>
                                {w.label}
                                {w.pricePerMeter > 0
                                  ? ` (${formatRupiah(
                                      applyDiscount(
                                        w.pricePerMeter,
                                        settings.rollerClientDiscountPct
                                      )
                                    )}/m¹)`
                                  : ''}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                            Angkur / Penegang Sling ({anchorQty} pcs)
                          </label>
                          <select
                            value={draft.monsoonAnchorId}
                            onChange={(e) =>
                              onChangeDraft({ monsoonAnchorId: e.target.value as MonsoonAnchorId })
                            }
                            className="w-full px-2.5 py-2 text-xs bg-white border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                          >
                            {MONSOON_ANCHORS.map((a) => (
                              <option key={a.id} value={a.id}>
                                {a.label}
                                {a.pricePerLine > 0
                                  ? ` (${formatRupiah(
                                      applyDiscount(
                                        a.pricePerLine,
                                        settings.rollerClientDiscountPct
                                      )
                                    )}/jalur)`
                                  : ''}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] bg-white cursor-pointer">
                          <input
                            type="checkbox"
                            checked={draft.monsoonIncludeSikuL}
                            onChange={(e) =>
                              onChangeDraft({ monsoonIncludeSikuL: e.target.checked })
                            }
                            className="mt-0.5 accent-[#1E5C53] w-3.5 h-3.5"
                          />
                          <div className="text-[11px]">
                            <div className="font-semibold text-[#141921]">
                              Siku &ldquo;L&rdquo; SS ({sikuQty} pcs)
                            </div>
                            <div className="text-[#525B6B] font-mono">
                              +
                              {formatRupiah(
                                applyDiscount(
                                  MONSOON_ADDONS.sikuLStainlessPerPcs,
                                  settings.rollerClientDiscountPct
                                )
                              )}
                              /pcs
                            </div>
                          </div>
                        </label>

                        <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] bg-white cursor-pointer">
                          <input
                            type="checkbox"
                            checked={draft.monsoonIncludeBracketIdler}
                            onChange={(e) =>
                              onChangeDraft({ monsoonIncludeBracketIdler: e.target.checked })
                            }
                            className="mt-0.5 accent-[#1E5C53] w-3.5 h-3.5"
                          />
                          <div className="text-[11px]">
                            <div className="font-semibold text-[#141921]">Bracket &amp; Idler 65mm</div>
                            <div className="text-[#525B6B] font-mono">
                              +
                              {formatRupiah(
                                applyDiscount(
                                  MONSOON_ADDONS.mountBracketPerPcs +
                                    MONSOON_ADDONS.bracketIdlerPerPcs +
                                    MONSOON_ADDONS.idlerTube65PerPcs,
                                  settings.rollerClientDiscountPct
                                )
                              )}
                              /set
                            </div>
                          </div>
                        </label>

                        <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] bg-white cursor-pointer">
                          <input
                            type="checkbox"
                            checked={draft.monsoonIncludeCarabiner}
                            onChange={(e) =>
                              onChangeDraft({ monsoonIncludeCarabiner: e.target.checked })
                            }
                            className="mt-0.5 accent-[#1E5C53] w-3.5 h-3.5"
                          />
                          <div className="text-[11px]">
                            <div className="font-semibold text-[#141921]">
                              Carabiner + Ring D ({anchorQty} psg)
                            </div>
                            <div className="text-[#525B6B] font-mono">
                              +
                              {formatRupiah(
                                applyDiscount(
                                  MONSOON_ADDONS.carabinerHookPerPcs + MONSOON_ADDONS.ringDPerPcs,
                                  settings.rollerClientDiscountPct
                                )
                              )}
                              /psg
                            </div>
                          </div>
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                            Bottom &amp; Side Guide Outdoor
                          </label>
                          <select
                            value={draft.monsoonBottomGuideId}
                            onChange={(e) =>
                              onChangeDraft({
                                monsoonBottomGuideId: e.target.value as MonsoonBottomGuideId,
                              })
                            }
                            className="w-full px-2.5 py-2 text-xs bg-white border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                          >
                            {MONSOON_BOTTOM_GUIDES.map((g) => (
                              <option key={g.id} value={g.id}>
                                {g.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                            Upgrade Tube Outdoor (opsional)
                          </label>
                          <select
                            value={draft.monsoonTubeId}
                            onChange={(e) =>
                              onChangeDraft({ monsoonTubeId: e.target.value as MonsoonTubeId })
                            }
                            className="w-full px-2.5 py-2 text-xs bg-white border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                          >
                            {MONSOON_TUBES.map((t) => (
                              <option key={t.id} value={t.id}>
                                {t.label}
                                {t.pricePerMeter > 0
                                  ? ` (${formatRupiah(
                                      applyDiscount(
                                        t.pricePerMeter,
                                        settings.rollerClientDiscountPct
                                      )
                                    )}/m¹)`
                                  : ''}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Operation Mode: Manual (Hand Crank Hal. 3) vs Motorized System (Motor + Remote) */}
                      <div className="pt-2 border-t border-[#E2E5EC] space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-[#141921]">
                            Sistem Pengoperasian Roller Outdoor
                          </span>
                          <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                            {(
                              [
                                { id: 'manual_crank', label: 'Manual · Hand Crank' },
                                { id: 'motorized', label: 'Motorized · Remote' },
                              ] as { id: RollerOutdoorOperation; label: string }[]
                            ).map((op) => (
                              <button
                                key={op.id}
                                type="button"
                                onClick={() =>
                                  onChangeDraft({
                                    rollerOutdoorOperation: op.id,
                                    ...(op.id === 'manual_crank'
                                      ? {
                                          monsoonIncludeHandCrankUnit: true,
                                          monsoonHandCrankStick:
                                            draft.monsoonHandCrankStick === 'none'
                                              ? '1.5m'
                                              : draft.monsoonHandCrankStick,
                                        }
                                      : {}),
                                  })
                                }
                                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                                  draft.rollerOutdoorOperation === op.id
                                    ? 'bg-white text-[#141921] shadow-xs'
                                    : 'text-[#525B6B] hover:text-[#141921]'
                                }`}
                              >
                                {op.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {draft.rollerOutdoorOperation === 'manual_crank' ? (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <label className="flex items-center gap-2 p-2.5 rounded-lg border border-[#E2E5EC] bg-white cursor-pointer text-[11px]">
                              <input
                                type="checkbox"
                                checked={draft.monsoonIncludeHandCrankUnit}
                                onChange={(e) =>
                                  onChangeDraft({ monsoonIncludeHandCrankUnit: e.target.checked })
                                }
                                className="accent-[#1E5C53] w-3.5 h-3.5"
                              />
                              <span className="font-semibold text-[#141921]">
                                Hand Crank Control Unit
                              </span>
                              <span className="text-[#525B6B] font-mono ml-auto">
                                +
                                {formatRupiah(
                                  applyDiscount(
                                    MONSOON_ADDONS.handCrankControlUnit,
                                    settings.rollerClientDiscountPct
                                  )
                                )}
                              </span>
                            </label>

                            <select
                              value={draft.monsoonHandCrankStick}
                              onChange={(e) =>
                                onChangeDraft({
                                  monsoonHandCrankStick: e.target.value as MonsoonHandCrankStickId,
                                })
                              }
                              aria-label="Tongkat Hand Crank"
                              className="w-full px-2.5 py-2 text-xs bg-white border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                            >
                              {MONSOON_HAND_CRANK_STICKS.map((s) => (
                                <option key={s.id} value={s.id}>
                                  {s.label}
                                  {s.pricePerPcs > 0
                                    ? ` (${formatRupiah(
                                        applyDiscount(
                                          s.pricePerPcs,
                                          settings.rollerClientDiscountPct
                                        )
                                      )})`
                                    : ''}
                                </option>
                              ))}
                            </select>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {ROLLER_OUTDOOR_MOTOR_OPTIONS.map((m) => {
                                const active = draft.rollerOutdoorMotorOption === m.id;
                                return (
                                  <button
                                    key={m.id}
                                    type="button"
                                    onClick={() =>
                                      onChangeDraft({ rollerOutdoorMotorOption: m.id })
                                    }
                                    className={`p-2.5 rounded-lg border text-left transition-all ${
                                      active
                                        ? 'border-[#1E5C53] bg-[#1E5C53]/[0.04]'
                                        : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-1">
                                      <span className="text-xs font-semibold text-[#141921]">
                                        {m.label}
                                      </span>
                                      {active && (
                                        <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />
                                      )}
                                    </div>
                                    <div className="text-[10px] text-[#525B6B] mt-0.5">
                                      {m.note}
                                    </div>
                                    <div className="text-[11px] font-mono font-semibold text-[#1E5C53] tabular-nums mt-1">
                                      +
                                      {formatRupiah(
                                        applyDiscount(
                                          m.pricePerUnit,
                                          settings.rollerMotorizedClientDiscountPct
                                        )
                                      )}
                                      /unit
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                            <label className="flex items-center gap-2 p-2.5 rounded-lg border border-[#E2E5EC] bg-white cursor-pointer text-[11px]">
                              <input
                                type="checkbox"
                                checked={draft.rollerOutdoorIncludeMotorInstall}
                                onChange={(e) =>
                                  onChangeDraft({
                                    rollerOutdoorIncludeMotorInstall: e.target.checked,
                                  })
                                }
                                className="accent-[#1E5C53] w-3.5 h-3.5"
                              />
                              <span className="font-semibold text-[#141921]">
                                Biaya Pemasangan Motorized System
                              </span>
                              <span className="text-[#525B6B] font-mono ml-auto">
                                +{formatRupiah(ROLLER_OUTDOOR_MOTOR_INSTALL_NETTO)}/set (netto)
                              </span>
                            </label>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()}

                {/* Roller Outdoor Warnings */}
                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {calc.warnings.map((msg, i) => (
                        <div key={i}>{msg}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : isVerticalMode ? (
              <div className="space-y-4">
                {/* Quick fabric code search */}
                <div className="relative">
                  <Search className="w-4 h-4 text-[#525B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={verticalSearch}
                    onChange={(e) => setVerticalSearch(e.target.value)}
                    placeholder="Cari kode kain Vertical (misal: 6011, 2600, ECO, S86)..."
                    className="w-full pl-9 pr-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Fabric Row Picker */}
                <div>
                  <label
                    htmlFor="sv-row-select"
                    className="block text-xs font-medium text-[#525B6B] mb-1.5"
                  >
                    Seri &amp; Baris Bahan ({filteredVerticalRows.length})
                  </label>
                  <select
                    id="sv-row-select"
                    value={selectedVerticalRow.id}
                    onChange={(e) => {
                      const row = getVerticalMatrixRow(e.target.value);
                      onChangeDraft({
                        verticalRowId: row.id,
                        verticalFabricCode: row.codes[0] || '',
                        verticalSystemId:
                          row.isSystemOnly && draft.verticalSystemId === 'fabric_only'
                            ? 'box_og'
                            : draft.verticalSystemId,
                        customFabricColor: null,
                      });
                    }}
                    className="w-full px-3 py-2.5 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                  >
                    {filteredVerticalRows.map((row) => (
                      <option key={row.id} value={row.id}>
                        {row.series} — {row.label}
                      </option>
                    ))}
                  </select>

                  {selectedVerticalRow.codes.length > 1 && (
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] text-[#525B6B] mr-1">Kode kain:</span>
                      {selectedVerticalRow.codes.map((code) => {
                        const active =
                          (draft.verticalFabricCode || selectedVerticalRow.codes[0]) === code;
                        return (
                          <button
                            key={code}
                            type="button"
                            onClick={() => onChangeDraft({ verticalFabricCode: code })}
                            className={`px-2.5 py-1 text-[11px] font-mono font-medium rounded border transition-colors ${
                              active
                                ? 'border-[#1E5C53] bg-[#1E5C53] text-white'
                                : 'border-[#D4D8E1] text-[#334155] hover:border-[#1E5C53]'
                            }`}
                          >
                            {code}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* System Selector Grid */}
                <div>
                  <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
                    Pilih Sistem Box / Fabric Only
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {VERTICAL_SYSTEMS.map((sys) => {
                      const disabled = Boolean(
                        selectedVerticalRow.isSystemOnly && sys.id === 'fabric_only'
                      );
                      const active = !disabled && sys.id === draft.verticalSystemId;
                      let rawPrice = selectedVerticalRow.prices[sys.id];
                      if (
                        !selectedVerticalRow.isSystemOnly &&
                        sys.id === 'fabric_only' &&
                        draft.verticalSlatSize === '90mm'
                      ) {
                        rawPrice = Math.round(
                          rawPrice * (1 + VERTICAL_ADDONS.slat90MarkupPct / 100)
                        );
                      }
                      const sellUnit = applyDiscount(rawPrice, settings.rollerClientDiscountPct);
                      const unitTag = selectedVerticalRow.isSystemOnly
                        ? '/mL'
                        : sys.id === 'fabric_only'
                        ? '/mT'
                        : '/m²';
                      return (
                        <button
                          key={sys.id}
                          type="button"
                          disabled={disabled}
                          onClick={() => onChangeDraft({ verticalSystemId: sys.id })}
                          className={`p-2.5 rounded-lg border text-left transition-all ${
                            disabled
                              ? 'border-[#E2E5EC] bg-[#F7F8FA] opacity-50 cursor-not-allowed'
                              : active
                              ? 'border-[#1E5C53] bg-[#1E5C53]/[0.05]'
                              : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-semibold text-[#141921] truncate">
                              {sys.shortName}
                            </span>
                            {active && <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />}
                          </div>
                          <div className="font-mono text-[11px] font-medium text-[#141921] tabular-nums mt-0.5">
                            {disabled ? (
                              <span className="text-[#525B6B]">Tidak tersedia</span>
                            ) : (
                              <>
                                {formatRupiah(sellUnit)}
                                <span className="text-[#525B6B] font-normal">{unitTag}</span>
                              </>
                            )}
                          </div>
                          <div className="text-[10px] text-[#525B6B] mt-0.5 truncate">
                            {sys.note}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Slat Width Toggle */}
                {!selectedVerticalRow.isSystemOnly && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-[#E2E5EC]">
                    <div>
                      <span className="block text-xs font-medium text-[#141921]">
                        Ukuran Daun (Slat)
                      </span>
                      <span className="text-[11px] text-[#525B6B]">
                        Fabric Only 90mm +{VERTICAL_ADDONS.slat90MarkupPct}% · Rel lengkung wajib 90mm
                      </span>
                    </div>
                    <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-lg w-fit shrink-0">
                      {(['127mm', '90mm'] as VerticalSlatSize[]).map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => onChangeDraft({ verticalSlatSize: size })}
                          className={`px-3 py-1 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap ${
                            draft.verticalSlatSize === size
                              ? 'bg-white text-[#141921] shadow-xs'
                              : 'text-[#525B6B] hover:text-[#141921]'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add-ons & Motorized Options (Complete Set only) */}
                {!selectedVerticalRow.isSystemOnly && draft.verticalSystemId !== 'fabric_only' && (
                  <div className="pt-3 border-t border-[#E2E5EC] space-y-3">
                    <span className="block text-xs font-medium text-[#525B6B]">
                      Opsi Tambahan &amp; Rel Khusus (Komplit Set)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
                        <input
                          type="checkbox"
                          checked={draft.verticalWandControl}
                          onChange={(e) =>
                            onChangeDraft({ verticalWandControl: e.target.checked })
                          }
                          className="mt-0.5 accent-[#1E5C53] w-4 h-4 shrink-0"
                        />
                        <span className="text-[11px] leading-snug">
                          <span className="font-semibold text-[#141921] block">Wand Control</span>
                          <span className="text-[#525B6B] font-mono tabular-nums">
                            +{formatRupiah(
                              applyDiscount(
                                VERTICAL_ADDONS.wandControlPerSet,
                                settings.rollerClientDiscountPct
                              )
                            )}
                            /set
                          </span>
                        </span>
                      </label>

                      <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
                        <input
                          type="checkbox"
                          checked={draft.verticalSloped}
                          onChange={(e) => onChangeDraft({ verticalSloped: e.target.checked })}
                          className="mt-0.5 accent-[#1E5C53] w-4 h-4 shrink-0"
                        />
                        <span className="text-[11px] leading-snug">
                          <span className="font-semibold text-[#141921] block">Bidang Miring</span>
                          <span className="text-[#525B6B] font-mono tabular-nums">
                            +{formatRupiah(
                              applyDiscount(
                                VERTICAL_ADDONS.slopedPerMeterWidth,
                                settings.rollerClientDiscountPct
                              )
                            )}
                            /m¹
                          </span>
                        </span>
                      </label>

                      <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
                        <input
                          type="checkbox"
                          checked={draft.verticalCurved}
                          onChange={(e) => onChangeDraft({ verticalCurved: e.target.checked })}
                          className="mt-0.5 accent-[#1E5C53] w-4 h-4 shrink-0"
                        />
                        <span className="text-[11px] leading-snug">
                          <span className="font-semibold text-[#141921] block">Rel Lengkung</span>
                          <span className="text-[#525B6B] font-mono tabular-nums">
                            +{formatRupiah(
                              applyDiscount(
                                VERTICAL_ADDONS.curvedTrackPerMeterWidth,
                                settings.rollerClientDiscountPct
                              )
                            )}
                            /m¹
                          </span>
                        </span>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-end">
                      <div>
                        <label
                          htmlFor="sv-motor-select"
                          className="block text-[11px] font-medium text-[#525B6B] mb-1"
                        >
                          Sistem Motorized (opsional)
                        </label>
                        <select
                          id="sv-motor-select"
                          value={draft.verticalMotorOption}
                          onChange={(e) => {
                            const val = e.target.value as VerticalMotorOption;
                            onChangeDraft({
                              verticalMotorOption: val,
                              verticalAddRemote: val === 'none' ? false : draft.verticalAddRemote,
                            });
                          }}
                          className="w-full px-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                        >
                          <option value="none">Manual (Tanpa Motor)</option>
                          <option value="novo_rts">
                            Track + Motor Novo Q1-3E RTS (+
                            {formatRupiah(
                              applyDiscount(
                                VERTICAL_ADDONS.motorNovoRts,
                                settings.rollerMotorizedClientDiscountPct
                              )
                            )}
                            )
                          </option>
                          <option value="novo_tuya">
                            Track + Motor Novo Q1-3E RTS + TUYA (+
                            {formatRupiah(
                              applyDiscount(
                                VERTICAL_ADDONS.motorNovoTuya,
                                settings.rollerMotorizedClientDiscountPct
                              )
                            )}
                            )
                          </option>
                        </select>
                      </div>

                      {draft.verticalMotorOption !== 'none' && (
                        <label className="flex items-center gap-2 p-2 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC] h-[38px]">
                          <input
                            type="checkbox"
                            checked={draft.verticalAddRemote}
                            onChange={(e) =>
                              onChangeDraft({ verticalAddRemote: e.target.checked })
                            }
                            className="accent-[#1E5C53] w-4 h-4 shrink-0"
                          />
                          <span className="text-[11px] text-[#141921] truncate">
                            Remote A13 6 Ch (+
                            <span className="font-mono tabular-nums">
                              {formatRupiah(
                                applyDiscount(
                                  VERTICAL_ADDONS.remoteA13,
                                  settings.rollerMotorizedClientDiscountPct
                                )
                              )}
                            </span>
                            )
                          </span>
                        </label>
                      )}
                    </div>
                  </div>
                )}

                {/* Vertical Brochure Rule Warnings */}
                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1.5 text-xs text-amber-900">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        {calc.warnings.map((msg, i) => (
                          <div key={i}>{msg}</div>
                        ))}
                      </div>
                    </div>
                    {draft.verticalCurved && draft.verticalSlatSize !== '90mm' && (
                      <div className="pl-6 pt-1">
                        <button
                          type="button"
                          onClick={() => onChangeDraft({ verticalSlatSize: '90mm' })}
                          className="px-3 py-1 text-xs font-semibold text-amber-950 bg-amber-200/80 hover:bg-amber-300 rounded-md transition-colors"
                        >
                          Ubah otomatis ke daun 90mm
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : isVenetianMode ? (
              <div className="space-y-4">
                {/* 6 Venetian Systems / Groups */}
                <div>
                  <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
                    Model &amp; Sistem Venetian SharpPoint
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {VENETIAN_GROUPS.map((grp) => {
                      const active = selectedVenetianVariant.groupId === grp.id;
                      const firstVar = SHARPPOINT_VENETIAN_VARIANTS.find(
                        (v) => v.groupId === grp.id
                      );
                      return (
                        <button
                          key={grp.id}
                          type="button"
                          onClick={() => {
                            if (firstVar) {
                              onChangeDraft({
                                venetianVariantId: firstVar.id,
                                customFabricColor: null,
                              });
                            }
                          }}
                          className={`p-2.5 rounded-lg border text-left transition-all ${
                            active
                              ? 'border-[#1E5C53] bg-[#1E5C53]/[0.05]'
                              : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-semibold text-[#141921] truncate">
                              {grp.shortName}
                              {grp.isNew && (
                                <span className="ml-1.5 text-[10px] font-semibold text-[#1E5C53] uppercase">
                                  Baru
                                </span>
                              )}
                            </span>
                            {active && <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />}
                          </div>
                          <div className="text-[10px] text-[#525B6B] mt-0.5 truncate">
                            {grp.note}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Slat Type Selector */}
                <div>
                  <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
                    Pilih Jenis Daun (Slat)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {venetianVariantsInGroup.map((v) => {
                      const active = v.id === selectedVenetianVariant.id;
                      const sellPrice = applyDiscount(
                        v.pricelistPerM2,
                        settings.rollerClientDiscountPct
                      );
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() =>
                            onChangeDraft({
                              venetianVariantId: v.id,
                              customFabricColor: null,
                            })
                          }
                          className={`p-2.5 rounded-lg border text-left transition-all ${
                            active
                              ? 'border-[#1E5C53] bg-[#1E5C53]/[0.05]'
                              : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-semibold text-[#141921] truncate">
                              {v.slatName}
                            </span>
                            {active && <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />}
                          </div>
                          <div className="font-mono text-[11px] font-medium text-[#141921] tabular-nums mt-0.5">
                            {formatRupiah(sellPrice)}
                            <span className="text-[#525B6B] font-normal">/m²</span>
                          </div>
                          <div className="text-[10px] text-[#525B6B] mt-0.5">
                            {v.slatWidthMm} mm · {v.opacityLevel}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Color combination rule #2 */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-[#E2E5EC]">
                  <div>
                    <span className="block text-xs font-medium text-[#141921]">
                      Kombinasi Warna Slat
                    </span>
                    <span className="text-[11px] text-[#525B6B]">
                      3 warna/lebih +{VENETIAN_ADDONS.combo3MarkupPct}% · 5 warna/lebih +
                      {VENETIAN_ADDONS.combo5MarkupPct}%
                    </span>
                  </div>
                  <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-lg w-fit shrink-0">
                    {(
                      [
                        { id: 'standard', label: '1–2 Warna' },
                        { id: 'combo_3', label: '3+ (+10%)' },
                        { id: 'combo_5', label: '5+ (+20%)' },
                      ] as { id: VenetianColorCombo; label: string }[]
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChangeDraft({ venetianColorCombo: opt.id })}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                          draft.venetianColorCombo === opt.id
                            ? 'bg-white text-[#141921] shadow-xs'
                            : 'text-[#525B6B] hover:text-[#141921]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add-ons & Motorized System */}
                <div className="pt-3 border-t border-[#E2E5EC] space-y-3">
                  <span className="block text-xs font-medium text-[#525B6B]">
                    Opsi Tambahan &amp; Motorized (SharpPoint Venetian)
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-[#E2E5EC]">
                      <div className="text-[11px] leading-snug">
                        <span className="font-semibold text-[#141921] block">
                          Bracket Hold-Down
                        </span>
                        <span className="text-[#525B6B] font-mono tabular-nums">
                          {formatRupiah(
                            applyDiscount(
                              VENETIAN_ADDONS.holdDownBracketPerPcs,
                              settings.rollerClientDiscountPct
                            )
                          )}
                          /pcs
                        </span>
                      </div>
                      <NumberInput
                        integer
                        min={0}
                        max={20}
                        value={draft.venetianHoldDownQty}
                        emptyFallback={0}
                        onValueChange={(val) =>
                          onChangeDraft({ venetianHoldDownQty: val ?? 0 })
                        }
                        className="w-16 px-2 py-1.5 text-xs font-mono text-center tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-md focus:border-[#1E5C53] focus:outline-none"
                        aria-label="Jumlah bracket hold-down"
                      />
                    </div>

                    <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
                      <input
                        type="checkbox"
                        checked={draft.venetianSloped}
                        onChange={(e) => onChangeDraft({ venetianSloped: e.target.checked })}
                        className="mt-0.5 accent-[#1E5C53] w-4 h-4 shrink-0"
                      />
                      <span className="text-[11px] leading-snug">
                        <span className="font-semibold text-[#141921] block">
                          Komponen Bidang Miring
                        </span>
                        <span className="text-[#525B6B] font-mono tabular-nums">
                          +{formatRupiah(VENETIAN_ADDONS.slopedComponentPerSetNetto)}/set (netto)
                        </span>
                      </span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-end">
                    <div>
                      <label
                        htmlFor="vn-motor-select"
                        className="block text-[11px] font-medium text-[#525B6B] mb-1"
                      >
                        Box 50mm Motorized + Motor NOVO
                      </label>
                      <select
                        id="vn-motor-select"
                        value={draft.venetianMotorOption}
                        onChange={(e) => {
                          const val = e.target.value as VenetianMotorOption;
                          onChangeDraft({
                            venetianMotorOption: val,
                            venetianIncludeMotorInstall:
                              val === 'none' ? false : draft.venetianIncludeMotorInstall,
                          });
                        }}
                        className="w-full px-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                      >
                        <option value="none">Manual (Tanpa Motor)</option>
                        <option value="novo_wt">
                          K 35-TP 6/28 WT (+
                          {formatRupiah(
                            applyDiscount(
                              VENETIAN_ADDONS.motorNovoWt,
                              settings.rollerMotorizedClientDiscountPct
                            )
                          )}
                          )
                        </option>
                        <option value="novo_tuya">
                          K 35-TP 6/28 TUYA (+
                          {formatRupiah(
                            applyDiscount(
                              VENETIAN_ADDONS.motorNovoTuya,
                              settings.rollerMotorizedClientDiscountPct
                            )
                          )}
                          )
                        </option>
                      </select>
                    </div>

                    {draft.venetianMotorOption !== 'none' && (
                      <label className="flex items-center gap-2 p-2 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC] h-[38px]">
                        <input
                          type="checkbox"
                          checked={draft.venetianIncludeMotorInstall}
                          onChange={(e) =>
                            onChangeDraft({ venetianIncludeMotorInstall: e.target.checked })
                          }
                          className="accent-[#1E5C53] w-4 h-4 shrink-0"
                        />
                        <span className="text-[11px] text-[#141921] truncate">
                          Pasang Motorized (+
                          <span className="font-mono tabular-nums">
                            {formatRupiah(VENETIAN_ADDONS.motorInstallPerSetNetto)}
                          </span>{' '}
                          netto)
                        </span>
                      </label>
                    )}
                  </div>
                </div>

                {/* Venetian Warnings */}
                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {calc.warnings.map((msg, i) => (
                        <div key={i}>{msg}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : isWoodenMode ? (
              <div className="space-y-4">
                {/* 3 Wooden PVC Slat Sizes */}
                <div>
                  <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
                    Pilih Ukuran Daun Wooden PVC Slat (WPS)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {SHARPPOINT_WOODEN_VARIANTS.map((v) => {
                      const active = v.id === selectedWoodenVariant.id;
                      const sellPrice = applyDiscount(
                        v.pricelistPerM2,
                        settings.rollerClientDiscountPct
                      );
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() =>
                            onChangeDraft({
                              woodenVariantId: v.id,
                              woodenUpgradeBox35:
                                v.slatWidthMm === 27 ? draft.woodenUpgradeBox35 : false,
                              customFabricColor: null,
                            })
                          }
                          className={`p-2.5 rounded-lg border text-left transition-all ${
                            active
                              ? 'border-[#1E5C53] bg-[#1E5C53]/[0.05]'
                              : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141921] truncate">
                              <span
                                className="w-2.5 h-2.5 rounded-xs border border-black/15 shrink-0"
                                style={{ backgroundColor: v.colorHex }}
                              />
                              {v.slatName}
                            </span>
                            {active && <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />}
                          </div>
                          <div className="font-mono text-[11px] font-medium text-[#141921] tabular-nums mt-0.5">
                            {formatRupiah(sellPrice)}
                            <span className="text-[#525B6B] font-normal">/m²</span>
                          </div>
                          <div className="text-[10px] text-[#525B6B] mt-0.5">
                            {v.systemLabel}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Upgrade Box 27mm -> 35mm (Manual) */}
                {selectedWoodenVariant.slatWidthMm === 27 &&
                  draft.woodenMotorOption === 'none' && (
                    <label className="flex items-start gap-2.5 p-3 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
                      <input
                        type="checkbox"
                        checked={draft.woodenUpgradeBox35}
                        onChange={(e) =>
                          onChangeDraft({ woodenUpgradeBox35: e.target.checked })
                        }
                        className="mt-0.5 accent-[#1E5C53] w-4 h-4 shrink-0"
                      />
                      <span className="text-xs leading-snug">
                        <span className="font-semibold text-[#141921] block">
                          Upgrade Box 27mm ke 35mm (Manual / Pull Cord)
                        </span>
                        <span className="text-[#525B6B] font-mono tabular-nums">
                          +{formatRupiah(
                            applyDiscount(
                              WOODEN_ADDONS.upgradeBox27To35PerMeter,
                              settings.rollerClientDiscountPct
                            )
                          )}
                          /m¹ lebar
                        </span>
                      </span>
                    </label>
                  )}

                {/* Motorized System for WPS Blinds */}
                <div className="pt-3 border-t border-[#E2E5EC] space-y-3">
                  <span className="block text-xs font-medium text-[#525B6B]">
                    Sistem Motorized WPS (Box 50mm + NOVO Fullset)
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-end">
                    <div>
                      <label
                        htmlFor="wd-motor-select"
                        className="block text-[11px] font-medium text-[#525B6B] mb-1"
                      >
                        Box 50mm Motorized + Motor NOVO
                      </label>
                      <select
                        id="wd-motor-select"
                        value={draft.woodenMotorOption}
                        onChange={(e) => {
                          const val = e.target.value as WoodenMotorOption;
                          onChangeDraft({
                            woodenMotorOption: val,
                            woodenUpgradeBox35:
                              val === 'none' ? draft.woodenUpgradeBox35 : false,
                            woodenIncludeMotorInstall:
                              val === 'none' ? false : draft.woodenIncludeMotorInstall,
                          });
                        }}
                        className="w-full px-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                      >
                        <option value="none">Manual (Tanpa Motor)</option>
                        <option value="novo_wt">
                          K 35-TP 6/28 WT (+
                          {formatRupiah(
                            applyDiscount(
                              WOODEN_ADDONS.motorNovoWt,
                              settings.rollerMotorizedClientDiscountPct
                            )
                          )}
                          )
                        </option>
                        <option value="novo_tuya">
                          K 35-TP 6/28 TUYA (+
                          {formatRupiah(
                            applyDiscount(
                              WOODEN_ADDONS.motorNovoTuya,
                              settings.rollerMotorizedClientDiscountPct
                            )
                          )}
                          )
                        </option>
                      </select>
                    </div>

                    {draft.woodenMotorOption !== 'none' && (
                      <label className="flex items-center gap-2 p-2 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC] h-[38px]">
                        <input
                          type="checkbox"
                          checked={draft.woodenIncludeMotorInstall}
                          onChange={(e) =>
                            onChangeDraft({ woodenIncludeMotorInstall: e.target.checked })
                          }
                          className="accent-[#1E5C53] w-4 h-4 shrink-0"
                        />
                        <span className="text-[11px] text-[#141921] truncate">
                          Pasang Motorized (+
                          <span className="font-mono tabular-nums">
                            {formatRupiah(WOODEN_ADDONS.motorInstallPerSetNetto)}
                          </span>{' '}
                          netto)
                        </span>
                      </label>
                    )}
                  </div>
                </div>

                {/* Wooden Warnings */}
                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {calc.warnings.map((msg, i) => (
                        <div key={i}>{msg}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : isZebraMode ? (
              <div className="space-y-4">
                {/* Family Selector: Zebra / Venus / Ares */}
                <div>
                  <span className="block text-xs font-medium text-[#525B6B] mb-2">
                    Tipe Produk (SharpPoint Zebra, Venus &amp; Ares)
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {ZEBRA_FAMILIES.map((fam) => {
                      const active = fam.id === draft.zebraFamily;
                      return (
                        <button
                          key={fam.id}
                          type="button"
                          onClick={() =>
                            onChangeDraft({
                              zebraFamily: fam.id,
                              zebraRowId: fam.defaultRowId,
                              zebraSystemId: fam.defaultSystemId,
                              customFabricColor: null,
                            })
                          }
                          className={`p-2.5 rounded-lg border text-left transition-all ${
                            active
                              ? 'border-[#1E5C53] bg-[#1E5C53]/6'
                              : 'border-[#E2E5EC] hover:border-[#C2C8D4]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141921]">
                              <span
                                className="w-2.5 h-2.5 rounded-xs border border-black/15 shrink-0"
                                style={{ backgroundColor: fam.accentHex }}
                              />
                              {fam.shortName}
                            </span>
                            {active && <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />}
                          </div>
                          <div className="text-[10px] text-[#525B6B] mt-0.5">
                            {fam.name}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Series Selector */}
                <div>
                  <span className="block text-xs font-medium text-[#525B6B] mb-2">
                    Pilih Seri / Bahan ({selectedZebraFamily.name})
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[260px] overflow-y-auto pr-1">
                    {zebraRowsInFamily.map((row) => {
                      const active = row.id === selectedZebraRow.id;
                      const previewSysId =
                        row.prices[effectiveZebraSystemId] !== undefined
                          ? effectiveZebraSystemId
                          : selectedZebraFamily.defaultSystemId;
                      const rawPrice = row.prices[previewSysId] || 0;
                      const sellPrice = applyDiscount(rawPrice, settings.rollerClientDiscountPct);
                      return (
                        <button
                          key={row.id}
                          type="button"
                          onClick={() =>
                            onChangeDraft({
                              zebraRowId: row.id,
                              zebraSystemId:
                                row.prices[draft.zebraSystemId] !== undefined
                                  ? draft.zebraSystemId
                                  : selectedZebraFamily.defaultSystemId,
                              customFabricColor: null,
                            })
                          }
                          className={`p-2.5 rounded-lg border text-left transition-all ${
                            active
                              ? 'border-[#1E5C53] bg-[#1E5C53]/6'
                              : 'border-[#E2E5EC] hover:border-[#C2C8D4]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141921] truncate">
                              <span
                                className="w-2.5 h-2.5 rounded-xs border border-black/15 shrink-0"
                                style={{ backgroundColor: row.colorHex }}
                              />
                              <span className="truncate">{row.series}</span>
                            </span>
                            {active && <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />}
                          </div>
                          <div className="flex items-center justify-between gap-2 mt-1">
                            <span className="text-[10px] text-[#525B6B]">
                              {row.isSystemOnly ? 'Per meter lebar' : row.opacityLevel}
                            </span>
                            <span className="font-mono text-[11px] font-medium text-[#141921] tabular-nums">
                              {formatRupiah(sellPrice)}
                              <span className="text-[#525B6B] font-normal">
                                {row.isSystemOnly ? '/m¹' : '/m²'}
                              </span>
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* System Selector */}
                <div>
                  <span className="block text-xs font-medium text-[#525B6B] mb-2">
                    Sistem Box / Finishing ({selectedZebraFamily.name})
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedZebraFamily.systems.map((sys) => {
                      const raw = selectedZebraRow.prices[sys.id];
                      if (!raw) return null;
                      const active = sys.id === effectiveZebraSystemId;
                      const sellPrice = applyDiscount(raw, settings.rollerClientDiscountPct);
                      return (
                        <button
                          key={sys.id}
                          type="button"
                          onClick={() => onChangeDraft({ zebraSystemId: sys.id })}
                          className={`p-2.5 rounded-lg border text-left transition-all ${
                            active
                              ? 'border-[#1E5C53] bg-[#1E5C53]/6'
                              : 'border-[#E2E5EC] hover:border-[#C2C8D4]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#141921]">
                              {sys.name}
                            </span>
                            {active && <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />}
                          </div>
                          <div className="font-mono text-[11px] font-medium text-[#141921] tabular-nums mt-0.5">
                            {formatRupiah(sellPrice)}
                            <span className="text-[#525B6B] font-normal">
                              {selectedZebraRow.isSystemOnly ? '/m¹' : '/m²'}
                            </span>
                          </div>
                          <div className="text-[10px] text-[#525B6B] mt-0.5 leading-snug">
                            {sys.note}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Zebra/Venus/Ares Warnings */}
                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {calc.warnings.map((msg, i) => (
                        <div key={i}>{msg}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : isMonsoonMode ? (
              <div className="space-y-4">
                {/* 3-card Monsoon Type selector */}
                <div>
                  <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
                    Pilih Tipe Monsoon Blinds (Outdoor Clear PVC)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(
                      [
                        {
                          id: 'grid' as MonsoonMode,
                          title: 'Model Roman (Grid)',
                          desc: 'PVC Clear + Backing Bar + Pully + Wire Sling',
                          priceText: `${formatRupiah(
                            applyDiscount(
                              monsoonMatch.row.prices[monsoonMatch.col.id],
                              settings.rollerClientDiscountPct
                            )
                          )}/set`,
                        },
                        {
                          id: 'roller_xl' as MonsoonMode,
                          title: 'Model Roller XL',
                          desc: 'Max 120×250 cm · Chain XL + Spring',
                          priceText: `${formatRupiah(
                            applyDiscount(
                              MONSOON_ADDONS.rollerXlPerM2,
                              settings.rollerClientDiscountPct
                            )
                          )}/m²`,
                        },
                        {
                          id: 'roller_oversize' as MonsoonMode,
                          title: 'Model Roller Oversize',
                          desc: 'Min L 157 cm · Max 200×300 cm',
                          priceText: `${formatRupiah(
                            applyDiscount(
                              MONSOON_ADDONS.rollerOversizePerM2,
                              settings.rollerClientDiscountPct
                            )
                          )}/m²`,
                        },
                      ]
                    ).map((opt) => {
                      const active = draft.monsoonMode === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            if (opt.id !== 'grid' && draft.monsoonWireId === 'none' && draft.monsoonAnchorId === 'none') {
                              onChangeDraft({
                                monsoonMode: opt.id,
                                monsoonWireId: 'ss_2.0',
                                monsoonAnchorId: 'span_6',
                                monsoonIncludeSikuL: true,
                              });
                            } else {
                              onChangeDraft({ monsoonMode: opt.id });
                            }
                          }}
                          className={`p-3 rounded-lg border text-left transition-all ${
                            active
                              ? 'border-[#1E5C53] bg-[#1E5C53]/[0.04]'
                              : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-1">
                            <span className="text-xs font-semibold text-[#141921]">{opt.title}</span>
                            {active && <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />}
                          </div>
                          <div className="text-[11px] text-[#525B6B] mt-0.5">{opt.desc}</div>
                          <div className="font-mono text-xs font-semibold text-[#1E5C53] tabular-nums mt-1.5">
                            {opt.priceText}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Matched grid tier info chip */}
                {draft.monsoonMode === 'grid' && (
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 rounded-lg bg-[#F7F8FA] border border-[#E2E5EC] text-xs">
                    <div>
                      <span className="text-[#525B6B]">Tier otomatis dari ukuran: </span>
                      <span className="font-semibold text-[#141921]">
                        {monsoonMatch.row.widthLabel} × {monsoonMatch.col.label} ({monsoonMatch.col.heightLabel})
                      </span>
                    </div>
                    <span className="font-mono font-medium text-[#1E5C53] bg-[#1E5C53]/10 px-2 py-0.5 rounded">
                      {monsoonMatch.row.hardwareSpec}
                    </span>
                  </div>
                )}

                {/* Monsoon Accessories */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label
                      htmlFor="ms-tube"
                      className="block text-xs font-medium text-[#525B6B] mb-1"
                    >
                      Tube Tambahan (per m¹ lebar)
                    </label>
                    <select
                      id="ms-tube"
                      value={draft.monsoonTubeId}
                      onChange={(e) =>
                        onChangeDraft({ monsoonTubeId: e.target.value as MonsoonTubeId })
                      }
                      className="w-full px-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                    >
                      {MONSOON_TUBES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                          {t.pricePerMeter > 0 ? ` (${formatRupiah(t.pricePerMeter)}/m¹)` : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label
                        htmlFor="ms-joint"
                        className="block text-xs font-medium text-[#525B6B] mb-1"
                      >
                        90° Joint Tube
                      </label>
                      <select
                        id="ms-joint"
                        value={draft.monsoonJointId}
                        onChange={(e) =>
                          onChangeDraft({ monsoonJointId: e.target.value as MonsoonJointId })
                        }
                        className="w-full px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                      >
                        {MONSOON_JOINTS.map((j) => (
                          <option key={j.id} value={j.id}>
                            {j.label}
                            {j.pricePerPcs > 0 ? ` (${formatRupiah(j.pricePerPcs)})` : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="ms-joint-qty"
                        className="block text-xs font-medium text-[#525B6B] mb-1"
                      >
                        Qty
                      </label>
                      <NumberInput
                        id="ms-joint-qty"
                        integer
                        min={1}
                        max={20}
                        disabled={draft.monsoonJointId === 'none'}
                        value={draft.monsoonJointQty}
                        emptyFallback={1}
                        onValueChange={(val) =>
                          onChangeDraft({ monsoonJointQty: val ?? 0 })
                        }
                        className="w-full px-2.5 py-2 text-xs font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ms-crank-stick"
                      className="block text-xs font-medium text-[#525B6B] mb-1"
                    >
                      Tongkat Hand Crank (pcs)
                    </label>
                    <select
                      id="ms-crank-stick"
                      value={draft.monsoonHandCrankStick}
                      onChange={(e) =>
                        onChangeDraft({
                          monsoonHandCrankStick: e.target.value as MonsoonHandCrankStickId,
                        })
                      }
                      className="w-full px-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                    >
                      {MONSOON_HAND_CRANK_STICKS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                          {s.pricePerPcs > 0 ? ` (${formatRupiah(s.pricePerPcs)})` : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2 flex flex-col justify-end">
                    <label className="flex items-start gap-2.5 p-2.5 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
                      <input
                        type="checkbox"
                        checked={draft.monsoonIncludeHandCrankUnit}
                        onChange={(e) =>
                          onChangeDraft({ monsoonIncludeHandCrankUnit: e.target.checked })
                        }
                        className="mt-0.5 accent-[#1E5C53] w-4 h-4"
                      />
                      <span className="text-xs">
                        <span className="font-semibold text-[#141921] block">
                          Hand Crank Control Unit
                        </span>
                        <span className="text-[#525B6B] tabular-nums">
                          +{formatRupiah(MONSOON_ADDONS.handCrankControlUnit)}/set (incl. bracket + idler)
                        </span>
                      </span>
                    </label>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 p-3 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
                  <input
                    type="checkbox"
                    checked={draft.monsoonIncludeDicksonTrim}
                    onChange={(e) =>
                      onChangeDraft({ monsoonIncludeDicksonTrim: e.target.checked })
                    }
                    className="mt-0.5 accent-[#1E5C53] w-4 h-4"
                  />
                  <span className="text-xs">
                    <span className="font-semibold text-[#141921] block">
                      Tambahan Lis Dickson + Ongkos Kerja
                    </span>
                    <span className="text-[#525B6B] tabular-nums">
                      +{formatRupiah(MONSOON_ADDONS.dicksonTrimPerM2Netto)}/m² (netto) dari luas PVC Clear
                    </span>
                  </span>
                </label>

                {/* Page 3: Komponen Wire / Kawat Sling Stainless */}
                {(() => {
                  const lineCount = getMonsoonWireLineCount(draft.widthCm, draft.monsoonMode);
                  const wireMeters = Math.round(lineCount * (draft.heightCm / 100) * draft.qty * 100) / 100;
                  const sikuQty = lineCount * 2 * draft.qty;
                  return (
                    <div className="p-3.5 rounded-lg bg-[#F7F8FA] border border-[#E2E5EC] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-xs font-semibold text-[#141921]">
                            Komponen Wire / Kawat Sling Outdoor (Hal. 3)
                          </h4>
                          <p className="text-[11px] text-[#525B6B]">
                            {draft.monsoonMode === 'grid'
                              ? 'Paket Roman sudah mencakup LW & Siku L standar — pilih hanya bila perlu upgrade/tambahan.'
                              : 'Penahan angin untuk Model Roller — dihitung otomatis dari tinggi & jumlah jalur wire.'}
                          </p>
                        </div>
                        <span className="text-[10.5px] font-mono font-medium text-[#1E5C53] bg-[#1E5C53]/10 px-2 py-0.5 rounded whitespace-nowrap">
                          {lineCount} jalur · {formatNumber(wireMeters, 1)} m¹
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="ms-wire"
                            className="block text-xs font-medium text-[#525B6B] mb-1"
                          >
                            Kawat Sling / Nylon String ({formatNumber(wireMeters, 1)} m¹)
                          </label>
                          <select
                            id="ms-wire"
                            value={draft.monsoonWireId}
                            onChange={(e) =>
                              onChangeDraft({ monsoonWireId: e.target.value as MonsoonWireId })
                            }
                            className="w-full px-3 py-2 text-xs bg-white border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                          >
                            {MONSOON_WIRES.map((w) => (
                              <option key={w.id} value={w.id}>
                                {w.label}
                                {w.pricePerMeter > 0 ? ` (${formatRupiah(w.pricePerMeter)}/m¹)` : ''}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="ms-anchor"
                            className="block text-xs font-medium text-[#525B6B] mb-1"
                          >
                            Angkur / Pengunci Wire ({lineCount * draft.qty} pcs)
                          </label>
                          <select
                            id="ms-anchor"
                            value={draft.monsoonAnchorId}
                            onChange={(e) =>
                              onChangeDraft({ monsoonAnchorId: e.target.value as MonsoonAnchorId })
                            }
                            className="w-full px-3 py-2 text-xs bg-white border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                          >
                            {MONSOON_ANCHORS.map((a) => (
                              <option key={a.id} value={a.id}>
                                {a.label}
                                {a.pricePerLine > 0 ? ` (${formatRupiah(a.pricePerLine)}/jalur)` : ''}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] bg-white cursor-pointer hover:border-[#CBD2DC]">
                          <input
                            type="checkbox"
                            checked={draft.monsoonIncludeSikuL}
                            onChange={(e) =>
                              onChangeDraft({ monsoonIncludeSikuL: e.target.checked })
                            }
                            className="mt-0.5 accent-[#1E5C53] w-3.5 h-3.5"
                          />
                          <span className="text-[11px] leading-snug">
                            <span className="font-semibold text-[#141921] block">
                              Siku &ldquo;L&rdquo; SS ({sikuQty} pcs)
                            </span>
                            <span className="text-[#525B6B] tabular-nums">
                              {formatRupiah(MONSOON_ADDONS.sikuLStainlessPerPcs)}/pcs
                            </span>
                          </span>
                        </label>

                        <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] bg-white cursor-pointer hover:border-[#CBD2DC]">
                          <input
                            type="checkbox"
                            checked={draft.monsoonIncludeBracketIdler}
                            onChange={(e) =>
                              onChangeDraft({ monsoonIncludeBracketIdler: e.target.checked })
                            }
                            className="mt-0.5 accent-[#1E5C53] w-3.5 h-3.5"
                          />
                          <span className="text-[11px] leading-snug">
                            <span className="font-semibold text-[#141921] block">
                              Bracket &amp; Idler 65mm
                            </span>
                            <span className="text-[#525B6B] tabular-nums">
                              {formatRupiah(
                                MONSOON_ADDONS.mountBracketPerPcs +
                                  MONSOON_ADDONS.bracketIdlerPerPcs +
                                  MONSOON_ADDONS.idlerTube65PerPcs
                              )}
                              /set
                            </span>
                          </span>
                        </label>

                        <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] bg-white cursor-pointer hover:border-[#CBD2DC]">
                          <input
                            type="checkbox"
                            checked={draft.monsoonIncludeCarabiner}
                            onChange={(e) =>
                              onChangeDraft({ monsoonIncludeCarabiner: e.target.checked })
                            }
                            className="mt-0.5 accent-[#1E5C53] w-3.5 h-3.5"
                          />
                          <span className="text-[11px] leading-snug">
                            <span className="font-semibold text-[#141921] block">
                              Carabiner + Ring D
                            </span>
                            <span className="text-[#525B6B] tabular-nums">
                              {formatRupiah(
                                MONSOON_ADDONS.carabinerHookPerPcs + MONSOON_ADDONS.ringDPerPcs
                              )}
                              /psg ({lineCount * draft.qty})
                            </span>
                          </span>
                        </label>
                      </div>

                      <div>
                        <label
                          htmlFor="ms-bottom-guide"
                          className="block text-xs font-medium text-[#525B6B] mb-1"
                        >
                          Heavy Bottom / Stainless Pipe &amp; Side Guide
                        </label>
                        <select
                          id="ms-bottom-guide"
                          value={draft.monsoonBottomGuideId}
                          onChange={(e) =>
                            onChangeDraft({
                              monsoonBottomGuideId: e.target.value as MonsoonBottomGuideId,
                            })
                          }
                          className="w-full px-3 py-2 text-xs bg-white border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                        >
                          {MONSOON_BOTTOM_GUIDES.map((g) => (
                            <option key={g.id} value={g.id}>
                              {g.label}
                              {g.note ? ` — ${g.note}` : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  );
                })()}

                {/* Monsoon Warnings */}
                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {calc.warnings.map((msg, i) => (
                        <div key={i}>{msg}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : isPvcStripMode ? (
              <div className="space-y-4">
                <div>
                  <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
                    Pilih Tipe PVC Strip Curtain (Pintu Ruang Pendingin)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onChangeDraft({ pvcStripModel: 'reguler' })}
                      className={`p-3 rounded-lg border text-left transition-all ${
                        draft.pvcStripModel === 'reguler'
                          ? 'border-[#1E5C53] bg-[#1E5C53]/[0.04]'
                          : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#141921]">
                          Reguler · 20 cm (2,5 mm)
                        </span>
                        {draft.pvcStripModel === 'reguler' && (
                          <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-[#525B6B] mt-0.5">
                        Head Rail &amp; Clasp SS 202 · sistem overlap
                      </p>
                      <div className="text-[11px] font-mono font-medium text-[#141921] tabular-nums mt-1.5">
                        {formatRupiah(
                          applyDiscount(
                            PVC_STRIP_PRICES.reguler.pvcClearPerMeterHeight,
                            settings.rollerClientDiscountPct
                          )
                        )}
                        /m tinggi ·{' '}
                        {computePvcStripCount(draft.widthCm, 'reguler', draft.pvcStripOverlap)} daun
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onChangeDraft({ pvcStripModel: 'magnetic' })}
                      className={`p-3 rounded-lg border text-left transition-all ${
                        draft.pvcStripModel === 'magnetic'
                          ? 'border-[#1E5C53] bg-[#1E5C53]/[0.04]'
                          : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#141921]">
                          Magnetic · 35 cm
                        </span>
                        {draft.pvcStripModel === 'magnetic' && (
                          <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-[#525B6B] mt-0.5">
                        Top Track SS &amp; Slat Hanger · rapat magnet tepi
                      </p>
                      <div className="text-[11px] font-mono font-medium text-[#141921] tabular-nums mt-1.5">
                        {formatRupiah(
                          applyDiscount(
                            PVC_STRIP_PRICES.magnetic.pvcMagneticPerMeterHeight,
                            settings.rollerClientDiscountPct
                          )
                        )}
                        /m tinggi · {computePvcStripCount(draft.widthCm, 'magnetic')} daun
                      </div>
                    </button>
                  </div>
                </div>

                {/* Overlap option (Reguler only) */}
                {draft.pvcStripModel === 'reguler' && (
                  <div>
                    <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
                      Pola Overlap Antar Daun (Lebar Strip 20 cm)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {PVC_STRIP_OVERLAP_OPTIONS.map((opt) => {
                        const active = draft.pvcStripOverlap === opt.id;
                        const count = computePvcStripCount(draft.widthCm, 'reguler', opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => onChangeDraft({ pvcStripOverlap: opt.id })}
                            className={`p-2.5 rounded-lg border text-left transition-all ${
                              active
                                ? 'border-[#1E5C53] bg-[#1E5C53]/[0.04]'
                                : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                            }`}
                          >
                            <div className="text-xs font-semibold text-[#141921]">{opt.label}</div>
                            <div className="text-[10px] text-[#525B6B] mt-0.5">{opt.note}</div>
                            <div className="text-[11px] font-mono font-medium text-[#1E5C53] tabular-nums mt-1">
                              {count} daun
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Live hardware calculation chip */}
                {(() => {
                  const wM = Math.max(0.2, (Number(draft.widthCm) || 120) / 100);
                  const hM = Math.max(0.5, (Number(draft.heightCm) || 210) / 100);
                  const qty = Math.max(1, Math.floor(Number(draft.qty) || 1));
                  const totalStrips = pvcStripCount * qty;
                  const totalLinearM = Math.round(totalStrips * hM * 100) / 100;
                  return (
                    <div className="p-3 rounded-lg bg-[#F0F7F6] border border-[#C6E2DE] text-xs space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-[#1E5C53]">
                          Perhitungan Daun &amp; Hardware Otomatis
                        </span>
                        <span className="font-mono font-semibold text-[#141921] tabular-nums">
                          {totalStrips} daun × {formatNumber(hM, 2)} m ={' '}
                          {formatNumber(totalLinearM, 2)} m¹
                        </span>
                      </div>
                      <p className="text-[11px] text-[#355A55]">
                        {draft.pvcStripModel === 'reguler'
                          ? `Termasuk Head Rail Stainless Steel 202 (${formatNumber(wM * qty, 2)} m) + Stainless Steel Clasp 202 (${totalStrips} pcs).`
                          : `Termasuk Top Track Stainless Steel (${formatNumber(wM * qty, 2)} m) + Slat Hanger Stainless Steel (${totalStrips} pcs).`}
                      </p>
                    </div>
                  );
                })()}

                {/* Optional hardware & assembly */}
                <div className="space-y-2">
                  <span className="block text-xs font-medium text-[#525B6B]">
                    Komponen Tambahan &amp; Perakitan
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {draft.pvcStripModel === 'reguler' ? (
                      <label className="flex items-start gap-2.5 p-3 rounded-lg border border-[#E2E5EC] bg-white cursor-pointer hover:bg-[#FAFBFC]">
                        <input
                          type="checkbox"
                          checked={draft.pvcStripIncludeCoverPlate}
                          onChange={(e) =>
                            onChangeDraft({ pvcStripIncludeCoverPlate: e.target.checked })
                          }
                          className="mt-0.5 accent-[#1E5C53] w-4 h-4"
                        />
                        <div className="text-xs">
                          <div className="font-semibold text-[#141921]">Cover Plate</div>
                          <div className="text-[11px] text-[#525B6B] font-mono tabular-nums">
                            +
                            {formatRupiah(
                              applyDiscount(
                                PVC_STRIP_PRICES.reguler.coverPlatePerMeterWidth,
                                settings.rollerClientDiscountPct
                              )
                            )}
                            /m lebar
                          </div>
                        </div>
                      </label>
                    ) : (
                      <label className="flex items-start gap-2.5 p-3 rounded-lg border border-[#E2E5EC] bg-white cursor-pointer hover:bg-[#FAFBFC]">
                        <input
                          type="checkbox"
                          checked={draft.pvcStripIncludeBottomCover}
                          onChange={(e) =>
                            onChangeDraft({ pvcStripIncludeBottomCover: e.target.checked })
                          }
                          className="mt-0.5 accent-[#1E5C53] w-4 h-4"
                        />
                        <div className="text-xs">
                          <div className="font-semibold text-[#141921]">
                            Bottom Cover &ldquo;Welcome&rdquo;
                          </div>
                          <div className="text-[11px] text-[#525B6B] font-mono tabular-nums">
                            +
                            {formatRupiah(
                              applyDiscount(
                                PVC_STRIP_PRICES.magnetic.bottomCoverPerPcs,
                                settings.rollerClientDiscountPct
                              )
                            )}
                            /pcs
                          </div>
                        </div>
                      </label>
                    )}

                    <label className="flex items-start gap-2.5 p-3 rounded-lg border border-[#E2E5EC] bg-white cursor-pointer hover:bg-[#FAFBFC]">
                      <input
                        type="checkbox"
                        checked={draft.pvcStripIncludeAssembly}
                        onChange={(e) =>
                          onChangeDraft({ pvcStripIncludeAssembly: e.target.checked })
                        }
                        className="mt-0.5 accent-[#1E5C53] w-4 h-4"
                      />
                      <div className="text-xs">
                        <div className="font-semibold text-[#141921]">Biaya Perakitan</div>
                        <div className="text-[11px] text-[#525B6B] font-mono tabular-nums">
                          +{formatRupiah(PVC_STRIP_PRICES.assemblyPerMeterWidthNetto)}/m lebar (netto)
                        </div>
                      </div>
                    </label>
                  </div>
                </div>

                {/* PVC Strip Warnings */}
                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {calc.warnings.map((msg, i) => (
                        <div key={i}>{msg}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : isSkylightMode ? (
              <div className="space-y-4">
                {/* Model Picker: Flat vs Roman */}
                <div>
                  <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
                    Model Skylight (SharpPoint Hal. 16 &amp; 17)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(
                      [
                        {
                          id: 'flat',
                          title: 'Skylight Flat (Hal. 16)',
                          desc: 'Kain tarik datar + sistem motorized · maks. 3,0×6,0 m (2,5×8,0 m)',
                        },
                        {
                          id: 'roman',
                          title: 'Skylight Roman (Hal. 17)',
                          desc: 'Lipatan lengkung Backing Bar SLR · maks. 3,0×13,0 m',
                        },
                      ] as { id: SkylightModel; title: string; desc: string }[]
                    ).map((opt) => {
                      const active = draft.skylightModel === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onChangeDraft({ skylightModel: opt.id })}
                          className={`p-3 rounded-lg border text-left transition-all ${
                            active
                              ? 'border-[#1E5C53] bg-[#1E5C53]/[0.04]'
                              : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#141921]">{opt.title}</span>
                            {active && <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />}
                          </div>
                          <p className="text-[11px] text-[#525B6B] mt-0.5">{opt.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Matched System Tier Chip */}
                <div className="p-3 rounded-lg bg-[#F0F7F6] border border-[#C6E2DE] text-xs flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold text-[#1E5C53]">Tier System Only:</span>{' '}
                    <span className="text-[#141921]">
                      {skylightMatch.row.widthLabel} × {skylightMatch.col.label}
                    </span>
                  </div>
                  <span className="font-mono font-semibold text-[#141921] tabular-nums">
                    {formatRupiah(
                      applyDiscount(
                        skylightMatch.price ?? skylightMatch.row.prices.l6 ?? 0,
                        settings.rollerClientDiscountPct
                      )
                    )}
                    /set (-{settings.rollerClientDiscountPct}%)
                  </span>
                </div>

                {/* Fabric Picker (Non-Motorized discount) */}
                <div>
                  <label className="block text-xs font-medium text-[#525B6B] mb-1">
                    Pilihan Kain / Fabric Skylight (Diskon Non-Motorized -{settings.rollerClientDiscountPct}%)
                  </label>
                  <select
                    value={draft.skylightFabricId}
                    onChange={(e) => onChangeDraft({ skylightFabricId: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                  >
                    {SKYLIGHT_FABRICS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label}
                        {f.pricePerM2 > 0
                          ? ` (${formatRupiah(
                              applyDiscount(f.pricePerM2, settings.rollerClientDiscountPct)
                            )}/m²)`
                          : ''}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Roman Operation & Backing Bar */}
                {draft.skylightModel === 'roman' && (
                  <div className="p-3 rounded-lg border border-[#E2E5EC] bg-[#FAFBFC] space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#141921]">
                        Pengoperasian &amp; Backing Bar Skylight Roman
                      </span>
                      <span className="text-[11px] font-mono text-[#1E5C53] font-semibold">
                        {skylightBackingCount} Backing Bar SLR
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          { id: 'manual_spring', label: 'Manual Spring' },
                          { id: 'motorized', label: 'Motorized System' },
                        ] as { id: SkylightRomanOperation; label: string }[]
                      ).map((op) => (
                        <button
                          key={op.id}
                          type="button"
                          onClick={() => onChangeDraft({ skylightRomanOperation: op.id })}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                            draft.skylightRomanOperation === op.id
                              ? 'border-[#1E5C53] bg-[#1E5C53] text-white'
                              : 'border-[#D4D8E1] bg-white text-[#141921]'
                          }`}
                        >
                          {op.label}
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center text-xs">
                      <div>
                        <label className="block text-[11px] text-[#525B6B] mb-1">
                          Jarak Backing Bar (60–100 cm)
                        </label>
                        <NumberInput
                          integer
                          min={60}
                          max={100}
                          value={draft.skylightRomanBackingSpacingCm}
                          emptyFallback={80}
                          onValueChange={(val) =>
                            onChangeDraft({ skylightRomanBackingSpacingCm: val ?? 80 })
                          }
                          className="w-full px-2.5 py-1.5 bg-white border border-[#D4D8E1] rounded-md font-mono tabular-nums"
                        />
                      </div>
                      <label className="flex items-center gap-2 cursor-pointer pt-4">
                        <input
                          type="checkbox"
                          checked={draft.skylightRomanIncludeHangers}
                          onChange={(e) =>
                            onChangeDraft({ skylightRomanIncludeHangers: e.target.checked })
                          }
                          className="accent-[#1E5C53] w-4 h-4"
                        />
                        <span className="text-[11px] text-[#141921]">
                          Sertakan Backing Bar &amp; Hanger SLR
                        </span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Motor & Controller (Motorized System — 20% discount) */}
                {(draft.skylightModel === 'flat' ||
                  draft.skylightRomanOperation === 'motorized') && (
                  <div className="p-3 rounded-lg border border-[#E2E5EC] bg-white space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#141921]">
                        Motor &amp; Controller (Motorized System)
                      </span>
                      <span className="text-[10px] font-medium text-[#1E5C53]">
                        Diskon -{settings.rollerMotorizedClientDiscountPct}%
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] text-[#525B6B] mb-1">
                          Motor Type
                        </label>
                        <select
                          value={draft.skylightMotorId}
                          onChange={(e) => onChangeDraft({ skylightMotorId: e.target.value })}
                          className="w-full px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                        >
                          {SKYLIGHT_MOTORS.map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.label}
                              {m.pricePerUnit > 0
                                ? ` (+${formatRupiah(
                                    applyDiscount(
                                      m.pricePerUnit,
                                      settings.rollerMotorizedClientDiscountPct
                                    )
                                  )})`
                                : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#525B6B] mb-1">
                          Controller / Remote
                        </label>
                        <select
                          value={draft.skylightControllerId}
                          onChange={(e) =>
                            onChangeDraft({ skylightControllerId: e.target.value })
                          }
                          className="w-full px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                        >
                          {SKYLIGHT_CONTROLLERS.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.label}
                              {c.pricePerPcs > 0
                                ? ` (+${formatRupiah(
                                    applyDiscount(
                                      c.pricePerPcs,
                                      settings.rollerMotorizedClientDiscountPct
                                    )
                                  )})`
                                : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* System Components (Wire, Tube, Bottom Rail, Pulley/Brackets) */}
                <div className="space-y-2.5">
                  <span className="block text-xs font-medium text-[#525B6B]">
                    Komponen Tambahan Skylight (Diskon Non-Motorized -{settings.rollerClientDiscountPct}%)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <select
                      value={draft.skylightWireId}
                      onChange={(e) =>
                        onChangeDraft({ skylightWireId: e.target.value as SkylightWireId })
                      }
                      aria-label="Double Wire Skylight"
                      className="px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                    >
                      {SKYLIGHT_WIRES.map((w) => (
                        <option key={w.id} value={w.id}>
                          {w.label}
                          {w.pricePerMeter > 0
                            ? ` (${formatRupiah(
                                applyDiscount(w.pricePerMeter, settings.rollerClientDiscountPct)
                              )}/m¹)`
                            : ''}
                        </option>
                      ))}
                    </select>
                    <select
                      value={draft.skylightTubeId}
                      onChange={(e) =>
                        onChangeDraft({ skylightTubeId: e.target.value as SkylightTubeId })
                      }
                      aria-label="Tube Skylight"
                      className="px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                    >
                      {SKYLIGHT_TUBES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                    <select
                      value={draft.skylightBottomRailId}
                      onChange={(e) =>
                        onChangeDraft({
                          skylightBottomRailId: e.target.value as SkylightBottomRailId,
                        })
                      }
                      aria-label="Bottom Rail Skylight"
                      className="px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                    >
                      {SKYLIGHT_BOTTOM_RAILS.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
                    {(
                      [
                        { key: 'skylightIncludePulley', label: 'Directional Pulley' },
                        { key: 'skylightIncludeSideBracket', label: 'Side Bracket (Motor)' },
                        { key: 'skylightIncludeSquareAxle', label: 'Square Axle (Idler)' },
                        { key: 'skylightIncludeBracketLengthen', label: 'Bracket Lengthen' },
                        { key: 'skylightIncludeSquareAxleLengthen', label: 'Axle Lengthen' },
                        { key: 'skylightIncludeBracketTube120', label: 'Bracket Tube 120mm' },
                      ] as const
                    ).map((item) => (
                      <label
                        key={item.key}
                        className="flex items-center gap-1.5 p-2 rounded-lg border border-[#E2E5EC] bg-white cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={draft[item.key]}
                          onChange={(e) =>
                            onChangeDraft({ [item.key]: e.target.checked } as Partial<CalculatorDraft>)
                          }
                          className="accent-[#1E5C53] w-3.5 h-3.5"
                        />
                        <span className="truncate">{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Installation Area (Surabaya / Bodetabek netto) */}
                <div>
                  <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
                    Biaya Pemasangan Skylight (Netto — Hal. 16 &amp; 17)
                  </span>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {(
                      [
                        { id: 'jakarta', label: `Surabaya (${formatRupiah(SKYLIGHT_COMPONENTS.installJakartaPerSetNetto)})` },
                        { id: 'bodetabek', label: `Bodetabek (${formatRupiah(SKYLIGHT_COMPONENTS.installBodetabekPerSetNetto)})` },
                        { id: 'none', label: 'Tanpa Pasang' },
                      ] as { id: SkylightInstallArea; label: string }[]
                    ).map((area) => (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => onChangeDraft({ skylightInstallArea: area.id })}
                        className={`px-2.5 py-2 rounded-lg border font-medium text-[11px] transition-colors ${
                          draft.skylightInstallArea === area.id
                            ? 'border-[#1E5C53] bg-[#1E5C53]/[0.06] text-[#1E5C53]'
                            : 'border-[#E2E5EC] bg-white text-[#525B6B]'
                        }`}
                      >
                        {area.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-[#64748B] mt-1">
                    Belum termasuk steger, konstruksi, sipil, dan instalasi listrik tambahan.
                  </p>
                </div>

                {/* Skylight Warnings */}
                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {calc.warnings.map((msg, i) => (
                        <div key={i}>{msg}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : isJipprollMode ? (
              <div className="space-y-4 text-xs">
                {/* Model Picker: Jipproll 110 vs 120 */}
                <div>
                  <label className="block font-medium text-[#525B6B] mb-1.5">
                    Pilih Tipe Jipproll (Frame Keliling)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(['110', '120'] as JipprollModel[]).map((mId) => {
                      const sp = JIPPROLL_MODELS[mId];
                      const active = draft.jipprollModel === mId;
                      return (
                        <button
                          key={mId}
                          type="button"
                          onClick={() => onChangeDraft({ jipprollModel: mId })}
                          className={`p-3 rounded-lg border text-left transition-colors ${
                            active
                              ? 'border-[#1E5C53] bg-[#1E5C53]/[0.06] text-[#141921]'
                              : 'border-[#E2E5EC] bg-white text-[#525B6B] hover:border-[#CBD2DC]'
                          }`}
                        >
                          <div className="font-semibold text-sm text-[#141921]">
                            {sp.name}
                          </div>
                          <div className="text-[11px] font-mono text-[#1E5C53] mt-0.5 tabular-nums">
                            L×{formatRupiah(applyDiscount(sp.formulaWidthRate, settings.rollerClientDiscountPct))}/m + T×{formatRupiah(applyDiscount(sp.formulaHeightRate, settings.rollerClientDiscountPct))}/m
                          </div>
                          <div className="text-[10px] text-[#525B6B] mt-1">
                            Min {sp.minWidthCm / 100}×{sp.minHeightCm / 100} m ({sp.minVolM2} m²) · Maks {sp.maxWidthCm / 100}×{sp.maxHeightCm / 100} m
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Fabric Only Selection (Roller Blinds Matrix + Duralex Jipproll) */}
                <div>
                  <label className="block font-medium text-[#525B6B] mb-1">
                    Kain / Fabric Only (Hal. Roller Blinds · Diskon {settings.rollerClientDiscountPct}%)
                  </label>
                  <select
                    value={draft.jipprollFabricRowId}
                    onChange={(e) => onChangeDraft({ jipprollFabricRowId: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                  >
                    {jipprollFabricOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                        {opt.pricePerM2 > 0
                          ? ` — ${formatRupiah(applyDiscount(opt.pricePerM2, settings.rollerClientDiscountPct))}/m²`
                          : ''}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Operation Mode: Manual vs Motorized */}
                <div className="p-3 rounded-lg bg-[#FAFBFC] border border-[#E2E5EC] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[#141921]">Sistem Pengoperasian</span>
                    <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                      {(
                        [
                          { id: 'manual', label: 'Manual' },
                          { id: 'motorized', label: 'Motorized' },
                        ] as { id: JipprollOperation; label: string }[]
                      ).map((op) => (
                        <button
                          key={op.id}
                          type="button"
                          onClick={() => onChangeDraft({ jipprollOperation: op.id })}
                          className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors ${
                            draft.jipprollOperation === op.id
                              ? 'bg-white text-[#141921] shadow-xs'
                              : 'text-[#525B6B]'
                          }`}
                        >
                          {op.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {draft.jipprollOperation === 'manual' ? (
                    jipprollSpec.supportsManualStick ? (
                      <div>
                        <label className="block font-medium text-[#525B6B] mb-1">
                          Stick Manual (Diskon {settings.rollerClientDiscountPct}%)
                        </label>
                        <select
                          value={draft.jipprollStickId}
                          onChange={(e) =>
                            onChangeDraft({ jipprollStickId: e.target.value as JipprollStickId })
                          }
                          className="w-full px-3 py-2 text-xs bg-white border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                        >
                          {JIPPROLL_STICKS.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.label}
                              {s.price > 0
                                ? ` — ${formatRupiah(applyDiscount(s.price, settings.rollerClientDiscountPct))}`
                                : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <p className="text-[11px] text-[#525B6B]">
                        Jipproll 120 tidak mencantumkan opsi stick manual di brosur Hal. 5.
                      </p>
                    )
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-medium text-[#525B6B] mb-1">
                          Motor ({`Diskon ${settings.rollerMotorizedClientDiscountPct}%`})
                        </label>
                        <select
                          value={draft.jipprollMotorId}
                          onChange={(e) => onChangeDraft({ jipprollMotorId: e.target.value })}
                          className="w-full px-2.5 py-2 text-xs bg-white border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                        >
                          {JIPPROLL_MOTORS.map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.label}
                              {m.pricePerUnit > 0
                                ? ` — ${formatRupiah(applyDiscount(m.pricePerUnit, settings.rollerMotorizedClientDiscountPct))}`
                                : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block font-medium text-[#525B6B] mb-1">
                          Remote / Controller ({`Diskon ${settings.rollerMotorizedClientDiscountPct}%`})
                        </label>
                        <select
                          value={draft.jipprollControllerId}
                          onChange={(e) => onChangeDraft({ jipprollControllerId: e.target.value })}
                          className="w-full px-2.5 py-2 text-xs bg-white border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                        >
                          {JIPPROLL_CONTROLLERS.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.label}
                              {c.pricePerPcs > 0
                                ? ` — ${formatRupiah(applyDiscount(c.pricePerPcs, settings.rollerMotorizedClientDiscountPct))}`
                                : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                </div>

                {/* Tube 78mm Upgrade */}
                <label className="flex items-start gap-2.5 p-3 rounded-lg bg-[#FAFBFC] border border-[#E2E5EC] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.jipprollIncludeTube78 || jipprollTube78Forced}
                    disabled={jipprollTube78Forced}
                    onChange={(e) => onChangeDraft({ jipprollIncludeTube78: e.target.checked })}
                    className="accent-[#1E5C53] w-4 h-4 mt-0.5 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="font-semibold text-[#141921] flex flex-wrap items-center gap-1.5">
                      <span>Upgrade 78 mm Tube + Crown</span>
                      <span className="font-mono text-[#1E5C53]">
                        {formatRupiah(applyDiscount(JIPPROLL_TUBE_78_PER_METER, settings.rollerClientDiscountPct))}/m¹
                      </span>
                      {jipprollTube78Forced && (
                        <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-semibold">
                          Wajib &gt; 4,5 m
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#525B6B] mt-0.5">
                      Wajib otomatis untuk Jipproll 110 dengan lebar di atas 450 cm (4,5 m). Non-Motorized diskon {settings.rollerClientDiscountPct}%.
                    </p>
                  </div>
                </label>

                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {calc.warnings.map((msg, i) => (
                        <div key={i}>{msg}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : isHnhMode ? (
              <div className="space-y-4 text-xs">
                {/* Profile Picker */}
                <div>
                  <label className="block font-medium text-[#525B6B] mb-1.5">
                    Pilih Tipe Rel H&amp;H (Diskon Non-Motorized {settings.rollerClientDiscountPct}%)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {HNH_PROFILE_LIST.map((p) => {
                      const active = draft.hnhProfileId === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => onChangeDraft({ hnhProfileId: p.id })}
                          className={`p-2.5 rounded-lg border text-left transition-colors ${
                            active
                              ? 'border-[#1E5C53] bg-[#1E5C53]/[0.06] text-[#141921]'
                              : 'border-[#E2E5EC] bg-white text-[#525B6B] hover:border-[#CBD2DC]'
                          }`}
                        >
                          <div className="font-semibold text-[#141921] flex items-center justify-between gap-1">
                            <span>{p.shortName}</span>
                            <span className="text-[10px] font-mono text-[#525B6B]">Hal. {p.page}</span>
                          </div>
                          <div className="font-mono text-[11px] font-semibold text-[#1E5C53] mt-0.5 tabular-nums">
                            {formatRupiah(applyDiscount(p.pricePerMeter, settings.rollerClientDiscountPct))}/m&apos;
                          </div>
                          <div className="text-[10px] text-[#525B6B]">
                            {p.dimensions} · {p.hasBearing ? 'Bearing + PVC' : p.hasSilentStrip ? 'Silent PVC' : 'Standard'}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Shape & Side Return Length */}
                <div className="p-3 rounded-lg bg-[#FAFBFC] border border-[#E2E5EC] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[#141921]">Bentuk Denah Rel</span>
                    <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-md">
                      {HNH_SHAPES.map((sh) => (
                        <button
                          key={sh.id}
                          type="button"
                          onClick={() =>
                            onChangeDraft({
                              hnhShape: sh.id,
                              hnhCurvedQty: sh.defaultCurvedQty,
                              hnhCurvedRailId: sh.defaultCurvedQty > 0 ? (draft.hnhCurvedRailId === 'none' ? 'r45' : draft.hnhCurvedRailId) : 'none',
                              hnhPipeQty: getRecommendedHnhPipeCount(
                                (draft.widthCm + draft.hnhSideDepthCm * (sh.id === 'u_type' ? 2 : sh.id === 'l_type' ? 1 : 0)) / 100,
                                sh.id
                              ),
                            })
                          }
                          className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors ${
                            draft.hnhShape === sh.id
                              ? 'bg-white text-[#141921] shadow-xs'
                              : 'text-[#525B6B]'
                          }`}
                        >
                          {sh.shortLabel}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {draft.hnhShape !== 'straight' && (
                      <div>
                        <label className="block font-medium text-[#525B6B] mb-1">
                          Panjang Sisi Belokan ({draft.hnhShape === 'u_type' ? '×2 sisi' : '×1 sisi'}) — cm
                        </label>
                        <NumberInput
                          min={0}
                          max={600}
                          value={draft.hnhSideDepthCm}
                          emptyFallback={0}
                          onValueChange={(val) => onChangeDraft({ hnhSideDepthCm: val ?? 0 })}
                          className="w-full px-3 py-2 text-xs font-mono tabular-nums bg-white border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                        />
                      </div>
                    )}
                    <div className="flex items-end">
                      <div className="text-[11px] text-[#334155] bg-white border border-[#E2E5EC] rounded-lg px-3 py-2 w-full">
                        Total Rel Dihitung:{' '}
                        <strong className="font-mono text-[#1E5C53]">
                          {formatNumber(hnhTotalTrackM, 2)} m&apos;
                        </strong>{' '}
                        <span className="text-[#525B6B]">(min. 100 cm)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Curved Rail, Connecting Pipe & Custom Bending */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-medium text-[#525B6B] mb-1">
                      Curved Rail (Sudut Lengkung)
                    </label>
                    <div className="flex gap-1.5">
                      <select
                        value={draft.hnhCurvedRailId}
                        onChange={(e) =>
                          onChangeDraft({ hnhCurvedRailId: e.target.value as HnhCurvedRailId })
                        }
                        className="flex-1 min-w-0 px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                      >
                        {getHnhCurvedRailOptions(draft.hnhProfileId).map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                            {opt.price > 0
                              ? ` (${formatRupiah(applyDiscount(opt.price, settings.rollerClientDiscountPct))})`
                              : ''}
                          </option>
                        ))}
                      </select>
                      <NumberInput
                        integer
                        min={0}
                        max={20}
                        value={draft.hnhCurvedQty}
                        emptyFallback={0}
                        onValueChange={(val) => onChangeDraft({ hnhCurvedQty: val ?? 0 })}
                        className="w-14 px-2 py-2 text-xs font-mono text-center bg-white border border-[#D4D8E1] rounded-lg"
                        aria-label="Jumlah curved rail"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-medium text-[#525B6B] mb-1">
                      Connecting Pipe (Tiang Gantung)
                    </label>
                    <div className="flex gap-1.5">
                      <select
                        value={draft.hnhPipeId}
                        onChange={(e) =>
                          onChangeDraft({ hnhPipeId: e.target.value as HnhPipeId })
                        }
                        className="flex-1 min-w-0 px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                      >
                        {getHnhPipeOptions(draft.hnhProfileId).map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                            {opt.price > 0
                              ? ` (${formatRupiah(applyDiscount(opt.price, settings.rollerClientDiscountPct))})`
                              : ''}
                          </option>
                        ))}
                      </select>
                      <NumberInput
                        integer
                        min={0}
                        max={30}
                        value={draft.hnhPipeQty}
                        emptyFallback={0}
                        onValueChange={(val) => onChangeDraft({ hnhPipeQty: val ?? 0 })}
                        className="w-14 px-2 py-2 text-xs font-mono text-center bg-white border border-[#D4D8E1] rounded-lg"
                        aria-label="Jumlah connecting pipe"
                      />
                    </div>
                  </div>
                </div>

                {/* Extra Hardware Checkboxes */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { key: 'hnhIncludeWallU', label: 'Wall "U" Bracket' },
                    { key: 'hnhIncludeCurvedConnector', label: 'Curved Connector' },
                    { key: 'hnhIncludeMasterCarrier', label: 'Master Carrier' },
                    { key: 'hnhIncludeGCarrier', label: 'G Carrier' },
                    { key: 'hnhIncludeJointInside', label: 'Joint Inside' },
                  ].map((item) => (
                    <label
                      key={item.key}
                      className="flex items-center gap-2 p-2 rounded-lg bg-[#FAFBFC] border border-[#E2E5EC] cursor-pointer text-[11px]"
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(draft[item.key as keyof CalculatorDraft])}
                        onChange={(e) =>
                          onChangeDraft({ [item.key]: e.target.checked } as Partial<CalculatorDraft>)
                        }
                        className="accent-[#1E5C53] w-3.5 h-3.5 shrink-0"
                      />
                      <span className="truncate">{item.label}</span>
                    </label>
                  ))}
                  <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-[#FAFBFC] border border-[#E2E5EC] text-[11px]">
                    <span className="truncate flex-1">Lengkung 90°</span>
                    <NumberInput
                      integer
                      min={0}
                      max={10}
                      value={draft.hnhSeamlessBendQty}
                      emptyFallback={0}
                      onValueChange={(val) => onChangeDraft({ hnhSeamlessBendQty: val ?? 0 })}
                      className="w-10 px-1 py-0.5 font-mono text-center bg-white border border-[#D4D8E1] rounded"
                      aria-label="Jumlah titik lengkung 90 derajat tanpa sambungan"
                    />
                  </div>
                </div>

                {/* Fabric Mode (Ekonomis: Kain Gorden Rumah vs Kain RS vs Rel Saja) */}
                <div className="p-3 rounded-lg bg-[#F0F7F6] border border-[#C6E2DE] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[#141921]">Pilihan Kain Gorden Sekat</span>
                    <div className="flex items-center gap-1 p-0.5 bg-white/80 rounded-md border border-[#C6E2DE]">
                      {(
                        [
                          { id: 'home_curtain', label: 'Ekonomis (Gorden Rumah)' },
                          { id: 'hospital_custom', label: 'Kain RS / Jaring' },
                          { id: 'none', label: 'Rel Saja' },
                        ] as { id: HnhFabricMode; label: string }[]
                      ).map((fm) => (
                        <button
                          key={fm.id}
                          type="button"
                          onClick={() => onChangeDraft({ hnhFabricMode: fm.id })}
                          className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                            draft.hnhFabricMode === fm.id
                              ? 'bg-[#1E5C53] text-white'
                              : 'text-[#234E49] hover:text-[#141921]'
                          }`}
                        >
                          {fm.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {draft.hnhFabricMode === 'home_curtain' && (
                    <div className="space-y-2.5">
                      <p className="text-[11px] text-[#234E49]">
                        Versi ekonomis menggunakan kain gorden rumah dari <strong>Katalog Umum</strong>.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-medium text-[#234E49] mb-1">
                            Pilih Kain Katalog Umum
                          </label>
                          <select
                            value={hnhHomeProduct.id}
                            onChange={(e) => onChangeDraft({ hnhHomeCatalogId: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#C6E2DE] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                          >
                            {hnhHomeCatalogList.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.name} — {formatRupiah(c.sellPrice)}/m
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] font-medium text-[#234E49] mb-1">
                            Rasio Lipit
                          </label>
                          <select
                            value={draft.hnhPleatRatio}
                            onChange={(e) => onChangeDraft({ hnhPleatRatio: Number(e.target.value) })}
                            className="w-full px-2 py-1.5 text-xs font-mono bg-white border border-[#C6E2DE] rounded-lg"
                          >
                            <option value={1.5}>1,5× (Flat)</option>
                            <option value={1.8}>1,8× (Standar)</option>
                            <option value={2.0}>2,0× (Penuh)</option>
                          </select>
                        </div>
                      </div>
                      <label className="flex items-center gap-2 text-[11px] text-[#234E49] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={draft.hnhIncludeSewing}
                          onChange={(e) => onChangeDraft({ hnhIncludeSewing: e.target.checked })}
                          className="accent-[#1E5C53] w-3.5 h-3.5"
                        />
                        <span>Termasuk Ongkos Jahit ({formatRupiah(settings.sewingSellPerMeter)}/m)</span>
                      </label>
                    </div>
                  )}

                  {draft.hnhFabricMode === 'hospital_custom' && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-medium text-[#234E49] mb-1">
                          Harga Kain RS / Anti-Bakteri (Rp / meter)
                        </label>
                        <NumberInput
                          integer
                          min={0}
                          value={draft.hnhCustomFabricPricePerM}
                          showZero={false}
                          emptyFallback={0}
                          onValueChange={(val) =>
                            onChangeDraft({ hnhCustomFabricPricePerM: val ?? 0 })
                          }
                          className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-[#C6E2DE] rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-[#234E49] mb-1">
                          Rasio Lipit
                        </label>
                        <select
                          value={draft.hnhPleatRatio}
                          onChange={(e) => onChangeDraft({ hnhPleatRatio: Number(e.target.value) })}
                          className="w-full px-2 py-1.5 text-xs font-mono bg-white border border-[#C6E2DE] rounded-lg"
                        >
                          <option value={1.3}>1,3× (Hemat)</option>
                          <option value={1.5}>1,5× (Standar RS)</option>
                          <option value={1.8}>1,8× (Rapat)</option>
                        </select>
                      </div>
                      <label className="sm:col-span-3 flex items-center gap-2 text-[11px] text-[#234E49] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={draft.hnhIncludeSewing}
                          onChange={(e) => onChangeDraft({ hnhIncludeSewing: e.target.checked })}
                          className="accent-[#1E5C53] w-3.5 h-3.5"
                        />
                        <span>Termasuk Ongkos Jahit ({formatRupiah(settings.sewingSellPerMeter)}/m)</span>
                      </label>
                    </div>
                  )}
                </div>

                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {calc.warnings.map((msg, i) => (
                        <div key={i}>{msg}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : isAwningMode ? (
              <div className="space-y-4">
                {/* Matched Tier Summary */}
                <div className="p-3.5 rounded-lg bg-[#F7FAF9] border border-[#CBE0DC] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-semibold text-[#141921]">
                      Tier Matriks Awning (Hal. 38)
                    </div>
                    <div className="text-[#525B6B] mt-0.5 tabular-nums">
                      Lebar {awningMatch.row.widthLabel} × Proyeksi {awningMatch.col.label}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] text-[#525B6B]">
                      Harga Jual (-{settings.rollerClientDiscountPct}%)
                    </div>
                    <div className="font-mono font-semibold text-[#1E5C53] tabular-nums">
                      {formatRupiah(
                        applyDiscount(awningMatch.price, settings.rollerClientDiscountPct)
                      )}{' '}
                      / set
                    </div>
                  </div>
                </div>

                {/* Operation Mode: Manual vs Motorized */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#141921]">
                    Sistem Pengoperasian
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      {
                        id: 'manual' as AwningOperation,
                        title: 'Manual (Hand Crank)',
                        sub: 'Standar bawaan set',
                      },
                      {
                        id: 'motorized' as AwningOperation,
                        title: 'Motorized System',
                        sub: `Diskon -${settings.rollerMotorizedClientDiscountPct}%`,
                      },
                    ].map((op) => (
                      <button
                        key={op.id}
                        type="button"
                        onClick={() => onChangeDraft({ awningOperation: op.id })}
                        className={`p-3 rounded-lg border text-left transition-colors ${
                          draft.awningOperation === op.id
                            ? 'border-[#1E5C53] bg-[#1E5C53]/[0.05]'
                            : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                        }`}
                      >
                        <div className="text-xs font-semibold text-[#141921]">{op.title}</div>
                        <div className="text-[11px] text-[#525B6B] mt-0.5">{op.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Motor Package Selector */}
                {draft.awningOperation === 'motorized' && (
                  <div>
                    <label
                      htmlFor="awning-motor-select"
                      className="block text-xs font-medium text-[#525B6B] mb-1.5"
                    >
                      Pilih Paket Motor (5 Pilihan — Diskon {settings.rollerMotorizedClientDiscountPct}%)
                    </label>
                    <select
                      id="awning-motor-select"
                      value={draft.awningMotorId}
                      onChange={(e) => onChangeDraft({ awningMotorId: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                    >
                      {AWNING_MOTOR_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.title} —{' '}
                          {formatRupiah(
                            applyDiscount(
                              pkg.pricePerSet,
                              settings.rollerMotorizedClientDiscountPct
                            )
                          )}
                          /set
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Cover Box / Flassing & Bracket Options */}
                <div className="space-y-2.5 pt-2 border-t border-[#E2E5EC]">
                  <div className="text-xs font-semibold text-[#141921]">
                    Cover Box &amp; Komponen Tambahan (Diskon -{settings.rollerClientDiscountPct}%)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <label className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-[#E2E5EC] bg-[#FAFBFC] cursor-pointer text-xs">
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={draft.awningIncludeBoxCover}
                          onChange={(e) =>
                            onChangeDraft({ awningIncludeBoxCover: e.target.checked })
                          }
                          className="accent-[#1E5C53] w-4 h-4"
                        />
                        <span className="font-medium text-[#141921]">
                          Flassing / Cover Box
                        </span>
                      </span>
                      <span className="font-mono text-[11px] text-[#525B6B]">
                        {formatRupiah(
                          applyDiscount(
                            AWNING_COMPONENTS.flassingCoverBoxPerMeter,
                            settings.rollerClientDiscountPct
                          )
                        )}
                        /m¹
                      </span>
                    </label>

                    <label className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-[#E2E5EC] bg-[#FAFBFC] cursor-pointer text-xs">
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={draft.awningIncludeEndCap}
                          onChange={(e) =>
                            onChangeDraft({ awningIncludeEndCap: e.target.checked })
                          }
                          className="accent-[#1E5C53] w-4 h-4"
                        />
                        <span className="font-medium text-[#141921]">
                          End Cap Box Cover (2 pcs)
                        </span>
                      </span>
                      <span className="font-mono text-[11px] text-[#525B6B]">
                        {formatRupiah(
                          applyDiscount(
                            AWNING_COMPONENTS.endCapBoxCoverPerPcs * 2,
                            settings.rollerClientDiscountPct
                          )
                        )}
                      </span>
                    </label>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                    <div>
                      <label className="block text-[11px] text-[#525B6B] mb-1">
                        Bracket Box (pcs)
                      </label>
                      <NumberInput
                        integer
                        min={0}
                        max={20}
                        value={draft.awningBracketBoxQty}
                        emptyFallback={0}
                        onValueChange={(val) =>
                          onChangeDraft({ awningBracketBoxQty: val ?? 0 })
                        }
                        className="w-full px-2.5 py-1.5 font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#525B6B] mb-1">
                        Central Wheel (pcs)
                      </label>
                      <NumberInput
                        integer
                        min={0}
                        max={10}
                        value={draft.awningCentralWheelQty}
                        emptyFallback={0}
                        onValueChange={(val) =>
                          onChangeDraft({ awningCentralWheelQty: val ?? 0 })
                        }
                        className="w-full px-2.5 py-1.5 font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                      />
                    </div>
                    <div className="col-span-2 grid grid-cols-3 gap-2">
                      <div className="col-span-2">
                        <label className="block text-[11px] text-[#525B6B] mb-1">
                          Bracket Ceiling
                        </label>
                        <select
                          value={draft.awningBracketCeilingId}
                          onChange={(e) =>
                            onChangeDraft({
                              awningBracketCeilingId: e.target.value as AwningBracketCeilingId,
                            })
                          }
                          className="w-full px-2 py-1.5 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                        >
                          {AWNING_CEILING_BRACKETS.map((b) => (
                            <option key={b.id} value={b.id}>
                              {b.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#525B6B] mb-1">Qty</label>
                        <NumberInput
                          integer
                          min={0}
                          max={20}
                          value={draft.awningBracketCeilingQty}
                          emptyFallback={0}
                          onValueChange={(val) =>
                            onChangeDraft({ awningBracketCeilingQty: val ?? 0 })
                          }
                          className="w-full px-2 py-1.5 font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Extra Arms */}
                  <div className="grid grid-cols-3 gap-2.5 text-xs">
                    <div className="col-span-2">
                      <label className="block text-[11px] text-[#525B6B] mb-1">
                        Extra Folding Arm (sepasang)
                      </label>
                      <select
                        value={draft.awningExtraArmId}
                        onChange={(e) => {
                          const nextArm = e.target.value as AwningArmId;
                          onChangeDraft({
                            awningExtraArmId: nextArm,
                            awningExtraArmQty:
                              nextArm !== 'none' && draft.awningExtraArmQty === 0
                                ? 1
                                : draft.awningExtraArmQty,
                          });
                        }}
                        className="w-full px-2.5 py-1.5 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                      >
                        {AWNING_ARMS.map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.label}
                            {a.pricePerPair > 0
                              ? ` — ${formatRupiah(
                                  applyDiscount(
                                    a.pricePerPair,
                                    settings.rollerClientDiscountPct
                                  )
                                )}`
                              : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#525B6B] mb-1">
                        Jml Pasang
                      </label>
                      <NumberInput
                        integer
                        min={0}
                        max={10}
                        value={draft.awningExtraArmQty}
                        emptyFallback={0}
                        onValueChange={(val) =>
                          onChangeDraft({ awningExtraArmQty: val ?? 0 })
                        }
                        className="w-full px-2.5 py-1.5 font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {calc.warnings.map((msg, i) => (
                        <div key={i}>{msg}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : isKanopiMode ? (
              <div className="space-y-4">
                {/* Jenis Kanopi: Lipat (Hal. 36) vs Permanen (Hal. 37) */}
                <div className="grid grid-cols-2 gap-2">
                  {[
                    {
                      id: 'lipat' as KanopiKind,
                      title: 'Kanopi Lipat (Hal. 36)',
                      sub: 'Matriks set · Bisa dilipat',
                    },
                    {
                      id: 'permanen' as KanopiKind,
                      title: 'Kanopi Permanen (Hal. 37)',
                      sub: '6 model · Hitung per m²',
                    },
                  ].map((k) => (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => onChangeDraft({ kanopiKind: k.id })}
                      className={`p-3 rounded-lg border text-left transition-colors ${
                        draft.kanopiKind === k.id
                          ? 'border-[#1E5C53] bg-[#1E5C53]/[0.05]'
                          : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                      }`}
                    >
                      <div className="text-xs font-semibold text-[#141921]">{k.title}</div>
                      <div className="text-[11px] text-[#525B6B] mt-0.5">{k.sub}</div>
                    </button>
                  ))}
                </div>

                {draft.kanopiKind === 'lipat' ? (
                  <>
                    {/* Model Kanopi Lipat */}
                    <div className="grid grid-cols-2 gap-2">
                      {KANOPI_LIPAT_MODELS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => onChangeDraft({ kanopiLipatModel: m.id })}
                          className={`p-2.5 rounded-lg border text-left text-xs transition-colors ${
                            draft.kanopiLipatModel === m.id
                              ? 'border-[#1E5C53] bg-[#1E5C53]/[0.05] text-[#1E5C53] font-semibold'
                              : 'border-[#E2E5EC] bg-white text-[#525B6B]'
                          }`}
                        >
                          {m.name}
                        </button>
                      ))}
                    </div>

                    {/* Matched Tier Summary */}
                    <div className="p-3.5 rounded-lg bg-[#F7FAF9] border border-[#CBE0DC] flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div>
                        <div className="font-semibold text-[#141921]">
                          Tier Matriks Kanopi Lipat (Hal. 36)
                        </div>
                        <div className="text-[#525B6B] mt-0.5 tabular-nums">
                          Lebar {kanopiLipatMatch.row.widthLabel} × Depan {kanopiLipatMatch.col.label}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] text-[#525B6B]">
                          Harga Jual (-{settings.rollerClientDiscountPct}%)
                        </div>
                        <div className="font-mono font-semibold text-[#1E5C53] tabular-nums">
                          {formatRupiah(
                            applyDiscount(kanopiLipatMatch.price, settings.rollerClientDiscountPct)
                          )}{' '}
                          / set
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  /* Kanopi Permanen Controls */
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-[#525B6B] mb-1.5">
                        Model Kanopi Permanen (6 Pilihan)
                      </label>
                      <select
                        value={draft.kanopiPermanenModel}
                        onChange={(e) =>
                          onChangeDraft({
                            kanopiPermanenModel: Number(e.target.value) as KanopiPermanenModel,
                          })
                        }
                        className="w-full px-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                      >
                        {KANOPI_PERMANEN_MODELS.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.name} — Rumus {m.formulaLabel}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#525B6B] mb-1.5">
                        Material Rangka (Diskon -{settings.rollerClientDiscountPct}%)
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {KANOPI_FRAME_MATERIALS.map((fm) => (
                          <button
                            key={fm.id}
                            type="button"
                            onClick={() => onChangeDraft({ kanopiFrameMaterial: fm.id })}
                            className={`p-2.5 rounded-lg border text-left transition-colors ${
                              draft.kanopiFrameMaterial === fm.id
                                ? 'border-[#1E5C53] bg-[#1E5C53]/[0.05]'
                                : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                            }`}
                          >
                            <div className="text-xs font-semibold text-[#141921]">
                              {fm.shortLabel}
                            </div>
                            <div className="text-[10px] text-[#525B6B]">{fm.spec}</div>
                            <div className="font-mono text-[11px] font-semibold text-[#1E5C53] mt-1 tabular-nums">
                              {formatRupiah(
                                applyDiscount(
                                  kanopiPermanenModel.pricesPerM2[fm.id],
                                  settings.rollerClientDiscountPct
                                )
                              )}
                              /m²
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block text-[11px] text-[#525B6B] mb-1">
                          {kanopiPermanenModel.formulaType === 'standard'
                            ? 'Tinggi Sisi — A (cm)'
                            : 'Tinggi Busur — 1 (cm)'}
                        </label>
                        <NumberInput
                          min={20}
                          max={600}
                          value={draft.kanopiSideHeightCm}
                          showZero={false}
                          emptyFallback={0}
                          onValueChange={(val) =>
                            onChangeDraft({ kanopiSideHeightCm: val ?? 0 })
                          }
                          className="w-full px-3 py-2 font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#525B6B] mb-1">
                          {kanopiPermanenModel.formulaType === 'standard'
                            ? 'Miring / Kedepan — B (cm)'
                            : 'Panjang Atas / Bentang — 2 (cm)'}
                        </label>
                        <NumberInput
                          min={20}
                          max={800}
                          value={draft.kanopiSlopeDepthCm}
                          showZero={false}
                          emptyFallback={0}
                          onValueChange={(val) =>
                            onChangeDraft({ kanopiSlopeDepthCm: val ?? 0 })
                          }
                          className="w-full px-3 py-2 font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-[#F7FAF9] border border-[#CBE0DC] flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div>
                        <div className="font-semibold text-[#141921]">
                          Volume {kanopiPermanenModel.formulaLabel}
                        </div>
                        <div className="text-[11px] text-[#525B6B]">
                          Hitung aktual: {formatNumber(kanopiPermanenVol.rawVolumeM2, 2)} m² · Min. order 6,00 m²
                        </div>
                      </div>
                      <div className="font-mono font-semibold text-[#1E5C53] tabular-nums">
                        {formatNumber(kanopiPermanenVol.billedVolumeM2, 2)} m² / unit
                      </div>
                    </div>
                  </div>
                )}

                <div className="text-[11px] text-[#525B6B]">
                  Bahan: <strong className="text-[#141921]">{KANOPI_COMMON.fabricNote}</strong>
                </div>

                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {calc.warnings.map((msg, i) => (
                        <div key={i}>{msg}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : isRomanMode ? (
              <div className="space-y-4">
                <RomanCalculatorPanel
                  settings={settings}
                  values={{
                    romanMode: draft.romanMode,
                    romanBarsRowId: draft.romanBarsRowId,
                    romanBarsChainHD: draft.romanBarsChainHD,
                    romanShadeRowId: draft.romanShadeRowId,
                    romanShadeSystemId: draft.romanShadeSystemId,
                    romanShadeDouble: draft.romanShadeDouble,
                    romanShadeIncludeFuring: draft.romanShadeIncludeFuring,
                    romanValanceStyle: draft.romanValanceStyle,
                    romanBackingBarType: draft.romanBackingBarType,
                    romanBackingBarMeters: draft.romanBackingBarMeters,
                    romanEndCupQty: draft.romanEndCupQty,
                    romanRingBarQty: draft.romanRingBarQty,
                    romanMetalConnectorQty: draft.romanMetalConnectorQty,
                    romanIncludeBox50Motorized: draft.romanIncludeBox50Motorized,
                    romanMotorOption: draft.romanMotorOption,
                    romanTrackId: draft.romanTrackId,
                    romanTrackPurchaseMode: draft.romanTrackPurchaseMode,
                    romanTrackPaketQty: draft.romanTrackPaketQty,
                  }}
                  onPatch={(patch) => onChangeDraft(patch)}
                />
                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {calc.warnings.map((msg, i) => (
                        <div key={i}>{msg}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : isRailMode ? (
              <div className="space-y-4">
                <RailCalculatorPanel
                  settings={settings}
                  values={{
                    railMode: draft.railMode,
                    railManualId: draft.railManualId,
                    railManualVariantId: draft.railManualVariantId,
                    railPurchaseUnit: draft.railPurchaseUnit,
                    railManualUnitQty: draft.railManualUnitQty,
                    railCurved: draft.railCurved,
                    railBendingToolId: draft.railBendingToolId,
                    railMotorBrand: draft.railMotorBrand,
                    railMotorTrackId: draft.railMotorTrackId,
                    railMotorId: draft.railMotorId,
                    railControllerId: draft.railControllerId,
                    railSnakeFold: draft.railSnakeFold,
                    railMotorInstallArea: draft.railMotorInstallArea,
                    railDecoBrand: draft.railDecoBrand,
                    railDecoFinish: draft.railDecoFinish,
                    railDecoStyle: draft.railDecoStyle,
                    railDecoRodQty: draft.railDecoRodQty,
                    railDecoEndCapType: draft.railDecoEndCapType,
                    railDecoEndCapQty: draft.railDecoEndCapQty,
                    railDecoBracketQty: draft.railDecoBracketQty,
                    railDecoRingQty: draft.railDecoRingQty,
                  }}
                  onPatch={(patch) => onChangeDraft(patch)}
                />
                {calc.warnings && calc.warnings.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {calc.warnings.map((msg, i) => (
                        <div key={i}>{msg}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <UmumGordenPanel
                sheerProducts={sheerProducts}
                selectedProduct={selectedProduct}
                selectedSheer={selectedSheer}
                settings={settings}
                values={{
                  widthCm: draft.widthCm,
                  heightCm: draft.heightCm,
                  qty: draft.qty,
                  mountType: draft.mountType,
                  curtainStyle: draft.curtainStyle,
                  pleatRatio: draft.pleatRatio,
                  railType: draft.railType,
                  includeRail: draft.includeRail,
                  includeSheer: draft.includeSheer,
                  curtainFabricWidthOption: draft.curtainFabricWidthOption,
                  curtainCustomFabricWidthCm: draft.curtainCustomFabricWidthCm,
                  curtainFullnessOption: draft.curtainFullnessOption,
                  curtainCustomFullness: draft.curtainCustomFullness,
                  curtainPatternType: draft.curtainPatternType,
                  curtainPatternMatch: draft.curtainPatternMatch,
                  curtainPatternRepeatCm: draft.curtainPatternRepeatCm,
                  curtainSewingMethod: draft.curtainSewingMethod,
                  curtainHematAllowance: draft.curtainHematAllowance,
                  curtainOpeningType: draft.curtainOpeningType,
                  curtainMountingType: draft.curtainMountingType,
                  curtainFabricCode: draft.curtainFabricCode,
                  curtainPriceOverridePerMeter: draft.curtainPriceOverridePerMeter,
                  curtainVitraseWidthOption: draft.curtainVitraseWidthOption,
                  curtainVitraseCustomWidthCm: draft.curtainVitraseCustomWidthCm,
                  curtainVitraseFullness: draft.curtainVitraseFullness,
                  curtainVitraseCode: draft.curtainVitraseCode,
                  curtainVitrasePriceOverridePerMeter: draft.curtainVitrasePriceOverridePerMeter,
                  curtainRailName: draft.curtainRailName,
                  curtainRailPriceOverridePerMeter: draft.curtainRailPriceOverridePerMeter,
                  curtainIncludeTassel: draft.curtainIncludeTassel,
                  curtainTasselPricePerPasang: draft.curtainTasselPricePerPasang,
                  curtainIncludeSewingFee: draft.curtainIncludeSewingFee,
                  curtainInstallFeeOverridePerUnit: draft.curtainInstallFeeOverridePerUnit,
                }}
                onSelectSheer={(sheerId) =>
                  onChangeDraft({
                    sheerProductId: sheerId,
                    curtainVitrasePriceOverridePerMeter: undefined,
                  })
                }
                onPatch={(patch) => onChangeDraft(patch)}
              />
            )}

            {/* Install toggle + field note */}
            <div className="pt-3 border-t border-[#E2E5EC] space-y-3">
              {!isSkylightMode && !(isRailMode && draft.railMode === 'motorized') && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.includeInstall}
                    onChange={(e) => onChangeDraft({ includeInstall: e.target.checked })}
                    className="accent-[#1E5C53] w-4 h-4"
                  />
                  <span className="text-xs">
                    <span className="font-semibold text-[#141921]">Jasa Pemasangan</span>
                    <span className="text-[#525B6B] ml-1.5 tabular-nums">
                      ({isMonsoonMode && draft.rollerInstallMode === 'per_m2'
                        ? `${formatRupiah(MONSOON_ADDONS.installPerSetNetto)}/set`
                        : isPvcStripMode && draft.rollerInstallMode === 'per_m2'
                        ? `${formatRupiah(PVC_STRIP_PRICES.installRatePerM2Netto)}/m² (min. ${PVC_STRIP_PRICES.installMinM2} m²)`
                        : isJipprollMode && draft.rollerInstallMode === 'per_m2'
                        ? `${formatRupiah(JIPPROLL_INSTALL_RATE_PER_M2_NETTO)}/m² (min. ${jipprollSpec.minInstallVolM2} m² netto)`
                        : isHnhMode && draft.rollerInstallMode === 'per_m2'
                        ? `${formatRupiah(HNH_COMMON_COMPONENTS.installRatePerMNetto)}/m' (min. ${HNH_COMMON_COMPONENTS.installMinM} m' netto)`
                        : isAwningMode && draft.rollerInstallMode === 'per_m2'
                        ? `${formatRupiah(AWNING_COMPONENTS.installRatePerM2Netto)}/m² (min. ${AWNING_COMPONENTS.installMinM2} m² netto)`
                        : isKanopiMode && draft.rollerInstallMode === 'per_m2'
                        ? `${formatRupiah(KANOPI_COMMON.installRatePerM2Netto)}/m² (min. ${KANOPI_COMMON.installMinM2} m² netto)`
                        : isRomanMode && draft.rollerInstallMode === 'per_m2'
                        ? `${formatRupiah(ROMAN_ADDONS.installRatePerM2Netto)}/m² (min. ${ROMAN_ADDONS.installMinM2} m² netto)`
                        : isRailMode && draft.rollerInstallMode === 'per_m2'
                        ? `${formatRupiah(RAIL_COMMON.installManualPerMeterNetto)}/m¹ (min. ${RAIL_COMMON.installManualMinM} m¹ netto)`
                        : isAnyMatrixMode && draft.rollerInstallMode === 'per_m2'
                        ? `${formatRupiah(settings.rollerInstallRatePerM2)}/m²`
                        : `${formatRupiah(settings.installFeePerUnit)}/unit`})
                    </span>
                  </span>
                </label>

                {isAnyMatrixMode && draft.includeInstall && (
                  <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded text-[11px]">
                    <button
                      type="button"
                      onClick={() => onChangeDraft({ rollerInstallMode: 'per_m2' })}
                      className={`px-2 py-0.5 rounded font-medium ${
                        draft.rollerInstallMode === 'per_m2'
                          ? 'bg-white text-[#141921] shadow-xs'
                          : 'text-[#525B6B]'
                      }`}
                    >
                      {isMonsoonMode ? 'Per set' : isRailMode || isHnhMode ? 'Per m¹' : 'Per m²'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeDraft({ rollerInstallMode: 'per_unit' })}
                      className={`px-2 py-0.5 rounded font-medium ${
                        draft.rollerInstallMode === 'per_unit'
                          ? 'bg-white text-[#141921] shadow-xs'
                          : 'text-[#525B6B]'
                      }`}
                    >
                      Per unit
                    </button>
                  </div>
                )}
              </div>
              )}

              <div>
                <label htmlFor="win-notes" className="block text-xs font-medium text-[#525B6B] mb-1">
                  Catatan Survei Lapangan
                </label>
                <input
                  id="win-notes"
                  type="text"
                  value={draft.notes}
                  onChange={(e) => onChangeDraft({ notes: e.target.value })}
                  placeholder="Misal: rantai kanan, plafon gipsum perlu fischer, sisa lantai 2 cm..."
                  className="w-full px-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>
      </section>

      {/* 6. Tombol Tambah Unit untuk Ruangan yang Sama */}
      {!draft.editingWindowId && (
        <button
          type="button"
          onClick={() => {
            onAddRoomUnit(currentWindowItem);
            const el = document.getElementById('detail-unit-section');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }}
          className="w-full flex items-center justify-center gap-2 py-3.5 px-4 text-sm font-semibold text-[#1E5C53] bg-[#F2F7F6] hover:bg-[#E4EFEA] border-2 border-dashed border-[#1E5C53]/45 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Tambah Unit untuk Ruangan yang Sama
        </button>
      )}

      {/* 7. Total */}
      <section className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden">
        <div className="p-4 sm:p-5 bg-[#141921] text-white">
          <div className="flex items-center justify-between text-xs text-slate-300 gap-2">
            <span className="font-semibold uppercase tracking-wide">
              {isMultiUnit
                ? `Total · ${draft.roomName.trim() || 'Ruangan'}`
                : 'Total'}
            </span>
            <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
                  {isMultiUnit
                    ? `${liveRoomEntries.length} unit · ${totalRoomUnitsCount} set`
                    : draft.widthCm > 0 && (isRailMode || draft.heightCm > 0)
                    ? `${draft.widthCm} × ${draft.heightCm} cm · ${draft.qty} unit`
                    : 'Ukuran belum diisi'}
                </span>
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums mt-1 tracking-tight">
                {formatRupiah(isMultiUnit ? multiCalcSummary.totalSell : calc.totalSell)}
              </div>
              <p className="text-xs text-slate-300 mt-1.5">
                {isMultiUnit
                  ? `Gabungan ${liveRoomEntries.length} unit dengan kain, varian & aksesoris masing-masing.`
                  : calc.breakdownText}
              </p>
            </div>

            <div className="p-4 sm:p-5 space-y-2.5 text-xs">
              {isMultiUnit && (
                <div className="pb-2.5 mb-2 border-b border-[#E2E5EC] space-y-1.5">
                  <div className="text-[11px] font-semibold text-[#525B6B]">
                    Ringkasan Unit di Ruangan Ini
                  </div>
                  {liveRoomEntries.map((entry, idx) => {
                    const isActive = entry.id === activeUnitId;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => onSwitchRoomUnit(entry.id, currentWindowItem)}
                        className={`w-full text-left flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border transition-colors ${
                          isActive
                            ? 'bg-[#F2F7F6] border-[#1E5C53]'
                            : 'bg-[#F7F8FA] border-[#EEF0F4] hover:border-[#CBD2DC]'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-3 h-3 rounded-sm border border-black/15 shrink-0"
                            style={{ backgroundColor: entry.item.colorHexSnapshot }}
                          />
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-[#141921] truncate">
                              {entry.item.unitLabel?.trim() || `Unit ${idx + 1}`}{' '}
                              <span className="font-mono font-normal text-[#525B6B]">
                                {entry.item.widthCm > 0 && (entry.draft.useRailMatrix || entry.item.heightCm > 0)
                                  ? `${entry.item.widthCm}×${entry.item.heightCm} cm`
                                  : 'Belum diisi'}
                                {entry.item.qty > 1 ? ` ×${entry.item.qty}` : ''}
                              </span>
                            </div>
                            <div className="text-[10px] text-[#525B6B] truncate">
                              {entry.item.productNameSnapshot}
                              {showCostMargin && !isSharpPointItem(entry.draft) && (
                                <span className="text-[#8B93A3]"> · Tanpa modal</span>
                              )}
                            </div>
                          </div>
                        </div>
                        <span className="font-mono text-[11px] font-semibold text-[#141921] tabular-nums shrink-0">
                          {formatRupiah(entry.item.calc.totalSell)}
                        </span>
                      </button>
                    );
                  })}
                  <div className="text-[10px] font-medium text-[#525B6B] pt-1">
                    Rincian biaya unit aktif ({draft.unitLabel.trim() || `Unit ${liveRoomEntries.findIndex((e) => e.id === activeUnitId) + 1}`}):
                  </div>
                </div>
              )}

              <div className="flex justify-between">
                <span className="text-[#525B6B]">
                  {isCurtain
                    ? 'Kain Utama'
                    : isRollerMode
                    ? 'Roller Blinds'
                    : isRollerOutdoorMode
                    ? 'Roller Blinds Outdoor'
                    : isVerticalMode
                    ? 'Vertical Blinds'
                    : isVenetianMode
                    ? 'Venetian Blinds'
                    : isWoodenMode
                    ? 'Wooden Blinds (WPS)'
                    : isZebraMode
                    ? selectedZebraFamily.name
                    : isMonsoonMode
                    ? 'Monsoon Blinds'
                    : isPvcStripMode
                    ? 'PVC Strip Curtain'
                    : isSkylightMode
                    ? `Skylight ${draft.skylightModel === 'roman' ? 'Roman' : 'Flat'}`
                    : isJipprollMode
                    ? jipprollSpec.name
                    : isHnhMode
                    ? draft.hnhFabricMode === 'none'
                      ? 'Kain (Rel Saja)'
                      : draft.hnhFabricMode === 'home_curtain'
                      ? 'Kain Gorden Rumah'
                      : 'Kain RS / Jaring'
                    : isAwningMode
                    ? 'Awning Retractable'
                    : isKanopiMode
                    ? draft.kanopiKind === 'lipat'
                      ? 'Kanopi Lipat'
                      : 'Kanopi Permanen'
                    : isRomanMode
                    ? draft.romanMode === 'bars'
                      ? 'Roman Bars'
                      : draft.romanMode === 'shade'
                      ? 'Roman Shade'
                      : 'Roman Track'
                    : isRailMode
                    ? draft.railMode === 'manual'
                      ? 'Rel Manual'
                      : draft.railMode === 'motorized'
                      ? 'Rel Motorized'
                      : 'Rel Dekoratif'
                    : 'Material Blinds'}{' '}
                  ({formatNumber(calc.billingQty, isCurtain ? 2 : isHnhMode ? 1 : (isMonsoonMode && draft.monsoonMode === 'grid') || isSkylightMode || isJipprollMode || isAwningMode || (isKanopiMode && draft.kanopiKind === 'lipat') || (isRomanMode && draft.romanMode === 'tracks' && draft.romanTrackPurchaseMode === 'paket_10') || (isRailMode && draft.railMode === 'manual' && draft.railPurchaseUnit !== 'per_meter') || (isRailMode && draft.railMode === 'dekoratif') ? 0 : 2)}{' '}
                  {isCurtain
                    ? 'm'
                    : isPvcStripMode || isHnhMode || (isRomanMode && draft.romanMode === 'tracks' && draft.romanTrackPurchaseMode === 'per_meter') || (isRailMode && (draft.railMode === 'motorized' || (draft.railMode === 'manual' && draft.railPurchaseUnit === 'per_meter')))
                    ? 'm¹'
                    : isRailMode && draft.railMode === 'manual' && draft.railPurchaseUnit === 'paket_20'
                    ? 'paket'
                    : isRailMode && ((draft.railMode === 'manual' && (draft.railPurchaseUnit === 'per_batang' || draft.railPurchaseUnit === 'batang_kosong')) || draft.railMode === 'dekoratif')
                    ? 'btg'
                    : isRomanMode && draft.romanMode === 'tracks' && draft.romanTrackPurchaseMode === 'paket_10'
                    ? 'paket'
                    : (isMonsoonMode && draft.monsoonMode === 'grid') || isSkylightMode || isJipprollMode || isAwningMode || (isKanopiMode && draft.kanopiKind === 'lipat')
                    ? 'set'
                    : isRollerMode &&
                      selectedRollerRow.isSystemOnly &&
                      draft.rollerSystemId === 'fabric_only'
                    ? 'mT'
                    : isRollerMode && selectedRollerRow.isSystemOnly
                    ? 'mL'
                    : isVerticalMode && selectedVerticalRow.isSystemOnly
                    ? 'mL'
                    : isVerticalMode && draft.verticalSystemId === 'fabric_only'
                    ? 'mT'
                    : isZebraMode && selectedZebraRow.isSystemOnly
                    ? 'mL'
                    : 'm²'}
                  )
                </span>
                <span className="font-mono font-medium text-[#141921] tabular-nums">
                  {formatRupiah(calc.materialSell)}
                </span>
              </div>

              {calc.sheerSell > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#525B6B]">
                    Vitrase ({formatNumber(calc.fabricMetersSheer, 2)} m)
                  </span>
                  <span className="font-mono font-medium text-[#141921] tabular-nums">
                    {formatRupiah(calc.sheerSell)}
                  </span>
                </div>
              )}

              {calc.railSell > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#525B6B]">
                    {isCurtain ? 'Rel & Bracket' : 'Cover Box'} ({formatNumber(calc.railMetersMain, 1)} m)
                  </span>
                  <span className="font-mono font-medium text-[#141921] tabular-nums">
                    {formatRupiah(calc.railSell)}
                  </span>
                </div>
              )}

              {calc.sewingSell > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#525B6B]">Ongkos Jahit</span>
                  <span className="font-mono font-medium text-[#141921] tabular-nums">
                    {formatRupiah(calc.sewingSell)}
                  </span>
                </div>
              )}

              {Boolean(calc.addonsSell && calc.addonsSell > 0) && (
                <div className="flex justify-between gap-3">
                  <span className="text-[#525B6B] truncate">
                    Tambahan ({calc.addonsLabel || 'Aksesori'})
                  </span>
                  <span className="font-mono font-medium text-[#141921] tabular-nums shrink-0">
                    {formatRupiah(calc.addonsSell || 0)}
                  </span>
                </div>
              )}

              {calc.installSell > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#525B6B]">Jasa Pemasangan</span>
                  <span className="font-mono font-medium text-[#141921] tabular-nums">
                    {formatRupiah(calc.installSell)}
                  </span>
                </div>
              )}

              {/* Material quick facts */}
              <div className="pt-2.5 mt-2.5 border-t border-[#E2E5EC] grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-[11px] text-[#525B6B]">
                    {isMultiUnit ? 'Total Luas' : 'Luas Asli'}
                  </div>
                  <div className="font-mono text-xs font-semibold text-[#141921] tabular-nums mt-0.5">
                    {formatNumber(isMultiUnit ? multiCalcSummary.actualAreaM2 : calc.actualAreaM2, 2)} m²
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#525B6B]">
                    {isMultiUnit ? 'Total Set' : isCurtain ? 'Ring / Hook' : 'Unit / Set'}
                  </div>
                  <div className="font-mono text-xs font-semibold text-[#141921] tabular-nums mt-0.5">
                    {isMultiUnit
                      ? `${totalRoomUnitsCount} set`
                      : isCurtain
                      ? `${calc.ringsOrHooks} pcs`
                      : `${totalRoomUnitsCount} set`}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#525B6B]">Bracket</div>
                  <div className="font-mono text-xs font-semibold text-[#141921] tabular-nums mt-0.5">
                    {isMultiUnit ? multiCalcSummary.bracketsCount : calc.bracketsCount} pcs
                  </div>
                </div>
              </div>

              {/* Optional internal cost & margin view (SharpPoint only) */}
              {showCostMargin && hasSharpPointInView && (
                <div className="mt-2.5 border-t border-b border-[#B7DFC9] bg-[#E9F7EF] -mx-4 sm:-mx-5 px-4 sm:px-5 py-2.5 space-y-1 text-xs">
                  {isMultiUnit && multiCalcSummary.sharpPointUnitCount < liveRoomEntries.length && (
                    <div className="text-[10px] font-medium text-[#355A55]">
                      Khusus SharpPoint ({multiCalcSummary.sharpPointUnitCount} dari {liveRoomEntries.length} unit)
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[#355A55]">Modal: </span>
                      <span className="font-mono font-medium text-[#141921] tabular-nums">
                        {formatRupiah(
                          isMultiUnit ? multiCalcSummary.sharpPointTotalCost : calc.totalCost
                        )}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#355A55]">Est. Laba: </span>
                      <span className="font-mono font-semibold text-[#1E5C53] tabular-nums">
                        {formatRupiah(
                          isMultiUnit
                            ? multiCalcSummary.sharpPointEstimatedProfit
                            : calc.estimatedProfit
                        )}{' '}
                        (
                        {isMultiUnit
                          ? multiCalcSummary.sharpPointMarginPercent
                          : calc.marginPercent}
                        %)
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-3 space-y-2">
                {hasIncompleteUnit && (
                  <p className="text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                    Lengkapi ukuran lebar &amp; tinggi pada semua unit sebelum menyimpan.
                  </p>
                )}
                <button
                  type="button"
                  onClick={handleSaveToProject}
                  disabled={hasIncompleteUnit}
                  className={`w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white rounded-lg transition-colors ${
                    hasIncompleteUnit
                      ? 'bg-[#94A0AD] cursor-not-allowed'
                      : 'bg-[#1E5C53] hover:bg-[#174942]'
                  }`}
                >
                  {draft.editingWindowId ? (
                    <>
                      <Save className="w-4 h-4" />
                      Perbarui Item Jendela
                    </>
                  ) : isMultiUnit ? (
                    <>
                      <Plus className="w-4 h-4" />
                      Simpan Semua ({liveRoomEntries.length} Unit) ke Proyek {activeProject ? `(${activeProject.clientName})` : ''}
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      Simpan ke Proyek {activeProject ? `(${activeProject.clientName})` : ''}
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>
    </div>
  );
}
