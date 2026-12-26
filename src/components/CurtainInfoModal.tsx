import { Info, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export type CurtainInfoTopic =
  | 'fullness'
  | 'sewing'
  | 'patternType'
  | 'patternMatch'
  | 'patternRepeat'
  | 'headingStyle'
  | 'openingType'
  | 'mountingType';

interface TopicContent {
  title: string;
  subtitle: string;
  paragraphs: string[];
  bullets?: { label: string; desc: string }[];
  example?: string;
}

const TOPIC_MAP: Record<CurtainInfoTopic, TopicContent> = {
  fullness: {
    title: 'Fullness Gorden (Kerutan)',
    subtitle: 'Rasio lebar kain terhadap lebar bidang jendela',
    paragraphs: [
      'Fullness menentukan seberapa rapat dan jatuh gelombang lipatan gorden saat terpasang. Makin besar angkanya, makin banyak kain yang dipakai dan makin mewah tampilannya.',
      'Standar resmi Harmony Interior adalah 2,5×. Contoh: untuk jendela lebar 200 cm, kebutuhan lebar kain menjadi 200 × 2,5 = 500 cm.',
    ],
    bullets: [
      { label: '2,0× (Ringkas)', desc: 'Lipatan lebih landai, ekonomis untuk ruang minimalis atau vitrase.' },
      { label: '2,5× (Standar Harmony)', desc: 'Gelombang proporsional dan rapi untuk hampir semua model gorden.' },
      { label: '3,0× (Penuh / Mewah)', desc: 'Kerutan sangat rapat, cocok untuk ruang tamu besar, aula, atau hotel.' },
    ],
  },
  sewing: {
    title: 'Metode Jahit & Toleransi',
    subtitle: 'Tambahan tinggi kain untuk lipatan atas dan bawah',
    paragraphs: [
      'Tinggi potong kain selalu ditambah toleransi (A) di luar tinggi jadi gorden agar penjahit memiliki sisa untuk lipatan kepala atas (buckram/smokering) dan kelim pemberat bawah.',
    ],
    bullets: [
      { label: 'Standar · 30 cm', desc: 'Toleransi tetap 30 cm. Umum dipakai untuk lipatan bawah lebar dan cadangan susut/perapian lantai.' },
      { label: 'Hemat Kain (10–25 cm)', desc: 'Dipakai agar tinggi potong tetap masuk ke dalam lebar kain atau menekan pemakaian bahan. Pemberat bawah memanfaatkan sisa potongan utama sehingga tidak menambah meter kain.' },
    ],
  },
  patternType: {
    title: 'Motif Kain',
    subtitle: 'Perbedaan perhitungan kain polos dan kain bermotif',
    paragraphs: [
      'Pada kain polos, tinggi potong cukup dihitung dari Tinggi Jadi + Toleransi (T + A). Jika muat dalam lebar kain, kain dapat dipasang melintang (utuh).',
      'Pada kain bermotif, motif tidak boleh terpotong di sambungan antar panel maupun di batas atas/bawah. Karena itu, panjang potong dibulatkan ke kelipatan utuh pengulangan motif (pattern repeat).',
    ],
    bullets: [
      { label: 'Polos', desc: 'Perhitungan standar tanpa pembulatan repeat motif.' },
      { label: 'Bermotif', desc: 'Wajib mengisi jarak repeat dan memilih jenis sambungan agar motif tetap nyambung.' },
    ],
  },
  patternMatch: {
    title: 'Jenis Sambungan (Metode Sambung)',
    subtitle: 'Cara motif kain bertemu antar panel yang bersebelahan',
    paragraphs: [
      'Informasi ini biasanya tertera pada label belakang sampel kain (Straight, Half-Drop, atau Railroaded). Memilih jenis sambungan yang tepat mencegah kekurangan kain saat produksi.',
    ],
    bullets: [
      {
        label: 'Straight Match (Sejajar)',
        desc: 'Motif pada panel kiri dan kanan sejajar lurus secara horizontal. Kain wajib dipotong vertikal (Metode Panel) dengan panjang potong dibulatkan ke kelipatan repeat vertikal.',
      },
      {
        label: 'Half-Drop Match (Selang-seling)',
        desc: 'Motif panel sebelah bergeser setengah repeat ke bawah. Untuk keamanan pemesanan di workshop, kalkulator menambahkan +1 repeat penuh pada setiap panel.',
      },
      {
        label: 'Railroaded (Horizontal)',
        desc: 'Motif dicetak menyamping mengikuti panjang gulungan. Jika T + A < lebar kain, kain tetap dipotong utuh horizontal tanpa sambungan vertikal, lalu lebar kebutuhan dibulatkan ke kelipatan repeat horizontal.',
      },
    ],
    example:
      'Rumus cepat (T = 220 cm, A = 25 cm, Repeat = 64 cm): Straight butuh 4 repeat (256 cm/panel). Half-Drop aman butuh 4 + 1 = 5 repeat (320 cm/panel).',
  },
  patternRepeat: {
    title: 'Pattern Repeat (cm)',
    subtitle: 'Jarak pengulangan satu siklus motif pada kain',
    paragraphs: [
      'Pattern repeat adalah jarak (dalam cm) dari satu titik motif hingga motif yang sama muncul kembali secara persis.',
      'Angka ini biasanya tertulis pada hangtag atau katalog pabrik kain. Jika tidak tercantum, ukur manual dengan meteran dari ujung satu motif ke ujung motif identik berikutnya.',
    ],
    bullets: [
      { label: 'Straight & Half-Drop', desc: 'Masukkan repeat vertikal (arah memanjang gulungan / atas ke bawah gorden).' },
      { label: 'Railroaded', desc: 'Masukkan repeat horizontal (arah menyamping mengikuti lebar jadi gorden jika T + A < W).' },
    ],
    example:
      'Contoh: jika bunga besar berulang setiap 64 cm, isi 64. Jika T + A = 245 cm, ceil(245 ÷ 64) = 4 repeat → 4 × 64 = 256 cm per panel.',
  },
  headingStyle: {
    title: 'Model Kepala / Jahitan',
    subtitle: 'Jenis lipatan atas gorden & kesesuaian rel',
    paragraphs: [
      'Model kepala gorden memengaruhi tampilan gelombang lipatan, jenis rel/tiang yang dibutuhkan, serta catatan kerja untuk tim jahit.',
    ],
    bullets: [
      { label: 'Smokering (Eyelet)', desc: 'Ring lubang di bagian atas kain. Menggunakan rel pipa bundar dan mudah digeser.' },
      { label: 'Lipit / Plisket (Pinch Pleat)', desc: 'Lipatan cubit rapi dengan kawat S/hook. Cocok untuk rel kotak (track) maupun box plafon.' },
      { label: 'S-Fold (Ripple Fold)', desc: 'Gelombang simetris berbentuk huruf S yang modern dan mewah. Memakai rel & pita khusus ripple.' },
      { label: 'Cantol / Hook', desc: 'Model pita polos dengan pengait biasa, praktis untuk anggaran ekonomis atau vitrase.' },
    ],
  },
  openingType: {
    title: 'Tipe Bukaan & Penyesuaian Tassel',
    subtitle: 'Arah tarik gorden saat dibuka & jumlah pengikat',
    paragraphs: [
      'Menentukan tipe bukaan sejak survei membantu tim jahit membagi panel serta mencegah kelebihan pembelian tassel dan hook.',
    ],
    bullets: [
      { label: 'Belah Tengah (Center Open)', desc: 'Gorden membuka ke sisi kiri dan kanan. Tassel & Hook otomatis dihitung 1 pasang (2 pcs) per unit.' },
      { label: 'Satu Arah (Tarik Kiri / Kanan)', desc: 'Seluruh kain ditarik ke satu sisi saja. Tassel & Hook otomatis dihitung 1 pcs (½ pasang) per unit.' },
    ],
  },
  mountingType: {
    title: 'Tipe Pasang Rel',
    subtitle: 'Posisi dudukan rel terhadap kusen atau plafon',
    paragraphs: [
      'Menentukan tipe pasang sejak survei membantu tim pemasangan menyiapkan bracket yang tepat serta memastikan ruang cukup untuk double rail.',
    ],
    bullets: [
      { label: 'Dalam Kusen (Inside Mount)', desc: 'Rel dipasang di dalam rongga kusen jendela. Periksa kedalaman kusen (±10–12 cm untuk double rail).' },
      { label: 'Luar Kusen (Outside Mount)', desc: 'Rel dipasang menempel dinding di atas/luar kusen. Lebar rel dilebihkan +20 cm (+10 cm kiri & kanan).' },
      { label: 'Plafon / Box Gorden', desc: 'Rel menempel langsung di plafon atau tersembunyi di dalam drop ceiling / box gorden.' },
    ],
  },
};

export function CurtainInfoTrigger({ topic }: { topic: CurtainInfoTopic }) {
  const [open, setOpen] = useState(false);
  const content = TOPIC_MAP[topic];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        }}
        title={`Penjelasan: ${content.title}`}
        aria-label={`Penjelasan ${content.title}`}
        className="inline-flex items-center justify-center w-4 h-4 rounded-full text-[#6B7482] hover:text-[#1E5C53] hover:bg-[#1E5C53]/10 transition-colors cursor-pointer"
      >
        <Info className="w-3.5 h-3.5" />
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#141921]/50 backdrop-blur-[1px]"
            onClick={() => setOpen(false)}
          >
            <div
              className="bg-white rounded-xl border border-[#E2E5EC] shadow-xl w-full max-w-md max-h-[85vh] overflow-y-auto p-5 space-y-3"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={content.title}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-[#141921]">{content.title}</h3>
                  <p className="text-xs text-[#525B6B] mt-0.5">{content.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup panduan"
                  className="p-1 rounded-lg text-[#525B6B] hover:bg-[#EEF0F4] hover:text-[#141921]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2 text-xs text-[#334155] leading-relaxed">
                {content.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {content.bullets && (
                <div className="space-y-1.5 pt-1">
                  {content.bullets.map((b, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-[#FAFBFC] border border-[#E2E5EC] text-xs"
                    >
                      <div className="font-semibold text-[#1E5C53]">{b.label}</div>
                      <div className="text-[#525B6B] mt-0.5 leading-relaxed">{b.desc}</div>
                    </div>
                  ))}
                </div>
              )}

              {content.example && (
                <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900 leading-relaxed">
                  <strong>Contoh:</strong> {content.example}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
