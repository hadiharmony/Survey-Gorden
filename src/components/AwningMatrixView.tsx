import { useState } from 'react';
import { Calculator, Info, Zap } from 'lucide-react';
import { BusinessSettings } from '../types/gorden';
import {
  AWNING_ARMS,
  AWNING_COMPONENTS,
  AWNING_GRID_ROWS,
  AWNING_MOTOR_PACKAGES,
  AWNING_PROJECTION_COLS,
} from '../data/awningMatrix';
import { applyDiscount } from '../data/rollerMatrix';
import { formatRupiah } from '../utils/calculator';

interface AwningMatrixViewProps {
  settings: BusinessSettings;
  onPickCell: (sampleWidthCm: number, projectionCm: number) => void;
}

type PriceDisplayMode = 'pricelist' | 'jual' | 'modal';

export function AwningMatrixView({ settings, onPickCell }: AwningMatrixViewProps) {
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

  return (
    <div className="space-y-5">
      {/* Header & Price Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#141921]">
            SharpPoint Awnings (Hal. 38)
          </h2>
          <p className="text-xs text-[#525B6B]">
            5 Year Component Warranty · Kanopi lipat retractable outdoor untuk kafe, teras, dan fasad toko. Klik sel harga untuk menghitung langsung di kalkulator.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg w-fit">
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

      {/* Reference Banner from Page 38 Brochure */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        <div className="lg:col-span-2 bg-white border border-[#E2E5EC] rounded-lg overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-[#E2E5EC] flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#141921]">
                Matriks Harga Awning (Lebar Kesamping × Panjang Kedepan)
              </h3>
              <p className="text-[11px] text-[#525B6B]">
                Diskon {priceMode === 'jual' ? `${settings.rollerClientDiscountPct}% (Non-Motorized)` : priceMode === 'modal' ? `${settings.rollerDealerDiscountPct}% (Modal)` : '0% (Harga Katalog sebelum diskon)'} · Termasuk PPN
              </p>
            </div>
            <button
              type="button"
              onClick={() => onPickCell(400, 250)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg whitespace-nowrap shrink-0"
            >
              <Calculator className="w-3.5 h-3.5" />
              Hitung 4×2,5m
            </button>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-[#FAFBFC] border-b border-[#E2E5EC]">
                  <th className="sticky left-0 z-10 bg-[#FAFBFC] px-3 py-2.5 text-left font-semibold text-[#141921] whitespace-nowrap border-r border-[#E2E5EC]">
                    Lebar (Kesamping)
                  </th>
                  {AWNING_PROJECTION_COLS.map((col) => (
                    <th
                      key={col.id}
                      className="px-3 py-2.5 text-right font-semibold text-[#141921] whitespace-nowrap"
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF0F4]">
                {AWNING_GRID_ROWS.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F7FAF9]">
                    <td className="sticky left-0 z-10 bg-white px-3 py-2 font-mono font-semibold text-[#141921] whitespace-nowrap border-r border-[#E2E5EC]">
                      {row.widthLabel}
                    </td>
                    {AWNING_PROJECTION_COLS.map((col) => {
                      const raw = row.prices[col.id];
                      if (raw === null) {
                        return (
                          <td
                            key={col.id}
                            className="px-3 py-2 text-right text-[#A0A8B8] font-mono"
                          >
                            —
                          </td>
                        );
                      }
                      const displayVal = computeNonMotor(raw);
                      return (
                        <td key={col.id} className="px-1.5 py-1.5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onPickCell(row.sampleCm, col.projectionCm)}
                            className="w-full text-right px-2 py-1 rounded-md font-mono tabular-nums text-[#141921] hover:bg-[#1E5C53] hover:text-white transition-colors"
                            title={`Hitung Awning ${row.widthLabel} × ${col.label}`}
                          >
                            {formatRupiah(displayVal).replace('Rp ', '')}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Brochure Preview Card */}
        <div className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden flex flex-col">
          <div className="relative bg-[#F5F6F8] border-b border-[#E2E5EC] flex-1 min-h-[220px] flex items-center justify-center overflow-hidden">
            <img
              src="/assets/aistudio/Screenshot_20261225-212018_2_efde225b.jpg"
              alt="Brosur SharpPoint Awnings Halaman 38"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="p-4 space-y-2.5 text-xs text-[#525B6B]">
            <div className="font-display text-sm font-semibold text-[#141921]">
              Catatan Resmi (Hal. 38)
            </div>
            <ul className="space-y-1.5 list-disc pl-4">
              <li>Harga sudah termasuk PPN.</li>
              <li>
                Pemesanan minimum lebar{' '}
                <span className="font-mono font-semibold text-[#141921]">2,00 m × 1,50 m</span>.
              </li>
              <li>
                Biaya pemasangan daerah Surabaya:{' '}
                <span className="font-mono font-semibold text-[#141921]">
                  {formatRupiah(AWNING_COMPONENTS.installRatePerM2Netto)}/m²
                </span>{' '}
                (minimal {AWNING_COMPONENTS.installMinM2} m², netto).
              </li>
              <li>
                Garansi komponen resmi <strong className="text-[#141921]">5 Tahun</strong>.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 5 Motor Packages (Motorized — 20% discount) */}
      <section className="bg-white border border-[#E2E5EC] rounded-lg p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-semibold text-[#141921] flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#B48E6D]" />
              Paket Motorized System Awning (5 Pilihan)
            </h3>
            <p className="text-xs text-[#525B6B] mt-0.5">
              Termasuk crown + wheel + idler + kabel power 2m + steker.{' '}
              {priceMode === 'jual'
                ? `Harga tampil sudah diskon Motorized ${settings.rollerMotorizedClientDiscountPct}%.`
                : priceMode === 'modal'
                ? `Harga tampil sudah diskon Modal ${settings.rollerDealerDiscountPct}%.`
                : 'Harga tampil adalah Pricelist katalog sebelum diskon.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {AWNING_MOTOR_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="border border-[#E2E5EC] rounded-lg p-4 bg-[#FAFBFC] flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-[#1E5C53]">
                    {pkg.brand}
                  </span>
                  <span className="text-[10px] font-medium text-[#525B6B] bg-white border border-[#E2E5EC] px-2 py-0.5 rounded">
                    Diskon -{settings.rollerMotorizedClientDiscountPct}%
                  </span>
                </div>
                <div className="font-semibold text-[#141921]">{pkg.motor}</div>
                {pkg.receiver && (
                  <div className="text-[#525B6B]">
                    <span className="font-medium text-[#141921]">Receiver:</span> {pkg.receiver}
                  </div>
                )}
                <div className="text-[#525B6B]">
                  <span className="font-medium text-[#141921]">Remote:</span> {pkg.remote}
                </div>
                <div className="text-[11px] text-[#64748B] pt-1">{pkg.components}</div>
              </div>

              <div className="pt-2 border-t border-[#E2E5EC] flex items-center justify-between">
                <span className="text-[11px] text-[#525B6B]">Harga / set</span>
                <span className="font-mono text-sm font-semibold text-[#141921] tabular-nums">
                  {formatRupiah(computeMotor(pkg.pricePerSet))}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Components & Extra Arms */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="bg-white border border-[#E2E5EC] rounded-lg p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-semibold text-[#141921]">
              Komponen &amp; Aksesoris Tambahan
            </h3>
            <span className="text-[11px] text-[#525B6B]">
              Non-Motorized (-{settings.rollerClientDiscountPct}%)
            </span>
          </div>
          <div className="divide-y divide-[#EEF0F4] text-xs">
            {[
              {
                label: 'Flassing | Cover Box Awning',
                unit: '/m¹',
                price: AWNING_COMPONENTS.flassingCoverBoxPerMeter,
              },
              {
                label: 'Bracket Box Cover',
                unit: '/pcs',
                price: AWNING_COMPONENTS.bracketBoxCoverPerPcs,
              },
              {
                label: 'End Cap Box Cover',
                unit: '/pcs',
                price: AWNING_COMPONENTS.endCapBoxCoverPerPcs,
              },
              {
                label: 'Bracket Ceiling Big',
                unit: '/pcs',
                price: AWNING_COMPONENTS.bracketCeilingBigPerPcs,
              },
              {
                label: 'Bracket Ceiling Small',
                unit: '/pcs',
                price: AWNING_COMPONENTS.bracketCeilingSmallPerPcs,
              },
              {
                label: 'Central Supporting Wheel',
                unit: '/pcs',
                price: AWNING_COMPONENTS.centralSupportingWheelPerPcs,
              },
            ].map((item) => (
              <div key={item.label} className="py-2.5 flex items-center justify-between gap-3">
                <span className="text-[#141921] font-medium">{item.label}</span>
                <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                  {formatRupiah(computeNonMotor(item.price))}{' '}
                  <span className="font-normal text-[#525B6B]">{item.unit}</span>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-[#E2E5EC] rounded-lg p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-semibold text-[#141921]">
              Extra Folding Arm (Sepasang)
            </h3>
            <span className="text-[11px] text-[#525B6B]">
              Non-Motorized (-{settings.rollerClientDiscountPct}%)
            </span>
          </div>
          <div className="divide-y divide-[#EEF0F4] text-xs">
            {AWNING_ARMS.filter((a) => a.id !== 'none').map((arm) => (
              <div key={arm.id} className="py-2.5 flex items-center justify-between gap-3">
                <span className="text-[#141921] font-medium">{arm.id} Arm</span>
                <span className="font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                  {formatRupiah(computeNonMotor(arm.pricePerPair))}{' '}
                  <span className="font-normal text-[#525B6B]">/pasang</span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2 p-2.5 bg-[#FAFBFC] border border-[#E2E5EC] rounded-md flex items-start gap-2 text-[11px] text-[#525B6B]">
            <Info className="w-3.5 h-3.5 text-[#1E5C53] shrink-0 mt-0.5" />
            <span>
              Pasang extra arm direkomendasikan untuk bentangan lebar atau kebutuhan topangan ekstra di area berangin.
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
