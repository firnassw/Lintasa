import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORY_CHAPTERS, type HeaderTheme, type ZoomScreen } from '../data/lintasa';

gsap.registerPlugin(ScrollTrigger);

interface PinnedStorySectionProps {
  onZoom: (screen: ZoomScreen, trigger: HTMLElement) => void;
}

const SURFACE_CLASSES: Record<HeaderTheme, string> = {
  blue: 'bg-blue-light text-ink',
  light: 'bg-paper-2 text-ink',
  pink: 'bg-pink-light text-ink',
  dark: 'bg-charcoal text-on-dark',
};

export function PinnedStorySection({ onZoom }: PinnedStorySectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const pinTriggerRef = useRef<ScrollTrigger | null>(null);
  const progressBarRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const activeIdxRef = useRef(0);

  const activeChapter = STORY_CHAPTERS[activeIdx] ?? STORY_CHAPTERS[0];
  const isDark = activeChapter.theme === 'dark';

  useEffect(() => {
    window.dispatchEvent(new Event('lintasa:theme-change'));
  }, [activeChapter.theme]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 64rem) and (prefers-reduced-motion: no-preference)', () => {
      const total = STORY_CHAPTERS.length;
      const st = ScrollTrigger.create({
        trigger: stage,
        start: 'top top',
        end: '+=240%',
        pin: true,
        scrub: 0.4,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const scaled = self.progress * total;
          const nextIdx = Math.min(total - 1, Math.max(0, Math.floor(scaled)));

          if (nextIdx !== activeIdxRef.current) {
            activeIdxRef.current = nextIdx;
            setActiveIdx(nextIdx);
          }

          progressBarRefs.current.forEach((bar, i) => {
            if (!bar) return;
            const local = Math.min(1, Math.max(0, scaled - i));
            bar.style.transform = `scaleX(${local})`;
          });
        },
      });

      pinTriggerRef.current = st;

      return () => {
        pinTriggerRef.current = null;
        st.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleSelectChapter = (idx: number) => {
    activeIdxRef.current = idx;
    setActiveIdx(idx);

    const st = pinTriggerRef.current;
    if (st) {
      const targetProgress = (idx + 0.12) / STORY_CHAPTERS.length;
      const targetY = st.start + targetProgress * (st.end - st.start);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const ruleBorder = isDark ? 'border-charcoal-border' : 'border-[oklch(22.5%_0.012_260/0.16)]';

  return (
    <section
      id="alur"
      data-header-theme={activeChapter.theme}
      className={`overflow-x-clip transition-[background-color] duration-300 ease-out ${SURFACE_CLASSES[activeChapter.theme]}`}
    >
      <div
        ref={stageRef}
        className="container-shell grid h-[100dvh] grid-cols-[minmax(0,1fr)_auto_minmax(0,0.82fr)] items-center gap-12 py-8 xl:gap-16 max-[64rem]:h-auto max-[64rem]:grid-cols-1 max-[64rem]:gap-6 max-[64rem]:py-12"
      >
        {/* Column 1: Editorial Narrative & Integrated Evidence */}
        <div className="flex flex-col items-start gap-5 max-[42rem]:gap-3.5">
          <h2
            key={activeChapter.id}
            className="max-w-[15ch] font-display text-[clamp(1.75rem,3vw,3rem)] leading-[1.04] font-black tracking-[-0.025em]"
          >
            {activeChapter.heading}
          </h2>
          <p
            className={`max-w-[38ch] text-[var(--text-lead)] leading-[1.55] max-[42rem]:text-base ${
              isDark ? 'text-on-dark-muted' : 'text-ink-on-pastel'
            }`}
          >
            {activeChapter.body}
          </p>

          <div
            data-story-evidence
            className={`mt-2 flex w-full max-w-[34ch] flex-col gap-1.5 border-t pt-5 max-[42rem]:mt-1 max-[42rem]:pt-3.5 ${ruleBorder}`}
            aria-live="polite"
          >
            <span
              className={`font-mono text-xs font-semibold tracking-[0.06em] uppercase ${
                isDark ? 'text-on-dark-muted' : 'text-ink-2'
              }`}
            >
              {activeChapter.calloutLabel}
            </span>
            <strong className="self-start bg-lime px-2 py-0.5 font-mono text-base font-semibold text-ink tabular-nums">
              {activeChapter.calloutValue}
            </strong>
          </div>
        </div>

        {/* Column 2: Pure, Unobstructed iPhone 16 Artifact */}
        <div className="flex items-center justify-center">
          <div className="w-[min(276px,35dvh)] max-[64rem]:mx-auto max-[64rem]:w-[min(232px,66vw)]">
            <div className="phone-frame relative block w-full rounded-phone border-0 bg-phone-bezel p-2 shadow-[0_0_0_1px_var(--color-phone-rim),var(--shadow-phone)]">
              <span
                className="pointer-events-none absolute top-4 left-1/2 z-20 h-3 w-[28%] -translate-x-1/2 rounded-chip bg-phone-bezel"
                aria-hidden="true"
              />
              <button
                type="button"
                data-cursor="Perbesar"
                aria-label={`Perbesar layar ${activeChapter.label}`}
                onClick={(e) =>
                  onZoom(
                    { src: activeChapter.file, title: activeChapter.label, alt: activeChapter.heading },
                    e.currentTarget
                  )
                }
                className="phone-frame__screen relative block aspect-[393/852] w-full overflow-hidden rounded-phone-inner border-0 bg-surface p-0"
              >
                {STORY_CHAPTERS.map((chapter, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <img
                      key={chapter.id}
                      src={chapter.file}
                      width={786}
                      height={1704}
                      alt={isActive ? chapter.heading : ''}
                      aria-hidden={!isActive}
                      loading="eager"
                      className="story-screen-img absolute inset-0 block h-full w-full object-cover"
                      style={{
                        clipPath: isActive ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
                        opacity: isActive ? 1 : 0,
                        transform: isActive ? 'scale(1)' : 'scale(1.03)',
                        zIndex: isActive ? 2 : 1,
                      }}
                    />
                  );
                })}
              </button>
            </div>
          </div>
        </div>

        {/* Column 3: Vertical Hairline Chapter Index */}
        <div
          className="flex flex-col max-[64rem]:order-first max-[64rem]:grid max-[64rem]:grid-cols-2 max-[64rem]:gap-x-3"
          role="tablist"
          aria-label="Pilih tahapan penggunaan LINTASA"
        >
          {STORY_CHAPTERS.map((chapter, idx) => {
            const selected = idx === activeIdx;
            const textTone = isDark
              ? selected
                ? 'text-on-dark'
                : 'text-on-dark-muted hover:text-on-dark'
              : selected
                ? 'text-ink'
                : 'text-ink-2 hover:text-ink';

            return (
              <button
                key={chapter.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectChapter(idx)}
                className={`relative flex min-h-[60px] items-center justify-between gap-4 border-b px-2 py-3.5 text-left transition-colors max-[42rem]:min-h-[48px] max-[42rem]:py-2.5 ${ruleBorder} ${
                  idx === 0 ? 'border-t max-[64rem]:border-t' : idx === 1 ? 'max-[64rem]:border-t' : ''
                } ${textTone}`}
              >
                <span className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-semibold tabular-nums opacity-75">{chapter.step}</span>
                  <span className="font-display text-lg font-extrabold tracking-[-0.015em] max-[42rem]:text-base">{chapter.label}</span>
                </span>
                {selected ? (
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${isDark ? 'bg-lime' : 'bg-charcoal'}`}
                  />
                ) : null}
                <span
                  ref={(el) => {
                    progressBarRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left max-[64rem]:hidden ${
                    isDark ? 'bg-lime' : 'bg-charcoal'
                  }`}
                  style={{ transform: selected ? 'scaleX(1)' : 'scaleX(0)' }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
