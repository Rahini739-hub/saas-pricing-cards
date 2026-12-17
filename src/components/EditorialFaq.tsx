import { Minus, Plus } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { FAQ_ITEMS } from '../data/pricing';

export function EditorialFaq() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="questions"
      aria-labelledby="faq-heading"
      className="mx-auto max-w-[1200px] px-6 lg:px-10 py-20 lg:py-24 border-t border-[#123C3A]/15"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#123C3A]/65">
            Billing & Licensing
          </p>
          <h2
            id="faq-heading"
            className="mt-2 font-editorial text-[30px] sm:text-[36px] leading-[1.12] font-medium tracking-[-0.02em] text-[#123C3A] [text-wrap:balance]"
          >
            Straightforward answers before you commit.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-[#123C3A]/75 max-w-[40ch]">
            No hidden implementation fees, mandatory multi-year lock-ins, or metered
            per-build overages.
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-[#123C3A]/16 border-t border-b border-[#123C3A]/16">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const orbFloatStyle = {
              '--lm-float-duration': `${5.1 + idx * 0.45}s`,
              '--lm-float-delay': `${-idx * 1.1}s`,
            } as CSSProperties;

            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#E58A35] focus-visible:outline-offset-2"
                >
                  <span className="font-editorial text-[19px] sm:text-[20px] font-medium text-[#123C3A] group-hover:text-[#123C3A]/80 transition-colors">
                    {item.question}
                  </span>

                  <span
                    className="lm-float-stage-subtle shrink-0"
                    style={orbFloatStyle}
                    aria-hidden="true"
                  >
                    <span className="lm-lift-stage group-hover:-translate-y-0.5 group-active:translate-y-0.5">
                      <span
                        className={`liquid-metal-shell ${
                          isOpen ? 'liquid-metal-amber' : 'liquid-metal-cream'
                        }`}
                      >
                        <span className="liquid-metal-surface h-[38px] w-[38px] p-0">
                          <span className="liquid-metal-grain" />
                          <span className="liquid-metal-dome" />
                          <span className="liquid-metal-specular" />
                          <span className="relative z-10 inline-flex items-center justify-center">
                            {isOpen ? (
                              <Minus className="h-4 w-4" strokeWidth={2.25} />
                            ) : (
                              <Plus className="h-4 w-4" strokeWidth={2.25} />
                            )}
                          </span>
                        </span>
                      </span>
                    </span>
                  </span>
                </button>
                {isOpen ? (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-6 pr-12 text-[15px] leading-[1.65] text-[#123C3A]/78"
                  >
                    {item.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
