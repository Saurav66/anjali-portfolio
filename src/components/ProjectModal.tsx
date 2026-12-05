import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { motion } from 'motion/react';
import type { MediaPlate, PortfolioProject } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: PortfolioProject;
  isLightboxOpen: boolean;
  onClose: () => void;
  onOpenLightbox: (plates: MediaPlate[], index: number) => void;
}

type PlateFilter = 'all' | 'render' | 'drawing';

export function ProjectModal({
  project,
  isLightboxOpen,
  onClose,
  onOpenLightbox,
}: ProjectModalProps) {
  const hasRenders = project.plates.some((p) => p.kind === 'render');
  const hasDrawings = project.plates.some((p) => p.kind === 'drawing');
  const [plateFilter, setPlateFilter] = useState<PlateFilter>('all');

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

  const filteredPlates =
    plateFilter === 'all'
      ? project.plates
      : project.plates.filter((p) => p.kind === plateFilter);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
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
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E2DDD4] bg-[#F8F6F2]/95 px-6 py-4 backdrop-blur-md sm:px-8">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#8A5A2B] tabular-nums">
            Project {project.index} · {project.category} · {project.year}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4CEC3] px-3.5 py-1.5 text-xs font-medium text-[#1A1714] transition-colors hover:bg-[#1A1714] hover:text-[#F8F6F2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B]"
          >
            <span>Close</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          {/* Title & Metadata Specification Strip */}
          <h2
            id="project-modal-title"
            className="font-editorial text-3xl font-medium leading-tight text-[#1A1714] sm:text-5xl text-balance"
          >
            {project.title}
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 border-y border-[#E2DDD4] py-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C8277]">
                Scale &amp; Dimensions
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#1A1714] tabular-nums">
                {project.scale}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C8277]">
                Scope
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#1A1714]">
                {project.disciplines.join(' · ')}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8C8277]">
                Software &amp; Methods
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#1A1714]">
                {project.tools.join(' · ')}
              </p>
            </div>
          </div>

          {/* Editorial Brief & Design Highlights */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[#8A5A2B]">
                Design Narrative
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#1A1714]">
                {project.summary}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#5E564D]">
                {project.approach}
              </p>
            </div>

            <div className="lg:col-span-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[#8A5A2B]">
                Key Deliverables &amp; Details
              </h3>
              <ul className="mt-3 space-y-3">
                {project.highlights.map((item) => (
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

          {/* Plates Header & Toggle (when project has both renders and CAD sheets) */}
          <div className="mt-12 flex flex-col gap-4 border-t border-[#E2DDD4] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-editorial text-2xl font-medium text-[#1A1714]">
                Project Plates &amp; Documentation
              </h3>
              <p className="mt-1 text-xs text-[#5E564D]">
                Click any plate to inspect in fullscreen zoom mode.
              </p>
            </div>

            {hasRenders && hasDrawings && (
              <div className="flex items-center gap-2">
                {(
                  [
                    { id: 'all', label: `All (${project.plates.length})` },
                    {
                      id: 'render',
                      label: `3D Renders (${project.plates.filter((p) => p.kind === 'render').length})`,
                    },
                    {
                      id: 'drawing',
                      label: `CAD Sheets (${project.plates.filter((p) => p.kind === 'drawing').length})`,
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPlateFilter(tab.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      plateFilter === tab.id
                        ? 'bg-[#1A1714] text-[#F8F6F2]'
                        : 'border border-[#D4CEC3] text-[#5E564D] hover:border-[#1A1714] hover:text-[#1A1714]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Plates Grid */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {filteredPlates.map((plate, index) => {
              const isDrawing = plate.kind === 'drawing';
              return (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => onOpenLightbox(filteredPlates, index)}
                  className={`group flex flex-col overflow-hidden rounded-xl border border-[#E2DDD4] bg-[#FFFFFF] text-left transition-all hover:border-[#8A5A2B]/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B] ${
                    filteredPlates.length === 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      isDrawing
                        ? 'aspect-[4/3] bg-[#FFFFFF] p-4 border-b border-[#EFECE5]'
                        : 'aspect-[4/3] bg-[#EFECE5]'
                    }`}
                  >
                    <SafeImage
                      src={plate.src}
                      alt={plate.title}
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                        isDrawing ? 'object-contain' : 'object-cover'
                      }`}
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#1A1714]/80 px-2.5 py-1 text-[11px] font-medium text-[#F8F6F2] opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand className="h-3 w-3" />
                      Inspect
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-[#8C8277] tabular-nums">
                      <span>
                        {plate.sheetCode
                          ? `${plate.sheetCode} · AutoCAD Drawing`
                          : '3D Interior Render'}
                      </span>
                      {plate.dimensions && <span>{plate.dimensions}</span>}
                    </div>
                    <h4 className="mt-1.5 font-editorial text-xl font-medium text-[#1A1714]">
                      {plate.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#5E564D]">
                      {plate.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
