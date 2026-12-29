import { Fragment } from 'react';
import { BusinessSettings, ProjectOrder } from '../types/gorden';
import { calculateProjectTotals, formatRupiah, groupWindowsByRoom } from '../utils/calculator';

interface PrintQuotationProps {
  project: ProjectOrder | null;
  settings: BusinessSettings;
}

export function PrintQuotation({ project, settings }: PrintQuotationProps) {
  if (!project) return null;
  const totals = calculateProjectTotals(project, settings);

  return (
    <div className="print-only bg-white text-[#141921] p-2">
      {/* Header Kop Usaha */}
      <div className="flex items-start justify-between border-b-2 border-[#141921] pb-4 mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#141921]">
            {settings.businessName}
          </h1>
          <p className="text-xs text-[#525B6B] mt-0.5">{settings.tagline}</p>
          <p className="text-xs text-[#525B6B] mt-1">
            {settings.address} · Telp/WA: {settings.phone}
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs font-medium text-[#525B6B]">Surat Penawaran</div>
          <div className="font-mono text-lg font-semibold text-[#141921] tabular-nums">
            {project.code}
          </div>
          <div className="text-xs text-[#525B6B] mt-0.5 tabular-nums">
            Tanggal: {project.surveyDate}
          </div>
        </div>
      </div>

      {/* Info Klien */}
      <div className="grid grid-cols-2 gap-6 mb-6 text-xs">
        <div>
          <div className="text-[#525B6B] mb-1">Ditujukan kepada</div>
          <div className="font-semibold text-sm text-[#141921]">{project.clientName}</div>
          <div className="text-[#334155] mt-0.5">{project.clientPhone || '-'}</div>
          <div className="text-[#334155] mt-0.5">{project.address || '-'}</div>
        </div>
        <div className="text-right">
          <div className="text-[#525B6B] mb-1">Ringkasan Unit</div>
          <div className="font-semibold text-sm tabular-nums">{totals.totalUnits} unit jendela</div>
          {project.installDate && (
            <div className="text-[#334155] mt-0.5 tabular-nums">
              Target pasang: {project.installDate}
            </div>
          )}
        </div>
      </div>

      {/* Tabel Rincian */}
      <table className="w-full text-xs border-collapse mb-6">
        <thead>
          <tr className="border-y border-[#141921] bg-[#F4F5F7]">
            <th className="py-2 px-2 text-left font-semibold">No</th>
            <th className="py-2 px-2 text-left font-semibold">Ruangan & Spesifikasi</th>
            <th className="py-2 px-2 text-right font-semibold">Ukuran (cm)</th>
            <th className="py-2 px-2 text-right font-semibold">Qty</th>
            <th className="py-2 px-2 text-right font-semibold">Kebutuhan</th>
            <th className="py-2 px-2 text-right font-semibold">Total</th>
          </tr>
        </thead>
        <tbody>
          {groupWindowsByRoom(project.windows).map((group, gIdx) => (
            <Fragment key={group.key}>
              {group.items.length > 1 && (
                <tr className="bg-[#F9FAFB] border-b border-[#E2E5EC]">
                  <td className="py-1.5 px-2 font-mono font-semibold text-[#141921]">{gIdx + 1}</td>
                  <td colSpan={4} className="py-1.5 px-2 font-semibold text-[#141921]">
                    {group.roomName}{' '}
                    <span className="font-normal text-[#525B6B]">
                      ({group.items.length} ukuran · {group.totalUnits} unit)
                    </span>
                  </td>
                  <td className="py-1.5 px-2 text-right font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                    {formatRupiah(group.totalSell)}
                  </td>
                </tr>
              )}
              {group.items.map((w, iIdx) => (
                <tr key={w.id} className="border-b border-[#E2E5EC] align-top">
                  <td className="py-2.5 px-2 font-mono tabular-nums">
                    {group.items.length > 1 ? `${gIdx + 1}.${iIdx + 1}` : gIdx + 1}
                  </td>
                  <td className="py-2.5 px-2">
                    <div className="font-semibold text-[#141921]">
                      {group.items.length > 1
                        ? w.unitLabel?.trim() || `Unit ${iIdx + 1}`
                        : w.unitLabel?.trim()
                        ? `${group.roomName} — ${w.unitLabel.trim()}`
                        : group.roomName}
                    </div>
                    <div className="text-[#334155] mt-0.5">{w.productNameSnapshot}</div>
                    {w.includeSheer && w.sheerProductNameSnapshot && (
                      <div className="text-[#525B6B]">+ Vitrase: {w.sheerProductNameSnapshot}</div>
                    )}
                    {w.notes && <div className="text-[#525B6B] italic mt-0.5">{w.notes}</div>}
                  </td>
                  <td className="py-2.5 px-2 text-right font-mono tabular-nums whitespace-nowrap">
                    {w.widthCm} × {w.heightCm}
                  </td>
                  <td className="py-2.5 px-2 text-right font-mono tabular-nums">{w.qty}</td>
                  <td className="py-2.5 px-2 text-right text-[#334155] max-w-[160px]">
                    {w.calc.breakdownText}
                  </td>
                  <td className="py-2.5 px-2 text-right font-mono font-semibold tabular-nums whitespace-nowrap">
                    {formatRupiah(w.calc.totalSell)}
                  </td>
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="flex justify-end mb-8">
        <div className="w-72 text-xs space-y-1.5">
          <div className="flex justify-between">
            <span className="text-[#525B6B]">Subtotal</span>
            <span className="font-mono tabular-nums">{formatRupiah(totals.subtotalSell)}</span>
          </div>
          {totals.discountAmount > 0 && (
            <div className="flex justify-between">
              <span className="text-[#525B6B]">Diskon</span>
              <span className="font-mono tabular-nums">-{formatRupiah(totals.discountAmount)}</span>
            </div>
          )}
          {project.transportFee > 0 && (
            <div className="flex justify-between">
              <span className="text-[#525B6B]">Transport / Kirim</span>
              <span className="font-mono tabular-nums">{formatRupiah(project.transportFee)}</span>
            </div>
          )}
          {project.includeTax && (
            <div className="flex justify-between">
              <span className="text-[#525B6B]">PPN ({settings.taxPercent}%)</span>
              <span className="font-mono tabular-nums">{formatRupiah(totals.taxAmount)}</span>
            </div>
          )}
          <div className="flex justify-between border-t border-[#141921] pt-2 text-sm font-bold">
            <span>Total Penawaran</span>
            <span className="font-mono tabular-nums">{formatRupiah(totals.grandTotal)}</span>
          </div>
          {project.dpPaid > 0 && (
            <>
              <div className="flex justify-between text-[#525B6B]">
                <span>DP Diterima</span>
                <span className="font-mono tabular-nums">{formatRupiah(project.dpPaid)}</span>
              </div>
              <div className="flex justify-between font-semibold text-[#1E5C53]">
                <span>Sisa Pelunasan</span>
                <span className="font-mono tabular-nums">{formatRupiah(totals.balanceDue)}</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Ketentuan & Tanda Tangan */}
      <div className="grid grid-cols-2 gap-8 border-t border-[#E2E5EC] pt-4 text-xs">
        <div className="space-y-1.5 text-[#334155]">
          <div className="font-semibold text-[#141921]">Ketentuan & Pembayaran</div>
          <p>{settings.quoteTerms}</p>
          <p className="font-medium">Rekening: {settings.bankInfo}</p>
          <p className="text-[#525B6B]">{settings.warrantyNote}</p>
        </div>
        <div className="grid grid-cols-2 gap-4 text-center pt-2">
          <div>
            <div className="text-[#525B6B]">Menyetujui, Klien</div>
            <div className="h-14" />
            <div className="border-t border-[#94A3B8] pt-1 font-medium">
              {project.clientName}
            </div>
          </div>
          <div>
            <div className="text-[#525B6B]">Hormat Kami,</div>
            <div className="h-14" />
            <div className="border-t border-[#94A3B8] pt-1 font-medium">
              {settings.businessName}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
