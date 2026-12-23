import { useState } from 'react';

const COACH_PORTRAIT_URL =
  '/src/assets/images/coach_muyiwa_fasakin.jpg';

export function AboutMeSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="about-me" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <div className="soft-panel overflow-hidden rounded-[28px] border border-[#D5DCE4]/70 bg-[#EFEAE2]">
              {!imageFailed ? (
                <img
                  src={COACH_PORTRAIT_URL}
                  alt="Coach Muyiwa Fasakin"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="aspect-[4/5] h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex aspect-[4/5] items-center justify-center p-6 text-center">
                  <span className="font-display text-lg font-bold text-[#0E2949]">
                    Coach Muyiwa Fasakin
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B8470A]">
              About Me
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-[2.6rem] font-bold tracking-[-0.025em] text-[#0E2949] leading-[1.12]">
              Coach Muyiwa <em className="italic font-semibold text-[#0B71A9]">Fasakin.</em>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-[1.75] text-[#4A5A6D]">
              <p>
                Coach Muyiwa Fasakin is a certified life coach, trainer, consultant, author,
                and Creative Intelligence Expert.
              </p>
              <p>
                He lectured Economics for 7 years and now leads the School of Creativity
                Nigeria, Global League of Certified Creative Intelligence Coaches, Creative
                Intelligence Centre and Workforce Development Hub Limited.
              </p>
              <p>
                He has trained over 100 certified Creative Intelligence Coaches across the
                world. He founded the World Change Summit and created the RAPTED, PRAAG,
                CAPAPOLE, and SICKLE models.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['Impact', 'Influence', 'Transformation'].map((value) => (
                <span
                  key={value}
                  className="rounded-full border border-[#D5DCE4] bg-[#FAF6F0] px-5 py-2.5 text-sm font-semibold text-[#0E2949]"
                >
                  {value}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
