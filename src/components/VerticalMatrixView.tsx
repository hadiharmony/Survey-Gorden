import { useMemo, useState } from 'react';
import { Info, Search } from 'lucide-react';
import {
  BusinessSettings,
  VerticalMatrixRow,
  VerticalSlatSize,
  VerticalSystemId,
} from '../types/gorden';
import {
  SHARPPOINT_VERTICAL_MATRIX,
  VERTICAL_ADDONS,
  VERTICAL_SERIES_ORDER,
  VERTICAL_SPARE_PARTS,
  VERTICAL_SYSTEMS,
} from '../data/verticalMatrix';
import { applyDiscount } from '../data/rollerMatrix';
import { formatRupiah } from '../utils/calculator';

interface VerticalMatrixViewProps {
  settings: BusinessSettings;
  onPickCell: (
    rowId: string,
    systemId: VerticalSystemId,
    slatSize: VerticalSlatSize,
    fabricCode?: string
  ) => void;
}

type PriceDisplayMode = 'pricelist' | 'jual' | 'modal';

export function VerticalMatrixView({ settings, onPickCell }: VerticalMatrixViewProps) {
  const [search, setSearch] = useState('');
  const [seriesFilter, setSeriesFilter] = useState<string>('all');
  const [priceMode, setPriceMode] = useState<PriceDisplayMode>('pricelist');
  const [slatPreview, setSlatPreview] = useState<VerticalSlatSize>('127mm');

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SHARPPOINT_VERTICAL_MATRIX.filter((row) =>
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
    const groups: { series: string; rows: VerticalMatrixRow[] }[] = [];
    for (const s of VERTICAL_SERIES_ORDER) {
      const rows = filteredRows.filter((r) => r.series === s);
      if (rows.length > 0) groups.push({ series: s, rows });
    }
    return groups;
  }, [filteredRows]);

  const computeCellPrice = (row: VerticalMatrixRow, sysId: VerticalSystemId) => {
    let base = row.prices[sysId];
    if (base <= 0) return 0;
    if (sysId === 'fabric_only' && slatPreview === '90mm') {
      base = Math.round(base * (1 + VERTICAL_ADDONS.slat90MarkupPct / 100));
    }
    if (priceMode === 'modal') return applyDiscount(base, settings.rollerDealerDiscountPct);
    if (priceMode === 'jual') return applyDiscount(base, settings.rollerClientDiscountPct);
    return base;
  };

  const computeAddonPrice = (raw: number, isMotorized = false) => {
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
    <div className="space-y-4">
      {/* Toolbar: Search + Price Mode + Slat width */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#525B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode kain Vertical (misal: 80, 6011, 2600, S86, 8066)..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E5EC] rounded-lg focus:border-[#1E5C53] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg">
            {(['127mm', '90mm'] as VerticalSlatSize[]).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSlatPreview(sz)}
                className={`px-2.5 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap ${
                  slatPreview === sz
                    ? 'bg-white text-[#141921] shadow-xs'
                    : 'text-[#525B6B] hover:text-[#141921]'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg">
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
      </div>

      {/* Series Filter */}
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
          Semua Seri ({SHARPPOINT_VERTICAL_MATRIX.length})
        </button>
        {VERTICAL_SERIES_ORDER.map((series) => (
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
            {series.replace('Luxury Line - ', '')}
          </button>
        ))}
      </div>

      {/* Hint */}
      <div className="flex items-start gap-2 text-xs text-[#525B6B] bg-white border border-[#E2E5EC] rounded-lg px-3.5 py-2.5">
        <Info className="w-4 h-4 text-[#1E5C53] shrink-0 mt-0.5" />
        <p>
          Ketuk sel harga mana saja untuk membuka kombinasi <strong className="text-[#141921]">Seri + Box OG/OP/Fabric Only</strong> di <strong className="text-[#141921]">Kalkulator</strong>. Pilihan daun <strong className="text-[#141921]">90mm</strong> otomatis menambahkan +12% pada harga Fabric Only.
        </p>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden">
        {groupedRows.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#525B6B]">
            Kode kain &ldquo;{search}&rdquo; tidak ditemukan dalam pricelist Vertical Blinds.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[#FAFBFC] border-b border-[#E2E5EC] text-[#141921]">
                  <th className="sticky left-0 z-10 bg-[#FAFBFC] py-3 px-3.5 text-left font-semibold min-w-[260px] border-r border-[#E2E5EC]">
                    Seri / Kode Kain
                  </th>
                  {VERTICAL_SYSTEMS.map((sys) => (
                    <th key={sys.id} className="py-2.5 px-3 text-right font-semibold align-top">
                      <div className="whitespace-nowrap">
                        {sys.id === 'fabric_only'
                          ? `Fabric Only (${slatPreview})`
                          : sys.shortName}
                      </div>
                      <div className="font-mono text-[10px] font-normal text-[#525B6B] mt-0.5 whitespace-nowrap">
                        {sys.id === 'fabric_only' ? 'per m¹ tinggi' : 'per m²'}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {groupedRows.map((group) => (
                  <VerticalGroupBlock
                    key={group.series}
                    series={group.series}
                    rows={group.rows}
                    computePrice={computeCellPrice}
                    onPick={(row, sysId) => {
                      const matched = search.trim()
                        ? row.codes.find((c) => c.toLowerCase().includes(search.trim().toLowerCase()))
                        : row.codes[0];
                      onPickCell(row.id, sysId, slatPreview, matched || row.codes[0]);
                    }}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add-ons, Motorized & Spare Parts Reference */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 text-xs space-y-2">
          <div className="font-semibold text-[#141921]">
            Motorized &amp; Opsi Tambahan
            {priceMode === 'jual' && settings.rollerMotorizedClientDiscountPct > 0 && (
              <span className="ml-1.5 text-[11px] font-normal text-[#525B6B]">
                (Motorized -{settings.rollerMotorizedClientDiscountPct}%)
              </span>
            )}
          </div>
          <div className="flex justify-between border-b border-[#EEF0F4] pb-1.5">
            <span className="text-[#525B6B]">Wand Control System</span>
            <span className="font-mono tabular-nums font-medium">
              +{formatRupiah(computeAddonPrice(VERTICAL_ADDONS.wandControlPerSet))} / set
            </span>
          </div>
          <div className="flex justify-between border-b border-[#EEF0F4] pb-1.5">
            <span className="text-[#525B6B]">Posisi Bidang Miring (spacer 90mm)</span>
            <span className="font-mono tabular-nums font-medium">
              +{formatRupiah(computeAddonPrice(VERTICAL_ADDONS.slopedPerMeterWidth))} / m¹
            </span>
          </div>
          <div className="flex justify-between border-b border-[#EEF0F4] pb-1.5">
            <span className="text-[#525B6B]">Rel Lengkung (wajib 90mm)</span>
            <span className="font-mono tabular-nums font-medium">
              +{formatRupiah(computeAddonPrice(VERTICAL_ADDONS.curvedTrackPerMeterWidth))} / m¹
            </span>
          </div>
          <div className="flex justify-between border-b border-[#EEF0F4] pb-1.5">
            <span className="text-[#525B6B]">Vertical Motorized Track</span>
            <span className="font-mono tabular-nums font-medium">
              {formatRupiah(computeAddonPrice(VERTICAL_ADDONS.motorizedTrackPerMeter, true))} / m
            </span>
          </div>
          <div className="flex justify-between border-b border-[#EEF0F4] pb-1.5">
            <span className="text-[#525B6B]">Motor Novo Q1-3E RTS + TUYA</span>
            <span className="font-mono tabular-nums font-medium">
              {formatRupiah(computeAddonPrice(VERTICAL_ADDONS.motorNovoTuya, true))} / unit
            </span>
          </div>
          <div className="flex justify-between border-b border-[#EEF0F4] pb-1.5">
            <span className="text-[#525B6B]">Motor Novo Q1-3E RTS</span>
            <span className="font-mono tabular-nums font-medium">
              {formatRupiah(computeAddonPrice(VERTICAL_ADDONS.motorNovoRts, true))} / unit
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#525B6B]">Motor Novo Remote A13 - 6 Ch</span>
            <span className="font-mono tabular-nums font-medium">
              {formatRupiah(computeAddonPrice(VERTICAL_ADDONS.remoteA13, true))} / pcs
            </span>
          </div>
        </div>

        <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 text-xs space-y-2">
          <div className="font-semibold text-[#141921]">Service &amp; Komponen Spare Parts</div>
          {VERTICAL_SPARE_PARTS.map((sp) => (
            <div key={sp.label} className="flex justify-between border-b border-[#EEF0F4] last:border-0 pb-1.5 last:pb-0">
              <span className="text-[#525B6B]">{sp.label}</span>
              <span className="font-mono tabular-nums font-medium">{sp.price}</span>
            </div>
          ))}
          <p className="text-[11px] text-[#525B6B] pt-2 border-t border-[#E2E5EC]">
            Min. set komplit 100×100 cm = 1,00 m² · System Only min. L 1,60 m (rantai T 1,70 m) · Pasang Surabaya {formatRupiah(settings.rollerInstallRatePerM2)}/m² (min. {settings.rollerInstallMinM2} m² netto).
          </p>
        </div>
      </div>
    </div>
  );
}

function VerticalGroupBlock({
  series,
  rows,
  computePrice,
  onPick,
}: {
  series: string;
  rows: VerticalMatrixRow[];
  computePrice: (row: VerticalMatrixRow, sysId: VerticalSystemId) => number;
  onPick: (row: VerticalMatrixRow, sysId: VerticalSystemId) => void;
}) {
  return (
    <>
      <tr className="bg-[#F2F4F7] border-y border-[#E2E5EC]">
        <td
          colSpan={VERTICAL_SYSTEMS.length + 1}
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
          {VERTICAL_SYSTEMS.map((sys) => {
            const p = computePrice(row, sys.id);
            if (p <= 0) {
              return (
                <td key={sys.id} className="py-2 px-3 text-right text-[#94A3B8] font-mono">
                  —
                </td>
              );
            }
            return (
              <td key={sys.id} className="p-0.5 text-right">
                <button
                  type="button"
                  onClick={() => onPick(row, sys.id)}
                  title={`Pakai ${row.label} · ${sys.shortName} di Kalkulator`}
                  className="w-full py-1.5 px-2.5 rounded font-mono tabular-nums text-[11px] text-[#141921] hover:bg-[#1E5C53] hover:text-white transition-colors whitespace-nowrap"
                >
                  {new Intl.NumberFormat('id-ID').format(p)}
                </button>
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}
