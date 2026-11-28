import { Scale } from 'lucide-react';
import { CODENEST_CONTACT } from '../data/catalog';

interface FooterProps {
  onOpenLaws?: () => void;
}

export function Footer({ onOpenLaws }: FooterProps) {
  return (
    <footer className="bg-[#0D1A13] py-10 text-xs text-[#BFB4A3]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-base font-semibold text-[#F5EFE6]">
              {CODENEST_CONTACT.brand}
            </p>
            <p className="mt-1 text-xs text-[#BFB4A3]">
              {CODENEST_CONTACT.motto}{' '}
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>{' '}
              {CODENEST_CONTACT.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-5 text-xs text-[#E8DEC9]/80"
          >
            <a href="#services" className="hover:text-[#D9A44E]">
              Services
            </a>
            <a href="#gallery" className="hover:text-[#D9A44E]">
              Gallery
            </a>
            <a href="#pricing" className="hover:text-[#D9A44E]">
              Pricing
            </a>
            <a href="#quality" className="hover:text-[#D9A44E]">
              Examples
            </a>
            <a href="#contact" className="hover:text-[#D9A44E]">
              Contact
            </a>
            <a
              href={CODENEST_CONTACT.phoneHref}
              className="font-mono font-medium text-[#D9A44E] hover:underline"
            >
              {CODENEST_CONTACT.phoneDisplay}
            </a>
          </nav>
        </div>

        {/* Bottom-Right Corner Legal & Royalties Strip */}
        <div className="mt-8 flex flex-col gap-3 border-t border-[#E8DEC9]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-[#BFB4A3]/80">
            © {new Date().getFullYear()} {CODENEST_CONTACT.brand}. Built for direct client launch on GitHub Pages &amp; Netlify.
          </p>

          <div className="flex flex-wrap items-center justify-end gap-3 text-right">
            <span className="text-[11px] text-[#E8DEC9]/75">
              Published apps built by CodeNest require royalties or a commercial license.
            </span>
            {onOpenLaws && (
              <button
                type="button"
                onClick={onOpenLaws}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E8DEC9]/18 bg-[#162B21] px-2.5 py-1.5 text-[11px] font-medium text-[#D9A44E] whitespace-nowrap transition-colors hover:border-[#D9A44E] hover:text-[#F5EFE6]"
              >
                <Scale className="h-3 w-3" aria-hidden="true" />
                <span>Laws &amp; Royalties</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
