import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const pillRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const pill = pillRef.current;
    if (!pill) return;

    gsap.set(pill, { xPercent: -50, yPercent: -120, scale: 0.75, opacity: 0 });
    const moveX = gsap.quickTo(pill, 'x', { duration: 0.18, ease: 'power3.out' });
    const moveY = gsap.quickTo(pill, 'y', { duration: 0.18, ease: 'power3.out' });

    let activeTarget: Element | null = null;

    const show = (text: string) => {
      setLabel(text);
      gsap.to(pill, { scale: 1, opacity: 1, duration: 0.2, ease: 'back.out(1.8)', overwrite: 'auto' });
    };

    const hide = () => {
      gsap.to(pill, { scale: 0.75, opacity: 0, duration: 0.16, ease: 'power2.out', overwrite: 'auto' });
    };

    const onPointerMove = (e: PointerEvent) => {
      moveX(e.clientX);
      moveY(e.clientY);
    };

    const onPointerOver = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest('[data-cursor]');
      if (!target) return;
      activeTarget = target;
      const text = target.getAttribute('data-cursor') || '';
      if (text) show(text);
    };

    const onPointerOut = (e: PointerEvent) => {
      if (!activeTarget) return;
      const related = e.relatedTarget as Element | null;
      if (related && activeTarget.contains(related)) return;
      const nextTarget = related?.closest('[data-cursor]');
      if (nextTarget) {
        activeTarget = nextTarget;
        const text = nextTarget.getAttribute('data-cursor') || '';
        if (text) show(text);
        return;
      }
      activeTarget = null;
      hide();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, true);
    document.addEventListener('pointerout', onPointerOut, true);
    document.addEventListener('pointerleave', hide);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver, true);
      document.removeEventListener('pointerout', onPointerOut, true);
      document.removeEventListener('pointerleave', hide);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[450] inline-flex items-center gap-1.5 rounded-full border border-charcoal-border bg-charcoal px-3.5 py-1.5 font-mono text-xs font-semibold tracking-[0.04em] whitespace-nowrap text-on-dark shadow-float will-change-transform"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-lime" />
      <span>{label}</span>
    </div>
  );
}
