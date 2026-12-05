import { ArrowUpRight, Expand, MapPin } from 'lucide-react';
import {
  CLIENT_COMMISSIONS,
  type MediaPlate,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ClientCommissionsProps {
  onOpenLightbox: (plates: MediaPlate[], startIndex: number) => void;
}

export function ClientCommissions({ onOpenLightbox }: ClientCommissionsProps) {
  return (
    <section
      id="clients"
      className="scroll-mt-20 border-b border-[#E2DDD4] bg-[#EFECE5]/55 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8A5A2B]">
              Client Commissions · Private Residences
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-[#1A1714] sm:text-5xl text-balance">
              Commissioned Client Work
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#5E564D]">
            Tailored residential spaces and custom millwork developed directly
            with homeowners—balancing everyday function with cohesive finishes.
          </p>
        </div>

        {/* Client Commission Showcases */}
        <div className="mt-12 space-y-16">
          {CLIENT_COMMISSIONS.map((commission, commissionIdx) => {
            const [primaryPlate, ...secondaryPlates] = commission.plates;

            return (
              <article
                key={commission.id}
                className="overflow-hidden rounded-2xl border border-[#E2DDD4] bg-[#FFFFFF]"
              >
                {/* Top Client Metadata Header */}
                <div className="grid grid-cols-1 gap-6 border-b border-[#E2DDD4] bg-[#F8F6F2]/70 px-6 py-6 sm:px-8 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#8C8277] tabular-nums">
                      <span className="text-[#8A5A2B]">
                        Commission {String(commissionIdx + 1).padStart(2, '0')}
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1 text-[#5E564D]">
                        <MapPin className="h-3.5 w-3.5 text-[#8A5A2B]" />
                        {commission.location}
                      </span>
                      <span>·</span>
                      <span>{commission.year}</span>
                    </div>

                    <h3 className="mt-2 font-editorial text-3xl font-medium text-[#1A1714] sm:text-4xl">
                      {commission.clientName} Residence
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#5E564D]">
                      {commission.projectTitle}
                    </p>
                  </div>

                  <div className="lg:col-span-6 lg:text-right">
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C8277]">
                      Scope Delivered
                    </p>
                    <p className="mt-1.5 text-sm text-[#1A1714]">
                      {commission.scope.join(' · ')}
                    </p>
                  </div>
                </div>

                {/* Editorial Architectural Photo Grid (1 Wide Hero + 2 Portrait Joinery Elevations) */}
                <div className="grid grid-cols-1 gap-4 p-4 sm:gap-5 sm:p-6 lg:grid-cols-12">
                  {/* Primary Landscape Feature Plate */}
                  {primaryPlate && (
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(commission.plates, 0)}
                      aria-label={`Inspect ${primaryPlate.title}`}
                      className="group relative overflow-hidden rounded-xl bg-[#EFECE5] text-left cursor-pointer lg:col-span-12 aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B]"
                    >
                      <SafeImage
                        src={primaryPlate.src}
                        alt={`${commission.clientName} — ${primaryPlate.title}`}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1A1714]/75 via-[#1A1714]/25 to-transparent" />
                      <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#F8F6F2]/92 px-3 py-1.5 text-xs font-medium text-[#1A1714] opacity-0 transition-opacity group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                        Inspect Fullscreen
                      </span>
                      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 sm:p-6 text-[#F8F6F2]">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F8F6F2]/80">
                          Plate 01 · {primaryPlate.dimensions}
                        </span>
                        <p className="font-editorial text-2xl font-medium sm:text-3xl">
                          {primaryPlate.title}
                        </p>
                      </div>
                    </button>
                  )}

                  {/* Secondary Portrait Custom Joinery Plates */}
                  {secondaryPlates.map((plate, idx) => (
                    <button
                      key={plate.id}
                      type="button"
                      onClick={() => onOpenLightbox(commission.plates, idx + 1)}
                      aria-label={`Inspect ${plate.title}`}
                      className="group relative overflow-hidden rounded-xl bg-[#EFECE5] text-left cursor-pointer lg:col-span-6 aspect-[4/5] sm:aspect-[5/6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B]"
                    >
                      <SafeImage
                        src={plate.src}
                        alt={`${commission.clientName} — ${plate.title}`}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#1A1714]/80 via-[#1A1714]/30 to-transparent" />
                      <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#F8F6F2]/92 px-3 py-1.5 text-xs font-medium text-[#1A1714] opacity-0 transition-opacity group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                        Inspect
                      </span>
                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#F8F6F2]">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F8F6F2]/80">
                          Plate 0{idx + 2} · {plate.dimensions}
                        </span>
                        <p className="mt-1 font-editorial text-2xl font-medium">
                          {plate.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#F8F6F2]/80 line-clamp-2">
                          {plate.subtitle}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Commission Narrative & Material Palette Footer */}
                <div className="grid grid-cols-1 gap-8 border-t border-[#E2DDD4] px-6 py-7 sm:px-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8A5A2B]">
                      Commission Overview
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#1A1714]">
                      {commission.summary}
                    </p>
                    <div className="mt-5 border-t border-[#EFECE5] pt-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C8277]">
                        Material &amp; Finish Palette
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-[#5E564D]">
                        {commission.palette.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8A5A2B]">
                        Design &amp; Joinery Highlights
                      </p>
                      <ul className="mt-2.5 space-y-2.5">
                        {commission.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex gap-3 text-sm leading-relaxed text-[#5E564D]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A5A2B]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EFECE5] pt-4">
                      <span className="font-mono text-xs text-[#8C8277] tabular-nums">
                        {commission.plates.length} High-Resolution Views · Click any plate to zoom
                      </span>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1714] transition-colors hover:text-[#8A5A2B]"
                      >
                        Inquire for Your Home
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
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
