import { useMemo, useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import {
  BusinessSettings,
  VenetianColorCombo,
  VenetianGroupId,
  VenetianVariant,
} from '../types/gorden';
import {
  SHARPPOINT_VENETIAN_VARIANTS,
  VENETIAN_ADDONS,
  VENETIAN_GROUPS,
} from '../data/venetianMatrix';
import { applyDiscount } from '../data/rollerMatrix';
import { formatRupiah } from '../utils/calculator';

interface VenetianMatrixViewProps {
  settings: BusinessSettings;
  onPickVariant: (variantId: string, colorCombo: VenetianColorCombo) => void;
}

type PriceDisplayMode = 'pricelist' | 'jual' | 'modal';

export function VenetianMatrixView({ settings, onPickVariant }: VenetianMatrixViewProps) {
  const [slatFilter, setSlatFilter] = useState<'all' | '25' | '50'>('all');
  const [comboPreview, setComboPreview] = useState<VenetianColorCombo>('standard');
  const [priceMode, setPriceMode] = useState<PriceDisplayMode>('pricelist');

  const comboPct =
    comboPreview === 'combo_5'
      ? VENETIAN_ADDONS.combo5MarkupPct
      : comboPreview === 'combo_3'
      ? VENETIAN_ADDONS.combo3MarkupPct
      : 0;

  const grouped = useMemo(() => {
    const groups: {
      id: VenetianGroupId;
      name: string;
      shortName: string;
      slatLabel: string;
      isNew?: boolean;
      note: string;
      variants: VenetianVariant[];
    }[] = [];

    for (const g of VENETIAN_GROUPS) {
      const variants = SHARPPOINT_VENETIAN_VARIANTS.filter((v) => {
        if (v.groupId !== g.id) return false;
        if (slatFilter === '25' && v.slatWidthMm !== 25) return false;
        if (slatFilter === '50' && v.slatWidthMm !== 50) return false;
        return true;
      });
      if (variants.length > 0) {
        groups.push({ ...g, variants });
      }
    }
    return groups;
  }, [slatFilter]);

  const computePrice = (raw: number) => {
    const adjusted = Math.round(raw * (1 + comboPct / 100));
    if (priceMode === 'modal') return applyDiscount(adjusted, settings.rollerDealerDiscountPct);
    if (priceMode === 'jual') return applyDiscount(adjusted, settings.rollerClientDiscountPct);
    return adjusted;
  };

  const computeStaticPrice = (raw: number, isNetto = false, isMotorized = false) => {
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
      {/* Toolbar: Slat Filter + Color Combo Preview + Price Mode */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg">
            {(
              [
                { id: 'all', label: 'Semua Daun' },
                { id: '25', label: '25 mm' },
                { id: '50', label: '50 mm' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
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

          <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg">
            {(
              [
                { id: 'standard', label: '1–2 Warna' },
                { id: 'combo_3', label: '3+ Warna (+10%)' },
                { id: 'combo_5', label: '5+ Warna (+20%)' },
              ] as { id: VenetianColorCombo; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setComboPreview(opt.id)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  comboPreview === opt.id
                    ? 'bg-white text-[#141921] shadow-xs'
                    : 'text-[#525B6B] hover:text-[#141921]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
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

      {/* 6 Brochure Groups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {grouped.map((group) => (
          <section
            key={group.id}
            className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden flex flex-col"
          >
            <div className="px-4 py-3 border-b border-[#E2E5EC] bg-[#FAFBFC] flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-[#141921] leading-snug">
                    {group.name}
                  </h3>
                  {group.isNew && (
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-[#1E5C53] shrink-0">
                      Baru
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#525B6B] mt-0.5">{group.note}</p>
              </div>
              <span className="font-mono text-[11px] font-medium text-[#525B6B] whitespace-nowrap shrink-0">
                {group.slatLabel}
              </span>
            </div>

            <div className="divide-y divide-[#EEF0F4] flex-1">
              {group.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onPickVariant(v.id, comboPreview)}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#1E5C53]/[0.04] transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-8 h-8 rounded border border-[#D4D8E1] shrink-0"
                      style={{
                        backgroundColor: v.colorHex,
                        backgroundImage:
                          v.slatWidthMm === 25
                            ? 'repeating-linear-gradient(to bottom, transparent 0px, transparent 5px, rgba(0,0,0,0.14) 5px, rgba(0,0,0,0.14) 6px)'
                            : 'repeating-linear-gradient(to bottom, transparent 0px, transparent 9px, rgba(0,0,0,0.16) 9px, rgba(0,0,0,0.16) 10px)',
                      }}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#141921] truncate">
                        {v.slatName}
                      </div>
                      <div className="text-[11px] text-[#525B6B]">
                        Daun {v.slatWidthMm} mm · {v.opacityLevel}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="text-right">
                      <div className="font-mono text-xs sm:text-sm font-semibold text-[#141921] tabular-nums">
                        {formatRupiah(computePrice(v.pricelistPerM2))}
                      </div>
                      <div className="text-[10px] font-mono text-[#525B6B]">/m²</div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#1E5C53] transition-colors" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Motorized & Add-ons Reference Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#141921]">
              Motorized System for Venetian Blinds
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
                {formatRupiah(computeStaticPrice(VENETIAN_ADDONS.box50MotorizedPerMeter, false, true))}/m¹
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Motor NOVO K 35-TP 6/28 WT (Motor, Receiver, Remote)</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(computeStaticPrice(VENETIAN_ADDONS.motorNovoWt, false, true))}/unit
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Motor NOVO K 35-TP 6/28 TUYA (Motor, Receiver, Remote)</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(computeStaticPrice(VENETIAN_ADDONS.motorNovoTuya, false, true))}/unit
              </span>
            </div>
          </div>
        </section>

        <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#141921]">
              Komponen Tambahan &amp; Jasa Pasang
            </h3>
            <span className="text-[11px] text-[#525B6B] whitespace-nowrap">Incl. PPN</span>
          </div>
          <div className="divide-y divide-[#EEF0F4] text-xs">
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Bracket pintu hold-down</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(computeStaticPrice(VENETIAN_ADDONS.holdDownBracketPerPcs))}/pcs
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Komponen posisi bidang miring (netto)</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(VENETIAN_ADDONS.slopedComponentPerSetNetto)}/set
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Biaya pasang motorized system (netto)</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(VENETIAN_ADDONS.motorInstallPerSetNetto)}/set
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Pasang Surabaya min. 15 m² (netto)</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(VENETIAN_ADDONS.installRatePerM2Netto)}/m²
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Brochure rules note */}
      <div className="p-3.5 rounded-lg bg-[#F1F5F9] border border-[#E2E5EC] text-xs text-[#334155] flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#1E5C53] shrink-0 mt-0.5" />
        <div className="space-y-1 leading-relaxed">
          <p className="font-semibold text-[#141921]">
            Ketentuan Resmi SharpPoint Venetian Blinds (Harga Sudah Termasuk PPN)
          </p>
          <p>
            Minimum charge set komplit L 100 cm &amp; T 100 cm = 1,00 m² · Kombinasi 3 warna/lebih +{VENETIAN_ADDONS.combo3MarkupPct}%, 5 warna/lebih +{VENETIAN_ADDONS.combo5MarkupPct}% · Klik baris varian mana saja untuk langsung menghitung di kalkulator.
          </p>
        </div>
      </div>
    </div>
  );
}
