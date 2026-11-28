import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { TaskExampleSpec } from '../../data/examples';
import { SiteShell } from './SiteShell';

/* -------------------------------------------------------------------------- */
/* 1. BASIC ONE-PAGE WEBSITE: Verbena Bakehouse                               */
/* -------------------------------------------------------------------------- */
function OnePageBakerySite({ spec }: { spec: TaskExampleSpec }) {
  const [menuTab, setMenuTab] = useState<'all' | 'loaves' | 'drinks' | 'combos'>('all');
  const [pickupOrder, setPickupOrder] = useState<string[]>([
    'Country Sourdough Loaf',
  ]);
  const [customerPhone, setCustomerPhone] = useState('');
  const [reservedMsg, setReservedMsg] = useState('');

  const items = [
    { name: 'Country Sourdough Loaf', cat: 'loaves', price: 240, note: '36-hour natural ferment, crisp blistered crust' },
    { name: 'Cardamom Morning Bun', cat: 'loaves', price: 110, note: 'Baked fresh at 7:00 AM with brown butter glaze' },
    { name: 'Single-Origin Filter Pour', cat: 'drinks', price: 140, note: 'Chikmagalur Estate light-medium roast' },
    { name: 'Iced Jaggery Cold Brew', cat: 'drinks', price: 165, note: '18-hour cold steep, balanced caramel notes' },
    { name: 'Morning Pair Box', cat: 'combos', price: 320, note: '1 Sourdough Boule + 2 Cardamom Buns' },
    { name: 'Weekend Brunch Crate', cat: 'combos', price: 540, note: '2 Loaves + 2 Croissants + House Jam' },
  ];

  const visible =
    menuTab === 'all' ? items : items.filter((item) => item.cat === menuTab);

  const handleReserve = (e: FormEvent) => {
    e.preventDefault();
    if (!customerPhone.trim()) return;
    setReservedMsg(
      `Reserved ${pickupOrder.length || 1} item(s) for pickup. Confirmation queued for ${customerPhone}.`,
    );
    setCustomerPhone('');
  };

  return (
    <SiteShell
      spec={spec}
      onPrimaryAction={() =>
        document
          .getElementById('verbena-reserve')
          ?.scrollIntoView({ behavior: 'smooth' })
      }
    >
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold">
              Today’s Bakehouse Menu
            </h2>
            <p className="text-sm text-[#5F5347]">
              Tap items to include them in your quick pickup request below.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#1F1812]/12 bg-white p-1">
            {(
              [
                ['all', 'All'],
                ['loaves', 'Bread & Pastry'],
                ['drinks', 'Coffee'],
                ['combos', 'Morning Boxes'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMenuTab(key)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  menuTab === key
                    ? 'bg-[#2D4A36] text-[#FAF5EC]'
                    : 'text-[#5F5347] hover:text-[#1F1812]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => {
            const added = pickupOrder.includes(item.name);
            return (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-xl border border-[#1F1812]/12 bg-white p-5"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold">
                      {item.name}
                    </h3>
                    <span className="font-mono text-sm font-semibold text-[#2D4A36] tabular-nums">
                      ₹{item.price}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5F5347]">
                    {item.note}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setPickupOrder((prev) =>
                      prev.includes(item.name)
                        ? prev.filter((x) => x !== item.name)
                        : [...prev, item.name],
                    )
                  }
                  className={`mt-4 w-full rounded-lg py-2 text-xs font-semibold transition-colors ${
                    added
                      ? 'bg-[#2D4A36] text-[#FAF5EC]'
                      : 'border border-[#1F1812]/15 bg-[#FAF5EC] text-[#1F1812] hover:border-[#2D4A36]'
                  }`}
                >
                  {added ? 'Added to Pickup List' : '+ Add to Pickup'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="verbena-reserve"
        className="grid grid-cols-1 gap-6 rounded-xl border border-[#1F1812]/12 bg-white p-6 md:grid-cols-12"
      >
        <div className="space-y-2 md:col-span-6">
          <p className="text-xs font-semibold text-[#2D4A36]">
            Visit &amp; Pickup Desk
          </p>
          <h3 className="font-display text-2xl font-semibold">
            Hold a fresh batch before selling out
          </h3>
          <p className="text-sm text-[#5F5347]">
            Selected for pickup:{' '}
            <strong className="text-[#1F1812]">
              {pickupOrder.length > 0 ? pickupOrder.join(', ') : 'None yet'}
            </strong>
          </p>
          <div className="flex items-center gap-2 pt-2 text-xs text-[#5F5347]">
            <MapPin className="h-4 w-4 text-[#2D4A36]" aria-hidden="true" />
            <span>14 Cedar Lane, Indiranagar · 100m from Metro Pillar 42</span>
          </div>
        </div>

        <form onSubmit={handleReserve} className="space-y-3 md:col-span-6">
          <label
            htmlFor="verbena-phone"
            className="block text-xs font-medium text-[#1F1812]"
          >
            Your Phone / WhatsApp Number
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="verbena-phone"
              type="text"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="flex-1 rounded-lg border border-[#1F1812]/20 bg-[#FAF5EC] px-3.5 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#2D4A36] px-5 py-2.5 text-xs font-semibold text-[#FAF5EC] whitespace-nowrap"
            >
              Hold My Order
            </button>
          </div>
          {reservedMsg && (
            <p className="text-xs font-medium text-[#2D4A36]">{reservedMsg}</p>
          )}
        </form>
      </section>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. PERSONAL PORTFOLIO WEBSITE: Aarav Mehta                                 */
/* -------------------------------------------------------------------------- */
function PortfolioSite({ spec }: { spec: TaskExampleSpec }) {
  const [filter, setFilter] = useState<'all' | 'web' | 'brand' | 'ui'>('all');
  const [selectedProject, setSelectedProject] = useState('Kestrel Ledger UI');

  const projects = [
    {
      title: 'Kestrel Ledger UI',
      cat: 'ui',
      year: '2026',
      impact: '-42% invoice creation time for 600+ clinics',
      summary: 'Redesigned multi-branch medical billing console and keyboard-first entry workflows.',
    },
    {
      title: 'Terracotta Roasters Storefront',
      cat: 'web',
      year: '2025',
      impact: '+64% mobile checkout completion',
      summary: 'Lightweight static storefront with custom grind selector and WhatsApp subscription flow.',
    },
    {
      title: 'Monolith Civic Archive',
      cat: 'brand',
      year: '2025',
      impact: 'Featured in Typography Annual',
      summary: 'Editorial visual identity and searchable architectural catalogue for urban history.',
    },
    {
      title: 'PulseGrid Study Companion',
      cat: 'web',
      year: '2026',
      impact: '12,000+ weekly study sessions',
      summary: 'Distraction-free exam timetable and active-recall web app built with accessible controls.',
    },
  ];

  const filtered =
    filter === 'all' ? projects : projects.filter((p) => p.cat === filter);

  return (
    <SiteShell
      spec={spec}
      onPrimaryAction={() =>
        document
          .getElementById('aarav-experience')
          ?.scrollIntoView({ behavior: 'smooth' })
      }
    >
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold text-[#F3F1EC]">
            Selected Case Studies
          </h2>
          <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#F3F1EC]/12 bg-[#1D2227] p-1">
            {(
              [
                ['all', 'All Work'],
                ['web', 'Web Builds'],
                ['ui', 'Product UI'],
                ['brand', 'Identity'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setFilter(k)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === k
                    ? 'bg-[#E0A458] text-[#14171A] font-semibold'
                    : 'text-[#A3ACB5] hover:text-[#F3F1EC]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((proj) => {
            const active = selectedProject === proj.title;
            return (
              <button
                key={proj.title}
                type="button"
                onClick={() => setSelectedProject(proj.title)}
                className={`rounded-xl border p-6 text-left transition-colors ${
                  active
                    ? 'border-[#E0A458] bg-[#1D2227]'
                    : 'border-[#F3F1EC]/12 bg-[#181C20] hover:border-[#F3F1EC]/30'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-[#E0A458]">
                  <span>{proj.impact}</span>
                  <span className="font-mono text-[#A3ACB5]">{proj.year}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#F3F1EC]">
                  {proj.title}
                </h3>
                <p className="mt-2 text-sm text-[#A3ACB5]">{proj.summary}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section
        id="aarav-experience"
        className="rounded-xl border border-[#F3F1EC]/12 bg-[#1D2227] p-6"
      >
        <p className="text-xs font-semibold text-[#E0A458]">
          Active Case Study Focus: {selectedProject}
        </p>
        <div className="mt-4 divide-y divide-[#F3F1EC]/10">
          {[
            ['2024 – Present', 'Senior Product Designer · Independent Practice', '14 websites & SaaS tools shipped'],
            ['2022 – 2024', 'Lead UI Engineer · FinStack Labs', 'Built design system used across 9 squads'],
            ['2020 – 2022', 'Front-End Developer · BrightLeaf Agency', 'Delivered 25+ responsive client launches'],
          ].map(([period, role, note]) => (
            <div
              key={role}
              className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium text-[#F3F1EC]">{role}</p>
                <p className="text-xs text-[#A3ACB5]">{note}</p>
              </div>
              <span className="font-mono text-xs text-[#E0A458]">{period}</span>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. MULTI-PAGE WEBSITE: Northwood Interiors (Real 5-Page Tab Switcher)      */
/* -------------------------------------------------------------------------- */
function MultiPageArchitectureSite({ spec }: { spec: TaskExampleSpec }) {
  const [page, setPage] = useState<'Home' | 'Services' | 'Projects' | 'FAQ' | 'Contact'>('Home');
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [visitSent, setVisitSent] = useState(false);

  const faqs = [
    [
      'How long does a full 3BHK interior project take?',
      'Most turnkey residential projects complete within 8–10 weeks from final timber and stone sign-off.',
    ],
    [
      'Do you handle custom cabinetry and lighting together?',
      'Yes — our workshop builds modular and solid-wood joinery alongside electrical & acoustic planning.',
    ],
    [
      'Can we request a phase-by-phase budget breakdown?',
      'Every consultation includes a room-by-room bill of quantities with transparent material grades.',
    ],
  ];

  return (
    <SiteShell
      spec={spec}
      activeNav={page}
      onSelectNav={(label) =>
        setPage(label as 'Home' | 'Services' | 'Projects' | 'FAQ' | 'Contact')
      }
      onPrimaryAction={() => setPage('Contact')}
      compactChrome={page !== 'Home'}
    >
      {/* Clear Multi-Page Bar for Mobile & Desktop Visibility */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1C1612]/12 bg-[#FFFDF9] px-4 py-3">
        <span className="text-xs font-medium text-[#5D5248]">
          Active Page View:{' '}
          <strong className="text-[#1E3A2F]">{page} Page</strong>
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(['Home', 'Services', 'Projects', 'FAQ', 'Contact'] as const).map(
            (tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setPage(tab)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  page === tab
                    ? 'bg-[#1E3A2F] text-[#F4EFE6]'
                    : 'bg-[#F4EFE6] text-[#1C1612] hover:bg-[#E7DFD1]'
                }`}
              >
                {tab}
              </button>
            ),
          )}
        </div>
      </div>

      {page === 'Home' && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            ['01. Residential Architecture', 'Natural daylight planning, stone flooring & passive cooling.', 'Services'],
            ['02. Custom Timber Joinery', 'Solid teak and walnut kitchens crafted in our own millwork shop.', 'Projects'],
            ['03. Transparent Quotations', 'Clear room-by-room estimates with zero hidden contractor markups.', 'FAQ'],
          ].map(([title, copy, target]) => (
            <div
              key={title}
              className="flex flex-col justify-between rounded-xl border border-[#1C1612]/12 bg-[#FFFDF9] p-6"
            >
              <div>
                <h3 className="font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-[#5D5248]">{copy}</p>
              </div>
              <button
                type="button"
                onClick={() => setPage(target as 'Services' | 'Projects' | 'FAQ')}
                className="mt-4 text-left text-xs font-semibold text-[#1E3A2F] underline underline-offset-4"
              >
                Open {target} Page
              </button>
            </div>
          ))}
        </div>
      )}

      {page === 'Services' && (
        <section className="rounded-xl border border-[#1C1612]/12 bg-[#FFFDF9] p-6 space-y-4">
          <h2 className="font-display text-2xl font-semibold">
            Architectural &amp; Turnkey Services
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              ['Turnkey Home Interiors', 'Space layout, false ceilings, bespoke wardrobes & lighting.', '₹1,450 / sq ft'],
              ['Modular Timber Kitchens', 'Marine-ply carcass with natural veneer and soft-close brass hardware.', '₹2.8L onwards'],
              ['Boutique Studio Spaces', 'Acoustic panelling, reception desks & gallery shelving.', 'Custom Quote'],
              ['Architectural Renovation', 'Structural wall opens, terrace decks & courtyard stonework.', '8–12 Weeks'],
            ].map(([name, desc, rate]) => (
              <div
                key={name}
                className="rounded-lg border border-[#1C1612]/10 bg-[#F4EFE6] p-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold">{name}</h3>
                  <span className="font-mono text-xs font-semibold text-[#1E3A2F]">
                    {rate}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#5D5248]">{desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {page === 'Projects' && (
        <section className="rounded-xl border border-[#1C1612]/12 bg-[#FFFDF9] p-6 space-y-4">
          <h2 className="font-display text-2xl font-semibold">
            Completed Project Archive
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              ['The Courtyard House', 'Jayanagar · 3,400 sq ft', 'Burmese teak louvers & hand-troweled lime walls'],
              ['Banyan Loft Library', 'Koramangala · 1,850 sq ft', 'Floor-to-ceiling oak bookshelves & reading nook'],
              ['Vana Wellness Studio', 'Sadashivanagar · 2,100 sq ft', 'Calm bamboo slats & warm indirect cove lighting'],
            ].map(([title, meta, detail]) => (
              <div
                key={title}
                className="rounded-lg border border-[#1C1612]/10 bg-[#F4EFE6] p-5"
              >
                <p className="font-mono text-xs text-[#1E3A2F]">{meta}</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold">
                  {title}
                </h3>
                <p className="mt-2 text-xs text-[#5D5248]">{detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {page === 'FAQ' && (
        <section className="rounded-xl border border-[#1C1612]/12 bg-[#FFFDF9] p-6 space-y-3">
          <h2 className="font-display text-2xl font-semibold">
            Frequently Asked Questions
          </h2>
          {faqs.map(([q, a], idx) => (
            <div
              key={q}
              className="rounded-lg border border-[#1C1612]/12 bg-[#F4EFE6]"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(idx)}
                className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-semibold"
              >
                <span>{q}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <p className="border-t border-[#1C1612]/10 px-4 py-3 text-xs leading-relaxed text-[#5D5248]">
                  {a}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {page === 'Contact' && (
        <section className="rounded-xl border border-[#1C1612]/12 bg-[#FFFDF9] p-6">
          <h2 className="font-display text-2xl font-semibold">
            Schedule a Site Walkthrough
          </h2>
          <p className="mt-1 text-sm text-[#5D5248]">
            Share your floorplan size and city—our lead architect replies within 24 hours.
          </p>
          {visitSent ? (
            <div className="mt-4 rounded-lg border border-[#1E3A2F]/30 bg-[#E9F1EC] p-4 text-sm text-[#1E3A2F]">
              Site consultation request recorded! You can switch back to Home or Services above.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setVisitSent(true);
              }}
              className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              <input
                type="text"
                required
                placeholder="Your Full Name"
                className="rounded-lg border border-[#1C1612]/20 bg-[#F4EFE6] px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Property Area (e.g. 2,200 sq ft)"
                className="rounded-lg border border-[#1C1612]/20 bg-[#F4EFE6] px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="sm:col-span-2 rounded-lg bg-[#1E3A2F] py-2.5 text-xs font-semibold text-[#F4EFE6]"
              >
                Request Architectural Site Visit
              </button>
            </form>
          )}
        </section>
      )}
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. WEBSITE CUSTOMIZATION: Solace Dental Care (Before vs After Upgrade)     */
/* -------------------------------------------------------------------------- */
function CustomizationCompareSite({ spec }: { spec: TaskExampleSpec }) {
  const [edition, setEdition] = useState<'after' | 'before'>('after');

  return (
    <SiteShell
      spec={spec}
      onPrimaryAction={() =>
        setEdition((prev) => (prev === 'after' ? 'before' : 'after'))
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#102320]/15 bg-white p-4">
        <div>
          <p className="text-xs font-semibold text-[#125B50]">
            Interactive Customization Comparison
          </p>
          <p className="text-xs text-[#48635E]">
            Toggle between the client’s old crowded layout and the upgraded CodeNest customization.
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-[#102320]/15 bg-[#F2F7F5] p-1">
          <button
            type="button"
            onClick={() => setEdition('before')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              edition === 'before'
                ? 'bg-[#8F2D22] text-white'
                : 'text-[#48635E]'
            }`}
          >
            Before Upgrade (Old)
          </button>
          <button
            type="button"
            onClick={() => setEdition('after')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
              edition === 'after'
                ? 'bg-[#125B50] text-white'
                : 'text-[#48635E]'
            }`}
          >
            After CodeNest Polish
          </button>
        </div>
      </div>

      {edition === 'before' ? (
        <div className="rounded-xl border-2 border-dashed border-[#8F2D22]/40 bg-[#ECECEC] p-4 font-sans text-[#333333]">
          <p className="text-xs font-bold text-[#8F2D22] uppercase">
            Old Site Issues: Cramped table · Tiny unreadable fonts · Broken CTA button
          </p>
          <div className="mt-3 flex flex-wrap gap-1 text-[10px] underline">
            <span>Home</span>
            <span>AboutUs</span>
            <span>DentalServices</span>
            <span>Gallery1</span>
            <span>Gallery2</span>
            <span>ContactUsPageNew</span>
          </div>
          <p className="mt-3 text-[11px] leading-tight">
            Welcome to Solace Dental. Call us maybe between 10am and 6pm. Checkup ₹300, Cleaning ₹600, Scaling ₹900, Braces Call for quote.
          </p>
          <button
            type="button"
            onClick={() => setEdition('after')}
            className="mt-4 rounded bg-[#125B50] px-4 py-2 text-xs font-semibold text-white"
          >
            Click to Apply CodeNest ₹99+ Customization
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ['Routine Dental Exam', 'Digital X-ray + full enamel checkup with senior dentist.', '₹350'],
            ['Ultrasonic Scaling & Polish', 'Pain-free tartar removal & stain polish in 30 minutes.', '₹750'],
            ['Clear Aligners Consultation', '3D scan preview & transparent installment plan.', '₹499'],
          ].map(([treatment, detail, fee]) => (
            <div
              key={treatment}
              className="flex flex-col justify-between rounded-xl border border-[#102320]/12 bg-white p-5"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[#102320]">
                    {treatment}
                  </h3>
                  <span className="font-mono text-sm font-semibold text-[#125B50] tabular-nums">
                    {fee}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#48635E]">
                  {detail}
                </p>
              </div>
              <p className="mt-4 text-xs font-semibold text-[#125B50]">
                ✓ High-contrast pricing card + direct booking button added
              </p>
            </div>
          ))}
        </div>
      )}
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. BOOKING & APPOINTMENT WEBSITE: Banyan Physio & Wellness                 */
/* -------------------------------------------------------------------------- */
function BookingClinicSite({ spec }: { spec: TaskExampleSpec }) {
  const [treatment, setTreatment] = useState('Sports Physio Session (₹450)');
  const [selectedDay, setSelectedDay] = useState('Tomorrow · Sat');
  const [selectedSlot, setSelectedSlot] = useState('11:00 AM');
  const [patientName, setPatientName] = useState('');
  const [bookingCode, setBookingCode] = useState('');

  const handleConfirm = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = patientName.trim() || 'Guest Patient';
    setBookingCode(
      `#BW-${Math.floor(2040 + (cleanName.length * 17) % 800)} · ${cleanName} (${selectedDay}, ${selectedSlot})`,
    );
  };

  return (
    <SiteShell
      spec={spec}
      onPrimaryAction={() =>
        document
          .getElementById('banyan-book-engine')
          ?.scrollIntoView({ behavior: 'smooth' })
      }
    >
      <section
        id="banyan-book-engine"
        className="grid grid-cols-1 gap-6 rounded-xl border border-[#13241B]/12 bg-white p-6 lg:grid-cols-12"
      >
        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-display text-2xl font-semibold text-[#13241B]">
            1. Choose Treatment &amp; Time Slot
          </h2>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {[
              'Sports Physio Session (₹450)',
              'Posture & Spine Audit (₹350)',
              'Deep Tissue Recovery (₹600)',
            ].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setTreatment(option)}
                className={`rounded-lg border p-3 text-left text-xs font-medium transition-colors ${
                  treatment === option
                    ? 'border-[#1F4D3A] bg-[#1F4D3A] text-white'
                    : 'border-[#13241B]/15 bg-[#EEF3EE] text-[#13241B]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {['Today · Fri', 'Tomorrow · Sat', 'Mon · Morning'].map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                  selectedDay === day
                    ? 'border-[#1F4D3A] bg-[#E3EDE7] text-[#1F4D3A] font-semibold'
                    : 'border-[#13241B]/12 text-[#4A5F52]'
                }`}
              >
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{day}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {['09:30 AM', '11:00 AM', '03:00 PM', '05:30 PM'].map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedSlot(slot)}
                className={`rounded-lg border py-2.5 text-xs font-mono font-medium transition-colors ${
                  selectedSlot === slot
                    ? 'border-[#1F4D3A] bg-[#1F4D3A] text-white'
                    : 'border-[#13241B]/15 bg-white text-[#13241B] hover:border-[#1F4D3A]'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleConfirm}
          className="flex flex-col justify-between rounded-xl border border-[#13241B]/12 bg-[#EEF3EE] p-5 lg:col-span-5"
        >
          <div className="space-y-3">
            <h3 className="font-display text-lg font-semibold text-[#13241B]">
              2. Confirm Your Slot
            </h3>
            <p className="text-xs text-[#4A5F52]">
              {treatment} · {selectedDay} at {selectedSlot}
            </p>
            <div>
              <label
                htmlFor="banyan-patient-name"
                className="block text-xs font-medium text-[#13241B]"
              >
                Patient Full Name
              </label>
              <input
                id="banyan-patient-name"
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Enter full name"
                className="mt-1 w-full rounded-lg border border-[#13241B]/20 bg-white px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            <button
              type="submit"
              className="w-full rounded-lg bg-[#1F4D3A] py-2.5 text-xs font-semibold text-white hover:opacity-95"
            >
              Generate Confirmed Slot Pass
            </button>
            {bookingCode && (
              <div className="flex items-start gap-2 rounded-lg border border-[#1F4D3A]/30 bg-white p-3 text-xs text-[#1F4D3A]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Confirmed {bookingCode}</span>
              </div>
            )}
          </div>
        </form>
      </section>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. E-COMMERCE STOREFRONT: Kora Craft & Brass                               */
/* -------------------------------------------------------------------------- */
function EcommerceStoreSite({ spec }: { spec: TaskExampleSpec }) {
  const products = [
    { id: 'vase', name: 'Hammered Brass Bud Vase', cat: 'Brassware', price: 649, tag: 'In Stock' },
    { id: 'runner', name: 'Handloom Indigo Table Runner', cat: 'Textiles', price: 499, tag: 'Artisan Pick' },
    { id: 'tea', name: 'Stoneware Chai Cup Pair', cat: 'Ceramics', price: 549, tag: 'Kiln Baked' },
    { id: 'tray', name: 'Moradabad Engraved Serving Tray', cat: 'Brassware', price: 899, tag: 'Bestseller' },
    { id: 'cushion', name: 'Block-Print Cotton Cushion Cover', cat: 'Textiles', price: 379, tag: 'Set of 2' },
    { id: 'pitcher', name: 'Matte Terracotta Water Pitcher', cat: 'Ceramics', price: 720, tag: '1.5 Litre' },
  ];

  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState<Record<string, number>>({ vase: 1 });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const visibleProducts = products.filter((p) => {
    const matchesCat = category === 'All' || p.cat === category;
    const matchesQuery =
      !query.trim() ||
      p.name.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCat && matchesQuery;
  });

  const cartEntries = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const prod = products.find((p) => p.id === id)!;
      return { ...prod, qty };
    });

  const totalItems = cartEntries.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartEntries.reduce(
    (sum, item) => sum + item.qty * item.price,
    0,
  );

  const updateQty = (id: string, delta: number) => {
    setOrderPlaced(false);
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  return (
    <SiteShell
      spec={spec}
      onSelectNav={(label) => {
        if (['Brassware', 'Textiles', 'Ceramics'].includes(label)) {
          setCategory(label);
        } else if (label === 'Shop All') {
          setCategory('All');
        } else if (label === 'Cart') {
          document
            .getElementById('kora-cart-panel')
            ?.scrollIntoView({ behavior: 'smooth' });
        }
      }}
      onPrimaryAction={() =>
        document
          .getElementById('kora-catalog')
          ?.scrollIntoView({ behavior: 'smooth' })
      }
      headerRightExtra={
        <button
          type="button"
          onClick={() =>
            document
              .getElementById('kora-cart-panel')
              ?.scrollIntoView({ behavior: 'smooth' })
          }
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#231710]/15 bg-[#F8F2E8] px-3 py-2 text-xs font-semibold text-[#231710]"
        >
          <ShoppingBag className="h-3.5 w-3.5 text-[#7A3E20]" />
          <span className="tabular-nums">Cart ({totalItems})</span>
        </button>
      }
    >
      <section id="kora-catalog" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#231710]/12 bg-white p-1">
              {['All', 'Brassware', 'Textiles', 'Ceramics'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                    category === cat
                      ? 'bg-[#7A3E20] text-white'
                      : 'text-[#665347] hover:text-[#231710]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-60">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#665347]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                aria-label="Search store catalog"
                className="w-full rounded-lg border border-[#231710]/15 bg-white pl-8 pr-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {visibleProducts.map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between rounded-xl border border-[#231710]/12 bg-white p-5"
              >
                <div>
                  <p className="text-[11px] font-medium text-[#7A3E20]">
                    {product.cat} · {product.tag}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#231710]">
                    {product.name}
                  </h3>
                  <p className="mt-2 font-mono text-base font-semibold text-[#7A3E20] tabular-nums">
                    ₹{product.price}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => updateQty(product.id, 1)}
                  className="mt-4 w-full rounded-lg bg-[#7A3E20] py-2 text-xs font-semibold text-[#FFF9F2] hover:opacity-95"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Live Store Cart Panel */}
        <aside
          id="kora-cart-panel"
          className="h-fit rounded-xl border border-[#231710]/15 bg-white p-5 lg:col-span-4"
        >
          <div className="flex items-center justify-between border-b border-[#231710]/10 pb-3">
            <h3 className="font-display text-lg font-semibold">
              Shopping Bag
            </h3>
            <span className="font-mono text-xs text-[#7A3E20] tabular-nums">
              {totalItems} item(s)
            </span>
          </div>

          {cartEntries.length === 0 ? (
            <p className="py-6 text-center text-xs text-[#665347]">
              Your shopping bag is empty. Add items from the catalog.
            </p>
          ) : (
            <div className="mt-3 divide-y divide-[#231710]/10">
              {cartEntries.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-2 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#231710]">
                      {item.name}
                    </p>
                    <p className="font-mono text-xs text-[#665347] tabular-nums">
                      ₹{item.price * item.qty}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => updateQty(item.id, -1)}
                      className="rounded border border-[#231710]/15 p-1"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center font-mono text-xs tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => updateQty(item.id, 1)}
                      className="rounded border border-[#231710]/15 p-1"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => updateQty(item.id, -item.qty)}
                      className="ml-1 text-[#7A3E20]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 border-t border-[#231710]/10 pt-3 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[#665347]">Shipping</span>
              <span className="font-mono font-medium text-[#231710]">
                {subtotal >= 999 || subtotal === 0 ? 'Free' : '₹69'}
              </span>
            </div>
            <div className="flex justify-between text-sm font-semibold">
              <span>Order Total</span>
              <span className="font-mono text-[#7A3E20] tabular-nums">
                ₹{subtotal + (subtotal > 0 && subtotal < 999 ? 69 : 0)}
              </span>
            </div>
            <button
              type="button"
              disabled={cartEntries.length === 0}
              onClick={() => setOrderPlaced(true)}
              className="mt-2 w-full rounded-lg bg-[#7A3E20] py-2.5 text-xs font-semibold text-[#FFF9F2] disabled:opacity-40"
            >
              Confirm Sample Order
            </button>
            {orderPlaced && (
              <p className="text-xs font-medium text-[#2D4A36]">
                Order summary prepared for WhatsApp checkout!
              </p>
            )}
          </div>
        </aside>
      </section>
    </SiteShell>
  );
}

export function WebsitePackageExample({ spec }: { spec: TaskExampleSpec }) {
  switch (spec.packageId) {
    case 'web-onepage':
      return <OnePageBakerySite spec={spec} />;
    case 'web-portfolio':
      return <PortfolioSite spec={spec} />;
    case 'web-multipage':
      return <MultiPageArchitectureSite spec={spec} />;
    case 'web-custom':
      return <CustomizationCompareSite spec={spec} />;
    case 'web-booking':
      return <BookingClinicSite spec={spec} />;
    case 'web-ecommerce':
    default:
      return <EcommerceStoreSite spec={spec} />;
  }
}
