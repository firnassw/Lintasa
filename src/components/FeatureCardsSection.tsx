import { useRef, useState } from 'react';
import gsap from 'gsap';
import {
  GLUCOSE_POINTS,
  LAB_ARCHIVE_ITEMS,
  PRIVACY_CONTROLS,
  SERVICE_PACKAGES,
} from '../data/lintasa';
import { SplitHeading } from './SplitHeading';

export function FeatureCardsSection() {
  const [selectedPkgId, setSelectedPkgId] = useState<string>(SERVICE_PACKAGES[0].id);
  const [pkgFeedback, setPkgFeedback] = useState('');
  const ctaRef = useRef<HTMLButtonElement>(null);
  const feedbackRef = useRef<HTMLParagraphElement>(null);

  const [activeGlucoseIdx, setActiveGlucoseIdx] = useState<number>(2);
  const readoutRef = useRef<HTMLParagraphElement>(null);
  const dotRefs = useRef<Array<SVGCircleElement | null>>([]);

  const [consents, setConsents] = useState<Record<'provider' | 'assistant', boolean>>({
    provider: true,
    assistant: true,
  });

  const selectedPkg = SERVICE_PACKAGES.find((p) => p.id === selectedPkgId) ?? SERVICE_PACKAGES[0];
  const activeGlucose = GLUCOSE_POINTS[activeGlucoseIdx] ?? GLUCOSE_POINTS[2];

  const handlePackageChange = (pkgId: string) => {
    setSelectedPkgId(pkgId);
    setPkgFeedback('');
    const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (motion && ctaRef.current) {
      gsap.fromTo(ctaRef.current, { scale: 0.94 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
    }
  };

  const handlePackageConfirm = () => {
    setPkgFeedback(`Pilihan ${selectedPkg.name} siap dilanjutkan di aplikasi LINTASA.`);
    const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (motion && feedbackRef.current) {
      gsap.fromTo(feedbackRef.current, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 });
    }
  };

  const handleSelectGlucose = (idx: number) => {
    setActiveGlucoseIdx(idx);
    const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (motion) {
      dotRefs.current.forEach((dot, i) => {
        if (!dot) return;
        gsap.to(dot, { attr: { r: i === idx ? 8 : 5 }, duration: 0.35, ease: 'back.out(3)' });
      });
      if (readoutRef.current) {
        gsap.fromTo(readoutRef.current, { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 });
      }
    }
  };

  const handleToggleConsent = (id: 'provider' | 'assistant') => {
    setConsents((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="py-32 max-[42rem]:py-12" id="fitur" data-header-theme="light">
      <div className="container-shell">
        <div className="grid grid-cols-2 gap-6 max-[54rem]:grid-cols-1 max-[42rem]:gap-4">
          {/* Archive (blue) */}
          <article
            className="say-card flex min-w-0 flex-col gap-4 rounded-shell bg-brand-blue px-10 pt-16 pb-10 max-[42rem]:rounded-card max-[42rem]:p-5"
            data-reveal
          >
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-ink-2">Anda, mencari hasil lab</p>
            <SplitHeading as="h3" text="PDF lab bulan lalu di mana?" className="quote text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.08]" />
            <p className="max-w-[48ch] text-ink-on-pastel max-[42rem]:text-sm">
              Semua hasil tersimpan di satu lini masa. Hasil dari RS mitra diberi label Terverifikasi, file yang Anda unggah sendiri diberi label berbeda.
            </p>
            <ul className="mt-auto mb-0 list-none rounded-card bg-surface px-6 py-2 shadow-card-soft max-[42rem]:rounded-nested max-[42rem]:px-4 max-[42rem]:py-1">
              {LAB_ARCHIVE_ITEMS.map((item, idx) => (
                <li
                  key={item.title}
                  className={`flex items-center justify-between gap-4 py-4 max-[42rem]:gap-2 max-[42rem]:py-3 ${idx > 0 ? 'border-t border-rule' : ''}`}
                >
                  <span className="min-w-0">
                    <strong className="block text-base max-[42rem]:text-sm">{item.title}</strong>
                    <small className="block text-sm text-ink-2 max-[42rem]:text-xs">{item.meta}</small>
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-[0.8125rem] font-semibold whitespace-nowrap text-ink max-[42rem]:px-2.5 max-[42rem]:text-xs ${
                      item.source === 'provider' ? 'bg-blue-light' : 'border border-dashed border-rule-strong'
                    }`}
                  >
                    {item.badge}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          {/* Package price (lime, best value) */}
          <article
            className="say-card say-card--lime flex min-w-0 flex-col gap-4 rounded-shell bg-lime px-10 pt-16 pb-10 max-[42rem]:rounded-card max-[42rem]:p-5"
            data-reveal
          >
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-ink-2">Anda, memilih paket</p>
            <SplitHeading as="h3" text="Paket lengkap beda berapa?" className="quote text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.08]" />
            <p className="max-w-[48ch] text-ink-on-pastel max-[42rem]:text-sm">
              Ganti paket, dan harga di tombol langsung ikut berubah. Tidak ada biaya yang muncul belakangan.
            </p>
            <div className="mt-auto flex flex-col gap-4 rounded-card bg-surface p-6 text-ink shadow-card-soft max-[42rem]:gap-3 max-[42rem]:rounded-nested max-[42rem]:p-4">
              <div className="flex flex-col gap-2" role="radiogroup" aria-label="Pilih paket layanan">
                {SERVICE_PACKAGES.map((pkg) => (
                  <div key={pkg.id}>
                    <input
                      className="variant-radio sr-only"
                      type="radio"
                      name="paket"
                      id={pkg.id}
                      checked={selectedPkgId === pkg.id}
                      onChange={() => handlePackageChange(pkg.id)}
                    />
                    <label
                      className="variant-opt flex min-h-[62px] cursor-pointer items-center justify-between gap-4 rounded-nested border-2 border-rule px-4 py-3"
                      htmlFor={pkg.id}
                    >
                      <span className="flex flex-col gap-0.5">
                        <span className="text-sm font-semibold">{pkg.name}</span>
                        <span className="text-sm text-ink-2">{pkg.desc}</span>
                      </span>
                      <span className="font-mono font-semibold whitespace-nowrap">{pkg.price}</span>
                    </label>
                  </div>
                ))}
              </div>
              <button
                ref={ctaRef}
                type="button"
                className="btn-ui btn-ui--primary w-full"
                id="variant-cta"
                onClick={handlePackageConfirm}
              >
                {`Booking ${selectedPkg.price}`}
              </button>
              <p ref={feedbackRef} className="min-h-[1.5lh] text-sm text-ink-2" id="variant-feedback" aria-live="polite">
                {pkgFeedback}
              </p>
            </div>
          </article>

          {/* Lab chart (charcoal) */}
          <article
            className="say-card say-card--dark flex min-w-0 flex-col gap-4 rounded-shell bg-charcoal px-10 pt-16 pb-10 text-on-dark max-[42rem]:rounded-card max-[42rem]:p-5"
            data-reveal
          >
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-on-dark-muted">Anda, membaca hasil</p>
            <SplitHeading as="h3" text="Gula 94 itu normal?" className="quote text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.08]" />
            <p className="max-w-[48ch] text-on-dark-muted max-[42rem]:text-sm">
              Grafik memakai warna netral dan selalu menampilkan rentang acuan. Angka normal tidak diwarnai merah.
            </p>
            <div className="mt-auto flex flex-col gap-4 rounded-card bg-surface p-6 text-ink shadow-card-soft max-[42rem]:gap-3 max-[42rem]:rounded-nested max-[42rem]:p-4">
              <svg
                className="chart-svg block h-auto w-full"
                viewBox="0 0 420 132"
                width={420}
                height={132}
                role="img"
                aria-label="Grafik tren glukosa darah puasa dalam rentang acuan 70 sampai 99 mg/dL"
              >
                <rect x={24} y={28} width={372} height={62} rx={8} fill="#B6D9F7" opacity={0.55} />
                <polyline
                  fill="none"
                  stroke="#5B8DB8"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points="56,62 156,46 264,54 368,66"
                />
                {GLUCOSE_POINTS.map((pt, i) => {
                  const active = i === activeGlucoseIdx;
                  return (
                    <circle
                      key={pt.date}
                      ref={(el) => {
                        dotRefs.current[i] = el;
                      }}
                      className={`chart-dot ${active ? 'stroke-surface stroke-2' : ''}`.trim()}
                      cx={pt.cx}
                      cy={pt.cy}
                      r={active ? 7 : 5}
                      fill={active ? '#5B8DB8' : '#23262F'}
                    />
                  );
                })}
                {GLUCOSE_POINTS.map((pt) => (
                  <text key={pt.date} x={pt.cx} y={116} fontSize={11} fill="#4B5563" textAnchor="middle">
                    {pt.date}
                  </text>
                ))}
              </svg>
              <div className="flex flex-wrap gap-2 max-[42rem]:grid max-[42rem]:grid-cols-4 max-[42rem]:gap-1.5" role="group" aria-label="Pilih tanggal pemeriksaan">
                {GLUCOSE_POINTS.map((pt) => {
                  const pressed = pt.index === activeGlucoseIdx;
                  return (
                    <button
                      key={pt.date}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => handleSelectGlucose(pt.index)}
                      className={`inline-flex min-h-[44px] items-center justify-center rounded-full border px-4 font-body text-sm font-semibold whitespace-nowrap max-[42rem]:px-1 max-[42rem]:text-xs ${
                        pressed ? 'border-charcoal bg-charcoal text-on-dark' : 'border-rule-strong bg-transparent text-ink'
                      }`}
                    >
                      {pt.date}
                    </button>
                  );
                })}
              </div>
              <p ref={readoutRef} className="rounded-nested bg-paper-2 px-4 py-3 font-mono text-sm max-[42rem]:px-3 max-[42rem]:py-2.5 max-[42rem]:text-xs" id="chart-readout" aria-live="polite">
                {activeGlucose.readout}
              </p>
            </div>
          </article>

          {/* Privacy (pink) */}
          <article
            className="say-card say-card--pink flex min-w-0 flex-col gap-4 rounded-shell bg-pink px-10 pt-16 pb-10 max-[42rem]:rounded-card max-[42rem]:p-5"
            data-reveal
          >
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-ink-2">Anda, soal privasi</p>
            <SplitHeading as="h3" text="Matikan ringkasan asisten." className="quote text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.08]" />
            <p className="max-w-[48ch] text-ink-on-pastel max-[42rem]:text-sm">
              Setiap izin diatur sendiri-sendiri. Mencabut satu izin tidak memblokir fitur lain. Coba matikan salah satunya.
            </p>
            <div className="mt-auto flex flex-col gap-3">
              {PRIVACY_CONTROLS.map((ctrl) => {
                const checked = consents[ctrl.id];
                return (
                  <div key={ctrl.id} className="flex items-center justify-between gap-4 rounded-card bg-surface px-6 py-4 max-[42rem]:gap-2 max-[42rem]:rounded-nested max-[42rem]:px-4 max-[42rem]:py-3">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-semibold" id={ctrl.labelId}>
                        {ctrl.title}
                      </span>
                      <span className="text-sm text-ink-2">{ctrl.subtitle}</span>
                    </div>
                    <div className="inline-flex shrink-0 items-center gap-3">
                      <span className="min-w-[6ch] text-right text-sm font-semibold">{checked ? 'Aktif' : 'Nonaktif'}</span>
                      <button
                        type="button"
                        className="consent-switch inline-flex min-h-[44px] w-[56px] items-center border-0 bg-transparent p-1"
                        role="switch"
                        aria-checked={checked}
                        aria-labelledby={ctrl.labelId}
                        onClick={() => handleToggleConsent(ctrl.id)}
                      >
                        <span className="switch-track">
                          <span className="switch-knob" />
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>

          {/* Assistant (full width, paper) */}
          <article
            className="say-card col-span-full flex min-w-0 flex-col gap-4 rounded-shell bg-paper-2 px-10 pt-16 pb-10 max-[42rem]:rounded-card max-[42rem]:p-5"
            data-reveal
          >
            <div className="grid grid-cols-2 items-center gap-16 max-[68rem]:grid-cols-1 max-[68rem]:gap-6">
              <div className="flex flex-col gap-4 max-[42rem]:gap-3">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-ink-2">Anda, ke asisten</p>
                <SplitHeading as="h3" text="LDL itu apa?" className="quote text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.08]" />
                <p className="max-w-[48ch] text-ink-on-pastel max-[42rem]:text-sm">
                  Asisten menjelaskan istilah di hasil lab dengan bahasa sehari-hari. Ia tidak mendiagnosis, dan selalu mengarahkan Anda ke dokter untuk keputusan medis.
                </p>
              </div>
              <div className="chat-demo flex flex-col gap-3 rounded-card bg-surface p-6 shadow-card-soft max-[42rem]:rounded-nested max-[42rem]:p-4" aria-label="Contoh percakapan dengan asisten">
                <p className="max-w-[88%] self-end rounded-[20px] rounded-br-[6px] bg-charcoal px-4 py-3 text-sm leading-[1.5] text-on-dark">
                  LDL 118 di hasil lab saya itu apa?
                </p>
                <p className="max-w-[88%] self-start rounded-[20px] rounded-bl-[6px] bg-blue-light px-4 py-3 text-sm leading-[1.5] text-ink">
                  LDL sering disebut &quot;kolesterol jahat&quot;. Di hasil Anda, rentang acuannya tertulis di bawah 100 mg/dL. Diskusikan angka ini dengan dokter Anda saat kontrol.
                </p>
                <p className="text-xs font-semibold text-ink-2">Bukan diagnosis medis.</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
