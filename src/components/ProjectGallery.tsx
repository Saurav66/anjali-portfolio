import { useState } from 'react';
import { ArrowUpRight, Expand } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type MediaPlate,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

type FilterValue = 'All' | ProjectCategory;

const FILTERS: FilterValue[] = [
  'All',
  'Residential',
  '3D Visualization',
  'Furniture & Storage',
];

interface ProjectGalleryProps {
  onSelectProject: (project: PortfolioProject) => void;
  onOpenLightbox: (plates: MediaPlate[], startIndex: number) => void;
}

const CURATED_RENDER_PLATES: MediaPlate[] = [
  PORTFOLIO_PROJECTS[0].plates[1], // Master Bedroom
  PORTFOLIO_PROJECTS[0].plates[2], // Secondary Bedroom
  PORTFOLIO_PROJECTS[0].plates[3], // Modular Kitchen
  PORTFOLIO_PROJECTS[0].plates[4], // Master Bathroom
  PORTFOLIO_PROJECTS[1].plates[1], // Living Room Evening
  PORTFOLIO_PROJECTS[1].plates[2], // Walnut Fluted TV Wall
  PORTFOLIO_PROJECTS[1].plates[4], // Teal TV Wall
  PORTFOLIO_PROJECTS[2].plates[0], // Arched Bedroom
];

export function ProjectGallery({
  onSelectProject,
  onOpenLightbox,
}: ProjectGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');

  const visibleProjects =
    activeFilter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="work" className="scroll-mt-20 border-b border-[#E2DDD4] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header + Category Filter Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8A5A2B]">
              Selected Works · 2025–2026
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-medium tracking-tight text-[#1A1714] sm:text-5xl text-balance">
              Featured Interior Studies
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio projects by discipline"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B] ${
                    isSelected
                      ? 'bg-[#1A1714] text-[#F8F6F2]'
                      : 'border border-[#DDD6CA] bg-transparent text-[#5E564D] hover:border-[#1A1714] hover:text-[#1A1714]'
                  }`}
                >
                  {filter === 'All' ? 'All Projects' : filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid of Featured Projects */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {visibleProjects.map((project, idx) => {
            const isSingleFiltered = visibleProjects.length === 1;
            const isHeroSpan =
              !isSingleFiltered &&
              (activeFilter === 'All' ? idx === 0 || idx === 3 : idx === 0);
            const isDrawingCover = project.id === 'walk-in-wardrobe';

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open case study for ${project.title}`}
                className={`group overflow-hidden rounded-2xl border border-[#E2DDD4] bg-[#FFFFFF] transition-all duration-300 hover:border-[#C7BEB0] hover:shadow-lg hover:shadow-[#1A1714]/[0.04] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B] ${
                  isSingleFiltered
                    ? 'lg:col-span-12 grid grid-cols-1 lg:grid-cols-12'
                    : `flex flex-col ${
                        isHeroSpan ? 'lg:col-span-7' : 'lg:col-span-5'
                      }`
                }`}
              >
                {/* Visual Frame */}
                <div
                  className={`relative overflow-hidden ${
                    isSingleFiltered ? 'lg:col-span-7' : ''
                  } ${
                    isDrawingCover
                      ? 'aspect-[16/10] bg-[#FFFFFF] p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#EFECE5]'
                      : 'aspect-[16/10] bg-[#EFECE5]'
                  }`}
                >
                  <SafeImage
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fallbackTitle={project.shortTitle}
                    className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                      isDrawingCover ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>

                {/* Editorial Card Content */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                    isSingleFiltered ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 font-mono text-xs text-[#8C8277] tabular-nums">
                      <span>
                        {project.index} · {project.category}
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-3 font-editorial text-2xl font-medium leading-snug text-[#1A1714] transition-colors group-hover:text-[#8A5A2B] sm:text-[1.75rem]">
                      {project.shortTitle}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#5E564D] line-clamp-3">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#EFECE5] pt-5">
                    <span className="font-mono text-xs text-[#5E564D] truncate tabular-nums">
                      {project.scale} · {project.plates.length}{' '}
                      {project.plates.length === 1 ? 'Plate' : 'Plates'}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1714] transition-colors group-hover:text-[#8A5A2B] shrink-0">
                      Case Study
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Curated Spatial Room Index (Quick Lightbox Gallery) */}
        <div className="mt-20 border-t border-[#E2DDD4] pt-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8C8277]">
                3D Visualization Index
              </p>
              <h3 className="mt-2 font-editorial text-3xl font-medium text-[#1A1714]">
                Rendered Interior Atmospheres
              </h3>
            </div>
            <p className="text-sm text-[#5E564D]">
              Select any frame to inspect full-resolution lighting, millwork, and finishes.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CURATED_RENDER_PLATES.map((plate, index) => (
              <button
                key={plate.id}
                type="button"
                onClick={() => onOpenLightbox(CURATED_RENDER_PLATES, index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-[#EFECE5] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B]"
              >
                <SafeImage
                  src={plate.src}
                  alt={plate.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1714]/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                <div className="absolute top-3 right-3 rounded-full bg-[#F8F6F2]/90 p-1.5 text-[#1A1714] opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3.5">
                  <p className="text-xs font-medium text-[#F8F6F2] leading-snug">
                    {plate.title}
                  </p>
                  {plate.dimensions && (
                    <p className="mt-0.5 font-mono text-[10px] text-[#F8F6F2]/75 tabular-nums">
                      {plate.dimensions}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
