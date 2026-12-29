/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  Calculator,
  FolderKanban,
  Plus,
  Settings,
  SwatchBook,
  X,
} from 'lucide-react';
import {
  ActiveTab,
  AppDataState,
  BusinessSettings,
  CatalogItem,
  MonsoonMode,
  ProjectOrder,
  PvcStripModel,
  RollerSystemId,
  SkylightModel,
  JipprollModel,
  HnhProfileId,
  HnhTrackShape,
  KanopiFrameMaterial,
  KanopiLipatModel,
  KanopiPermanenModel,
  RomanShadeSystemId,
  RomanValanceStyle,
  RailDecorativeBrand,
  RailDecorativeFinish,
  RailMotorBrand,
  VenetianColorCombo,
  VerticalSlatSize,
  VerticalSystemId,
  WindowItem,
  ZebraFamilyId,
  ZebraSystemId,
} from './types/gorden';
import { createSeedState } from './data/seedData';
import { generateProjectCode } from './utils/calculator';
import { loadAppData, saveAppData } from './utils/storage';
import { CalculatorDraft, CalculatorView, RoomQueueEntry } from './components/CalculatorView';
import { ProjectsView } from './components/ProjectsView';
import { CatalogView } from './components/CatalogView';
import { SettingsView } from './components/SettingsView';
import { PrintQuotation } from './components/PrintQuotation';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';

function createInitialDraft(catalog: CatalogItem[], defaultPleat: number): CalculatorDraft {
  const firstMain = catalog.find((c) => c.category === 'gorden') || catalog[0];
  const firstSheer = catalog.find((c) => c.category === 'vitrase');
  return {
    editingWindowId: null,
    roomName: 'Ruang Tamu',
    unitLabel: '',
    widthCm: 220,
    heightCm: 260,
    qty: 1,
    mountType: 'outside',
    productId: firstMain?.id || '',
    pleatRatio: defaultPleat,
    curtainStyle: 'smokering',
    railType: 'soka',
    includeRail: true,
    includeSheer: Boolean(firstSheer),
    sheerProductId: firstSheer?.id || '',
    includeBoxCover: false,
    includeInstall: true,
    useRollerMatrix: false,
    isRollerOutdoor: false,
    rollerOutdoorOperation: 'manual_crank',
    rollerOutdoorMotorOption: 'novo_wt',
    rollerOutdoorIncludeMotorInstall: true,
    rollerRowId: 'sp-bos-6011',
    rollerSystemId: 'chain_hd_xl',
    rollerFabricCode: '6011',
    rollerInstallMode: 'per_m2',
    useVerticalMatrix: false,
    verticalRowId: 'sv-bos-6011',
    verticalSystemId: 'box_og',
    verticalFabricCode: '6011',
    verticalSlatSize: '127mm',
    verticalWandControl: false,
    verticalSloped: false,
    verticalCurved: false,
    verticalMotorOption: 'none',
    verticalAddRemote: false,
    useVenetianMatrix: false,
    venetianVariantId: 'vn-25m-deluxe',
    venetianColorCombo: 'standard',
    venetianHoldDownQty: 0,
    venetianSloped: false,
    venetianMotorOption: 'none',
    venetianIncludeMotorInstall: true,
    useWoodenMatrix: false,
    woodenVariantId: 'wps-50',
    woodenUpgradeBox35: false,
    woodenMotorOption: 'none',
    woodenIncludeMotorInstall: true,
    useZebraMatrix: false,
    zebraFamily: 'zebra',
    zebraRowId: 'zb-78',
    zebraSystemId: 'xl_cover_box',
    useMonsoonMatrix: false,
    monsoonMode: 'grid',
    monsoonTubeId: 'none',
    monsoonJointId: 'none',
    monsoonJointQty: 1,
    monsoonIncludeHandCrankUnit: false,
    monsoonHandCrankStick: 'none',
    monsoonIncludeDicksonTrim: false,
    monsoonWireId: 'none',
    monsoonAnchorId: 'none',
    monsoonIncludeSikuL: false,
    monsoonIncludeBracketIdler: false,
    monsoonIncludeCarabiner: false,
    monsoonBottomGuideId: 'none',
    usePvcStripMatrix: false,
    pvcStripModel: 'reguler',
    pvcStripOverlap: 'overlap_25',
    pvcStripIncludeCoverPlate: true,
    pvcStripIncludeBottomCover: true,
    pvcStripIncludeAssembly: true,
    useSkylightMatrix: false,
    skylightModel: 'flat',
    skylightFabricId: 'sf_s86_s92',
    skylightMotorId: 'novo_k45_el',
    skylightControllerId: 'novo_btn_black_5ch',
    skylightWireId: 'double_2.0',
    skylightTubeId: 'none',
    skylightBottomRailId: 'none',
    skylightIncludePulley: false,
    skylightIncludeSideBracket: false,
    skylightIncludeSquareAxle: false,
    skylightIncludeBracketLengthen: false,
    skylightIncludeSquareAxleLengthen: false,
    skylightIncludeBracketTube120: false,
    skylightRomanOperation: 'motorized',
    skylightRomanBackingSpacingCm: 80,
    skylightRomanIncludeHangers: true,
    skylightInstallArea: 'jakarta',
    useJipprollMatrix: false,
    jipprollModel: '110',
    jipprollOperation: 'motorized',
    jipprollStickId: 'none',
    jipprollFabricRowId: 'duralex-jipproll',
    jipprollMotorId: 'novo_k45_el',
    jipprollControllerId: 'novo_stick_5ch',
    jipprollIncludeTube78: false,
    useHnhMatrix: false,
    hnhProfileId: 'low_profile',
    hnhShape: 'u_type',
    hnhSideDepthCm: 180,
    hnhCurvedRailId: 'r45',
    hnhCurvedQty: 2,
    hnhPipeId: '55_100',
    hnhPipeQty: 4,
    hnhSeamlessBendQty: 0,
    hnhIncludeMasterCarrier: false,
    hnhIncludeGCarrier: false,
    hnhIncludeWallU: true,
    hnhIncludeJointInside: false,
    hnhIncludeCurvedConnector: true,
    hnhFabricMode: 'home_curtain',
    hnhHomeCatalogId: firstMain?.id || '',
    hnhCustomFabricPricePerM: 120000,
    hnhPleatRatio: 1.8,
    hnhIncludeSewing: true,
    useAwningMatrix: false,
    awningOperation: 'motorized',
    awningMotorId: 'novo_k45el',
    awningIncludeBoxCover: false,
    awningBracketBoxQty: 0,
    awningIncludeEndCap: false,
    awningBracketCeilingId: 'none',
    awningBracketCeilingQty: 2,
    awningCentralWheelQty: 0,
    awningExtraArmId: 'none',
    awningExtraArmQty: 0,
    awningValanceStyle: 'wave',
    awningStripedPattern: false,
    useKanopiMatrix: false,
    kanopiKind: 'lipat',
    kanopiLipatModel: 'standart',
    kanopiPermanenModel: 1,
    kanopiFrameMaterial: 'aluminium',
    kanopiSideHeightCm: 100,
    kanopiSlopeDepthCm: 120,
    kanopiPipingWhite: true,
    useRomanMatrix: false,
    romanMode: 'bars',
    romanBarsRowId: 'rbars-dm-111',
    romanBarsChainHD: false,
    romanShadeRowId: 'rsh-fiore',
    romanShadeSystemId: 'chain_deluxe',
    romanShadeDouble: false,
    romanShadeIncludeFuring: false,
    romanValanceStyle: 'none',
    romanBackingBarType: 'none',
    romanBackingBarMeters: 0,
    romanEndCupQty: 0,
    romanRingBarQty: 0,
    romanMetalConnectorQty: 0,
    romanIncludeBox50Motorized: false,
    romanMotorOption: 'none',
    romanTrackId: 'rtrk-chain-deluxe',
    romanTrackPurchaseMode: 'per_meter',
    romanTrackPaketQty: 1,
    useRailMatrix: false,
    railMode: 'manual',
    railManualId: 'flexi-ct',
    railManualVariantId: 'silver',
    railPurchaseUnit: 'per_meter',
    railManualUnitQty: 1,
    railCurved: false,
    railBendingToolId: 'none',
    railMotorBrand: 'somfy',
    railMotorTrackId: 'smf-glydea-silent',
    railMotorId: 'smf-movelite-wt',
    railControllerId: 'smf-situo-1',
    railSnakeFold: false,
    railMotorInstallArea: 'surabaya',
    railDecoBrand: 'forta',
    railDecoFinish: 'standard',
    railDecoStyle: 'polos',
    railDecoRodQty: 1,
    railDecoEndCapType: 'polos',
    railDecoEndCapQty: 2,
    railDecoBracketQty: 3,
    railDecoRingQty: 20,
    curtainFabricWidthOption: 280,
    curtainCustomFabricWidthCm: undefined,
    curtainFullnessOption: 2.5,
    curtainCustomFullness: undefined,
    curtainPatternType: 'polos',
    curtainPatternMatch: 'straight',
    curtainPatternRepeatCm: undefined,
    curtainSewingMethod: 'standar',
    curtainHematAllowance: 15,
    curtainOpeningType: 'center',
    curtainMountingType: 'outside',
    curtainFabricCode: '',
    curtainPriceOverridePerMeter: undefined,
    curtainVitraseWidthOption: 280,
    curtainVitraseCustomWidthCm: undefined,
    curtainVitraseFullness: undefined,
    curtainVitraseCode: '',
    curtainVitrasePriceOverridePerMeter: undefined,
    curtainRailName: '',
    curtainRailPriceOverridePerMeter: undefined,
    curtainIncludeTassel: false,
    curtainTasselPricePerPasang: undefined,
    curtainIncludeSewingFee: true,
    curtainInstallFeeOverridePerUnit: undefined,
    customFabricColor: null,
    notes: '',
  };
}

