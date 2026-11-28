import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { useState } from 'react';
import {
  CODENEST_CONTACT,
  SERVICE_CATEGORIES,
  type ServiceCategory,
  type ServicePackage,
} from '../data/catalog';
import { getTaskExample } from '../data/examples';
import { buildWhatsAppUrl } from '../utils/booking';
import { AdditionalPackageExample } from './examples/AdditionalExamples';
import { SoftwarePackageExample } from './examples/SoftwareExamples';
import { StudentPackageExample } from './examples/StudentExamples';
import { WebsitePackageExample } from './examples/WebsiteExamples';

interface ExamplePageViewProps {
  selectedPackage: ServicePackage;
  category: ServiceCategory;
  customExternalUrl?: string;
  onBack: () => void;
  onSwitchPackage: (packageId: string) => void;
  onSelectForInquiry: (packageId: string) => void;
}

export function ExamplePageView({
  selectedPackage,
  category,
  customExternalUrl,
  onBack,
  onSwitchPackage,
  onSelectForInquiry,
}: ExamplePageViewProps) {
  const [previewWidth, setPreviewWidth] = useState<'full' | 'mobile'>('full');
  const spec = getTaskExample(selectedPackage.id);

  const whatsappUrl = buildWhatsAppUrl(CODENEST_CONTACT.whatsappDigits, {
    packageName: selectedPackage.name,
    priceDisplay: selectedPackage.priceDisplay,
  });

  const renderTaskWebsite = () => {
    switch (selectedPackage.categoryId) {
      case 'websites':
        return <WebsitePackageExample spec={spec} />;
      case 'software':
        return <SoftwarePackageExample spec={spec} />;
      case 'student':
        return <StudentPackageExample spec={spec} />;
      case 'additional':
      default:
        return <AdditionalPackageExample spec={spec} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#112119] text-[#F5EFE6]">
      {/* Slim 3-Zone CodeNest Example Preview Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E8DEC9]/15 bg-[#1D140F]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E8DEC9]/20 bg-[#2A1D16] px-3 py-1.5 text-xs font-medium text-[#F5EFE6] whitespace-nowrap hover:border-[#D9A44E] hover:text-[#D9A44E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to CodeNest</span>
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2 min-w-0">
            <label htmlFor="example-switcher" className="sr-only">
              Switch task example website
            </label>
            <select
              id="example-switcher"
              value={selectedPackage.id}
              onChange={(e) => onSwitchPackage(e.target.value)}
              className="max-w-xs truncate rounded-lg border border-[#E8DEC9]/20 bg-[#112119] px-3 py-1.5 text-xs font-medium text-[#F5EFE6] focus:border-[#D9A44E] focus:outline-none"
            >
              {SERVICE_CATEGORIES.map((cat) => (
                <optgroup key={cat.id} label={cat.title}>
                  {cat.packages.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name} ({pkg.priceDisplay})
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>

            <div
              role="group"
              aria-label="Preview viewport width"
              className="inline-flex rounded-lg border border-[#E8DEC9]/15 bg-[#2A1D16] p-0.5"
            >
              <button
                type="button"
                aria-label="Desktop full website view"
                aria-pressed={previewWidth === 'full'}
                onClick={() => setPreviewWidth('full')}
                className={`rounded-md p-1.5 transition-colors ${
                  previewWidth === 'full'
                    ? 'bg-[#D9A44E] text-[#1A130E]'
                    : 'text-[#E8DEC9]/75 hover:text-[#F5EFE6]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Mobile 390px website view"
                aria-pressed={previewWidth === 'mobile'}
                onClick={() => setPreviewWidth('mobile')}
                className={`rounded-md p-1.5 transition-colors ${
                  previewWidth === 'mobile'
                    ? 'bg-[#D9A44E] text-[#1A130E]'
                    : 'text-[#E8DEC9]/75 hover:text-[#F5EFE6]'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {customExternalUrl && (
              <a
                href={customExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E8DEC9]/20 bg-[#162B21] px-3 py-1.5 text-xs font-medium text-[#F5EFE6] whitespace-nowrap hover:border-[#D9A44E]"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#D9A44E]" aria-hidden="true" />
                <span>External Demo</span>
              </a>
            )}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E8DEC9]/20 bg-[#2A1D16] px-3 py-1.5 text-xs font-medium text-[#F5EFE6] whitespace-nowrap hover:border-[#D9A44E]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#7BAE7F]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onSelectForInquiry(selectedPackage.id)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#D9A44E] px-3.5 py-1.5 text-xs font-semibold text-[#1A130E] whitespace-nowrap hover:bg-[#E5B567]"
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Order ({selectedPackage.priceDisplay})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Bleed Real Website Area */}
      <main
        className={
          previewWidth === 'mobile'
            ? 'mx-auto my-6 max-w-[390px] overflow-hidden rounded-2xl border-2 border-[#D9A44E]/45 shadow-2xl'
            : 'w-full'
        }
      >
        {renderTaskWebsite()}
      </main>

      {/* Bottom Quality Guarantee Strip */}
      <section className="border-t border-[#E8DEC9]/15 bg-[#1D140F] py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8DEC9]/12 pb-4">
            <div>
              <p className="text-xs font-medium text-[#D9A44E]">
                {category.title} · Package Deliverables &amp; Standards
              </p>
              <h2 className="font-display text-xl font-semibold text-[#F5EFE6]">
                Included when you order {selectedPackage.name} ({selectedPackage.priceDisplay})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectForInquiry(selectedPackage.id)}
              className="rounded-lg bg-[#D9A44E] px-4 py-2 text-xs font-semibold text-[#1A130E]"
            >
              Book This Package Now
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {[...selectedPackage.deliverables, ...category.qualityStandards].map(
              (point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E8DEC9]/85"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7BAE7F]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
