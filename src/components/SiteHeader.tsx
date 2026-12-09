import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_LINKS, type HeaderTheme } from '../data/lintasa';

gsap.registerPlugin(ScrollTrigger);

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuOpenRef = useRef(false);
  menuOpenRef.current = menuOpen;

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const themedBands = Array.from(document.querySelectorAll<HTMLElement>('[data-header-theme]'));
    const updateHeaderTheme = () => {
      if (!themedBands.length) return;
      const probeY = header.offsetHeight + 4;
      let activeTheme: HeaderTheme = (themedBands[0].dataset.headerTheme as HeaderTheme) || 'light';
      for (const band of themedBands) {
        const rect = band.getBoundingClientRect();
        if (Math.round(rect.top) <= probeY && Math.round(rect.bottom) > probeY) {
          activeTheme = (band.dataset.headerTheme as HeaderTheme) || activeTheme;
          break;
        }
      }
      header.dataset.theme = activeTheme;
    };

    window.addEventListener('scroll', updateHeaderTheme, { passive: true });
    window.addEventListener('resize', updateHeaderTheme, { passive: true });
    updateHeaderTheme();

    const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let trigger: ScrollTrigger | null = null;
    if (motion) {
      trigger = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          header.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > 320 && !menuOpenRef.current);
        },
      });
    }

    return () => {
      window.removeEventListener('scroll', updateHeaderTheme);
      window.removeEventListener('resize', updateHeaderTheme);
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

  return (
    <header ref={headerRef} className="site-header" id="site-header" data-theme="blue">
      <div className="container-shell flex min-h-[72px] items-center justify-between gap-6">
        <a href="#top" className="inline-flex min-h-[44px] shrink-0 items-center no-underline" aria-label="Beranda LINTASA">
          <img
            className="logo-for-dark h-[28px] w-[124px]"
            src="assets/lintasa-horizontal-on-dark.svg"
            width={124}
            height={28}
            alt="LINTASA"
          />
          <img
            className="logo-for-light h-[28px] w-[124px]"
            src="assets/lintasa-horizontal.svg"
            width={124}
            height={28}
            alt="LINTASA"
          />
        </a>

        <nav className="flex items-center gap-2 max-[54rem]:hidden" aria-label="Navigasi utama">
          {NAV_LINKS.map((item) => (
            <a key={item.href} className={item.isCta ? 'nav-link nav-link--cta' : 'nav-link'} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          ref={toggleBtnRef}
          type="button"
          className="nav-toggle hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-current bg-transparent px-4 font-body text-sm font-semibold max-[54rem]:inline-flex"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={handleToggleMenu}
        >
          Menu
        </button>
      </div>

      <div className="border-t border-rule bg-paper py-4" id="mobile-menu" hidden={!menuOpen}>
        <div className="container-shell">
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex min-h-[44px] items-center rounded-nested px-4 font-semibold text-ink no-underline"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
