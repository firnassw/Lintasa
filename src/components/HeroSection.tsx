import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { HERO_CHIPS, type ZoomScreen } from '../data/lintasa';
import { MagneticButton } from './MagneticButton';
import { PhoneFrame } from './PhoneFrame';
import { SplitHeading } from './SplitHeading';

interface HeroSectionProps {
  onZoom: (screen: ZoomScreen, trigger: HTMLElement) => void;
}

export function HeroSection({ onZoom }: HeroSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const phoneWrapRef = useRef<HTMLDivElement>(null);
  const chipsWrapRef = useRef<HTMLUListElement>(null);
  const receiptWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const phone = phoneWrapRef.current;
    const chips = chipsWrapRef.current;
    const receipt = receiptWrapRef.current;
    if (!stage || !phone || !chips || !receipt) return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    gsap.set(phone, { transformPerspective: 1200, transformStyle: 'preserve-3d' });
    const rotY = gsap.quickTo(phone, 'rotateY', { duration: 0.45, ease: 'power3.out' });
    const rotX = gsap.quickTo(phone, 'rotateX', { duration: 0.45, ease: 'power3.out' });
    const chipX = gsap.quickTo(chips, 'x', { duration: 0.5, ease: 'power3.out' });
    const chipY = gsap.quickTo(chips, 'y', { duration: 0.5, ease: 'power3.out' });
    const recX = gsap.quickTo(receipt, 'x', { duration: 0.5, ease: 'power3.out' });
    const recY = gsap.quickTo(receipt, 'y', { duration: 0.5, ease: 'power3.out' });

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      rotY(nx * 14);
      rotX(-ny * 10);
      chipX(-nx * 16);
      chipY(-ny * 12);
      recX(nx * 18);
      recY(ny * 14);
      stage.style.setProperty('--halo-x', `${Math.round(nx * 24)}px`);
      stage.style.setProperty('--halo-y', `${Math.round(ny * 18)}px`);
    };

    const onPointerLeave = () => {
      rotY(0);
      rotX(0);
      chipX(0);
      chipY(0);
      recX(0);
      recY(0);
      stage.style.setProperty('--halo-x', '0px');
      stage.style.setProperty('--halo-y', '0px');
    };

    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);

    return () => {
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <section
      className="hero overflow-clip bg-brand-blue pt-28 pb-10 text-ink max-[42rem]:pt-20 max-[42rem]:pb-8"
      id="hero"
      data-header-theme="blue"
    >
      <div className="container-shell">
        <div className="grid grid-cols-2 items-center gap-16 max-[68rem]:grid-cols-1 max-[42rem]:gap-8">
          <div className="hero__copy flex flex-col items-start gap-6 max-[42rem]:gap-4">
            <SplitHeading
              as="h1"
              text="Tahu harganya sebelum berangkat."
              heroHeading
              className="max-w-[13ch] text-[clamp(2.5rem,6vw,6rem)] leading-[0.95] font-black tracking-[-0.035em]"
            />
            <p className="hero__lead max-w-[42ch] text-[var(--text-lead)] leading-[1.5] text-ink-on-pastel max-[42rem]:text-base">
              Cek darah yang sama bisa beda Rp110.000 antar klinik. LINTASA menaruh harga, jarak, dan jadwal tiga faskes berdampingan, lalu Anda yang pilih.
            </p>
            <MagneticButton as="a" href="#unduh" className="btn-ui btn-ui--primary btn-ui--lg max-[42rem]:w-full">
              <img src="assets/lintasa-symbol-on-dark.svg" width={20} height={20} alt="" aria-hidden="true" className="h-5 w-5" />
              Unduh LINTASA, gratis
            </MagneticButton>
          </div>

          <div
            ref={stageRef}
            className="hero-stage-blob relative flex min-h-[560px] items-center justify-end max-[68rem]:min-h-0 max-[68rem]:justify-center max-[68rem]:py-10 max-[42rem]:flex-col max-[42rem]:gap-4 max-[42rem]:py-0"
          >
            <ul
              ref={chipsWrapRef}
              className="hero__chips absolute top-[18%] left-0 z-10 m-0 flex list-none flex-col items-start gap-3 p-0 max-[68rem]:top-[10%] max-[42rem]:static max-[42rem]:flex-row max-[42rem]:flex-wrap max-[42rem]:justify-center max-[42rem]:gap-2"
              aria-label="Contoh pertanyaan yang dijawab LINTASA"
            >
              {HERO_CHIPS.map((chip) => (
                <li
                  key={chip.text}
                  className={`say-chip inline-flex items-center gap-2 rounded-full bg-surface px-6 py-3 font-semibold whitespace-nowrap text-ink shadow-pill max-[42rem]:px-3.5 max-[42rem]:py-2 max-[42rem]:text-xs ${chip.offsetClass}`.trim()}
                  style={{ transform: `rotate(${chip.tilt})` }}
                >
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full max-[42rem]:h-2 max-[42rem]:w-2 ${chip.dotClass}`} aria-hidden="true" />
                  {chip.text}
                </li>
              ))}
            </ul>

            <div className="hero__phone relative mr-[4%] w-[min(300px,70%)] max-[68rem]:mr-0 max-[42rem]:w-[228px]">
              <div ref={phoneWrapRef}>
                <PhoneFrame
                  src="assets/screens/d02-comparison.png"
                  alt="Layar perbandingan biaya tiga fasilitas kesehatan"
                  zoomTitle="Perbandingan 3 Faskes"
                  ariaLabel="Perbesar layar perbandingan"
                  cursorLabel="Perbesar"
                  loading="eager"
                  fetchPriority="high"
                  onZoom={onZoom}
                />
              </div>
            </div>

            <div
              ref={receiptWrapRef}
              className="hero__receipt receipt-jagged receipt-jagged--hero absolute bottom-[6%] left-[6%] z-10 flex -rotate-3 flex-col gap-0.5 bg-surface px-6 pt-4 pb-[26px] max-[42rem]:static max-[42rem]:-mt-6 max-[42rem]:self-center max-[42rem]:px-5 max-[42rem]:pt-3 max-[42rem]:pb-5"
              aria-hidden="true"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.08em] text-ink-2 uppercase">Selisih harga</span>
              <strong className="bg-lime px-1 font-mono text-[clamp(1.75rem,2.4vw,2.25rem)] leading-[1.1] font-semibold tabular-nums">
                Rp110.000
              </strong>
              <span className="font-mono text-xs font-semibold tracking-[0.08em] text-ink-2 uppercase">Cek darah · 3 faskes</span>
            </div>
          </div>
        </div>

        <ul className="mt-16 grid list-none grid-cols-4 gap-6 border-t border-[oklch(22.5%_0.012_260/0.14)] p-0 pt-10 max-[68rem]:grid-cols-2 max-[68rem]:gap-x-4 max-[68rem]:gap-y-5 max-[42rem]:mt-10 max-[42rem]:pt-8">
          <li className="icon-strip__item flex items-center gap-4 text-ink max-[42rem]:items-start max-[42rem]:gap-2.5">
            <svg viewBox="0 0 24 24" width={40} height={40} aria-hidden="true" className="shrink-0 text-pink-ink max-[42rem]:h-6 max-[42rem]:w-6">
              <path d="M3 12.5V4a1 1 0 0 1 1-1h8.5L21 11.5 12.5 20 3 12.5Z" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
              <circle cx={8} cy={8} r={1.6} fill="currentColor" />
            </svg>
            <div className="flex flex-col gap-0.5">
              <strong className="font-display text-[clamp(1rem,1.5vw,1.375rem)] leading-[1.15] font-black tracking-[-0.02em]">
                Harga dulu
              </strong>
              <span className="text-xs font-semibold tracking-[0.06em] text-ink-on-pastel uppercase max-[42rem]:text-[0.6875rem]">Tetap atau estimasi</span>
            </div>
          </li>

          <li className="icon-strip__item flex items-center gap-4 border-l border-[oklch(22.5%_0.012_260/0.14)] pl-6 text-ink max-[68rem]:border-l-0 max-[68rem]:pl-0 max-[42rem]:items-start max-[42rem]:gap-2.5">
            <svg viewBox="0 0 24 24" width={40} height={40} aria-hidden="true" className="shrink-0 text-pink-ink max-[42rem]:h-6 max-[42rem]:w-6">
              <rect x={3} y={5} width={18} height={16} rx={3} fill="none" stroke="currentColor" strokeWidth={2} />
              <path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="flex flex-col gap-0.5">
              <strong className="font-display text-[clamp(1rem,1.5vw,1.375rem)] leading-[1.15] font-black tracking-[-0.02em]">
                Status jujur
              </strong>
              <span className="text-xs font-semibold tracking-[0.06em] text-ink-on-pastel uppercase max-[42rem]:text-[0.6875rem]">Pending sampai pasti</span>
            </div>
          </li>

          <li className="icon-strip__item flex items-center gap-4 border-l border-[oklch(22.5%_0.012_260/0.14)] pl-6 text-ink max-[68rem]:border-l-0 max-[68rem]:pl-0 max-[42rem]:items-start max-[42rem]:gap-2.5">
            <svg viewBox="0 0 24 24" width={40} height={40} aria-hidden="true" className="shrink-0 text-pink-ink max-[42rem]:h-6 max-[42rem]:w-6">
              <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
              <path d="M8 14h8" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
            </svg>
            <div className="flex flex-col gap-0.5">
              <strong className="font-display text-[clamp(1rem,1.5vw,1.375rem)] leading-[1.15] font-black tracking-[-0.02em]">
                Arsip rapi
              </strong>
              <span className="text-xs font-semibold tracking-[0.06em] text-ink-on-pastel uppercase max-[42rem]:text-[0.6875rem]">Hasil RS terpisah</span>
            </div>
          </li>

          <li className="icon-strip__item flex items-center gap-4 border-l border-[oklch(22.5%_0.012_260/0.14)] pl-6 text-ink max-[68rem]:border-l-0 max-[68rem]:pl-0 max-[42rem]:items-start max-[42rem]:gap-2.5">
            <svg viewBox="0 0 24 24" width={40} height={40} aria-hidden="true" className="shrink-0 text-pink-ink max-[42rem]:h-6 max-[42rem]:w-6">
              <path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6l-8-3Z" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
              <path d="m9 12 2 2 4-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="flex flex-col gap-0.5">
              <strong className="font-display text-[clamp(1rem,1.5vw,1.375rem)] leading-[1.15] font-black tracking-[-0.02em]">
                Izin di tangan Anda
              </strong>
              <span className="text-xs font-semibold tracking-[0.06em] text-ink-on-pastel uppercase max-[42rem]:text-[0.6875rem]">Cabut kapan saja</span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
