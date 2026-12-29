import { useMemo, useState } from 'react';
import { NumberInput } from './NumberInput';
import {
  ArrowLeft,
  Check,
  Copy,
  Edit3,
  MessageCircle,
  Plus,
  Printer,
  Scissors,
  Search,
  Trash2,
} from 'lucide-react';
import {
  BusinessSettings,
  ORDER_STATUS_SEQUENCE,
  OrderStatus,
  ProjectOrder,
  STATUS_META,
  WindowItem,
} from '../types/gorden';
import {
  buildWhatsAppQuoteMessage,
  calculateProjectTotals,
  formatNumber,
  formatRupiah,
  groupWindowsByRoom,
  normalizeWhatsAppPhone,
} from '../utils/calculator';

interface ProjectsViewProps {
  projects: ProjectOrder[];
  selectedProjectId: string | null;
  onSelectProject: (id: string | null) => void;
  settings: BusinessSettings;
  onUpdateProject: (id: string, patch: Partial<ProjectOrder>) => void;
  onDeleteProject: (id: string) => void;
  onDeleteWindow: (projectId: string, windowId: string) => void;
  onDuplicateWindow: (projectId: string, windowItem: WindowItem) => void;
  onEditWindowInCalc: (projectId: string, windowItem: WindowItem) => void;
  onAddWindowToProject: (projectId: string) => void;
  onAddWindowToRoom: (projectId: string, roomName: string) => void;
  onOpenNewProjectModal: () => void;
  onPrintProject: (project: ProjectOrder) => void;
  onNotify: (msg: string) => void;
}

