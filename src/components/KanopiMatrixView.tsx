import { useState } from 'react';
import { Calculator, Info } from 'lucide-react';
import {
  BusinessSettings,
  KanopiFrameMaterial,
  KanopiKind,
  KanopiLipatModel,
  KanopiPermanenModel,
} from '../types/gorden';
import {
  KANOPI_ASSETS,
  KANOPI_COMMON,
  KANOPI_FRAME_MATERIALS,
  KANOPI_LIPAT_GRID_ROWS,
  KANOPI_LIPAT_MODELS,
  KANOPI_LIPAT_PROJECTION_COLS,
  KANOPI_PERMANEN_MODELS,
} from '../data/kanopiMatrix';
import { applyDiscount } from '../data/rollerMatrix';
import { formatRupiah } from '../utils/calculator';

interface KanopiMatrixViewProps {
  settings: BusinessSettings;
  onPickLipat: (model: KanopiLipatModel, widthCm: number, projectionCm: number) => void;
  onPickPermanen: (
    model: KanopiPermanenModel,
    frame: KanopiFrameMaterial
  ) => void;
}

type PriceDisplayMode = 'pricelist' | 'jual' | 'modal';

export function KanopiMatrixView({
  settings,
  onPickLipat,
  onPickPermanen,
}: KanopiMatrixViewProps) {
  const [priceMode, setPriceMode] = useState<PriceDisplayMode>('pricelist');
  const [subTab, setSubTab] = useState<KanopiKind>('lipat');
  const [selectedLipatModel, setSelectedLipatModel] = useState<KanopiLipatModel>('standart');

  const computeNonMotor = (raw: number) => {
    if (priceMode === 'modal') return applyDiscount(raw, settings.rollerDealerDiscountPct);
    if (priceMode === 'jual') return applyDiscount(raw, settings.rollerClientDiscountPct);
    return raw;
  };

  return (
    <div className="space-y-5">
      {/* Header & Switchers */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#141921]">
            SharpPoint Kanopi Lipat &amp; Permanen (Hal. 36 &amp; 37)
          </h2>
          <p className="text-xs text-[#525B6B]">
            5 Year Component Warranty · Bahan {KANOPI_COMMON.fabricNote}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg w-fit">
            {(
              [
                { id: 'lipat', label: 'Kanopi Lipat (Hal. 36)' },
                { id: 'permanen', label: 'Kanopi Permanen (Hal. 37)' },
              ] as { id: KanopiKind; label: string }[]
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  subTab === t.id
                    ? 'bg-white text-[#141921] shadow-xs'
                    : 'text-[#525B6B] hover:text-[#141921]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg w-fit">
            {(
              [
                { id: 'pricelist', label: 'Pricelist' },
                { id: 'jual', label: `Jual (-${settings.rollerClientDiscountPct}%)` },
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

      {subTab === 'lipat' ? (
        <>
          {/* Model Selector + Real Photos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {KANOPI_LIPAT_MODELS.map((m) => {
              const isLengkung = m.id === 'lengkung';
              const active = selectedLipatModel === m.id;
              return (
                <div
                  key={m.id}
                  onClick={() => setSelectedLipatModel(m.id)}
                  className={`cursor-pointer bg-white rounded-lg overflow-hidden border transition-all flex flex-col ${
                    active
                      ? 'border-[#1E5C53] ring-1 ring-[#1E5C53]/30'
                      : 'border-[#E2E5EC] hover:border-[#CBD2DC]'
                  }`}
                >
                  <div className="h-44 sm:h-48 bg-[#F5F6F8] overflow-hidden relative border-b border-[#E2E5EC]">
                    <img
                      src={isLengkung ? KANOPI_ASSETS.photoLengkung : KANOPI_ASSETS.photoStandart}
                      alt={m.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#141921]">
                        {m.name}
                      </h3>
                      <p className="text-xs text-[#525B6B] mt-0.5">{m.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPickLipat(m.id, 300, 120);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg whitespace-nowrap shrink-0"
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      Hitung
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Matrix Table + Brochure Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
            <div className="lg:col-span-2 bg-white border border-[#E2E5EC] rounded-lg overflow-hidden flex flex-col">
              <div className="px-4 py-3 border-b border-[#E2E5EC] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#141921]">
                    Matriks Harga Kanopi Lipat ({selectedLipatModel === 'lengkung' ? 'Lengkung' : 'Standart'})
                  </h3>
                  <p className="text-[11px] text-[#525B6B]">
                    Lebar (Samping) × Panjang (Depan) · Klik sel harga untuk masuk ke kalkulator
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto flex-1">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#FAFBFC] border-b border-[#E2E5EC]">
                      <th className="sticky left-0 z-10 bg-[#FAFBFC] px-3 py-2.5 text-left font-semibold text-[#141921] whitespace-nowrap border-r border-[#E2E5EC]">
                        Lebar (Samping)
                      </th>
                      {KANOPI_LIPAT_PROJECTION_COLS.map((col) => (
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
                    {KANOPI_LIPAT_GRID_ROWS.map((row) => (
                      <tr key={row.id} className="hover:bg-[#F7FAF9]">
                        <td className="sticky left-0 z-10 bg-white px-3 py-1.5 font-mono font-semibold text-[#141921] whitespace-nowrap border-r border-[#E2E5EC]">
                          {row.widthLabel}
                        </td>
                        {KANOPI_LIPAT_PROJECTION_COLS.map((col) => {
                          const raw = row.prices[col.id];
                          if (raw === null) {
                            return (
                              <td
                                key={col.id}
                                className="px-3 py-1.5 text-right text-[#A0A8B8] font-mono"
                              >
                                —
                              </td>
                            );
                          }
                          return (
                            <td key={col.id} className="px-1.5 py-1 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() =>
                                  onPickLipat(selectedLipatModel, row.widthCm, col.projectionCm)
                                }
                                className="w-full text-right px-2 py-1 rounded-md font-mono tabular-nums text-[#141921] hover:bg-[#1E5C53] hover:text-white transition-colors"
                                title={`Hitung Kanopi Lipat ${row.widthLabel} × ${col.label}`}
                              >
                                {formatRupiah(computeNonMotor(raw)).replace('Rp ', '')}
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

            {/* Brochure Reference Hal. 36 */}
            <div className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden flex flex-col">
              <div className="bg-[#F5F6F8] border-b border-[#E2E5EC] flex-1 min-h-[240px] overflow-hidden">
                <img
                  src={KANOPI_ASSETS.brochureLipat}
                  alt="Brosur SharpPoint Kanopi Lipat Hal. 36"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-4 space-y-2 text-xs text-[#525B6B]">
                <div className="font-display text-sm font-semibold text-[#141921]">
                  Catatan Resmi (Hal. 36)
                </div>
                <ul className="space-y-1.5 list-disc pl-4">
                  <li>Harga sudah termasuk PPN.</li>
                  <li>Bahan: {KANOPI_COMMON.fabricNote}.</li>
                  <li>
                    Biaya pemasangan Surabaya:{' '}
                    <span className="font-mono font-semibold text-[#141921]">
                      {formatRupiah(KANOPI_COMMON.installRatePerM2Netto)}/m² netto
                    </span>{' '}
                    (minimal {KANOPI_COMMON.installMinM2} m²).
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Kanopi Permanen (Hal. 37) */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          <div className="lg:col-span-2 bg-white border border-[#E2E5EC] rounded-lg overflow-hidden flex flex-col">
            <div className="px-4 py-3 border-b border-[#E2E5EC]">
              <h3 className="font-display text-sm font-semibold text-[#141921]">
                Harga per m² Kanopi Permanen (6 Model &amp; 3 Jenis Rangka)
              </h3>
              <p className="text-[11px] text-[#525B6B] mt-0.5">
                Dasar perhitungan volume minimal order{' '}
                <strong className="text-[#141921]">6,00 m²</strong>. Klik harga untuk langsung menghitung di kalkulator.
              </p>
            </div>

            <div className="overflow-x-auto flex-1">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-[#FAFBFC] border-b border-[#E2E5EC]">
                    <th className="sticky left-0 z-10 bg-[#FAFBFC] px-3 py-2.5 text-left font-semibold text-[#141921] border-r border-[#E2E5EC]">
                      Model &amp; Rumus Volume
                    </th>
                    {KANOPI_FRAME_MATERIALS.map((fm) => (
                      <th key={fm.id} className="px-3 py-2.5 text-right font-semibold text-[#141921] whitespace-nowrap">
                        <div>{fm.shortLabel}</div>
                        <div className="text-[10px] font-normal text-[#525B6B]">{fm.spec}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF0F4]">
                  {KANOPI_PERMANEN_MODELS.map((m) => (
                    <tr key={m.id} className="hover:bg-[#F7FAF9]">
                      <td className="sticky left-0 z-10 bg-white px-3 py-2.5 border-r border-[#E2E5EC]">
                        <div className="font-semibold text-[#141921]">{m.name}</div>
                        <div className="font-mono text-[11px] text-[#1E5C53] mt-0.5">
                          Volume = {m.formulaLabel}
                        </div>
                      </td>
                      {KANOPI_FRAME_MATERIALS.map((fm) => (
                        <td key={fm.id} className="px-2 py-2 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onPickPermanen(m.id, fm.id)}
                            className="w-full text-right px-2.5 py-1.5 rounded-md font-mono tabular-nums font-semibold text-[#141921] hover:bg-[#1E5C53] hover:text-white transition-colors"
                            title={`Hitung ${m.name} (${fm.shortLabel})`}
                          >
                            {formatRupiah(computeNonMotor(m.pricesPerM2[fm.id])).replace('Rp ', '')}
                          </button>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E5EC] flex items-start gap-2 text-[11px] text-[#525B6B]">
              <Info className="w-3.5 h-3.5 text-[#1E5C53] shrink-0 mt-0.5" />
              <span>
                Model 1–4 menggunakan rumus <strong className="font-mono text-[#141921]">(L × B) + (A × B × 2)</strong> (L = lebar, A = tinggi sisi, B = miring/kedepan). Model 5–6 (Kubah) menggunakan rumus <strong className="font-mono text-[#141921]">(1 + 2) × L</strong>.
              </span>
            </div>
          </div>

          {/* Brochure Reference Hal. 37 */}
          <div className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden flex flex-col">
            <div className="bg-[#F5F6F8] border-b border-[#E2E5EC] flex-1 min-h-[260px] overflow-hidden">
              <img
                src={KANOPI_ASSETS.brochurePermanen}
                alt="Brosur SharpPoint Kanopi Permanen Hal. 37"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-4 space-y-2 text-xs text-[#525B6B]">
              <div className="font-display text-sm font-semibold text-[#141921]">
                Catatan Resmi (Hal. 37)
              </div>
              <ul className="space-y-1.5 list-disc pl-4">
                <li>Harga sudah termasuk PPN &amp; per m² volume.</li>
                <li>
                  Minimal order{' '}
                  <span className="font-mono font-semibold text-[#141921]">6,00 m²</span>.
                </li>
                <li>Bahan: {KANOPI_COMMON.fabricNote}.</li>
                <li>
                  Biaya pemasangan Surabaya:{' '}
                  <span className="font-mono font-semibold text-[#141921]">
                    {formatRupiah(KANOPI_COMMON.installRatePerM2Netto)}/m² netto
                  </span>{' '}
                  (minimal {KANOPI_COMMON.installMinM2} m²).
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
