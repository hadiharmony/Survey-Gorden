import { useMemo, useState } from 'react';
import { Info, Search } from 'lucide-react';
import {
  BusinessSettings,
  RollerMatrixRow,
  RollerSystemId,
} from '../types/gorden';
import {
  SHARPPOINT_ROLLER_MATRIX,
  SHARPPOINT_SERIES_ORDER,
  SHARPPOINT_SYSTEMS,
  applyDiscount,
} from '../data/rollerMatrix';
import { formatRupiah } from './../utils/calculator';

interface RollerMatrixViewProps {
  settings: BusinessSettings;
  onPickCell: (rowId: string, systemId: RollerSystemId, fabricCode?: string) => void;
}

type PriceDisplayMode = 'pricelist' | 'jual' | 'modal';

export function RollerMatrixView({ settings, onPickCell }: RollerMatrixViewProps) {
  const [search, setSearch] = useState('');
  const [seriesFilter, setSeriesFilter] = useState<string>('all');
  const [priceMode, setPriceMode] = useState<PriceDisplayMode>('pricelist');

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SHARPPOINT_ROLLER_MATRIX.filter((row) =>
      seriesFilter === 'all' ? true : row.series === seriesFilter
    ).filter((row) => {
      if (!q) return true;
      return (
        row.label.toLowerCase().includes(q) ||
        row.series.toLowerCase().includes(q) ||
        row.codes.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [search, seriesFilter]);

  const groupedRows = useMemo(() => {
    const groups: { series: string; rows: RollerMatrixRow[] }[] = [];
    for (const s of SHARPPOINT_SERIES_ORDER) {
      const rows = filteredRows.filter((r) => r.series === s);
      if (rows.length > 0) groups.push({ series: s, rows });
    }
    return groups;
  }, [filteredRows]);

  const displayPrice = (basePrice: number) => {
    if (priceMode === 'modal') return applyDiscount(basePrice, settings.rollerDealerDiscountPct);
    if (priceMode === 'jual') return applyDiscount(basePrice, settings.rollerClientDiscountPct);
    return basePrice;
  };

  return (
    <div className="space-y-4">
      {/* Toolbar: Search + Price Mode Switch */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#525B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode kain (misal: 6011, 2600, S86, ECO, 3003)..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E5EC] rounded-lg focus:border-[#1E5C53] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg w-fit">
          {(
            [
              { id: 'pricelist', label: 'Pricelist Resmi' },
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
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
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

      {/* Series Filter Tabs */}
      <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg overflow-x-auto max-w-full">
        <button
          type="button"
          onClick={() => setSeriesFilter('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
            seriesFilter === 'all'
              ? 'bg-white text-[#141921] shadow-xs'
              : 'text-[#525B6B] hover:text-[#141921]'
          }`}
        >
          Semua Seri ({SHARPPOINT_ROLLER_MATRIX.length})
        </button>
        {SHARPPOINT_SERIES_ORDER.map((series) => (
          <button
            key={series}
            type="button"
            onClick={() => setSeriesFilter(series)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              seriesFilter === series
                ? 'bg-white text-[#141921] shadow-xs'
                : 'text-[#525B6B] hover:text-[#141921]'
            }`}
          >
            {series.replace('OUTDOOR - ', '').replace('Luxury Line - ', '')}
          </button>
        ))}
      </div>

      {/* Interactive Tip */}
      <div className="flex items-start gap-2 text-xs text-[#525B6B] bg-white border border-[#E2E5EC] rounded-lg px-3.5 py-2.5">
        <Info className="w-4 h-4 text-[#1E5C53] shrink-0 mt-0.5" />
        <p>
          Ketuk sel harga mana saja untuk langsung membuka kombinasi <strong className="text-[#141921]">Seri Kain + Sistem</strong> tersebut di <strong className="text-[#141921]">Kalkulator</strong>. Seluruh harga pricelist sudah termasuk PPN.
        </p>
      </div>

      {/* Matrix Table */}
      <div className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden">
        {groupedRows.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#525B6B]">
            Kode kain &ldquo;{search}&rdquo; tidak ditemukan dalam pricelist Roller Blinds.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse min-w-[980px]">
              <thead>
                <tr className="bg-[#FAFBFC] border-b border-[#E2E5EC] text-[#141921]">
                  <th className="sticky left-0 z-10 bg-[#FAFBFC] py-3 px-3.5 text-left font-semibold min-w-[235px] border-r border-[#E2E5EC]">
                    Seri / Kode Kain
                  </th>
                  {SHARPPOINT_SYSTEMS.map((sys) => (
                    <th
                      key={sys.id}
                      className="py-2.5 px-2.5 text-right font-semibold align-top min-w-[92px]"
                    >
                      <div className="whitespace-nowrap">{sys.shortName}</div>
                      <div className="font-mono text-[10px] font-normal text-[#525B6B] mt-0.5 whitespace-nowrap">
                        {sys.maxWidthCm && sys.maxHeightCm
                          ? `≤ ${sys.maxWidthCm}×${sys.maxHeightCm}`
                          : `Tube ${sys.tubeSpec}`}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {groupedRows.map((group) => (
                  <GroupBlock
                    key={group.series}
                    series={group.series}
                    rows={group.rows}
                    displayPrice={displayPrice}
                    onPickCell={(row, sysId) => {
                      const matchedCode = search.trim()
                        ? row.codes.find((c) => c.toLowerCase().includes(search.trim().toLowerCase()))
                        : row.codes[0];
                      onPickCell(row.id, sysId, matchedCode || row.codes[0]);
                    }}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Rules Footer from Brochure */}
      <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 text-xs text-[#525B6B] space-y-1">
        <div className="font-semibold text-[#141921] mb-1.5">Ketentuan Pricelist SharpPoint Roller Blinds</div>
        <p>1. Set komplit minimum charge lebar 100 cm &amp; tinggi 100 cm = 1,00 m² (sisi &lt; 1 m dihitung 1 m).</p>
        <p>2. System Only minimum charge L 1,6 m, tinggi rantai maksimum 2,0 m (Windproof per mL).</p>
        <p>3. Fabric Only minimum order L 1,00 × T 1,60 = 1,60 m².</p>
        <p>4. Jumbo (Chain) minimum charge L 100 cm &amp; T 300 cm = 3,00 m².</p>
        <p>
          5. Tarif pasang area Jakarta: {formatRupiah(settings.rollerInstallRatePerM2)}/m² (min. {settings.rollerInstallMinM2} m² netto).
        </p>
      </div>
    </div>
  );
}

function GroupBlock({
  series,
  rows,
  displayPrice,
  onPickCell,
}: {
  series: string;
  rows: RollerMatrixRow[];
  displayPrice: (n: number) => number;
  onPickCell: (row: RollerMatrixRow, sysId: RollerSystemId) => void;
}) {
  return (
    <>
      <tr className="bg-[#F2F4F7] border-y border-[#E2E5EC]">
        <td
          colSpan={SHARPPOINT_SYSTEMS.length + 1}
          className="sticky left-0 z-10 bg-[#F2F4F7] py-1.5 px-3.5 text-[11px] font-semibold text-[#141921]"
        >
          {series}
        </td>
      </tr>
      {rows.map((row) => (
        <tr key={row.id} className="border-b border-[#E2E5EC] hover:bg-[#FAFBFC]">
          <td className="sticky left-0 z-10 bg-white py-2 px-3.5 border-r border-[#E2E5EC]">
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-xs border border-black/15 shrink-0"
                style={{ backgroundColor: row.colorHex }}
                aria-hidden="true"
              />
              <span className="font-medium text-[#141921] leading-snug">{row.label}</span>
            </div>
          </td>
          {SHARPPOINT_SYSTEMS.map((sys) => {
            const p = displayPrice(row.prices[sys.id]);
            const unitSuffix =
              row.isSystemOnly && sys.id === 'windproof'
                ? '/mL'
                : row.isSystemOnly && sys.id === 'fabric_only'
                ? '/mT'
                : '';
            return (
              <td key={sys.id} className="p-0.5 text-right">
                <button
                  type="button"
                  onClick={() => onPickCell(row, sys.id)}
                  title={`Pakai ${row.label} · ${sys.shortName} di Kalkulator`}
                  className="w-full py-1.5 px-2 rounded font-mono tabular-nums text-[11px] text-[#141921] hover:bg-[#1E5C53] hover:text-white transition-colors whitespace-nowrap"
                >
                  {new Intl.NumberFormat('id-ID').format(p)}
                  {unitSuffix && <span className="opacity-70 text-[10px]">{unitSuffix}</span>}
                </button>
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}
