import {
  BusinessSettings,
  CatalogItem,
  CurtainFabricWidthOption,
  CurtainFullnessOption,
  CurtainHematAllowance,
  CurtainMountingType,
  CurtainOpeningType,
  CurtainPatternMatchType,
  CurtainPatternType,
  CurtainStyle,
  MountType,
  RailType,
} from '../types/gorden';
import {
  CURTAIN_DEFAULT_TASSEL_PER_PASANG,
  CURTAIN_FABRIC_WIDTH_PRESETS,
  CURTAIN_FULLNESS_STANDARD,
  CURTAIN_HEMAT_ALLOWANCES,
  CURTAIN_RAIL_EXTRA_CM,
  CURTAIN_STANDARD_ALLOWANCE,
  CURTAIN_VITRASE_FULLNESS_STANDARD,
  CURTAIN_VITRASE_WIDTH_DEFAULT,
  calculateFabricNeeds,
  formatCurtainFullness,
  formatCurtainMeter,
  resolveCurtainAllowance,
  resolveCurtainFabricWidth,
  resolveCurtainFullness,
} from '../utils/curtainMeasure';
import { formatRupiah } from '../utils/calculator';
import { CurtainCuttingDiagram } from './CurtainCuttingDiagram';
import { CurtainInfoTrigger } from './CurtainInfoModal';

export interface UmumGordenValues {
  widthCm: number;
  heightCm: number;
  qty: number;
  mountType: MountType;
  curtainStyle: CurtainStyle;
  pleatRatio: number;
  railType: RailType;
  includeRail: boolean;
  includeSheer: boolean;
  curtainFabricWidthOption: CurtainFabricWidthOption;
  curtainCustomFabricWidthCm?: number;
  curtainFullnessOption: CurtainFullnessOption;
  curtainCustomFullness?: number;
  curtainPatternType: CurtainPatternType;
  curtainPatternMatch: CurtainPatternMatchType;
  curtainPatternRepeatCm?: number;
  curtainSewingMethod: 'standar' | 'hemat';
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
  curtainRailPriceOverridePerMeter?: number;
  curtainIncludeTassel: boolean;
  curtainTasselPricePerPasang?: number;
  curtainIncludeSewingFee: boolean;
  curtainInstallFeeOverridePerUnit?: number;
}

interface UmumGordenPanelProps {
  sheerProducts: CatalogItem[];
  selectedProduct: CatalogItem;
  selectedSheer?: CatalogItem;
  settings: BusinessSettings;
  values: UmumGordenValues;
  onSelectSheer: (sheerId: string) => void;
  onPatch: (patch: Partial<UmumGordenValues> & { customFabricColor?: string | null }) => void;
}

