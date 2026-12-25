import { useState } from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BusinessSettings, RollerSystemId } from '../types/gorden';
import {
  OUTDOOR_ROLLER_SYSTEM_IDS,
  ROLLER_OUTDOOR_MOTOR_INSTALL_NETTO,
  ROLLER_OUTDOOR_MOTOR_OPTIONS,
  applyDiscount,
  getOutdoorRollerRows,
  getRollerSystem,
} from '../data/rollerMatrix';
import {
  MONSOON_ADDONS,
  MONSOON_ANCHORS,
  MONSOON_HAND_CRANK_STICKS,
  MONSOON_MOUNT_SET_COMPONENTS,
  MONSOON_WIRES,
} from '../data/monsoonMatrix';
import { formatRupiah } from '../utils/calculator';

interface RollerOutdoorMatrixViewProps {
  settings: BusinessSettings;
  onPickOutdoor: (rowId: string, systemId: RollerSystemId) => void;
}

type PriceDisplayMode = 'pricelist' | 'jual' | 'modal';

export function RollerOutdoorMatrixView({
  settings,
  onPickOutdoor,
}: RollerOutdoorMatrixViewProps) {
  const [priceMode, setPriceMode] = useState<PriceDisplayMode>('pricelist');
  const [showSemiOutdoor, setShowSemiOutdoor] = useState(false);

  const rows = getOutdoorRollerRows(showSemiOutdoor);
  const systems = OUTDOOR_ROLLER_SYSTEM_IDS.map((id) => getRollerSystem(id));

  const computePrice = (raw: number) => {
    if (priceMode === 'modal') return applyDiscount(raw, settings.rollerDealerDiscountPct);
    if (priceMode === 'jual') return applyDiscount(raw, settings.rollerClientDiscountPct);
    return raw;
  };

  const computeMotorPrice = (raw: number) => {
    if (priceMode === 'modal') return applyDiscount(raw, settings.rollerDealerDiscountPct);
    if (priceMode === 'jual') return applyDiscount(raw, settings.rollerMotorizedClientDiscountPct);
    return raw;
  };

  return (
    <div className="space-y-5">
      {/* Header & Price Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#141921]">
            SharpPoint Roller Blinds Outdoor (Serge Ferrari)
          </h2>
          <p className="text-xs text-[#525B6B]">
            Varian khusus eksterior, balkon &amp; teras — sangat direkomendasikan memakai kain seri{' '}
            <strong>Serge Ferrari</strong> dengan komponen outdoor tahan cuaca (Hal. 3).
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

      {/* Recommendation Callout */}
      <div className="p-3.5 sm:p-4 rounded-lg bg-[#F0F7F6] border border-[#C6E2DE] flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#1E5C53] shrink-0 mt-0.5" />
        <div className="text-xs text-[#1D3B37] space-y-1">
          <div className="font-semibold text-[#1E5C53]">
            Standar Rekomendasi Roller Blinds Outdoor
          </div>
          <p className="text-[#355A55]">
            Untuk ketahanan sinar UV, angin, dan tampias hujan jangka panjang, gunakan kain{' '}
            <strong>Serge Ferrari (S86, S92, W96, S99, S96, B92)</strong> dipadukan dengan{' '}
            <strong>Wire / Kawat Sling Stainless</strong>, angkur penegang, Siku &ldquo;L&rdquo; SS,
            atau <strong>Side Guide Pipe 0.5&rdquo;</strong>. Klik sel harga mana saja untuk langsung
            menghitung dengan preset komponen outdoor otomatis.
          </p>
        </div>
      </div>

      {/* Main Outdoor Fabric × System Pricing Table */}
      <section className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-[#E2E5EC] flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#141921]">
              Matriks Harga Kain Serge Ferrari × Sistem Outdoor (/m²)
            </h3>
            <p className="text-[11px] text-[#525B6B]">
              Ketuk harga untuk memuat kombinasi ke Kalkulator lengkap dengan kawat sling &amp; komponen outdoor.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-[11px] text-[#525B6B] cursor-pointer">
            <input
              type="checkbox"
              checked={showSemiOutdoor}
              onChange={(e) => setShowSemiOutdoor(e.target.checked)}
              className="accent-[#1E5C53] w-3.5 h-3.5"
            />
            <span>Tampilkan seri Semi Outdoor</span>
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr className="bg-[#FAFBFC] border-b border-[#E2E5EC] text-[11px] text-[#525B6B]">
                <th className="py-2.5 px-4 font-semibold uppercase tracking-wide w-[26%]">
                  Seri Kain Outdoor
                </th>
                {systems.map((sys) => (
                  <th key={sys.id} className="py-2.5 px-2.5 font-semibold text-right">
                    <span className="block text-[#141921]">{sys.shortName}</span>
                    <span className="block font-normal text-[10px] text-[#525B6B]">
                      {sys.tubeSpec}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F4] text-xs">
              {rows.map((row) => {
                const isFerrari =
                  row.series === 'OUTDOOR - UV Protect Screen' ||
                  row.series === 'Luxury Line - Serge Ferrari';
                return (
                  <tr key={row.id} className="hover:bg-[#FAFBFC]/80">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-4 h-4 rounded-sm border border-black/15 shrink-0"
                          style={{ backgroundColor: row.colorHex }}
                        />
                        <div className="min-w-0">
                          <div className="font-semibold text-[#141921] flex items-center gap-1.5 flex-wrap">
                            <span>{row.label}</span>
                            {isFerrari && (
                              <span className="text-[10px] font-medium text-[#1E5C53] bg-[#1E5C53]/10 px-1.5 py-0.5 rounded">
                                Rekomendasi
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-[#525B6B]">
                            {row.series.replace('OUTDOOR - ', '').replace('Luxury Line - ', '')} ·{' '}
                            {row.opacityLevel}
                          </div>
                        </div>
                      </div>
                    </td>
                    {systems.map((sys) => (
                      <td key={sys.id} className="py-2 px-1.5 text-right">
                        <button
                          type="button"
                          onClick={() => onPickOutdoor(row.id, sys.id)}
                          className={`group w-full px-2 py-2 rounded-md border border-transparent hover:border-[#1E5C53] hover:bg-[#1E5C53]/[0.05] transition-colors text-right ${
                            sys.id === 'jumbo' ? 'bg-[#F0F7F6]/60' : ''
                          }`}
                        >
                          <div className="font-mono font-semibold text-[#141921] tabular-nums">
                            {formatRupiah(computePrice(row.prices[sys.id]))}
                          </div>
                          <div className="text-[10px] text-[#1E5C53] opacity-0 group-hover:opacity-100 inline-flex items-center gap-0.5 justify-end">
                            Hitung <ArrowUpRight className="w-3 h-3" />
                          </div>
                        </button>
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Sistem Pengoperasian: Manual Hand Crank (Hal. 3) vs Motorized System */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-[#141921]">
              Pengoperasian Manual — Hand Crank + Control (Hal. 3)
            </h3>
            <p className="text-[11px] text-[#525B6B]">
              Sistem engkol manual tahan lama untuk area teras &amp; balkon tanpa instalasi listrik.
            </p>
          </div>
          <div className="divide-y divide-[#EEF0F4] text-xs">
            <div className="py-1.5 flex items-center justify-between gap-2">
              <span className="text-[#141921] font-medium">
                Control Unit (include bracket + idler)
              </span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums">
                {formatRupiah(computePrice(MONSOON_ADDONS.handCrankControlUnit))}/pcs
              </span>
            </div>
            {MONSOON_HAND_CRANK_STICKS.filter((s) => s.id !== 'none').map((s) => (
              <div key={s.id} className="py-1.5 flex items-center justify-between gap-2">
                <span className="text-[#141921]">Tongkat {s.label}</span>
                <span className="font-mono font-medium text-[#141921] tabular-nums">
                  {formatRupiah(computePrice(s.pricePerPcs))}/pcs
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-[#141921]">
              Pengoperasian Motorized System (Motor + Remote)
            </h3>
            <p className="text-[11px] text-[#525B6B]">
              Otomatis naik-turun menggunakan motor tubular &amp; remote control (opsi Smart App Tuya).
              {priceMode === 'jual' && settings.rollerMotorizedClientDiscountPct > 0
                ? ` · Diskon Motorized ${settings.rollerMotorizedClientDiscountPct}%`
                : ''}
            </p>
          </div>
          <div className="divide-y divide-[#EEF0F4] text-xs">
            {ROLLER_OUTDOOR_MOTOR_OPTIONS.map((m) => (
              <div key={m.id} className="py-2 flex items-center justify-between gap-2">
                <div>
                  <div className="font-semibold text-[#141921]">{m.label}</div>
                  <div className="text-[11px] text-[#525B6B]">{m.note}</div>
                </div>
                <span className="font-mono font-semibold text-[#141921] tabular-nums shrink-0">
                  {formatRupiah(computeMotorPrice(m.pricePerUnit))}/unit
                </span>
              </div>
            ))}
            <div className="py-2 flex items-center justify-between gap-2">
              <span className="text-[#141921]">Biaya Pemasangan Motorized (netto)</span>
              <span className="font-mono font-medium text-[#141921] tabular-nums">
                {formatRupiah(ROLLER_OUTDOOR_MOTOR_INSTALL_NETTO)}/set
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Komponen Outdoor Reference (Page 3) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-[#141921]">
              Kawat Sling &amp; Angkur Outdoor (Halaman 3)
            </h3>
            <p className="text-[11px] text-[#525B6B]">
              Menahan unit Roller Outdoor agar tetap stabil dan tidak goyang saat tertiup angin.
            </p>
          </div>
          <div className="divide-y divide-[#EEF0F4] text-xs">
            {MONSOON_WIRES.filter((w) => w.group === 'stainless').map((w) => (
              <div key={w.id} className="py-1.5 flex items-center justify-between gap-2">
                <span className="text-[#141921]">{w.label}</span>
                <span className="font-mono font-medium text-[#141921] tabular-nums">
                  {formatRupiah(computePrice(w.pricePerMeter))}/m¹
                </span>
              </div>
            ))}
            {MONSOON_ANCHORS.filter((a) => a.id !== 'none' && a.id !== 'wire_lock_mount_only').map(
              (a) => (
                <div key={a.id} className="py-1.5 flex items-center justify-between gap-2">
                  <span className="text-[#141921]">{a.label}</span>
                  <span className="font-mono font-medium text-[#141921] tabular-nums">
                    {formatRupiah(computePrice(a.pricePerLine))}/jalur
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-[#141921]">
              Bracket, Mount Set &amp; Bottom Guide (Halaman 3)
            </h3>
            <p className="text-[11px] text-[#525B6B]">
              Komponen pengunci &amp; pemberat bawah tahan karat untuk area outdoor.
            </p>
          </div>
          <div className="divide-y divide-[#EEF0F4] text-xs">
            {MONSOON_MOUNT_SET_COMPONENTS.map((c) => (
              <div key={c.code} className="py-1.5 flex items-center justify-between gap-2">
                <span className="text-[#141921]">
                  <span className="font-mono text-[#525B6B] mr-1.5">{c.code}.</span>
                  {c.label}
                </span>
                <span className="font-mono font-medium text-[#141921] tabular-nums">
                  {formatRupiah(computePrice(c.price))}
                  {c.unit}
                </span>
              </div>
            ))}
            <div className="py-1.5 flex items-center justify-between gap-2">
              <span className="text-[#141921]">Siku &ldquo;L&rdquo; Stainless Steel</span>
              <span className="font-mono font-medium text-[#141921] tabular-nums">
                {formatRupiah(computePrice(MONSOON_ADDONS.sikuLStainlessPerPcs))}/pcs
              </span>
            </div>
            <div className="py-1.5 flex items-center justify-between gap-2">
              <span className="text-[#141921]">Carabiner Hook + Ring D</span>
              <span className="font-mono font-medium text-[#141921] tabular-nums">
                {formatRupiah(
                  computePrice(MONSOON_ADDONS.carabinerHookPerPcs + MONSOON_ADDONS.ringDPerPcs)
                )}
                /psg
              </span>
            </div>
            <div className="py-1.5 flex items-center justify-between gap-2">
              <span className="text-[#141921]">SS Bottom Pipe 1.25&rdquo;</span>
              <span className="font-mono font-medium text-[#141921] tabular-nums">
                {formatRupiah(computePrice(MONSOON_ADDONS.pipe125PerMeter))}/m¹
              </span>
            </div>
            <div className="py-1.5 flex items-center justify-between gap-2">
              <span className="text-[#141921]">Side Guide Pipe 0.5&rdquo; (SS)</span>
              <span className="font-mono font-medium text-[#141921] tabular-nums">
                {formatRupiah(computePrice(MONSOON_ADDONS.sideGuidePipe05PerMeter))}/m¹
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
