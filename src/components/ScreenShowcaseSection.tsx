import { useRef, useState } from 'react';
import gsap from 'gsap';
import { SHOWCASE_SCREENS, type ZoomScreen } from '../data/lintasa';
import { PhoneFrame } from './PhoneFrame';
import { SplitHeading } from './SplitHeading';

interface ScreenShowcaseSectionProps {
  onZoom: (screen: ZoomScreen, trigger: HTMLElement) => void;
}

const SLOTS = [-2, -1, 1, 2] as const;

export function ScreenShowcaseSection({ onZoom }: ScreenShowcaseSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const activeImgRef = useRef<HTMLImageElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

  const count = SHOWCASE_SCREENS.length;
  const active = SHOWCASE_SCREENS[activeIdx];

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

  const renderThumb = (offset: -2 | -1 | 1 | 2) => {
    const targetIdx = getIndexForSlot(offset);
    const item = SHOWCASE_SCREENS[targetIdx];
    const isFar = Math.abs(offset) === 2;

    return (
      <div
        key={offset}
        className={`showcase-side flex justify-center ${
          isFar ? 'showcase-side--far max-[68rem]:hidden' : 'max-[42rem]:hidden'
        }`}
      >
        <button
          type="button"
          className={`showcase-thumb w-full overflow-hidden rounded-screen border-0 bg-paper-2 p-0 shadow-[var(--shadow-hairline-inset)] hover:translate-y-[-4px] hover:opacity-100 ${
            isFar ? 'scale-[0.92] opacity-[0.56]' : 'opacity-[0.78]'
          }`}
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
    <section className="py-16" id="jelajah" data-header-theme="light">
      <div className="container-shell">
        <div className="mx-auto mb-16 flex flex-col items-center gap-4 text-center" data-reveal>
          <SplitHeading
            as="h2"
            text="Satu aplikasi, dari cek harga sampai baca hasil lab."
            className="max-w-[18ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.02] font-black tracking-[-0.025em]"
          />
          <p ref={captionRef} className="max-w-[56ch] text-[var(--text-lead)] text-ink-2" id="showcase-caption" aria-live="polite">
            {active.caption}
          </p>
        </div>

        <div
          ref={stageRef}
          className="showcase-stage mb-10 grid grid-cols-[minmax(0,140px)_minmax(0,180px)_minmax(0,276px)_minmax(0,180px)_minmax(0,140px)] items-center justify-center gap-4 max-[68rem]:grid-cols-[minmax(0,130px)_minmax(0,260px)_minmax(0,130px)] max-[42rem]:grid-cols-[minmax(0,260px)]"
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
              variant="light"
              imgRef={activeImgRef}
              onZoom={onZoom}
            />
          </div>

          {renderThumb(SLOTS[2])}
          {renderThumb(SLOTS[3])}
        </div>

        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Pilih layar aplikasi">
          {SHOWCASE_SCREENS.map((item, idx) => {
            const pressed = idx === activeIdx;
            return (
              <button
                key={item.file}
                type="button"
                aria-pressed={pressed}
                onClick={() => selectScreen(idx)}
                className={`inline-flex min-h-[44px] items-center rounded-full border px-4 font-body text-sm font-semibold whitespace-nowrap ${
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
