import { useState } from 'react';
import {
  BRAND_IDENTITY,
  CORE_COMPETENCIES,
  CORE_COMPONENTS,
  CORE_VALUES_FIVE_RS,
} from '../data/brochureContent';

const FOUNDATION_BG_IMAGE_URL =
  '/src/assets/images/foundation_bg_architecture_1797859308831.jpg';

export function FoundationSection() {
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <section
      id="foundation"
      className="relative overflow-hidden bg-[#FAF6F0] py-20 sm:py-28"
    >
      {/* Background Architectural Photograph + Measured Readability Scrim */}
      {!bgFailed && (
        <img
          src={FOUNDATION_BG_IMAGE_URL}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBgFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF6F0]/86 via-[#FAF6F0]/74 to-[#FAF6F0]/88"
      />

      <div className="relative mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B8470A]">
              Core Foundation
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-[2.6rem] font-bold tracking-[-0.025em] text-[#0E2949] leading-[1.12]">
              The Five R&apos;s and{' '}
              <em className="italic font-semibold text-[#0B71A9]">core capabilities.</em>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-[1.7] text-[#2D3C4E]">
              {BRAND_IDENTITY.foundationIntro}
            </p>
          </div>
        </div>

        {/* Core Values — The Five R's (Soft Floating Rounded Cards) */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6">
          {CORE_VALUES_FIVE_RS.map((value, idx) => (
            <article
              key={value.title}
              className={`soft-card rounded-[22px] bg-white/95 backdrop-blur-[2px] p-7 sm:p-8 border border-[#D5DCE4]/70 ${
                idx < 3 ? 'md:col-span-2' : 'md:col-span-3'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className="font-mono-tabular text-xs font-semibold"
                  style={{ color: value.accentHex }}
                >
                  {value.index}
                </span>
                <span
                  className="h-1.5 w-8 rounded-full"
                  style={{ backgroundColor: value.accentHex }}
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#0E2949]">
                {value.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[0.95rem] leading-[1.68] text-[#4A5A6D]">
                {value.description}
              </p>
            </article>
          ))}
        </div>

        {/* Core Components & Competencies Panel */}
        <div className="soft-panel mt-14 rounded-[32px] bg-white/96 backdrop-blur-[2px] p-8 sm:p-12 border border-[#D5DCE4]/70">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#0E2949]">
                Our Core Components
              </h3>

              <div className="mt-8 border-t border-[#E6ECF2] pt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#667587]">
                  Competencies We Build
                </h4>
                <ul className="mt-4 divide-y divide-[#E6ECF2] text-sm font-medium text-[#0E2949]">
                  {CORE_COMPETENCIES.map((competency) => (
                    <li key={competency} className="py-2.5">
                      {competency}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E6ECF2]">
              {CORE_COMPONENTS.map((component) => (
                <div
                  key={component.title}
                  className="grid grid-cols-1 gap-2 py-6 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-6 sm:items-baseline"
                >
                  <div className="sm:col-span-1">
                    <span className="font-mono-tabular text-xs font-semibold text-[#B8470A]">
                      {component.index}
                    </span>
                  </div>
                  <div className="sm:col-span-4">
                    <h4 className="font-display text-base font-bold text-[#0E2949]">
                      {component.title}
                    </h4>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-sm sm:text-[0.95rem] leading-[1.68] text-[#4A5A6D]">
                      {component.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
