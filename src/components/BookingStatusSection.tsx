import { useRef, useState } from 'react';
import gsap from 'gsap';
import { BOOKING_STATES, type BookingStatus, type ZoomScreen } from '../data/lintasa';
import { PhoneFrame } from './PhoneFrame';
import { SplitHeading } from './SplitHeading';

interface BookingStatusSectionProps {
  onZoom: (screen: ZoomScreen, trigger: HTMLElement) => void;
}

export function BookingStatusSection({ onZoom }: BookingStatusSectionProps) {
  const [status, setStatus] = useState<BookingStatus>('pending');
  const phoneImgRef = useRef<HTMLImageElement>(null);
  const noteRef = useRef<HTMLParagraphElement>(null);

  const currentState = BOOKING_STATES[status];

  const handleStateChange = (nextStatus: BookingStatus) => {
    setStatus(nextStatus);
    const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!motion) return;

    if (phoneImgRef.current) {
      gsap.fromTo(phoneImgRef.current, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' });
    }
    if (noteRef.current) {
      gsap.fromTo(noteRef.current, { x: -10, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 });
    }
  };

  return (
    <section className="scene scene--pink overflow-clip bg-pink py-32 text-ink max-[42rem]:py-12" id="booking" data-header-theme="pink">
      <div className="container-shell grid grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-center gap-24 max-[68rem]:grid-cols-1 max-[68rem]:gap-10">
        <div className="flex flex-col items-start gap-6 max-[42rem]:gap-4" data-reveal>
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-ink-on-pastel">
            <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true">
              <rect x={3} y={5} width={18} height={16} rx={3} fill="none" stroke="currentColor" strokeWidth={2} />
              <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
            </svg>
            Anda, malam sebelum kontrol
          </p>
          <SplitHeading
            as="h2"
            text="Jadwal besok udah pasti?"
            className="quote max-w-[13ch] text-[clamp(2.25rem,5.8vw,5.25rem)] leading-[0.95]"
          />
          <p className="max-w-[46ch] text-[var(--text-lead)] leading-[1.55] text-ink-on-pastel max-[42rem]:text-base">
            Selama klinik belum mengonfirmasi, booking Anda ditulis Pending. Begitu dikonfirmasi, statusnya berubah jadi Confirmed. Tidak ada &quot;berhasil&quot; palsu, jadi Anda tidak datang sia-sia.
          </p>

          <div className="flex flex-wrap gap-3 max-[42rem]:grid max-[42rem]:w-full max-[42rem]:grid-cols-2" role="group" aria-label="Ubah pratinjau status booking">
            {(['pending', 'confirmed'] as const).map((key) => {
              const cfg = BOOKING_STATES[key];
              const pressed = status === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => handleStateChange(key)}
                  className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 bg-surface px-6 font-body text-base font-semibold text-ink max-[42rem]:px-4 max-[42rem]:text-sm ${
                    pressed ? 'border-charcoal' : 'border-transparent'
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                      key === 'pending' ? 'bg-warning-strong' : 'bg-success-strong'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{cfg.label}</span>
                </button>
              );
            })}
          </div>
          <p ref={noteRef} className="text-sm font-semibold" id="booking-state-note" aria-live="polite">
            {currentState.note}
          </p>
        </div>

        <div className="flex justify-center" data-reveal>
          <div className="w-full max-w-[290px] max-[42rem]:max-w-[236px]">
            <PhoneFrame
              src={currentState.file}
              alt={currentState.alt}
              zoomTitle={currentState.title}
              ariaLabel="Perbesar layar status booking"
              cursorLabel="Perbesar"
              imgRef={phoneImgRef}
              onZoom={onZoom}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
