import { NAV_LINKS, STORE_OPTIONS } from '../data/lintasa';
import { MagneticButton } from './MagneticButton';
import { SplitHeading } from './SplitHeading';

interface ClosingSectionProps {
  onOpenDownload: (store: string, trigger: HTMLElement) => void;
}

const DATA_PRINCIPLES = [
  'Harga tetap dan estimasi selalu dilabeli terpisah',
  'Status booking tetap Pending sampai faskes mengonfirmasi',
  'Asisten hanya menjelaskan istilah, bukan diagnosis medis',
] as const;

export function ClosingSection({ onOpenDownload }: ClosingSectionProps) {
  return (
    <>
      <section
        className="closing-band bg-charcoal pt-24 pb-16 text-on-dark max-[42rem]:pt-14 max-[42rem]:pb-10"
        id="unduh"
        data-header-theme="dark"
      >
        <div className="container-shell">
          <div className="rounded-[36px] bg-brand-blue px-10 py-14 text-ink md:px-14 md:py-16 max-[42rem]:rounded-shell max-[42rem]:px-6 max-[42rem]:py-10">
            <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] items-end gap-10 max-[58rem]:grid-cols-1 max-[58rem]:items-start">
              <div className="flex flex-col items-start gap-6">
                <img
                  className="closing-app-icon h-[72px] w-[72px] rounded-[20px] shadow-phone"
                  src="assets/lintasa-app-icon-duotone.svg"
                  width={72}
                  height={72}
                  alt="App icon LINTASA"
                  loading="lazy"
                />
                <SplitHeading
                  as="h2"
                  text="Cek harganya dulu. Baru berangkat."
                  className="max-w-[13ch] text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[0.98] font-black tracking-[-0.03em] text-ink"
                />
              </div>

              <div className="flex flex-col items-start gap-5">
                <p className="max-w-[36ch] text-[var(--text-lead)] leading-[1.5] text-ink-on-pastel">
                  Gratis untuk iOS dan Android. Pindai QR untuk membuka prototipe aplikasi.
                </p>
                <div className="closing-actions flex flex-wrap gap-3 max-[42rem]:w-full">
                  {STORE_OPTIONS.map((opt) => (
                    <MagneticButton
                      key={opt.store}
                      type="button"
                      data-cursor="Buka"
                      className={`btn-ui btn-ui--lg max-[42rem]:w-full ${
                        opt.variant === 'primary'
                          ? 'bg-charcoal text-on-dark shadow-float hover:bg-charcoal-2'
                          : 'border border-charcoal/25 bg-surface text-ink hover:bg-paper-2'
                      }`}
                      onClick={(e) => onOpenDownload(opt.store, e.currentTarget)}
                    >
                      {opt.label}
                    </MagneticButton>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-charcoal text-on-dark" data-header-theme="dark">
        <div className="container-shell">
          <div className="grid grid-cols-[minmax(0,1.45fr)_minmax(0,0.9fr)_minmax(0,1.05fr)] gap-12 border-t border-charcoal-border pt-14 pb-12 max-[58rem]:grid-cols-1 max-[58rem]:gap-10">
            {/* Zone 1: Brand & Emergency Notice */}
            <div className="flex flex-col items-start gap-5">
              <a href="#top" className="inline-flex min-h-[44px] items-center no-underline" aria-label="Kembali ke atas halaman LINTASA">
                <img
                  src="assets/lintasa-horizontal-on-dark.svg"
                  width={132}
                  height={30}
                  alt="LINTASA"
                  className="h-[30px] w-[132px]"
                />
              </a>
              <p className="max-w-[40ch] text-sm leading-relaxed text-on-dark-muted">
                Bandingkan tarif tiga faskes berdampingan, pantau status booking Pending ke Confirmed, dan pisahkan arsip hasil lab resmi.
              </p>
              <p className="max-w-[44ch] rounded-nested border border-charcoal-border bg-charcoal-2/60 px-4 py-3 text-sm leading-relaxed text-on-dark-muted">
                LINTASA bukan layanan darurat. Dalam keadaan darurat medis, segera hubungi layanan darurat setempat.
              </p>
            </div>

            {/* Zone 2: Real Section Navigation */}
            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.08em] text-on-dark-muted uppercase">
                Navigasi
              </span>
              <nav aria-label="Navigasi footer">
                <ul className="m-0 flex list-none flex-col p-0">
                  {NAV_LINKS.map((item, idx) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="flex min-h-[44px] items-center justify-between border-b border-charcoal-border/60 text-sm font-semibold text-on-dark-muted no-underline transition-colors hover:text-brand-blue"
                      >
                        <span>{item.isCta ? 'Unduh' : item.label}</span>
                        <span className="font-mono text-xs tabular-nums opacity-70">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Zone 3: Data Commitments & Back to Top */}
            <div className="flex flex-col items-start gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.08em] text-on-dark-muted uppercase">
                Prinsip Data
              </span>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {DATA_PRINCIPLES.map((principle) => (
                  <li key={principle} className="text-sm leading-relaxed text-on-dark-muted">
                    {principle}
                  </li>
                ))}
              </ul>
              <a
                href="#top"
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-charcoal-border bg-charcoal-2 px-5 text-sm font-semibold text-on-dark no-underline transition-colors hover:border-lime hover:bg-lime hover:text-ink"
              >
                Kembali ke atas
              </a>
            </div>
          </div>

          {/* Monumental Brand Mast */}
          <div className="border-t border-charcoal-border pt-10 pb-8">
            <img
              src="assets/lintasa-horizontal-on-dark.svg"
              width={124}
              height={28}
              alt=""
              aria-hidden="true"
              className="pointer-events-none mx-auto h-auto w-full max-w-[1160px] opacity-[0.10] select-none"
            />
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-on-dark-muted">
              <span>© 2026 LINTASA</span>
              <span>Prototipe iOS &amp; Android · Transparansi Biaya Kesehatan</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
