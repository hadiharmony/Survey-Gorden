import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  BusinessSettings,
  RailCatalogMode,
  RailDecorativeBrand,
  RailDecorativeFinish,
  RailMotorBrand,
} from '../types/gorden';
import { applyDiscount } from '../data/rollerMatrix';
import {
  DECORATIVE_RAILS,
  MOTORIZED_BRAND_LABELS,
  MOTORIZED_CONTROLLERS,
  MOTORIZED_MOTORS,
  MOTORIZED_TRACKS,
  RAIL_BENDING_TOOLS,
  RAIL_BROCHURE_PAGES,
  RAIL_COMMON,
  SHARPPOINT_MANUAL_RAILS,
} from '../data/railMatrix';
import { formatRupiah } from '../utils/calculator';

interface RailMatrixViewProps {
  settings: BusinessSettings;
  onPickManual: (railId: string, variantId: string) => void;
  onPickMotorized: (brand: RailMotorBrand, trackId: string, motorId: string) => void;
  onPickDecorative: (brand: RailDecorativeBrand, finish: RailDecorativeFinish) => void;
}

export function RailMatrixView({
  settings,
  onPickManual,
  onPickMotorized,
  onPickDecorative,
}: RailMatrixViewProps) {
  const [subTab, setSubTab] = useState<RailCatalogMode>('manual');
  const [search, setSearch] = useState('');
  const [showBrochure, setShowBrochure] = useState(false);
  const [brochureId, setBrochureId] = useState<string>('24');
  const [motorBrand, setMotorBrand] = useState<RailMotorBrand>('somfy');

  const nonMotorDisc = settings.rollerClientDiscountPct;
  const motorDisc = settings.rollerMotorizedClientDiscountPct;

  const filteredManual = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SHARPPOINT_MANUAL_RAILS;
    return SHARPPOINT_MANUAL_RAILS.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.family.toLowerCase().includes(q) ||
        r.systemType.toLowerCase().includes(q) ||
        r.variants.some((v) => v.label.toLowerCase().includes(q))
    );
  }, [search]);

  const activeBrochure =
    RAIL_BROCHURE_PAGES.find((p) => p.id === brochureId) || RAIL_BROCHURE_PAGES[0];

  const brandTracks = MOTORIZED_TRACKS.filter((t) => t.brand === motorBrand);
  const brandMotors = MOTORIZED_MOTORS.filter((m) => m.brand === motorBrand);
  const brandControllers = MOTORIZED_CONTROLLERS.filter((c) => c.brand === motorBrand);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#141921]">
              Katalog Aneka Jenis Rel / Curtain Track SharpPoint (Hal. 24–33)
            </h2>
            <p className="text-xs text-[#525B6B] mt-0.5">
              Harga pricelist sudah termasuk PPN. Diskon otomatis{' '}
              <strong className="text-[#1E5C53]">{nonMotorDisc}%</strong> rel manual &amp; dekoratif ·{' '}
              <strong className="text-[#1E5C53]">{motorDisc}%</strong> sistem motorized (alat lengkung &amp; pasang Surabaya netto).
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
          <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg overflow-x-auto max-w-full">
            {(
              [
                { id: 'manual', label: 'Rel Manual & HD (Hal. 24–30)' },
                { id: 'motorized', label: 'Motorized Track (Hal. 31)' },
                { id: 'dekoratif', label: 'Forta & Vipo Rod (Hal. 32–33)' },
              ] as { id: RailCatalogMode; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  subTab === tab.id
                    ? 'bg-white text-[#141921] shadow-xs'
                    : 'text-[#525B6B] hover:text-[#141921]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {subTab === 'manual' && (
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#525B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari rel (Flexi, Alpha, 82, Econo, Super)..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:bg-white focus:outline-none"
              />
            </div>
          )}
        </div>

        {showBrochure && (
          <div className="pt-3 border-t border-[#E2E5EC] space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {RAIL_BROCHURE_PAGES.map((pg) => (
                <button
                  key={pg.id}
                  type="button"
                  onClick={() => setBrochureId(pg.id)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors ${
                    brochureId === pg.id
                      ? 'bg-[#1E5C53] text-white border-[#1E5C53]'
                      : 'bg-[#FAFBFC] text-[#334155] border-[#D4D8E1] hover:border-[#1E5C53]'
                  }`}
                >
                  {pg.label}
                </button>
              ))}
            </div>
            <img
              src={activeBrochure.src}
              alt={activeBrochure.label}
              className="w-full max-w-2xl mx-auto rounded-lg border border-[#E2E5EC]"
            />
          </div>
        )}
      </div>

      {/* Subtab 1: Manual & HD Rails */}
      {subTab === 'manual' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredManual.map((rail) => (
              <div
                key={rail.id}
                className="bg-white border border-[#E2E5EC] rounded-lg p-4 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] text-[#525B6B]">
                      {rail.family} · Hal. {rail.page} · {rail.profileDim}
                      {rail.maxLoadKg ? ` · Max ${rail.maxLoadKg} kg` : ''}
                    </div>
                    <h3 className="text-sm font-semibold text-[#141921] mt-0.5">{rail.name}</h3>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#EEF0F4] text-[#334155] shrink-0">
                    {rail.systemType}
                  </span>
                </div>
                <p className="text-[11px] text-[#525B6B] leading-relaxed">{rail.highlights}</p>

                <div className="divide-y divide-[#EEF0F4] border-t border-b border-[#EEF0F4]">
                  {rail.variants.map((v) => (
                    <div key={v.id} className="py-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-3.5 h-3.5 rounded-sm border border-black/15 shrink-0"
                          style={{ backgroundColor: v.colorHex }}
                        />
                        <div className="text-xs">
                          <div className="font-medium text-[#141921]">{v.label}</div>
                          <div className="font-mono text-[11px] text-[#525B6B] tabular-nums">
                            {v.perMeter && (
                              <>
                                <strong className="text-[#1E5C53]">
                                  {formatRupiah(applyDiscount(v.perMeter, nonMotorDisc))}
                                </strong>
                                /m¹{' '}
                                <span className="text-[10px] text-[#8A94A6] line-through">
                                  {formatRupiah(v.perMeter)}
                                </span>
                              </>
                            )}
                            {v.perMeterCurved && (
                              <span className="ml-2">
                                · Lengkung:{' '}
                                <strong className="text-[#1E5C53]">
                                  {formatRupiah(applyDiscount(v.perMeterCurved, nonMotorDisc))}
                                </strong>
                                /m¹
                              </span>
                            )}
                            {v.perBatang && (
                              <span className="block text-[10px]">
                                Btg: {formatRupiah(applyDiscount(v.perBatang, nonMotorDisc))} · Paket 20:{' '}
                                {v.paket20 ? formatRupiah(applyDiscount(v.paket20, nonMotorDisc)) : '-'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onPickManual(rail.id, v.id)}
                        className="px-2.5 py-1 rounded-md bg-[#1E5C53] text-white text-[11px] font-medium hover:bg-[#174942] transition-colors inline-flex items-center gap-1 shrink-0"
                      >
                        Hitung <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="text-[10px] text-[#6B7482] leading-relaxed">
                  Komponen: {rail.componentsSummary.join(' · ')}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 text-xs text-[#525B6B] space-y-1">
            <div className="font-semibold text-[#141921]">Catatan Umum Rel Manual &amp; HD</div>
            <div>
              • Minimum order rel manual: <strong>1,00 m</strong> (Super Track min. <strong>2,50 m</strong>).
            </div>
            <div>
              • {RAIL_BENDING_TOOLS[1].label}: <strong>{formatRupiah(RAIL_BENDING_TOOLS[1].priceNetto)}/pcs</strong> ·{' '}
              {RAIL_BENDING_TOOLS[2].label}: <strong>{formatRupiah(RAIL_BENDING_TOOLS[2].priceNetto)}/pcs</strong>.
            </div>
            <div>
              • Biaya pemasangan wilayah Surabaya:{' '}
              <strong>{formatRupiah(RAIL_COMMON.installManualPerMeterNetto)}/m¹ netto (min. {RAIL_COMMON.installManualMinM} m¹)</strong>.
            </div>
          </div>
        </div>
      )}

      {/* Subtab 2: Motorized Curtain Tracks */}
      {subTab === 'motorized' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['somfy', 'raex', 'novo', 'stage'] as RailMotorBrand[]).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setMotorBrand(b)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  motorBrand === b
                    ? 'bg-[#1E5C53] text-white border-[#1E5C53]'
                    : 'bg-white text-[#334155] border-[#D4D8E1] hover:border-[#1E5C53]'
                }`}
              >
                {MOTORIZED_BRAND_LABELS[b]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Tracks */}
            <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2">
              <h3 className="text-xs font-semibold text-[#141921] uppercase tracking-wide">
                Track / Rel (Diskon {motorDisc}%)
              </h3>
              <div className="divide-y divide-[#EEF0F4]">
                {brandTracks.map((t) => (
                  <div key={t.id} className="py-2 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <div className="font-medium text-[#141921]">{t.name}</div>
                      <div className="text-[10px] text-[#6B7482]">Min. charge {t.minChargeM} m</div>
                    </div>
                    <div className="text-right font-mono tabular-nums">
                      <div className="font-semibold text-[#1E5C53]">
                        {formatRupiah(applyDiscount(t.pricePerMeter, motorDisc))}/m¹
                      </div>
                      <div className="text-[10px] text-[#8A94A6] line-through">
                        {formatRupiah(t.pricePerMeter)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() =>
                  onPickMotorized(motorBrand, brandTracks[0].id, brandMotors[0].id)
                }
                className="w-full mt-2 py-2 rounded-md bg-[#1E5C53] text-white text-xs font-semibold hover:bg-[#174942] inline-flex items-center justify-center gap-1"
              >
                Hitung Paket {MOTORIZED_BRAND_LABELS[motorBrand]} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Motors */}
            <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2">
              <h3 className="text-xs font-semibold text-[#141921] uppercase tracking-wide">
                Motor Unit (Diskon {motorDisc}%)
              </h3>
              <div className="divide-y divide-[#EEF0F4]">
                {brandMotors.map((m) => (
                  <div key={m.id} className="py-2 flex items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => onPickMotorized(motorBrand, brandTracks[0].id, m.id)}
                      className="text-left font-medium text-[#141921] hover:text-[#1E5C53] hover:underline"
                    >
                      {m.name}
                    </button>
                    <div className="text-right font-mono tabular-nums shrink-0">
                      <div className="font-semibold text-[#1E5C53]">
                        {formatRupiah(applyDiscount(m.price, motorDisc))}
                      </div>
                      <div className="text-[10px] text-[#8A94A6] line-through">
                        {formatRupiah(m.price)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Controllers */}
            <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2">
              <h3 className="text-xs font-semibold text-[#141921] uppercase tracking-wide">
                Controller / Remote (Diskon {motorDisc}%)
              </h3>
              <div className="divide-y divide-[#EEF0F4]">
                {brandControllers.map((c) => (
                  <div key={c.id} className="py-2 flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#141921]">{c.name}</span>
                    <div className="text-right font-mono tabular-nums shrink-0">
                      <div className="font-semibold text-[#1E5C53]">
                        {formatRupiah(applyDiscount(c.price, motorDisc))}
                      </div>
                      <div className="text-[10px] text-[#8A94A6] line-through">
                        {formatRupiah(c.price)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#E2E5EC] rounded-lg p-4 text-xs text-[#525B6B] space-y-1">
            <div className="font-semibold text-[#141921]">Ketentuan Motorized Curtain Track (Hal. 31)</div>
            <div>
              • Track lengkung (Curved): <strong>+60%</strong> dari harga track reguler · Snake Fold (ST):{' '}
              <strong>+{formatRupiah(applyDiscount(RAIL_COMMON.motorizedSnakeFoldPerMeter, motorDisc))}/m¹</strong> (net diskon {motorDisc}%).
            </div>
            <div>
              • Biaya pasang Motorized Surabaya:{' '}
              <strong>{formatRupiah(RAIL_COMMON.installMotorSurabayaPerSetNetto)}/set (netto)</strong> · Bodetabek:{' '}
              <strong>{formatRupiah(RAIL_COMMON.installMotorBodetabekPerSetNetto)}/set (netto)</strong>.
            </div>
          </div>
        </div>
      )}

      {/* Subtab 3: Decorative Rods (Forta & Vipo) */}
      {subTab === 'dekoratif' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {(['forta', 'vipo'] as RailDecorativeBrand[]).map((brandId) => {
            const spec = DECORATIVE_RAILS[brandId];
            return (
              <div
                key={brandId}
                className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-3"
              >
                <div>
                  <div className="text-[11px] text-[#525B6B]">Hal. {spec.page} · Batang Dekoratif</div>
                  <h3 className="text-sm font-semibold text-[#141921]">{spec.name}</h3>
                  <p className="text-[11px] text-[#525B6B] mt-0.5">{spec.diameterNote}</p>
                </div>

                {(['standard', 'metallic'] as RailDecorativeFinish[]).map((finKey) => {
                  const fin = spec.finishes[finKey];
                  return (
                    <div key={finKey} className="p-3 rounded-lg bg-[#FAFBFC] border border-[#E2E5EC] space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[#141921]">{fin.label}</span>
                        <button
                          type="button"
                          onClick={() => onPickDecorative(brandId, finKey)}
                          className="px-2.5 py-1 rounded-md bg-[#1E5C53] text-white text-[11px] font-medium hover:bg-[#174942] inline-flex items-center gap-1"
                        >
                          Hitung <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-y-1 gap-x-3 font-mono tabular-nums text-[11px]">
                        <div>
                          <span className="font-sans text-[#525B6B]">Head rail polos:</span>{' '}
                          <strong className="text-[#1E5C53]">{formatRupiah(applyDiscount(fin.rodPolos, nonMotorDisc))}</strong>/btg
                        </div>
                        <div>
                          <span className="font-sans text-[#525B6B]">Head rail garis:</span>{' '}
                          <strong className="text-[#1E5C53]">{formatRupiah(applyDiscount(fin.rodGaris, nonMotorDisc))}</strong>/btg
                        </div>
                        <div>
                          <span className="font-sans text-[#525B6B]">Endcap polos:</span>{' '}
                          <strong className="text-[#1E5C53]">{formatRupiah(applyDiscount(fin.endCapPolos, nonMotorDisc))}</strong>/pcs
                        </div>
                        {fin.endCapAster && (
                          <div>
                            <span className="font-sans text-[#525B6B]">Endcap aster:</span>{' '}
                            <strong className="text-[#1E5C53]">{formatRupiah(applyDiscount(fin.endCapAster, nonMotorDisc))}</strong>/pcs
                          </div>
                        )}
                        <div>
                          <span className="font-sans text-[#525B6B]">Bracket single:</span>{' '}
                          <strong className="text-[#1E5C53]">{formatRupiah(applyDiscount(fin.bracket, nonMotorDisc))}</strong>/pcs
                        </div>
                        <div>
                          <span className="font-sans text-[#525B6B]">Ring PP:</span>{' '}
                          <strong className="text-[#1E5C53]">{formatRupiah(applyDiscount(fin.ring, nonMotorDisc))}</strong>/pcs
                        </div>
                      </div>
                    </div>
                  );
                })}

                <ul className="space-y-0.5 text-[11px] text-[#525B6B]">
                  {spec.notes.map((n, i) => (
                    <li key={i}>• {n}</li>
                  ))}
                  <li>
                    • Biaya pasang Surabaya:{' '}
                    <strong>{formatRupiah(RAIL_COMMON.installManualPerMeterNetto)}/m¹ netto (min. {RAIL_COMMON.installManualMinM} m¹)</strong>.
                  </li>
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
