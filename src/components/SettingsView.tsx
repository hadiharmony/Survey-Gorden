import { useRef, useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { AppDataState, BusinessSettings, RailType } from '../types/gorden';
import { exportAppDataToJson, parseImportedBackup } from '../utils/storage';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsViewProps {
  settings: BusinessSettings;
  fullState: AppDataState;
  onUpdateSettings: (patch: Partial<BusinessSettings>) => void;
  onRestoreBackup: (data: AppDataState) => void;
  onResetSeed: () => void;
  onNotify: (msg: string) => void;
}

export function SettingsView({
  settings,
  fullState,
  onUpdateSettings,
  onRestoreBackup,
  onResetSeed,
  onNotify,
}: SettingsViewProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const restored = parseImportedBackup(text);
      onRestoreBackup(restored);
      onNotify('Cadangan data berhasil dipulihkan.');
    } catch {
      onNotify('File cadangan tidak valid. Pastikan memakai file JSON dari UkurGorden.');
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const updateRailPrice = (railKey: RailType, field: 'sellPerMeter' | 'costPerMeter', val: number) => {
    onUpdateSettings({
      railPrices: {
        ...settings.railPrices,
        [railKey]: {
          ...settings.railPrices[railKey],
          [field]: Math.max(0, val),
        },
      },
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="pb-4 border-b border-[#E2E5EC]">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-[#141921]">
          Pengaturan Usaha & Tarif
        </h1>
        <p className="text-sm text-[#525B6B] mt-0.5">
          Sesuaikan identitas kop penawaran, standar perhitungan jahit/blinds, serta cadangan data perangkat.
        </p>
      </div>

      {/* Business Identity */}
      <section className="bg-white border border-[#E2E5EC] rounded-lg p-5 space-y-4">
        <h2 className="text-sm font-semibold text-[#141921]">
          01. Identitas Workshop & Kop Penawaran
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-medium text-[#525B6B] mb-1">Nama Usaha</label>
            <input
              type="text"
              value={settings.businessName}
              onChange={(e) => onUpdateSettings({ businessName: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-medium text-[#525B6B] mb-1">No. WhatsApp / Telepon</label>
            <input
              type="text"
              value={settings.phone}
              onChange={(e) => onUpdateSettings({ phone: e.target.value })}
              className="w-full px-3 py-2 text-sm font-mono bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-medium text-[#525B6B] mb-1">Alamat Workshop / Toko</label>
            <input
              type="text"
              value={settings.address}
              onChange={(e) => onUpdateSettings({ address: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-medium text-[#525B6B] mb-1">Informasi Rekening</label>
            <input
              type="text"
              value={settings.bankInfo}
              onChange={(e) => onUpdateSettings({ bankInfo: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-medium text-[#525B6B] mb-1">
              Ketentuan DP & Produksi (muncul di WA & PDF)
            </label>
            <textarea
              rows={2}
              value={settings.quoteTerms}
              onChange={(e) => onUpdateSettings({ quoteTerms: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-medium text-[#525B6B] mb-1">Catatan Garansi</label>
            <input
              type="text"
              value={settings.warrantyNote}
              onChange={(e) => onUpdateSettings({ warrantyNote: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Default Pricing & Formulas */}
      <section className="bg-white border border-[#E2E5EC] rounded-lg p-5 space-y-4">
        <h2 className="text-sm font-semibold text-[#141921]">
          02. Standar Biaya & Rumus Kalkulator
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block font-medium text-[#525B6B] mb-1">Min. Luas Blinds (m²)</label>
            <input
              type="number"
              step={0.1}
              min={0.5}
              value={settings.minBlindsM2}
              onChange={(e) => onUpdateSettings({ minBlindsM2: Math.max(0.5, Number(e.target.value)) })}
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-medium text-[#525B6B] mb-1">Jasa Jahit Jual (Rp/m)</label>
            <input
              type="number"
              step={1000}
              value={settings.sewingSellPerMeter}
              onChange={(e) =>
                onUpdateSettings({ sewingSellPerMeter: Math.max(0, Number(e.target.value)) })
              }
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-medium text-[#525B6B] mb-1">Jasa Jahit Modal (Rp/m)</label>
            <input
              type="number"
              step={1000}
              value={settings.sewingCostPerMeter}
              onChange={(e) =>
                onUpdateSettings({ sewingCostPerMeter: Math.max(0, Number(e.target.value)) })
              }
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-medium text-[#525B6B] mb-1">Jasa Pasang Jual (Rp/unit)</label>
            <input
              type="number"
              step={5000}
              value={settings.installFeePerUnit}
              onChange={(e) =>
                onUpdateSettings({ installFeePerUnit: Math.max(0, Number(e.target.value)) })
              }
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-medium text-[#525B6B] mb-1">Cover Box Blinds (Rp/m)</label>
            <input
              type="number"
              step={5000}
              value={settings.boxCoverPricePerMeter}
              onChange={(e) =>
                onUpdateSettings({ boxCoverPricePerMeter: Math.max(0, Number(e.target.value)) })
              }
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-medium text-[#525B6B] mb-1">Tarif PPN (%)</label>
            <input
              type="number"
              min={0}
              max={25}
              value={settings.taxPercent}
              onChange={(e) => onUpdateSettings({ taxPercent: Math.max(0, Number(e.target.value)) })}
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
        </div>

        {/* Rail prices table */}
        <div className="pt-3 border-t border-[#E2E5EC]">
          <h3 className="text-xs font-semibold text-[#141921] mb-2.5">Harga Rel Gorden (per meter)</h3>
          <div className="space-y-2.5">
            {(Object.keys(settings.railPrices) as RailType[]).map((key) => {
              const rail = settings.railPrices[key];
              return (
                <div key={key} className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center text-xs">
                  <span className="font-medium text-[#334155]">{rail.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#525B6B] w-11 shrink-0">Modal</span>
                    <input
                      type="number"
                      step={1000}
                      value={rail.costPerMeter}
                      onChange={(e) => updateRailPrice(key, 'costPerMeter', Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-md"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#525B6B] w-11 shrink-0">Jual</span>
                    <input
                      type="number"
                      step={1000}
                      value={rail.sellPerMeter}
                      onChange={(e) => updateRailPrice(key, 'sellPerMeter', Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-md"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SharpPoint Roller Blinds Matrix Discounts */}
      <section className="bg-white border border-[#E2E5EC] rounded-lg p-5 space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-[#141921]">
            03. Diskon Dealer &amp; Instalasi SharpPoint (Roller, Vertical, Venetian, Wooden, Zebra, Monsoon &amp; PVC Strip)
          </h2>
          <p className="text-xs text-[#525B6B] mt-0.5">
            Harga di katalog adalah harga jual sebelum diskon. Atur diskon modal dealer, diskon klien item <strong>Non-Motorized</strong> (default 30%), dan diskon klien item <strong>Motorized System</strong> seperti motor, remote control &amp; track/box motorized (default 20%).
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-xs">
          <div>
            <label className="block font-medium text-[#525B6B] mb-1">Diskon Dealer / Modal (%)</label>
            <input
              type="number"
              min={0}
              max={80}
              value={settings.rollerDealerDiscountPct}
              onChange={(e) =>
                onUpdateSettings({
                  rollerDealerDiscountPct: Math.max(0, Math.min(80, Number(e.target.value))),
                })
              }
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-medium text-[#525B6B] mb-1">Diskon Non-Motorized (%)</label>
            <input
              type="number"
              min={0}
              max={60}
              value={settings.rollerClientDiscountPct}
              onChange={(e) =>
                onUpdateSettings({
                  rollerClientDiscountPct: Math.max(0, Math.min(60, Number(e.target.value))),
                })
              }
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-medium text-[#525B6B] mb-1">Diskon Motorized (%)</label>
            <input
              type="number"
              min={0}
              max={60}
              value={settings.rollerMotorizedClientDiscountPct}
              onChange={(e) =>
                onUpdateSettings({
                  rollerMotorizedClientDiscountPct: Math.max(
                    0,
                    Math.min(60, Number(e.target.value))
                  ),
                })
              }
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-medium text-[#525B6B] mb-1">Pasang Surabaya (Rp/m²)</label>
            <input
              type="number"
              step={1000}
              min={0}
              value={settings.rollerInstallRatePerM2}
              onChange={(e) =>
                onUpdateSettings({
                  rollerInstallRatePerM2: Math.max(0, Number(e.target.value)),
                })
              }
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-medium text-[#525B6B] mb-1">Min. Charge Pasang (m²)</label>
            <input
              type="number"
              min={1}
              value={settings.rollerInstallMinM2}
              onChange={(e) =>
                onUpdateSettings({
                  rollerInstallMinM2: Math.max(1, Number(e.target.value)),
                })
              }
              className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAFBFC] border border-[#D4D8E1] rounded-lg focus:border-[#1E5C53] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Backup & Restore */}
      <section className="bg-white border border-[#E2E5EC] rounded-lg p-5 space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-[#141921]">
            04. Cadangan &amp; Pindah Perangkat (HP ↔ Laptop)
          </h2>
          <p className="text-xs text-[#525B6B] mt-0.5">
            Semua data proyek, katalog, dan tarif tersimpan otomatis di browser perangkat ini. Unduh cadangan JSON kapan saja untuk arsip atau pindah ke perangkat lain.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              exportAppDataToJson(fullState);
              onNotify('File cadangan JSON berhasil diunduh.');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg"
          >
            <Download className="w-3.5 h-3.5" />
            Unduh Backup JSON
          </button>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#141921] bg-white border border-[#E2E5EC] hover:border-[#CBD2DC] rounded-lg"
          >
            <Upload className="w-3.5 h-3.5" />
            Pulihkan dari File
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportFile}
            className="hidden"
          />

          {confirmReset ? (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-50 border border-red-200 rounded-lg text-xs">
              <span className="text-red-800 font-medium">Reset ke data contoh?</span>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2 py-0.5 bg-white border border-red-200 rounded text-[#141921]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetSeed();
                  setConfirmReset(false);
                }}
                className="px-2 py-0.5 bg-red-600 text-white rounded font-medium"
              >
                Ya, Reset
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Data Contoh
            </button>
          )}
        </div>
      </section>

      {/* Mobile App Installation (PWA) */}
      <section className="bg-white border border-[#E2E5EC] rounded-lg p-5 space-y-3">
        <div>
          <h2 className="text-sm font-semibold text-[#141921]">
            05. Pasang Aplikasi di HP (Layar Utama)
          </h2>
          <p className="text-xs text-[#525B6B] mt-0.5">
            Pasang UkurGorden di layar utama Android atau iPhone agar terbuka layar penuh seperti aplikasi asli dan tetap bisa dipakai saat sinyal lemah di lokasi survei.
          </p>
        </div>
        <PWAInstallButton variant="card" />
      </section>
    </div>
  );
}
