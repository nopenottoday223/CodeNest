import { MessageCircle, Scale, X } from 'lucide-react';
import { useEffect } from 'react';
import { CODENEST_CONTACT, STUDIO_LAWS } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/booking';

interface LawsModalProps {
  open: boolean;
  onClose: () => void;
}

export function LawsModal({ open, onClose }: LawsModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const licensingWhatsAppUrl = buildWhatsAppUrl(
    CODENEST_CONTACT.whatsappDigits,
    {
      packageName: 'Publishing License & Royalty Agreement',
      projectDetails:
        'Hello! I want to clarify royalty or commercial publishing licensing for an app built by CodeNest.',
    },
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="laws-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-[#E8DEC9]/20 bg-[#162B21] p-6 text-[#F5EFE6] shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E8DEC9]/12 pb-4">
          <div className="flex items-center gap-2.5">
            <Scale className="h-5 w-5 text-[#D9A44E] shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-[#D9A44E]">
                CodeNest Licensing &amp; Service Terms
              </p>
              <h3
                id="laws-modal-title"
                className="font-display text-2xl font-semibold text-[#F5EFE6]"
              >
                Publishing Laws &amp; Royalties
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close publishing laws and royalties"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8DEC9]/15 bg-[#2A1D16] text-[#F5EFE6] transition-colors hover:bg-[#36261D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9A44E]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 max-h-[60vh] space-y-3 overflow-y-auto pr-1">
          {STUDIO_LAWS.map((law, idx) => (
            <div
              key={law.id}
              className={`rounded-lg border p-4 ${
                idx === 0
                  ? 'border-[#D9A44E]/45 bg-[#2A1D16]'
                  : 'border-[#E8DEC9]/12 bg-[#1D140F]'
              }`}
            >
              <p className="text-sm font-semibold text-[#F5EFE6]">
                <span className="mr-2 font-mono text-xs text-[#D9A44E]">
                  {law.index}.
                </span>
                {law.title}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#E8DEC9]/80">
                {law.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8DEC9]/12 pt-4">
          <p className="text-xs text-[#BFB4A3]">
            Contact before public app release to finalize royalties or buyout terms.
          </p>
          <a
            href={licensingWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D9A44E] px-4 py-2 text-xs font-semibold text-[#1A130E] whitespace-nowrap hover:bg-[#E5B567]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Discuss Licensing ({CODENEST_CONTACT.phoneDisplay})</span>
          </a>
        </div>
      </div>
    </div>
  );
}
