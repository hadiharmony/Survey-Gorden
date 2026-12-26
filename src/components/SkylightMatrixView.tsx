import { useState } from 'react';
import { Info } from 'lucide-react';
import { BusinessSettings, SkylightModel } from '../types/gorden';
import {
  SKYLIGHT_COMPONENTS,
  SKYLIGHT_CONTROLLERS,
  SKYLIGHT_FABRICS,
  SKYLIGHT_FLAT_COLS,
  SKYLIGHT_FLAT_ROWS,
  SKYLIGHT_MOTORS,
  SKYLIGHT_ROMAN_COLS,
  SKYLIGHT_ROMAN_ROWS,
  SKYLIGHT_TUBES,
  SKYLIGHT_BOTTOM_RAILS,
} from '../data/skylightMatrix';
import { applyDiscount } from '../data/rollerMatrix';
import { formatRupiah } from '../utils/calculator';

interface SkylightMatrixViewProps {
  settings: BusinessSettings;
  onPickCell: (model: SkylightModel, widthCm: number, lengthCm: number) => void;
}

type PriceDisplayMode = 'pricelist' | 'jual' | 'modal';

export function SkylightMatrixView({ settings, onPickCell }: SkylightMatrixViewProps) {
  const [model, setModel] = useState<SkylightModel>('flat');
  const [priceMode, setPriceMode] = useState<PriceDisplayMode>('pricelist');

  const computeNonMotor = (raw: number) => {
    if (priceMode === 'modal') return applyDiscount(raw, settings.rollerDealerDiscountPct);
    if (priceMode === 'jual') return applyDiscount(raw, settings.rollerClientDiscountPct);
    return raw;
  };

  const computeMotor = (raw: number) => {
    if (priceMode === 'modal') return applyDiscount(raw, settings.rollerDealerDiscountPct);
    if (priceMode === 'jual') return applyDiscount(raw, settings.rollerMotorizedClientDiscountPct);
    return raw;
  };

  const rows = model === 'roman' ? SKYLIGHT_ROMAN_ROWS : SKYLIGHT_FLAT_ROWS;
  const cols = model === 'roman' ? SKYLIGHT_ROMAN_COLS : SKYLIGHT_FLAT_COLS;

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#141921]">
            SharpPoint Skylight ({model === 'roman' ? 'Roman · Hal. 17' : 'Flat · Hal. 16'})
          </h2>
          <p className="text-xs text-[#525B6B]">
            5 Year Component Warranty · Penutup atap kaca / void skylight sistem kawat sling &amp; motorized.
            Klik sel ukuran untuk langsung menghitung di Kalkulator.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg">
            {(
              [
                { id: 'flat', label: 'Skylight Flat' },
                { id: 'roman', label: 'Skylight Roman' },
              ] as { id: SkylightModel; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setModel(opt.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  model === opt.id
                    ? 'bg-white text-[#141921] shadow-xs'
                    : 'text-[#525B6B] hover:text-[#141921]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg">
            {(
              [
                { id: 'pricelist', label: 'Pricelist' },
                {
                  id: 'jual',
                  label: `Jual (-${settings.rollerClientDiscountPct}% / -${settings.rollerMotorizedClientDiscountPct}%)`,
                },
                { id: 'modal', label: `Modal (-${settings.rollerDealerDiscountPct}%)` },
              ] as { id: PriceDisplayMode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setPriceMode(m.id)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  priceMode === m.id
                    ? 'bg-white text-[#141921] shadow-xs'
                    : 'text-[#525B6B] hover:text-[#141921]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* System Matrix Table */}
      <section className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-[#E2E5EC] flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#141921]">
              Tabel Harga System Only — Lebar × Panjang / Kedepan
            </h3>
            <p className="text-[11px] text-[#525B6B]">
              {model === 'roman'
                ? 'Skylight Roman mendukung bentang hingga 3,00 m × 13,00 m (jarak backing bar 60–100 cm).'
                : 'Skylight Flat mendukung bentang hingga 3,00 m × 6,00 m (dan 2,50 m × 8,00 m).'}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-[#FAFBFC] border-b border-[#E2E5EC] text-[#525B6B]">
              <tr>
                <th className="text-left font-semibold px-3 py-2.5 whitespace-nowrap sticky left-0 bg-[#FAFBFC] z-10">
                  Lebar / Width
                </th>
                {cols.map((col) => (
                  <th key={col.id} className="text-right font-semibold px-3 py-2.5 whitespace-nowrap">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F4]">
              {rows.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAFBFC]">
                  <td className="px-3 py-2.5 font-semibold text-[#141921] whitespace-nowrap sticky left-0 bg-white z-10">
                    {row.widthLabel}
                  </td>
                  {cols.map((col) => {
                    const raw = row.prices[col.id];
                    if (raw === null) {
                      return (
                        <td key={col.id} className="px-3 py-2.5 text-right text-[#94A3B8]">
                          —
                        </td>
                      );
                    }
                    return (
                      <td key={col.id} className="px-2 py-1.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onPickCell(model, row.sampleCm, col.sampleCm)}
                          className="w-full text-right px-2 py-1 rounded hover:bg-[#1E5C53]/10 font-mono font-medium text-[#141921] hover:text-[#1E5C53] tabular-nums transition-colors"
                          title={`Pilih ${model === 'roman' ? 'Skylight Roman' : 'Skylight Flat'} ${row.widthLabel} × ${col.label}`}
                        >
                          {formatRupiah(computeNonMotor(raw))}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Fabrics & Components */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Fabrics */}
        <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#141921]">
              Pilihan Kain / Fabric Skylight (Hal. 16)
            </h3>
            <span className="text-[11px] text-[#525B6B]">
              {priceMode === 'jual' ? `Non-Motorized (-${settings.rollerClientDiscountPct}%)` : 'Per m²'}
            </span>
          </div>
          <div className="divide-y divide-[#EEF0F4] text-xs">
            {SKYLIGHT_FABRICS.filter((f) => f.id !== 'none').map((fab) => (
              <div key={fab.id} className="py-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-3.5 h-3.5 rounded-sm border border-black/10 shrink-0"
                    style={{ backgroundColor: fab.swatchHex }}
                  />
                  <div className="min-w-0">
                    <div className="font-medium text-[#141921] truncate">{fab.label}</div>
                    <div className="text-[10px] text-[#525B6B]">{fab.group}</div>
                  </div>
                </div>
                <span className="font-mono font-semibold text-[#141921] tabular-nums shrink-0">
                  {formatRupiah(computeNonMotor(fab.pricePerM2))}/m²
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* System Components */}
        <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#141921]">
              Komponen Sistem (Hal. 16 &amp; 17)
            </h3>
            <span className="text-[11px] text-[#525B6B]">
              {priceMode === 'jual' ? `Non-Motorized (-${settings.rollerClientDiscountPct}%)` : 'Incl. PPN'}
            </span>
          </div>
          <div className="divide-y divide-[#EEF0F4] text-xs max-h-72 overflow-y-auto pr-1">
            <div className="py-1.5 flex justify-between gap-2">
              <span className="text-[#334155]">Manual Control Mechanism Spring (Roman)</span>
              <span className="font-mono font-medium tabular-nums">
                {formatRupiah(computeNonMotor(SKYLIGHT_COMPONENTS.romanManualSpringSet))}/set
              </span>
            </div>
            <div className="py-1.5 flex justify-between gap-2">
              <span className="text-[#334155]">Backing Bar SLR (Roman)</span>
              <span className="font-mono font-medium tabular-nums">
                {formatRupiah(computeNonMotor(SKYLIGHT_COMPONENTS.romanBackingBarSlrPerMeter))}/m¹
              </span>
            </div>
            <div className="py-1.5 flex justify-between gap-2">
              <span className="text-[#334155]">Hanger SLR (Roman)</span>
              <span className="font-mono font-medium tabular-nums">
                {formatRupiah(computeNonMotor(SKYLIGHT_COMPONENTS.romanHangerSlrPerPcs))}/pcs
              </span>
            </div>
            <div className="py-1.5 flex justify-between gap-2">
              <span className="text-[#334155]">Double Wire 2.0 mm / 2.5 mm</span>
              <span className="font-mono font-medium tabular-nums">
                {formatRupiah(computeNonMotor(SKYLIGHT_COMPONENTS.doubleWire20PerMeter))} /{' '}
                {formatRupiah(computeNonMotor(SKYLIGHT_COMPONENTS.doubleWire25PerMeter))}/m¹
              </span>
            </div>
            <div className="py-1.5 flex justify-between gap-2">
              <span className="text-[#334155]">Directional Pulley (2pcs/set)</span>
              <span className="font-mono font-medium tabular-nums">
                {formatRupiah(computeNonMotor(SKYLIGHT_COMPONENTS.directionalPulleySet))}/set
              </span>
            </div>
            <div className="py-1.5 flex justify-between gap-2">
              <span className="text-[#334155]">Side Bracket [Motor Side]</span>
              <span className="font-mono font-medium tabular-nums">
                {formatRupiah(computeNonMotor(SKYLIGHT_COMPONENTS.sideBracketMotorPcs))}/pcs
              </span>
            </div>
            <div className="py-1.5 flex justify-between gap-2">
              <span className="text-[#334155]">Square Axle [Idler Side]</span>
              <span className="font-mono font-medium tabular-nums">
                {formatRupiah(computeNonMotor(SKYLIGHT_COMPONENTS.squareAxleIdlerPcs))}/pcs
              </span>
            </div>
            <div className="py-1.5 flex justify-between gap-2">
              <span className="text-[#334155]">Bracket Lengthen [Motor] / Axle Lengthen</span>
              <span className="font-mono font-medium tabular-nums">
                {formatRupiah(computeNonMotor(SKYLIGHT_COMPONENTS.bracketLengthenMotorPcs))} /{' '}
                {formatRupiah(computeNonMotor(SKYLIGHT_COMPONENTS.squareAxleLengthenIdlerPcs))}
              </span>
            </div>
            {SKYLIGHT_TUBES.filter((t) => t.id !== 'none').map((t) => (
              <div key={t.id} className="py-1.5 flex justify-between gap-2">
                <span className="text-[#334155]">{t.label}</span>
                <span className="font-mono font-medium tabular-nums">
                  {formatRupiah(computeNonMotor(t.pricePerMeter))}/m¹
                </span>
              </div>
            ))}
            <div className="py-1.5 flex justify-between gap-2">
              <span className="text-[#334155]">Bracket Tube 120 mm</span>
              <span className="font-mono font-medium tabular-nums">
                {formatRupiah(computeNonMotor(SKYLIGHT_COMPONENTS.bracketTube120Pcs))}/pcs
              </span>
            </div>
            {SKYLIGHT_BOTTOM_RAILS.filter((r) => r.id !== 'none').map((r) => (
              <div key={r.id} className="py-1.5 flex justify-between gap-2">
                <span className="text-[#334155]">{r.label}</span>
                <span className="font-mono font-medium tabular-nums">
                  {formatRupiah(computeNonMotor(r.pricePerMeter))}/m¹
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Motors & Controllers (Motorized System — 20% discount) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#141921]">
              Motor Type Skylight (Somfy / Novo / SP / DOOYA)
            </h3>
            <span className="text-[11px] text-[#525B6B]">
              {priceMode === 'jual'
                ? `Motorized (-${settings.rollerMotorizedClientDiscountPct}%)`
                : 'Per unit'}
            </span>
          </div>
          <div className="divide-y divide-[#EEF0F4] text-xs">
            {SKYLIGHT_MOTORS.filter((m) => m.id !== 'none').map((m) => (
              <div key={m.id} className="py-1.5 flex items-center justify-between gap-2">
                <span className="text-[#141921]">{m.label}</span>
                <span className="font-mono font-semibold text-[#141921] tabular-nums shrink-0">
                  {formatRupiah(computeMotor(m.pricePerUnit))}/unit
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#141921]">
              Controllers &amp; Remote Control (Hal. 16)
            </h3>
            <span className="text-[11px] text-[#525B6B]">
              {priceMode === 'jual'
                ? `Motorized (-${settings.rollerMotorizedClientDiscountPct}%)`
                : 'Per pcs'}
            </span>
          </div>
          <div className="divide-y divide-[#EEF0F4] text-xs max-h-72 overflow-y-auto pr-1">
            {SKYLIGHT_CONTROLLERS.filter((c) => c.id !== 'none').map((c) => (
              <div key={c.id} className="py-1.5 flex items-center justify-between gap-2">
                <span className="text-[#141921]">{c.label}</span>
                <span className="font-mono font-medium text-[#141921] tabular-nums shrink-0">
                  {formatRupiah(computeMotor(c.pricePerPcs))}/pcs
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footnotes */}
      <div className="p-3.5 rounded-lg bg-[#F0F7F6] border border-[#C6E2DE] text-xs text-[#234E49] flex items-start gap-2.5">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#1E5C53]" />
        <div className="space-y-1">
          <div className="font-semibold">Catatan Pemasangan &amp; Teknis Skylight (Hal. 16 &amp; 17)</div>
          <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
            <li>Harga di atas sudah termasuk PPN (sebelum diskon). Non-Motorized diskon default {settings.rollerClientDiscountPct}%, Motorized System (motor &amp; controller) diskon default {settings.rollerMotorizedClientDiscountPct}%.</li>
            <li>Skylight Roman: jarak backing bar minimum 60 cm, maksimum 100 cm.</li>
            <li>Biaya pemasangan daerah Surabaya: <strong>{formatRupiah(SKYLIGHT_COMPONENTS.installJakartaPerSetNetto)}/set (netto)</strong> · Bodetabek: <strong>{formatRupiah(SKYLIGHT_COMPONENTS.installBodetabekPerSetNetto)}/set (netto)</strong>.</li>
            <li>Biaya pemasangan belum termasuk steger, konstruksi, sipil, dan instalasi listrik tambahan.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
