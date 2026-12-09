import { ASK_CLOUD } from '../data/lintasa';
import { SplitHeading } from './SplitHeading';

export function QuestionCloudSection() {
  return (
    <section className="py-32 max-[42rem]:py-16" id="cara-kerja" data-header-theme="light">
      <div className="container-shell">
        <div className="mx-auto mb-16 flex flex-col items-center gap-4 text-center" data-reveal>
          <SplitHeading
            as="h2"
            text="Seperti tanya teman yang kerja di klinik."
            className="max-w-[18ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.02] font-black tracking-[-0.025em]"
          />
          <p className="max-w-[56ch] text-[var(--text-lead)] text-ink-2">
            Cari faskes, bandingkan biaya, booking, dan simpan hasil lab di satu aplikasi. Tidak perlu lagi chat tiga admin dan menunggu dibalas.
          </p>
        </div>

        <ul className="ask-cloud mx-auto flex max-w-[860px] list-none flex-wrap justify-center gap-3 p-0" aria-label="Hal yang bisa Anda tanyakan" data-reveal>
          {ASK_CLOUD.map((item, idx) => (
            <li
              key={item.text}
              className={`rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap text-ink ${idx % 2 === 1 ? 'bg-pink-light' : 'bg-blue-light'}`}
              style={{ transform: `rotate(${item.tilt})` }}
            >
              {item.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
