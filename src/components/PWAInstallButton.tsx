import { useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'card';
}

export function PWAInstallButton({ variant = 'header' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    if (variant === 'card') {
      return (
        <div className="flex items-center gap-2 text-xs text-[#1E5C53] font-medium">
          <Smartphone className="w-4 h-4 shrink-0" />
          <span>Aplikasi sudah terpasang di perangkat ini.</span>
        </div>
      );
    }
    return null;
  }

  const handleManualGuide = () => {
    setShowIOSGuide(true);
  };

  const buttonClass =
    variant === 'card'
      ? 'inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg transition-colors whitespace-nowrap shrink-0'
      : 'inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-[#1E5C53] bg-[#1E5C53]/8 hover:bg-[#1E5C53]/14 border border-[#1E5C53]/20 rounded-lg transition-colors whitespace-nowrap shrink-0';

  const trigger = isInstallable ? (
    <button type="button" onClick={install} className={buttonClass}>
      <Download className="w-3.5 h-3.5" />
      <span>{variant === 'card' ? 'Pasang Aplikasi di HP' : 'Pasang'}</span>
    </button>
  ) : isIOS || variant === 'card' ? (
    <button type="button" onClick={handleManualGuide} className={buttonClass}>
      <Smartphone className="w-3.5 h-3.5" />
      <span>{variant === 'card' ? 'Cara Pasang di HP' : 'Pasang'}</span>
    </button>
  ) : null;

  return (
    <>
      {trigger}

      {showIOSGuide && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45">
          <div className="bg-white border border-[#E2E5EC] rounded-lg w-full max-w-sm p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-semibold text-[#141921]">
                  Pasang UkurGorden di HP
                </h3>
                <p className="text-xs text-[#525B6B] mt-0.5">
                  Buka langsung dari layar utama seperti aplikasi asli, bahkan saat sinyal lemah.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="p-1 text-[#525B6B] hover:text-[#141921] rounded-lg"
                aria-label="Tutup panduan"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2.5 text-xs text-[#334155] list-decimal list-inside">
                <li>
                  Pastikan situs dibuka lewat <strong className="text-[#141921]">Safari</strong>.
                </li>
                <li>
                  Ketuk tombol <strong className="text-[#141921] inline-flex items-center gap-1">Bagikan <Share className="w-3.5 h-3.5 inline" /></strong> di bagian bawah layar.
                </li>
                <li>
                  Pilih <strong className="text-[#141921]">Tambahkan ke Layar Utama</strong> (Add to Home Screen).
                </li>
                <li>
                  Ketuk <strong className="text-[#141921]">Tambah</strong> di pojok kanan atas.
                </li>
              </ol>
            ) : (
              <ol className="space-y-2.5 text-xs text-[#334155] list-decimal list-inside">
                <li>
                  Buka situs lewat <strong className="text-[#141921]">Chrome</strong> (Android) atau <strong className="text-[#141921]">Safari</strong> (iPhone).
                </li>
                <li>
                  Ketuk menu titik tiga (⋮) di pojok kanan atas Chrome, atau ikon Bagikan di Safari.
                </li>
                <li>
                  Pilih <strong className="text-[#141921]">Instal aplikasi</strong> / <strong className="text-[#141921]">Tambahkan ke layar utama</strong>.
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full py-2.5 text-xs font-semibold text-white bg-[#1E5C53] hover:bg-[#174942] rounded-lg transition-colors"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
}
