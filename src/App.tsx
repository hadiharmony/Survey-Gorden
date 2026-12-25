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
import { CalculatorDraft, CalculatorView } from './components/CalculatorView';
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

  const handleSaveWindow = (projectId: string, item: WindowItem, isEdit: boolean) => {
    const nowIso = new Date().toISOString();
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        const windows = isEdit
          ? p.windows.map((w) => (w.id === item.id ? item : w))
          : [...p.windows, item];
        return { ...p, windows, updatedAt: nowIso };
      }),
    }));

    setActiveProjectId(projectId);
    if (isEdit) {
      setDraft(createInitialDraft(data.catalog, data.settings.defaultPleatRatio));
      setSelectedProjectId(projectId);
      setActiveTab('proyek');
      notify(`Ukuran "${item.roomName}" diperbarui.`);
    } else {
      notify(`"${item.roomName}" ditambahkan ke proyek.`);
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
    const copy: WindowItem = {
      ...windowItem,
      id: `win-${Date.now()}`,
      roomName: `${windowItem.roomName} (Salinan)`,
    };
    const nowIso = new Date().toISOString();
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId ? { ...p, windows: [...p.windows, copy], updatedAt: nowIso } : p
      ),
    }));
    notify('Item jendela diduplikat.');
  };

  const handleEditWindowInCalc = (projectId: string, w: WindowItem) => {
    setActiveProjectId(projectId);
    setDraft({
      editingWindowId: w.id,
      roomName: w.roomName,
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
    setNpName('');
    setNpPhone('');
    setNpAddress('');
    setNewProjectModal(false);
    setSelectedProjectId(id);
    setActiveTab('proyek');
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
            onChangeDraft={(patch) => setDraft((prev) => ({ ...prev, ...patch }))}
            onResetDraft={() =>
              setDraft(createInitialDraft(data.catalog, data.settings.defaultPleatRatio))
            }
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
              setActiveProjectId(pid);
              setDraft(createInitialDraft(data.catalog, data.settings.defaultPleatRatio));
              setActiveTab('kalkulator');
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
