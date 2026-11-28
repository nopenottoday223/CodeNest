import {
  CheckCircle2,
  Clock,
  Globe,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  RefreshCw,
} from 'lucide-react';
import { useState } from 'react';
import { CODENEST_CONTACT } from '../../data/catalog';
import type { TaskExampleSpec } from '../../data/examples';
import { SiteShell } from './SiteShell';

/* -------------------------------------------------------------------------- */
/* 1. ₹10 QR CODE & CONTACT CARD: Mehta Florals & Gifts Digital Card Website  */
/* -------------------------------------------------------------------------- */
function QrContactWebsite({ spec }: { spec: TaskExampleSpec }) {
  const [shopName, setShopName] = useState('Mehta Florals & Gifts');
  const [ownerRole, setOwnerRole] = useState('Fresh Bouquets · Wedding Garlands · Same-Day Delivery');
  const [phone, setPhone] = useState('+91 98201 44510');
  const [hours, setHours] = useState('Open Daily · 8:00 AM – 9:30 PM');

  return (
    <SiteShell spec={spec}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Customizer Panel */}
        <div className="space-y-4 rounded-xl border border-[#1C1612]/14 bg-white p-6 lg:col-span-6">
          <p className="text-xs font-semibold text-[#1B4332]">
            Customize Live Preview (Zero Coding Required)
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#1C1612]">
            Type your business details to preview your ₹10 card
          </h2>
          <div className="space-y-3">
            <div>
              <label
                htmlFor="tapcard-shop"
                className="block text-xs font-medium text-[#5D5147]"
              >
                Shop or Your Name
              </label>
              <input
                id="tapcard-shop"
                type="text"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#1C1612]/20 bg-[#F9F4EC] px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="tapcard-role"
                className="block text-xs font-medium text-[#5D5147]"
              >
                What You Offer
              </label>
              <input
                id="tapcard-role"
                type="text"
                value={ownerRole}
                onChange={(e) => setOwnerRole(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#1C1612]/20 bg-[#F9F4EC] px-3.5 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="tapcard-phone"
                  className="block text-xs font-medium text-[#5D5147]"
                >
                  WhatsApp / Phone
                </label>
                <input
                  id="tapcard-phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#1C1612]/20 bg-[#F9F4EC] px-3.5 py-2 font-mono text-xs"
                />
              </div>
              <div>
                <label
                  htmlFor="tapcard-hours"
                  className="block text-xs font-medium text-[#5D5147]"
                >
                  Opening Hours
                </label>
                <input
                  id="tapcard-hours"
                  type="text"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#1C1612]/20 bg-[#F9F4EC] px-3.5 py-2 text-xs"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live Rendered Mini Contact Website + Standee Preview */}
        <div className="flex justify-center rounded-xl border border-[#1C1612]/14 bg-[#1B4332] p-6 lg:col-span-6">
          <div className="w-full max-w-sm rounded-2xl border border-[#D9A44E]/40 bg-[#FAF6EE] p-6 text-center text-[#1C1612] shadow-lg">
            <p className="text-[11px] font-semibold tracking-wider text-[#1B4332] uppercase">
              Digital Business Card
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold">
              {shopName || 'Your Business'}
            </h3>
            <p className="mt-1 text-xs text-[#5D5147]">{ownerRole}</p>

            <div className="mx-auto my-5 flex h-36 w-36 items-center justify-center rounded-xl border-2 border-[#1B4332] bg-white">
              <QrCode className="h-28 w-28 text-[#1B4332]" aria-hidden="true" />
            </div>

            <div className="space-y-2 text-left text-xs text-[#1C1612]">
              <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 border border-[#1C1612]/10">
                <Clock className="h-3.5 w-3.5 text-[#1B4332]" />
                <span>{hours}</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 border border-[#1C1612]/10">
                <MapPin className="h-3.5 w-3.5 text-[#1B4332]" />
                <span>MG Road Market · Scan for Directions</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={CODENEST_CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1B4332] py-2 text-xs font-semibold text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Shop</span>
              </a>
              <span className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1B4332] py-2 text-xs font-semibold text-[#1B4332]">
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </span>
            </div>
            <p className="mt-2 font-mono text-[11px] text-[#5D5147]">{phone}</p>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. BUG FIXING: FixLab Diagnostics (Broken vs Fixed Live Site)              */
/* -------------------------------------------------------------------------- */
function BugFixDiagnosticsSite({ spec }: { spec: TaskExampleSpec }) {
  const [fixed, setFixed] = useState(true);

  return (
    <SiteShell spec={spec} onPrimaryAction={() => setFixed((f) => !f)}>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#F4EFE6]/14 bg-[#1E2822] p-5">
        <div>
          <p className="text-xs font-semibold text-[#E0A458]">
            Live Bug Repair Comparison
          </p>
          <p className="text-xs text-[#A8B3AB]">
            Switch between the buggy broken build and the verified ₹19 repair.
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-[#F4EFE6]/15 bg-[#141B17] p-1">
          <button
            type="button"
            onClick={() => setFixed(false)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              !fixed ? 'bg-[#9E3B33] text-white' : 'text-[#A8B3AB]'
            }`}
          >
            Broken State
          </button>
          <button
            type="button"
            onClick={() => setFixed(true)}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
              fixed ? 'bg-[#E0A458] text-[#141B17]' : 'text-[#A8B3AB]'
            }`}
          >
            Fixed by CodeNest
          </button>
        </div>
      </div>

      {!fixed ? (
        <div className="rounded-xl border border-[#9E3B33]/60 bg-[#2C1816] p-6 text-xs text-[#F3B07C] space-y-3">
          <p className="font-mono font-semibold">
            Console Error: TypeError: Cannot read properties of undefined (reading &apos;price&apos;)
          </p>
          <p>
            1. Mobile checkout button clipped off right screen edge (`overflow-x` bug).
          </p>
          <p>
            2. Contact form reload clears user message before sending.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ['01. Layout Overflow Patched', 'Fixed container grid rules so mobile 390px renders with 0px horizontal scroll.'],
            ['02. Form Submit Fixed', 'Added client validation and preventDefault handler so inquiries confirm cleanly.'],
            ['03. Console Clean (0 Errors)', 'Resolved undefined state crash and verified production Vite bundle.'],
          ].map(([title, note]) => (
            <div
              key={title}
              className="rounded-xl border border-[#7BAE7F]/35 bg-[#1E2822] p-5"
            >
              <p className="font-display text-lg font-semibold text-[#F4EFE6]">
                {title}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#A8B3AB]">
                {note}
              </p>
            </div>
          ))}
        </div>
      )}
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. SMALL FEATURE ADDITION: AddonStudio Live Feature Toggles                */
/* -------------------------------------------------------------------------- */
function FeatureAdditionSite({ spec }: { spec: TaskExampleSpec }) {
  const [showFaq, setShowFaq] = useState(true);
  const [showGalleryFilter, setShowGalleryFilter] = useState(true);
  const [showWhatsappBar, setShowWhatsappBar] = useState(true);
  const [filterCat, setFilterCat] = useState<'All' | 'Domestic' | 'Corporate'>('All');

  return (
    <SiteShell spec={spec}>
      <section className="rounded-xl border border-[#1D1814]/12 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D1814]/10 pb-4">
          <div>
            <h2 className="font-display text-xl font-semibold">
              Toggle Add-on Features on Existing Website
            </h2>
            <p className="text-xs text-[#5E544C]">
              Every module matches your existing fonts &amp; colors cleanly (₹49 per addition).
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {[
              ['Gallery Filter', showGalleryFilter, () => setShowGalleryFilter((v) => !v)],
              ['FAQ Accordion', showFaq, () => setShowFaq((v) => !v)],
              ['Quick WhatsApp Strip', showWhatsappBar, () => setShowWhatsappBar((v) => !v)],
            ].map(([name, active, toggle]) => (
              <button
                key={String(name)}
                type="button"
                onClick={toggle as () => void}
                className={`rounded-lg px-3 py-1.5 font-medium ${
                  active
                    ? 'bg-[#233F32] text-[#F4F1EA]'
                    : 'border border-[#1D1814]/20 text-[#5E544C]'
                }`}
              >
                {active ? `✓ ${name}` : `+ Enable ${name}`}
              </button>
            ))}
          </div>
        </div>

        {showGalleryFilter && (
          <div className="space-y-3 rounded-lg bg-[#F4F1EA] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#233F32]">
                Added Feature: Live Package Filter
              </p>
              <div className="flex gap-1.5">
                {(['All', 'Domestic', 'Corporate'] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setFilterCat(c)}
                    className={`rounded px-2.5 py-1 text-xs ${
                      filterCat === c ? 'bg-[#233F32] text-white' : 'bg-white text-[#1D1814]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
              {(filterCat === 'All' || filterCat === 'Domestic') && (
                <div className="rounded bg-white p-3">
                  <strong>Family Holiday Itinerary</strong> · Domestic
                </div>
              )}
              {(filterCat === 'All' || filterCat === 'Corporate') && (
                <div className="rounded bg-white p-3">
                  <strong>Team Offsite Retreat</strong> · Corporate
                </div>
              )}
            </div>
          </div>
        )}

        {showFaq && (
          <div className="rounded-lg border border-[#1D1814]/12 p-4 text-xs">
            <p className="font-semibold text-[#233F32]">Added Feature: FAQ Block</p>
            <p className="mt-1 text-[#5E544C]">
              Do you match our existing CSS? Yes — every added feature reuses your live color tokens and typography.
            </p>
          </div>
        )}

        {showWhatsappBar && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#233F32] px-4 py-3 text-xs text-[#F4F1EA]">
            <span>Added Feature: Sticky WhatsApp Inquiry Bar</span>
            <span className="font-mono font-semibold text-[#D9A44E]">
              {CODENEST_CONTACT.phoneDisplay}
            </span>
          </div>
        )}
      </section>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. SOFTWARE UPDATES: RefreshLog Studio (2024 vs 2026 Content Sync)         */
/* -------------------------------------------------------------------------- */
function UpdatesRefreshSite({ spec }: { spec: TaskExampleSpec }) {
  const [year, setYear] = useState<'2026' | '2024'>('2026');

  return (
    <SiteShell
      spec={spec}
      onPrimaryAction={() => setYear((y) => (y === '2026' ? '2024' : '2026'))}
    >
      <section className="rounded-xl border border-[#1C1612]/12 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold">
            {year === '2026'
              ? 'Updated 2026 Storefront & Rate Card'
              : 'Outdated 2024 Storefront Before Refresh'}
          </h2>
          <div className="inline-flex rounded-lg border border-[#1C1612]/15 bg-[#FAF7F0] p-1">
            <button
              type="button"
              onClick={() => setYear('2024')}
              className={`rounded-md px-3 py-1.5 text-xs ${
                year === '2024' ? 'bg-[#8B4D2B] text-white font-semibold' : 'text-[#5F5347]'
              }`}
            >
              2024 Stale Version
            </button>
            <button
              type="button"
              onClick={() => setYear('2026')}
              className={`rounded-md px-3 py-1.5 text-xs ${
                year === '2026' ? 'bg-[#1E4636] text-white font-semibold' : 'text-[#5F5347]'
              }`}
            >
              2026 Fresh Update
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 text-xs">
          {year === '2024' ? (
            <>
              <div className="rounded-lg bg-[#F5EFE6] p-4">
                <p className="font-semibold text-[#8B4D2B]">Old Menu Rate</p>
                <p className="mt-1">Weekly Tiffin Plan — ₹950 (discontinued)</p>
              </div>
              <div className="rounded-lg bg-[#F5EFE6] p-4">
                <p className="font-semibold text-[#8B4D2B]">Old Contact Link</p>
                <p className="mt-1">Points to inactive landline number</p>
              </div>
              <div className="rounded-lg bg-[#F5EFE6] p-4">
                <p className="font-semibold text-[#8B4D2B]">Copyright Footer</p>
                <p className="mt-1">© 2022 Saffron Tiffins</p>
              </div>
            </>
          ) : (
            <>
              <div className="rounded-lg border border-[#1E4636]/25 bg-[#F2F7F4] p-4">
                <p className="font-semibold text-[#1E4636]">Updated 2026 Pricing</p>
                <p className="mt-1">Express Lunch Tiffin — ₹1,199 · Menu refreshed</p>
              </div>
              <div className="rounded-lg border border-[#1E4636]/25 bg-[#F2F7F4] p-4">
                <p className="font-semibold text-[#1E4636]">Live WhatsApp Link</p>
                <p className="mt-1">Direct pre-filled WhatsApp order link verified</p>
              </div>
              <div className="rounded-lg border border-[#1E4636]/25 bg-[#F2F7F4] p-4">
                <p className="font-semibold text-[#1E4636]">Clean Build Check</p>
                <p className="mt-1">Updated packages + © 2026 live deployment</p>
              </div>
            </>
          )}
        </div>
      </section>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. WEBSITE MAINTENANCE: CareDesk Monitor Health Audit Website              */
/* -------------------------------------------------------------------------- */
function MaintenanceAuditSite({ spec }: { spec: TaskExampleSpec }) {
  const [scanCount, setScanCount] = useState(1);

  const checks = [
    ['SSL Certificate & HTTPS', 'Valid · Auto-renew active'],
    ['390px Mobile Reflow Check', '0 horizontal overflow detected'],
    ['Contact Form & WhatsApp CTA', 'Validated & pre-filled link active'],
    ['Images & Asset Loading', 'All local images resolved cleanly'],
    ['Navigation & Anchor Links', 'All section jumps smooth & accurate'],
    ['Build & Bundle Integrity', 'Production Vite build clean'],
  ];

  return (
    <SiteShell spec={spec} onPrimaryAction={() => setScanCount((c) => c + 1)}>
      <section className="rounded-xl border border-[#F4EFE6]/14 bg-[#1A2D23] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs text-[#7BAE7F]">
              Audit Pass #{scanCount} · All 6 Checks Passing
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#F4EFE6]">
              Maintained Client Website Report
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setScanCount((c) => c + 1)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#7BAE7F] px-4 py-2 text-xs font-semibold text-[#0D1A13]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Re-Run Health Check</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {checks.map(([item, detail]) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-lg border border-[#F4EFE6]/12 bg-[#112119] p-4"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7BAE7F]" />
              <div>
                <p className="text-sm font-semibold text-[#F4EFE6]">{item}</p>
                <p className="mt-0.5 text-xs text-[#AEBEB4]">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. GITHUB & NETLIFY DEPLOYMENT: LaunchPad Hosting                          */
/* -------------------------------------------------------------------------- */
function DeploymentShowcaseSite({ spec }: { spec: TaskExampleSpec }) {
  const [host, setHost] = useState<'netlify' | 'github'>('netlify');

  return (
    <SiteShell
      spec={spec}
      onPrimaryAction={() => setHost((h) => (h === 'netlify' ? 'github' : 'netlify'))}
    >
      <section className="rounded-xl border border-[#F7F1E7]/14 bg-[#231B16] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-[#F7F1E7]">
            Hosting Pipeline Preview
          </h2>
          <div className="inline-flex rounded-lg border border-[#F7F1E7]/15 bg-[#161210] p-1">
            <button
              type="button"
              onClick={() => setHost('netlify')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                host === 'netlify' ? 'bg-[#D9A44E] text-[#161210]' : 'text-[#B9AA9B]'
              }`}
            >
              Netlify Deploy
            </button>
            <button
              type="button"
              onClick={() => setHost('github')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                host === 'github' ? 'bg-[#D9A44E] text-[#161210]' : 'text-[#B9AA9B]'
              }`}
            >
              GitHub Pages
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#F7F1E7]/12 bg-[#161210] p-4 font-mono text-xs space-y-2">
            <p className="text-[#D9A44E]">
              {host === 'netlify' ? 'netlify.toml Configuration' : 'vite.config.ts Static Path'}
            </p>
            <pre className="overflow-x-auto text-[#F7F1E7]">
              {host === 'netlify'
                ? `[build]\n  command = "npm run build"\n  publish = "dist"\n\n[[redirects]]\n  from = "/*"\n  to = "/index.html"\n  status = 200`
                : `export default defineConfig({\n  base: "./",\n  build: { outDir: "dist" }\n});`}
            </pre>
          </div>

          <div className="space-y-3 rounded-lg border border-[#F7F1E7]/12 bg-[#161210] p-4 text-xs">
            <div className="flex items-center gap-2 text-[#D9A44E] font-semibold">
              <Globe className="h-4 w-4" />
              <span>
                {host === 'netlify'
                  ? 'Live URL: https://yourbrand.netlify.app'
                  : 'Live URL: https://username.github.io/your-site/'}
              </span>
            </div>
            <p className="text-[#B9AA9B] leading-relaxed">
              Includes relative asset verification, working contact form delivery,
              SSL certificate activation, and clean custom-domain connection steps.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. SPEED & SEO POLISH: SearchLift Live Google & Share Card Previewer       */
/* -------------------------------------------------------------------------- */
function SeoPolishSite({ spec }: { spec: TaskExampleSpec }) {
  const [metaTitle, setMetaTitle] = useState(
    'Kaur Handcrafted Jewellery | Custom Bridal & Everyday Silver',
  );
  const [metaDesc, setMetaDesc] = useState(
    'Explore handcrafted silver earrings, bridal sets, and custom orders in Chandigarh. Message directly on WhatsApp for pricing.',
  );

  return (
    <SiteShell spec={spec}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-xl border border-[#122119]/12 bg-white p-6 lg:col-span-6">
          <h2 className="font-display text-xl font-semibold text-[#122119]">
            Live Search &amp; Social Metadata Editor
          </h2>
          <div>
            <label
              htmlFor="seo-title-input"
              className="block text-xs font-medium text-[#4C6257]"
            >
              Page Title Tag ({metaTitle.length}/65 chars)
            </label>
            <input
              id="seo-title-input"
              type="text"
              value={metaTitle}
              onChange={(e) => setMetaTitle(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#122119]/20 bg-[#F4F7F4] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="seo-desc-input"
              className="block text-xs font-medium text-[#4C6257]"
            >
              Meta Description ({metaDesc.length}/155 chars)
            </label>
            <textarea
              id="seo-desc-input"
              rows={3}
              value={metaDesc}
              onChange={(e) => setMetaDesc(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#122119]/20 bg-[#F4F7F4] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-[#122119]/12 bg-white p-6 lg:col-span-6">
          <p className="text-xs font-semibold text-[#194A35]">
            Live Google Search Snippet Preview
          </p>
          <div className="rounded-lg border border-[#122119]/12 bg-[#FAFDFB] p-4">
            <p className="text-xs text-[#4C6257]">https://kaurjewels.in</p>
            <p className="mt-0.5 text-lg font-medium text-[#1A0DAB] leading-snug">
              {metaTitle || 'Your Page Title'}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4D5156]">
              {metaDesc || 'Your concise search description appears here.'}
            </p>
          </div>

          <p className="pt-2 text-xs font-semibold text-[#194A35]">
            WhatsApp / OpenGraph Share Card Preview
          </p>
          <div className="rounded-lg border border-[#194A35]/25 bg-[#EFF5F1] p-4">
            <p className="font-display text-sm font-semibold text-[#122119]">
              {metaTitle}
            </p>
            <p className="mt-1 text-xs text-[#4C6257] line-clamp-2">
              {metaDesc}
            </p>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

export function AdditionalPackageExample({ spec }: { spec: TaskExampleSpec }) {
  switch (spec.packageId) {
    case 'add-qr-card':
      return <QrContactWebsite spec={spec} />;
    case 'add-bugfix':
      return <BugFixDiagnosticsSite spec={spec} />;
    case 'add-feature':
      return <FeatureAdditionSite spec={spec} />;
    case 'add-updates':
      return <UpdatesRefreshSite spec={spec} />;
    case 'add-maintenance':
      return <MaintenanceAuditSite spec={spec} />;
    case 'add-deploy':
      return <DeploymentShowcaseSite spec={spec} />;
    case 'add-seo':
    default:
      return <SeoPolishSite spec={spec} />;
  }
}
