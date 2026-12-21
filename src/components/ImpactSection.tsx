import {
  BRAND_IDENTITY,
  ECONOMIC_IMPACT_LEVELS,
  LEARNING_TO_VALUE_STEPS,
} from '../data/brochureContent';

export function ImpactSection() {
  return (
    <section id="impact" className="bg-[#FAF6F0] py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B8470A]">
              Economic Impact
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-[2.6rem] font-bold tracking-[-0.025em] text-[#0E2949] leading-[1.12]">
              Value created at{' '}
              <em className="italic font-semibold text-[#0B71A9]">every level.</em>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-[1.7] text-[#4A5A6D]">
              {BRAND_IDENTITY.economicIntro}
            </p>
          </div>
        </div>

        {/* 2x2 Soft Rounded Impact Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ECONOMIC_IMPACT_LEVELS.map((level) => (
            <article
              key={level.title}
              className="soft-card rounded-[24px] bg-white p-8 sm:p-10 border border-[#D5DCE4]/70"
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className="font-mono-tabular text-xs font-semibold"
                  style={{ color: level.accentHex }}
                >
                  {level.index}
                </span>
                <span
                  className="h-1.5 w-8 rounded-full"
                  style={{ backgroundColor: level.accentHex }}
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0E2949]">
                {level.title}
              </h3>

              <ul className="mt-5 space-y-2.5 text-sm sm:text-[0.95rem] leading-[1.65] text-[#4A5A6D]">
                {level.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-baseline gap-3">
                    <span
                      className="text-xs font-bold shrink-0"
                      style={{ color: level.accentHex }}
                      aria-hidden="true"
                    >
                      –
                    </span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* From Learning to Economic Value — Clean 5-Step Progression Panel */}
        <div className="soft-panel mt-14 rounded-[32px] bg-white p-8 sm:p-12 border border-[#D5DCE4]/70">
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0E2949]">
            From learning to{' '}
            <em className="italic font-semibold text-[#0B71A9]">economic value.</em>
          </h3>

          <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {LEARNING_TO_VALUE_STEPS.map((step) => (
              <li
                key={step.verb}
                className="flex flex-col rounded-[20px] bg-[#FAF6F0] p-6"
              >
                <span className="font-mono-tabular text-xs font-semibold text-[#B8470A]">
                  {step.index}
                </span>
                <h4 className="mt-3 font-display text-lg font-bold tracking-tight text-[#0E2949]">
                  {step.verb}
                </h4>
                <p className="mt-2 text-sm leading-[1.6] text-[#4A5A6D]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
