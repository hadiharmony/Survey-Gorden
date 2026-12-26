import { useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { BusinessSettings, PvcStripModel } from '../types/gorden';
import { PVC_STRIP_PRICES } from '../data/pvcStripMatrix';
import { applyDiscount } from '../data/rollerMatrix';
import { formatRupiah } from '../utils/calculator';

interface PvcStripMatrixViewProps {
  settings: BusinessSettings;
  onPickModel: (model: PvcStripModel, sampleWidthCm?: number, sampleHeightCm?: number) => void;
}

type PriceDisplayMode = 'pricelist' | 'jual' | 'modal';

export function PvcStripMatrixView({ settings, onPickModel }: PvcStripMatrixViewProps) {
  const [priceMode, setPriceMode] = useState<PriceDisplayMode>('pricelist');

  const computePrice = (raw: number, isNetto = false) => {
    if (isNetto) return raw;
    if (priceMode === 'modal') return applyDiscount(raw, settings.rollerDealerDiscountPct);
    if (priceMode === 'jual') return applyDiscount(raw, settings.rollerClientDiscountPct);
    return raw;
  };

  const reg = PVC_STRIP_PRICES.reguler;
  const mag = PVC_STRIP_PRICES.magnetic;

  return (
    <div className="space-y-5">
      {/* Header & Price Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#141921]">
            SharpPoint PVC Strip Curtain (Ruang Pendingin)
          </h2>
          <p className="text-xs text-[#525B6B]">
            5 Year Component Warranty · Tirai pintu gudang &amp; cold room untuk menjaga suhu dingin tetap stabil.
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

      {/* Two Model Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* PVC Strip Curtain Reguler */}
        <section className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden flex flex-col">
          <div className="p-4 border-b border-[#E2E5EC] flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold text-[#141921]">
                PVC Strip Curtain Reguler
              </h3>
              <p className="text-xs text-[#525B6B] mt-0.5">
                Tebal 2,5 mm · Lebar daun 20 cm · Head rail sistem kuncian / clasp
              </p>
            </div>
            <button
              type="button"
              onClick={() => onPickModel('reguler', 120, 210)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg whitespace-nowrap shrink-0"
            >
              Hitung
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="p-4 divide-y divide-[#EEF0F4] text-xs flex-1">
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Cover Plate (opsional)</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(computePrice(reg.coverPlatePerMeterWidth))}/m lebar
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Head Rail Stainless Steel 202</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(computePrice(reg.headRailSsPerMeterWidth))}/m lebar
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Stainless Steel Clasp 202</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(computePrice(reg.claspSsPerPcs))}/pcs
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="font-semibold text-[#141921]">
                PVC Clear (lebar 20 cm, tebal 2,5 mm)
              </span>
              <span className="font-mono font-semibold text-[#1E5C53] tabular-nums whitespace-nowrap">
                {formatRupiah(computePrice(reg.pvcClearPerMeterHeight))}/m tinggi
              </span>
            </div>
          </div>
        </section>

        {/* PVC Strip Curtain Magnetic */}
        <section className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden flex flex-col">
          <div className="p-4 border-b border-[#E2E5EC] flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold text-[#141921]">
                PVC Strip Curtain Magnetic
              </h3>
              <p className="text-xs text-[#525B6B] mt-0.5">
                Lebar daun 35 cm · Tepi strip magnet merapat otomatis tanpa overlap
              </p>
            </div>
            <button
              type="button"
              onClick={() => onPickModel('magnetic', 140, 210)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg whitespace-nowrap shrink-0"
            >
              Hitung
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="p-4 divide-y divide-[#EEF0F4] text-xs flex-1">
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Top Track Stainless Steel</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(computePrice(mag.topTrackSsPerMeterWidth))}/m lebar
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Slat Hanger Stainless Steel</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(computePrice(mag.slatHangerSsPerPcs))}/pcs
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="font-semibold text-[#141921]">
                PVC Strip Clear Magnet (lebar 35 cm)
              </span>
              <span className="font-mono font-semibold text-[#1E5C53] tabular-nums whitespace-nowrap">
                {formatRupiah(computePrice(mag.pvcMagneticPerMeterHeight))}/m tinggi
              </span>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <span className="text-[#334155]">Bottom Cover (Welcome)</span>
              <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                {formatRupiah(computePrice(mag.bottomCoverPerPcs))}/pcs
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Assembly & Installation Reference */}
      <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#334155]">Biaya Perakitan (netto)</span>
          <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
            {formatRupiah(PVC_STRIP_PRICES.assemblyPerMeterWidthNetto)}/m lebar
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#334155]">Pemasangan Surabaya (min. 15 m², netto)</span>
          <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
            {formatRupiah(PVC_STRIP_PRICES.installRatePerM2Netto)}/m²
          </span>
        </div>
      </section>

      {/* Brochure Rules Footer */}
      <div className="p-3.5 rounded-lg bg-[#F1F5F9] border border-[#E2E5EC] text-xs text-[#334155] flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#1E5C53] shrink-0 mt-0.5" />
        <div className="space-y-1 leading-relaxed">
          <p className="font-semibold text-[#141921]">
            Ketentuan Resmi SharpPoint PVC Strip Curtain (Harga Sudah Termasuk PPN)
          </p>
          <p>
            1. Jumlah daun × meter linear tinggi · 2. Biaya perakitan Rp 70.000/m lebar (netto) · 3. Biaya pemasangan daerah Surabaya = Rp 15.000/m² netto (minimal 15 m²).
          </p>
        </div>
      </div>
    </div>
  );
}
