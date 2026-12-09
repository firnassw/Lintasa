import { useEffect, useRef, useState } from 'react';
import { ASK_CLOUD } from '../data/lintasa';
import { SplitHeading } from './SplitHeading';

const ROW_A = ASK_CLOUD.slice(0, 5);
const ROW_B = ASK_CLOUD.slice(5, 10);

export function QuestionCloudSection() {
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const trackARef = useRef<HTMLUListElement>(null);
  const trackBRef = useRef<HTMLUListElement>(null);
  const hoveredRef = useRef(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const trackA = trackARef.current;
    const trackB = trackBRef.current;
    if (!trackA || !trackB) return;

    let offsetA = 0;
    let offsetB = -50;
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;
      scrollBoost = Math.min(4.2, scrollBoost + delta * 0.045);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!pausedRef.current && !hoveredRef.current) {
        const speed = 1.65 + scrollBoost;
        offsetA -= speed * dt;
        offsetB += speed * 0.88 * dt;

        if (offsetA <= -50) offsetA += 50;
        if (offsetB >= 0) offsetB -= 50;

        trackA.style.transform = `translate3d(${offsetA}%, 0, 0)`;
        trackB.style.transform = `translate3d(${offsetB}%, 0, 0)`;
      }

      scrollBoost *= 0.92;
      if (scrollBoost < 0.01) scrollBoost = 0;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  const renderPill = (item: (typeof ASK_CLOUD)[number], idx: number, keyPrefix: string, ariaHidden = false) => (
    <li
      key={`${keyPrefix}-${item.text}`}
      aria-hidden={ariaHidden || undefined}
      className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-ink max-[42rem]:px-3.5 max-[42rem]:py-1.5 max-[42rem]:text-xs ${
        idx % 2 === 1 ? 'bg-pink-light' : 'bg-blue-light'
      }`}
      style={{ transform: `rotate(${item.tilt})` }}
    >
      {item.text}
    </li>
  );

  return (
    <section className="overflow-x-clip py-32 max-[42rem]:py-12" id="cara-kerja" data-header-theme="light">
      <div className="container-shell">
        <div className="mx-auto mb-14 flex flex-col items-center gap-4 text-center max-[42rem]:mb-8" data-reveal>
          <SplitHeading
            as="h2"
            text="Seperti tanya teman yang kerja di klinik."
            className="max-w-[18ch] text-[clamp(1.85rem,4.6vw,4rem)] leading-[1.02] font-black tracking-[-0.025em]"
          />
          <p className="max-w-[56ch] text-[var(--text-lead)] text-ink-2 max-[42rem]:text-base">
            Cari faskes, bandingkan biaya, booking, dan simpan hasil lab di satu aplikasi. Tidak perlu lagi chat tiga admin dan menunggu dibalas.
          </p>
        </div>
      </div>

      {reducedMotion ? (
        <div className="container-shell">
          <ul className="ask-cloud mx-auto flex max-w-[860px] list-none flex-wrap justify-center gap-3 p-0 max-[42rem]:gap-2" aria-label="Hal yang bisa Anda tanyakan">
            {ASK_CLOUD.map((item, idx) => renderPill(item, idx, 'static'))}
          </ul>
        </div>
      ) : (
        <div
          className="relative flex flex-col gap-4 py-2"
          onPointerEnter={() => {
            hoveredRef.current = true;
          }}
          onPointerLeave={() => {
            hoveredRef.current = false;
          }}
        >
          <div className="overflow-hidden py-1.5">
            <ul
              ref={trackARef}
              className="m-0 flex w-max list-none items-center gap-4 p-0 will-change-transform"
              aria-label="Pertanyaan pasien tentang harga dan jadwal"
            >
              {ROW_A.map((item, idx) => renderPill(item, idx, 'a1'))}
              {ROW_A.map((item, idx) => renderPill(item, idx, 'a2', true))}
            </ul>
          </div>

          <div className="overflow-hidden py-1.5">
            <ul
              ref={trackBRef}
              className="m-0 flex w-max list-none items-center gap-4 p-0 will-change-transform"
              aria-label="Pertanyaan pasien tentang hasil lab dan privasi"
            >
              {ROW_B.map((item, idx) => renderPill(item, idx + 1, 'b1'))}
              {ROW_B.map((item, idx) => renderPill(item, idx + 1, 'b2', true))}
            </ul>
          </div>

          <div className="mt-4 flex justify-center">
            <button
              type="button"
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rule-strong bg-surface px-4 font-body text-sm font-semibold text-ink-2 transition-colors hover:border-charcoal hover:text-ink"
            >
              <span className={`h-2 w-2 rounded-full ${paused ? 'bg-warning-strong' : 'bg-success-strong'}`} aria-hidden="true" />
              <span>{paused ? 'Putar gerakan' : 'Jeda gerakan'}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
