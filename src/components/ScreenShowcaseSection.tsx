import { useRef, useState } from 'react';
import gsap from 'gsap';
import { SHOWCASE_SCREENS, type ZoomScreen } from '../data/lintasa';
import { PhoneFrame } from './PhoneFrame';
import { SplitHeading } from './SplitHeading';

interface ScreenShowcaseSectionProps {
  onZoom: (screen: ZoomScreen, trigger: HTMLElement) => void;
}

const SLOTS = [-2, -1, 1, 2] as const;

const SLOT_TILT: Record<-2 | -1 | 1 | 2, string> = {
  [-2]: '[transform:rotateY(22deg)_scale(0.92)] hover:[transform:rotateY(0deg)_translateY(-4px)_scale(1)]',
  [-1]: '[transform:rotateY(14deg)] hover:[transform:rotateY(0deg)_translateY(-4px)]',
  [1]: '[transform:rotateY(-14deg)] hover:[transform:rotateY(0deg)_translateY(-4px)]',
  [2]: '[transform:rotateY(-22deg)_scale(0.92)] hover:[transform:rotateY(0deg)_translateY(-4px)_scale(1)]',
};

export function ScreenShowcaseSection({ onZoom }: ScreenShowcaseSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const activeImgRef = useRef<HTMLImageElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

  const count = SHOWCASE_SCREENS.length;
  const active = SHOWCASE_SCREENS[activeIdx];
  const counterLabel = `${String(activeIdx + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;

  const getIndexForSlot = (offset: number) => (((activeIdx + offset) % count) + count) % count;

  const selectScreen = (nextIdx: number) => {
    const normalized = ((nextIdx % count) + count) % count;
    setActiveIdx(normalized);

    const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!motion) return;

    if (activeImgRef.current) {
      gsap.fromTo(activeImgRef.current, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' });
    }
    const thumbImgs = stageRef.current?.querySelectorAll('.showcase-thumb img');
    if (thumbImgs?.length) {
      gsap.fromTo(thumbImgs, { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.04 });
    }
    if (captionRef.current) {
      gsap.fromTo(captionRef.current, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 });
    }
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectScreen(activeIdx - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectScreen(activeIdx + 1);
    }
  };

  const renderThumb = (offset: -2 | -1 | 1 | 2) => {
    const targetIdx = getIndexForSlot(offset);
    const item = SHOWCASE_SCREENS[targetIdx];
    const isFar = Math.abs(offset) === 2;

    return (
      <div
        key={offset}
        className={`showcase-side flex justify-center [perspective:1200px] ${
          isFar ? 'showcase-side--far max-[68rem]:hidden' : ''
        }`}
      >
        <button
          type="button"
          data-cursor="Pilih"
          className={`showcase-thumb w-full overflow-hidden rounded-screen border-0 bg-paper-2 p-0 shadow-[var(--shadow-hairline-inset)] hover:opacity-100 ${
            SLOT_TILT[offset]
          } ${isFar ? 'opacity-[0.56]' : 'opacity-[0.78]'}`}
          aria-label={`Tampilkan layar ${item.title}`}
          onClick={() => selectScreen(targetIdx)}
        >
          <img
            src={`assets/screens/${item.file}`}
            width={786}
            height={1704}
            alt={item.title}
            loading="lazy"
            className="block aspect-[393/852] h-auto w-full object-cover"
          />
        </button>
      </div>
    );
  };

  return (
    <section className="py-16 max-[42rem]:py-12" id="jelajah" data-header-theme="light">
      <div className="container-shell">
        <div className="mx-auto mb-16 flex flex-col items-center gap-4 text-center max-[42rem]:mb-8" data-reveal>
          <SplitHeading
            as="h2"
            text="Satu aplikasi, dari cek harga sampai baca hasil lab."
            className="max-w-[18ch] text-[clamp(1.85rem,4.6vw,4rem)] leading-[1.02] font-black tracking-[-0.025em]"
          />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full bg-paper-2 px-3 py-1 font-mono text-xs font-semibold text-ink-2 tabular-nums">
              {counterLabel}
            </span>
            <p ref={captionRef} className="max-w-[56ch] text-[var(--text-lead)] text-ink-2 max-[42rem]:text-base" id="showcase-caption" aria-live="polite">
              {active.caption}
            </p>
          </div>
        </div>

        <div
          ref={stageRef}
          onKeyDown={handleStageKeyDown}
          className="showcase-stage mb-10 grid grid-cols-[minmax(0,140px)_minmax(0,180px)_minmax(0,276px)_minmax(0,180px)_minmax(0,140px)] items-center justify-center gap-4 [perspective:1200px] max-[68rem]:grid-cols-[minmax(0,130px)_minmax(0,260px)_minmax(0,130px)] max-[42rem]:mb-6 max-[42rem]:grid-cols-[44px_minmax(0,224px)_44px] max-[42rem]:gap-2.5"
          id="showcase-stage"
        >
          {renderThumb(SLOTS[0])}
          {renderThumb(SLOTS[1])}

          <div>
            <PhoneFrame
              src={`assets/screens/${active.file}`}
              alt={`Layar ${active.title} LINTASA`}
              zoomTitle={active.title}
              ariaLabel="Perbesar layar aktif"
              cursorLabel="Perbesar"
              variant="light"
              imgRef={activeImgRef}
              onZoom={onZoom}
            />
          </div>

          {renderThumb(SLOTS[2])}
          {renderThumb(SLOTS[3])}
        </div>

        <div className="flex flex-wrap justify-center gap-2 max-[42rem]:grid max-[42rem]:grid-cols-3" role="group" aria-label="Pilih layar aplikasi">
          {SHOWCASE_SCREENS.map((item, idx) => {
            const pressed = idx === activeIdx;
            return (
              <button
                key={item.file}
                type="button"
                aria-pressed={pressed}
                onClick={() => selectScreen(idx)}
                className={`inline-flex min-h-[44px] items-center justify-center rounded-full border px-4 font-body text-sm font-semibold whitespace-nowrap max-[42rem]:px-2 max-[42rem]:text-xs ${
                  pressed ? 'border-charcoal bg-charcoal text-on-dark' : 'border-rule-strong bg-transparent text-ink-2'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
