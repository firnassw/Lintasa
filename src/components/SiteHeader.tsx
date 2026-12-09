import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_LINKS, type HeaderTheme } from '../data/lintasa';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const SECTION_LINKS = NAV_LINKS.filter((item) => !item.isCta);
const CTA_LINK = NAV_LINKS.find((item) => item.isCta) ?? { href: '#unduh', label: 'Unduh LINTASA', isCta: true };

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const activeHrefRef = useRef<string | null>(null);
  const hoveredHrefRef = useRef<string | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuOpenRef = useRef(false);
  menuOpenRef.current = menuOpen;

  const positionIndicator = (href: string | null) => {
    const pill = indicatorRef.current;
    if (!pill) return;

    if (!href) {
      pill.style.opacity = '0';
      return;
    }

    const target = linkRefs.current[href];
    if (!target) {
      pill.style.opacity = '0';
      return;
    }

    pill.style.width = `${target.offsetWidth}px`;
    pill.style.transform = `translate3d(${target.offsetLeft}px, -50%, 0)`;
    pill.style.opacity = '1';
  };

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const themedBands = Array.from(document.querySelectorAll<HTMLElement>('[data-header-theme]'));
    const sectionTargets = SECTION_LINKS.map((item) => ({
      href: item.href,
      el: document.querySelector<HTMLElement>(item.href),
    })).filter((entry): entry is { href: string; el: HTMLElement } => Boolean(entry.el));

    const updateHeaderState = () => {
      if (themedBands.length) {
        const probeY = 48;
        let activeTheme: HeaderTheme = (themedBands[0].dataset.headerTheme as HeaderTheme) || 'light';
        for (const band of themedBands) {
          const rect = band.getBoundingClientRect();
          if (Math.round(rect.top) <= probeY && Math.round(rect.bottom) > probeY) {
            activeTheme = (band.dataset.headerTheme as HeaderTheme) || activeTheme;
            break;
          }
        }
        header.dataset.theme = activeTheme;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${String(Math.round(ratio * 100)).padStart(2, '0')}%`;
      }

      const sectionProbeY = 160;
      let nextActive: string | null = null;
      for (const { href, el } of sectionTargets) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= sectionProbeY && rect.bottom > sectionProbeY) {
          nextActive = href;
          break;
        }
      }

      if (nextActive !== activeHrefRef.current) {
        activeHrefRef.current = nextActive;
        Object.entries(linkRefs.current).forEach(([href, link]) => {
          if (!link) return;
          link.dataset.active = String(href === nextActive);
        });
      }

      if (!hoveredHrefRef.current) {
        positionIndicator(nextActive);
      }
    };

    window.addEventListener('scroll', updateHeaderState, { passive: true });
    window.addEventListener('resize', updateHeaderState, { passive: true });
    window.addEventListener('lintasa:theme-change', updateHeaderState);
    updateHeaderState();

    const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let trigger: ScrollTrigger | null = null;
    if (motion) {
      trigger = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          header.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > 360 && !menuOpenRef.current);
        },
      });
    }

    return () => {
      window.removeEventListener('scroll', updateHeaderState);
      window.removeEventListener('resize', updateHeaderState);
      window.removeEventListener('lintasa:theme-change', updateHeaderState);
      trigger?.kill();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleToggleMenu = () => {
    setMenuOpen((prev) => !prev);
    headerRef.current?.classList.remove('is-hidden');
  };

  const handleLinkEnter = (href: string) => {
    hoveredHrefRef.current = href;
    positionIndicator(href);
  };

  const handleNavLeave = () => {
    hoveredHrefRef.current = null;
    positionIndicator(activeHrefRef.current);
  };

  return (
    <header
      ref={headerRef}
      className="site-header pointer-events-none fixed inset-x-0 top-4 z-[300] px-4 max-[54rem]:top-3 max-[54rem]:px-3"
      id="site-header"
      data-theme="blue"
    >
      <div className="nav-island pointer-events-auto relative mx-auto flex h-[56px] w-full max-w-[980px] items-center justify-between gap-3 overflow-hidden rounded-full border border-white/12 bg-charcoal pr-1.5 pl-4 text-on-dark shadow-float max-[54rem]:h-[48px] max-[54rem]:pr-1 max-[54rem]:pl-4">
        <div className="flex items-center gap-3">
          <a href="#top" className="inline-flex min-h-[44px] shrink-0 items-center no-underline" aria-label="Beranda LINTASA">
            <img
              className="h-[25px] w-[112px]"
              src="assets/lintasa-horizontal-on-dark.svg"
              width={112}
              height={25}
              alt="LINTASA"
            />
          </a>
          <span className="hidden h-5 w-px bg-charcoal-border min-[54rem]:block" aria-hidden="true" />
        </div>

        <nav
          ref={navRef}
          className="relative flex items-center gap-0.5 max-[54rem]:hidden"
          aria-label="Navigasi utama"
          onPointerLeave={handleNavLeave}
        >
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="nav-pill-indicator pointer-events-none absolute top-1/2 left-0 h-9 rounded-full border border-brand-blue/50 bg-brand-blue/24 opacity-0"
          />
          {SECTION_LINKS.map((item) => (
            <a
              key={item.href}
              ref={(el) => {
                linkRefs.current[item.href] = el;
              }}
              href={item.href}
              onPointerEnter={() => handleLinkEnter(item.href)}
              onFocus={() => handleLinkEnter(item.href)}
              onBlur={handleNavLeave}
              className="nav-roll group relative inline-flex min-h-[40px] items-center rounded-full px-3.5 text-sm font-semibold whitespace-nowrap text-on-dark-muted no-underline transition-colors hover:text-on-dark focus-visible:text-on-dark data-[active=true]:text-on-dark"
            >
              <span className="relative block h-[1.35em] overflow-hidden leading-[1.35]">
                <span className="nav-roll__top block transition-transform duration-300 ease-out group-hover:-translate-y-full group-focus-visible:-translate-y-full">
                  {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className="nav-roll__bottom absolute inset-0 block translate-y-full text-on-dark transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0"
                >
                  {item.label}
                </span>
              </span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-3 lg:flex">
            <span className="h-5 w-px bg-charcoal-border" aria-hidden="true" />
            <span
              ref={pctRef}
              className="min-w-[3.5ch] text-right font-mono text-xs font-semibold text-on-dark-muted tabular-nums"
              aria-hidden="true"
            >
              00%
            </span>
          </div>

          <MagneticButton
            as="a"
            href={CTA_LINK.href}
            strength={5}
            className="btn-ui h-[44px] min-h-[44px] bg-lime px-5 text-sm font-bold text-ink shadow-none hover:bg-brand-blue max-[54rem]:hidden"
          >
            {CTA_LINK.label}
          </MagneticButton>

          <button
            ref={toggleBtnRef}
            type="button"
            className="hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-charcoal-border bg-charcoal-2 px-4 font-body text-sm font-semibold text-on-dark max-[54rem]:inline-flex max-[54rem]:h-[40px] max-[54rem]:min-h-[40px] max-[54rem]:text-xs"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={handleToggleMenu}
          >
            {menuOpen ? 'Tutup' : 'Menu'}
          </button>
        </div>

        <div
          ref={progressRef}
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-lime will-change-transform"
        />
      </div>

      <div
        className="pointer-events-auto mx-auto mt-2 max-w-[980px] rounded-card border border-charcoal-border bg-charcoal p-3 text-on-dark shadow-float min-[54rem]:hidden"
        id="mobile-menu"
        hidden={!menuOpen}
      >
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {SECTION_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="flex min-h-[44px] items-center rounded-nested px-4 font-semibold text-on-dark-muted no-underline hover:bg-charcoal-2 hover:text-on-dark"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={CTA_LINK.href}
              className="flex min-h-[44px] items-center justify-center rounded-full bg-lime px-4 text-sm font-bold text-ink no-underline"
              onClick={() => setMenuOpen(false)}
            >
              {CTA_LINK.label}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
