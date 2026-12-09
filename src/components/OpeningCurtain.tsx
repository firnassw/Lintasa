import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function OpeningCurtain() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const curtainRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!visible) return;
    const curtain = curtainRef.current;
    const counter = counterRef.current;
    if (!curtain || !counter) return;

    const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!motion) {
      setVisible(false);
      return;
    }

    const ctx = gsap.context(() => {
      const progress = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
        },
      });

      tl.to(progress, {
        value: 100,
        duration: 0.48,
        ease: 'power2.out',
        onUpdate: () => {
          counter.textContent = String(Math.round(progress.value)).padStart(2, '0');
        },
      })
        .to(curtain, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.65,
          ease: 'power4.inOut',
          onStart: () => {
            curtain.style.pointerEvents = 'none';
          },
        }, '+=0.06');
    }, curtain);

    return () => {
      ctx.revert();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-[500] flex flex-col justify-between bg-charcoal px-8 py-8 text-on-dark"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div className="container-shell flex items-center justify-between">
        <img
          src="assets/lintasa-horizontal-on-dark.svg"
          width={124}
          height={28}
          alt=""
          className="h-[28px] w-[124px]"
        />
        <span className="font-mono text-xs tracking-[0.08em] text-on-dark-muted uppercase">
          Tahu harga sebelum berangkat
        </span>
      </div>

      <div className="container-shell flex items-end justify-between pb-4">
        <p className="font-display text-[clamp(1.25rem,2vw,1.75rem)] font-bold text-on-dark-muted">
          Memuat pratinjau...
        </p>
        <span
          ref={counterRef}
          className="font-mono text-[clamp(3rem,7vw,6rem)] leading-none font-semibold tracking-[-0.04em] text-brand-blue tabular-nums"
        >
          00
        </span>
      </div>
    </div>
  );
}
