import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onPartnerClick: () => void;
}

const NAV_LINKS = [
  { label: 'About Me', href: '#about-me' },
  { label: 'Approach', href: '#approach' },
  { label: 'Foundation', href: '#foundation' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Impact', href: '#impact' },
];

export function Navbar({ onPartnerClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#D5DCE4]/80'
          : 'bg-[#FAF6F0]/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between gap-8 px-6 sm:px-8">
        {/* Zone 1: Official Logo */}
        <a
          href="#top"
          aria-label="Workforce Development Hub Limited — Home"
          className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B71A9] rounded-sm"
        >
          <BrandLogo className="h-10 sm:h-12" />
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[0.9375rem] font-medium text-[#0E2949]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-brand whitespace-nowrap shrink-0 py-1.5 transition-colors hover:text-[#0B71A9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B71A9] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary brand blue rounded CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onPartnerClick}
            className="cta-shadow min-h-[44px] whitespace-nowrap shrink-0 rounded-full bg-[#0B71A9] px-6 py-2.5 text-sm font-semibold text-white transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#085A88] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2949] cursor-pointer"
          >
            Partner With Us
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full text-[#0E2949] hover:bg-[#0E2949]/6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B71A9]"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-[#D5DCE4]/80 bg-[#FAF6F0] px-6 py-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-2xl px-3 text-[0.9375rem] font-medium text-[#0E2949] hover:bg-[#E6F2F9] hover:text-[#0B71A9]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onPartnerClick();
              }}
              className="mt-2 flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#0B71A9] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#085A88]"
            >
              Partner With Us
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
