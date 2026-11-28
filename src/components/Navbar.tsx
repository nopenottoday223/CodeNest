import { Phone } from 'lucide-react';
import { CODENEST_CONTACT } from '../data/catalog';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E8DEC9]/12 bg-[#112119]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#F5EFE6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9A44E]"
        >
          {CODENEST_CONTACT.brand}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#E8DEC9]/85"
        >
          <a
            href="#services"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#D9A44E] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9A44E]"
          >
            Services
          </a>
          <a
            href="#gallery"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#D9A44E] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9A44E]"
          >
            Gallery
          </a>
          <a
            href="#pricing"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#D9A44E] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9A44E]"
          >
            Pricing
          </a>
          <a
            href="#quality"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#D9A44E] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9A44E]"
          >
            Examples
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#D9A44E] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9A44E]"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={CODENEST_CONTACT.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[#D9A44E] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1A130E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5B567] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5EFE6]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Call {CODENEST_CONTACT.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
