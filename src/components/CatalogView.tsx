import { useMemo, useState } from 'react';
import { NumberInput } from './NumberInput';
import { Calculator, Edit3, Plus, Trash2, X } from 'lucide-react';
import {
  BusinessSettings,
  CATEGORY_LABELS,
  CatalogItem,
  ProductCategory,
  RollerSystemId,
  VenetianColorCombo,
  VerticalSlatSize,
  VerticalSystemId,
  ZebraFamilyId,
  ZebraSystemId,
  MonsoonMode,
  PvcStripModel,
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
} from '../types/gorden';
import { formatRupiah } from '../utils/calculator';
import { HERO_LIVING_IMAGE } from '../data/seedData';
import { CatalogSwatch } from './CatalogSwatch';
import { RollerMatrixView } from './RollerMatrixView';
import { RollerOutdoorMatrixView } from './RollerOutdoorMatrixView';
import { VerticalMatrixView } from './VerticalMatrixView';
import { VenetianMatrixView } from './VenetianMatrixView';
import { WoodenMatrixView } from './WoodenMatrixView';
import { ZebraMatrixView } from './ZebraMatrixView';
import { MonsoonMatrixView } from './MonsoonMatrixView';
import { PvcStripMatrixView } from './PvcStripMatrixView';
import { SkylightMatrixView } from './SkylightMatrixView';
import { JipprollMatrixView } from './JipprollMatrixView';
import { HnhMatrixView } from './HnhMatrixView';
import { AwningMatrixView } from './AwningMatrixView';
import { KanopiMatrixView } from './KanopiMatrixView';
import { RomanMatrixView } from './RomanMatrixView';
import { RailMatrixView } from './RailMatrixView';

interface CatalogViewProps {
  catalog: CatalogItem[];
  settings: BusinessSettings;
  onSaveItem: (item: CatalogItem, isEdit: boolean) => void;
  onDeleteItem: (id: string) => void;
  onUseInCalculator: (itemId: string) => void;
  onPickRollerMatrix: (rowId: string, systemId: RollerSystemId, fabricCode?: string) => void;
  onPickRollerOutdoor: (rowId: string, systemId: RollerSystemId) => void;
  onPickVerticalMatrix: (
    rowId: string,
    systemId: VerticalSystemId,
    slatSize: VerticalSlatSize,
    fabricCode?: string
  ) => void;
  onPickVenetianMatrix: (variantId: string, colorCombo: VenetianColorCombo) => void;
  onPickWoodenMatrix: (variantId: string) => void;
  onPickZebraMatrix: (family: ZebraFamilyId, rowId: string, systemId: ZebraSystemId) => void;
  onPickMonsoonMatrix: (mode: MonsoonMode, sampleWidthCm?: number, sampleHeightCm?: number) => void;
  onPickPvcStripMatrix: (
    model: PvcStripModel,
    sampleWidthCm?: number,
    sampleHeightCm?: number
  ) => void;
  onPickSkylightMatrix: (
    model: SkylightModel,
    widthCm: number,
    lengthCm: number
  ) => void;
  onPickJipprollMatrix: (
    model: JipprollModel,
    sampleWidthCm: number,
    sampleHeightCm: number
  ) => void;
  onPickHnhMatrix: (
    profileId: HnhProfileId,
    shape: HnhTrackShape,
    sampleWidthCm: number,
    sampleSideCm: number
  ) => void;
  onPickAwningMatrix: (sampleWidthCm: number, projectionCm: number) => void;
  onPickKanopiLipat: (model: KanopiLipatModel, widthCm: number, projectionCm: number) => void;
  onPickKanopiPermanen: (model: KanopiPermanenModel, frame: KanopiFrameMaterial) => void;
  onPickRomanBars: (rowId: string, valance: RomanValanceStyle) => void;
  onPickRomanShade: (rowId: string, systemId: RomanShadeSystemId) => void;
  onPickRomanTrack: (trackId: string) => void;
  onPickRailManual: (railId: string, variantId: string) => void;
  onPickRailMotorized: (brand: RailMotorBrand, trackId: string, motorId: string) => void;
  onPickRailDecorative: (brand: RailDecorativeBrand, finish: RailDecorativeFinish) => void;
}

