import { useEffect, useState } from 'react';
import { ArrowUpRight, Expand, MapPin, X } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLIENT_COMMISSIONS,
  type ClientCommission,
  type MediaPlate,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ClientModalProps {
  initialClientId: string | null;
  isLightboxOpen: boolean;
  onClose: () => void;
  onOpenLightbox: (plates: MediaPlate[], index: number) => void;
}

export function ClientModal({
  initialClientId,
  isLightboxOpen,
  onClose,
  onOpenLightbox,
}: ClientModalProps) {
  const [activeClientId, setActiveClientId] = useState<string>(
    initialClientId ?? CLIENT_COMMISSIONS[0]?.id ?? ''
  );

  const activeCommission: ClientCommission | undefined =
    CLIENT_COMMISSIONS.find((c) => c.id === activeClientId) ??
    CLIENT_COMMISSIONS[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLightboxOpen) onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isLightboxOpen, onClose]);

  if (!activeCommission) return null;

  const [primaryPlate, ...secondaryPlates] = activeCommission.plates;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="client-modal-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#1A1714]/70 p-4 backdrop-blur-xs sm:p-6 lg:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.25 }}
        className="relative my-4 w-full max-w-5xl overflow-hidden rounded-2xl bg-[#F8F6F2] shadow-2xl"
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E2DDD4] bg-[#F8F6F2]/95 px-6 py-4 backdrop-blur-md sm:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.15em] text-[#8A5A2B] tabular-nums">
            <span>Client Commissions</span>
            <span className="text-[#8C8277]">·</span>
            <span className="text-[#5E564D]">{activeCommission.location}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close client portfolio view"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4CEC3] px-3.5 py-1.5 text-xs font-medium text-[#1A1714] transition-colors hover:bg-[#1A1714] hover:text-[#F8F6F2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B]"
          >
            <span>Close</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Client Selector Strip (automatically activates as more clients are added) */}
        {CLIENT_COMMISSIONS.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto border-b border-[#E2DDD4] bg-[#EFECE5]/60 px-6 py-3 sm:px-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C8277] shrink-0 mr-2">
              Clients ({CLIENT_COMMISSIONS.length}):
            </span>
            {CLIENT_COMMISSIONS.map((client) => {
              const isSelected = client.id === activeCommission.id;
              return (
                <button
                  key={client.id}
                  type="button"
                  onClick={() => setActiveClientId(client.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1A1714] text-[#F8F6F2]'
                      : 'border border-[#D4CEC3] bg-[#F8F6F2] text-[#5E564D] hover:border-[#1A1714] hover:text-[#1A1714]'
                  }`}
                >
                  {client.clientName}
                </button>
              );
            })}
          </div>
        )}

        <div className="p-6 sm:p-8 lg:p-10">
          {/* Client Title & Location */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="client-modal-title"
                className="font-editorial text-3xl font-medium leading-tight text-[#1A1714] sm:text-5xl text-balance"
              >
                {activeCommission.clientName} Residence
              </h2>
              <p className="mt-1.5 text-base text-[#5E564D]">
                {activeCommission.projectTitle}
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5E564D] tabular-nums">
              <MapPin className="h-3.5 w-3.5 text-[#8A5A2B]" />
              <span>
                {activeCommission.location} · {activeCommission.year}
              </span>
            </div>
          </div>

          {/* Scope & Palette Specification Strip */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-y border-[#E2DDD4] py-6 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C8277]">
                Scope Delivered
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#1A1714]">
                {activeCommission.scope.join(' · ')}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C8277]">
                Material &amp; Finish Palette
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#1A1714]">
                {activeCommission.palette.join(' · ')}
              </p>
            </div>
          </div>

          {/* Full Photo Gallery for this Client */}
          <div className="mt-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-editorial text-2xl font-medium text-[#1A1714]">
                Interior &amp; Joinery Views ({activeCommission.plates.length})
              </h3>
              <span className="text-xs text-[#5E564D]">
                Click any photo to zoom fullscreen
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {primaryPlate && (
                <button
                  type="button"
                  onClick={() => onOpenLightbox(activeCommission.plates, 0)}
                  className="group relative overflow-hidden rounded-xl border border-[#E2DDD4] bg-[#FFFFFF] text-left cursor-pointer sm:col-span-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFECE5]">
                    <SafeImage
                      src={primaryPlate.src}
                      alt={`${activeCommission.clientName} — ${primaryPlate.title}`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#1A1714]/80 px-3 py-1.5 text-xs font-medium text-[#F8F6F2] opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                      Inspect Fullscreen
                    </span>
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="font-mono text-[11px] text-[#8C8277] tabular-nums">
                      01 · {primaryPlate.dimensions}
                    </p>
                    <h4 className="mt-1 font-editorial text-2xl font-medium text-[#1A1714]">
                      {primaryPlate.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#5E564D]">
                      {primaryPlate.subtitle}
                    </p>
                  </div>
                </button>
              )}

              {secondaryPlates.map((plate, idx) => (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() =>
                    onOpenLightbox(activeCommission.plates, idx + 1)
                  }
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#E2DDD4] bg-[#FFFFFF] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFECE5]">
                    <SafeImage
                      src={plate.src}
                      alt={`${activeCommission.clientName} — ${plate.title}`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#1A1714]/80 px-2.5 py-1 text-[11px] font-medium text-[#F8F6F2] opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand className="h-3 w-3" />
                      Inspect
                    </span>
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="font-mono text-[11px] text-[#8C8277] tabular-nums">
                      0{idx + 2} · {plate.dimensions}
                    </p>
                    <h4 className="mt-1 font-editorial text-xl font-medium text-[#1A1714]">
                      {plate.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#5E564D]">
                      {plate.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Narrative & Key Highlights */}
          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E2DDD4] pt-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[#8A5A2B]">
                Commission Overview
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#1A1714]">
                {activeCommission.summary}
              </p>
            </div>
            <div className="lg:col-span-7">
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[#8A5A2B]">
                Design &amp; Joinery Highlights
              </h3>
              <ul className="mt-3 space-y-2.5">
                {activeCommission.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-[#5E564D]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A5A2B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2DDD4] pt-6">
            <span className="font-mono text-xs text-[#8C8277]">
              Private Residential Commission · {activeCommission.location}
            </span>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1714] px-5 py-2.5 text-xs font-medium text-[#F8F6F2] transition-colors hover:bg-[#8A5A2B]"
            >
              Inquire for Your Space
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
