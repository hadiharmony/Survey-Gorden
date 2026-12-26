import { useState } from 'react';
import { Calculator, Check, Info } from 'lucide-react';
import { BusinessSettings, JipprollModel } from '../types/gorden';
import {
  JIPPROLL_CONTROLLERS,
  JIPPROLL_INSTALL_RATE_PER_M2_NETTO,
  JIPPROLL_MODELS,
  JIPPROLL_MOTORS,
  JIPPROLL_STICKS,
  JIPPROLL_TUBE_78_PER_METER,
} from '../data/jipprollMatrix';
import { applyDiscount } from '../data/rollerMatrix';
import { formatRupiah } from '../utils/calculator';

interface JipprollMatrixViewProps {
  settings: BusinessSettings;
  onPickModel: (model: JipprollModel, sampleWidthCm: number, sampleHeightCm: number) => void;
}

type PriceDisplayMode = 'pricelist' | 'jual' | 'modal';

export function JipprollMatrixView({ settings, onPickModel }: JipprollMatrixViewProps) {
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

  const models: JipprollModel[] = ['110', '120'];

  return (
    <div className="space-y-5">
      {/* Header & Price Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#141921]">
            SharpPoint Jipproll 110 &amp; 120 (Hal. 5)
          </h2>
          <p className="text-xs text-[#525B6B]">
            5 Year Component Warranty · Sistem operasi seperti Roller Blinds dengan frame aluminium di sekelilingnya (top box, side channel, &amp; bottom frame).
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

      {/* Model Formula Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {models.map((id) => {
          const spec = JIPPROLL_MODELS[id];
          const sampleW = id === '110' ? 400 : 800;
          const sampleH = id === '110' ? 250 : 350;
          const minRawSet =
            (spec.minWidthCm / 100) * spec.formulaWidthRate +
            (spec.minHeightCm / 100) * spec.formulaHeightRate;

          return (
            <section
              key={id}
              className="bg-white border border-[#E2E5EC] rounded-lg p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#141921]">
                      {spec.name}
                    </h3>
                    <div className="text-xs text-[#1E5C53] font-mono font-semibold mt-0.5 tabular-nums">
                      Lebar × {formatRupiah(computeNonMotor(spec.formulaWidthRate))}/m + Tinggi ×{' '}
                      {formatRupiah(computeNonMotor(spec.formulaHeightRate))}/m
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onPickModel(id, sampleW, sampleH)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    Hitung
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#EEF0F4] text-xs">
                  <div className="bg-[#FAFBFC] border border-[#EEF0F4] rounded-md p-2.5">
                    <div className="text-[10px] text-[#525B6B] uppercase tracking-wide">
                      Min Charge (L × T)
                    </div>
                    <div className="font-mono font-semibold text-[#141921] mt-0.5 tabular-nums">
                      {spec.minWidthCm * 10} × {spec.minHeightCm * 10} mm
                    </div>
                    <div className="text-[10px] text-[#525B6B]">
                      Min Vol {spec.minVolM2} m²
                    </div>
                  </div>
                  <div className="bg-[#FAFBFC] border border-[#EEF0F4] rounded-md p-2.5">
                    <div className="text-[10px] text-[#525B6B] uppercase tracking-wide">
                      Maksimal (L × T)
                    </div>
                    <div className="font-mono font-semibold text-[#141921] mt-0.5 tabular-nums">
                      {spec.maxWidthCm * 10} × {spec.maxHeightCm * 10} mm
                    </div>
                    <div className="text-[10px] text-[#525B6B]">
                      {id === '110' ? 'L > 4,5 m wajib Tube 78' : 'Bentang besar hingga 15 m'}
                    </div>
                  </div>
                  <div className="bg-[#FAFBFC] border border-[#EEF0F4] rounded-md p-2.5">
                    <div className="text-[10px] text-[#525B6B] uppercase tracking-wide">
                      Min Instalasi
                    </div>
                    <div className="font-mono font-semibold text-[#141921] mt-0.5 tabular-nums">
                      {spec.minInstallVolM2} m²
                    </div>
                    <div className="text-[10px] text-[#525B6B]">
                      {formatRupiah(JIPPROLL_INSTALL_RATE_PER_M2_NETTO)}/m² netto
                    </div>
                  </div>
                </div>

                {spec.supportsManualStick && (
                  <div className="pt-2 border-t border-[#EEF0F4] flex flex-wrap gap-3 text-xs">
                    {JIPPROLL_STICKS.filter((s) => s.id !== 'none').map((stick) => (
                      <div
                        key={stick.id}
                        className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded bg-[#FAFBFC] border border-[#EEF0F4]"
                      >
                        <span className="text-[#334155] font-medium">{stick.label}</span>
                        <span className="font-mono font-semibold text-[#141921] tabular-nums">
                          {formatRupiah(computeNonMotor(stick.price))}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-2.5 border-t border-[#EEF0F4] flex items-center justify-between text-xs text-[#525B6B]">
                <span>
                  Estimasi Set Minimum ({spec.minWidthCm / 100}×{spec.minHeightCm / 100} m, tanpa kain)
                </span>
                <span className="font-mono font-semibold text-[#141921] tabular-nums">
                  {formatRupiah(computeNonMotor(minRawSet))}
                </span>
              </div>
            </section>
          );
        })}
      </div>

      {/* Motors & Controllers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden">
          <div className="px-4 py-3 border-b border-[#E2E5EC] flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#141921]">
              Motor Type Jipproll (Somfy &amp; Novo)
            </h3>
            <span className="text-[11px] text-[#525B6B]">
              {priceMode === 'jual'
                ? `Motorized (-${settings.rollerMotorizedClientDiscountPct}%)`
                : 'Per unit'}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-[#FAFBFC] border-b border-[#E2E5EC] text-[#525B6B]">
                <tr>
                  <th className="text-left font-semibold px-4 py-2">Tipe Motor</th>
                  <th className="text-right font-semibold px-3 py-2">Harga</th>
                  <th className="text-center font-semibold px-2.5 py-2">110</th>
                  <th className="text-center font-semibold px-2.5 py-2">120</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF0F4]">
                {JIPPROLL_MOTORS.filter((m) => m.id !== 'none').map((m) => (
                  <tr key={m.id} className="hover:bg-[#FAFBFC]">
                    <td className="px-4 py-2 text-[#141921] font-medium">{m.label}</td>
                    <td className="px-3 py-2 text-right font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                      {formatRupiah(computeMotor(m.pricePerUnit))}
                    </td>
                    <td className="px-2.5 py-2 text-center">
                      {m.supports110 ? (
                        <Check className="w-3.5 h-3.5 text-[#1E5C53] mx-auto" />
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="px-2.5 py-2 text-center">
                      {m.supports120 ? (
                        <Check className="w-3.5 h-3.5 text-[#1E5C53] mx-auto" />
                      ) : (
                        '—'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-2.5 bg-[#FAFBFC] border-t border-[#E2E5EC] flex items-center justify-between text-xs">
            <span className="text-[#334155] font-medium">
              78 mm Tube + Crown (Non-Motorized)
            </span>
            <span className="font-mono font-semibold text-[#141921] tabular-nums">
              {formatRupiah(computeNonMotor(JIPPROLL_TUBE_78_PER_METER))}/m¹
            </span>
          </div>
        </section>

        <section className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden">
          <div className="px-4 py-3 border-b border-[#E2E5EC] flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#141921]">
              Remote &amp; Controllers (Somfy &amp; Novo)
            </h3>
            <span className="text-[11px] text-[#525B6B]">
              {priceMode === 'jual'
                ? `Motorized (-${settings.rollerMotorizedClientDiscountPct}%)`
                : 'Per pcs'}
            </span>
          </div>
          <div className="divide-y divide-[#EEF0F4] text-xs px-4">
            {JIPPROLL_CONTROLLERS.filter((c) => c.id !== 'none').map((c) => (
              <div key={c.id} className="py-2 flex items-center justify-between gap-2">
                <span className="text-[#141921]">{c.label}</span>
                <span className="font-mono font-semibold text-[#141921] tabular-nums shrink-0">
                  {formatRupiah(computeMotor(c.pricePerPcs))}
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
          <div className="font-semibold">Ketentuan &amp; Catatan Jipproll (Hal. 5)</div>
          <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
            <li>Harga sudah termasuk PPN (sebelum diskon). Item Non-Motorized diskon default {settings.rollerClientDiscountPct}%, item Motorized System (motor &amp; remote/controller) diskon default {settings.rollerMotorizedClientDiscountPct}%.</li>
            <li>Pemesanan Jipproll set komplit adalah <strong>tanpa kain dan sistem manual</strong>.</li>
            <li>Lebar <strong>Jipproll 110 di atas 4,5 m wajib upgrade Tube 78 mm + Crown</strong> ({formatRupiah(JIPPROLL_TUBE_78_PER_METER)}/m¹).</li>
            <li>Daftar harga kain dapat menggunakan bagian <strong>Fabric Only</strong> pada halaman Roller Blinds (atau Duralex Fiberglass for Jipproll).</li>
            <li>Biaya pemasangan daerah Surabaya: <strong>{formatRupiah(JIPPROLL_INSTALL_RATE_PER_M2_NETTO)}/m² (netto)</strong> (min. 15 m² Jipproll 110 / min. 18 m² Jipproll 120).</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
