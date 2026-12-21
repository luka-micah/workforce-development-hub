import { BRAND_IDENTITY, DISCIPLINES } from '../data/brochureContent';

export function ApproachSection() {
  return (
    <section id="approach" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B8470A]">
            Our Approach
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-[2.6rem] font-bold tracking-[-0.025em] text-[#0E2949] leading-[1.12]">
            Built on <em className="italic font-semibold text-[#0B71A9]">purpose</em> and discipline.
          </h2>
        </div>

        {/* Vision & Mission — Soft Cream Elevated Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="rounded-[24px] bg-[#FAF6F0] p-8 sm:p-10">
            <span className="font-mono-tabular text-xs font-semibold text-[#0E2949]">
              01
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0E2949]">
              Our Vision
            </h3>
            <p className="mt-4 text-base sm:text-[1.0625rem] leading-[1.7] text-[#4A5A6D] max-w-[46ch]">
              {BRAND_IDENTITY.vision}
            </p>
          </article>

          <article className="rounded-[24px] bg-[#FAF6F0] p-8 sm:p-10">
            <span className="font-mono-tabular text-xs font-semibold text-[#B8470A]">
              02
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0E2949]">
              Our Mission
            </h3>
            <p className="mt-4 text-base sm:text-[1.0625rem] leading-[1.7] text-[#4A5A6D] max-w-[52ch]">
              {BRAND_IDENTITY.mission}
            </p>
          </article>
        </div>

        {/* Two Connected Disciplines — Brand Blue & Warm Orange Tinted Panels */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {DISCIPLINES.map((discipline) => (
            <article
              key={discipline.id}
              className="rounded-[24px] p-8 sm:p-10"
              style={{ backgroundColor: discipline.softBg }}
            >
              <span
                className="font-mono-tabular text-xs font-semibold"
                style={{ color: discipline.accentHex }}
              >
                Discipline {discipline.index}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0E2949]">
                {discipline.title}
              </h3>
              <p className="mt-4 text-base leading-[1.7] text-[#0E2949]/80 max-w-[50ch]">
                {discipline.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
