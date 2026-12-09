import { FAQ_ITEMS } from '../data/lintasa';
import { SplitHeading } from './SplitHeading';

export function FaqSection() {
  return (
    <section className="py-32 max-[42rem]:py-12" id="tanya" data-header-theme="light">
      <div className="container-shell grid grid-cols-[minmax(0,4fr)_minmax(0,8fr)] items-start gap-16 max-[68rem]:grid-cols-1 max-[68rem]:gap-8">
        <div className="sticky top-24 max-[68rem]:static" data-reveal>
          <SplitHeading
            as="h2"
            text="Pertanyaan, dijawab."
            className="max-w-[20ch] text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.02] font-black tracking-[-0.025em]"
          />
        </div>

        <div className="flex flex-col border-t border-rule-strong" data-reveal>
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="faq-item border-b border-rule-strong">
              <summary className="flex min-h-[64px] list-none items-center justify-between gap-4 py-4 font-display text-[var(--text-lead)] font-bold">
                {item.question}
                <span className="faq-plus shrink-0 text-[var(--text-title)] text-pink-strong" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="max-w-[60ch] pb-6 text-ink-2">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
