import { useMemo, useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { BusinessSettings, ZebraFamilyId, ZebraSystemId } from '../types/gorden';
import {
  ZEBRA_ADDONS,
  ZEBRA_FAMILIES,
  getZebraRowsByFamily,
} from '../data/zebraMatrix';
import { applyDiscount } from '../data/rollerMatrix';
import { formatRupiah } from '../utils/calculator';

interface ZebraMatrixViewProps {
  settings: BusinessSettings;
  onPickCell: (family: ZebraFamilyId, rowId: string, systemId: ZebraSystemId) => void;
}

type PriceDisplayMode = 'pricelist' | 'jual' | 'modal';

export function ZebraMatrixView({ settings, onPickCell }: ZebraMatrixViewProps) {
  const [familyFilter, setFamilyFilter] = useState<'all' | ZebraFamilyId>('all');
  const [priceMode, setPriceMode] = useState<PriceDisplayMode>('pricelist');

  const visibleFamilies = useMemo(
    () =>
      familyFilter === 'all'
        ? ZEBRA_FAMILIES
        : ZEBRA_FAMILIES.filter((f) => f.id === familyFilter),
    [familyFilter]
  );

  const computePrice = (raw: number) => {
    if (priceMode === 'modal') return applyDiscount(raw, settings.rollerDealerDiscountPct);
    if (priceMode === 'jual') return applyDiscount(raw, settings.rollerClientDiscountPct);
    return raw;
  };

  return (
    <div className="space-y-5">
      {/* Toolbar: Family Filter + Price Display Mode */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg w-fit overflow-x-auto max-w-full">
          {(
            [
              { id: 'all', label: 'Semua' },
              { id: 'zebra', label: 'Zebra' },
              { id: 'venus', label: 'Venus' },
              { id: 'ares', label: 'Ares' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFamilyFilter(opt.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                familyFilter === opt.id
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

      {/* Pricelist Matrix Sections for Zebra, Venus & Ares */}
      <div className="space-y-5">
        {visibleFamilies.map((fam) => {
          const rows = getZebraRowsByFamily(fam.id);
          return (
            <section
              key={fam.id}
              className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden"
            >
              {/* Family header strip */}
              <div className="p-4 border-b border-[#E2E5EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {/* Tactile mini stripe swatch matching brochure product look */}
                  <div
                    className="w-12 h-12 rounded-md border border-black/10 shrink-0 overflow-hidden"
                    style={{
                      backgroundColor: '#F8F9FA',
                      backgroundImage:
                        fam.id === 'ares'
                          ? `repeating-linear-gradient(to bottom, ${fam.accentHex} 0px, ${fam.accentHex} 8px, rgba(255,255,255,0.9) 8px, rgba(255,255,255,0.9) 14px)`
                          : fam.id === 'venus'
                          ? `repeating-linear-gradient(to bottom, ${fam.accentHex} 0px, ${fam.accentHex} 6px, rgba(255,255,255,0.75) 6px, rgba(255,255,255,0.75) 12px)`
                          : `repeating-linear-gradient(to bottom, ${fam.accentHex} 0px, ${fam.accentHex} 7px, rgba(255,255,255,0.5) 7px, rgba(255,255,255,0.5) 13px)`,
                    }}
                  />
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#141921]">
                      {fam.name}
                    </h3>
                    <p className="text-xs text-[#525B6B] mt-0.5">{fam.tagline}</p>
                  </div>
                </div>
                <span className="text-[11px] font-medium text-[#525B6B] whitespace-nowrap">
                  5 Year Warranty · Incl. PPN
                </span>
              </div>

              {/* Matrix Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[560px]">
                  <thead>
                    <tr className="bg-[#FAFBFC] border-b border-[#E2E5EC] text-[11px] uppercase tracking-wide text-[#525B6B]">
                      <th className="py-2.5 px-4 font-semibold w-[34%]">Seri / Bahan</th>
                      {fam.systems.map((sys) => (
                        <th key={sys.id} className="py-2.5 px-3 font-semibold text-right">
                          <span className="block text-[#141921]">{sys.shortName}</span>
                          {sys.id === 'fabric_only' && (
                            <span className="font-normal normal-case text-[10px] text-[#525B6B]">
                              Double Side
                            </span>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EEF0F4] text-xs">
                    {rows.map((row) => (
                      <tr key={row.id} className="hover:bg-[#FAFBFC]/80">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="w-3.5 h-3.5 rounded-xs border border-black/15 shrink-0"
                              style={{ backgroundColor: row.colorHex }}
                            />
                            <div>
                              <div className="font-semibold text-[#141921]">
                                {row.series}
                              </div>
                              <div className="text-[11px] text-[#525B6B]">
                                {row.isSystemOnly
                                  ? 'Min. L 1,60 m · Maks. rantai 2,00 m'
                                  : row.opacityLevel}
                              </div>
                            </div>
                          </div>
                        </td>
                        {fam.systems.map((sys) => {
                          const raw = row.prices[sys.id];
                          if (!raw) {
                            return (
                              <td
                                key={sys.id}
                                className="py-3 px-3 text-right text-[#94A3B8] font-mono"
                              >
                                —
                              </td>
                            );
                          }
                          const unitLabel = row.isSystemOnly ? '/m¹' : '/m²';
                          return (
                            <td key={sys.id} className="py-2 px-2 text-right">
                              <button
                                type="button"
                                onClick={() => onPickCell(fam.id, row.id, sys.id)}
                                className="w-full inline-flex items-center justify-end gap-1 px-2 py-1.5 rounded-md font-mono tabular-nums font-medium text-[#141921] hover:bg-[#1E5C53]/10 hover:text-[#1E5C53] transition-colors group"
                                title={`Hitung ${fam.name} ${row.series} (${sys.shortName})`}
                              >
                                <span>{formatRupiah(computePrice(raw))}</span>
                                <span className="text-[10px] font-normal text-[#525B6B] group-hover:text-[#1E5C53]">
                                  {unitLabel}
                                </span>
                                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 shrink-0 transition-opacity" />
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
          );
        })}
      </div>

      {/* Brochure Rules Footer */}
      <div className="p-3.5 rounded-lg bg-[#F1F5F9] border border-[#E2E5EC] text-xs text-[#334155] flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#1E5C53] shrink-0 mt-0.5" />
        <div className="space-y-1 leading-relaxed">
          <p className="font-semibold text-[#141921]">
            Ketentuan Resmi SharpPoint Zebra, Venus &amp; Ares Blinds (Harga Sudah Termasuk PPN)
          </p>
          <p>
            1. Min. order Lebar &amp; Tinggi &lt; 1,00 m dibulatkan menjadi 1,00 m · 2. Pasang Surabaya{' '}
            <strong className="font-mono text-[#141921]">
              {formatRupiah(ZEBRA_ADDONS.installRatePerM2Netto)}/m²
            </strong>{' '}
            (min. {ZEBRA_ADDONS.installMinM2} m², netto) · 3. System Only min. order L 1,60 m (tinggi rantai maks. 2,00 m) · 4. Fabric Only Double Side min. order L 1,00 × T 1,60 = 1,60 m². Ketuk sel harga mana saja untuk langsung menghitung di Kalkulator.
          </p>
        </div>
      </div>
    </div>
  );
}
