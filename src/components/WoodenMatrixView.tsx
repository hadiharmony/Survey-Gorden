import { useMemo, useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { BusinessSettings, WoodenSlatSize } from '../types/gorden';
import { SHARPPOINT_WOODEN_VARIANTS, WOODEN_ADDONS } from '../data/woodenMatrix';
import { applyDiscount } from '../data/rollerMatrix';
import { formatRupiah } from '../utils/calculator';

interface WoodenMatrixViewProps {
  settings: BusinessSettings;
  onPickVariant: (variantId: string) => void;
}

type PriceDisplayMode = 'pricelist' | 'jual' | 'modal';

export function WoodenMatrixView({ settings, onPickVariant }: WoodenMatrixViewProps) {
  const [slatFilter, setSlatFilter] = useState<'all' | WoodenSlatSize>('all');
  const [priceMode, setPriceMode] = useState<PriceDisplayMode>('pricelist');

  const variants = useMemo(
    () =>
      slatFilter === 'all'
        ? SHARPPOINT_WOODEN_VARIANTS
        : SHARPPOINT_WOODEN_VARIANTS.filter((v) => v.slatWidthMm === slatFilter),
    [slatFilter]
  );

  const computePrice = (raw: number, isNetto = false, isMotorized = false) => {
    if (isNetto) return raw;
    if (priceMode === 'modal') return applyDiscount(raw, settings.rollerDealerDiscountPct);
    if (priceMode === 'jual') {
      return applyDiscount(
        raw,
        isMotorized
          ? settings.rollerMotorizedClientDiscountPct
          : settings.rollerClientDiscountPct
      );
    }
    return raw;
  };

  return (
    <div className="space-y-5">
      {/* Toolbar: Slat Filter + Price Mode */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg w-fit">
          {(
            [
              { id: 'all', label: 'Semua Daun' },
              { id: 27, label: '27 mm' },
              { id: 35, label: '35 mm' },
              { id: 50, label: '50 mm' },
            ] as const
          ).map((opt) => (
            <button
              key={String(opt.id)}
              type="button"
              onClick={() => setSlatFilter(opt.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                slatFilter === opt.id
                  ? 'bg-white text-[#141921] shadow-xs'
                  : 'text-[#525B6B] hover:text-[#141921]'
              }`}
            >
              {opt.label}
            </button>
          ))}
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

      {/* WPS Slat Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {variants.map((v) => {
          const slatGap = v.slatWidthMm === 27 ? 6 : v.slatWidthMm === 35 ? 9 : 13;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => onPickVariant(v.id)}
              className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden text-left hover:border-[#1E5C53] transition-all group flex flex-col"
            >
              {/* Tactile wood-slat visual swatch */}
              <div
                className="relative h-32 w-full overflow-hidden border-b border-[#E2E5EC]"
                style={{
                  backgroundColor: v.colorHex,
                  backgroundImage: `repeating-linear-gradient(to bottom, rgba(255,255,255,0.09) 0px, rgba(255,255,255,0.09) 2px, transparent 2px, transparent ${slatGap}px, rgba(0,0,0,0.3) ${slatGap}px, rgba(0,0,0,0.3) ${slatGap + 2}px)`,
                }}
              >
                <div className="absolute inset-y-0 left-[18%] w-[2px] bg-black/25" />
                <div className="absolute inset-y-0 right-[18%] w-[2px] bg-black/25" />
                <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                  <span>{v.slatWidthMm} mm</span>
                  <span>PVC Motif Kayu</span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#141921]">
                      {v.slatName}
                    </h3>
                    <div className="text-xs text-[#525B6B] mt-0.5">{v.systemLabel}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#1E5C53] shrink-0 mt-0.5 transition-colors" />
                </div>

                <p className="text-xs text-[#525B6B] mt-2 leading-relaxed flex-1">
                  {v.note}
                </p>

                <div className="mt-4 pt-3 border-t border-[#EEF0F4] flex items-baseline justify-between">
                  <span className="text-[11px] text-[#525B6B]">Set Komplit</span>
                  <div className="font-mono text-sm font-semibold text-[#141921] tabular-nums">
                    {formatRupiah(computePrice(v.pricelistPerM2))}
                    <span className="text-[10px] font-normal text-[#525B6B]"> /m²</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Motorized & Add-ons Reference Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#141921]">
              Motorized System for WPS Blinds
            </h3>
            <span className="text-[11px] text-[#525B6B] whitespace-nowrap">
              {priceMode === 'jual' && settings.rollerMotorizedClientDiscountPct > 0
                ? `Fullset NOVO (-${settings.rollerMotorizedClientDiscountPct}%)`
                : 'Fullset NOVO'}
            </span>
          </div>
          <div className="divide-y divide-[#EEF0F4] text-xs">
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Box 50mm Motorized</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(computePrice(WOODEN_ADDONS.box50MotorizedPerMeter, false, true))}/m¹
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">
                Motor NOVO K 35-TP 6/28 WT (Motor, Receiver, Remote)
              </span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(computePrice(WOODEN_ADDONS.motorNovoWt, false, true))}/unit
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">
                Motor NOVO K 35-TP 6/28 TUYA (Motor, Receiver, Remote)
              </span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(computePrice(WOODEN_ADDONS.motorNovoTuya, false, true))}/unit
              </span>
            </div>
          </div>
        </section>

        <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#141921]">
              Opsi Box &amp; Jasa Pemasangan
            </h3>
            <span className="text-[11px] text-[#525B6B] whitespace-nowrap">Incl. PPN</span>
          </div>
          <div className="divide-y divide-[#EEF0F4] text-xs">
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Upgrade box 27mm ke 35mm (manual/pull cord)</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(computePrice(WOODEN_ADDONS.upgradeBox27To35PerMeter))}/m¹
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Biaya pemasangan motorized system (netto)</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(WOODEN_ADDONS.motorInstallPerSetNetto)}/set
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Biaya pemasangan Surabaya min. 15 m² (netto)</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(WOODEN_ADDONS.installRatePerM2Netto)}/m²
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Brochure Rules Footer */}
      <div className="p-3.5 rounded-lg bg-[#F1F5F9] border border-[#E2E5EC] text-xs text-[#334155] flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#1E5C53] shrink-0 mt-0.5" />
        <div className="space-y-1 leading-relaxed">
          <p className="font-semibold text-[#141921]">
            Ketentuan Resmi SharpPoint Wooden PVC Slat (WPS) Blinds (Harga Sudah Termasuk PPN)
          </p>
          <p>
            Minimum order 1,00 m² (lebar &amp; tinggi kurang dari 1,00 m tetap dihitung 1,00 m) · Garansi komponen 5 tahun · Klik kartu ukuran daun mana saja untuk langsung menghitung di kalkulator.
          </p>
        </div>
      </div>
    </div>
  );
}
