import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Eye,
  EyeOff,
  Plus,
  RotateCcw,
  Save,
  Search,
} from 'lucide-react';
import {
  BusinessSettings,
  CatalogItem,
  CATEGORY_LABELS,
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
  RailType,
  RollerSystemId,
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
  calculateSharpPointMonsoon,
  calculateSharpPointRoller,
  calculateSharpPointVenetian,
  calculateSharpPointVertical,
  calculateSharpPointWooden,
  calculateSharpPointZebra,
  calculateWindowItem,
  formatNumber,
  formatRupiah,
} from '../utils/calculator';
import {
  SHARPPOINT_ROLLER_MATRIX,
  SHARPPOINT_SYSTEMS,
  applyDiscount,
  getRollerMatrixRow,
  getRollerSystem,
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
import { WindowVisualizer } from './WindowVisualizer';
import { CatalogSwatch } from './CatalogSwatch';

export interface CalculatorDraft {
  editingWindowId: string | null;
  roomName: string;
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
  customFabricColor?: string | null;
  notes: string;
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
  onSaveWindow: (projectId: string, item: WindowItem, isEdit: boolean) => void;
  onOpenProject: (projectId: string) => void;
}

const ROOM_PRESETS = [
  'Ruang Tamu',
  'Kamar Utama',
  'Kamar Anak',
  'Ruang Kerja',
  'Ruang Makan',
  'Dapur',
];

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
  onSaveWindow,
  onOpenProject,
}: CalculatorViewProps) {
  const [showCostMargin, setShowCostMargin] = useState(false);
  const [showQuickCreate, setShowQuickCreate] = useState(false);
  const [matrixSearch, setMatrixSearch] = useState('');
  const [verticalSearch, setVerticalSearch] = useState('');
  const [newClientName, setNewClientName] = useState('');
  const [newClientPhone, setNewClientPhone] = useState('');
  const [newClientAddress, setNewClientAddress] = useState('');

  const selectedProduct = useMemo(
    () => catalog.find((c) => c.id === draft.productId) || catalog[0],
    [catalog, draft.productId]
  );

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

  const isRollerMode = draft.useRollerMatrix;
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
  const isAnyMatrixMode =
    isRollerMode ||
    isVerticalMode ||
    isVenetianMode ||
    isWoodenMode ||
    isZebraMode ||
    isMonsoonMode;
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
    return selectedProduct;
  }, [
    isRollerMode,
    isVerticalMode,
    isVenetianMode,
    isWoodenMode,
    isZebraMode,
    isMonsoonMode,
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
    draft.rollerFabricCode,
    draft.rollerSystemId,
    draft.verticalFabricCode,
    draft.verticalSystemId,
    settings.rollerDealerDiscountPct,
    settings.rollerClientDiscountPct,
  ]);

  const calc = useMemo(() => {
    if (isRollerMode) {
      return calculateSharpPointRoller({
        widthCm: draft.widthCm,
        heightCm: draft.heightCm,
        qty: draft.qty,
        row: selectedRollerRow,
        systemId: draft.rollerSystemId,
        fabricCode: draft.rollerFabricCode || selectedRollerRow.codes[0],
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isVerticalMode) {
      return calculateSharpPointVertical({
        widthCm: draft.widthCm,
        heightCm: draft.heightCm,
        qty: draft.qty,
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
        widthCm: draft.widthCm,
        heightCm: draft.heightCm,
        qty: draft.qty,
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
        widthCm: draft.widthCm,
        heightCm: draft.heightCm,
        qty: draft.qty,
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
        widthCm: draft.widthCm,
        heightCm: draft.heightCm,
        qty: draft.qty,
        row: selectedZebraRow,
        systemId: effectiveZebraSystemId,
        includeInstall: draft.includeInstall,
        installMode: draft.rollerInstallMode,
        settings,
      });
    }
    if (isMonsoonMode) {
      return calculateSharpPointMonsoon({
        widthCm: draft.widthCm,
        heightCm: draft.heightCm,
        qty: draft.qty,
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
    return calculateWindowItem({
      widthCm: draft.widthCm,
      heightCm: draft.heightCm,
      qty: draft.qty,
      product: selectedProduct,
      pleatRatio: draft.pleatRatio,
      curtainStyle: draft.curtainStyle,
      railType: draft.railType,
      includeRail: draft.includeRail,
      includeSheer: draft.includeSheer,
      sheerProduct: selectedSheer,
      includeBoxCover: draft.includeBoxCover,
      includeInstall: draft.includeInstall,
      settings,
    });
  }, [
    draft,
    isRollerMode,
    isVerticalMode,
    isVenetianMode,
    isWoodenMode,
    isZebraMode,
    isMonsoonMode,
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

  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0] || null;

  const handleSaveToProject = () => {
    let targetProjectId = activeProject?.id;
    if (!targetProjectId) {
      targetProjectId = onCreateQuickProject('Survei Baru', '', '');
    }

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
    const monsoonProductName =
      draft.monsoonMode === 'grid'
        ? `SharpPoint Monsoon (${monsoonMatch.row.widthLabel} × ${monsoonMatch.col.label} · ${monsoonMatch.row.hardwareSpec})`
        : draft.monsoonMode === 'roller_xl'
        ? 'SharpPoint Monsoon Roller Type XL + Spring (0,6mm PVC)'
        : 'SharpPoint Monsoon Roller Type + Spring Oversize 50mm';

    const windowItem: WindowItem = {
      id: draft.editingWindowId || `win-${Date.now()}`,
      roomName: draft.roomName.trim() || 'Jendela Baru',
      widthCm: Math.max(10, Number(draft.widthCm) || 100),
      heightCm: Math.max(10, Number(draft.heightCm) || 100),
      qty: Math.max(1, Math.floor(Number(draft.qty) || 1)),
      mountType: draft.mountType,
      productId: isRollerMode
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
        : selectedProduct.id,
      productNameSnapshot: isRollerMode
        ? rollerProductName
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
        : selectedProduct.name,
      category: isRollerMode || isMonsoonMode
        ? 'roller'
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
        (isRollerMode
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
          : selectedProduct.colorHex),
      pleatRatio: draft.pleatRatio,
      curtainStyle: draft.curtainStyle,
      railType: draft.railType,
      includeRail: isCurtain ? draft.includeRail : false,
      includeSheer:
        !isAnyMatrixMode && selectedProduct.category === 'gorden' ? draft.includeSheer : false,
      sheerProductId:
        !isAnyMatrixMode &&
        selectedProduct.category === 'gorden' &&
        draft.includeSheer &&
        selectedSheer
          ? selectedSheer.id
          : undefined,
      sheerProductNameSnapshot:
        !isAnyMatrixMode &&
        selectedProduct.category === 'gorden' &&
        draft.includeSheer &&
        selectedSheer
          ? selectedSheer.name
          : undefined,
      includeBoxCover: isRollerMode
        ? draft.rollerSystemId === 'cover_box'
        : isZebraMode
        ? effectiveZebraSystemId !== 'eco_slim' && effectiveZebraSystemId !== 'fabric_only'
        : isVerticalMode || isVenetianMode || isWoodenMode || isMonsoonMode
        ? false
        : isBoxAllowed
        ? draft.includeBoxCover
        : false,
      includeInstall: draft.includeInstall,
      useRollerMatrix: isRollerMode,
      rollerRowId: isRollerMode ? selectedRollerRow.id : undefined,
      rollerSystemId: isRollerMode ? draft.rollerSystemId : undefined,
      rollerFabricCode: isRollerMode ? rollerCodeLabel : undefined,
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
      monsoonTubeId: isMonsoonMode ? draft.monsoonTubeId : undefined,
      monsoonJointId: isMonsoonMode ? draft.monsoonJointId : undefined,
      monsoonJointQty: isMonsoonMode ? draft.monsoonJointQty : undefined,
      monsoonIncludeHandCrankUnit: isMonsoonMode ? draft.monsoonIncludeHandCrankUnit : undefined,
      monsoonHandCrankStick: isMonsoonMode ? draft.monsoonHandCrankStick : undefined,
      monsoonIncludeDicksonTrim: isMonsoonMode ? draft.monsoonIncludeDicksonTrim : undefined,
      monsoonWireId: isMonsoonMode ? draft.monsoonWireId : undefined,
      monsoonAnchorId: isMonsoonMode ? draft.monsoonAnchorId : undefined,
      monsoonIncludeSikuL: isMonsoonMode ? draft.monsoonIncludeSikuL : undefined,
      monsoonIncludeBracketIdler: isMonsoonMode ? draft.monsoonIncludeBracketIdler : undefined,
      monsoonIncludeCarabiner: isMonsoonMode ? draft.monsoonIncludeCarabiner : undefined,
      monsoonBottomGuideId: isMonsoonMode ? draft.monsoonBottomGuideId : undefined,
      notes: draft.notes.trim(),
      calc,
    };

    onSaveWindow(targetProjectId, windowItem, Boolean(draft.editingWindowId));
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
    <div className="space-y-6">
      {/* Compact context bar: link directly to active survey project */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2E5EC]">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#141921]">
            {draft.editingWindowId ? 'Edit Ukuran Jendela' : 'Kalkulator & Survei'}
          </h1>
          <p className="text-sm text-[#525B6B] mt-0.5">
            Hitung kebutuhan kain, rel, dan luas blinds otomatis langsung di lokasi survei.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowCostMargin((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#525B6B] bg-white border border-[#E2E5EC] rounded-lg hover:text-[#141921] hover:border-[#CBD2DC] transition-colors whitespace-nowrap shrink-0"
          >
            {showCostMargin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showCostMargin ? 'Sembunyikan Modal' : 'Mode Harga Modal'}
          </button>
          <button
            type="button"
            onClick={onResetDraft}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#525B6B] bg-white border border-[#E2E5EC] rounded-lg hover:text-[#141921] hover:border-[#CBD2DC] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Main 2-column workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Measurement & specification form */}
        <div className="lg:col-span-7 space-y-5">
          {/* Active Project Selector */}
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

          {/* 01. Dimensi & Lokasi Ruangan */}
          <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 sm:p-5 space-y-4">
            <h2 className="text-sm font-semibold text-[#141921]">
              01. Ukuran & Posisi Jendela
            </h2>

            <div>
              <label htmlFor="room-name" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                Nama Ruangan
              </label>
              <input
                id="room-name"
                type="text"
                value={draft.roomName}
                onChange={(e) => onChangeDraft({ roomName: e.target.value })}
                placeholder="Misal: Ruang Tamu Utama"
                className="w-full px-3 py-2.5 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {ROOM_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => onChangeDraft({ roomName: preset })}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors ${
                      draft.roomName === preset
                        ? 'border-[#1E5C53] bg-[#1E5C53]/8 text-[#1E5C53]'
                        : 'border-[#E2E5EC] text-[#525B6B] hover:border-[#CBD2DC] hover:text-[#141921]'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label htmlFor="width-cm" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                  Lebar (cm)
                </label>
                <input
                  id="width-cm"
                  type="number"
                  inputMode="decimal"
                  min={10}
                  max={1500}
                  value={draft.widthCm || ''}
                  onChange={(e) => onChangeDraft({ widthCm: Number(e.target.value) })}
                  className="w-full px-3 py-2.5 text-base font-mono font-medium tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="height-cm" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                  Tinggi (cm)
                </label>
                <input
                  id="height-cm"
                  type="number"
                  inputMode="decimal"
                  min={10}
                  max={800}
                  value={draft.heightCm || ''}
                  onChange={(e) => onChangeDraft({ heightCm: Number(e.target.value) })}
                  className="w-full px-3 py-2.5 text-base font-mono font-medium tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="qty-unit" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                  Jumlah (unit)
                </label>
                <input
                  id="qty-unit"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={100}
                  value={draft.qty || ''}
                  onChange={(e) => onChangeDraft({ qty: Math.max(1, Number(e.target.value)) })}
                  className="w-full px-3 py-2.5 text-base font-mono font-medium tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                />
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
          </section>

          {/* 02. Pilihan Produk & Spesifikasi */}
          <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <h2 className="text-sm font-semibold text-[#141921]">
                02. Pilih Kain / Jenis Blinds
              </h2>

              <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded-lg w-fit overflow-x-auto max-w-full">
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: false,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
                      customFabricColor: null,
                    })
                  }
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    !isAnyMatrixMode
                      ? 'bg-white text-[#141921] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#141921]'
                  }`}
                >
                  Umum
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      useRollerMatrix: true,
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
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
                      useRollerMatrix: false,
                      useVerticalMatrix: true,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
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
                      useVerticalMatrix: false,
                      useVenetianMatrix: true,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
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
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: true,
                      useZebraMatrix: false,
                      useMonsoonMatrix: false,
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
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: true,
                      useMonsoonMatrix: false,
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
                      useVerticalMatrix: false,
                      useVenetianMatrix: false,
                      useWoodenMatrix: false,
                      useZebraMatrix: false,
                      useMonsoonMatrix: true,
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
                                settings.rollerClientDiscountPct
                              )
                            )}
                            )
                          </option>
                          <option value="novo_tuya">
                            Track + Motor Novo Q1-3E RTS + TUYA (+
                            {formatRupiah(
                              applyDiscount(
                                VERTICAL_ADDONS.motorNovoTuya,
                                settings.rollerClientDiscountPct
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
                                  settings.rollerClientDiscountPct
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
                      <input
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={20}
                        value={draft.venetianHoldDownQty}
                        onChange={(e) =>
                          onChangeDraft({
                            venetianHoldDownQty: Math.max(0, Math.floor(Number(e.target.value) || 0)),
                          })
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
                              settings.rollerClientDiscountPct
                            )
                          )}
                          )
                        </option>
                        <option value="novo_tuya">
                          K 35-TP 6/28 TUYA (+
                          {formatRupiah(
                            applyDiscount(
                              VENETIAN_ADDONS.motorNovoTuya,
                              settings.rollerClientDiscountPct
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
                              settings.rollerClientDiscountPct
                            )
                          )}
                          )
                        </option>
                        <option value="novo_tuya">
                          K 35-TP 6/28 TUYA (+
                          {formatRupiah(
                            applyDiscount(
                              WOODEN_ADDONS.motorNovoTuya,
                              settings.rollerClientDiscountPct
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
                      <input
                        id="ms-joint-qty"
                        type="number"
                        min={1}
                        max={20}
                        disabled={draft.monsoonJointId === 'none'}
                        value={draft.monsoonJointQty}
                        onChange={(e) =>
                          onChangeDraft({
                            monsoonJointQty: Math.max(1, Number(e.target.value) || 1),
                          })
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
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[300px] overflow-y-auto pr-1">
                  {catalog.map((item) => {
                    const active = item.id === selectedProduct.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          onChangeDraft({ productId: item.id, customFabricColor: null })
                        }
                        className={`flex items-center gap-3 p-2 rounded-lg border text-left transition-all ${
                          active
                            ? 'border-[#1E5C53] bg-[#1E5C53]/[0.04]'
                            : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                        }`}
                      >
                        <CatalogSwatch item={item} className="w-12 h-12 rounded shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-semibold text-[#141921] truncate">
                              {item.name}
                            </span>
                            {active && <Check className="w-3.5 h-3.5 text-[#1E5C53] shrink-0" />}
                          </div>
                          <div className="text-[11px] text-[#525B6B] truncate">
                            {CATEGORY_LABELS[item.category]} · {item.opacityLevel}
                          </div>
                          <div className="text-[11px] font-mono font-medium text-[#141921] tabular-nums mt-0.5">
                            {formatRupiah(item.sellPrice)}/{item.unit === 'm2' ? 'm²' : 'm'}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Curtain-specific controls */}
                {isCurtain ? (
                  <div className="pt-3 border-t border-[#E2E5EC] space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
                          Rasio Lipatan / Gelombang
                        </span>
                        <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#EEF0F4] rounded-lg">
                          {[1.5, 2.0, 2.5].map((r) => (
                            <button
                              key={r}
                              type="button"
                              onClick={() => onChangeDraft({ pleatRatio: r })}
                              className={`py-1.5 text-xs font-mono font-medium rounded-md transition-colors ${
                                draft.pleatRatio === r
                                  ? 'bg-white text-[#141921] shadow-xs'
                                  : 'text-[#525B6B] hover:text-[#141921]'
                              }`}
                            >
                              {r.toFixed(1)}×
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
                          Model Jahitan
                        </span>
                        <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#EEF0F4] rounded-lg">
                          {(
                            [
                              { id: 'smokering', label: 'Ring' },
                              { id: 'lipit', label: 'Lipit' },
                              { id: 'ripple', label: 'Ripple' },
                            ] as { id: CurtainStyle; label: string }[]
                          ).map((st) => (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() => onChangeDraft({ curtainStyle: st.id })}
                              className={`py-1.5 text-xs font-medium rounded-md transition-colors ${
                                draft.curtainStyle === st.id
                                  ? 'bg-white text-[#141921] shadow-xs'
                                  : 'text-[#525B6B] hover:text-[#141921]'
                              }`}
                            >
                              {st.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="flex items-start gap-2.5 p-3 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
                        <input
                          type="checkbox"
                          checked={draft.includeRail}
                          onChange={(e) => onChangeDraft({ includeRail: e.target.checked })}
                          className="mt-0.5 accent-[#1E5C53] w-4 h-4"
                        />
                        <span className="text-xs">
                          <span className="font-semibold text-[#141921] block">Termasuk Rel Gorden</span>
                          <span className="text-[#525B6B]">Tambah biaya batang/rel & bracket</span>
                        </span>
                      </label>

                      {selectedProduct.category === 'gorden' && sheerProducts.length > 0 && (
                        <label className="flex items-start gap-2.5 p-3 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
                          <input
                            type="checkbox"
                            checked={draft.includeSheer}
                            onChange={(e) => onChangeDraft({ includeSheer: e.target.checked })}
                            className="mt-0.5 accent-[#1E5C53] w-4 h-4"
                          />
                          <span className="text-xs">
                            <span className="font-semibold text-[#141921] block">Lapis Vitrase (Sheer)</span>
                            <span className="text-[#525B6B]">Tambahkan kain tipis & rel dalam</span>
                          </span>
                        </label>
                      )}
                    </div>

                    {draft.includeRail && (
                      <div>
                        <label htmlFor="rail-type" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                          Jenis Rel
                        </label>
                        <select
                          id="rail-type"
                          value={draft.railType}
                          onChange={(e) => onChangeDraft({ railType: e.target.value as RailType })}
                          className="w-full px-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                        >
                          {(Object.keys(settings.railPrices) as RailType[]).map((key) => (
                            <option key={key} value={key}>
                              {settings.railPrices[key].label} ({formatRupiah(settings.railPrices[key].sellPerMeter)}/m)
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {selectedProduct.category === 'gorden' &&
                      draft.includeSheer &&
                      sheerProducts.length > 0 && (
                        <div>
                          <label htmlFor="sheer-select" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                            Pilihan Kain Vitrase
                          </label>
                          <select
                            id="sheer-select"
                            value={selectedSheer?.id || ''}
                            onChange={(e) => onChangeDraft({ sheerProductId: e.target.value })}
                            className="w-full px-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                          >
                            {sheerProducts.map((sh) => (
                              <option key={sh.id} value={sh.id}>
                                {sh.name} ({formatRupiah(sh.sellPrice)}/m)
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                  </div>
                ) : (
                  isBoxAllowed && (
                    <div className="pt-3 border-t border-[#E2E5EC]">
                      <label className="flex items-start gap-2.5 p-3 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
                        <input
                          type="checkbox"
                          checked={draft.includeBoxCover}
                          onChange={(e) => onChangeDraft({ includeBoxCover: e.target.checked })}
                          className="mt-0.5 accent-[#1E5C53] w-4 h-4"
                        />
                        <span className="text-xs">
                          <span className="font-semibold text-[#141921] block">
                            Tambah Cover Box / Cassette Aluminium
                          </span>
                          <span className="text-[#525B6B] tabular-nums">
                            +{formatRupiah(settings.boxCoverPricePerMeter)}/m lebar (tampilan lebih rapi)
                          </span>
                        </span>
                      </label>
                    </div>
                  )
                )}
              </>
            )}

            {/* Install toggle + field note */}
            <div className="pt-3 border-t border-[#E2E5EC] space-y-3">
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
                      {isMonsoonMode ? 'Per set' : 'Per m²'}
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
          </section>
        </div>

        {/* Right: Live Visualizer + Calculation Summary */}
        <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-20">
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
            includeBoxCover={
              isRollerMode
                ? draft.rollerSystemId === 'cover_box'
                : isZebraMode
                ? effectiveZebraSystemId !== 'eco_slim' && effectiveZebraSystemId !== 'fabric_only'
                : isVerticalMode || isVenetianMode || isWoodenMode || isMonsoonMode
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

          {/* Summary Card */}
          <section className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden">
            <div className="p-4 sm:p-5 bg-[#141921] text-white">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Estimasi Harga Jendela</span>
                <span className="font-mono tabular-nums">
                  {draft.widthCm} × {draft.heightCm} cm · {draft.qty} unit
                </span>
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums mt-1 tracking-tight">
                {formatRupiah(calc.totalSell)}
              </div>
              <p className="text-xs text-slate-300 mt-1.5">{calc.breakdownText}</p>
            </div>

            <div className="p-4 sm:p-5 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#525B6B]">
                  {isCurtain
                    ? 'Kain Utama'
                    : isRollerMode
                    ? 'Roller Blinds'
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
                    : 'Material Blinds'}{' '}
                  ({formatNumber(calc.billingQty, isCurtain ? 1 : isMonsoonMode && draft.monsoonMode === 'grid' ? 0 : 2)}{' '}
                  {isCurtain
                    ? 'm'
                    : isMonsoonMode && draft.monsoonMode === 'grid'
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
                    Vitrase + Rel ({formatNumber(calc.fabricMetersSheer, 1)} m)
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
                  <div className="text-[11px] text-[#525B6B]">Luas Asli</div>
                  <div className="font-mono text-xs font-semibold text-[#141921] tabular-nums mt-0.5">
                    {formatNumber(calc.actualAreaM2, 2)} m²
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#525B6B]">
                    {isCurtain ? 'Ring / Hook' : 'Unit / Set'}
                  </div>
                  <div className="font-mono text-xs font-semibold text-[#141921] tabular-nums mt-0.5">
                    {isCurtain ? `${calc.ringsOrHooks} pcs` : `${draft.qty} set`}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#525B6B]">Bracket</div>
                  <div className="font-mono text-xs font-semibold text-[#141921] tabular-nums mt-0.5">
                    {calc.bracketsCount} pcs
                  </div>
                </div>
              </div>

              {/* Optional internal cost & margin view */}
              {showCostMargin && (
                <div className="pt-2.5 mt-2.5 border-t border-[#E2E5EC] flex items-center justify-between text-xs bg-[#F7F8FA] -mx-4 sm:-mx-5 px-4 sm:px-5 py-2.5">
                  <div>
                    <span className="text-[#525B6B]">Modal: </span>
                    <span className="font-mono font-medium text-[#141921] tabular-nums">
                      {formatRupiah(calc.totalCost)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#525B6B]">Est. Laba: </span>
                    <span className="font-mono font-semibold text-[#1E5C53] tabular-nums">
                      {formatRupiah(calc.estimatedProfit)} ({calc.marginPercent}%)
                    </span>
                  </div>
                </div>
              )}

              <div className="pt-3">
                <button
                  type="button"
                  onClick={handleSaveToProject}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg transition-colors"
                >
                  {draft.editingWindowId ? (
                    <>
                      <Save className="w-4 h-4" />
                      Perbarui Item Jendela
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
      </div>
    </div>
  );
}
