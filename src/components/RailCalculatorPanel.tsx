import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  BusinessSettings,
  RailBendingToolId,
  RailCatalogMode,
  RailDecorativeBrand,
  RailDecorativeFinish,
  RailDecorativeStyle,
  RailMotorBrand,
  RailPurchaseUnit,
} from '../types/gorden';
import { applyDiscount } from '../data/rollerMatrix';
import {
  DECORATIVE_RAILS,
  MOTORIZED_BRAND_LABELS,
  MOTORIZED_CONTROLLERS,
  MOTORIZED_MOTORS,
  MOTORIZED_TRACKS,
  RAIL_BENDING_TOOLS,
  RAIL_COMMON,
  SHARPPOINT_MANUAL_RAILS,
  getManualRail,
  getManualRailVariant,
} from '../data/railMatrix';
import { formatRupiah } from '../utils/calculator';

export interface RailPanelValues {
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
}

interface RailCalculatorPanelProps {
  settings: BusinessSettings;
  values: RailPanelValues;
  onPatch: (patch: Partial<RailPanelValues>) => void;
}

export function RailCalculatorPanel({
  settings,
  values,
  onPatch,
}: RailCalculatorPanelProps) {
  const [search, setSearch] = useState('');
  const nonMotorDisc = settings.rollerClientDiscountPct;
  const motorDisc = settings.rollerMotorizedClientDiscountPct;

  const filteredManual = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SHARPPOINT_MANUAL_RAILS;
    return SHARPPOINT_MANUAL_RAILS.filter(
      (r) => r.name.toLowerCase().includes(q) || r.family.toLowerCase().includes(q)
    );
  }, [search]);

  const activeManual = getManualRail(values.railManualId);
  const activeVariant = getManualRailVariant(activeManual, values.railManualVariantId);

  const brandTracks = MOTORIZED_TRACKS.filter((t) => t.brand === values.railMotorBrand);
  const brandMotors = MOTORIZED_MOTORS.filter((m) => m.brand === values.railMotorBrand);
  const brandControllers = MOTORIZED_CONTROLLERS.filter((c) => c.brand === values.railMotorBrand);

  const decoSpec = DECORATIVE_RAILS[values.railDecoBrand];
  const decoFinish = decoSpec.finishes[values.railDecoFinish];

  return (
    <div className="space-y-4">
      {/* Mode selector */}
      <div className="grid grid-cols-3 gap-1 p-1 bg-[#EEF0F4] rounded-lg">
        {(
          [
            { id: 'manual', label: 'Rel Manual & HD', sub: 'Hal. 24–30' },
            { id: 'motorized', label: 'Motorized', sub: 'Hal. 31' },
            { id: 'dekoratif', label: 'Forta & Vipo', sub: 'Hal. 32–33' },
          ] as { id: RailCatalogMode; label: string; sub: string }[]
        ).map((m) => {
          const active = values.railMode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onPatch({ railMode: m.id })}
              className={`py-1.5 px-2 rounded-md text-center transition-colors ${
                active ? 'bg-white text-[#141921] shadow-xs' : 'text-[#525B6B] hover:text-[#141921]'
              }`}
            >
              <span className="block text-xs font-semibold leading-tight">{m.label}</span>
              <span className="block text-[10px] text-[#6B7482]">{m.sub}</span>
            </button>
          );
        })}
      </div>

      {/* Mode: Manual & HD */}
      {values.railMode === 'manual' && (
        <div className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#525B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari jenis rel (Flexi, Smoothflow, Alpha, 82, Econo, Super)..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                Pilih Tipe Rel ({filteredManual.length})
              </label>
              <select
                value={activeManual.id}
                onChange={(e) => {
                  const next = getManualRail(e.target.value);
                  onPatch({
                    railManualId: next.id,
                    railManualVariantId: next.variants[0].id,
                    railPurchaseUnit: 'per_meter',
                    railCurved: false,
                  });
                }}
                className="w-full px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
              >
                {filteredManual.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} (Hal. {r.page})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                Warna / Varian
              </label>
              <select
                value={activeVariant.id}
                onChange={(e) => onPatch({ railManualVariantId: e.target.value })}
                className="w-full px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
              >
                {activeManual.variants.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label} ({formatRupiah(applyDiscount(v.perMeter || 0, nonMotorDisc))}/m¹)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {(
              [
                { id: 'per_meter', label: 'Per Meter', show: Boolean(activeVariant.perMeter) },
                { id: 'per_batang', label: 'Batang + Isi', show: Boolean(activeVariant.perBatang) },
                { id: 'paket_20', label: 'Paket 20 btg', show: Boolean(activeVariant.paket20) },
                { id: 'batang_kosong', label: 'Btg Kosong', show: Boolean(activeVariant.batangKosong) },
              ] as { id: RailPurchaseUnit; label: string; show: boolean }[]
            )
              .filter((u) => u.show)
              .map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => onPatch({ railPurchaseUnit: u.id })}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-medium border transition-colors ${
                    values.railPurchaseUnit === u.id
                      ? 'bg-[#1E5C53] text-white border-[#1E5C53]'
                      : 'bg-[#FAFBFC] text-[#141921] border-[#D4D8E1]'
                  }`}
                >
                  {u.label}
                </button>
              ))}
          </div>

          {values.railPurchaseUnit !== 'per_meter' && (
            <div>
              <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                Jumlah {values.railPurchaseUnit === 'paket_20' ? 'Paket (20 btg)' : 'Batang (@6m)'}
              </label>
              <input
                type="number"
                min={1}
                value={values.railManualUnitQty}
                onChange={(e) =>
                  onPatch({ railManualUnitQty: Math.max(1, Math.floor(Number(e.target.value) || 1)) })
                }
                className="w-32 px-3 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(activeVariant.perMeterCurved || activeVariant.allowCurve25x) &&
              values.railPurchaseUnit === 'per_meter' && (
                <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
                  <input
                    type="checkbox"
                    checked={values.railCurved}
                    onChange={(e) => onPatch({ railCurved: e.target.checked })}
                    className="mt-0.5 accent-[#1E5C53] w-4 h-4"
                  />
                  <span className="text-xs">
                    <span className="font-semibold text-[#141921] block">Rel Lengkung</span>
                    <span className="text-[11px] text-[#525B6B]">
                      {activeVariant.allowCurve25x
                        ? 'Tarif 2,5× harga per meter'
                        : `${formatRupiah(applyDiscount(activeVariant.perMeterCurved || 0, nonMotorDisc))}/m¹`}
                    </span>
                  </span>
                </label>
              )}

            <div>
              <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                Alat Lengkung (Opsional, Netto)
              </label>
              <select
                value={values.railBendingToolId}
                onChange={(e) =>
                  onPatch({ railBendingToolId: e.target.value as RailBendingToolId })
                }
                className="w-full px-2.5 py-1.5 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg"
              >
                {RAIL_BENDING_TOOLS.map((tool) => (
                  <option key={tool.id} value={tool.id}>
                    {tool.id === 'none'
                      ? tool.label
                      : `${tool.label} (${formatRupiah(tool.priceNetto)})`}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Mode: Motorized */}
      {values.railMode === 'motorized' && (
        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-1.5">
            {(['somfy', 'raex', 'novo', 'stage'] as RailMotorBrand[]).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => {
                  const firstTrack = MOTORIZED_TRACKS.find((t) => t.brand === b)!;
                  const firstMotor = MOTORIZED_MOTORS.find((m) => m.brand === b)!;
                  const firstCtrl = MOTORIZED_CONTROLLERS.find((c) => c.brand === b);
                  onPatch({
                    railMotorBrand: b,
                    railMotorTrackId: firstTrack.id,
                    railMotorId: firstMotor.id,
                    railControllerId: firstCtrl?.id || 'none',
                  });
                }}
                className={`py-1.5 px-2 rounded-lg text-xs font-semibold border transition-colors ${
                  values.railMotorBrand === b
                    ? 'bg-[#1E5C53] text-white border-[#1E5C53]'
                    : 'bg-[#FAFBFC] text-[#141921] border-[#D4D8E1]'
                }`}
              >
                {MOTORIZED_BRAND_LABELS[b]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                Track / Rel (Diskon {motorDisc}%)
              </label>
              <select
                value={values.railMotorTrackId}
                onChange={(e) => onPatch({ railMotorTrackId: e.target.value })}
                className="w-full px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg"
              >
                {brandTracks.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({formatRupiah(applyDiscount(t.pricePerMeter, motorDisc))}/m¹)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                Motor Unit
              </label>
              <select
                value={values.railMotorId}
                onChange={(e) => onPatch({ railMotorId: e.target.value })}
                className="w-full px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg"
              >
                {brandMotors.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({formatRupiah(applyDiscount(m.price, motorDisc))})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
              Controller / Remote
            </label>
            <select
              value={values.railControllerId}
              onChange={(e) => onPatch({ railControllerId: e.target.value })}
              className="w-full px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg"
            >
              <option value="none">Tanpa Remote / Controller</option>
              {brandControllers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({formatRupiah(applyDiscount(c.price, motorDisc))})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
              <input
                type="checkbox"
                checked={values.railCurved}
                onChange={(e) => onPatch({ railCurved: e.target.checked })}
                className="mt-0.5 accent-[#1E5C53] w-4 h-4"
              />
              <span className="text-xs">
                <span className="font-semibold text-[#141921] block">Curved Track</span>
                <span className="text-[11px] text-[#525B6B]">+60% harga track</span>
              </span>
            </label>
            <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
              <input
                type="checkbox"
                checked={values.railSnakeFold}
                onChange={(e) => onPatch({ railSnakeFold: e.target.checked })}
                className="mt-0.5 accent-[#1E5C53] w-4 h-4"
              />
              <span className="text-xs">
                <span className="font-semibold text-[#141921] block">Snake Fold (ST)</span>
                <span className="text-[11px] text-[#525B6B]">
                  +{formatRupiah(applyDiscount(RAIL_COMMON.motorizedSnakeFoldPerMeter, motorDisc))}/m¹
                </span>
              </span>
            </label>
          </div>

          <div>
            <span className="block text-[11px] font-medium text-[#525B6B] mb-1">
              Biaya Pasang Motorized (Netto)
            </span>
            <div className="grid grid-cols-3 gap-1.5 text-xs">
              {(
                [
                  { id: 'surabaya', label: `Surabaya (${formatRupiah(RAIL_COMMON.installMotorSurabayaPerSetNetto)})` },
                  { id: 'bodetabek', label: `Bodetabek (${formatRupiah(RAIL_COMMON.installMotorBodetabekPerSetNetto)})` },
                  { id: 'none', label: 'Tanpa Pasang' },
                ] as { id: 'surabaya' | 'bodetabek' | 'none'; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onPatch({ railMotorInstallArea: opt.id })}
                  className={`py-1.5 px-2 rounded-lg border text-[11px] font-medium ${
                    values.railMotorInstallArea === opt.id
                      ? 'bg-[#1E5C53] text-white border-[#1E5C53]'
                      : 'bg-[#FAFBFC] text-[#141921] border-[#D4D8E1]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mode: Decorative Rods (Forta & Vipo) */}
      {values.railMode === 'dekoratif' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {(['forta', 'vipo'] as RailDecorativeBrand[]).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => onPatch({ railDecoBrand: b, railDecoEndCapType: 'polos' })}
                className={`py-2 px-3 rounded-lg border text-xs font-semibold ${
                  values.railDecoBrand === b
                    ? 'border-[#1E5C53] bg-[#1E5C53]/[0.06] text-[#1E5C53]'
                    : 'border-[#E2E5EC] text-[#525B6B]'
                }`}
              >
                {DECORATIVE_RAILS[b].name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-medium text-[#525B6B] mb-1">Finishing Warna</label>
              <select
                value={values.railDecoFinish}
                onChange={(e) =>
                  onPatch({
                    railDecoFinish: e.target.value as RailDecorativeFinish,
                    railDecoEndCapType: 'polos',
                  })
                }
                className="w-full px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg"
              >
                <option value="standard">{decoSpec.finishes.standard.label}</option>
                <option value="metallic">{decoSpec.finishes.metallic.label}</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#525B6B] mb-1">Motif Batang</label>
              <select
                value={values.railDecoStyle}
                onChange={(e) => onPatch({ railDecoStyle: e.target.value as RailDecorativeStyle })}
                className="w-full px-2.5 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg"
              >
                <option value="polos">
                  Polos ({formatRupiah(applyDiscount(decoFinish.rodPolos, nonMotorDisc))}/btg)
                </option>
                <option value="garis">
                  Garis ({formatRupiah(applyDiscount(decoFinish.rodGaris, nonMotorDisc))}/btg)
                </option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div>
              <label className="block text-[11px] text-[#525B6B] mb-1">Jml Batang</label>
              <input
                type="number"
                min={1}
                value={values.railDecoRodQty}
                onChange={(e) =>
                  onPatch({ railDecoRodQty: Math.max(1, Math.floor(Number(e.target.value) || 1)) })
                }
                className="w-full px-2 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#525B6B] mb-1">Endcap (pcs)</label>
              <input
                type="number"
                min={0}
                value={values.railDecoEndCapQty}
                onChange={(e) =>
                  onPatch({ railDecoEndCapQty: Math.max(0, Math.floor(Number(e.target.value) || 0)) })
                }
                className="w-full px-2 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#525B6B] mb-1">Bracket (pcs)</label>
              <input
                type="number"
                min={0}
                value={values.railDecoBracketQty}
                onChange={(e) =>
                  onPatch({ railDecoBracketQty: Math.max(0, Math.floor(Number(e.target.value) || 0)) })
                }
                className="w-full px-2 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#525B6B] mb-1">Ring PP (pcs)</label>
              <input
                type="number"
                min={0}
                value={values.railDecoRingQty}
                onChange={(e) =>
                  onPatch({ railDecoRingQty: Math.max(0, Math.floor(Number(e.target.value) || 0)) })
                }
                className="w-full px-2 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg"
              />
            </div>
          </div>

          {decoFinish.endCapAster && (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#525B6B]">Model Endcap Vipo:</span>
              {(['polos', 'aster'] as const).map((et) => (
                <button
                  key={et}
                  type="button"
                  onClick={() => onPatch({ railDecoEndCapType: et })}
                  className={`px-2.5 py-1 rounded-md border text-[11px] font-medium capitalize ${
                    values.railDecoEndCapType === et
                      ? 'bg-[#1E5C53] text-white border-[#1E5C53]'
                      : 'border-[#D4D8E1] text-[#334155]'
                  }`}
                >
                  {et}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