export function ProjectsView({
  projects,
  selectedProjectId,
  onSelectProject,
  settings,
  onUpdateProject,
  onDeleteProject,
  onDeleteWindow,
  onDuplicateWindow,
  onEditWindowInCalc,
  onAddWindowToProject,
  onAddWindowToRoom,
  onOpenNewProjectModal,
  onPrintProject,
  onNotify,
}: ProjectsViewProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [detailTab, setDetailTab] = useState<'rincian' | 'potong' | 'whatsapp'>('rincian');
  const [copiedWa, setCopiedWa] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) || null,
    [projects, selectedProjectId]
  );

  // Portfolio-level KPI summary
  const summary = useMemo(() => {
    let totalPipeline = 0;
    let totalDp = 0;
    let totalOutstanding = 0;
    let activeCount = 0;

    for (const p of projects) {
      const t = calculateProjectTotals(p, settings);
      totalPipeline += t.grandTotal;
      totalDp += p.dpPaid;
      totalOutstanding += t.balanceDue;
      if (p.status !== 'lunas') activeCount += 1;
    }

    return { totalPipeline, totalDp, totalOutstanding, activeCount };
  }, [projects, settings]);

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects
      .filter((p) => (statusFilter === 'all' ? true : p.status === statusFilter))
      .filter((p) => {
        if (!q) return true;
        return (
          p.clientName.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [projects, search, statusFilter]);

  if (selectedProject) {
    const totals = calculateProjectTotals(selectedProject, settings);
    const waText = buildWhatsAppQuoteMessage(selectedProject, settings);
    const waPhone = normalizeWhatsAppPhone(selectedProject.clientPhone);
    const waHref = waPhone
      ? `https://wa.me/${waPhone}?text=${encodeURIComponent(waText)}`
      : `https://wa.me/?text=${encodeURIComponent(waText)}`;
    const statusStyle = STATUS_META[selectedProject.status];

    const handleCopyWa = async () => {
      try {
        await navigator.clipboard.writeText(waText);
        setCopiedWa(true);
        onNotify('Pesan penawaran WhatsApp disalin ke clipboard.');
        setTimeout(() => setCopiedWa(false), 2000);
      } catch {
        onNotify('Gagal menyalin otomatis. Silakan blok teks & salin manual.');
      }
    };

    return (
      <div className="space-y-5">
        {/* Top back bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2E5EC]">
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={() => onSelectProject(null)}
              className="mt-0.5 p-2 rounded-lg border border-[#E2E5EC] bg-white text-[#525B6B] hover:text-[#141921] transition-colors shrink-0"
              aria-label="Kembali ke daftar proyek"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B6B]">
                <span className="font-mono font-medium text-[#141921]">{selectedProject.code}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Survei {selectedProject.surveyDate}</span>
                <span aria-hidden="true">·</span>
                <span className={`font-semibold ${statusStyle.textClass}`}>
                  {statusStyle.label}
                </span>
              </div>
              <h1 className="font-display text-2xl font-semibold tracking-tight text-[#141921] mt-0.5">
                {selectedProject.clientName}
              </h1>
              <p className="text-xs text-[#525B6B] mt-0.5">
                {selectedProject.address || 'Alamat belum diisi'}
                {selectedProject.clientPhone ? ` · ${selectedProject.clientPhone}` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onAddWindowToProject(selectedProject.id)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah Jendela
            </button>
            <button
              type="button"
              onClick={() => onPrintProject(selectedProject)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#141921] bg-white border border-[#E2E5EC] hover:border-[#CBD2DC] rounded-lg whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Cetak / PDF
            </button>
          </div>
        </div>

        {/* Pipeline Status Selector */}
        <section className="bg-white border border-[#E2E5EC] rounded-lg p-3 sm:p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-[#525B6B]">Tahap Pesanan</span>
            <label className="flex items-center gap-2 text-xs text-[#525B6B]">
              <span>Jadwal pasang:</span>
              <input
                type="date"
                value={selectedProject.installDate || ''}
                onChange={(e) =>
                  onUpdateProject(selectedProject.id, { installDate: e.target.value })
                }
                className="px-2 py-1 text-xs font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded focus:border-[#1E5C53] focus:outline-none"
              />
            </label>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {ORDER_STATUS_SEQUENCE.map((st) => {
              const meta = STATUS_META[st];
              const active = selectedProject.status === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    onUpdateProject(selectedProject.id, { status: st });
                    onNotify(`Status diubah ke ${meta.label}.`);
                  }}
                  className={`py-2 px-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                    active
                      ? `${meta.bgClass} ${meta.textClass} ${meta.borderClass} font-semibold`
                      : 'border-[#E2E5EC] text-[#525B6B] hover:text-[#141921] hover:bg-[#FAFBFC]'
                  }`}
                >
                  {meta.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Sub-view tabs */}
        <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg w-fit">
          <button
            type="button"
            onClick={() => setDetailTab('rincian')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              detailTab === 'rincian'
                ? 'bg-white text-[#141921] shadow-xs'
                : 'text-[#525B6B] hover:text-[#141921]'
            }`}
          >
            Rincian & Harga ({selectedProject.windows.length})
          </button>
          <button
            type="button"
            onClick={() => setDetailTab('potong')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${
              detailTab === 'potong'
                ? 'bg-white text-[#141921] shadow-xs'
                : 'text-[#525B6B] hover:text-[#141921]'
            }`}
          >
            <Scissors className="w-3.5 h-3.5" />
            Rekap Bahan
          </button>
          <button
            type="button"
            onClick={() => setDetailTab('whatsapp')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${
              detailTab === 'whatsapp'
                ? 'bg-white text-[#141921] shadow-xs'
                : 'text-[#525B6B] hover:text-[#141921]'
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Kirim WA
          </button>
        </div>

        {/* Tab: Rincian & Harga */}
        {detailTab === 'rincian' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 bg-white border border-[#E2E5EC] rounded-lg overflow-hidden">
              {selectedProject.windows.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="text-sm font-medium text-[#141921]">
                    Belum ada jendela di proyek ini
                  </p>
                  <p className="text-xs text-[#525B6B] mt-1">
                    Tambahkan ukuran jendela lewat kalkulator untuk mulai menyusun penawaran.
                  </p>
                  <button
                    type="button"
                    onClick={() => onAddWindowToProject(selectedProject.id)}
                    className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Tambah Jendela Pertama
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-[#E2E5EC]">
                  {groupWindowsByRoom(selectedProject.windows).map((group, gIdx) => (
                    <div key={group.key}>
                      <div className="px-4 py-2.5 bg-[#F7F8FA] border-b border-[#EEF0F4] flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-sm font-semibold text-[#141921] truncate">
                            {gIdx + 1}. {group.roomName}
                          </span>
                          <span className="text-[11px] text-[#525B6B] whitespace-nowrap">
                            {group.items.length} ukuran · {group.totalUnits} unit
                          </span>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          {group.items.length > 1 && (
                            <span className="font-mono text-xs font-semibold text-[#141921] tabular-nums">
                              {formatRupiah(group.totalSell)}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => onAddWindowToRoom(selectedProject.id, group.roomName)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-[#1E5C53] bg-white border border-[#1E5C53]/30 hover:bg-[#1E5C53] hover:text-white rounded-md transition-colors whitespace-nowrap"
                          >
                            <Plus className="w-3 h-3" />
                            Tambah Unit
                          </button>
                        </div>
                      </div>
                      <div className="divide-y divide-[#EEF0F4]">
                        {group.items.map((w, idx) => (
                          <div
                            key={w.id}
                            className="p-4 pl-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAFBFC] transition-colors"
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <div
                                className="w-9 h-9 rounded border border-black/10 shrink-0 mt-0.5 fabric-weave"
                                style={{ backgroundColor: w.colorHexSnapshot }}
                                aria-hidden="true"
                              />
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-x-2 text-sm font-semibold text-[#141921]">
                                  <span>
                                    {w.unitLabel?.trim()
                                      ? w.unitLabel.trim()
                                      : group.items.length > 1
                                      ? `Unit ${idx + 1}`
                                      : group.roomName}
                                  </span>
                                  <span className="font-mono text-xs font-medium text-[#525B6B] tabular-nums">
                                    {w.widthCm} × {w.heightCm} cm{w.qty > 1 ? ` × ${w.qty}` : ''}
                                  </span>
                                </div>
                                <div className="text-xs text-[#334155] mt-0.5">
                                  {w.productNameSnapshot}
                                  {w.includeSheer && w.sheerProductNameSnapshot
                                    ? ` + ${w.sheerProductNameSnapshot}`
                                    : ''}
                                </div>
                                <div className="text-[11px] text-[#525B6B] mt-0.5">
                                  {w.calc.breakdownText} ·{' '}
                                  {w.mountType === 'inside' ? 'Dalam Kusen' : 'Luar Kusen'}
                                </div>
                                {w.notes && (
                                  <p className="text-[11px] text-[#525B6B] italic mt-1">{w.notes}</p>
                                )}
                              </div>
                            </div>

                            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                              <div className="font-mono text-sm font-semibold text-[#141921] tabular-nums">
                                {formatRupiah(w.calc.totalSell)}
                              </div>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => onEditWindowInCalc(selectedProject.id, w)}
                                  className="p-1.5 rounded text-[#525B6B] hover:text-[#1E5C53] hover:bg-[#EEF0F4] transition-colors"
                                  title="Edit di Kalkulator"
                                  aria-label="Edit di Kalkulator"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onDuplicateWindow(selectedProject.id, w)}
                                  className="p-1.5 rounded text-[#525B6B] hover:text-[#141921] hover:bg-[#EEF0F4] transition-colors"
                                  title="Duplikat ke ruangan yang sama"
                                  aria-label="Duplikat ke ruangan yang sama"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onDeleteWindow(selectedProject.id, w.id)}
                                  className="p-1.5 rounded text-[#525B6B] hover:text-red-600 hover:bg-red-50 transition-colors"
                                  title="Hapus jendela"
                                  aria-label="Hapus jendela"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Financial Panel */}
            <div className="lg:col-span-4 bg-white border border-[#E2E5EC] rounded-lg p-4 sm:p-5 space-y-4">
              <h2 className="text-sm font-semibold text-[#141921]">Ringkasan Tagihan</h2>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#525B6B]">Subtotal ({totals.totalUnits} unit)</span>
                  <span className="font-mono font-medium tabular-nums">
                    {formatRupiah(totals.subtotalSell)}
                  </span>
                </div>

                {/* Discount */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[#525B6B]">Diskon</span>
                    <div className="flex items-center gap-1 p-0.5 bg-[#EEF0F4] rounded">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateProject(selectedProject.id, { discountType: 'percent' })
                        }
                        className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                          selectedProject.discountType === 'percent'
                            ? 'bg-white text-[#141921] shadow-xs'
                            : 'text-[#525B6B]'
                        }`}
                      >
                        %
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateProject(selectedProject.id, { discountType: 'nominal' })
                        }
                        className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                          selectedProject.discountType === 'nominal'
                            ? 'bg-white text-[#141921] shadow-xs'
                            : 'text-[#525B6B]'
                        }`}
                      >
                        Rp
                      </button>
                    </div>
                  </div>
                  <NumberInput
                    min={0}
                    value={selectedProject.discountValue}
                    showZero={false}
                    emptyFallback={0}
                    onValueChange={(val) =>
                      onUpdateProject(selectedProject.id, { discountValue: val ?? 0 })
                    }
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                  />
                </div>

                {/* Transport fee */}
                <div>
                  <label className="block text-[#525B6B] mb-1">Biaya Transport / Kirim (Rp)</label>
                  <NumberInput
                    integer
                    min={0}
                    value={selectedProject.transportFee}
                    showZero={false}
                    emptyFallback={0}
                    onValueChange={(val) =>
                      onUpdateProject(selectedProject.id, { transportFee: val ?? 0 })
                    }
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                  />
                </div>

                {/* PPN toggle */}
                <label className="flex items-center justify-between cursor-pointer pt-1">
                  <span className="text-[#525B6B]">Sertakan PPN {settings.taxPercent}%</span>
                  <input
                    type="checkbox"
                    checked={selectedProject.includeTax}
                    onChange={(e) =>
                      onUpdateProject(selectedProject.id, { includeTax: e.target.checked })
                    }
                    className="accent-[#1E5C53] w-4 h-4"
                  />
                </label>

                <div className="pt-3 border-t border-[#E2E5EC] space-y-1.5">
                  {totals.discountAmount > 0 && (
                    <div className="flex justify-between text-[#525B6B]">
                      <span>Potongan Diskon</span>
                      <span className="font-mono tabular-nums">
                        -{formatRupiah(totals.discountAmount)}
                      </span>
                    </div>
                  )}
                  {selectedProject.includeTax && (
                    <div className="flex justify-between text-[#525B6B]">
                      <span>PPN ({settings.taxPercent}%)</span>
                      <span className="font-mono tabular-nums">
                        {formatRupiah(totals.taxAmount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-[#141921] pt-1">
                    <span>Total Akhir</span>
                    <span className="font-mono tabular-nums">
                      {formatRupiah(totals.grandTotal)}
                    </span>
                  </div>
                </div>

                {/* DP Input */}
                <div className="pt-3 border-t border-[#E2E5EC] space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[#525B6B] font-medium">DP Diterima (Rp)</label>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateProject(selectedProject.id, {
                          dpPaid: Math.round(totals.grandTotal * 0.5),
                        })
                      }
                      className="text-[11px] font-medium text-[#1E5C53] hover:underline"
                    >
                      Set DP 50%
                    </button>
                  </div>
                  <NumberInput
                    integer
                    min={0}
                    value={selectedProject.dpPaid}
                    showZero={false}
                    emptyFallback={0}
                    onValueChange={(val) =>
                      onUpdateProject(selectedProject.id, { dpPaid: val ?? 0 })
                    }
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                  />
                  <div className="flex justify-between text-sm font-semibold">
                    <span className="text-[#525B6B]">Sisa Pelunasan</span>
                    <span className="font-mono text-[#1E5C53] tabular-nums">
                      {formatRupiah(totals.balanceDue)}
                    </span>
                  </div>
                </div>

                {/* Internal Profit Preview (SharpPoint only) */}
                {totals.sharpPointItemCount > 0 && (
                  <div className="pt-3 border-t border-[#E2E5EC] text-[11px] text-[#525B6B] space-y-1">
                    {totals.sharpPointItemCount < totals.totalItemCount && (
                      <div className="text-[10px] font-medium text-[#355A55]">
                        Khusus SharpPoint ({totals.sharpPointItemCount} dari {totals.totalItemCount} item)
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Estimasi Total Modal</span>
                      <span className="font-mono tabular-nums">
                        {formatRupiah(totals.subtotalCost)}
                      </span>
                    </div>
                    <div className="flex justify-between font-semibold text-[#141921]">
                      <span>Estimasi Laba Bersih</span>
                      <span className="font-mono tabular-nums text-[#1E5C53]">
                        {formatRupiah(totals.estimatedProfit)} ({totals.marginPercent}%)
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Project notes & delete */}
              <div className="pt-3 border-t border-[#E2E5EC] space-y-3">
                <div>
                  <label className="block text-xs font-medium text-[#525B6B] mb-1">
                    Catatan Internal Proyek
                  </label>
                  <textarea
                    rows={2}
                    value={selectedProject.notes}
                    onChange={(e) =>
                      onUpdateProject(selectedProject.id, { notes: e.target.value })
                    }
                    placeholder="Catatan warna, permintaan khusus klien..."
                    className="w-full px-3 py-2 text-xs bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
                  />
                </div>

                {confirmDeleteId === selectedProject.id ? (
                  <div className="flex items-center justify-between gap-2 p-2.5 bg-red-50 border border-red-200 rounded-lg text-xs">
                    <span className="text-red-800 font-medium">Hapus proyek ini?</span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2.5 py-1 bg-white border border-red-200 rounded text-[#141921]"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteProject(selectedProject.id);
                          setConfirmDeleteId(null);
                        }}
                        className="px-2.5 py-1 bg-red-600 text-white rounded font-medium"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(selectedProject.id)}
                    className="text-xs text-red-600 hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Hapus proyek ini
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab: Rekap Potong & Bahan */}
        {detailTab === 'potong' && (
          <div className="bg-white border border-[#E2E5EC] rounded-lg p-5 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-[#141921]">
                Rekap Belanja & Potong Bahan (Tukang Jahit / Pabrik)
              </h2>
              <p className="text-xs text-[#525B6B] mt-0.5">
                Akumulasi seluruh jendela dalam proyek {selectedProject.code} agar tidak salah order kain, rel, atau ukuran blinds.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 py-4 border-y border-[#E2E5EC]">
              <div>
                <div className="text-[11px] text-[#525B6B]">Kain Utama</div>
                <div className="font-mono text-lg font-semibold text-[#141921] tabular-nums mt-0.5">
                  {formatNumber(totals.totalMainFabricMeters, 1)} m
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#525B6B]">Kain Vitrase</div>
                <div className="font-mono text-lg font-semibold text-[#141921] tabular-nums mt-0.5">
                  {formatNumber(totals.totalSheerFabricMeters, 1)} m
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#525B6B]">Total Rel / Box</div>
                <div className="font-mono text-lg font-semibold text-[#141921] tabular-nums mt-0.5">
                  {formatNumber(totals.totalRailMeters + totals.totalSheerRailMeters, 1)} m
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#525B6B]">Ring / Hook</div>
                <div className="font-mono text-lg font-semibold text-[#141921] tabular-nums mt-0.5">
                  {totals.totalRingsHooks} pcs
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#525B6B]">Bracket</div>
                <div className="font-mono text-lg font-semibold text-[#141921] tabular-nums mt-0.5">
                  {totals.totalBrackets} pcs
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#525B6B]">Luas Blinds</div>
                <div className="font-mono text-lg font-semibold text-[#141921] tabular-nums mt-0.5">
                  {formatNumber(totals.totalBlindsM2, 2)} m²
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[#E2E5EC] text-[#525B6B]">
                    <th className="py-2 pr-3 text-left font-medium">Ruangan</th>
                    <th className="py-2 px-3 text-left font-medium">Produk</th>
                    <th className="py-2 px-3 text-right font-medium">Ukuran (L×T)</th>
                    <th className="py-2 px-3 text-right font-medium">Qty</th>
                    <th className="py-2 pl-3 text-left font-medium">Detail Potong</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E5EC]">
                  {groupWindowsByRoom(selectedProject.windows).flatMap((group) =>
                    group.items.map((w, iIdx) => (
                      <tr key={w.id}>
                        <td className="py-2.5 pr-3">
                          <div className="font-medium text-[#141921]">{group.roomName}</div>
                          {(w.unitLabel?.trim() || group.items.length > 1) && (
                            <div className="text-[11px] text-[#525B6B]">
                              {w.unitLabel?.trim() || `Unit ${iIdx + 1}`}
                            </div>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-[#334155]">{w.productNameSnapshot}</td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums whitespace-nowrap">
                          {w.widthCm} × {w.heightCm} cm
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums">{w.qty}</td>
                        <td className="py-2.5 pl-3 text-[#525B6B]">
                          {w.calc.breakdownText}
                          {w.calc.railMetersMain > 0
                            ? ` · Rel ${formatNumber(w.calc.railMetersMain, 1)} m`
                            : ''}
                          {w.notes ? ` · ${w.notes}` : ''}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: WhatsApp Quote */}
        {detailTab === 'whatsapp' && (
          <div className="bg-white border border-[#E2E5EC] rounded-lg p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-[#141921]">
                  Format Penawaran WhatsApp
                </h2>
                <p className="text-xs text-[#525B6B] mt-0.5">
                  Siap langsung dikirim ke nomor {selectedProject.clientPhone || 'klien'} dengan rincian rapi & info transfer.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyWa}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#141921] bg-white border border-[#E2E5EC] hover:border-[#CBD2DC] rounded-lg whitespace-nowrap"
                >
                  {copiedWa ? <Check className="w-3.5 h-3.5 text-[#1E5C53]" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedWa ? 'Tersalin' : 'Salin Teks'}
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Buka WhatsApp
                </a>
              </div>
            </div>

            <pre className="p-4 bg-[#FAFBFC] border border-[#E2E5EC] rounded-lg text-xs font-mono leading-relaxed whitespace-pre-wrap text-[#141921] overflow-x-auto">
              {waText}
            </pre>
          </div>
        )}
      </div>
    );
  }

  // Projects List Overview
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[#E2E5EC]">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#141921]">
            Daftar Survei & Proyek
          </h1>
          <p className="text-sm text-[#525B6B] mt-0.5">
            Pantau status penawaran dari survei awal, DP masuk, produksi, hingga pelunasan.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenNewProjectModal}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          Buat Proyek Baru
        </button>
      </div>

      {/* Clean 4-column summary strip (no nested boxes, hairline divided) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-6 bg-white border border-[#E2E5EC] rounded-lg p-4 sm:p-5">
        <div>
          <div className="text-xs text-[#525B6B]">Proyek Aktif</div>
          <div className="font-mono text-xl sm:text-2xl font-semibold text-[#141921] tabular-nums mt-1">
            {summary.activeCount}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#525B6B]">Total Nilai Pipeline</div>
          <div className="font-mono text-xl sm:text-2xl font-semibold text-[#141921] tabular-nums mt-1">
            {formatRupiah(summary.totalPipeline)}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#525B6B]">Total DP Masuk</div>
          <div className="font-mono text-xl sm:text-2xl font-semibold text-[#1E5C53] tabular-nums mt-1">
            {formatRupiah(summary.totalDp)}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#525B6B]">Sisa Piutang / Tagihan</div>
          <div className="font-mono text-xl sm:text-2xl font-semibold text-[#141921] tabular-nums mt-1">
            {formatRupiah(summary.totalOutstanding)}
          </div>
        </div>
      </div>

      {/* Search + status filter bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#525B6B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari klien, kode, atau alamat..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E5EC] rounded-lg focus:border-[#1E5C53] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#EEF0F4] rounded-lg overflow-x-auto max-w-full">
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              statusFilter === 'all'
                ? 'bg-white text-[#141921] shadow-xs'
                : 'text-[#525B6B] hover:text-[#141921]'
            }`}
          >
            Semua
          </button>
          {ORDER_STATUS_SEQUENCE.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === st
                  ? 'bg-white text-[#141921] shadow-xs'
                  : 'text-[#525B6B] hover:text-[#141921]'
              }`}
            >
              {STATUS_META[st].label}
            </button>
          ))}
        </div>
      </div>

      {/* Table / List */}
      <div className="bg-white border border-[#E2E5EC] rounded-lg overflow-hidden">
        {filteredProjects.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-medium text-[#141921]">
              Tidak ada proyek yang sesuai filter
            </p>
            <p className="text-xs text-[#525B6B] mt-1">
              Ubah kata kunci pencarian atau buat survei klien baru.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E5EC] text-xs text-[#525B6B] bg-[#FAFBFC]">
                  <th className="py-3 px-4 text-left font-medium">Klien & Kode</th>
                  <th className="py-3 px-4 text-left font-medium hidden md:table-cell">Lokasi</th>
                  <th className="py-3 px-4 text-left font-medium">Status</th>
                  <th className="py-3 px-4 text-right font-medium hidden sm:table-cell">Unit</th>
                  <th className="py-3 px-4 text-right font-medium">Total</th>
                  <th className="py-3 px-4 text-right font-medium hidden lg:table-cell">Sisa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E5EC]">
                {filteredProjects.map((project) => {
                  const t = calculateProjectTotals(project, settings);
                  const meta = STATUS_META[project.status];
                  return (
                    <tr
                      key={project.id}
                      onClick={() => onSelectProject(project.id)}
                      className="cursor-pointer hover:bg-[#FAFBFC] transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-[#141921]">{project.clientName}</div>
                        <div className="text-xs text-[#525B6B] font-mono tabular-nums mt-0.5">
                          {project.code} · {project.surveyDate}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#525B6B] hidden md:table-cell max-w-[260px] truncate">
                        {project.address || '-'}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`text-xs font-semibold ${meta.textClass}`}>
                          {meta.label}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs text-[#525B6B] tabular-nums hidden sm:table-cell">
                        {t.totalUnits}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-semibold text-[#141921] tabular-nums whitespace-nowrap">
                        {formatRupiah(t.grandTotal)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs text-[#525B6B] tabular-nums hidden lg:table-cell whitespace-nowrap">
                        {t.balanceDue > 0 ? formatRupiah(t.balanceDue) : 'Lunas'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
