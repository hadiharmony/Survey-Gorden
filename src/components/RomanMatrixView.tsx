import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  BusinessSettings,
  RomanProductMode,
  RomanShadeSystemId,
  RomanValanceStyle,
} from '../types/gorden';
import { applyDiscount } from '../data/rollerMatrix';
import {
  ROMAN_ADDONS,
  ROMAN_BROCHURE_IMAGES,
  ROMAN_MOTOR_OPTIONS,
  ROMAN_SHADE_SYSTEMS,
  ROMAN_VALANCE_OPTIONS,
  SHARPPOINT_ROMAN_BARS_MATRIX,
  SHARPPOINT_ROMAN_SHADE_MATRIX,
  SHARPPOINT_ROMAN_TRACKS,
} from '../data/romanMatrix';
import { formatRupiah } from '../utils/calculator';

interface RomanMatrixViewProps {
  settings: BusinessSettings;
  onPickBarsRow: (rowId: string, valance: RomanValanceStyle) => void;
  onPickShadeRow: (rowId: string, systemId: RomanShadeSystemId) => void;
  onPickTrack: (trackId: string) => void;
}

export function RomanMatrixView({
  settings,
  onPickBarsRow,
  onPickShadeRow,
  onPickTrack,
}: RomanMatrixViewProps) {
  const [subTab, setSubTab] = useState<RomanProductMode>('bars');
  const [search, setSearch] = useState('');
  const [showBrochure, setShowBrochure] = useState(false);

  const nonMotorDisc = settings.rollerClientDiscountPct;
  const motorDisc = settings.rollerMotorizedClientDiscountPct;

  const filteredBars = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SHARPPOINT_ROMAN_BARS_MATRIX;
    return SHARPPOINT_ROMAN_BARS_MATRIX.filter(
      (r) =>
        r.series.toLowerCase().includes(q) ||
        r.label.toLowerCase().includes(q) ||
        r.codes.some((c) => c.toLowerCase().includes(q))
    );
  }, [search]);

  const filteredShades = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SHARPPOINT_ROMAN_SHADE_MATRIX;
    return SHARPPOINT_ROMAN_SHADE_MATRIX.filter(
      (r) => r.name.toLowerCase().includes(q) || r.group.toLowerCase().includes(q)
    );
  }, [search]);

  const activeBrochure =
    subTab === 'bars'
      ? ROMAN_BROCHURE_IMAGES.bars
      : subTab === 'shade'
      ? ROMAN_BROCHURE_IMAGES.shade
      : ROMAN_BROCHURE_IMAGES.tracks;

  return (
    <div className="space-y-5">
      {/* Header & Subtabs */}
      <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#141921]">
              Katalog SharpPoint Roman Bars, Roman Shade &amp; Tracks
            </h2>
            <p className="text-xs text-[#525B6B] mt-0.5">
              Harga pricelist sudah termasuk PPN. Diskon jual otomatis{' '}
              <strong className="text-[#1E5C53]">{nonMotorDisc}%</strong> non-motorized &amp;{' '}
              <strong className="text-[#1E5C53]">{motorDisc}%</strong> motorized (furing &amp; pasang netto).
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowBrochure((v) => !v)}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-[#D4D8E1] text-[#334155] hover:border-[#1E5C53] hover:text-[#1E5C53] transition-colors self-start sm:self-auto"
          >
            {showBrochure ? 'Sembunyikan Brosur' : 'Lihat Halaman Katalog Asli'}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg">
            {(
              [
                { id: 'bars', label: 'Roman Bars (Hal. 17)' },
                { id: 'shade', label: 'Roman Shade + Fabric (Hal. 18)' },
                { id: 'tracks', label: 'Roman Shade Tracks (Hal. 19)' },
              ] as { id: RomanProductMode; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  subTab === tab.id
                    ? 'bg-white text-[#141921] shadow-xs'
                    : 'text-[#525B6B] hover:text-[#141921]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {subTab !== 'tracks' && (
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#525B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  subTab === 'bars'
                    ? 'Cari seri / kode (6011, 2600, S86)...'
                    : 'Cari kain (Fiore, Boston, Snow)...'
                }
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
              />
            </div>
          )}
        </div>

        {showBrochure && (
          <div className="pt-2 border-t border-[#E2E5EC]">
            <img
              src={activeBrochure}
              alt={`Brosur SharpPoint Roman ${subTab}`}
              className="w-full max-w-2xl mx-auto rounded-lg border border-[#E2E5EC]"
            />
          </div>
        )}
      </div>

      {/* Tables */}
      {subTab === 'bars' && (
        <div className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#FAFBFC] border-b border-[#E2E5EC] text-[#525B6B]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Seri &amp; Kode Kain</th>
                  <th className="px-4 py-3 font-semibold text-right">Tanpa Poni / m²</th>
                  <th className="px-4 py-3 font-semibold text-right">Dengan Poni / m²</th>
                  <th className="px-4 py-3 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF0F4]">
                {filteredBars.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FAFBFC] transition-colors">
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-4 h-4 rounded-sm border border-black/15 shrink-0"
                          style={{ backgroundColor: row.colorHex }}
                        />
                        <div>
                          <div className="font-semibold text-[#141921]">{row.label}</div>
                          <div className="text-[11px] text-[#525B6B]">
                            {row.series} · {row.opacityLevel}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums">
                      <div className="font-semibold text-[#1E5C53]">
                        {formatRupiah(applyDiscount(row.priceNoPoni, nonMotorDisc))}
                      </div>
                      <div className="text-[10px] text-[#8A94A6] line-through">
                        {formatRupiah(row.priceNoPoni)}
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums">
                      <div className="font-semibold text-[#1E5C53]">
                        {formatRupiah(applyDiscount(row.priceWithPoni, nonMotorDisc))}
                      </div>
                      <div className="text-[10px] text-[#8A94A6] line-through">
                        {formatRupiah(row.priceWithPoni)}
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onPickBarsRow(row.id, 'none')}
                          className="px-2.5 py-1 rounded-md border border-[#D4D8E1] text-[11px] font-medium text-[#141921] hover:border-[#1E5C53] hover:text-[#1E5C53] transition-colors"
                        >
                          Polos
                        </button>
                        <button
                          type="button"
                          onClick={() => onPickBarsRow(row.id, 'A')}
                          className="px-2.5 py-1 rounded-md bg-[#1E5C53] text-white text-[11px] font-medium hover:bg-[#174942] transition-colors inline-flex items-center gap-1"
                        >
                          Poni <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'shade' && (
        <div className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#FAFBFC] border-b border-[#E2E5EC] text-[#525B6B]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Jenis Kain</th>
                  {ROMAN_SHADE_SYSTEMS.map((sys) => (
                    <th key={sys.id} className="px-3 py-3 font-semibold text-right whitespace-nowrap">
                      {sys.shortName}
                    </th>
                  ))}
                  <th className="px-4 py-3 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF0F4]">
                {filteredShades.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FAFBFC] transition-colors">
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-4 h-4 rounded-sm border border-black/15 shrink-0"
                          style={{ backgroundColor: row.colorHex }}
                        />
                        <div>
                          <div className="font-semibold text-[#141921]">{row.name}</div>
                          <div className="text-[11px] text-[#525B6B]">
                            {row.group} · {row.opacityLevel}
                          </div>
                        </div>
                      </div>
                    </td>
                    {ROMAN_SHADE_SYSTEMS.map((sys) => (
                      <td key={sys.id} className="px-3 py-2.5 text-right font-mono tabular-nums">
                        <button
                          type="button"
                          onClick={() => onPickShadeRow(row.id, sys.id)}
                          className="text-right hover:underline"
                        >
                          <div className="font-semibold text-[#1E5C53]">
                            {formatRupiah(applyDiscount(row.prices[sys.id], nonMotorDisc))}
                          </div>
                          <div className="text-[10px] text-[#8A94A6] line-through">
                            {formatRupiah(row.prices[sys.id])}
                          </div>
                        </button>
                      </td>
                    ))}
                    <td className="px-4 py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => onPickShadeRow(row.id, 'chain_deluxe')}
                        className="px-2.5 py-1 rounded-md bg-[#1E5C53] text-white text-[11px] font-medium hover:bg-[#174942] transition-colors inline-flex items-center gap-1"
                      >
                        Hitung <ArrowRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'tracks' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SHARPPOINT_ROMAN_TRACKS.map((trk) => (
            <div
              key={trk.id}
              className="bg-white border border-[#E2E5EC] rounded-lg p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <h3 className="text-sm font-semibold text-[#141921]">{trk.name}</h3>
                <p className="text-[11px] text-[#525B6B] mt-1 leading-relaxed">{trk.highlights}</p>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-2 pt-2 border-t border-[#EEF0F4]">
                <div className="space-y-0.5 text-xs font-mono tabular-nums">
                  <div>
                    <span className="text-[#525B6B] font-sans">Rail Set: </span>
                    <strong className="text-[#1E5C53]">
                      {formatRupiah(applyDiscount(trk.railSetPerMeter, nonMotorDisc))}/m¹
                    </strong>
                    <span className="text-[10px] text-[#8A94A6] line-through ml-1.5">
                      {formatRupiah(trk.railSetPerMeter)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#525B6B] font-sans">Paket 10 btg: </span>
                    <strong className="text-[#1E5C53]">
                      {formatRupiah(applyDiscount(trk.paket10Price, nonMotorDisc))}
                    </strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onPickTrack(trk.id)}
                  className="px-3 py-1.5 rounded-md bg-[#1E5C53] text-white text-xs font-medium hover:bg-[#174942] transition-colors inline-flex items-center gap-1"
                >
                  Pakai di Kalkulator <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Reference notes & motorized options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2">
          <h3 className="font-semibold text-[#141921]">Komponen &amp; Catatan Produksi</h3>
          <ul className="space-y-1 text-[#525B6B] leading-relaxed">
            <li>• Min. order Roman Bars &amp; Roman Shade: <strong>1,00 m²</strong> (L/T &lt; 1m dihitung 1m).</li>
            <li>• Roman Bars Chain HD: <strong>+{formatRupiah(applyDiscount(ROMAN_ADDONS.barsChainHDPerMeterWidth, nonMotorDisc))}/m¹</strong> lebar (net setelah diskon {nonMotorDisc}%).</li>
            <li>• Poni Roman Shade: <strong>Harga fabric × 20% × Lebar</strong> (tinggi standar 20 cm).</li>
            <li>• Double Shade: <strong>×1,7 harga single shade</strong> · Furing: <strong>{formatRupiah(ROMAN_ADDONS.shadeFuringPerM2Netto)}/m² netto</strong>.</li>
            <li>• Backing bar PVC <strong>{formatRupiah(applyDiscount(ROMAN_ADDONS.backingBarPvcPerMeter, nonMotorDisc))}/m¹</strong> · Alu <strong>{formatRupiah(applyDiscount(ROMAN_ADDONS.backingBarAluPerMeter, nonMotorDisc))}/m¹</strong> · End cup {formatRupiah(applyDiscount(ROMAN_ADDONS.endCupPerPcs, nonMotorDisc))}/pcs · Ring bar {formatRupiah(applyDiscount(ROMAN_ADDONS.ringBarPerPcs, nonMotorDisc))}/pcs.</li>
            <li>• Metal connector 90°: <strong>{formatRupiah(applyDiscount(ROMAN_ADDONS.metalConnector90PerPcs, nonMotorDisc))}/pcs</strong> · Pasang Surabaya: <strong>{formatRupiah(ROMAN_ADDONS.installRatePerM2Netto)}/m² netto (min. {ROMAN_ADDONS.installMinM2} m²)</strong>.</li>
          </ul>
        </div>

        <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2">
          <h3 className="font-semibold text-[#141921]">Opsi Motorized (Diskon {motorDisc}%) &amp; Tipe Poni</h3>
          <div className="space-y-1.5 text-[#525B6B]">
            <div>
              Box 50mm Motorized:{' '}
              <strong className="font-mono text-[#1E5C53]">
                {formatRupiah(applyDiscount(ROMAN_ADDONS.box50MotorizedPerMeter, motorDisc))}/m¹
              </strong>{' '}
              <span className="text-[10px] text-[#8A94A6] line-through">
                {formatRupiah(ROMAN_ADDONS.box50MotorizedPerMeter)}
              </span>
            </div>
            {ROMAN_MOTOR_OPTIONS.filter((m) => m.id !== 'none').map((m) => (
              <div key={m.id}>
                {m.label}:{' '}
                <strong className="font-mono text-[#1E5C53]">
                  {formatRupiah(applyDiscount(m.pricePerUnit, motorDisc))}
                </strong>{' '}
                <span className="text-[10px] text-[#8A94A6] line-through">
                  {formatRupiah(m.pricePerUnit)}
                </span>
              </div>
            ))}
          </div>
          <div className="pt-2 border-t border-[#EEF0F4] text-[11px] text-[#525B6B]">
            Tipe Poni tersedia:{' '}
            {ROMAN_VALANCE_OPTIONS.filter((v) => v.id !== 'none')
              .map((v) => v.label)
              .join(', ')}
          </div>
        </div>
      </div>
    </div>
  );
}
