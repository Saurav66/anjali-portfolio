import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Clients', href: '#clients' },
  { label: 'Work', href: '#work' },
  { label: 'Drawings', href: '#drawings' },
  { label: 'Experience', href: '#experience' },
  { label: 'Profile', href: '#profile' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F8F6F2]/92 backdrop-blur-md border-b border-[#E2DDD4]'
          : 'bg-[#F8F6F2] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="font-editorial text-2xl font-medium tracking-tight text-[#1A1714] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B] rounded-sm"
        >
          Anjali Kumari
        </a>

        {/* Zone 2: Primary Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5E564D] transition-colors hover:text-[#1A1714] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#1A1714] px-5 py-2.5 text-sm font-medium text-[#F8F6F2] transition-colors hover:bg-[#8A5A2B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F2]"
          >
            Get in Touch
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-full border border-[#E2DDD4] p-2.5 text-[#1A1714] hover:bg-[#EFECE5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2DDD4] bg-[#F8F6F2] px-6 py-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-editorial text-2xl text-[#1A1714] hover:text-[#8A5A2B] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit items-center justify-center rounded-full bg-[#1A1714] px-6 py-3 text-sm font-medium text-[#F8F6F2]"
            >
              Get in Touch
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
