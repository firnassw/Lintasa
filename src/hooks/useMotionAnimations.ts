import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function useMotionAnimations(rootRef: RefObject<HTMLDivElement | null>): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));

    if (!motion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-in'));
    }

    let observer: IntersectionObserver | null = null;
    if (motion && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              observer?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px' }
      );
      revealEls.forEach((el) => observer?.observe(el));
    }

    if (!motion) {
      return () => {
        observer?.disconnect();
      };
    }

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: { offset: -80 } });
    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onLenisScroll);

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const amountSnapshots: Array<{ el: HTMLElement; originalText: string; target: number }> = [];

    const ctx = gsap.context(() => {
      const riseWords = (words: gsap.TweenTarget, extra: gsap.TweenVars = {}) =>
        gsap.from(words, {
          yPercent: 70,
          rotate: 4,
          opacity: 0,
          duration: 0.9,
          stagger: 0.07,
          ease: 'power4.out',
          ...extra,
        });

      const heroWords = root.querySelectorAll('[data-hero-heading] .w');
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .add(riseWords(heroWords))
        .from('.hero__lead', { y: 24, opacity: 0, duration: 0.7 }, '-=0.6')
        .from('.hero__copy .btn-ui', { y: 20, opacity: 0, scale: 0.94, duration: 0.6, ease: 'back.out(2)' }, '-=0.45')
        .from('.hero__phone', { y: 80, opacity: 0, rotate: 6, duration: 1.1, ease: 'power4.out' }, 0.15)
        .from('.say-chip', { x: -30, scale: 0.6, opacity: 0, duration: 0.6, stagger: 0.14, ease: 'back.out(2.2)' }, 0.6)
        .from('.hero__receipt', { y: 60, rotate: -14, opacity: 0, duration: 0.8, ease: 'back.out(1.6)' }, 0.95)
        .from('.icon-strip__item', { y: 24, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.9);

      gsap.to('.hero__phone .phone-frame', { y: -12, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.4 });
      gsap.to('.hero__receipt', { rotate: -1, y: -6, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.8 });
      root.querySelectorAll('.say-chip').forEach((chip, i) => {
        gsap.to(chip, { y: i % 2 ? 5 : -5, duration: 2.2 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.6 });
      });

      const heroScroll: ScrollTrigger.Vars = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 };
      gsap.to('.hero__phone', { yPercent: -12, ease: 'none', scrollTrigger: heroScroll });
      gsap.to('.hero__chips', { y: -110, ease: 'none', scrollTrigger: heroScroll });
      gsap.to('.hero__receipt', { yPercent: -45, ease: 'none', scrollTrigger: heroScroll });
      gsap.to('.hero__copy', { y: 60, opacity: 0.35, ease: 'none', scrollTrigger: heroScroll });

      root.querySelectorAll('.split-heading:not([data-hero-heading])').forEach((el) => {
        const words = el.querySelectorAll('.w');
        if (!words.length) return;
        riseWords(words, {
          duration: 0.8,
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });

      gsap.from('.ask-cloud li', {
        scale: 0.4,
        y: 30,
        opacity: 0,
        duration: 0.55,
        stagger: { each: 0.05, from: 'center' },
        ease: 'back.out(2.4)',
        scrollTrigger: { trigger: '.ask-cloud', start: 'top 85%', once: true },
      });

      gsap.fromTo(
        '.price-board',
        { rotate: -7, y: 80 },
        {
          rotate: -1.5,
          y: 0,
          ease: 'none',
          scrollTrigger: { trigger: '#harga', start: 'top bottom', end: 'center center', scrub: 0.8 },
        }
      );

      gsap.fromTo(
        '#booking .phone-frame',
        { rotate: 6, y: 90 },
        {
          rotate: 0,
          y: 0,
          ease: 'none',
          scrollTrigger: { trigger: '#booking', start: 'top bottom', end: 'center center', scrub: 0.8 },
        }
      );

      gsap.from('.showcase-side', {
        x: (i: number) => (i < 2 ? 80 : -80),
        opacity: 0,
        duration: 0.9,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.showcase-stage', start: 'top 80%', once: true },
      });

      gsap.from('.closing-app-icon', {
        scale: 0.3,
        rotate: -180,
        opacity: 0,
        duration: 1,
        ease: 'back.out(1.8)',
        scrollTrigger: { trigger: '.closing-band', start: 'top 75%', once: true },
      });

      gsap.from('.closing-actions .btn-ui', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: '.closing-actions', start: 'top 90%', once: true },
      });

      const fmt = (n: number) => `Rp${Math.round(n).toLocaleString('id-ID')}`;
      root.querySelectorAll<HTMLElement>('.price-row__amt').forEach((el) => {
        const originalText = el.textContent ?? '';
        const target = Number(originalText.replace(/\D/g, ''));
        amountSnapshots.push({ el, originalText, target });
        el.textContent = 'Rp0';
      });

      if (amountSnapshots.length) {
        ScrollTrigger.create({
          trigger: '.price-board',
          start: 'top 75%',
          once: true,
          onEnter: () => {
            gsap.from('.price-row__bar', { scaleX: 0, transformOrigin: 'left center', duration: 1, stagger: 0.15, ease: 'power3.out' });
            amountSnapshots.forEach(({ el, target }, i) => {
              const counter = { v: 0 };
              gsap.to(counter, {
                v: target,
                duration: 1.2,
                delay: i * 0.15,
                ease: 'power2.out',
                onUpdate: () => {
                  el.textContent = fmt(counter.v);
                },
                onComplete: () => {
                  el.textContent = `Rp${target.toLocaleString('id-ID')}`;
                },
              });
            });
            gsap.from('.compare-winner', { scale: 0.7, opacity: 0, duration: 0.6, delay: 0.9, ease: 'back.out(2.4)' });
          },
        });
      }

      const chartLine = root.querySelector<SVGPolylineElement>('.chart-svg polyline');
      if (chartLine) {
        const len = chartLine.getTotalLength();
        gsap.fromTo(
          chartLine,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: 'power2.inOut',
            scrollTrigger: { trigger: '.chart-svg', start: 'top 85%', once: true },
          }
        );
        gsap.from('.chart-dot', {
          scale: 0,
          transformOrigin: 'center',
          duration: 0.4,
          stagger: 0.25,
          delay: 0.3,
          ease: 'back.out(3)',
          scrollTrigger: { trigger: '.chart-svg', start: 'top 85%', once: true },
        });
      }

      gsap.from('.chat-demo > *', {
        y: 16,
        scale: 0.92,
        opacity: 0,
        duration: 0.5,
        stagger: 0.5,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: '.chat-demo', start: 'top 85%', once: true },
      });
    }, root);

    return () => {
      ctx.revert();
      amountSnapshots.forEach(({ el, originalText }) => {
        el.textContent = originalText;
      });
      observer?.disconnect();
      gsap.ticker.remove(onTick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
    };
  }, [rootRef]);
}
