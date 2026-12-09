import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { ZoomScreen } from '../data/lintasa';

interface LightboxDialogProps {
  screen: ZoomScreen | null;
  onClose: () => void;
}

export function LightboxDialog({ screen, onClose }: LightboxDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (screen) {
      if (!dialog.open) dialog.showModal();
      const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (motion) {
        gsap.fromTo(dialog, { y: 30, scale: 0.94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.8)' });
      }
      closeBtnRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [screen]);

  return (
    <dialog
      ref={dialogRef}
      className="screen-dialog m-auto w-[calc(100%-24px)] max-w-[440px] rounded-shell border-0 bg-surface p-6 text-ink shadow-float"
      id="screen-dialog"
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 id="dialog-title" className="text-[var(--text-title)] leading-[1.2] font-extrabold tracking-[-0.015em]">
          {screen?.title ?? 'Pratinjau layar'}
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
      <img
        className="max-h-[76dvh] w-full rounded-screen object-contain"
        id="dialog-img"
        width={786}
        height={1704}
        src={screen?.src ?? 'assets/screens/b01-home.png'}
        alt={screen?.alt ?? 'Pratinjau Beranda LINTASA'}
      />
    </dialog>
  );
}
