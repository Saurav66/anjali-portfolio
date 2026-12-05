import { useState } from 'react';
import { Expand, Ruler } from 'lucide-react';
import {
  TECHNICAL_DRAWING_PLATES,
  type MediaPlate,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

type GroupFilter = 'all' | 'wardrobe' | 'residence';

interface TechnicalDrawingsProps {
  onOpenLightbox: (plates: MediaPlate[], startIndex: number) => void;
}

export function TechnicalDrawings({ onOpenLightbox }: TechnicalDrawingsProps) {
  const [group, setGroup] = useState<GroupFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(
    TECHNICAL_DRAWING_PLATES[0].id
  );

  const visibleSheets =
    group === 'all'
      ? TECHNICAL_DRAWING_PLATES
      : TECHNICAL_DRAWING_PLATES.filter((plate) => plate.group === group);

  const activePlate =
    visibleSheets.find((p) => p.id === selectedId) ?? visibleSheets[0];

  const activeIndexInVisible = visibleSheets.findIndex(
    (p) => p.id === activePlate.id
  );

  const handleGroupChange = (nextGroup: GroupFilter) => {
    setGroup(nextGroup);
    const nextList =
      nextGroup === 'all'
        ? TECHNICAL_DRAWING_PLATES
        : TECHNICAL_DRAWING_PLATES.filter((p) => p.group === nextGroup);
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section
      id="drawings"
      className="scroll-mt-20 border-b border-[#E2DDD4] bg-[#EFECE5]/65 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Drawing Set Filter */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8A5A2B]">
              AutoCAD Documentation · Millwork &amp; Working Sets
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-[#1A1714] sm:text-5xl text-balance">
              Technical Drawings &amp; Joinery Plates
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical drawing sets"
            className="flex flex-wrap items-center gap-2"
          >
            {(
              [
                { id: 'all', label: 'All 10 Plates' },
                { id: 'wardrobe', label: 'Walk-in Wardrobe (04)' },
                { id: 'residence', label: '2BHK Working Set (06)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={group === tab.id}
                onClick={() => handleGroupChange(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B] ${
                  group === tab.id
                    ? 'bg-[#1A1714] text-[#F8F6F2]'
                    : 'border border-[#D4CEC3] bg-[#F8F6F2] text-[#5E564D] hover:border-[#1A1714] hover:text-[#1A1714]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Blueprint Inspector Split */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Sheet Index Rail */}
          <div className="lg:col-span-4 rounded-2xl border border-[#E2DDD4] bg-[#F8F6F2] overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#E2DDD4] px-5 py-3.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C8277]">
                Drawing Register
              </span>
              <span className="font-mono text-[11px] text-[#5E564D] tabular-nums">
                {visibleSheets.length} Sheets
              </span>
            </div>

            <div className="divide-y divide-[#E2DDD4] max-h-[520px] overflow-y-auto">
              {visibleSheets.map((plate) => {
                const isSelected = plate.id === activePlate.id;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    onClick={() => setSelectedId(plate.id)}
                    className={`w-full px-5 py-4 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8A5A2B] ${
                      isSelected
                        ? 'bg-[#1A1714] text-[#F8F6F2]'
                        : 'bg-transparent text-[#1A1714] hover:bg-[#EFECE5]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span
                        className={`font-mono text-[11px] tracking-[0.12em] tabular-nums ${
                          isSelected ? 'text-[#D4A373]' : 'text-[#8A5A2B]'
                        }`}
                      >
                        {plate.sheetCode}
                      </span>
                      {plate.dimensions && (
                        <span
                          className={`font-mono text-[10px] truncate tabular-nums ${
                            isSelected ? 'text-[#F8F6F2]/70' : 'text-[#8C8277]'
                          }`}
                        >
                          {plate.dimensions}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium leading-snug">
                      {plate.title}
                    </p>
                    <p
                      className={`mt-0.5 text-xs truncate ${
                        isSelected ? 'text-[#F8F6F2]/70' : 'text-[#5E564D]'
                      }`}
                    >
                      {plate.projectTitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Archival Drawing Plate Canvas */}
          <div className="lg:col-span-8 flex flex-col overflow-hidden rounded-2xl border border-[#E2DDD4] bg-[#FFFFFF]">
            {/* Titleblock Top Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DDD4] bg-[#F8F6F2]/60 px-6 py-4">
              <div className="flex items-center gap-3 font-mono text-xs text-[#5E564D] tabular-nums">
                <Ruler className="h-4 w-4 text-[#8A5A2B]" />
                <span className="font-medium text-[#1A1714]">
                  {activePlate.sheetCode}
                </span>
                <span>·</span>
                <span>{activePlate.dimensions}</span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    visibleSheets,
                    Math.max(0, activeIndexInVisible)
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4CEC3] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#1A1714] transition-colors hover:border-[#1A1714] hover:bg-[#1A1714] hover:text-[#F8F6F2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B]"
              >
                <Expand className="h-3.5 w-3.5" />
                Inspect Fullscreen
              </button>
            </div>

            {/* Crisp White CAD Sheet Stage */}
            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  visibleSheets,
                  Math.max(0, activeIndexInVisible)
                )
              }
              aria-label={`Zoom ${activePlate.title}`}
              className="group relative flex h-[360px] sm:h-[450px] w-full items-center justify-center bg-[#FFFFFF] p-6 sm:p-10 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8A5A2B]"
            >
              <SafeImage
                src={activePlate.src}
                alt={`${activePlate.title} — ${activePlate.subtitle}`}
                className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </button>

            {/* Architectural Plate Annotation Footer */}
            <div className="border-t border-[#E2DDD4] bg-[#F8F6F2]/50 px-6 py-5 sm:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-2xl">
                  <h3 className="font-editorial text-2xl font-medium text-[#1A1714]">
                    {activePlate.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5E564D]">
                    {activePlate.notes ?? activePlate.subtitle}
                  </p>
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C8277] shrink-0 sm:text-right">
                  <p>Drafted in AutoCAD</p>
                  <p className="mt-1 text-[#1A1714]">Anjali Kumari</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
