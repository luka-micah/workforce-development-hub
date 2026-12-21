import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BRAND_IDENTITY,
  FLAGSHIP_PROGRAMMES,
  type ProgrammeId,
} from '../data/brochureContent';

interface ProgrammesSectionProps {
  onEnquireProgramme: (programmeId: ProgrammeId) => void;
}

type ViewMode = 'spotlight' | 'compare';

export function ProgrammesSection({
  onEnquireProgramme,
}: ProgrammesSectionProps) {
  const [activeId, setActiveId] = useState<ProgrammeId>('GEEP');
  const [viewMode, setViewMode] = useState<ViewMode>('spotlight');

  const activeProgramme =
    FLAGSHIP_PROGRAMMES.find((item) => item.id === activeId) ??
    FLAGSHIP_PROGRAMMES[0];

  return (
    <section id="programmes" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Header + View Mode Pill Control */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B8470A]">
              Flagship Programmes
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-[2.6rem] font-bold tracking-[-0.025em] text-[#0E2949] leading-[1.12]">
              Three pathways.{' '}
              <em className="italic font-semibold text-[#0B71A9]">One pipeline.</em>
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#4A5A6D]">
              {BRAND_IDENTITY.programmesIntro}
            </p>
          </div>

          <div
            role="group"
            aria-label="Programme view layout"
            className="inline-flex self-start items-center gap-1 rounded-full bg-[#FAF6F0] p-1 border border-[#D5DCE4]/80 lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setViewMode('spotlight')}
              className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-full px-5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'spotlight'
                  ? 'bg-[#0E2949] text-white'
                  : 'text-[#4A5A6D] hover:text-[#0E2949]'
              }`}
            >
              Pathway Focus
            </button>
            <button
              type="button"
              onClick={() => setViewMode('compare')}
              className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-full px-5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'compare'
                  ? 'bg-[#0E2949] text-white'
                  : 'text-[#4A5A6D] hover:text-[#0E2949]'
              }`}
            >
              Compare All
            </button>
          </div>
        </div>

        {/* Rich Deep Brand Navy Anchor Panel */}
        {viewMode === 'spotlight' ? (
          <div className="soft-panel mt-12 overflow-hidden rounded-[32px] bg-[#0E2949] text-white">
            <div
              role="tablist"
              aria-label="Talent-to-leadership pipeline"
              className="grid grid-cols-1 divide-y divide-white/12 sm:grid-cols-3 sm:divide-y-0 sm:divide-x border-b border-white/12"
            >
              {FLAGSHIP_PROGRAMMES.map((programme) => {
                const isActive = programme.id === activeId;
                return (
                  <button
                    key={programme.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(programme.id)}
                    className={`relative flex flex-col items-start px-8 py-7 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white cursor-pointer ${
                      isActive ? 'bg-[#14355C]' : 'bg-[#0E2949] hover:bg-[#113054]'
                    }`}
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-1 transition-opacity duration-200"
                      style={{
                        backgroundColor: programme.barColor,
                        opacity: isActive ? 1 : 0.3,
                      }}
                      aria-hidden="true"
                    />
                    <span className="font-mono-tabular text-xs text-[#C9D5E3]">
                      Stage {programme.stageIndex}
                    </span>
                    <span
                      className="mt-1.5 font-display text-2xl font-bold tracking-tight"
                      style={{
                        color: isActive ? programme.accentOnDark : '#E1EAF4',
                      }}
                    >
                      {programme.id}
                    </span>
                    <span className="mt-1 text-sm text-[#C9D5E3]">
                      {programme.pipelineRole}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:gap-14 lg:items-start">
              <div className="lg:col-span-7">
                <h3 className="font-display text-2xl sm:text-[1.85rem] font-bold tracking-[-0.02em] text-white leading-snug">
                  {activeProgramme.fullTitle}
                </h3>
                <p className="mt-4 text-base leading-[1.72] text-[#C9D5E3] max-w-[56ch]">
                  {activeProgramme.description}
                </p>

                <button
                  type="button"
                  onClick={() => onEnquireProgramme(activeProgramme.id)}
                  className="cta-shadow mt-8 inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap shrink-0 rounded-full bg-[#0B71A9] px-7 py-3 text-sm font-semibold text-white transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#2690BD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                >
                  Enquire About {activeProgramme.id}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/12 lg:pl-10">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#FA922B]">
                  Competencies Developed
                </p>
                <ul className="mt-4 divide-y divide-white/10 text-sm sm:text-base text-white">
                  {activeProgramme.competencies.map((item) => (
                    <li key={item} className="py-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {FLAGSHIP_PROGRAMMES.map((programme) => (
              <article
                key={programme.id}
                className="flex flex-col justify-between rounded-[24px] bg-[#0E2949] p-8 sm:p-9 text-white"
              >
                <div>
                  <div
                    className="h-1 w-10 rounded-full mb-6"
                    style={{ backgroundColor: programme.barColor }}
                    aria-hidden="true"
                  />
                  <div className="flex items-baseline justify-between gap-4">
                    <span
                      className="font-display text-2xl font-bold tracking-tight"
                      style={{ color: programme.accentOnDark }}
                    >
                      {programme.id}
                    </span>
                    <span className="text-xs text-[#C9D5E3]">
                      {programme.pipelineRole}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-white">
                    {programme.fullTitle}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.68] text-[#C9D5E3]">
                    {programme.description}
                  </p>

                  <div className="mt-6 border-t border-white/12 pt-5">
                    <p className="text-xs font-medium text-[#FA922B]">
                      Competencies Developed
                    </p>
                    <p className="mt-2 text-sm leading-[1.75] text-white/95">
                      {programme.competencies.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onEnquireProgramme(programme.id)}
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0E2949] transition-colors hover:bg-[#FAF6F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                  >
                    Enquire About {programme.id}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
