import { useMemo, useState } from 'react';
import { Check, Search } from 'lucide-react';
import {
  BusinessSettings,
  RomanBackingBarType,
  RomanMotorOption,
  RomanProductMode,
  RomanShadeSystemId,
  RomanTrackPurchaseMode,
  RomanValanceStyle,
} from '../types/gorden';
import { applyDiscount } from '../data/rollerMatrix';
import {
  ROMAN_ADDONS,
  ROMAN_MOTOR_OPTIONS,
  ROMAN_SHADE_SYSTEMS,
  ROMAN_VALANCE_OPTIONS,
  SHARPPOINT_ROMAN_BARS_MATRIX,
  SHARPPOINT_ROMAN_SHADE_MATRIX,
  SHARPPOINT_ROMAN_TRACKS,
  getRomanBarsRow,
  getRomanShadeRow,
} from '../data/romanMatrix';
import { formatRupiah } from '../utils/calculator';

export interface RomanPanelValues {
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
}

interface RomanCalculatorPanelProps {
  settings: BusinessSettings;
  values: RomanPanelValues;
  onPatch: (patch: Partial<RomanPanelValues>) => void;
}

export function RomanCalculatorPanel({
  settings,
  values,
  onPatch,
}: RomanCalculatorPanelProps) {
  const [search, setSearch] = useState('');
  const nonMotorDisc = settings.rollerClientDiscountPct;
  const motorDisc = settings.rollerMotorizedClientDiscountPct;

  const filteredBars = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SHARPPOINT_ROMAN_BARS_MATRIX;
    return SHARPPOINT_ROMAN_BARS_MATRIX.filter(
      (r) =>
        r.series.toLowerCase().includes(q) ||
        r.label.toLowerCase().includes(q) ||
        r.codes.some((c) => c.toLowerCase().includes(q))
    );
  }, [search]);

  const filteredShades = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SHARPPOINT_ROMAN_SHADE_MATRIX;
    return SHARPPOINT_ROMAN_SHADE_MATRIX.filter(
      (r) => r.name.toLowerCase().includes(q) || r.group.toLowerCase().includes(q)
    );
  }, [search]);

  const selectedBarsRow = getRomanBarsRow(values.romanBarsRowId);
  const selectedShadeRow = getRomanShadeRow(values.romanShadeRowId);

  return (
    <div className="space-y-4">
      {/* Mode selector */}
      <div className="grid grid-cols-3 gap-1 p-1 bg-[#EEF0F4] rounded-lg">
        {(
          [
            { id: 'bars', label: 'Roman Bars', sub: 'Hal. 17' },
            { id: 'shade', label: 'Roman Shade', sub: 'Hal. 18' },
            { id: 'tracks', label: 'Tracks / Rel', sub: 'Hal. 19' },
          ] as { id: RomanProductMode; label: string; sub: string }[]
        ).map((m) => {
          const active = values.romanMode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                onPatch({ romanMode: m.id });
                setSearch('');
              }}
              className={`py-1.5 px-2 rounded-md text-center transition-colors ${
                active
                  ? 'bg-white text-[#141921] shadow-xs'
                  : 'text-[#525B6B] hover:text-[#141921]'
              }`}
            >
              <span className="block text-xs font-semibold leading-tight">{m.label}</span>
              <span className="block text-[10px] text-[#6B7482]">{m.sub}</span>
            </button>
          );
        })}
      </div>

      {/* Mode: Roman Bars */}
      {values.romanMode === 'bars' && (
        <div className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#525B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kode kain Roman Bars (6011, 2600, S86, ECO)..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#525B6B] mb-1">
              Seri &amp; Baris Bahan ({filteredBars.length})
            </label>
            <select
              value={selectedBarsRow.id}
              onChange={(e) => onPatch({ romanBarsRowId: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
            >
              {filteredBars.map((row) => (
                <option key={row.id} value={row.id}>
                  {row.series} — {row.label} (
                  {formatRupiah(
                    applyDiscount(
                      values.romanValanceStyle !== 'none'
                        ? row.priceWithPoni
                        : row.priceNoPoni,
                      nonMotorDisc
                    )
                  )}
                  /m²)
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-start gap-2.5 p-2.5 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
            <input
              type="checkbox"
              checked={values.romanBarsChainHD}
              onChange={(e) => onPatch({ romanBarsChainHD: e.target.checked })}
              className="mt-0.5 accent-[#1E5C53] w-4 h-4"
            />
            <span className="text-xs">
              <span className="font-semibold text-[#141921] block">Upgrade System Chain HD</span>
              <span className="text-[11px] text-[#525B6B] tabular-nums">
                +{formatRupiah(applyDiscount(ROMAN_ADDONS.barsChainHDPerMeterWidth, nonMotorDisc))}/m¹ lebar (net diskon {nonMotorDisc}%)
              </span>
            </span>
          </label>
        </div>
      )}

      {/* Mode: Roman Shade + Fabric */}
      {values.romanMode === 'shade' && (
        <div className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#525B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kain Roman Shade (Fiore, Almaz, Boston, Snow)..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#525B6B] mb-1">
              Jenis Kain ({filteredShades.length})
            </label>
            <select
              value={selectedShadeRow.id}
              onChange={(e) => onPatch({ romanShadeRowId: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
            >
              {filteredShades.map((row) => (
                <option key={row.id} value={row.id}>
                  {row.name} — {row.group} ({row.opacityLevel})
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
              Sistem Operasi
            </span>
            <div className="grid grid-cols-2 gap-2">
              {ROMAN_SHADE_SYSTEMS.map((sys) => {
                const active = values.romanShadeSystemId === sys.id;
                const unitSell = applyDiscount(selectedShadeRow.prices[sys.id], nonMotorDisc);
                return (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => onPatch({ romanShadeSystemId: sys.id })}
                    className={`p-2 rounded-lg border text-left transition-all ${
                      active
                        ? 'border-[#1E5C53] bg-[#1E5C53]/[0.05]'
                        : 'border-[#E2E5EC] bg-white hover:border-[#CBD2DC]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-semibold text-[#141921]">{sys.shortName}</span>
                      {active && <Check className="w-3.5 h-3.5 text-[#1E5C53]" />}
                    </div>
                    <div className="font-mono text-[11px] text-[#1E5C53] tabular-nums mt-0.5">
                      {formatRupiah(unitSell)}/m²
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
              <input
                type="checkbox"
                checked={values.romanShadeDouble}
                onChange={(e) => onPatch({ romanShadeDouble: e.target.checked })}
                className="mt-0.5 accent-[#1E5C53] w-4 h-4"
              />
              <span className="text-xs">
                <span className="font-semibold text-[#141921] block">Kain Double Shade</span>
                <span className="text-[11px] text-[#525B6B]">Harga single × 1,7×</span>
              </span>
            </label>
            <label className="flex items-start gap-2 p-2.5 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
              <input
                type="checkbox"
                checked={values.romanShadeIncludeFuring}
                onChange={(e) => onPatch({ romanShadeIncludeFuring: e.target.checked })}
                className="mt-0.5 accent-[#1E5C53] w-4 h-4"
              />
              <span className="text-xs">
                <span className="font-semibold text-[#141921] block">Tambah Furing</span>
                <span className="text-[11px] text-[#525B6B] tabular-nums">
                  +{formatRupiah(ROMAN_ADDONS.shadeFuringPerM2Netto)}/m² netto
                </span>
              </span>
            </label>
          </div>
        </div>
      )}

      {/* Mode: Tracks / Rel */}
      {values.romanMode === 'tracks' && (
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-[#525B6B] mb-1">
              Pilih Tipe Track / Rel Roman Shade
            </label>
            <select
              value={values.romanTrackId}
              onChange={(e) => onPatch({ romanTrackId: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
            >
              {SHARPPOINT_ROMAN_TRACKS.map((trk) => (
                <option key={trk.id} value={trk.id}>
                  {trk.name} ({formatRupiah(applyDiscount(trk.railSetPerMeter, nonMotorDisc))}/m¹)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onPatch({ romanTrackPurchaseMode: 'per_meter' })}
              className={`p-2 rounded-lg border text-xs font-medium ${
                values.romanTrackPurchaseMode === 'per_meter'
                  ? 'border-[#1E5C53] bg-[#1E5C53]/[0.06] text-[#1E5C53]'
                  : 'border-[#E2E5EC] text-[#525B6B]'
              }`}
            >
              Rail Set per meter (m¹)
            </button>
            <button
              type="button"
              onClick={() => onPatch({ romanTrackPurchaseMode: 'paket_10' })}
              className={`p-2 rounded-lg border text-xs font-medium ${
                values.romanTrackPurchaseMode === 'paket_10'
                  ? 'border-[#1E5C53] bg-[#1E5C53]/[0.06] text-[#1E5C53]'
                  : 'border-[#E2E5EC] text-[#525B6B]'
              }`}
            >
              Paket 10 Batang + Isi
            </button>
          </div>

          {values.romanTrackPurchaseMode === 'paket_10' && (
            <div>
              <label className="block text-[11px] font-medium text-[#525B6B] mb-1">
                Jumlah Paket
              </label>
              <input
                type="number"
                min={1}
                value={values.romanTrackPaketQty}
                onChange={(e) =>
                  onPatch({ romanTrackPaketQty: Math.max(1, Number(e.target.value) || 1) })
                }
                className="w-32 px-3 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
              />
            </div>
          )}
        </div>
      )}

      {/* Tipe Poni (for Bars & Shade) */}
      {values.romanMode !== 'tracks' && (
        <div className="pt-3 border-t border-[#E2E5EC]">
          <span className="block text-xs font-medium text-[#525B6B] mb-1.5">
            Tipe Poni (Tinggi standar 20 cm)
          </span>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {ROMAN_VALANCE_OPTIONS.map((v) => {
              const active = values.romanValanceStyle === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onPatch({ romanValanceStyle: v.id })}
                  title={v.desc}
                  className={`py-1.5 px-2 rounded-lg text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[#1E5C53] text-white border-[#1E5C53]'
                      : 'bg-[#FAFBFC] text-[#141921] border-[#D4D8E1] hover:border-[#1E5C53]/50'
                  }`}
                >
                  {v.id === 'none' ? 'Polos' : v.id}
                </button>
              );
            })}
          </div>
          {values.romanMode === 'shade' && values.romanValanceStyle !== 'none' && (
            <p className="text-[11px] text-[#525B6B] mt-1">
              Harga poni otomatis dihitung: Harga fabric/m² × 20% × Lebar (diskon {nonMotorDisc}%).
            </p>
          )}
        </div>
      )}

      {/* Komponen Tambahan */}
      <div className="pt-3 border-t border-[#E2E5EC] space-y-2.5">
        <div className="text-xs font-semibold text-[#141921]">
          Komponen Tambahan &amp; Motorized
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div>
            <label className="block text-[11px] text-[#525B6B] mb-1">Backing Bar</label>
            <select
              value={values.romanBackingBarType}
              onChange={(e) =>
                onPatch({ romanBackingBarType: e.target.value as RomanBackingBarType })
              }
              className="w-full px-2 py-1.5 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            >
              <option value="none">Tidak</option>
              <option value="pvc">PVC</option>
              <option value="aluminium">Alumunium</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] text-[#525B6B] mb-1">Panjang (m¹)</label>
            <input
              type="number"
              step="0.1"
              min={0}
              disabled={values.romanBackingBarType === 'none'}
              value={values.romanBackingBarMeters || ''}
              onChange={(e) =>
                onPatch({ romanBackingBarMeters: Math.max(0, Number(e.target.value) || 0) })
              }
              placeholder="0"
              className="w-full px-2 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg disabled:opacity-50"
            />
          </div>
          <div>
            <label className="block text-[11px] text-[#525B6B] mb-1">End Cup (pcs)</label>
            <input
              type="number"
              min={0}
              value={values.romanEndCupQty || ''}
              onChange={(e) =>
                onPatch({ romanEndCupQty: Math.max(0, Math.floor(Number(e.target.value) || 0)) })
              }
              placeholder="0"
              className="w-full px-2 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] text-[#525B6B] mb-1">Ring Bar (pcs)</label>
            <input
              type="number"
              min={0}
              value={values.romanRingBarQty || ''}
              onChange={(e) =>
                onPatch({ romanRingBarQty: Math.max(0, Math.floor(Number(e.target.value) || 0)) })
              }
              placeholder="0"
              className="w-full px-2 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] text-[#525B6B] mb-1">
              Metal Connector 90° (pcs)
            </label>
            <input
              type="number"
              min={0}
              value={values.romanMetalConnectorQty || ''}
              onChange={(e) =>
                onPatch({
                  romanMetalConnectorQty: Math.max(0, Math.floor(Number(e.target.value) || 0)),
                })
              }
              placeholder="0"
              className="w-full px-2.5 py-1.5 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] text-[#525B6B] mb-1">
              Motorized by NOVO (diskon {motorDisc}%)
            </label>
            <select
              value={values.romanMotorOption}
              onChange={(e) =>
                onPatch({ romanMotorOption: e.target.value as RomanMotorOption })
              }
              className="w-full px-2.5 py-1.5 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            >
              {ROMAN_MOTOR_OPTIONS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.id === 'none'
                    ? m.label
                    : `${m.label} (${formatRupiah(applyDiscount(m.pricePerUnit, motorDisc))})`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <label className="flex items-start gap-2.5 p-2.5 rounded-lg border border-[#E2E5EC] cursor-pointer hover:bg-[#FAFBFC]">
          <input
            type="checkbox"
            checked={values.romanIncludeBox50Motorized}
            onChange={(e) => onPatch({ romanIncludeBox50Motorized: e.target.checked })}
            className="mt-0.5 accent-[#1E5C53] w-4 h-4"
          />
          <span className="text-xs">
            <span className="font-semibold text-[#141921] block">Box 50mm Motorized</span>
            <span className="text-[11px] text-[#525B6B] tabular-nums">
              +{formatRupiah(applyDiscount(ROMAN_ADDONS.box50MotorizedPerMeter, motorDisc))}/m¹ lebar (diskon {motorDisc}%)
            </span>
          </span>
        </label>
      </div>
    </div>
  );
}
