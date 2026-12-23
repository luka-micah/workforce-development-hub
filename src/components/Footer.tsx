import { BRAND_IDENTITY } from '../data/brochureContent';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-[#091C33] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <div className="flex flex-col gap-8 border-b border-white/12 pb-10 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#top"
              aria-label="Workforce Development Hub Limited — Back to top"
              className="inline-flex rounded-2xl bg-white px-4 py-2.5 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FA922B]"
            >
              <BrandLogo className="h-9 sm:h-10" />
            </a>
            <p className="mt-4 text-sm text-[#C9D5E3] leading-relaxed">
              {BRAND_IDENTITY.motto}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm text-[#C9D5E3]"
          >
            <a href="#about-me" className="hover:text-[#FA922B] transition-colors whitespace-nowrap">
              About Me
            </a>
            <a href="#approach" className="hover:text-[#FA922B] transition-colors whitespace-nowrap">
              Approach
            </a>
            <a href="#foundation" className="hover:text-[#FA922B] transition-colors whitespace-nowrap">
              Foundation
            </a>
            <a href="#programmes" className="hover:text-[#FA922B] transition-colors whitespace-nowrap">
              Programmes
            </a>
            <a href="#impact" className="hover:text-[#FA922B] transition-colors whitespace-nowrap">
              Impact
            </a>
            <a href="#contact" className="hover:text-[#FA922B] transition-colors whitespace-nowrap">
              Contact
            </a>
          </nav>
        </div>

        <p className="mt-7 text-xs text-[#C9D5E3]/75">
          © {new Date().getFullYear()} {BRAND_IDENTITY.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