function createBlankUnitDraft(
  catalog: CatalogItem[],
  defaultPleat: number,
  roomName: string
): CalculatorDraft {
  return {
    ...createInitialDraft(catalog, defaultPleat),
    editingWindowId: null,
    roomName,
    unitLabel: '',
    widthCm: 0,
    heightCm: 0,
    qty: 1,
    mountType: 'outside',
    includeRail: false,
    includeSheer: false,
    includeBoxCover: false,
    includeInstall: true,
    curtainIncludeTassel: false,
    curtainFabricCode: '',
    curtainPriceOverridePerMeter: undefined,
    curtainVitraseCode: '',
    curtainVitrasePriceOverridePerMeter: undefined,
    curtainRailName: '',
    curtainRailPriceOverridePerMeter: undefined,
    curtainTasselPricePerPasang: undefined,
    curtainInstallFeeOverridePerUnit: undefined,
    customFabricColor: null,
    notes: '',
  };
}

const NAV_ITEMS: { id: ActiveTab; label: string; icon: typeof Calculator }[] = [
  { id: 'kalkulator', label: 'Kalkulator', icon: Calculator },
  { id: 'proyek', label: 'Proyek', icon: FolderKanban },
  { id: 'katalog', label: 'Katalog', icon: SwatchBook },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
];

