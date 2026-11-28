import { Check, MessageCircle, Monitor, Phone } from 'lucide-react';
import { useState } from 'react';
import { STUDIO_ASSETS } from '../data/assets';
import {
  CODENEST_CONTACT,
  POLICY_NOTES,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
} from '../data/catalog';
import { buildWhatsAppUrl, findPackageById } from '../utils/booking';

interface PricingSectionProps {
  activeCategory: ServiceCategoryId | 'all';
  onChangeCategory: (category: ServiceCategoryId | 'all') => void;
  selectedPackageId: string;
  onSelectPackage: (packageId: string) => void;
  onOpenExamplePage: (packageId: string) => void;
  onOpenLaws?: () => void;
}

export function PricingSection({
  activeCategory,
  onChangeCategory,
  selectedPackageId,
  onSelectPackage,
  onOpenExamplePage,
  onOpenLaws,
}: PricingSectionProps) {
  const [posterEdition, setPosterEdition] = useState<'forest' | 'original'>(
    'forest',
  );
  const [posterError, setPosterError] = useState(false);

  const selectedPackage = findPackageById(SERVICE_CATEGORIES, selectedPackageId);
  const categoriesToDisplay =
    activeCategory === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((cat) => cat.id === activeCategory);

  const whatsappHref = buildWhatsAppUrl(CODENEST_CONTACT.whatsappDigits, {
    packageName: selectedPackage?.name,
    priceDisplay: selectedPackage?.priceDisplay,
  });

  return (
    <section
      id="pricing"
      className="bg-[#112119] border-b border-[#E8DEC9]/12 py-16 lg:py-20 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#D9A44E]">
              Transparent Rate Card · All Packages
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Clear starting prices, ready to book
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-[#E8DEC9]/80">
              Select any package below to attach its rate to your inquiry, or
              reach out directly on {CODENEST_CONTACT.phoneDisplay}.
            </p>
          </div>

          {/* Direct CTA right alongside Pricing Heading */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D9A44E] px-5 py-2.5 text-sm font-semibold text-[#1A130E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5B567] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5EFE6]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Book on WhatsApp ({CODENEST_CONTACT.phoneDisplay})
              </span>
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Edited Forest & Walnut Rate Card Visual + Quick Call Box */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-xl border border-[#E8DEC9]/15 bg-[#2A1D16] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E8DEC9]/12">
                <span className="text-xs font-medium text-[#E8DEC9]">
                  Rate Card Visual
                </span>
                <div
                  role="group"
                  aria-label="Rate card edition"
                  className="inline-flex rounded-lg border border-[#E8DEC9]/12 bg-[#1D140F] p-0.5"
                >
                  <button
                    type="button"
                    aria-pressed={posterEdition === 'forest'}
                    onClick={() => {
                      setPosterError(false);
                      setPosterEdition('forest');
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      posterEdition === 'forest'
                        ? 'bg-[#D9A44E] text-[#1A130E] font-semibold'
                        : 'text-[#E8DEC9]/75 hover:text-[#F5EFE6]'
                    }`}
                  >
                    Forest &amp; Walnut
                  </button>
                  <button
                    type="button"
                    aria-pressed={posterEdition === 'original'}
                    onClick={() => {
                      setPosterError(false);
                      setPosterEdition('original');
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      posterEdition === 'original'
                        ? 'bg-[#D9A44E] text-[#1A130E] font-semibold'
                        : 'text-[#E8DEC9]/75 hover:text-[#F5EFE6]'
                    }`}
                  >
                    Original Flyer
                  </button>
                </div>
              </div>

              <div className="mt-4 overflow-hidden rounded-lg border border-[#E8DEC9]/15 bg-[#112119]">
                {!posterError ? (
                  <img
                    src={
                      posterEdition === 'forest'
                        ? STUDIO_ASSETS.restyledPoster
                        : STUDIO_ASSETS.originalFlyer
                    }
                    alt={
                      posterEdition === 'forest'
                        ? 'CodeNest Forest Green and Walnut Wood Price List'
                        : 'CodeNest Original Price List Flyer'
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setPosterError(true)}
                    className="w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-square flex-col items-center justify-center p-6 text-center">
                    <p className="font-display text-2xl font-semibold text-[#F5EFE6]">
                      CodeNest Rate Card
                    </p>
                    <p className="mt-2 text-sm text-[#D9A44E]">
                      {CODENEST_CONTACT.phoneDisplay}
                    </p>
                  </div>
                )}
              </div>

              {/* Selected Package Callout Right Under Visual */}
              <div className="mt-4 rounded-lg border border-[#E8DEC9]/12 bg-[#1D140F] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-[#BFB4A3]">
                    Selected Package
                  </span>
                  <span className="font-mono text-sm font-semibold text-[#D9A44E] tabular-nums">
                    {selectedPackage?.priceDisplay ?? '₹99'}
                  </span>
                </div>
                <p className="mt-1 font-display text-lg font-medium text-[#F5EFE6]">
                  {selectedPackage?.name ?? 'Basic One-page Website'}
                </p>
                <p className="mt-1 text-xs text-[#E8DEC9]/75">
                  Estimated delivery: {selectedPackage?.turnaround ?? '2–3 days'}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenExamplePage(selectedPackage?.id ?? 'web-multipage')}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-[#D9A44E]/45 bg-[#162B21] px-3 py-2 text-xs font-semibold text-[#F5EFE6] whitespace-nowrap hover:border-[#D9A44E] hover:text-[#D9A44E]"
                  >
                    <Monitor className="h-3.5 w-3.5 text-[#D9A44E]" aria-hidden="true" />
                    <span>Open Live Example &amp; Quality</span>
                  </button>
                  <a
                    href={CODENEST_CONTACT.phoneHref}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#E8DEC9]/20 bg-[#2A1D16] px-3 py-2 text-xs font-medium text-[#F5EFE6] whitespace-nowrap hover:border-[#D9A44E]/60"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D9A44E]" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-lg bg-[#D9A44E] px-3 py-2 text-xs font-semibold text-[#1A130E] whitespace-nowrap hover:bg-[#E5B567]"
                  >
                    Inquire with Package
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Package & Price Ledger */}
          <div className="lg:col-span-7">
            <div
              role="group"
              aria-label="Pricing category tabs"
              className="flex flex-wrap lg:flex-nowrap items-center gap-1.5 rounded-xl border border-[#E8DEC9]/12 bg-[#2A1D16] p-1.5"
            >
              {(
                [
                  ['all', 'All Packages'],
                  ['websites', 'Websites'],
                  ['software', 'Custom Software'],
                  ['student', 'Student Apps'],
                  ['additional', 'Additional Services'],
                ] as const
              ).map(([id, label]) => {
                const isActive = activeCategory === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onChangeCategory(id)}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#D9A44E] text-[#1A130E] font-semibold'
                        : 'text-[#E8DEC9]/80 hover:bg-[#36261D] hover:text-[#F5EFE6]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 space-y-5">
              {categoriesToDisplay.map((category) => (
                <div
                  key={category.id}
                  className="overflow-hidden rounded-xl border border-[#E8DEC9]/15 bg-[#2A1D16]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E8DEC9]/12 bg-[#231914] px-5 py-3.5">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F5EFE6]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#BFB4A3]">
                        {category.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-medium text-[#7BAE7F] tabular-nums">
                      Starting at {category.startingFrom}
                    </span>
                  </div>

                  <div className="divide-y divide-[#E8DEC9]/10">
                    {category.packages.map((pkg) => {
                      const isSelected = pkg.id === selectedPackageId;
                      return (
                        <div
                          key={pkg.id}
                          className={`flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between transition-colors ${
                            isSelected ? 'bg-[#162B21]' : 'hover:bg-[#36261D]/55'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                              <span className="font-mono text-xs text-[#BFB4A3] tabular-nums">
                                0{pkg.index}
                              </span>
                              <span className="text-sm sm:text-base font-semibold text-[#F5EFE6]">
                                {pkg.name}
                              </span>
                              <span className="text-xs text-[#BFB4A3] whitespace-nowrap">
                                · {pkg.turnaround}
                              </span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#E8DEC9]/75">
                              {pkg.summary}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2.5 sm:justify-end shrink-0">
                            <span className="font-mono text-sm sm:text-base font-semibold text-[#D9A44E] tabular-nums whitespace-nowrap">
                              {pkg.priceDisplay}
                            </span>

                            <button
                              type="button"
                              aria-label={`Open live example website for ${pkg.name}`}
                              onClick={() => onOpenExamplePage(pkg.id)}
                              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#E8DEC9]/20 bg-[#162B21] px-3 py-1.5 text-xs font-medium text-[#E8DEC9] whitespace-nowrap shrink-0 transition-colors hover:border-[#D9A44E] hover:text-[#D9A44E]"
                            >
                              <Monitor className="h-3.5 w-3.5 text-[#D9A44E]" aria-hidden="true" />
                              <span>Example</span>
                            </button>

                            <button
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => onSelectPackage(pkg.id)}
                              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9A44E] ${
                                isSelected
                                  ? 'bg-[#84B888] text-[#0D1A13]'
                                  : 'border border-[#E8DEC9]/20 bg-[#1D140F] text-[#F5EFE6] hover:border-[#D9A44E] hover:text-[#D9A44E]'
                              }`}
                            >
                              {isSelected && (
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                              <span>{isSelected ? 'Selected' : 'Select'}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Policy Notes matching original card */}
            <div className="mt-5 rounded-xl border border-[#E8DEC9]/12 bg-[#162B21] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold tracking-wide text-[#D9A44E]">
                  Terms &amp; Package Notes
                </p>
                {onOpenLaws && (
                  <button
                    type="button"
                    onClick={onOpenLaws}
                    className="text-xs font-medium text-[#D9A44E] underline underline-offset-4 hover:text-[#F5EFE6]"
                  >
                    Read Publishing Laws &amp; Royalties
                  </button>
                )}
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#E8DEC9]/80">
                {POLICY_NOTES.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-[#D9A44E]">
                      ·
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
