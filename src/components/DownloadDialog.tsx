import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface DownloadDialogProps {
  store: string | null;
  onClose: () => void;
}

export function DownloadDialog({ store, onClose }: DownloadDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (store) {
      if (!dialog.open) dialog.showModal();
      const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (motion) {
        gsap.fromTo(dialog, { y: 30, scale: 0.94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.8)' });
      }
      closeBtnRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [store]);

  return (
    <dialog
      ref={dialogRef}
      className="screen-dialog m-auto w-[calc(100%-24px)] max-w-[440px] rounded-shell border-0 bg-surface p-6 text-ink shadow-float"
      id="download-dialog"
      aria-labelledby="download-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 id="download-dialog-title" className="text-[var(--text-title)] leading-[1.2] font-extrabold tracking-[-0.015em]">
          Unduh LINTASA
        </h3>
        <button
          ref={closeBtnRef}
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-rule-strong bg-surface px-4 font-body text-sm font-semibold text-ink"
          onClick={onClose}
        >
          Tutup
        </button>
      </div>
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="font-semibold" id="download-dialog-platform">
          {store ?? 'iOS & Android'}
        </p>
        <img src="assets/qr-prototype.svg" width={168} height={168} alt="Kode QR instalasi aplikasi LINTASA" loading="lazy" />
        <p className="text-sm text-ink-2">Pindai QR untuk menginstal.</p>
      </div>
    </dialog>
  );
}