export default function App() {
  const [data, setData] = useState<AppDataState>(() => loadAppData());
  const [activeTab, setActiveTab] = useState<ActiveTab>('kalkulator');
  const [activeProjectId, setActiveProjectId] = useState<string>(
    () => loadAppData().projects[0]?.id || ''
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [draft, setDraft] = useState<CalculatorDraft>(() => {
    const initial = loadAppData();
    return createInitialDraft(initial.catalog, initial.settings.defaultPleatRatio);
  });
  const [roomQueue, setRoomQueue] = useState<RoomQueueEntry[]>([]);
  const [activeUnitId, setActiveUnitId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [newProjectModal, setNewProjectModal] = useState(false);
  const [npName, setNpName] = useState('');
  const [npPhone, setNpPhone] = useState('');
  const [npAddress, setNpAddress] = useState('');
  const [printTarget, setPrintTarget] = useState<ProjectOrder | null>(null);

  useEffect(() => {
    saveAppData(data);
  }, [data]);

  const notify = (msg: string) => {
    setToast(msg);
    window.clearTimeout((window as unknown as { __ugToast?: number }).__ugToast);
    (window as unknown as { __ugToast?: number }).__ugToast = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  const createProjectRecord = (
    clientName: string,
    clientPhone: string,
    address: string
  ): string => {
    const today = new Date().toISOString().slice(0, 10);
    const nowIso = new Date().toISOString();
    const id = `prj-${Date.now()}`;
    const newProject: ProjectOrder = {
      id,
      code: generateProjectCode(data.projects.length),
      clientName: clientName.trim() || 'Klien Baru',
      clientPhone: clientPhone.trim(),
      address: address.trim(),
      surveyDate: today,
      status: 'survei',
      windows: [],
      discountType: 'percent',
      discountValue: 0,
      transportFee: 0,
      includeTax: false,
      dpPaid: 0,
      notes: '',
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    setData((prev) => ({
      ...prev,
      projects: [newProject, ...prev.projects],
    }));
    setActiveProjectId(id);
    notify(`Proyek ${newProject.clientName} dibuat.`);
    return id;
  };

  const makeUnitQueueId = () => `rq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

  const flushActiveIntoQueue = (
    currentQueue: RoomQueueEntry[],
    currentActiveId: string | null,
    currentDraft: CalculatorDraft,
    currentItem: WindowItem
  ): RoomQueueEntry[] => {
    const sharedRoom = currentDraft.roomName.trim() || 'Jendela Baru';
    if (currentQueue.length === 0 || !currentActiveId) {
      const id = currentActiveId || makeUnitQueueId();
      const label = currentDraft.unitLabel.trim() || 'Unit 1';
      return [
        {
          id,
          draft: { ...currentDraft, roomName: sharedRoom, unitLabel: label },
          item: { ...currentItem, roomName: sharedRoom, unitLabel: label },
        },
      ];
    }
    return currentQueue.map((entry) => {
      if (entry.id === currentActiveId) {
        return {
          id: entry.id,
          draft: { ...currentDraft, roomName: sharedRoom },
          item: { ...currentItem, roomName: sharedRoom },
        };
      }
      return {
        ...entry,
        draft: { ...entry.draft, roomName: sharedRoom },
        item: { ...entry.item, roomName: sharedRoom },
      };
    });
  };

  const handleAddRoomUnit = (currentItem: WindowItem) => {
    const sharedRoom = draft.roomName.trim() || 'Jendela Baru';
    const flushed = flushActiveIntoQueue(roomQueue, activeUnitId, draft, currentItem);
    const nextNum = flushed.length + 1;
    const newId = makeUnitQueueId();
    const newDraft = createBlankUnitDraft(
      data.catalog,
      data.settings.defaultPleatRatio,
      sharedRoom
    );
    const blankItem: WindowItem = {
      ...currentItem,
      id: `win-${Date.now()}-${nextNum}`,
      roomName: sharedRoom,
      unitLabel: '',
      widthCm: 0,
      heightCm: 0,
      qty: 1,
      mountType: 'outside',
      includeRail: false,
      includeSheer: false,
      sheerProductId: undefined,
      sheerProductNameSnapshot: undefined,
      includeBoxCover: false,
      notes: '',
      calc: {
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
        breakdownText: 'Isi lebar & tinggi unit terlebih dahulu.',
      },
    };
    setRoomQueue([...flushed, { id: newId, draft: newDraft, item: blankItem }]);
    setActiveUnitId(newId);
    setDraft(newDraft);
    notify(`Formulir kosong Unit ${nextNum} siap diisi.`);
  };

  const handleSwitchRoomUnit = (targetId: string, currentItem: WindowItem) => {
    if (targetId === activeUnitId) return;
    const flushed = flushActiveIntoQueue(roomQueue, activeUnitId, draft, currentItem);
    const target = flushed.find((e) => e.id === targetId);
    if (!target) return;
    setRoomQueue(flushed);
    setActiveUnitId(targetId);
    setDraft(target.draft);
  };

  const handleDuplicateRoomUnit = (targetId: string, currentItem: WindowItem) => {
    const sharedRoom = draft.roomName.trim() || 'Jendela Baru';
    const flushed = flushActiveIntoQueue(roomQueue, activeUnitId, draft, currentItem);
    const idx = flushed.findIndex((e) => e.id === targetId);
    if (idx === -1) return;
    const source = flushed[idx];
    const newId = makeUnitQueueId();
    const baseLabel = source.draft.unitLabel.trim() || `Unit ${idx + 1}`;
    const newLabel = `${baseLabel} (Salinan)`;
    const dupEntry: RoomQueueEntry = {
      id: newId,
      draft: { ...source.draft, editingWindowId: null, roomName: sharedRoom, unitLabel: newLabel },
      item: {
        ...source.item,
        id: `win-${Date.now()}-dup`,
        roomName: sharedRoom,
        unitLabel: newLabel,
      },
    };
    const nextQueue = [...flushed.slice(0, idx + 1), dupEntry, ...flushed.slice(idx + 1)];
    setRoomQueue(nextQueue);
    setActiveUnitId(newId);
    setDraft(dupEntry.draft);
    notify(`Unit "${baseLabel}" diduplikat.`);
  };

  const handleRemoveRoomUnit = (targetId: string, currentItem: WindowItem) => {
    const flushed = flushActiveIntoQueue(roomQueue, activeUnitId, draft, currentItem);
    const remaining = flushed.filter((e) => e.id !== targetId);
    if (remaining.length <= 1) {
      const survivor = remaining[0];
      if (survivor) {
        setDraft(survivor.draft);
      }
      setRoomQueue([]);
      setActiveUnitId(null);
      notify('Kembali ke mode 1 unit.');
      return;
    }
    setRoomQueue(remaining);
    if (targetId === activeUnitId) {
      setActiveUnitId(remaining[0].id);
      setDraft(remaining[0].draft);
    }
  };

  const handleSaveWindow = (projectId: string, items: WindowItem[], isEdit: boolean) => {
    if (items.length === 0) return;
    const nowIso = new Date().toISOString();
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        const windows = isEdit
          ? p.windows.map((w) => (w.id === items[0].id ? items[0] : w))
          : [...p.windows, ...items];
        return { ...p, windows, updatedAt: nowIso };
      }),
    }));

    setActiveProjectId(projectId);
    if (isEdit) {
      setRoomQueue([]);
      setActiveUnitId(null);
      setDraft(createInitialDraft(data.catalog, data.settings.defaultPleatRatio));
      setSelectedProjectId(projectId);
      setActiveTab('proyek');
      notify(`Ukuran "${items[0].roomName}" diperbarui.`);
    } else {
      const targetRoom = items[0].roomName;
      setRoomQueue([]);
      setActiveUnitId(null);
      setDraft((prev) => ({
        ...prev,
        editingWindowId: null,
        unitLabel: '',
        notes: '',
      }));
      if (items.length > 1) {
        notify(`${items.length} unit ditambahkan ke "${targetRoom}".`);
      } else {
        const suffix = items[0].unitLabel?.trim() ? ` (${items[0].unitLabel.trim()})` : '';
        notify(`"${targetRoom}${suffix}" ditambahkan ke proyek.`);
      }
    }
  };

  const handleUpdateProject = (id: string, patch: Partial<ProjectOrder>) => {
    const nowIso = new Date().toISOString();
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === id ? { ...p, ...patch, updatedAt: nowIso } : p
      ),
    }));
  };

  const handleDeleteProject = (id: string) => {
    setData((prev) => {
      const remaining = prev.projects.filter((p) => p.id !== id);
      if (activeProjectId === id) {
        setActiveProjectId(remaining[0]?.id || '');
      }
      return { ...prev, projects: remaining };
    });
    setSelectedProjectId(null);
    notify('Proyek dihapus.');
  };

  const handleDeleteWindow = (projectId: string, windowId: string) => {
    const nowIso = new Date().toISOString();
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId
          ? { ...p, windows: p.windows.filter((w) => w.id !== windowId), updatedAt: nowIso }
          : p
      ),
    }));
    notify('Item jendela dihapus.');
  };

  const handleDuplicateWindow = (projectId: string, windowItem: WindowItem) => {
    const baseLabel = windowItem.unitLabel?.trim();
    const copy: WindowItem = {
      ...windowItem,
      id: `win-${Date.now()}`,
      unitLabel: baseLabel ? `${baseLabel} (Salinan)` : 'Salinan',
    };
    const nowIso = new Date().toISOString();
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId ? { ...p, windows: [...p.windows, copy], updatedAt: nowIso } : p
      ),
    }));
    notify(`Unit diduplikat di "${windowItem.roomName}".`);
  };

  const handleEditWindowInCalc = (projectId: string, w: WindowItem) => {
    setRoomQueue([]);
    setActiveUnitId(null);
    setActiveProjectId(projectId);
    setDraft({
      editingWindowId: w.id,
      roomName: w.roomName,
      unitLabel: w.unitLabel || '',
      widthCm: w.widthCm,
      heightCm: w.heightCm,
      qty: w.qty,
      mountType: w.mountType,
      productId: data.catalog.some((c) => c.id === w.productId)
        ? w.productId
        : data.catalog[0]?.id || '',
      pleatRatio: w.pleatRatio,
      curtainStyle: w.curtainStyle,
      railType: w.railType,
      includeRail: w.includeRail,
      includeSheer: w.includeSheer,
      sheerProductId:
        w.sheerProductId || data.catalog.find((c) => c.category === 'vitrase')?.id || '',
      includeBoxCover: w.includeBoxCover,
      includeInstall: w.includeInstall,
      useRollerMatrix: Boolean(w.useRollerMatrix),
      isRollerOutdoor: Boolean(w.isRollerOutdoor),
      rollerOutdoorOperation: w.rollerOutdoorOperation || 'manual_crank',
      rollerOutdoorMotorOption: w.rollerOutdoorMotorOption || 'novo_wt',
      rollerOutdoorIncludeMotorInstall: Boolean(w.rollerOutdoorIncludeMotorInstall ?? true),
      rollerRowId: w.rollerRowId || 'sp-bos-6011',
      rollerSystemId: w.rollerSystemId || 'chain_hd_xl',
      rollerFabricCode: w.rollerFabricCode || '',
      rollerInstallMode: 'per_m2',
      useVerticalMatrix: Boolean(w.useVerticalMatrix),
      verticalRowId: w.verticalRowId || 'sv-bos-6011',
      verticalSystemId: w.verticalSystemId || 'box_og',
      verticalFabricCode: w.verticalFabricCode || '',
      verticalSlatSize: w.verticalSlatSize || '127mm',
      verticalWandControl: Boolean(w.verticalWandControl),
      verticalSloped: Boolean(w.verticalSloped),
      verticalCurved: Boolean(w.verticalCurved),
      verticalMotorOption: w.verticalMotorOption || 'none',
      verticalAddRemote: Boolean(w.verticalAddRemote),
      useVenetianMatrix: Boolean(w.useVenetianMatrix),
      venetianVariantId: w.venetianVariantId || 'vn-25m-deluxe',
      venetianColorCombo: w.venetianColorCombo || 'standard',
      venetianHoldDownQty: w.venetianHoldDownQty || 0,
      venetianSloped: Boolean(w.venetianSloped),
      venetianMotorOption: w.venetianMotorOption || 'none',
      venetianIncludeMotorInstall: Boolean(w.venetianIncludeMotorInstall ?? true),
      useWoodenMatrix: Boolean(w.useWoodenMatrix),
      woodenVariantId: w.woodenVariantId || 'wps-50',
      woodenUpgradeBox35: Boolean(w.woodenUpgradeBox35),
      woodenMotorOption: w.woodenMotorOption || 'none',
      woodenIncludeMotorInstall: Boolean(w.woodenIncludeMotorInstall ?? true),
      useZebraMatrix: Boolean(w.useZebraMatrix),
      zebraFamily: w.zebraFamily || 'zebra',
      zebraRowId: w.zebraRowId || 'zb-78',
      zebraSystemId: w.zebraSystemId || 'xl_cover_box',
      useMonsoonMatrix: Boolean(w.useMonsoonMatrix),
      monsoonMode: w.monsoonMode || 'grid',
      monsoonTubeId: w.monsoonTubeId || 'none',
      monsoonJointId: w.monsoonJointId || 'none',
      monsoonJointQty: w.monsoonJointQty || 1,
      monsoonIncludeHandCrankUnit: Boolean(w.monsoonIncludeHandCrankUnit),
      monsoonHandCrankStick: w.monsoonHandCrankStick || 'none',
      monsoonIncludeDicksonTrim: Boolean(w.monsoonIncludeDicksonTrim),
      monsoonWireId: w.monsoonWireId || 'none',
      monsoonAnchorId: w.monsoonAnchorId || 'none',
      monsoonIncludeSikuL: Boolean(w.monsoonIncludeSikuL),
      monsoonIncludeBracketIdler: Boolean(w.monsoonIncludeBracketIdler),
      monsoonIncludeCarabiner: Boolean(w.monsoonIncludeCarabiner),
      monsoonBottomGuideId: w.monsoonBottomGuideId || 'none',
      usePvcStripMatrix: Boolean(w.usePvcStripMatrix),
      pvcStripModel: w.pvcStripModel || 'reguler',
      pvcStripOverlap: w.pvcStripOverlap || 'overlap_25',
      pvcStripIncludeCoverPlate: Boolean(w.pvcStripIncludeCoverPlate ?? true),
      pvcStripIncludeBottomCover: Boolean(w.pvcStripIncludeBottomCover ?? true),
      pvcStripIncludeAssembly: Boolean(w.pvcStripIncludeAssembly ?? true),
      useSkylightMatrix: Boolean(w.useSkylightMatrix),
      skylightModel: w.skylightModel || 'flat',
      skylightFabricId: w.skylightFabricId || 'sf_s86_s92',
      skylightMotorId: w.skylightMotorId || 'novo_k45_el',
      skylightControllerId: w.skylightControllerId || 'novo_btn_black_5ch',
      skylightWireId: w.skylightWireId || 'double_2.0',
      skylightTubeId: w.skylightTubeId || 'none',
      skylightBottomRailId: w.skylightBottomRailId || 'none',
      skylightIncludePulley: Boolean(w.skylightIncludePulley),
      skylightIncludeSideBracket: Boolean(w.skylightIncludeSideBracket),
      skylightIncludeSquareAxle: Boolean(w.skylightIncludeSquareAxle),
      skylightIncludeBracketLengthen: Boolean(w.skylightIncludeBracketLengthen),
      skylightIncludeSquareAxleLengthen: Boolean(w.skylightIncludeSquareAxleLengthen),
      skylightIncludeBracketTube120: Boolean(w.skylightIncludeBracketTube120),
      skylightRomanOperation: w.skylightRomanOperation || 'motorized',
      skylightRomanBackingSpacingCm: w.skylightRomanBackingSpacingCm || 80,
      skylightRomanIncludeHangers: Boolean(w.skylightRomanIncludeHangers ?? true),
      skylightInstallArea: w.skylightInstallArea || 'jakarta',
      useJipprollMatrix: Boolean(w.useJipprollMatrix),
      jipprollModel: w.jipprollModel || '110',
      jipprollOperation: w.jipprollOperation || 'motorized',
      jipprollStickId: w.jipprollStickId || 'none',
      jipprollFabricRowId: w.jipprollFabricRowId || 'duralex-jipproll',
      jipprollMotorId: w.jipprollMotorId || 'novo_k45_el',
      jipprollControllerId: w.jipprollControllerId || 'novo_stick_5ch',
      jipprollIncludeTube78: Boolean(w.jipprollIncludeTube78),
      useHnhMatrix: Boolean(w.useHnhMatrix),
      hnhProfileId: w.hnhProfileId || 'low_profile',
      hnhShape: w.hnhShape || 'u_type',
      hnhSideDepthCm: w.hnhSideDepthCm ?? 180,
      hnhCurvedRailId: w.hnhCurvedRailId || 'r45',
      hnhCurvedQty: w.hnhCurvedQty ?? 2,
      hnhPipeId: w.hnhPipeId || '55_100',
      hnhPipeQty: w.hnhPipeQty ?? 4,
      hnhSeamlessBendQty: w.hnhSeamlessBendQty ?? 0,
      hnhIncludeMasterCarrier: Boolean(w.hnhIncludeMasterCarrier),
      hnhIncludeGCarrier: Boolean(w.hnhIncludeGCarrier),
      hnhIncludeWallU: Boolean(w.hnhIncludeWallU),
      hnhIncludeJointInside: Boolean(w.hnhIncludeJointInside),
      hnhIncludeCurvedConnector: Boolean(w.hnhIncludeCurvedConnector),
      hnhFabricMode: w.hnhFabricMode || 'home_curtain',
      hnhHomeCatalogId: w.hnhHomeCatalogId || data.catalog.find((c) => c.category === 'gorden')?.id || '',
      hnhCustomFabricPricePerM: w.hnhCustomFabricPricePerM ?? 120000,
      hnhPleatRatio: w.hnhPleatRatio ?? 1.8,
      hnhIncludeSewing: Boolean(w.hnhIncludeSewing ?? true),
      useAwningMatrix: Boolean(w.useAwningMatrix),
      awningOperation: w.awningOperation || 'motorized',
      awningMotorId: w.awningMotorId || 'novo_k45el',
      awningIncludeBoxCover: Boolean(w.awningIncludeBoxCover),
      awningBracketBoxQty: w.awningBracketBoxQty ?? 0,
      awningIncludeEndCap: Boolean(w.awningIncludeEndCap),
      awningBracketCeilingId: w.awningBracketCeilingId || 'none',
      awningBracketCeilingQty: w.awningBracketCeilingQty ?? 2,
      awningCentralWheelQty: w.awningCentralWheelQty ?? 0,
      awningExtraArmId: w.awningExtraArmId || 'none',
      awningExtraArmQty: w.awningExtraArmQty ?? 0,
      awningValanceStyle: w.awningValanceStyle || 'wave',
      awningStripedPattern: Boolean(w.awningStripedPattern),
      useKanopiMatrix: Boolean(w.useKanopiMatrix),
      kanopiKind: w.kanopiKind || 'lipat',
      kanopiLipatModel: w.kanopiLipatModel || 'standart',
      kanopiPermanenModel: w.kanopiPermanenModel || 1,
      kanopiFrameMaterial: w.kanopiFrameMaterial || 'aluminium',
      kanopiSideHeightCm: w.kanopiSideHeightCm ?? 100,
      kanopiSlopeDepthCm: w.kanopiSlopeDepthCm ?? 120,
      kanopiPipingWhite: Boolean(w.kanopiPipingWhite ?? true),
      useRomanMatrix: Boolean(w.useRomanMatrix),
      romanMode: w.romanMode || 'bars',
      romanBarsRowId: w.romanBarsRowId || 'rbars-dm-111',
      romanBarsChainHD: Boolean(w.romanBarsChainHD),
      romanShadeRowId: w.romanShadeRowId || 'rsh-fiore',
      romanShadeSystemId: w.romanShadeSystemId || 'chain_deluxe',
      romanShadeDouble: Boolean(w.romanShadeDouble),
      romanShadeIncludeFuring: Boolean(w.romanShadeIncludeFuring),
      romanValanceStyle: w.romanValanceStyle || 'none',
      romanBackingBarType: w.romanBackingBarType || 'none',
      romanBackingBarMeters: w.romanBackingBarMeters ?? 0,
      romanEndCupQty: w.romanEndCupQty ?? 0,
      romanRingBarQty: w.romanRingBarQty ?? 0,
      romanMetalConnectorQty: w.romanMetalConnectorQty ?? 0,
      romanIncludeBox50Motorized: Boolean(w.romanIncludeBox50Motorized),
      romanMotorOption: w.romanMotorOption || 'none',
      romanTrackId: w.romanTrackId || 'rtrk-chain-deluxe',
      romanTrackPurchaseMode: w.romanTrackPurchaseMode || 'per_meter',
      romanTrackPaketQty: w.romanTrackPaketQty ?? 1,
      useRailMatrix: Boolean(w.useRailMatrix),
      railMode: w.railMode || 'manual',
      railManualId: w.railManualId || 'flexi-ct',
      railManualVariantId: w.railManualVariantId || 'silver',
      railPurchaseUnit: w.railPurchaseUnit || 'per_meter',
      railManualUnitQty: w.railManualUnitQty ?? 1,
      railCurved: Boolean(w.railCurved),
      railBendingToolId: w.railBendingToolId || 'none',
      railMotorBrand: w.railMotorBrand || 'somfy',
      railMotorTrackId: w.railMotorTrackId || 'smf-glydea-silent',
      railMotorId: w.railMotorId || 'smf-movelite-wt',
      railControllerId: w.railControllerId || 'smf-situo-1',
      railSnakeFold: Boolean(w.railSnakeFold),
      railMotorInstallArea: w.railMotorInstallArea || 'surabaya',
      railDecoBrand: w.railDecoBrand || 'forta',
      railDecoFinish: w.railDecoFinish || 'standard',
      railDecoStyle: w.railDecoStyle || 'polos',
      railDecoRodQty: w.railDecoRodQty ?? 1,
      railDecoEndCapType: w.railDecoEndCapType || 'polos',
      railDecoEndCapQty: w.railDecoEndCapQty ?? 2,
      railDecoBracketQty: w.railDecoBracketQty ?? 3,
      railDecoRingQty: w.railDecoRingQty ?? 20,
      curtainFabricWidthOption: w.curtainFabricWidthOption || 280,
      curtainCustomFabricWidthCm: w.curtainCustomFabricWidthCm,
      curtainFullnessOption: w.curtainFullnessOption || 2.5,
      curtainCustomFullness: w.curtainCustomFullness,
      curtainPatternType: w.curtainPatternType || 'polos',
      curtainPatternMatch: w.curtainPatternMatch || 'straight',
      curtainPatternRepeatCm: w.curtainPatternRepeatCm,
      curtainSewingMethod: w.curtainSewingMethod || 'standar',
      curtainHematAllowance: w.curtainHematAllowance || 15,
      curtainOpeningType: w.curtainOpeningType || 'center',
      curtainMountingType:
        w.curtainMountingType || (w.mountType === 'inside' ? 'inside' : 'outside'),
      curtainFabricCode: w.curtainFabricCode || '',
      curtainPriceOverridePerMeter: w.curtainPriceOverridePerMeter,
      curtainVitraseWidthOption: w.curtainVitraseWidthOption || 280,
      curtainVitraseCustomWidthCm: w.curtainVitraseCustomWidthCm,
      curtainVitraseFullness: w.curtainVitraseFullness,
      curtainVitraseCode:
        w.curtainVitraseCode ||
        (w.includeSheer && w.sheerProductNameSnapshot ? w.sheerProductNameSnapshot : ''),
      curtainVitrasePriceOverridePerMeter:
        w.curtainVitrasePriceOverridePerMeter !== undefined
          ? w.curtainVitrasePriceOverridePerMeter
          : w.includeSheer && w.sheerProductId
          ? data.catalog.find((c) => c.id === w.sheerProductId)?.sellPrice
          : undefined,
      curtainRailName:
        w.curtainRailName ||
        (w.includeRail && w.railType ? data.settings.railPrices[w.railType]?.label || '' : ''),
      curtainRailPriceOverridePerMeter:
        w.curtainRailPriceOverridePerMeter !== undefined
          ? w.curtainRailPriceOverridePerMeter
          : w.includeRail && w.railType
          ? data.settings.railPrices[w.railType]?.sellPerMeter
          : undefined,
      curtainIncludeTassel: Boolean(w.curtainIncludeTassel),
      curtainTasselPricePerPasang: w.curtainTasselPricePerPasang,
      curtainIncludeSewingFee: w.curtainIncludeSewingFee ?? true,
      curtainInstallFeeOverridePerUnit: w.curtainInstallFeeOverridePerUnit,
      customFabricColor: w.colorHexSnapshot || null,
      notes: w.notes || '',
    });
    setActiveTab('kalkulator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveCatalogItem = (item: CatalogItem, isEdit: boolean) => {
    setData((prev) => ({
      ...prev,
      catalog: isEdit
        ? prev.catalog.map((c) => (c.id === item.id ? item : c))
        : [item, ...prev.catalog],
    }));
    notify(isEdit ? `"${item.name}" diperbarui.` : `"${item.name}" ditambahkan ke katalog.`);
  };

  const handleDeleteCatalogItem = (id: string) => {
    setData((prev) => {
      const next = prev.catalog.filter((c) => c.id !== id);
      if (draft.productId === id && next[0]) {
        setDraft((d) => ({ ...d, productId: next[0].id }));
      }
      return { ...prev, catalog: next };
    });
    notify('Produk dihapus dari katalog.');
  };

  const handleUpdateSettings = (patch: Partial<BusinessSettings>) => {
    setData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const handlePrintProject = (project: ProjectOrder) => {
    setPrintTarget(project);
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  const handleNewProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!npName.trim()) return;
    const id = createProjectRecord(npName, npPhone, npAddress);
    setActiveProjectId(id);
    setSelectedProjectId(null);
    setRoomQueue([]);
    setActiveUnitId(null);
    setDraft(createInitialDraft(data.catalog, data.settings.defaultPleatRatio));
    setNpName('');
    setNpPhone('');
    setNpAddress('');
    setNewProjectModal(false);
    setActiveTab('kalkulator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#141921]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2E5EC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <button
            type="button"
            onClick={() => {
              setSelectedProjectId(null);
              setActiveTab('kalkulator');
            }}
            className="font-display text-lg font-bold tracking-tight text-[#141921] whitespace-nowrap shrink-0"
          >
            UkurGorden
          </button>

          {/* Zone 2: 4 concise single-line nav links (desktop) */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#525B6B]">
            {NAV_ITEMS.map((nav) => {
              const active = activeTab === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => {
                    if (nav.id === 'proyek') setSelectedProjectId(null);
                    setActiveTab(nav.id);
                  }}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#141921] border-[#1E5C53] font-semibold'
                      : 'border-transparent hover:text-[#141921]'
                  }`}
                >
                  {nav.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Install PWA (when available) + primary CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton variant="header" />
            <button
              type="button"
              onClick={() => setNewProjectModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Proyek Baru
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="no-print flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12">
        {activeTab === 'kalkulator' && (
          <CalculatorView
            catalog={data.catalog}
            projects={data.projects}
            activeProjectId={activeProjectId}
            onSelectActiveProject={setActiveProjectId}
            onCreateQuickProject={createProjectRecord}
            settings={data.settings}
            draft={draft}
            onChangeDraft={(patch) => {
              setDraft((prev) => ({ ...prev, ...patch }));
              if (patch.roomName !== undefined && roomQueue.length > 0) {
                setRoomQueue((prevQ) =>
                  prevQ.map((e) => ({
                    ...e,
                    draft: { ...e.draft, roomName: patch.roomName! },
                    item: { ...e.item, roomName: patch.roomName!.trim() || 'Jendela Baru' },
                  }))
                );
              }
            }}
            onResetDraft={() => {
              setRoomQueue([]);
              setActiveUnitId(null);
              setDraft(createInitialDraft(data.catalog, data.settings.defaultPleatRatio));
            }}
            roomQueue={roomQueue}
            activeUnitId={activeUnitId}
            onAddRoomUnit={handleAddRoomUnit}
            onSwitchRoomUnit={handleSwitchRoomUnit}
            onDuplicateRoomUnit={handleDuplicateRoomUnit}
            onRemoveRoomUnit={handleRemoveRoomUnit}
            onSaveWindow={handleSaveWindow}
            onOpenProject={(pid) => {
              setSelectedProjectId(pid);
              setActiveTab('proyek');
            }}
          />
        )}

        {activeTab === 'proyek' && (
          <ProjectsView
            projects={data.projects}
            selectedProjectId={selectedProjectId}
            onSelectProject={setSelectedProjectId}
            settings={data.settings}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
            onDeleteWindow={handleDeleteWindow}
            onDuplicateWindow={handleDuplicateWindow}
            onEditWindowInCalc={handleEditWindowInCalc}
            onAddWindowToProject={(pid) => {
              setRoomQueue([]);
              setActiveUnitId(null);
              setActiveProjectId(pid);
              setDraft(createInitialDraft(data.catalog, data.settings.defaultPleatRatio));
              setActiveTab('kalkulator');
            }}
            onAddWindowToRoom={(pid, roomName) => {
              setRoomQueue([]);
              setActiveUnitId(null);
              setActiveProjectId(pid);
              setDraft({
                ...createInitialDraft(data.catalog, data.settings.defaultPleatRatio),
                roomName,
              });
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify(`Menambah unit baru ke "${roomName}".`);
            }}
            onOpenNewProjectModal={() => setNewProjectModal(true)}
            onPrintProject={handlePrintProject}
            onNotify={notify}
          />
        )}

        {activeTab === 'katalog' && (
          <CatalogView
            catalog={data.catalog}
            settings={data.settings}
            onSaveItem={handleSaveCatalogItem}
            onDeleteItem={handleDeleteCatalogItem}
            onUseInCalculator={(itemId) => {
              setDraft((prev) => ({
                ...prev,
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
                productId: itemId,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onPickRollerMatrix={(rowId: string, systemId: RollerSystemId, fabricCode?: string) => {
              setDraft((prev) => ({
                ...prev,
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
                rollerRowId: rowId,
                rollerSystemId: systemId,
                rollerFabricCode: fabricCode || '',
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify('Kombinasi SharpPoint Roller dimuat ke kalkulator.');
            }}
            onPickRollerOutdoor={(rowId: string, systemId: RollerSystemId) => {
              setDraft((prev) => ({
                ...prev,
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
                rollerRowId: rowId,
                rollerSystemId: systemId,
                rollerFabricCode: 'Serge Ferrari',
                monsoonWireId: prev.monsoonWireId === 'none' ? 'ss_2.0' : prev.monsoonWireId,
                monsoonAnchorId: prev.monsoonAnchorId === 'none' ? 'span_6' : prev.monsoonAnchorId,
                monsoonIncludeSikuL: true,
                rollerOutdoorOperation: 'manual_crank',
                monsoonIncludeHandCrankUnit: true,
                monsoonHandCrankStick:
                  prev.monsoonHandCrankStick === 'none' ? '1.5m' : prev.monsoonHandCrankStick,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify('Roller Blinds Outdoor (Serge Ferrari) & komponen outdoor dimuat.');
            }}
            onPickVerticalMatrix={(
              rowId: string,
              systemId: VerticalSystemId,
              slatSize: VerticalSlatSize,
              fabricCode?: string
            ) => {
              setDraft((prev) => ({
                ...prev,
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
                verticalRowId: rowId,
                verticalSystemId: systemId,
                verticalSlatSize: slatSize,
                verticalFabricCode: fabricCode || '',
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify('Kombinasi SharpPoint Vertical dimuat ke kalkulator.');
            }}
            onPickVenetianMatrix={(variantId: string, colorCombo: VenetianColorCombo) => {
              setDraft((prev) => ({
                ...prev,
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
                venetianVariantId: variantId,
                venetianColorCombo: colorCombo,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify('Varian SharpPoint Venetian dimuat ke kalkulator.');
            }}
            onPickWoodenMatrix={(variantId: string) => {
              setDraft((prev) => ({
                ...prev,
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
                woodenVariantId: variantId,
                woodenUpgradeBox35: false,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify('Varian SharpPoint Wooden (WPS) dimuat ke kalkulator.');
            }}
            onPickZebraMatrix={(
              family: ZebraFamilyId,
              rowId: string,
              systemId: ZebraSystemId
            ) => {
              setDraft((prev) => ({
                ...prev,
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
                zebraFamily: family,
                zebraRowId: rowId,
                zebraSystemId: systemId,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify('Kombinasi SharpPoint Zebra/Venus/Ares dimuat ke kalkulator.');
            }}
            onPickMonsoonMatrix={(
              mode: MonsoonMode,
              sampleWidthCm?: number,
              sampleHeightCm?: number
            ) => {
              setDraft((prev) => ({
                ...prev,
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
                monsoonMode: mode,
                monsoonWireId: mode === 'grid' ? 'none' : 'ss_2.0',
                monsoonAnchorId: mode === 'grid' ? 'none' : 'span_6',
                monsoonIncludeSikuL: mode !== 'grid',
                widthCm: sampleWidthCm ?? prev.widthCm,
                heightCm: sampleHeightCm ?? prev.heightCm,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify('SharpPoint Monsoon Blinds dimuat ke kalkulator.');
            }}
            onPickPvcStripMatrix={(
              model: PvcStripModel,
              sampleWidthCm?: number,
              sampleHeightCm?: number
            ) => {
              setDraft((prev) => ({
                ...prev,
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
                pvcStripModel: model,
                widthCm: sampleWidthCm ?? prev.widthCm,
                heightCm: sampleHeightCm ?? prev.heightCm,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify('SharpPoint PVC Strip Curtain dimuat ke kalkulator.');
            }}
            onPickSkylightMatrix={(
              model: SkylightModel,
              widthCm: number,
              lengthCm: number
            ) => {
              setDraft((prev) => ({
                ...prev,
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
                skylightModel: model,
                widthCm,
                heightCm: lengthCm,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify(
                `SharpPoint Skylight ${model === 'roman' ? 'Roman' : 'Flat'} dimuat ke kalkulator.`
              );
            }}
            onPickJipprollMatrix={(
              model: JipprollModel,
              sampleWidthCm: number,
              sampleHeightCm: number
            ) => {
              setDraft((prev) => ({
                ...prev,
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
                jipprollModel: model,
                widthCm: sampleWidthCm,
                heightCm: sampleHeightCm,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify(`SharpPoint Jipproll ${model} dimuat ke kalkulator.`);
            }}
            onPickHnhMatrix={(
              profileId: HnhProfileId,
              shape: HnhTrackShape,
              sampleWidthCm: number,
              sampleSideCm: number
            ) => {
              const curvedQty = shape === 'u_type' ? 2 : shape === 'l_type' ? 1 : 0;
              setDraft((prev) => ({
                ...prev,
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
                hnhProfileId: profileId,
                hnhShape: shape,
                widthCm: sampleWidthCm,
                hnhSideDepthCm: sampleSideCm,
                hnhCurvedQty: curvedQty,
                hnhCurvedRailId: curvedQty > 0 ? 'r45' : 'none',
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify(`SharpPoint H&H Track dimuat ke kalkulator.`);
            }}
            onPickAwningMatrix={(sampleWidthCm: number, projectionCm: number) => {
              setDraft((prev) => ({
                ...prev,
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
                widthCm: sampleWidthCm,
                heightCm: projectionCm,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify(`SharpPoint Awning ${sampleWidthCm}×${projectionCm} cm dimuat ke kalkulator.`);
            }}
            onPickKanopiLipat={(
              model: KanopiLipatModel,
              widthCm: number,
              projectionCm: number
            ) => {
              setDraft((prev) => ({
                ...prev,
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
                kanopiKind: 'lipat',
                kanopiLipatModel: model,
                widthCm,
                heightCm: projectionCm,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify(
                `Kanopi Lipat ${model === 'lengkung' ? 'Lengkung' : 'Standart'} dimuat ke kalkulator.`
              );
            }}
            onPickKanopiPermanen={(
              model: KanopiPermanenModel,
              frame: KanopiFrameMaterial
            ) => {
              setDraft((prev) => ({
                ...prev,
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
                kanopiKind: 'permanen',
                kanopiPermanenModel: model,
                kanopiFrameMaterial: frame,
                widthCm: 300,
                kanopiSideHeightCm: 100,
                kanopiSlopeDepthCm: 120,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify(`Kanopi Permanen Model ${model} dimuat ke kalkulator.`);
            }}
            onPickRomanBars={(rowId: string, valance: RomanValanceStyle) => {
              setDraft((prev) => ({
                ...prev,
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
                romanMode: 'bars',
                romanBarsRowId: rowId,
                romanValanceStyle: valance,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify('Roman Bars dimuat ke kalkulator.');
            }}
            onPickRomanShade={(rowId: string, systemId: RomanShadeSystemId) => {
              setDraft((prev) => ({
                ...prev,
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
                romanMode: 'shade',
                romanShadeRowId: rowId,
                romanShadeSystemId: systemId,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify('Roman Shade + Fabric dimuat ke kalkulator.');
            }}
            onPickRomanTrack={(trackId: string) => {
              setDraft((prev) => ({
                ...prev,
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
                romanMode: 'tracks',
                romanTrackId: trackId,
                romanTrackPurchaseMode: 'per_meter',
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify('Roman Shade Track dimuat ke kalkulator.');
            }}
            onPickRailManual={(railId: string, variantId: string) => {
              setDraft((prev) => ({
                ...prev,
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
                railMode: 'manual',
                railManualId: railId,
                railManualVariantId: variantId,
                railPurchaseUnit: 'per_meter',
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify('Rel manual SharpPoint dimuat ke kalkulator.');
            }}
            onPickRailMotorized={(brand: RailMotorBrand, trackId: string, motorId: string) => {
              setDraft((prev) => ({
                ...prev,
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
                railMode: 'motorized',
                railMotorBrand: brand,
                railMotorTrackId: trackId,
                railMotorId: motorId,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify('Motorized Curtain Track dimuat ke kalkulator.');
            }}
            onPickRailDecorative={(brand: RailDecorativeBrand, finish: RailDecorativeFinish) => {
              setDraft((prev) => ({
                ...prev,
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
                railMode: 'dekoratif',
                railDecoBrand: brand,
                railDecoFinish: finish,
                customFabricColor: null,
              }));
              setActiveTab('kalkulator');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              notify(`Rel dekoratif ${brand === 'forta' ? 'Forta' : 'Vipo'} dimuat ke kalkulator.`);
            }}
          />
        )}

        {activeTab === 'pengaturan' && (
          <SettingsView
            settings={data.settings}
            fullState={data}
            onUpdateSettings={handleUpdateSettings}
            onRestoreBackup={(restored) => {
              setData(restored);
              setActiveProjectId(restored.projects[0]?.id || '');
              setSelectedProjectId(null);
            }}
            onResetSeed={() => {
              const seed = createSeedState();
              setData(seed);
              setActiveProjectId(seed.projects[0]?.id || '');
              setSelectedProjectId(null);
              setDraft(createInitialDraft(seed.catalog, seed.settings.defaultPleatRatio));
              notify('Data dikembalikan ke contoh awal.');
            }}
            onNotify={notify}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation (compact 56px, well under 15% cap with 56px header) */}
      <nav
        aria-label="Navigasi utama"
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-30 h-14 bg-white border-t border-[#E2E5EC] grid grid-cols-4"
      >
        {NAV_ITEMS.map((nav) => {
          const Icon = nav.icon;
          const active = activeTab === nav.id;
          return (
            <button
              key={nav.id}
              type="button"
              onClick={() => {
                if (nav.id === 'proyek') setSelectedProjectId(null);
                setActiveTab(nav.id);
              }}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                active ? 'text-[#1E5C53] font-semibold' : 'text-[#525B6B]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="whitespace-nowrap">{nav.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Quiet Footer (desktop) */}
      <footer className="no-print hidden md:block border-t border-[#E2E5EC] bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between text-xs text-[#525B6B]">
          <span>{data.settings.businessName} · Data tersimpan otomatis di perangkat ini</span>
          <span>UkurGorden</span>
        </div>
      </footer>

      {/* New Project Modal */}
      {newProjectModal && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45">
          <div className="bg-white border border-[#E2E5EC] rounded-lg w-full max-w-md p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold text-[#141921]">
                Buat Proyek Survei Baru
              </h2>
              <button
                type="button"
                onClick={() => setNewProjectModal(false)}
                className="p-1.5 text-[#525B6B] hover:text-[#141921] rounded-lg"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleNewProjectSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-medium text-[#525B6B] mb-1">Nama Klien</label>
                <input
                  required
                  autoFocus
                  type="text"
                  value={npName}
                  onChange={(e) => setNpName(e.target.value)}
                  placeholder="Misal: Ibu Sari Wijaya"
                  className="w-full px-3 py-2.5 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-medium text-[#525B6B] mb-1">No. WhatsApp Klien</label>
                <input
                  type="tel"
                  value={npPhone}
                  onChange={(e) => setNpPhone(e.target.value)}
                  placeholder="0812..."
                  className="w-full px-3 py-2.5 text-sm font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-medium text-[#525B6B] mb-1">Alamat Lokasi Survei</label>
                <input
                  type="text"
                  value={npAddress}
                  onChange={(e) => setNpAddress(e.target.value)}
                  placeholder="Jl. / Perumahan / Gedung"
                  className="w-full px-3 py-2.5 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNewProjectModal(false)}
                  className="px-4 py-2 text-xs font-medium text-[#525B6B] bg-[#EEF0F4] rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg"
                >
                  Buat Proyek
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Subtle toast feedback */}
      {toast && (
        <div
          role="status"
          className="no-print fixed bottom-18 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-[#141921] text-white text-xs font-medium shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}

      {/* Subtle offline status indicator */}
      <OfflineIndicator />

      {/* Print-only A4 Quotation sheet */}
      <PrintQuotation
        project={printTarget || data.projects.find((p) => p.id === selectedProjectId) || null}
        settings={data.settings}
      />
    </div>
  );
}
