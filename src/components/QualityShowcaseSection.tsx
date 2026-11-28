import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Link2,
  Monitor,
  Pencil,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  SERVICE_CATEGORIES,
  type ServicePackage,
} from '../data/catalog';
import { getTaskExample } from '../data/examples';
import {
  buildExampleRouteHash,
  findPackageById,
  isValidHttpUrl,
} from '../utils/booking';

interface QualityShowcaseSectionProps {
  selectedPackageId: string;
  onSelectPackage: (packageId: string) => void;
  onOpenExamplePage: (packageId: string) => void;
  customUrls: Record<string, string>;
  onSaveCustomUrl: (packageId: string, url: string) => void;
}

function MiniQualityPreview({
  pkg,
  onOpenExamplePage,
}: {
  pkg: ServicePackage;
  onOpenExamplePage: (packageId: string) => void;
}) {
  const spec = getTaskExample(pkg.id);
  const { theme } = spec;

  return (
    <div
      style={{
        backgroundColor: theme.bg,
        color: theme.text,
        borderColor: 'rgba(232, 222, 201, 0.2)',
      }}
      className="overflow-hidden rounded-xl border shadow-lg"
    >
      {/* Mock Browser Website Top Bar */}
      <div
        style={{
          backgroundColor: theme.surface,
          borderColor: theme.border,
        }}
        className="flex items-center justify-between gap-3 border-b px-4 py-2.5 text-xs"
      >
        <span className="font-display font-semibold truncate">
          {spec.brandName}
        </span>
        <div className="flex items-center gap-3 shrink-0">
          <span
            style={{ color: theme.muted }}
            className="hidden sm:inline font-mono text-[11px]"
          >
            {spec.domainSlug}
          </span>
          <button
            type="button"
            onClick={() => onOpenExamplePage(pkg.id)}
            style={{
              backgroundColor: theme.accent,
              color: theme.accentText,
            }}
            className="rounded px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap"
          >
            {spec.primaryCta}
          </button>
        </div>
      </div>

      {/* Mini Website Hero Preview */}
      <div className="p-5">
        <p
          style={{ color: theme.accent }}
          className="text-[11px] font-semibold tracking-wide"
        >
          {spec.tagline}
        </p>
        <p className="mt-1.5 font-display text-lg font-semibold leading-snug">
          {spec.heroTitle}
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {spec.highlightMetrics.map((m) => (
            <div
              key={m.label}
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.border,
              }}
              className="rounded-md border p-2.5"
            >
              <p
                style={{ color: theme.accent }}
                className="font-mono text-xs font-semibold tabular-nums"
              >
                {m.value}
              </p>
              <p style={{ color: theme.muted }} className="text-[10px] truncate">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function QualityShowcaseSection({
  selectedPackageId,
  onSelectPackage,
  onOpenExamplePage,
  customUrls,
  onSaveCustomUrl,
}: QualityShowcaseSectionProps) {
  const [urlDraft, setUrlDraft] = useState('');
  const [editingLink, setEditingLink] = useState(false);
  const [urlError, setUrlError] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  const selectedPackage =
    findPackageById(SERVICE_CATEGORIES, selectedPackageId) ??
    SERVICE_CATEGORIES[0].packages[0];

  const category =
    SERVICE_CATEGORIES.find((c) => c.id === selectedPackage.categoryId) ??
    SERVICE_CATEGORIES[0];

  const exampleHash = buildExampleRouteHash(selectedPackage.id);
  const customExternalUrl =
    customUrls[selectedPackage.id] || selectedPackage.liveExampleUrl;

  const handleCopyExampleLink = async () => {
    const shareableUrl =
      customExternalUrl ||
      (typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}${exampleHash}`
        : exampleHash);
    try {
      await navigator.clipboard.writeText(shareableUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleSaveCustomLink = (event: FormEvent) => {
    event.preventDefault();
    if (!urlDraft.trim()) {
      onSaveCustomUrl(selectedPackage.id, '');
      setUrlError('');
      setEditingLink(false);
      return;
    }
    if (!isValidHttpUrl(urlDraft)) {
      setUrlError('Enter a valid http:// or https:// URL.');
      return;
    }
    onSaveCustomUrl(selectedPackage.id, urlDraft.trim());
    setUrlError('');
    setEditingLink(false);
  };

  return (
    <section
      id="quality"
      className="bg-[#1D140F] border-b border-[#E8DEC9]/12 py-16 lg:py-20 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#D9A44E]">
              Live Example &amp; Quality Showcase
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Inspect sample quality for what you select
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-[#E8DEC9]/80">
              Every service includes a dedicated interactive example page and
              quality link area so you can verify craftsmanship before ordering.
            </p>
          </div>

          <div className="w-full md:w-80 shrink-0">
            <label
              htmlFor="quality-package-select"
              className="block text-xs font-medium text-[#BFB4A3]"
            >
              Previewing Example For
            </label>
            <select
              id="quality-package-select"
              value={selectedPackage.id}
              onChange={(e) => {
                onSelectPackage(e.target.value);
                setEditingLink(false);
                setUrlError('');
              }}
              className="mt-1.5 w-full rounded-lg border border-[#E8DEC9]/20 bg-[#112119] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#D9A44E] focus:outline-none"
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
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Specialized Example Link Area + Quality Standards */}
          <div className="space-y-5 lg:col-span-6">
            <div className="rounded-xl border border-[#D9A44E]/35 bg-[#2A1D16] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8DEC9]/12 pb-3">
                <div className="flex items-center gap-2">
                  <Link2 className="h-4 w-4 text-[#D9A44E]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-[#F5EFE6]">
                    Dedicated Quality &amp; Example Link
                  </h3>
                </div>
                <span className="font-mono text-sm font-semibold text-[#D9A44E] tabular-nums">
                  {selectedPackage.priceDisplay}
                </span>
              </div>

              <p className="mt-3 text-sm text-[#E8DEC9]/85">
                {selectedPackage.summary}
              </p>

              {/* Shareable Link Box */}
              <div className="mt-4 rounded-lg border border-[#E8DEC9]/15 bg-[#1D140F] p-3.5">
                <p className="text-[11px] font-medium text-[#BFB4A3]">
                  Direct Example Link ({selectedPackage.name})
                </p>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                  <code className="truncate font-mono text-xs text-[#7BAE7F]">
                    {customExternalUrl || exampleHash}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyExampleLink}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#E8DEC9]/15 bg-[#2A1D16] px-2.5 py-1 text-xs font-medium text-[#F5EFE6] hover:border-[#D9A44E]"
                  >
                    <Copy className="h-3.5 w-3.5 text-[#D9A44E]" aria-hidden="true" />
                    <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={exampleHash}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenExamplePage(selectedPackage.id);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D9A44E] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1A130E] whitespace-nowrap hover:bg-[#E5B567]"
                >
                  <Monitor className="h-4 w-4" aria-hidden="true" />
                  <span>Open Live Example Page</span>
                </a>

                {customExternalUrl && (
                  <a
                    href={customExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E8DEC9]/20 bg-[#162B21] px-4 py-2 text-xs sm:text-sm font-medium text-[#F5EFE6] whitespace-nowrap hover:border-[#D9A44E]"
                  >
                    <ExternalLink className="h-4 w-4 text-[#D9A44E]" aria-hidden="true" />
                    <span>Visit External Demo</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setUrlDraft(customExternalUrl ?? '');
                    setEditingLink((prev) => !prev);
                    setUrlError('');
                  }}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#E8DEC9]/15 px-3.5 py-2 text-xs font-medium text-[#E8DEC9]/85 hover:border-[#E8DEC9]/35 hover:text-[#F5EFE6]"
                >
                  <Pencil className="h-3.5 w-3.5 text-[#D9A44E]" aria-hidden="true" />
                  <span>
                    {customExternalUrl ? 'Edit Custom Link' : 'Attach Custom Link'}
                  </span>
                </button>
              </div>

              {editingLink && (
                <form
                  onSubmit={handleSaveCustomLink}
                  className="mt-4 rounded-lg border border-[#E8DEC9]/15 bg-[#112119] p-3.5 space-y-2.5"
                >
                  <label
                    htmlFor="custom-demo-url"
                    className="block text-xs font-medium text-[#E8DEC9]"
                  >
                    Attach your own GitHub / Netlify demo URL for{' '}
                    {selectedPackage.name}
                  </label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      id="custom-demo-url"
                      type="url"
                      value={urlDraft}
                      onChange={(e) => setUrlDraft(e.target.value)}
                      placeholder="https://your-demo-site.netlify.app"
                      className="flex-1 rounded-lg border border-[#E8DEC9]/20 bg-[#1D140F] px-3 py-2 text-xs text-[#F5EFE6]"
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-[#D9A44E] px-4 py-2 text-xs font-semibold text-[#1A130E] whitespace-nowrap hover:bg-[#E5B567]"
                    >
                      Save Link
                    </button>
                  </div>
                  {urlError && (
                    <p role="alert" className="text-xs text-[#F3B07C]">
                      {urlError}
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Quality Benchmarks */}
            <div className="rounded-xl border border-[#E8DEC9]/12 bg-[#162B21] p-5">
              <p className="text-xs font-semibold tracking-wide text-[#D9A44E]">
                Quality Benchmarks · {category.title}
              </p>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#E8DEC9]/85">
                {category.qualityStandards.map((standard) => (
                  <li key={standard} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#7BAE7F]"
                      aria-hidden="true"
                    />
                    <span>{standard}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Live Preview Snapshot + Deliverables */}
          <div className="space-y-5 lg:col-span-6">
            <MiniQualityPreview
              pkg={selectedPackage}
              onOpenExamplePage={onOpenExamplePage}
            />

            <div className="rounded-xl border border-[#E8DEC9]/12 bg-[#2A1D16] p-5">
              <div className="flex items-center justify-between border-b border-[#E8DEC9]/12 pb-2.5">
                <p className="text-xs font-semibold text-[#F5EFE6]">
                  Included in {selectedPackage.name}
                </p>
                <span className="text-xs text-[#BFB4A3]">
                  Delivery: {selectedPackage.turnaround}
                </span>
              </div>
              <ul className="mt-3 space-y-2 text-xs text-[#E8DEC9]/85">
                {selectedPackage.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7BAE7F]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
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
