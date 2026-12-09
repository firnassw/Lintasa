import { useRef, useState } from 'react';
import gsap from 'gsap';
import { COMPARE_MODES, FACILITY_PRICES, type CompareMode } from '../data/lintasa';
import { SplitHeading } from './SplitHeading';

export function PriceComparisonSection() {
  const [activeMode, setActiveMode] = useState<CompareMode>('termurah');
  const winnerRef = useRef<HTMLParagraphElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const currentCfg = COMPARE_MODES.find((cfg) => cfg.mode === activeMode) ?? COMPARE_MODES[0];

  const handleSelectMode = (mode: CompareMode) => {
    setActiveMode(mode);
    const cfg = COMPARE_MODES.find((item) => item.mode === mode);
    if (!cfg) return;

    const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!motion) return;

    const bestBar = boardRef.current?.querySelector<HTMLElement>(`.price-row[data-faskes="${cfg.row}"] .price-row__bar`);
    if (bestBar) {
      gsap.fromTo(bestBar, { scaleX: 0.6, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.6, ease: 'elastic.out(1, 0.6)' });
    }
    if (winnerRef.current) {
      gsap.fromTo(winnerRef.current, { y: 10, opacity: 0, rotate: -4 }, { y: 0, opacity: 1, rotate: 0, duration: 0.45, ease: 'back.out(2.4)' });
    }
  };

  return (
    <section className="scene scene--dark overflow-clip bg-charcoal py-32 text-on-dark max-[42rem]:py-12" id="harga" data-header-theme="dark">
      <div className="container-shell grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-24 max-[68rem]:grid-cols-1 max-[68rem]:gap-10">
        <div className="flex justify-center" data-reveal>
          <div
            ref={boardRef}
            className="price-board receipt-jagged flex w-full max-w-[440px] -rotate-[1.5deg] flex-col gap-4 bg-surface p-10 pb-[50px] text-ink max-[42rem]:rotate-0 max-[42rem]:p-5 max-[42rem]:pb-8"
          >
            <p className="border-b-[1.5px] border-dashed border-rule-strong pb-3 font-mono text-xs font-semibold tracking-[0.08em] text-ink-2 uppercase">
              Cek darah · 3 faskes terdekat
            </p>
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
              {FACILITY_PRICES.map((facility) => {
                const isBest = currentCfg.row === facility.id;
                return (
                  <li
                    key={facility.id}
                    data-faskes={facility.id}
                    className={`price-row grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-2 text-sm ${
                      isBest ? 'price-row--best text-ink' : 'text-ink-2'
                    }`}
                  >
                    <span className={isBest ? 'font-semibold text-ink' : undefined}>
                      {facility.name} <em className="ml-0.5 not-italic opacity-75">{facility.meta}</em>
                    </span>
                    <span className="price-row__amt font-mono font-semibold text-ink">
                      {`Rp${facility.amount.toLocaleString('id-ID')}`}
                    </span>
                    <span
                      className={`price-row__bar col-span-full h-2.5 rounded-full ${
                        isBest ? 'bg-lime shadow-[inset_0_0_0_1px_var(--color-lime-edge)]' : 'bg-blue-light'
                      }`}
                      style={{ width: facility.widthPercent }}
                      aria-hidden="true"
                    />
                  </li>
                );
              })}
            </ul>

            <div className="grid grid-cols-3 gap-2 border-t-[1.5px] border-dashed border-rule-strong pt-4 sm:flex sm:flex-wrap" role="group" aria-label="Urutkan perbandingan faskes">
              {COMPARE_MODES.map((cfg) => {
                const pressed = activeMode === cfg.mode;
                return (
                  <button
                    key={cfg.mode}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => handleSelectMode(cfg.mode)}
                    className={`inline-flex min-h-[44px] items-center justify-center rounded-full border px-4 font-body text-sm font-semibold whitespace-nowrap max-[42rem]:px-2 max-[42rem]:text-xs ${
                      pressed ? 'border-charcoal bg-charcoal text-on-dark' : 'border-rule-strong bg-transparent text-ink'
                    }`}
                  >
                    {cfg.label}
                  </button>
                );
              })}
            </div>
            <p
              ref={winnerRef}
              className="compare-winner self-start bg-lime px-3 py-2 font-mono text-sm font-semibold max-[42rem]:w-full max-[42rem]:text-xs"
              id="compare-winner-text"
              aria-live="polite"
            >
              {currentCfg.text}
            </p>
            <p className="text-xs text-ink-2">Contoh dari prototipe LINTASA.</p>
          </div>
        </div>

        <div className="flex flex-col items-start gap-6 max-[68rem]:order-first max-[42rem]:gap-4" data-reveal>
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-on-dark-muted">
            <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true">
              <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" fill="none" stroke="currentColor" strokeWidth={2} />
              <circle cx={12} cy={9.5} r={2.5} fill="currentColor" />
            </svg>
            Anda, sebelum berangkat
          </p>
          <SplitHeading
            as="h2"
            text="Cek darah di dekat sini berapa?"
            className="quote max-w-[13ch] text-[clamp(2.75rem,5.8vw,5.25rem)] leading-[0.95]"
          />
          <p className="max-w-[46ch] text-[var(--text-lead)] leading-[1.55] text-on-dark-muted">
            Tiga faskes terdekat muncul berdampingan, lengkap dengan harga, jarak, dan slot kosong. Harga tetap dan estimasi diberi label berbeda, jadi Anda tahu mana yang pasti. Termurah belum tentu tercepat, dan Anda yang memutuskan.
          </p>
        </div>
      </div>
    </section>
  );
}
