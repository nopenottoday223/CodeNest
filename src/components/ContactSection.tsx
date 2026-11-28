import {
  CheckCircle2,
  Copy,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  CODENEST_CONTACT,
  SERVICE_CATEGORIES,
  VALUE_COMMITMENTS,
} from '../data/catalog';
import {
  buildWhatsAppUrl,
  findPackageById,
  validateContactForm,
  type ContactFormErrors,
} from '../utils/booking';

interface ContactSectionProps {
  selectedPackageId: string;
  onSelectPackage: (packageId: string) => void;
}

interface SubmittedInquiry {
  referenceCode: string;
  name: string;
  contactInfo: string;
  packageName: string;
  priceDisplay: string;
  projectDetails: string;
  whatsappUrl: string;
}

export function ContactSection({
  selectedPackageId,
  onSelectPackage,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [packageId, setPackageId] = useState(selectedPackageId);
  const [projectDetails, setProjectDetails] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPackageId(selectedPackageId);
  }, [selectedPackageId]);

  const activePackage = findPackageById(SERVICE_CATEGORIES, packageId);

  const directWhatsAppUrl = buildWhatsAppUrl(CODENEST_CONTACT.whatsappDigits, {
    packageName: activePackage?.name,
    priceDisplay: activePackage?.priceDisplay,
    senderName: name,
    contactInfo,
    projectDetails,
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateContactForm({
      name,
      contactInfo,
      packageId,
      projectDetails,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const pkg = findPackageById(SERVICE_CATEGORIES, packageId);
    const refNumber = `CN-${Math.floor(1000 + Math.random() * 9000)}`;

    const inquiry: SubmittedInquiry = {
      referenceCode: refNumber,
      name: name.trim(),
      contactInfo: contactInfo.trim(),
      packageName: pkg?.name ?? 'Custom Project',
      priceDisplay: pkg?.priceDisplay ?? 'Custom quote',
      projectDetails: projectDetails.trim(),
      whatsappUrl: buildWhatsAppUrl(CODENEST_CONTACT.whatsappDigits, {
        packageName: pkg?.name,
        priceDisplay: pkg?.priceDisplay,
        senderName: name.trim(),
        contactInfo: contactInfo.trim(),
        projectDetails: projectDetails.trim(),
      }),
    };

    // Submit to Netlify Forms only when deployed on a hosted domain (avoids 404 in local Vite dev)
    const isLocalHost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1');

    if (!isLocalHost) {
      try {
        const formBody = new URLSearchParams({
          'form-name': 'contact',
          name: inquiry.name,
          contactInfo: inquiry.contactInfo,
          package: `${inquiry.packageName} (${inquiry.priceDisplay})`,
          projectDetails: inquiry.projectDetails,
        }).toString();

        void fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: formBody,
        }).catch(() => undefined);
      } catch {
        // Ignore network errors on static hosts without form endpoints
      }
    }

    setSubmitted(inquiry);
  };

  const handleCopyBrief = async () => {
    if (!submitted) return;
    const summaryText = `CodeNest Inquiry (${submitted.referenceCode})\nName: ${submitted.name}\nContact: ${submitted.contactInfo}\nPackage: ${submitted.packageName} (${submitted.priceDisplay})\nDetails: ${submitted.projectDetails}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setName('');
    setContactInfo('');
    setProjectDetails('');
    setErrors({});
    setCopied(false);
  };

  return (
    <section
      id="contact"
      className="bg-[#112119] border-b border-[#E8DEC9]/12 py-16 lg:py-20 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Phone/WhatsApp & Active Package Summary */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#D9A44E]">
                Direct Contact · {CODENEST_CONTACT.whatsappDisplayNote}
              </p>
              <h2
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Start your project today
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#E8DEC9]/80">
                Message directly on WhatsApp, call the studio line, or send your
                requirements using the form. You will get a clear scope and
                timeline right away.
              </p>
            </div>

            {/* Direct Phone & WhatsApp Card */}
            <div className="rounded-xl border border-[#E8DEC9]/15 bg-[#2A1D16] p-5">
              <p className="text-xs font-medium text-[#BFB4A3]">
                Call or WhatsApp Directly
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#F5EFE6] tabular-nums">
                {CODENEST_CONTACT.phoneDisplay}
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#D9A44E] px-4 py-2.5 text-sm font-semibold text-[#1A130E] whitespace-nowrap transition-colors hover:bg-[#E5B567]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Now</span>
                </a>
                <a
                  href={CODENEST_CONTACT.phoneHref}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#E8DEC9]/20 bg-[#1D140F] px-4 py-2.5 text-sm font-medium text-[#F5EFE6] whitespace-nowrap transition-colors hover:border-[#D9A44E]/60"
                >
                  <Phone className="h-4 w-4 text-[#D9A44E] shrink-0" aria-hidden="true" />
                  <span>Call Number</span>
                </a>
              </div>
            </div>

            {/* Value Commitments */}
            <div className="rounded-xl border border-[#E8DEC9]/12 bg-[#162B21] p-5">
              <div className="space-y-4">
                {VALUE_COMMITMENTS.map((item) => (
                  <div key={item.id} className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#7BAE7F]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#F5EFE6]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#E8DEC9]/75">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact & Quote Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E8DEC9]/15 bg-[#162B21] p-6 sm:p-8">
              {submitted ? (
                <div
                  data-testid="contact-confirmation"
                  className="space-y-5"
                >
                  <div className="flex items-start gap-3 border-b border-[#E8DEC9]/12 pb-4">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#7BAE7F]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-mono text-[#7BAE7F]">
                        Inquiry Prepared · {submitted.referenceCode}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#F5EFE6]">
                        Thank you, {submitted.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#E8DEC9]/80">
                        Your inquiry has been formatted. Send it directly via
                        WhatsApp to {CODENEST_CONTACT.phoneDisplay} for the
                        fastest reply.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg border border-[#E8DEC9]/12 bg-[#1D140F] p-4 text-sm space-y-2">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#BFB4A3]">Package</span>
                      <span className="font-medium text-[#F5EFE6] text-right">
                        {submitted.packageName} ({submitted.priceDisplay})
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#BFB4A3]">Reply To</span>
                      <span className="text-[#F5EFE6] text-right">
                        {submitted.contactInfo}
                      </span>
                    </div>
                    <div className="border-t border-[#E8DEC9]/10 pt-2">
                      <span className="block text-xs text-[#BFB4A3]">
                        Project Brief
                      </span>
                      <p className="mt-1 text-sm text-[#E8DEC9]">
                        {submitted.projectDetails}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={submitted.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D9A44E] px-5 py-2.5 text-sm font-semibold text-[#1A130E] whitespace-nowrap hover:bg-[#E5B567]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>
                        Send Brief via WhatsApp ({CODENEST_CONTACT.phoneDisplay})
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E8DEC9]/20 bg-[#2A1D16] px-4 py-2.5 text-sm font-medium text-[#F5EFE6] whitespace-nowrap hover:bg-[#36261D]"
                    >
                      <Copy className="h-4 w-4 text-[#D9A44E]" aria-hidden="true" />
                      <span>{copied ? 'Copied Summary' : 'Copy Summary'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E8DEC9]/15 px-4 py-2.5 text-sm font-medium text-[#E8DEC9]/85 whitespace-nowrap hover:border-[#E8DEC9]/35 hover:text-[#F5EFE6]"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  noValidate
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <input type="hidden" name="form-name" value="contact" />

                  <div className="border-b border-[#E8DEC9]/12 pb-4">
                    <h3 className="font-display text-xl font-semibold text-[#F5EFE6]">
                      Project Inquiry Form
                    </h3>
                    <p className="mt-1 text-xs text-[#E8DEC9]/75">
                      Choose your package and tell us briefly what you want to
                      build.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#E8DEC9]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Aarav Verma"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 w-full rounded-lg border border-[#E8DEC9]/20 bg-[#112119] px-3.5 py-2.5 text-sm text-[#F5EFE6] placeholder:text-[#BFB4A3]/55 focus:border-[#D9A44E] focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          role="alert"
                          className="mt-1.5 text-xs text-[#F3B07C]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-channel"
                        className="block text-xs font-medium text-[#E8DEC9]"
                      >
                        Phone Number or Email
                      </label>
                      <input
                        id="contact-channel"
                        name="contactInfo"
                        type="text"
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder="e.g. +91 98765 43210 or you@email.com"
                        aria-invalid={Boolean(errors.contactInfo)}
                        className="mt-1.5 w-full rounded-lg border border-[#E8DEC9]/20 bg-[#112119] px-3.5 py-2.5 text-sm text-[#F5EFE6] placeholder:text-[#BFB4A3]/55 focus:border-[#D9A44E] focus:outline-none"
                      />
                      {errors.contactInfo && (
                        <p
                          role="alert"
                          className="mt-1.5 text-xs text-[#F3B07C]"
                        >
                          {errors.contactInfo}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-package"
                      className="block text-xs font-medium text-[#E8DEC9]"
                    >
                      Select Service Package
                    </label>
                    <select
                      id="contact-package"
                      name="packageId"
                      value={packageId}
                      onChange={(e) => {
                        setPackageId(e.target.value);
                        onSelectPackage(e.target.value);
                      }}
                      aria-invalid={Boolean(errors.packageId)}
                      className="mt-1.5 w-full rounded-lg border border-[#E8DEC9]/20 bg-[#112119] px-3.5 py-2.5 text-sm text-[#F5EFE6] focus:border-[#D9A44E] focus:outline-none"
                    >
                      {SERVICE_CATEGORIES.map((category) => (
                        <optgroup key={category.id} label={category.title}>
                          {category.packages.map((pkg) => (
                            <option key={pkg.id} value={pkg.id}>
                              {pkg.name} — Starting at {pkg.priceDisplay}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    {errors.packageId && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F3B07C]">
                        {errors.packageId}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-xs font-medium text-[#E8DEC9]"
                    >
                      Project Details &amp; Goals
                    </label>
                    <textarea
                      id="contact-details"
                      name="projectDetails"
                      rows={4}
                      value={projectDetails}
                      onChange={(e) => setProjectDetails(e.target.value)}
                      placeholder="Describe the pages, features, or timeline you have in mind..."
                      aria-invalid={Boolean(errors.projectDetails)}
                      className="mt-1.5 w-full rounded-lg border border-[#E8DEC9]/20 bg-[#112119] px-3.5 py-2.5 text-sm text-[#F5EFE6] placeholder:text-[#BFB4A3]/55 focus:border-[#D9A44E] focus:outline-none"
                    />
                    {errors.projectDetails && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F3B07C]">
                        {errors.projectDetails}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#BFB4A3]">
                      Selected:{' '}
                      <span className="font-medium text-[#F5EFE6]">
                        {activePackage?.name}
                      </span>{' '}
                      <span className="font-mono text-[#D9A44E] tabular-nums">
                        ({activePackage?.priceDisplay})
                      </span>
                    </p>

                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#D9A44E] px-6 py-2.5 text-sm font-semibold text-[#1A130E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5B567] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5EFE6]"
                    >
                      <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Submit Project Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
