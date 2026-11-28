import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { useState } from 'react';
import { STUDIO_ASSETS } from '../data/assets';
import {
  GALLERY_ITEMS,
  SERVICE_CATEGORIES,
  type GalleryItem,
} from '../data/catalog';
import { filterGalleryItems, type GalleryFilter } from '../utils/booking';

interface ServicesGalleryProps {
  onInspectItem: (item: GalleryItem) => void;
  onSelectPackage: (packageId: string) => void;
}

const FILTER_OPTIONS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'websites', label: 'Websites' },
  { id: 'software', label: 'Custom Software' },
  { id: 'student', label: 'Student Apps' },
  { id: 'additional', label: 'Extras & Fixes' },
];

function GalleryBlueprintPreview({ item }: { item: GalleryItem }) {
  if (item.imageKey === 'businessSuite') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#162B21] via-[#112119] to-[#231914] p-5 text-[#F5EFE6]">
        <div className="flex items-center justify-between border-b border-[#E8DEC9]/15 pb-3">
          <span className="font-display text-sm font-semibold text-[#F5EFE6]">
            School &amp; Business Ledger
          </span>
          <span className="font-mono text-xs text-[#D9A44E] tabular-nums">
            ₹499 – ₹799
          </span>
        </div>
        <div className="my-4 space-y-2.5">
          {[
            ['Attendance & Fee Register', 'Active'],
            ['Inventory & Stock Alerts', 'Synced'],
            ['Printable Monthly Summary', 'PDF / CSV'],
          ].map(([label, state]) => (
            <div
              key={label}
              className="flex items-center justify-between rounded-md border border-[#E8DEC9]/12 bg-[#1D140F]/80 px-3 py-2 text-xs"
            >
              <span className="text-[#E8DEC9]">{label}</span>
              <span className="font-mono text-[#7BAE7F]">{state}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#BFB4A3]">
          Offline-capable desktop or web workflow
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#2A1D16] via-[#1D140F] to-[#162B21] p-5 text-[#F5EFE6]">
      <div className="flex items-center justify-between border-b border-[#E8DEC9]/15 pb-3">
        <span className="font-display text-sm font-semibold text-[#F5EFE6]">
          MCQ Practice &amp; Study Suite
        </span>
        <span className="font-mono text-xs text-[#D9A44E] tabular-nums">
          From ₹29
        </span>
      </div>
      <div className="my-4 grid grid-cols-2 gap-2.5">
        <div className="rounded-md border border-[#E8DEC9]/12 bg-[#112119]/85 p-3">
          <p className="text-[11px] text-[#BFB4A3]">Timetable</p>
          <p className="mt-1 font-mono text-sm font-semibold text-[#F5EFE6] tabular-nums">
            ₹29
          </p>
        </div>
        <div className="rounded-md border border-[#E8DEC9]/12 bg-[#112119]/85 p-3">
          <p className="text-[11px] text-[#BFB4A3]">MCQ Quiz App</p>
          <p className="mt-1 font-mono text-sm font-semibold text-[#F5EFE6] tabular-nums">
            ₹49
          </p>
        </div>
        <div className="rounded-md border border-[#E8DEC9]/12 bg-[#112119]/85 p-3">
          <p className="text-[11px] text-[#BFB4A3]">Homework Log</p>
          <p className="mt-1 font-mono text-sm font-semibold text-[#F5EFE6] tabular-nums">
            ₹49
          </p>
        </div>
        <div className="rounded-md border border-[#E8DEC9]/12 bg-[#112119]/85 p-3">
          <p className="text-[11px] text-[#BFB4A3]">Study Planner</p>
          <p className="mt-1 font-mono text-sm font-semibold text-[#F5EFE6] tabular-nums">
            ₹49
          </p>
        </div>
      </div>
      <p className="text-xs text-[#BFB4A3]">
        Designed strictly for personal learning
      </p>
    </div>
  );
}

export function ServicesGallery({
  onInspectItem,
  onSelectPackage,
}: ServicesGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems = filterGalleryItems(GALLERY_ITEMS, activeFilter);

  const getImageSrc = (key: GalleryItem['imageKey']): string | null => {
    if (key === 'web') return STUDIO_ASSETS.web;
    if (key === 'software') return STUDIO_ASSETS.software;
    if (key === 'student') return STUDIO_ASSETS.student;
    if (key === 'maintenance') return STUDIO_ASSETS.maintenance;
    return null;
  };

  return (
    <section
      id="gallery"
      className="bg-[#1D140F] border-b border-[#E8DEC9]/12 py-16 lg:py-20 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#D9A44E]">
              Service Showcase · Curated Work
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Gallery of websites, tools, and applications
            </h2>
            <p className="mt-2 max-w-lg text-sm sm:text-base text-[#E8DEC9]/80">
              Filter by service line or inspect any showcase to see deliverables
              and select a package for your project inquiry.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter service gallery"
            className="flex flex-wrap lg:flex-nowrap items-center gap-1.5 rounded-xl border border-[#E8DEC9]/12 bg-[#2A1D16] p-1.5 shrink-0"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9A44E] ${
                    isActive
                      ? 'bg-[#D9A44E] text-[#1A130E] font-semibold'
                      : 'text-[#E8DEC9]/80 hover:bg-[#36261D] hover:text-[#F5EFE6]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          data-testid="gallery-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12"
        >
          {visibleItems.map((item, idx) => {
            const imgSrc = getImageSrc(item.imageKey);
            const showImage = imgSrc && !failedImages[item.id];
            const colSpanClass =
              activeFilter === 'all' && item.featuredSpan
                ? 'md:col-span-7'
                : activeFilter === 'all'
                  ? 'md:col-span-5'
                  : 'md:col-span-6';

            const categoryMeta = SERVICE_CATEGORIES.find(
              (c) => c.id === item.categoryId,
            );

            return (
              <article
                key={item.id}
                data-testid="gallery-card"
                className={`group flex flex-col overflow-hidden rounded-xl border border-[#E8DEC9]/15 bg-[#162B21] transition-colors duration-150 hover:border-[#D9A44E]/45 ${colSpanClass}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E8DEC9]/12 bg-[#112119]">
                  {showImage ? (
                    <img
                      src={imgSrc}
                      alt={`${item.title} — ${item.categoryLabel}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : item.imageKey === 'businessSuite' ||
                    item.imageKey === 'quizSuite' ? (
                    <GalleryBlueprintPreview item={item} />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#162B21] to-[#2A1D16] p-6 text-center">
                      <Layers
                        className="h-8 w-8 text-[#D9A44E]"
                        aria-hidden="true"
                      />
                      <p className="mt-3 font-display text-lg font-medium text-[#F5EFE6]">
                        {item.title}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#BFB4A3]">
                      <span>
                        0{idx + 1}. {item.categoryLabel}
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        {item.turnaround}
                      </span>
                      <span className="font-mono font-semibold text-[#D9A44E] tabular-nums">
                        {item.startingPrice}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-semibold text-[#F5EFE6]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#E8DEC9]/80">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs text-[#E8DEC9]/85">
                      {item.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7BAE7F]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8DEC9]/12 pt-4">
                    <button
                      type="button"
                      onClick={() => onInspectItem(item)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-medium text-[#F5EFE6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#D9A44E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9A44E]"
                    >
                      <span>Inspect {categoryMeta?.title ?? 'Details'}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectPackage(item.recommendedPackageId)}
                      className="inline-flex min-h-[40px] items-center rounded-lg border border-[#D9A44E]/45 bg-[#2A1D16] px-4 py-2 text-xs font-semibold text-[#F5EFE6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D9A44E] hover:text-[#1A130E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9A44E]"
                    >
                      Select Package
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
