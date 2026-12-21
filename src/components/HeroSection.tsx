import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_IDENTITY, VALUE_CHAIN_STAGES } from '../data/brochureContent';

interface HeroSectionProps {
  onExploreProgrammes: () => void;
}

const HERO_IMAGE_URL =
  '/src/assets/images/hero_workforce_workshop_1797859076975.jpg';

export function HeroSection({ onExploreProgrammes }: HeroSectionProps) {
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [imageFailed, setImageFailed] = useState(false);
  const activeStage = VALUE_CHAIN_STAGES[activeStageIdx];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FAF6F0] pt-10 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Subtle brand blue & warm orange radial wash */}
      <div className="hero-warm-wash" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Split Hero */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left Column: Expressive Headline with Brand Blue Italic Accent */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B8470A]">
              {BRAND_IDENTITY.legalName}
            </p>

            <h1
              className="mt-5 font-display font-bold tracking-[-0.03em] text-[#0E2949] leading-[1.06]"
              style={{ fontSize: 'clamp(2.6rem, 5vw, 4.35rem)' }}
            >
              <em className="italic font-semibold text-[#0B71A9]">
                {BRAND_IDENTITY.headlineLead}
              </em>{' '}
              {BRAND_IDENTITY.headlineRest}
            </h1>

            <p className="mt-6 text-lg sm:text-[1.25rem] font-medium leading-[1.52] text-[#4A5A6D] max-w-[38ch]">
              {BRAND_IDENTITY.subTagline}
            </p>

            <div className="mt-9 flex items-center">
              <button
                type="button"
                onClick={onExploreProgrammes}
                className="cta-shadow inline-flex min-h-[52px] items-center gap-2.5 whitespace-nowrap shrink-0 rounded-full bg-[#0B71A9] px-8 py-3.5 text-[0.9375rem] font-semibold text-white transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#085A88] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2949] cursor-pointer"
              >
                Explore Programmes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Editorial Workshop Photo + Our Promise Card */}
          <div className="lg:col-span-6">
            <div className="soft-panel overflow-hidden rounded-[32px] bg-white border border-[#D5DCE4]/70">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFEAE2]">
                {!imageFailed ? (
                  <img
                    src={HERO_IMAGE_URL}
                    alt="Young African professionals and graduates collaborating around a sunlit table during a practical workforce workshop"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FAF6F0] via-[#EFEAE2] to-[#E6F2F9] p-6 text-center">
                    <span className="font-display text-sm font-semibold text-[#4A5A6D]">
                      {BRAND_IDENTITY.legalName}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  <span
                    className="h-1 w-8 rounded-full bg-[#F8712A]"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B8470A]">
                    Our Promise
                  </p>
                </div>

                <blockquote className="mt-3.5 font-display text-lg sm:text-[1.15rem] font-medium leading-[1.55] text-[#0E2949]">
                  “{BRAND_IDENTITY.promise}”
                </blockquote>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Soft Rounded 6-Stage Value Chain Panel */}
        <div className="soft-panel mt-14 sm:mt-16 rounded-[28px] bg-white p-4 sm:p-6 border border-[#D5DCE4]/70">
          <div
            role="tablist"
            aria-label="Workforce transformation value chain"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
          >
            {VALUE_CHAIN_STAGES.map((stage, idx) => {
              const isActive = idx === activeStageIdx;
              return (
                <button
                  key={stage.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`flex flex-col items-start rounded-[18px] px-4 py-4 text-left transition-[background-color,box-shadow,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B71A9] cursor-pointer ${
                    isActive
                      ? 'bg-[#0E2949] text-white'
                      : 'bg-[#FAF6F0] text-[#0E2949] hover:bg-[#E6F2F9]'
                  }`}
                >
                  <span
                    className="font-mono-tabular text-xs font-medium"
                    style={{ color: isActive ? '#FA922B' : stage.color }}
                  >
                    {stage.index}
                  </span>
                  <span className="mt-1.5 whitespace-nowrap font-display text-sm font-semibold">
                    {stage.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col gap-1 border-t border-[#E6ECF2] px-2 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-relaxed text-[#4A5A6D]">
              {activeStage.summary}
            </p>
            <span className="shrink-0 whitespace-nowrap font-mono-tabular text-xs text-[#667587]">
              {activeStage.index} / 06
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
