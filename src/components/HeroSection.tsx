import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import { STUDIO_ASSETS } from '../data/assets';
import {
  CODENEST_CONTACT,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
} from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/booking';

interface HeroSectionProps {
  selectedPackageName?: string;
  selectedPackagePrice?: string;
  onJumpToCategory: (categoryId: ServiceCategoryId) => void;
}

export function HeroSection({
  selectedPackageName,
  selectedPackagePrice,
  onJumpToCategory,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  const whatsappHref = buildWhatsAppUrl(CODENEST_CONTACT.whatsappDigits, {
    packageName: selectedPackageName,
    priceDisplay: selectedPackagePrice,
  });

  const categorySublabels: Record<ServiceCategoryId, string> = {
    websites: 'One-page, Portfolio, Booking, Store',
    software: 'Desktop, Automation, Billing, Tools',
    student: 'Timetable, GPA, MCQ, Flashcards',
    additional: 'QR Cards, Fixes, Hosting & SEO',
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#112119] border-b border-[#E8DEC9]/12 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Core Proposition & CTA */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D9A44E]">
                {CODENEST_CONTACT.brand}{' '}
                <span aria-hidden="true" className="mx-1.5 text-[#E8DEC9]/40">
                  ·
                </span>{' '}
                {CODENEST_CONTACT.tagline}
              </p>

              <h1
                className="mt-4 max-w-2xl font-display font-semibold tracking-tight text-[#F5EFE6] leading-[1.12]"
                style={{
                  fontSize: 'clamp(2.15rem, 3.8vw, 3.45rem)',
                  textWrap: 'balance',
                }}
              >
                Websites, custom software, and student apps built to ship on time.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E8DEC9]/85">
                Practical digital products for small businesses, creators, and
                learners. Transparent starting prices from ₹10, dependable
                one-on-one support, and ready for instant GitHub or Netlify
                hosting.
              </p>

              {/* Primary CTA & Direct Contact Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#D9A44E] px-5 py-2.5 text-sm font-semibold text-[#1A130E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5B567] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5EFE6]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp {CODENEST_CONTACT.phoneDisplay}</span>
                </a>

                <a
                  href={CODENEST_CONTACT.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E8DEC9]/25 bg-[#2A1D16] px-4 py-2.5 text-sm font-medium text-[#F5EFE6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D9A44E]/60 hover:bg-[#36261D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9A44E]"
                >
                  <Phone className="h-4 w-4 text-[#D9A44E] shrink-0" aria-hidden="true" />
                  <span>Call Directly</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#E8DEC9] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#D9A44E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9A44E]"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Current Price & Package Snapshot Directly Near CTA */}
            <div
              id="services"
              className="mt-9 scroll-mt-20 rounded-xl border border-[#E8DEC9]/15 bg-[#2A1D16] p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E8DEC9]/12 pb-3">
                <h2 className="font-display text-base font-semibold text-[#F5EFE6]">
                  Current Package Rates at a Glance
                </h2>
                <a
                  href="#pricing"
                  className="text-xs font-medium text-[#D9A44E] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  View all 25 packages
                </a>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SERVICE_CATEGORIES.map((category, idx) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => onJumpToCategory(category.id)}
                    className="group flex items-start justify-between gap-3 rounded-lg border border-[#E8DEC9]/10 bg-[#1D140F]/75 p-3 text-left transition-colors duration-150 hover:border-[#D9A44E]/50 hover:bg-[#36261D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9A44E]"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#E8DEC9]">
                        0{idx + 1}. {category.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#BFB4A3]">
                        {categorySublabels[category.id]}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="block font-mono text-sm font-semibold text-[#D9A44E] tabular-nums">
                        From {category.startingFrom}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Studio Photography */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-[#E8DEC9]/15 bg-[#1D140F]">
              {!imageError ? (
                <img
                  src={STUDIO_ASSETS.heroStudio}
                  alt="CodeNest walnut wood and forest green software studio workstation"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover lg:min-h-[480px]"
                />
              ) : (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center bg-gradient-to-br from-[#162B21] via-[#1D140F] to-[#2A1D16] p-8 text-center">
                  <span className="font-display text-3xl font-semibold text-[#F5EFE6]">
                    CodeNest Studio
                  </span>
                  <p className="mt-2 text-sm text-[#BFB4A3]">
                    {CODENEST_CONTACT.subTagline}
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#112119]/95 via-[#112119]/65 to-transparent p-5 pt-16">
                <p className="font-display text-lg font-medium text-[#F5EFE6]">
                  {CODENEST_CONTACT.subTagline}
                </p>
                <p className="mt-1 text-xs text-[#E8DEC9]/80">
                  Fast Delivery · Reliable Support · Affordable Prices
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
