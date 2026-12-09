import { NAV_LINKS, STORE_OPTIONS } from '../data/lintasa';
import { SplitHeading } from './SplitHeading';

interface ClosingSectionProps {
  onOpenDownload: (store: string, trigger: HTMLElement) => void;
}

export function ClosingSection({ onOpenDownload }: ClosingSectionProps) {
  return (
    <>
      <section className="closing-band bg-charcoal py-32 text-on-dark max-[42rem]:py-16" id="unduh" data-header-theme="dark">
        <div className="container-shell flex flex-col items-center gap-6 text-center">
          <img
            className="closing-app-icon h-[88px] w-[88px] rounded-card shadow-phone"
            src="assets/lintasa-app-icon-duotone.svg"
            width={88}
            height={88}
            alt="App icon LINTASA"
            loading="lazy"
          />
          <SplitHeading
            as="h2"
            text="Cek harganya dulu. Baru berangkat."
            className="max-w-[14ch] text-[clamp(2.5rem,5.6vw,5rem)] leading-[1.02] font-black tracking-[-0.025em]"
          />
          <p className="text-on-dark-muted">Gratis untuk iOS dan Android.</p>
          <div className="closing-actions flex flex-wrap justify-center gap-3 max-[42rem]:w-full">
            {STORE_OPTIONS.map((opt) => (
              <button
                key={opt.store}
                type="button"
                className={`btn-ui btn-ui--lg max-[42rem]:w-full ${
                  opt.variant === 'primary' ? 'btn-ui--primary' : 'btn-ui--quiet-dark'
                }`}
                onClick={(e) => onOpenDownload(opt.store, e.currentTarget)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-paper py-10 text-ink-2">
        <div className="container-shell flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <a href="#top" aria-label="Kembali ke atas halaman LINTASA">
              <img src="assets/lintasa-horizontal.svg" width={112} height={25} alt="LINTASA" className="h-[25px] w-[112px]" />
            </a>
            <p className="max-w-[60ch] text-sm">
              LINTASA bukan layanan darurat. Dalam keadaan darurat, hubungi layanan darurat setempat.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center text-sm font-semibold text-ink-2 no-underline hover:text-ink hover:underline hover:underline-offset-4"
              >
                {item.isCta ? 'Unduh' : item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
