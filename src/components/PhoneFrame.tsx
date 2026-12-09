import type { RefObject } from 'react';
import type { ZoomScreen } from '../data/lintasa';

interface PhoneFrameProps {
  src: string;
  alt: string;
  zoomTitle: string;
  ariaLabel: string;
  variant?: 'dark' | 'light';
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  cursorLabel?: string;
  imgRef?: RefObject<HTMLImageElement | null>;
  onZoom: (screen: ZoomScreen, trigger: HTMLElement) => void;
}

export function PhoneFrame({
  src,
  alt,
  zoomTitle,
  ariaLabel,
  variant = 'dark',
  loading = 'lazy',
  fetchPriority,
  cursorLabel,
  imgRef,
  onZoom,
}: PhoneFrameProps) {
  const shadowClass =
    variant === 'light'
      ? 'shadow-[0_0_0_1px_var(--color-phone-rim),var(--shadow-phone-light)]'
      : 'shadow-[0_0_0_1px_var(--color-phone-rim),var(--shadow-phone)]';

  return (
    <div className={`phone-frame relative block w-full rounded-phone border-0 bg-phone-bezel p-2 ${shadowClass}`}>
      <span
        className="pointer-events-none absolute top-4 left-1/2 z-10 h-3 w-[28%] -translate-x-1/2 rounded-chip bg-phone-bezel"
        aria-hidden="true"
      />
      <button
        type="button"
        data-cursor={cursorLabel}
        className="phone-frame__screen relative block w-full overflow-hidden rounded-phone-inner border-0 bg-surface p-0"
        aria-label={ariaLabel}
        onClick={(e) => onZoom({ src, title: zoomTitle, alt }, e.currentTarget)}
      >
        <img
          ref={imgRef}
          src={src}
          width={786}
          height={1704}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          className="block aspect-[393/852] h-auto w-full object-cover"
        />
      </button>
    </div>
  );
}
