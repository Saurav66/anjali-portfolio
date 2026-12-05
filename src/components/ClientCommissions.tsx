import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  CLIENT_COMMISSIONS,
  type ClientCommission,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ClientCommissionsProps {
  onSelectClient: (commission: ClientCommission) => void;
  onOpenAllClients: () => void;
}

const FEATURED_PREVIEW_LIMIT = 3;

export function ClientCommissions({
  onSelectClient,
  onOpenAllClients,
}: ClientCommissionsProps) {
  const previewClients = CLIENT_COMMISSIONS.slice(0, FEATURED_PREVIEW_LIMIT);
  const isSingleClient = previewClients.length === 1;

  return (
    <section
      id="clients"
      className="scroll-mt-20 border-b border-[#E2DDD4] bg-[#EFECE5]/55 py-20 lg:py-24"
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

          <button
            type="button"
            onClick={onOpenAllClients}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D4CEC3] bg-[#F8F6F2] px-5 py-2.5 text-xs font-medium text-[#1A1714] transition-colors hover:border-[#1A1714] hover:bg-[#1A1714] hover:text-[#F8F6F2] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B]"
          >
            View All Client Works ({CLIENT_COMMISSIONS.length})
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Compact Scalable Client Snippet Grid */}
        <div
          className={`mt-10 grid grid-cols-1 gap-8 ${
            isSingleClient
              ? 'lg:grid-cols-12'
              : previewClients.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {previewClients.map((commission, index) => {
            const coverPlate = commission.plates[0];

            return (
              <article
                key={commission.id}
                onClick={() => onSelectClient(commission)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectClient(commission);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View all interior photos and details for ${commission.clientName}`}
                className={`group overflow-hidden rounded-2xl border border-[#E2DDD4] bg-[#FFFFFF] transition-all duration-300 hover:border-[#C7BEB0] hover:shadow-lg hover:shadow-[#1A1714]/[0.04] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B] ${
                  isSingleClient
                    ? 'lg:col-span-12 grid grid-cols-1 lg:grid-cols-12'
                    : 'flex flex-col'
                }`}
              >
                {/* Single Cover Snippet Image */}
                <div
                  className={`relative overflow-hidden bg-[#EFECE5] ${
                    isSingleClient
                      ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[360px]'
                      : 'aspect-[16/10]'
                  }`}
                >
                  {coverPlate && (
                    <SafeImage
                      src={coverPlate.src}
                      alt={`${commission.clientName} — ${coverPlate.title}`}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                </div>

                {/* Concise Client Snippet Details */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                    isSingleClient ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#8C8277] tabular-nums">
                      <span className="text-[#8A5A2B]">
                        Client {String(index + 1).padStart(2, '0')} ·{' '}
                        {commission.year}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#5E564D]">
                        <MapPin className="h-3.5 w-3.5 text-[#8A5A2B]" />
                        {commission.location}
                      </span>
                    </div>

                    <h3 className="mt-3 font-editorial text-3xl font-medium leading-snug text-[#1A1714] transition-colors group-hover:text-[#8A5A2B]">
                      {commission.clientName}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-[#5E564D]">
                      {commission.projectTitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#5E564D] line-clamp-3">
                      {commission.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#EFECE5] pt-5">
                    <span className="font-mono text-xs text-[#5E564D] tabular-nums">
                      {commission.plates.length}{' '}
                      {commission.plates.length === 1 ? 'Photo' : 'Photos'} ·{' '}
                      {commission.scope.length} Deliverables
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1714] transition-colors group-hover:text-[#8A5A2B] shrink-0">
                      View All Photos
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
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