export function UmumGordenPanel({
  sheerProducts,
  selectedProduct,
  selectedSheer,
  settings,
  values,
  onSelectSheer,
  onPatch,
}: UmumGordenPanelProps) {
  const fabricWidthCm = resolveCurtainFabricWidth(
    values.curtainFabricWidthOption,
    values.curtainCustomFabricWidthCm,
    selectedProduct.fabricWidthCm || 280
  );
  const fullness = resolveCurtainFullness(
    values.curtainFullnessOption,
    values.curtainCustomFullness,
    CURTAIN_FULLNESS_STANDARD
  );
  const allowanceCm = resolveCurtainAllowance(
    values.curtainSewingMethod,
    values.curtainHematAllowance
  );

  const mainDetail = calculateFabricNeeds(
    values.widthCm,
    values.heightCm,
    fabricWidthCm,
    allowanceCm,
    fullness,
    values.qty,
    {
      patternType: values.curtainPatternType,
      patternMatch: values.curtainPatternMatch,
      patternRepeatCm: values.curtainPatternRepeatCm || 0,
    }
  );

  const vitraseWidthCm = resolveCurtainFabricWidth(
    values.curtainVitraseWidthOption,
    values.curtainVitraseCustomWidthCm,
    selectedSheer?.fabricWidthCm || CURTAIN_VITRASE_WIDTH_DEFAULT
  );
  const vitraseFullness =
    values.curtainVitraseFullness && values.curtainVitraseFullness > 0
      ? values.curtainVitraseFullness
      : CURTAIN_VITRASE_FULLNESS_STANDARD;
  const vitraseDetail =
    values.includeSheer && selectedProduct.category === 'gorden' && selectedSheer
      ? calculateFabricNeeds(
          values.widthCm,
          values.heightCm,
          vitraseWidthCm,
          allowanceCm,
          vitraseFullness,
          values.qty
        )
      : null;

  const isOneWay = values.curtainOpeningType !== 'center';
  const railSpec = settings.railPrices[values.railType] || settings.railPrices.soka;
  const activeRailPrice =
    values.curtainRailPriceOverridePerMeter !== undefined &&
    values.curtainRailPriceOverridePerMeter >= 0
      ? values.curtainRailPriceOverridePerMeter
      : railSpec.sellPerMeter;
  const activeTasselPerPasang =
    values.curtainTasselPricePerPasang !== undefined &&
    values.curtainTasselPricePerPasang >= 0
      ? values.curtainTasselPricePerPasang
      : CURTAIN_DEFAULT_TASSEL_PER_PASANG;
  const activeMainPrice =
    values.curtainPriceOverridePerMeter !== undefined &&
    values.curtainPriceOverridePerMeter >= 0
      ? values.curtainPriceOverridePerMeter
      : selectedProduct.sellPrice;
  const activeVitrasePrice =
    values.curtainVitrasePriceOverridePerMeter !== undefined &&
    values.curtainVitrasePriceOverridePerMeter >= 0
      ? values.curtainVitrasePriceOverridePerMeter
      : selectedSheer?.sellPrice || 0;

  return (
    <div className="space-y-4">
      {/* Banner penjelas khusus Gorden Kain */}
      <div className="p-3 rounded-lg bg-[#1E5C53]/[0.05] border border-[#1E5C53]/15 flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs text-[#1D3B37]">
          <strong className="text-[#1E5C53]">Kalkulator Gorden Kain Custom</strong>
          <span className="text-[#355A55] block text-[11px] mt-0.5">
            Khusus gorden &amp; vitrase kain — lengkap dengan rumus kain utuh/panel, motif repeat, model kepala, bukaan &amp; diagram potong.
          </span>
        </div>
        {mainDetail.valid && (
          <div className="font-mono text-xs font-semibold text-[#1E5C53] tabular-nums shrink-0">
            {formatCurtainMeter(mainDetail.totalMeter)} m total
          </div>
        )}
      </div>

      {/* Kode / Nama & Warna Kain + Harga Kain di atas Lebar Kain */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <div>
          <label className="block text-xs font-medium text-[#525B6B] mb-1">
            Kode / Nama &amp; Warna Kain
          </label>
          <input
            type="text"
            value={values.curtainFabricCode}
            onChange={(e) => onPatch({ curtainFabricCode: e.target.value })}
            placeholder="Contoh: Blackout Linen BL-04 Grey"
            className="w-full px-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#525B6B] mb-1">
            Harga Kain / meter
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-[#525B6B]">
              Rp
            </span>
            <input
              type="number"
              min={0}
              value={
                values.curtainPriceOverridePerMeter !== undefined
                  ? values.curtainPriceOverridePerMeter
                  : ''
              }
              onChange={(e) =>
                onPatch({
                  curtainPriceOverridePerMeter:
                    e.target.value === '' ? undefined : Math.max(0, Number(e.target.value) || 0),
                })
              }
              placeholder={new Intl.NumberFormat('id-ID').format(selectedProduct.sellPrice)}
              className="w-full pl-9 pr-3 py-2 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
            />
          </div>
          <span className="block text-[10px] text-[#6B7482] mt-0.5 tabular-nums">
            Aktif: {formatRupiah(activeMainPrice)}/m
          </span>
        </div>
      </div>

      {/* Lebar Kain (cm) */}
      <div className="pt-3 border-t border-[#E2E5EC] space-y-4">
        <div>
          <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
            Lebar Kain (cm)
          </span>
          <div className="grid grid-cols-5 gap-1.5" role="radiogroup" aria-label="Pilihan lebar kain">
            {([...CURTAIN_FABRIC_WIDTH_PRESETS, 'custom'] as CurtainFabricWidthOption[]).map(
              (opt) => {
                const active = values.curtainFabricWidthOption === opt;
                return (
                  <button
                    key={String(opt)}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onPatch({ curtainFabricWidthOption: opt })}
                    className={`py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer border ${
                      active
                        ? 'bg-[#1E5C53] text-white border-[#1E5C53]'
                        : 'bg-[#FAFBFC] text-[#141921] border-[#D4D8E1] hover:border-[#1E5C53]/50'
                    } ${opt === 'custom' ? '' : 'font-mono tabular-nums'}`}
                  >
                    {opt === 'custom' ? 'Custom' : opt}
                  </button>
                );
              }
            )}
          </div>
          {values.curtainFabricWidthOption === 'custom' && (
            <div className="mt-2">
              <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                Lebar Kain Custom (cm)
              </label>
              <input
                type="number"
                min={50}
                max={400}
                value={values.curtainCustomFabricWidthCm || ''}
                onChange={(e) =>
                  onPatch({
                    curtainCustomFabricWidthCm: Number(e.target.value) || undefined,
                  })
                }
                placeholder="Contoh: 150 atau 300"
                className="w-full sm:w-48 px-3 py-2 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Fullness Gorden (Kerutan) */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525B6B]">
              <span>Fullness Gorden (Kerutan)</span>
              <CurtainInfoTrigger topic="fullness" />
            </span>
            <span className="text-[11px] text-[#525B6B] tabular-nums">
              Standar <strong className="font-mono text-[#1E5C53]">{formatCurtainFullness(CURTAIN_FULLNESS_STANDARD)}×</strong>
              {Math.abs(fullness - CURTAIN_FULLNESS_STANDARD) > 1e-6 && (
                <>
                  {' · '}
                  <strong className="font-mono text-[#141921]">
                    Aktif {formatCurtainFullness(fullness)}×
                  </strong>
                </>
              )}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1.5" role="radiogroup" aria-label="Pilihan fullness gorden">
            {([2, 2.5, 3, 'custom'] as CurtainFullnessOption[]).map((opt) => {
              const active = values.curtainFullnessOption === opt;
              return (
                <button
                  key={String(opt)}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() =>
                    onPatch({
                      curtainFullnessOption: opt,
                      ...(typeof opt === 'number' ? { pleatRatio: opt } : {}),
                    })
                  }
                  className={`py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer border ${
                    active
                      ? 'bg-[#1E5C53] text-white border-[#1E5C53]'
                      : 'bg-[#FAFBFC] text-[#141921] border-[#D4D8E1] hover:border-[#1E5C53]/50'
                  } ${opt === 'custom' ? '' : 'font-mono tabular-nums'}`}
                >
                  {opt === 'custom' ? 'Custom' : `${formatCurtainFullness(opt)}×`}
                </button>
              );
            })}
          </div>
          {values.curtainFullnessOption === 'custom' && (
            <div className="mt-2">
              <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                Rasio Fullness Custom (contoh: 1.8 atau 2.8)
              </label>
              <div className="relative w-full sm:w-44">
                <input
                  type="number"
                  step="0.1"
                  min={1}
                  max={5}
                  value={values.curtainCustomFullness || ''}
                  onChange={(e) => {
                    const num = Number(e.target.value) || undefined;
                    onPatch({
                      curtainCustomFullness: num,
                      ...(num && num > 0 ? { pleatRatio: num } : {}),
                    });
                  }}
                  placeholder="2.5"
                  className="w-full px-3 pr-8 py-2 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-[#525B6B]">
                  ×
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Motif Kain & Repeat */}
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525B6B] mb-1.5">
            <span>Motif Kain</span>
            <CurtainInfoTrigger topic="patternType" />
          </span>
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#EEF0F4] rounded-lg">
            {(
              [
                { value: 'polos', label: 'Polos' },
                { value: 'bermotif', label: 'Bermotif (Repeat)' },
              ] as { value: CurtainPatternType; label: string }[]
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onPatch({ curtainPatternType: opt.value })}
                className={`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  values.curtainPatternType === opt.value
                    ? 'bg-white text-[#1E5C53] shadow-xs'
                    : 'text-[#525B6B] hover:text-[#141921]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {values.curtainPatternType === 'bermotif' && (
            <div className="mt-2.5 p-3 rounded-lg bg-amber-50/60 border border-amber-200 space-y-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#525B6B] mb-1.5">
                  <span>Jenis Sambungan Motif</span>
                  <CurtainInfoTrigger topic="patternMatch" />
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { value: 'straight', label: 'Straight', sub: 'Sejajar' },
                      { value: 'half-drop', label: 'Half-Drop', sub: 'Selang-seling' },
                      { value: 'railroaded', label: 'Railroaded', sub: 'Horizontal' },
                    ] as { value: CurtainPatternMatchType; label: string; sub: string }[]
                  ).map((m) => {
                    const active = values.curtainPatternMatch === m.value;
                    return (
                      <button
                        key={m.value}
                        type="button"
                        onClick={() => onPatch({ curtainPatternMatch: m.value })}
                        className={`py-1.5 px-1.5 rounded-lg border text-center transition-colors cursor-pointer ${
                          active
                            ? 'bg-amber-600 text-white border-amber-600'
                            : 'bg-white text-[#141921] border-amber-200 hover:border-amber-400'
                        }`}
                      >
                        <span className="block text-[11px] font-semibold leading-tight">
                          {m.label}
                        </span>
                        <span
                          className={`block text-[10px] leading-tight mt-0.5 ${
                            active ? 'text-amber-100' : 'text-[#525B6B]'
                          }`}
                        >
                          {m.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#525B6B] mb-1">
                  <span>Pattern Repeat (cm)</span>
                  <CurtainInfoTrigger topic="patternRepeat" />
                </label>
                <input
                  type="number"
                  min={1}
                  max={250}
                  value={values.curtainPatternRepeatCm || ''}
                  onChange={(e) =>
                    onPatch({
                      curtainPatternRepeatCm: Number(e.target.value) || undefined,
                    })
                  }
                  placeholder="Contoh: 64"
                  className="w-full sm:w-44 px-3 py-1.5 text-xs font-mono bg-white border border-amber-300 rounded-lg focus:border-amber-600 focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Metode Jahit & Toleransi */}
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525B6B] mb-1.5">
            <span>Metode Jahit &amp; Toleransi</span>
            <CurtainInfoTrigger topic="sewing" />
          </span>
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#EEF0F4] rounded-lg">
            <button
              type="button"
              onClick={() => onPatch({ curtainSewingMethod: 'standar' })}
              className={`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                values.curtainSewingMethod === 'standar'
                  ? 'bg-white text-[#1E5C53] shadow-xs'
                  : 'text-[#525B6B] hover:text-[#141921]'
              }`}
            >
              Standar · {CURTAIN_STANDARD_ALLOWANCE} cm
            </button>
            <button
              type="button"
              onClick={() => onPatch({ curtainSewingMethod: 'hemat' })}
              className={`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                values.curtainSewingMethod === 'hemat'
                  ? 'bg-white text-[#1E5C53] shadow-xs'
                  : 'text-[#525B6B] hover:text-[#141921]'
              }`}
            >
              Hemat Kain
            </button>
          </div>
          {values.curtainSewingMethod === 'hemat' && (
            <div className="mt-2 space-y-1.5">
              <div className="grid grid-cols-4 gap-1.5">
                {CURTAIN_HEMAT_ALLOWANCES.map((val) => {
                  const active = values.curtainHematAllowance === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => onPatch({ curtainHematAllowance: val })}
                      className={`py-1.5 rounded-lg text-xs font-mono font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-amber-50 text-amber-900 border-amber-400'
                          : 'bg-[#FAFBFC] text-[#525B6B] border-[#D4D8E1] hover:border-amber-300'
                      }`}
                    >
                      {val} cm
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-[#525B6B]">
                Kelim pemberat bawah memanfaatkan sisa potongan utama (tanpa menambah meter kain).
              </p>
            </div>
          )}
        </div>

        {/* Model Kepala / Jahitan & Tipe Bukaan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525B6B] mb-1.5">
              <span>Model Kepala / Jahitan</span>
              <CurtainInfoTrigger topic="headingStyle" />
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { value: 'smokering', label: 'Smokering' },
                  { value: 'lipit', label: 'Lipit / Plisket' },
                  { value: 'ripple', label: 'S-Fold' },
                  { value: 'hook', label: 'Cantol / Hook' },
                ] as { value: CurtainStyle; label: string }[]
              ).map((opt) => {
                const active = values.curtainStyle === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onPatch({ curtainStyle: opt.value })}
                    className={`py-2 px-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1E5C53] text-white border-[#1E5C53]'
                        : 'bg-[#FAFBFC] text-[#141921] border-[#D4D8E1] hover:border-[#1E5C53]/50'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525B6B] mb-1.5">
              <span>Tipe Bukaan</span>
              <CurtainInfoTrigger topic="openingType" />
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { value: 'center', label: 'Belah Tengah', sub: '2 sisi' },
                  { value: 'one-way-left', label: 'Tarik Kiri', sub: '1 arah' },
                  { value: 'one-way-right', label: 'Tarik Kanan', sub: '1 arah' },
                ] as { value: CurtainOpeningType; label: string; sub: string }[]
              ).map((opt) => {
                const active = values.curtainOpeningType === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onPatch({ curtainOpeningType: opt.value })}
                    className={`py-1.5 px-1 rounded-lg text-center border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1E5C53] text-white border-[#1E5C53]'
                        : 'bg-[#FAFBFC] text-[#141921] border-[#D4D8E1] hover:border-[#1E5C53]/50'
                    }`}
                  >
                    <span className="block text-[11px] font-semibold leading-tight">
                      {opt.label}
                    </span>
                    <span
                      className={`block text-[10px] leading-tight mt-0.5 ${
                        active ? 'text-white/80' : 'text-[#525B6B]'
                      }`}
                    >
                      {opt.sub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tipe Pasang Rel */}
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525B6B] mb-1.5">
            <span>Tipe Pasang Rel</span>
            <CurtainInfoTrigger topic="mountingType" />
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { value: 'inside', label: 'Dalam Kusen', sub: 'Inside' },
                { value: 'outside', label: 'Luar Kusen', sub: 'Outside' },
                { value: 'ceiling', label: 'Plafon / Box', sub: 'Drop ceiling' },
              ] as { value: CurtainMountingType; label: string; sub: string }[]
            ).map((opt) => {
              const active = values.curtainMountingType === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    onPatch({
                      curtainMountingType: opt.value,
                      mountType: opt.value === 'inside' ? 'inside' : 'outside',
                    })
                  }
                  className={`py-2 px-1.5 rounded-lg text-center border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1E5C53] text-white border-[#1E5C53]'
                      : 'bg-[#FAFBFC] text-[#141921] border-[#D4D8E1] hover:border-[#1E5C53]/50'
                  }`}
                >
                  <span className="block text-[11px] font-semibold leading-tight">
                    {opt.label}
                  </span>
                  <span
                    className={`block text-[10px] leading-tight mt-0.5 ${
                      active ? 'text-white/80' : 'text-[#525B6B]'
                    }`}
                  >
                    {opt.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Diagram Potong Proporsional */}
        <CurtainCuttingDiagram
          label={selectedProduct.category === 'vitrase' ? 'Vitrase' : 'Gorden Utama'}
          detail={mainDetail}
        />
      </div>

      {/* Komponen Tambahan: Vitrase, Rel, Tassel & Hook, Ongkos Jahit */}
      <div className="pt-3 border-t border-[#E2E5EC] space-y-2.5">
        <div className="text-xs font-semibold text-[#141921]">
          Komponen Tambahan Gorden
        </div>

        {/* Vitrase / Sheer */}
        {selectedProduct.category === 'gorden' && sheerProducts.length > 0 && (
          <div className="rounded-lg border border-[#E2E5EC] p-3 space-y-2.5">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={values.includeSheer}
                onChange={(e) => onPatch({ includeSheer: e.target.checked })}
                className="mt-0.5 accent-[#1E5C53] w-4 h-4"
              />
              <span className="text-xs flex-1">
                <span className="font-semibold text-[#141921] block">
                  Lapis Vitrase (Sheer)
                </span>
                <span className="text-[#525B6B] text-[11px] tabular-nums">
                  {vitraseDetail
                    ? `${formatCurtainMeter(vitraseDetail.totalMeter)} m · L ${vitraseWidthCm} cm · ${formatCurtainFullness(vitraseFullness)}× · ${formatRupiah(activeVitrasePrice)}/m`
                    : 'Tambahkan kain tipis bagian dalam'}
                </span>
              </span>
            </label>

            {values.includeSheer && (
              <div className="pl-6 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                      Pilihan Kain Vitrase
                    </label>
                    <select
                      value={selectedSheer?.id || ''}
                      onChange={(e) => onSelectSheer(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                    >
                      {sheerProducts.map((sh) => (
                        <option key={sh.id} value={sh.id}>
                          {sh.name} ({formatRupiah(sh.sellPrice)}/m)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                      Kode Vitrase (opsional)
                    </label>
                    <input
                      type="text"
                      value={values.curtainVitraseCode}
                      onChange={(e) => onPatch({ curtainVitraseCode: e.target.value })}
                      placeholder="Contoh: VT-01 Ivory"
                      className="w-full px-2.5 py-1.5 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                      Lebar (cm)
                    </label>
                    <select
                      value={String(values.curtainVitraseWidthOption)}
                      onChange={(e) =>
                        onPatch({
                          curtainVitraseWidthOption:
                            e.target.value === 'custom'
                              ? 'custom'
                              : (Number(e.target.value) as CurtainFabricWidthOption),
                        })
                      }
                      className="w-full px-2 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                    >
                      {CURTAIN_FABRIC_WIDTH_PRESETS.map((w) => (
                        <option key={w} value={String(w)}>
                          {w} cm
                        </option>
                      ))}
                      <option value="custom">Custom</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                      Fullness (×)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min={1}
                      max={4}
                      value={values.curtainVitraseFullness || ''}
                      onChange={(e) =>
                        onPatch({
                          curtainVitraseFullness:
                            e.target.value === '' ? undefined : Number(e.target.value) || undefined,
                        })
                      }
                      placeholder={String(CURTAIN_VITRASE_FULLNESS_STANDARD)}
                      className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                      Harga / m
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={
                        values.curtainVitrasePriceOverridePerMeter !== undefined
                          ? values.curtainVitrasePriceOverridePerMeter
                          : ''
                      }
                      onChange={(e) =>
                        onPatch({
                          curtainVitrasePriceOverridePerMeter:
                            e.target.value === ''
                              ? undefined
                              : Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      placeholder={String(selectedSheer?.sellPrice || 0)}
                      className="w-full px-2 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                    />
                  </div>
                </div>

                {values.curtainVitraseWidthOption === 'custom' && (
                  <div>
                    <input
                      type="number"
                      min={50}
                      max={400}
                      value={values.curtainVitraseCustomWidthCm || ''}
                      onChange={(e) =>
                        onPatch({
                          curtainVitraseCustomWidthCm: Number(e.target.value) || undefined,
                        })
                      }
                      placeholder="Lebar kain vitrase custom (cm)"
                      className="w-full sm:w-52 px-2.5 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                    />
                  </div>
                )}

                {vitraseDetail && (
                  <CurtainCuttingDiagram label="Vitrase" detail={vitraseDetail} />
                )}
              </div>
            )}
          </div>
        )}

        {/* Rel / Tiang Gorden */}
        <div className="rounded-lg border border-[#E2E5EC] p-3 space-y-2">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={values.includeRail}
              onChange={(e) => onPatch({ includeRail: e.target.checked })}
              className="mt-0.5 accent-[#1E5C53] w-4 h-4"
            />
            <span className="text-xs flex-1">
              <span className="font-semibold text-[#141921] block">Rel / Tiang Gorden</span>
              <span className="text-[#525B6B] text-[11px] tabular-nums">
                Lebar + {CURTAIN_RAIL_EXTRA_CM} cm/unit ({formatCurtainMeter(((values.widthCm + CURTAIN_RAIL_EXTRA_CM) / 100) * values.qty)} m total) · {formatRupiah(activeRailPrice)}/m
              </span>
            </span>
          </label>
          {values.includeRail && (
            <div className="pl-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <select
                value={values.railType}
                onChange={(e) => onPatch({ railType: e.target.value as RailType })}
                className="w-full px-2.5 py-1.5 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
              >
                {(Object.keys(settings.railPrices) as RailType[]).map((key) => (
                  <option key={key} value={key}>
                    {settings.railPrices[key].label} ({formatRupiah(settings.railPrices[key].sellPerMeter)}/m)
                  </option>
                ))}
              </select>
              <div className="relative">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] font-mono text-[#525B6B]">
                  Rp
                </span>
                <input
                  type="number"
                  min={0}
                  value={
                    values.curtainRailPriceOverridePerMeter !== undefined
                      ? values.curtainRailPriceOverridePerMeter
                      : ''
                  }
                  onChange={(e) =>
                    onPatch({
                      curtainRailPriceOverridePerMeter:
                        e.target.value === '' ? undefined : Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  placeholder={`Override (${railSpec.sellPerMeter})`}
                  className="w-full pl-8 pr-2.5 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Tassel & Hook */}
        <div className="rounded-lg border border-[#E2E5EC] p-3 space-y-2">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={values.curtainIncludeTassel}
              onChange={(e) => onPatch({ curtainIncludeTassel: e.target.checked })}
              className="mt-0.5 accent-[#1E5C53] w-4 h-4"
            />
            <span className="text-xs flex-1">
              <span className="font-semibold text-[#141921] block">Tassel &amp; Hook</span>
              <span className="text-[#525B6B] text-[11px] tabular-nums">
                {isOneWay
                  ? `1 pcs/unit (½ pasang · satu arah) · ${formatRupiah(Math.round(activeTasselPerPasang / 2))}/pcs`
                  : `1 pasang/unit · ${formatRupiah(activeTasselPerPasang)}/pasang`}
              </span>
            </span>
          </label>
          {values.curtainIncludeTassel && (
            <div className="pl-6">
              <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                Harga Tassel &amp; Hook / pasang
              </label>
              <div className="relative w-full sm:w-48">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] font-mono text-[#525B6B]">
                  Rp
                </span>
                <input
                  type="number"
                  min={0}
                  value={
                    values.curtainTasselPricePerPasang !== undefined
                      ? values.curtainTasselPricePerPasang
                      : ''
                  }
                  onChange={(e) =>
                    onPatch({
                      curtainTasselPricePerPasang:
                        e.target.value === '' ? undefined : Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  placeholder={String(CURTAIN_DEFAULT_TASSEL_PER_PASANG)}
                  className="w-full pl-8 pr-2.5 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Ongkos Jahit toggle */}
        <label className="flex items-start gap-2.5 p-3 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
          <input
            type="checkbox"
            checked={values.curtainIncludeSewingFee}
            onChange={(e) => onPatch({ curtainIncludeSewingFee: e.target.checked })}
            className="mt-0.5 accent-[#1E5C53] w-4 h-4"
          />
          <span className="text-xs">
            <span className="font-semibold text-[#141921] block">Hitung Ongkos Jahit Terpisah</span>
            <span className="text-[#525B6B] text-[11px] tabular-nums">
              {values.curtainIncludeSewingFee
                ? `Tarif standar ${formatRupiah(settings.sewingSellPerMeter)}/m (sesuai model kepala)`
                : 'Sudah termasuk di harga kain / meter'}
            </span>
          </span>
        </label>
      </div>
    </div>
  );
}