const COLOR_SWATCHES = [
  '#4B5056',
  '#B8A995',
  '#7A8C7D',
  '#2F4450',
  '#6F4E37',
  '#8E9296',
  '#C1B39E',
  '#F3EFE6',
  '#2C3E50',
  '#8D5B4C',
];

const EMPTY_FORM: Omit<CatalogItem, 'id'> = {
  code: '',
  name: '',
  category: 'gorden',
  unit: 'meter',
  fabricWidthCm: 280,
  costPrice: 80000,
  sellPrice: 145000,
  colorHex: '#4B5056',
  opacityLevel: 'Blackout',
  inStock: true,
  notes: '',
};

export function CatalogView({
  catalog,
  settings,
  onSaveItem,
  onDeleteItem,
  onUseInCalculator,
  onPickRollerMatrix,
  onPickRollerOutdoor,
  onPickVerticalMatrix,
  onPickVenetianMatrix,
  onPickWoodenMatrix,
  onPickZebraMatrix,
  onPickMonsoonMatrix,
  onPickPvcStripMatrix,
  onPickSkylightMatrix,
  onPickJipprollMatrix,
  onPickHnhMatrix,
  onPickAwningMatrix,
  onPickKanopiLipat,
  onPickKanopiPermanen,
  onPickRomanBars,
  onPickRomanShade,
  onPickRomanTrack,
  onPickRailManual,
  onPickRailMotorized,
  onPickRailDecorative,
}: CatalogViewProps) {
  const [catalogMode, setCatalogMode] = useState<
    | 'umum'
    | 'sharppoint'
    | 'roller_outdoor'
    | 'vertical'
    | 'venetian'
    | 'wooden'
    | 'zebra'
    | 'monsoon'
    | 'pvc_strip'
    | 'skylight'
    | 'jipproll'
    | 'hnh'
    | 'awning'
    | 'kanopi'
    | 'roman'
    | 'rail'
  >('sharppoint');
  const [filterCat, setFilterCat] = useState<'all' | ProductCategory>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<CatalogItem, 'id'>>(EMPTY_FORM);

  const filtered = useMemo(
    () =>
      filterCat === 'all' ? catalog : catalog.filter((c) => c.category === filterCat),
    [catalog, filterCat]
  );

  const openAdd = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      code: `KR-${String(catalog.length + 1).padStart(3, '0')}`,
    });
    setModalOpen(true);
  };

  const openEdit = (item: CatalogItem) => {
    setEditingId(item.id);
    setForm({
      code: item.code,
      name: item.name,
      category: item.category,
      unit: item.unit,
      fabricWidthCm: item.fabricWidthCm,
      costPrice: item.costPrice,
      sellPrice: item.sellPrice,
      colorHex: item.colorHex,
      opacityLevel: item.opacityLevel,
      imageUrl: item.imageUrl,
      inStock: item.inStock,
      notes: item.notes || '',
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const isCurtain = form.category === 'gorden' || form.category === 'vitrase';
    const item: CatalogItem = {
      ...form,
      id: editingId || `cat-${Date.now()}`,
      name: form.name.trim(),
      code: form.code.trim() || `KD-${Date.now().toString().slice(-3)}`,
      unit: isCurtain ? 'meter' : 'm2',
      fabricWidthCm: isCurtain ? Number(form.fabricWidthCm) || 280 : undefined,
      costPrice: Math.max(0, Number(form.costPrice) || 0),
      sellPrice: Math.max(0, Number(form.sellPrice) || 0),
    };
    onSaveItem(item, Boolean(editingId));
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Editorial showcase banner */}
      <div className="relative rounded-lg overflow-hidden border border-[#E2E5EC] bg-[#141921] min-h-[180px] sm:min-h-[210px] flex items-end">
        <img
          src={HERO_LIVING_IMAGE}
          alt="Inspirasi ruang tamu dengan gorden linen blackout dan vitrase putih"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141921]/90 via-[#141921]/45 to-transparent" />
        <div className="relative z-10 w-full p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight text-balance">
              Katalog Kain &amp; Blinds
            </h1>
            <p className="text-sm text-slate-200 mt-1 max-w-xl">
              Matriks pricelist resmi SharpPoint Roller, Vertical, Venetian, Wooden, Zebra/Venus/Ares, Monsoon &amp; PVC Strip Curtain beserta katalog kain umum dalam satu tempat.
            </p>
          </div>
          {catalogMode === 'umum' && (
            <button
              type="button"
              onClick={openAdd}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#141921] bg-white hover:bg-slate-100 rounded-lg whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              Tambah Produk
            </button>
          )}
        </div>
      </div>

      {/* Mode Switcher: Matriks Roller / Vertical / Katalog Umum */}
      <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg w-fit overflow-x-auto max-w-full">
        <button
          type="button"
          onClick={() => setCatalogMode('sharppoint')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'sharppoint'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Roller Blinds
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('roller_outdoor')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'roller_outdoor'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Roller Outdoor
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('vertical')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'vertical'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Vertical Blinds
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('venetian')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'venetian'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Venetian Blinds
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('wooden')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'wooden'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Wooden Blinds
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('zebra')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'zebra'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Zebra / Venus / Ares
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('monsoon')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'monsoon'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Monsoon Blinds
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('pvc_strip')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'pvc_strip'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          PVC Strip Curtain
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('skylight')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'skylight'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Skylight Flat &amp; Roman
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('jipproll')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'jipproll'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Jipproll 110 / 120
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('hnh')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'hnh'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          H&amp;H (Hotel &amp; Hospital)
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('awning')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'awning'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Awning
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('kanopi')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'kanopi'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Kanopi Lipat &amp; Permanen
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('roman')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'roman'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Roman Bars &amp; Shade
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('rail')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'rail'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Rel / Rail
        </button>
        <button
          type="button"
          onClick={() => setCatalogMode('umum')}
          className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
            catalogMode === 'umum'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Katalog Umum ({catalog.length})
        </button>
      </div>

      {catalogMode === 'sharppoint' ? (
        <RollerMatrixView settings={settings} onPickCell={onPickRollerMatrix} />
      ) : catalogMode === 'roller_outdoor' ? (
        <RollerOutdoorMatrixView settings={settings} onPickOutdoor={onPickRollerOutdoor} />
      ) : catalogMode === 'vertical' ? (
        <VerticalMatrixView settings={settings} onPickCell={onPickVerticalMatrix} />
      ) : catalogMode === 'venetian' ? (
        <VenetianMatrixView settings={settings} onPickVariant={onPickVenetianMatrix} />
      ) : catalogMode === 'wooden' ? (
        <WoodenMatrixView settings={settings} onPickVariant={onPickWoodenMatrix} />
      ) : catalogMode === 'zebra' ? (
        <ZebraMatrixView settings={settings} onPickCell={onPickZebraMatrix} />
      ) : catalogMode === 'monsoon' ? (
        <MonsoonMatrixView settings={settings} onPickMode={onPickMonsoonMatrix} />
      ) : catalogMode === 'pvc_strip' ? (
        <PvcStripMatrixView settings={settings} onPickModel={onPickPvcStripMatrix} />
      ) : catalogMode === 'skylight' ? (
        <SkylightMatrixView settings={settings} onPickCell={onPickSkylightMatrix} />
      ) : catalogMode === 'jipproll' ? (
        <JipprollMatrixView settings={settings} onPickModel={onPickJipprollMatrix} />
      ) : catalogMode === 'hnh' ? (
        <HnhMatrixView settings={settings} onPickProfile={onPickHnhMatrix} />
      ) : catalogMode === 'awning' ? (
        <AwningMatrixView settings={settings} onPickCell={onPickAwningMatrix} />
      ) : catalogMode === 'kanopi' ? (
        <KanopiMatrixView
          settings={settings}
          onPickLipat={onPickKanopiLipat}
          onPickPermanen={onPickKanopiPermanen}
        />
      ) : catalogMode === 'roman' ? (
        <RomanMatrixView
          settings={settings}
          onPickBarsRow={onPickRomanBars}
          onPickShadeRow={onPickRomanShade}
          onPickTrack={onPickRomanTrack}
        />
      ) : catalogMode === 'rail' ? (
        <RailMatrixView
          settings={settings}
          onPickManual={onPickRailManual}
          onPickMotorized={onPickRailMotorized}
          onPickDecorative={onPickRailDecorative}
        />
      ) : (
        <>
          {/* Category filter bar */}
          <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg overflow-x-auto max-w-full">
            <button
              type="button"
              onClick={() => setFilterCat('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filterCat === 'all'
                  ? 'bg-white text-[#141921] shadow-xs'
                  : 'text-[#525B6B] hover:text-[#141921]'
              }`}
            >
              Semua ({catalog.length})
            </button>
            {(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCat(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filterCat === cat
                    ? 'bg-white text-[#141921] shadow-xs'
                    : 'text-[#525B6B] hover:text-[#141921]'
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E2E5EC] rounded-lg p-10 text-center">
          <p className="text-sm font-medium text-[#141921]">Belum ada produk di kategori ini</p>
          <button
            type="button"
            onClick={openAdd}
            className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-[#1E5C53] rounded-lg"
          >
            Tambah Produk Baru
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => {
            const margin =
              item.sellPrice > 0
                ? Math.round(((item.sellPrice - item.costPrice) / item.sellPrice) * 100)
                : 0;
            return (
              <article
                key={item.id}
                className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden flex flex-col"
              >
                <CatalogSwatch item={item} className="w-full h-40" />

                <div className="p-4 flex-1 flex flex-col">
                  <div className="text-xs text-[#525B6B] flex items-center gap-1.5">
                    <span>{CATEGORY_LABELS[item.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{item.code}</span>
                    {item.fabricWidthCm && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">L {item.fabricWidthCm}cm</span>
                      </>
                    )}
                  </div>

                  <h2 className="font-display text-base font-semibold text-[#141921] mt-1">
                    {item.name}
                  </h2>

                  {item.notes && (
                    <p className="text-xs text-[#525B6B] mt-1.5 line-clamp-2">{item.notes}</p>
                  )}

                  <div className="mt-4 pt-3 border-t border-[#E2E5EC] flex items-end justify-between gap-2">
                    <div>
                      <div className="text-[11px] text-[#525B6B]">
                        Harga Jual / {item.unit === 'm2' ? 'm²' : 'meter'}
                      </div>
                      <div className="font-mono text-base font-semibold text-[#141921] tabular-nums">
                        {formatRupiah(item.sellPrice)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] text-[#525B6B]">Modal · Margin</div>
                      <div className="font-mono text-xs text-[#525B6B] tabular-nums">
                        {formatRupiah(item.costPrice)} ·{' '}
                        <span className="text-[#1E5C53] font-semibold">{margin}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#E2E5EC] flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onUseInCalculator(item.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      Pakai di Kalkulator
                    </button>
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="p-2 text-[#525B6B] hover:text-[#141921] border border-[#E2E5EC] rounded-lg hover:bg-[#FAFBFC]"
                      title="Edit produk"
                      aria-label="Edit produk"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    {catalog.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDeleteItem(item.id)}
                        className="p-2 text-[#525B6B] hover:text-red-600 border border-[#E2E5EC] rounded-lg hover:bg-red-50"
                        title="Hapus produk"
                        aria-label="Hapus produk"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
        </>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45">
          <div className="bg-white border border-[#E2E5EC] rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold text-[#141921]">
                {editingId ? 'Edit Produk Katalog' : 'Tambah Produk Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 text-[#525B6B] hover:text-[#141921] rounded-lg"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block font-medium text-[#525B6B] mb-1">Nama Produk</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Misal: Blackout Linen Mocha"
                    className="w-full px-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-medium text-[#525B6B] mb-1">Kode</label>
                  <input
                    type="text"
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                    className="w-full px-3 py-2 text-sm font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#525B6B] mb-1">Kategori</label>
                  <select
                    value={form.category}
                    onChange={(e) => {
                      const cat = e.target.value as ProductCategory;
                      setForm({
                        ...form,
                        category: cat,
                        unit: cat === 'gorden' || cat === 'vitrase' ? 'meter' : 'm2',
                      });
                    }}
                    className="w-full px-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                  >
                    {(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((cat) => (
                      <option key={cat} value={cat}>
                        {CATEGORY_LABELS[cat]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-[#525B6B] mb-1">Tingkat Cahaya</label>
                  <select
                    value={form.opacityLevel}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        opacityLevel: e.target.value as CatalogItem['opacityLevel'],
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                  >
                    {['Blackout', 'Dimout', 'Semi-Sheer', 'Sheer', 'Sunscreen', 'Solid'].map(
                      (lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              {(form.category === 'gorden' || form.category === 'vitrase') && (
                <div>
                  <label className="block font-medium text-[#525B6B] mb-1">
                    Lebar Bidang Kain (cm)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[140, 280].map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setForm({ ...form, fabricWidthCm: w })}
                        className={`py-2 px-3 rounded-lg border font-mono font-medium ${
                          form.fabricWidthCm === w
                            ? 'border-[#1E5C53] bg-[#1E5C53]/8 text-[#1E5C53]'
                            : 'border-[#E2E5EC] text-[#525B6B]'
                        }`}
                      >
                        {w} cm ({w === 280 ? 'Lebar Besar' : 'Standar'})
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#525B6B] mb-1">
                    Harga Modal (Rp / {form.unit === 'm2' ? 'm²' : 'm'})
                  </label>
                  <NumberInput
                    integer
                    min={0}
                    value={form.costPrice}
                    showZero={false}
                    emptyFallback={0}
                    onValueChange={(val) => setForm({ ...form, costPrice: val ?? 0 })}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-medium text-[#525B6B] mb-1">
                    Harga Jual (Rp / {form.unit === 'm2' ? 'm²' : 'm'})
                  </label>
                  <NumberInput
                    integer
                    min={0}
                    value={form.sellPrice}
                    showZero={false}
                    emptyFallback={0}
                    onValueChange={(val) => setForm({ ...form, sellPrice: val ?? 0 })}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-[#525B6B] mb-1.5">Warna Kain / Slat</label>
                <div className="flex flex-wrap items-center gap-2">
                  {COLOR_SWATCHES.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setForm({ ...form, colorHex: hex })}
                      className={`w-7 h-7 rounded-full border ${
                        form.colorHex === hex
                          ? 'border-[#1E5C53] ring-2 ring-[#1E5C53]/35'
                          : 'border-[#CBD2DC]'
                      }`}
                      style={{ backgroundColor: hex }}
                      aria-label={`Pilih warna ${hex}`}
                    />
                  ))}
                  <input
                    type="color"
                    value={form.colorHex}
                    onChange={(e) => setForm({ ...form, colorHex: e.target.value })}
                    className="w-8 h-7 rounded border border-[#CBD2DC] cursor-pointer"
                    aria-label="Pilih warna kustom"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-[#525B6B] mb-1">Catatan Singkat</label>
                <input
                  type="text"
                  value={form.notes || ''}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Karakter tekstur, rekomendasi ruangan, dll."
                  className="w-full px-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-[#525B6B] bg-[#EEF0F4] rounded-lg hover:text-[#141921]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg"
                >
                  {editingId ? 'Simpan Perubahan' : 'Tambah ke Katalog'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
