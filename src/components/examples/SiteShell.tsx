import type { ReactNode } from 'react';
import type { TaskExampleSpec } from '../../data/examples';

interface SiteShellProps {
  spec: TaskExampleSpec;
  activeNav?: string;
  onSelectNav?: (label: string) => void;
  onPrimaryAction?: () => void;
  headerRightExtra?: ReactNode;
  children: ReactNode;
  compactChrome?: boolean;
}

export function SiteShell({
  spec,
  activeNav,
  onSelectNav,
  onPrimaryAction,
  headerRightExtra,
  children,
  compactChrome = false,
}: SiteShellProps) {
  const { theme } = spec;

  return (
    <div
      style={{
        backgroundColor: theme.bg,
        color: theme.text,
      }}
      className="min-h-[calc(100vh-3.5rem)] w-full transition-colors duration-200"
    >
      {/* Authentic Full-Bleed Client Website Top Navigation */}
      <header
        style={{
          backgroundColor: theme.surface,
          borderColor: theme.border,
        }}
        className="border-b"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap">
              {spec.brandName}
            </span>
          </div>

          <nav
            aria-label={`${spec.brandName} navigation`}
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {spec.navLinks.map((label) => {
              const isActive = activeNav === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => onSelectNav?.(label)}
                  style={{
                    color: isActive ? theme.accent : theme.muted,
                  }}
                  className="whitespace-nowrap transition-opacity hover:opacity-80"
                >
                  <span
                    className={
                      isActive ? 'underline underline-offset-4 font-semibold' : ''
                    }
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {headerRightExtra}
            <button
              type="button"
              onClick={onPrimaryAction}
              style={{
                backgroundColor: theme.accent,
                color: theme.accentText,
              }}
              className="min-h-[38px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
            >
              {spec.primaryCta}
            </button>
          </div>
        </div>
      </header>

      {/* Authentic Website Hero Band */}
      {!compactChrome && (
        <section
          style={{ borderColor: theme.border }}
          className="border-b py-12 sm:py-14"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p
                style={{ color: theme.accent }}
                className="text-xs font-semibold tracking-wide"
              >
                {spec.domainSlug} · {spec.tagline}
              </p>
              <h1
                className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.55rem] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {spec.heroTitle}
              </h1>
              <p
                style={{ color: theme.muted }}
                className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed"
              >
                {spec.heroSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 lg:col-span-5">
              {spec.highlightMetrics.map((metric) => (
                <div
                  key={metric.label}
                  style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                  }}
                  className="min-w-0 rounded-lg border p-3.5"
                >
                  <p
                    style={{ color: theme.accent }}
                    className="font-mono text-base sm:text-lg font-semibold leading-tight tabular-nums"
                  >
                    {metric.value}
                  </p>
                  <p
                    style={{ color: theme.muted }}
                    className="mt-1 text-[11px] leading-tight"
                  >
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Website Interactive Sections */}
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-10">
        {children}

        {/* Customer / User Proof Section */}
        <section
          style={{
            backgroundColor: theme.surface,
            borderColor: theme.border,
          }}
          className="rounded-xl border p-6 sm:p-8"
        >
          <p
            style={{ color: theme.accent }}
            className="text-xs font-semibold tracking-wide"
          >
            Verified Client Feedback
          </p>
          <blockquote className="mt-3 font-display text-xl sm:text-2xl font-medium leading-snug">
            &ldquo;{spec.testimonial.quote}&rdquo;
          </blockquote>
          <p style={{ color: theme.muted }} className="mt-3 text-xs sm:text-sm">
            {spec.testimonial.author} · {spec.testimonial.role}
          </p>
        </section>
      </div>

      {/* Authentic Client Website Footer */}
      <footer
        style={{
          backgroundColor: theme.surface,
          borderColor: theme.border,
        }}
        className="border-t py-8"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="font-display text-base font-semibold">
              {spec.brandName}
            </p>
            <p style={{ color: theme.muted }} className="text-xs mt-0.5">
              {spec.footerNote}
            </p>
          </div>
          <p style={{ color: theme.muted }} className="text-xs font-mono">
            {spec.domainSlug}
          </p>
        </div>
      </footer>
    </div>
  );
}
