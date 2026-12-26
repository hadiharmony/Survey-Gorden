import { useState } from 'react';
import { Calculator, Info } from 'lucide-react';
import { BusinessSettings, HnhProfileId, HnhTrackShape } from '../types/gorden';
import {
  HNH_COMMON_COMPONENTS,
  HNH_PROFILES,
  HNH_PROFILE_LIST,
} from '../data/hnhMatrix';
import { applyDiscount } from '../data/rollerMatrix';
import { formatRupiah } from '../utils/calculator';

interface HnhMatrixViewProps {
  settings: BusinessSettings;
  onPickProfile: (
    profileId: HnhProfileId,
    shape: HnhTrackShape,
    sampleWidthCm: number,
    sampleSideCm: number
  ) => void;
}

type PriceDisplayMode = 'pricelist' | 'jual' | 'modal';

export function HnhMatrixView({ settings, onPickProfile }: HnhMatrixViewProps) {
  const [priceMode, setPriceMode] = useState<PriceDisplayMode>('pricelist');
  const [pageTab, setPageTab] = useState<'standard' | 'curvo'>('standard');

  const computePrice = (raw: number) => {
    if (priceMode === 'modal') return applyDiscount(raw, settings.rollerDealerDiscountPct);
    if (priceMode === 'jual') return applyDiscount(raw, settings.rollerClientDiscountPct);
    return raw;
  };

  const curvo = HNH_PROFILES.curvo;

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#141921]">
            SharpPoint Hospital &amp; Hotel Track (H&amp;H · Hal. 22 &amp; 23)
          </h2>
          <p className="text-xs text-[#525B6B]">
            5 Year Component Warranty · Sistem rel gorden sekat rumah sakit &amp; hotel (Lurus, L Type, U Type). Untuk versi ekonomis bisa dipadukan kain gorden rumah dari Katalog Umum.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg">
            <button
              type="button"
              onClick={() => setPageTab('standard')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                pageTab === 'standard'
                  ? 'bg-white text-[#141921] shadow-xs'
                  : 'text-[#525B6B] hover:text-[#141921]'
              }`}
            >
              Hal. 22 (LP / HP / SPVC)
            </button>
            <button
              type="button"
              onClick={() => setPageTab('curvo')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                pageTab === 'curvo'
                  ? 'bg-white text-[#141921] shadow-xs'
                  : 'text-[#525B6B] hover:text-[#141921]'
              }`}
            >
              Hal. 23 (H&amp;H Curvo)
            </button>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg">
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

      {/* Reference Installation Photo */}
      <div className="rounded-lg overflow-hidden border border-[#E2E5EC] bg-white grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 relative min-h-[160px] bg-[#141921]">
          <img
            src="/assets/aistudio/Screenshot_20261225-210537_2_d9bfe57f.jpg"
            alt="Contoh pemasangan rel Hospital & Hotel Track SharpPoint di Rumah Sakit Bethsaida"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="md:col-span-7 p-4 flex flex-col justify-center gap-2 text-xs">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#1E5C53]">
            Referensi Pemasangan Lapangan · RS Bethsaida
          </div>
          <p className="text-[#334155] leading-relaxed">
            Rel H&amp;H dipasang menggantung dari plafon menggunakan <strong>Connecting Pipe</strong> dan tikungan <strong>Curved Rail 45/90 cm</strong> (tipe L atau U). Untuk paket hemat/ekonomis, kain sekat anti-bakteri RS dapat diganti dengan <strong>kain gorden rumah</strong> dari tab Katalog Umum.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {(['straight', 'l_type', 'u_type'] as HnhTrackShape[]).map((sh) => (
              <button
                key={sh}
                type="button"
                onClick={() =>
                  onPickProfile(
                    pageTab === 'curvo' ? 'curvo' : 'low_profile',
                    sh,
                    sh === 'straight' ? 250 : 200,
                    sh === 'straight' ? 0 : 180
                  )
                }
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold text-[#1E5C53] bg-[#F0F7F6] hover:bg-[#1E5C53] hover:text-white border border-[#C6E2DE] rounded-md transition-colors"
              >
                <Calculator className="w-3 h-3" />
                Hitung {sh === 'u_type' ? 'U Type' : sh === 'l_type' ? 'L Type' : 'Lurus'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Profiles Grid */}
      {pageTab === 'standard' ? (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {HNH_PROFILE_LIST.filter((p) => p.page === '22').map((p) => (
              <section
                key={p.id}
                className="bg-white border border-[#E2E5EC] rounded-lg p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#141921]">
                        {p.name}
                      </h3>
                      <div className="text-[11px] text-[#525B6B]">
                        {p.dimensions} · {p.colors.join(' / ')}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onPickProfile(p.id, 'u_type', 200, 180)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-md shrink-0"
                    >
                      <Calculator className="w-3 h-3" />
                      Pilih
                    </button>
                  </div>

                  <div className="divide-y divide-[#EEF0F4] text-xs pt-1 border-t border-[#EEF0F4]">
                    <div className="py-1.5 flex justify-between">
                      <span className="text-[#525B6B]">Per meter (inc. carrier)</span>
                      <span className="font-mono font-semibold text-[#141921] tabular-nums">
                        {formatRupiah(computePrice(p.pricePerMeter))}
                      </span>
                    </div>
                    <div className="py-1.5 flex justify-between">
                      <span className="text-[#525B6B]">Per batang (6 m&apos; + isi)</span>
                      <span className="font-mono font-medium text-[#141921] tabular-nums">
                        {formatRupiah(computePrice(p.pricePerBar))}
                      </span>
                    </div>
                    <div className="py-1.5 flex justify-between">
                      <span className="text-[#525B6B]">Per paket (20 btg)</span>
                      <span className="font-mono font-medium text-[#141921] tabular-nums">
                        {formatRupiah(computePrice(p.pricePerPack20))}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-[10px] text-[#525B6B] pt-2 border-t border-[#EEF0F4]">
                  Curved 45: <span className="font-mono font-semibold">{formatRupiah(computePrice(p.curved45Price))}</span> · 90:{' '}
                  <span className="font-mono font-semibold">{formatRupiah(computePrice(p.curved90Price))}</span>
                </div>
              </section>
            ))}
          </div>

          {/* Standard Components */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2.5">
              <h3 className="text-sm font-semibold text-[#141921]">
                Connecting Pipe &amp; Isi 1 Batang (&lt;CT HEAD RAIL&gt;)
              </h3>
              <div className="divide-y divide-[#EEF0F4] text-xs">
                <div className="py-1.5 flex justify-between">
                  <span className="text-[#334155]">Connecting Pipe 35–60 cm</span>
                  <span className="font-mono font-semibold tabular-nums">
                    {formatRupiah(computePrice(HNH_PROFILES.low_profile.pipe35_60))}/pcs
                  </span>
                </div>
                <div className="py-1.5 flex justify-between">
                  <span className="text-[#334155]">Connecting Pipe 55–100 cm</span>
                  <span className="font-mono font-semibold tabular-nums">
                    {formatRupiah(computePrice(HNH_PROFILES.low_profile.pipe55_100))}/pcs
                  </span>
                </div>
                <div className="py-1.5 flex justify-between">
                  <span className="text-[#334155]">Connecting Pipe 75–140 cm</span>
                  <span className="font-mono font-semibold tabular-nums">
                    {formatRupiah(computePrice(HNH_PROFILES.low_profile.pipe75_140))}/pcs
                  </span>
                </div>
                <div className="pt-2 text-[11px] text-[#525B6B]">
                  <strong>Isi 1 Batang (6 m&apos;):</strong> Rail 6 m&apos;, Carrier Standard 60 pcs, End Cup Plastic 6 pcs, Bracket Single/Double 6/3 pcs.
                </div>
              </div>
            </section>

            <section className="bg-white border border-[#E2E5EC] rounded-lg p-4 space-y-2.5">
              <h3 className="text-sm font-semibold text-[#141921]">
                Komponen H&amp;H (Hal. 22)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 divide-y divide-[#EEF0F4] text-xs">
                {[
                  ['Standard Carrier', HNH_PROFILES.low_profile.carrierPrice, 'pcs'],
                  ['G Carrier', HNH_COMMON_COMPONENTS.gCarrierPerPcs, 'pcs'],
                  ['Wall "U" Bracket', HNH_PROFILES.low_profile.wallUBracket, 'pcs'],
                  ['Single Ceiling Bracket', HNH_PROFILES.low_profile.singleCeilingBracket, 'pcs'],
                  ['Double Ceiling Bracket', HNH_COMMON_COMPONENTS.doubleCeilingBracketPerPcs, 'pcs'],
                  ['Master Carrier (Overlap)', HNH_COMMON_COMPONENTS.masterCarrierOverlapPerSet, 'set'],
                  ['Single Wall Bracket', HNH_PROFILES.low_profile.singleWallBracket, 'pcs'],
                  ['Double Wall Bracket', HNH_COMMON_COMPONENTS.doubleWallBracketPerPcs, 'pcs'],
                  ['Joint Inside', HNH_COMMON_COMPONENTS.jointInsidePerPcs, 'pcs'],
                  ['Short Ceiling Bracket', HNH_PROFILES.low_profile.shortCeilingBracket, 'pcs'],
                  ['Long Bracket', HNH_PROFILES.low_profile.longBracket, 'pcs'],
                  ['End Cup', HNH_PROFILES.low_profile.endCupPrice, 'pcs'],
                  ['Double Rail Connector', HNH_PROFILES.low_profile.doubleRailConnector, 'pcs'],
                  ['Curved Connector', HNH_PROFILES.low_profile.curvedConnector, 'pcs'],
                  ['Controller + End Cup', HNH_COMMON_COMPONENTS.controllerEndCupPerSet, 'set'],
                  ['Joint Plastic', HNH_COMMON_COMPONENTS.jointPlasticPerPcs, 'pcs'],
                ].map(([label, price, unit]) => (
                  <div key={String(label)} className="py-1.5 flex justify-between gap-2">
                    <span className="text-[#334155] truncate">{label}</span>
                    <span className="font-mono font-medium text-[#141921] tabular-nums shrink-0">
                      {formatRupiah(computePrice(Number(price)))}/{unit}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <section className="bg-white border border-[#E2E5EC] rounded-lg p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-semibold text-[#141921]">
                  {curvo.name}
                </h3>
                <div className="text-xs text-[#525B6B]">
                  {curvo.dimensions} · White · Carrier bearing &amp; PVC strip untuk buka-tutup sangat lancar
                </div>
              </div>
              <button
                type="button"
                onClick={() => onPickProfile('curvo', 'u_type', 200, 180)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg shrink-0"
              >
                <Calculator className="w-3.5 h-3.5" />
                Hitung
              </button>
            </div>
            <div className="divide-y divide-[#EEF0F4] text-xs border-t border-[#EEF0F4]">
              <div className="py-2 flex justify-between">
                <span className="text-[#525B6B]">Harga per meter (komplit)</span>
                <span className="font-mono font-semibold text-[#141921] tabular-nums">
                  {formatRupiah(computePrice(curvo.pricePerMeter))}
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#525B6B]">Harga per batang + isi (6 m&apos;)</span>
                <span className="font-mono font-semibold text-[#141921] tabular-nums">
                  {formatRupiah(computePrice(curvo.pricePerBar))}
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#525B6B]">Harga paket + isi (20 btg)</span>
                <span className="font-mono font-semibold text-[#141921] tabular-nums">
                  {formatRupiah(computePrice(curvo.pricePerPack20))}
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#525B6B]">Harga per batang (kosong)</span>
                <span className="font-mono font-medium text-[#141921] tabular-nums">
                  {formatRupiah(computePrice(curvo.pricePerBarEmpty || 0))}
                </span>
              </div>
            </div>
            <div className="pt-2 border-t border-[#EEF0F4] divide-y divide-[#EEF0F4] text-xs">
              <div className="py-1.5 flex justify-between">
                <span className="text-[#334155]">Curved Rail 45 Curvo</span>
                <span className="font-mono font-semibold tabular-nums">
                  {formatRupiah(computePrice(curvo.curved45Price))}/pcs
                </span>
              </div>
              <div className="py-1.5 flex justify-between">
                <span className="text-[#334155]">Curved Rail 90 Curvo</span>
                <span className="font-mono font-semibold tabular-nums">
                  {formatRupiah(computePrice(curvo.curved90Price))}/pcs
                </span>
              </div>
              <div className="py-1.5 flex justify-between">
                <span className="text-[#334155]">Connecting Pipe 35–60 / 55–100 / 75–140 cm</span>
                <span className="font-mono font-medium tabular-nums">
                  {formatRupiah(computePrice(curvo.pipe35_60))} / {formatRupiah(computePrice(curvo.pipe55_100))} / {formatRupiah(computePrice(curvo.pipe75_140))}
                </span>
              </div>
            </div>
          </section>

          <section className="bg-white border border-[#E2E5EC] rounded-lg p-5 space-y-2.5">
            <h3 className="text-sm font-semibold text-[#141921]">
              Komponen H&amp;H Curvo (Hal. 23)
            </h3>
            <div className="divide-y divide-[#EEF0F4] text-xs">
              {[
                ['Curvo Carrier (Bearing)', curvo.carrierPrice, 'pcs'],
                ['End Cup Curvo', curvo.endCupPrice, 'pcs'],
                ['Wall "U" Bracket', curvo.wallUBracket, 'pcs'],
                ['Single Ceiling Bracket', curvo.singleCeilingBracket, 'pcs'],
                ['Short Ceiling Bracket', curvo.shortCeilingBracket, 'pcs'],
                ['Long Bracket', curvo.longBracket, 'pcs'],
                ['Single Wall Bracket', curvo.singleWallBracket, 'pcs'],
                ['Double Rail Connector', curvo.doubleRailConnector, 'pcs'],
                ['Curved Connector', curvo.curvedConnector, 'pcs'],
              ].map(([label, price, unit]) => (
                <div key={String(label)} className="py-2 flex justify-between">
                  <span className="text-[#334155]">{label}</span>
                  <span className="font-mono font-semibold text-[#141921] tabular-nums">
                    {formatRupiah(computePrice(Number(price)))}/{unit}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Footnotes */}
      <div className="p-3.5 rounded-lg bg-[#F0F7F6] border border-[#C6E2DE] text-xs text-[#234E49] flex items-start gap-2.5">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#1E5C53]" />
        <div className="space-y-1">
          <div className="font-semibold">Ketentuan &amp; Catatan H&amp;H Track (Hal. 22 &amp; 23)</div>
          <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
            <li>Harga sudah termasuk PPN (sebelum diskon). Seluruh item H&amp;H Non-Motorized diskon default {settings.rollerClientDiscountPct}%.</li>
            <li>Pemesanan set komplit minimum charge lebar <strong>100 cm</strong>.</li>
            <li>Rel lengkung 90° tanpa sambungan: <strong>{formatRupiah(computePrice(HNH_COMMON_COMPONENTS.seamlessBend90PerPoint))}/titik</strong> · Rel lengkung mal: <strong>2,5× harga per meter/m</strong>.</li>
            <li>Biaya pemasangan daerah Surabaya: <strong>{formatRupiah(HNH_COMMON_COMPONENTS.installRatePerMNetto)}/m&apos; (netto, minimal {HNH_COMMON_COMPONENTS.installMinM} m&apos;)</strong>.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
