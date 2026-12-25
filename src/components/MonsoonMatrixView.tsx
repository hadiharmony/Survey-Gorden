import { useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { BusinessSettings, MonsoonMode } from '../types/gorden';
import {
  MONSOON_ADDONS,
  MONSOON_ANCHORS,
  MONSOON_EXCLUDED_ITEMS,
  MONSOON_GRID_COLUMNS,
  MONSOON_GRID_ROWS,
  MONSOON_HAND_CRANK_STICKS,
  MONSOON_INCLUDED_ITEMS,
  MONSOON_JOINTS,
  MONSOON_MOUNT_SET_COMPONENTS,
  MONSOON_TUBES,
  MONSOON_WIRES,
} from '../data/monsoonMatrix';
import { applyDiscount } from '../data/rollerMatrix';
import { formatRupiah } from '../utils/calculator';

interface MonsoonMatrixViewProps {
  settings: BusinessSettings;
  onPickMode: (mode: MonsoonMode, sampleWidthCm?: number, sampleHeightCm?: number) => void;
}

type PriceDisplayMode = 'pricelist' | 'jual' | 'modal';

export function MonsoonMatrixView({ settings, onPickMode }: MonsoonMatrixViewProps) {
  const [priceMode, setPriceMode] = useState<PriceDisplayMode>('pricelist');

  const computePrice = (raw: number, isNetto = false) => {
    if (isNetto) return raw;
    if (priceMode === 'modal') return applyDiscount(raw, settings.rollerDealerDiscountPct);
    if (priceMode === 'jual') return applyDiscount(raw, settings.rollerClientDiscountPct);
    return raw;
  };

  return (
    <div className="space-y-5">
      {/* Price Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#141921]">
            SharpPoint Monsoon Blinds (Outdoor Clear PVC)
          </h2>
          <p className="text-xs text-[#525B6B]">
            5 Year Component Warranty · Tirai hujan outdoor transparan dengan Backing Bar &amp; Line Wire Stainless.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg w-fit">
          {(
            [
              { id: 'pricelist', label: 'Pricelist' },
              {
                id: 'jual',
                label:
                  settings.rollerClientDiscountPct > 0
                    ? `Jual (-${settings.rollerClientDiscountPct}%)`
                    : 'Harga Jual',
              },
              { id: 'modal', label: `Modal (-${settings.rollerDealerDiscountPct}%)` },
            ] as { id: PriceDisplayMode; label: string }[]
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setPriceMode(m.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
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

      {/* Main Standard Grid Matrix (Lebar x Tinggi / Backing Bar) */}
      <section className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-[#E2E5EC] flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#141921]">
              Tabel Harga Monsoon Set Standar (Lebar × Tinggi)
            </h3>
            <p className="text-[11px] text-[#525B6B]">
              Ketuk sel ukuran mana saja untuk membuka tier tersebut di Kalkulator. Harga per set (Incl. PPN).
            </p>
          </div>
          <span className="text-[11px] font-mono text-[#525B6B]">BR = Backing Bar · P = Pully · LW = Line Wire</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[660px]">
            <thead>
              <tr className="bg-[#FAFBFC] border-b border-[#E2E5EC] text-[11px] text-[#525B6B]">
                <th className="py-2.5 px-4 font-semibold uppercase tracking-wide w-[22%]">
                  Lebar / Spesifikasi
                </th>
                {MONSOON_GRID_COLUMNS.map((col) => (
                  <th key={col.id} className="py-2.5 px-3 font-semibold text-right">
                    <span className="block text-[#141921]">{col.label}</span>
                    <span className="block font-normal text-[10px] text-[#525B6B]">
                      {col.heightLabel}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F4] text-xs">
              {MONSOON_GRID_ROWS.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAFBFC]/80">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-[#141921]">{row.widthLabel}</div>
                    <div className="text-[11px] font-mono text-[#525B6B]">{row.hardwareSpec}</div>
                  </td>
                  {MONSOON_GRID_COLUMNS.map((col) => (
                    <td key={col.id} className="py-2 px-1.5 text-right">
                      <button
                        type="button"
                        onClick={() => onPickMode('grid', row.sampleCm, col.sampleCm)}
                        className="w-full inline-flex items-center justify-end gap-1 px-2 py-1.5 rounded-md font-mono tabular-nums font-medium text-[#141921] hover:bg-[#1E5C53]/10 hover:text-[#1E5C53] transition-colors group"
                        title={`Hitung Monsoon ${row.widthLabel} × ${col.label}`}
                      >
                        <span>{formatRupiah(computePrice(row.prices[col.id]))}</span>
                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 shrink-0 transition-opacity" />
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Included vs Excluded Reference Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="bg-white border border-[#E2E5EC] rounded-lg p-4">
          <h3 className="text-sm font-semibold text-[#141921] mb-2">Harga Sudah Termasuk</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#334155]">
            {MONSOON_INCLUDED_ITEMS.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-[#1E5C53] font-bold">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="bg-white border border-[#E2E5EC] rounded-lg p-4">
          <h3 className="text-sm font-semibold text-[#141921] mb-2">Harga Belum Termasuk</h3>
          <ul className="space-y-1.5 text-xs text-[#525B6B]">
            {MONSOON_EXCLUDED_ITEMS.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-amber-600 font-bold">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Monsoon Roller Type Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => onPickMode('roller_xl', 120, 220)}
          className="bg-white border border-[#E2E5EC] rounded-lg p-4 text-left hover:border-[#1E5C53] transition-all group"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-[#141921]">
                Monsoon Blinds Roller Type
              </h3>
              <p className="text-xs text-[#525B6B] mt-0.5">
                with Chain XL + Spring + 0.6mm Clear PVC Fabric
              </p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#1E5C53] shrink-0" />
          </div>
          <div className="mt-3 pt-3 border-t border-[#EEF0F4] flex items-end justify-between gap-2">
            <span className="text-[11px] text-[#525B6B]">Max ukuran L 1.20m × T 2.50m</span>
            <span className="font-mono text-sm font-semibold text-[#141921] tabular-nums">
              {formatRupiah(computePrice(MONSOON_ADDONS.rollerXlPerM2))}
              <span className="text-[10px] font-normal text-[#525B6B]"> /m²</span>
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onPickMode('roller_oversize', 180, 250)}
          className="bg-white border border-[#E2E5EC] rounded-lg p-4 text-left hover:border-[#1E5C53] transition-all group"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-[#141921]">
                Monsoon Blinds Roller Type + Spring
              </h3>
              <p className="text-xs text-[#525B6B] mt-0.5">
                with Chain Oversize 50mm Tube + 0.6mm Clear PVC Fabric
              </p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#1E5C53] shrink-0" />
          </div>
          <div className="mt-3 pt-3 border-t border-[#EEF0F4] flex items-end justify-between gap-2">
            <span className="text-[11px] text-[#525B6B]">
              Min. L 157cm · Max L 2.00m × T 3.00m sambung press
            </span>
            <span className="font-mono text-sm font-semibold text-[#141921] tabular-nums">
              {formatRupiah(computePrice(MONSOON_ADDONS.rollerOversizePerM2))}
              <span className="text-[10px] font-normal text-[#525B6B]"> /m²</span>
            </span>
          </div>
        </button>
      </div>

      {/* Tubes, Joint Tubes & Hand Crank Accessories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2.5">
          <h3 className="text-sm font-semibold text-[#141921]">
            Tube &amp; 90° Joint Tube
          </h3>
          <div className="divide-y divide-[#EEF0F4] text-xs">
            {MONSOON_TUBES.filter((t) => t.pricePerMeter > 0).map((t) => (
              <div key={t.id} className="py-1.5 flex items-center justify-between gap-3">
                <span className="text-[#334155]">{t.label}</span>
                <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                  {formatRupiah(computePrice(t.pricePerMeter))}/m¹
                </span>
              </div>
            ))}
            {MONSOON_JOINTS.filter((j) => j.pricePerPcs > 0).map((j) => (
              <div key={j.id} className="py-1.5 flex items-center justify-between gap-3">
                <span className="text-[#334155]">{j.label}</span>
                <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                  {formatRupiah(computePrice(j.pricePerPcs))}/pcs
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2.5">
          <h3 className="text-sm font-semibold text-[#141921]">
            Hand Crank &amp; Jasa Tambahan
          </h3>
          <div className="divide-y divide-[#EEF0F4] text-xs">
            <div className="py-1.5 flex items-center justify-between gap-3">
              <span className="text-[#334155] font-medium">
                Hand Crank Control Unit (include bracket + idler)
              </span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(computePrice(MONSOON_ADDONS.handCrankControlUnit))}/set
              </span>
            </div>
            {MONSOON_HAND_CRANK_STICKS.filter((s) => s.pricePerPcs > 0).map((s) => (
              <div key={s.id} className="py-1.5 flex items-center justify-between gap-3">
                <span className="text-[#334155]">{s.label}</span>
                <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                  {formatRupiah(computePrice(s.pricePerPcs))}/pcs
                </span>
              </div>
            ))}
            <div className="py-1.5 flex items-center justify-between gap-3">
              <span className="text-[#334155]">
                Lis Dickson + ongkos kerja PVC Clear (netto)
              </span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(MONSOON_ADDONS.dicksonTrimPerM2Netto)}/m²
              </span>
            </div>
            <div className="py-1.5 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Biaya pemasangan Monsoon</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(MONSOON_ADDONS.installPerSetNetto)}/set
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Page 3: Komponen Outdoor Roller Blinds (Wire / Kawat Sling & Angkur) */}
      <div className="space-y-3">
        <div>
          <h3 className="font-display text-base font-semibold text-[#141921]">
            Komponen Wire &amp; Outdoor Roller Blinds (Halaman 3)
          </h3>
          <p className="text-xs text-[#525B6B]">
            Kawat sling stainless, pengunci angkur, Siku &ldquo;L&rdquo;, carabiner, dan pipa pemberat/guide penahan angin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Stainless Steel Wire + Nylon String */}
          <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2.5">
            <h4 className="text-sm font-semibold text-[#141921]">
              Stainless Steel Wire &amp; Nylon String
            </h4>
            <div className="divide-y divide-[#EEF0F4] text-xs">
              {MONSOON_WIRES.filter((w) => w.pricePerMeter > 0).map((w) => (
                <div key={w.id} className="py-1.5 flex items-center justify-between gap-2">
                  <span className="text-[#334155]">{w.label}</span>
                  <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                    {formatRupiah(computePrice(w.pricePerMeter))}/m¹
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Wire Lock Span, Siku L, Strength Adjust, Mount Set */}
          <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-3">
            <div>
              <h4 className="text-sm font-semibold text-[#141921] mb-1.5">
                Wire Lock Span, Siku L &amp; Strength Adjust
              </h4>
              <div className="divide-y divide-[#EEF0F4] text-xs">
                {MONSOON_ANCHORS.filter((a) =>
                  ['span_6', 'span_8', 'span_12', 'strength_adjust'].includes(a.id)
                ).map((a) => (
                  <div key={a.id} className="py-1.5 flex items-center justify-between gap-2">
                    <span className="text-[#334155]">{a.label}</span>
                    <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                      {formatRupiah(computePrice(a.pricePerLine))}/pcs
                    </span>
                  </div>
                ))}
                <div className="py-1.5 flex items-center justify-between gap-2">
                  <span className="text-[#334155]">Siku &ldquo;L&rdquo; Stainless Steel</span>
                  <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                    {formatRupiah(computePrice(MONSOON_ADDONS.sikuLStainlessPerPcs))}/pcs
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-[#EEF0F4]">
              <h4 className="text-xs font-semibold text-[#141921] mb-1">
                Wire Lock Mount Set
              </h4>
              <div className="divide-y divide-[#EEF0F4] text-xs">
                {MONSOON_MOUNT_SET_COMPONENTS.map((c) => (
                  <div key={c.code} className="py-1 flex items-center justify-between gap-2">
                    <span className="text-[#334155]">
                      {c.code}. {c.label}
                    </span>
                    <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                      {formatRupiah(computePrice(c.price))}
                      {c.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Carabiner, Heavy Bottom & Stainless Bottom + Guide */}
          <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-3">
            <div>
              <h4 className="text-sm font-semibold text-[#141921] mb-1.5">
                Carabiner Hook &amp; Heavy Bottom
              </h4>
              <div className="divide-y divide-[#EEF0F4] text-xs">
                <div className="py-1.5 flex items-center justify-between gap-2">
                  <span className="text-[#334155]">Carabiner Hook</span>
                  <span className="font-mono font-semibold text-[#141921] tabular-nums">
                    {formatRupiah(computePrice(MONSOON_ADDONS.carabinerHookPerPcs))}/pcs
                  </span>
                </div>
                <div className="py-1.5 flex items-center justify-between gap-2">
                  <span className="text-[#334155]">Ring D</span>
                  <span className="font-mono font-semibold text-[#141921] tabular-nums">
                    {formatRupiah(computePrice(MONSOON_ADDONS.ringDPerPcs))}/pcs
                  </span>
                </div>
                <div className="py-1.5 flex items-center justify-between gap-2">
                  <span className="text-[#334155]">End Cup Nylon</span>
                  <span className="font-mono font-semibold text-[#141921] tabular-nums">
                    {formatRupiah(computePrice(MONSOON_ADDONS.endCupNylonPerPcs))}/pcs
                  </span>
                </div>
                <div className="py-1.5 flex items-center justify-between gap-2">
                  <span className="text-[#334155]">S/S End Cup</span>
                  <span className="font-mono font-semibold text-[#141921] tabular-nums">
                    {formatRupiah(computePrice(MONSOON_ADDONS.endCupSsPerPcs))}/pcs
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-[#EEF0F4]">
              <h4 className="text-xs font-semibold text-[#141921] mb-1">
                Stainless Bottom + Guide
              </h4>
              <div className="divide-y divide-[#EEF0F4] text-xs">
                <div className="py-1 flex items-center justify-between gap-2">
                  <span className="text-[#334155]">A. Pipe 1.25&rdquo;</span>
                  <span className="font-mono font-semibold text-[#141921] tabular-nums">
                    {formatRupiah(computePrice(MONSOON_ADDONS.pipe125PerMeter))}/m¹
                  </span>
                </div>
                <div className="py-1 flex items-center justify-between gap-2">
                  <span className="text-[#334155]">B. End Cup 1.25&rdquo; (ss)</span>
                  <span className="font-mono font-semibold text-[#141921] tabular-nums">
                    {formatRupiah(computePrice(MONSOON_ADDONS.endCup125SsPerPcs))}/pcs
                  </span>
                </div>
                <div className="py-1 flex items-center justify-between gap-2">
                  <span className="text-[#334155]">C. Side Guide Pipe 0.5&rdquo; (ss)</span>
                  <span className="font-mono font-semibold text-[#141921] tabular-nums">
                    {formatRupiah(computePrice(MONSOON_ADDONS.sideGuidePipe05PerMeter))}/m¹
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Brochure Rules Footer */}
      <div className="p-3.5 rounded-lg bg-[#F1F5F9] border border-[#E2E5EC] text-xs text-[#334155] flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#1E5C53] shrink-0 mt-0.5" />
        <div className="space-y-1 leading-relaxed">
          <p className="font-semibold text-[#141921]">
            Ketentuan Resmi SharpPoint Monsoon Blinds (Harga Sudah Termasuk PPN)
          </p>
          <p>
            1. Minimum order Monsoon Chain HD with Spring: 1m × 1m = 1 m² · 2. Minimum lebar Chain Oversize: 157 cm · 3. Harga Dickson + ongkos kerja/m² dari PVC Clear = Rp 59.000/m² (netto) · 4. Biaya pemasangan Rp 200.000/set · Komponen wire sling mengacu pada brosur halaman 3.
          </p>
        </div>
      </div>
    </div>
  );
}
