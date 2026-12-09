import { useEffect, useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import gsap from 'gsap';

type AnchorProps = {
  as: 'a';
  children: ReactNode;
  strength?: number;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

type ButtonProps = {
  as?: 'button';
  children: ReactNode;
  strength?: number;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export type MagneticButtonProps = AnchorProps | ButtonProps;

export function MagneticButton(props: MagneticButtonProps) {
  const { as = 'button', children, strength = 7, className = '', ...rest } = props;
  const elRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.25, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.25, ease: 'power3.out' });

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(Math.max(-strength, Math.min(strength, relX * strength * 2)));
      yTo(Math.max(-strength, Math.min(strength, relY * strength * 2)));
    };

    const onPointerLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' });
    };

    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerleave', onPointerLeave);

    return () => {
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
      gsap.set(el, { clearProps: 'x,y' });
    };
  }, [strength]);

  if (as === 'a') {
    const anchorRest = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a ref={elRef as React.RefObject<HTMLAnchorElement>} className={className} {...anchorRest}>
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button ref={elRef as React.RefObject<HTMLButtonElement>} className={className} {...buttonRest}>
      {children}
    </button>
  );
}
