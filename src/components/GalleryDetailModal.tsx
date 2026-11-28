import { Check, MessageCircle, Monitor, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  CODENEST_CONTACT,
  SERVICE_CATEGORIES,
  type GalleryItem,
} from '../data/catalog';
import { buildWhatsAppUrl, findPackageById } from '../utils/booking';

interface GalleryDetailModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onSelectAndScroll: (packageId: string) => void;
  onOpenExamplePage: (packageId: string) => void;
}

export function GalleryDetailModal({
  item,
  onClose,
  onSelectAndScroll,
  onOpenExamplePage,
}: GalleryDetailModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) {
    return null;
  }

  const category = SERVICE_CATEGORIES.find((c) => c.id === item.categoryId);
  const recommendedPkg = findPackageById(
    SERVICE_CATEGORIES,
    item.recommendedPackageId,
  );

  const whatsappUrl = buildWhatsAppUrl(CODENEST_CONTACT.whatsappDigits, {
    packageName: recommendedPkg?.name ?? item.title,
    priceDisplay: recommendedPkg?.priceDisplay ?? item.startingPrice,
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-[#E8DEC9]/20 bg-[#162B21] p-6 text-[#F5EFE6] shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E8DEC9]/12 pb-4">
          <div>
            <p className="text-xs font-medium text-[#D9A44E]">
              {item.categoryLabel}{' '}
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>{' '}
              {item.turnaround}
            </p>
            <h3
              id="gallery-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-[#F5EFE6]"
            >
              {item.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8DEC9]/15 bg-[#2A1D16] text-[#F5EFE6] transition-colors hover:bg-[#36261D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9A44E]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#E8DEC9]/85">
          {item.summary}
        </p>

        {category && (
          <div className="mt-5 rounded-lg border border-[#E8DEC9]/12 bg-[#1D140F] p-4">
            <p className="text-xs font-semibold tracking-wide text-[#D9A44E]">
              Included Packages in {category.title}
            </p>
            <div className="mt-3 divide-y divide-[#E8DEC9]/10 max-h-64 overflow-y-auto pr-1">
              {category.packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-[#F5EFE6]">
                      0{pkg.index}. {pkg.name}
                    </p>
                    <p className="text-xs text-[#BFB4A3]">{pkg.summary}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-sm font-semibold text-[#D9A44E] tabular-nums">
                      {pkg.priceDisplay}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenExamplePage(pkg.id);
                        onClose();
                      }}
                      className="rounded-md border border-[#E8DEC9]/20 bg-[#162B21] px-2.5 py-1.5 text-xs font-medium text-[#E8DEC9] whitespace-nowrap hover:border-[#D9A44E] hover:text-[#D9A44E]"
                    >
                      Example
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectAndScroll(pkg.id);
                        onClose();
                      }}
                      className="rounded-md border border-[#E8DEC9]/20 bg-[#2A1D16] px-2.5 py-1.5 text-xs font-medium text-[#F5EFE6] whitespace-nowrap hover:border-[#D9A44E] hover:text-[#D9A44E]"
                    >
                      Choose
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => {
              onOpenExamplePage(item.recommendedPackageId);
              onClose();
            }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#D9A44E]/45 bg-[#1D140F] px-4 py-2 text-xs sm:text-sm font-medium text-[#F5EFE6] whitespace-nowrap hover:border-[#D9A44E] hover:text-[#D9A44E]"
          >
            <Monitor className="h-4 w-4 text-[#D9A44E]" aria-hidden="true" />
            <span>Open Live Example</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E8DEC9]/20 bg-[#2A1D16] px-4 py-2 text-xs sm:text-sm font-medium text-[#F5EFE6] whitespace-nowrap hover:bg-[#36261D]"
          >
            <MessageCircle className="h-4 w-4 text-[#7BAE7F]" aria-hidden="true" />
            <span>Ask on WhatsApp ({CODENEST_CONTACT.phoneDisplay})</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onSelectAndScroll(item.recommendedPackageId);
              onClose();
            }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D9A44E] px-5 py-2 text-xs sm:text-sm font-semibold text-[#1A130E] whitespace-nowrap hover:bg-[#E5B567]"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>Select Recommended &amp; Inquire</span>
          </button>
        </div>
      </div>
    </div>
  );
}
