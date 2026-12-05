import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DESIGNER_PROFILE, PORTFOLIO_PDF_URL } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onOpenProject: (projectId: string) => void;
}

export function Hero({ onOpenProject }: HeroProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const slides = DESIGNER_PROFILE.heroSlides;
  const currentSlide = slides[activeSlideIndex];

  return (
    <section id="top" className="border-b border-[#E2DDD4]">
      <div className="mx-auto max-w-7xl px-6 pt-8 pb-14 lg:px-10 lg:pt-12 lg:pb-16">
        {/* Asymmetric Split Hero */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:py-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8A5A2B]">
                Interior Designer · {DESIGNER_PROFILE.location}
              </p>

              <h1 className="mt-5 font-editorial text-5xl font-medium leading-[1.04] tracking-tight text-[#1A1714] text-balance sm:text-6xl lg:text-[4.15rem]">
                Spaces shaped by proportion, warmth &amp; quiet craft.
              </h1>

              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#5E564D]">
                {DESIGNER_PROFILE.statement}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1A1714] px-6 py-3 text-sm font-medium text-[#F8F6F2] transition-colors hover:bg-[#8A5A2B] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F2]"
                >
                  Explore Selected Work
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href={PORTFOLIO_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4CEC3] bg-transparent px-5 py-3 text-sm font-medium text-[#1A1714] transition-colors hover:border-[#1A1714] hover:bg-[#EFECE5] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B]"
                >
                  <FileText className="h-4 w-4 text-[#8A5A2B]" />
                  Portfolio PDF
                </a>
              </div>
            </div>

            {/* Subtle Active Plate Switcher Controls */}
            <div className="mt-10 border-t border-[#E2DDD4] pt-6">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#8C8277]">
                <span>Featured Study Preview</span>
                <span className="tabular-nums">
                  0{activeSlideIndex + 1} / 0{slides.length}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {slides.map((slide, index) => {
                  const isActive = index === activeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(index)}
                      className={`pb-1 text-left text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5A2B] ${
                        isActive
                          ? 'border-b border-[#8A5A2B] font-medium text-[#1A1714]'
                          : 'border-b border-transparent text-[#5E564D] hover:text-[#1A1714]'
                      }`}
                    >
                      {slide.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Full-Height Visual Showcase */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="group relative flex-1 min-h-[340px] sm:min-h-[460px] lg:min-h-[540px] overflow-hidden rounded-2xl bg-[#EFECE5]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0.25, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <SafeImage
                    src={currentSlide.src}
                    alt={currentSlide.caption}
                    fallbackTitle={currentSlide.title}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Subtle bottom gradient for caption legibility */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1A1714]/75 via-[#1A1714]/25 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-[#F8F6F2]">
                <div>
                  <p className="font-editorial text-2xl font-medium leading-tight">
                    {currentSlide.title}
                  </p>
                  <p className="mt-1 text-xs text-[#F8F6F2]/85">
                    {currentSlide.caption}
                  </p>
                </div>
                {'targetSection' in currentSlide && currentSlide.targetSection ? (
                  <a
                    href={currentSlide.targetSection}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F8F6F2]/95 px-4 py-2 text-xs font-medium text-[#1A1714] transition-colors hover:bg-[#FFFFFF] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F6F2]"
                  >
                    View Commission
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      'projectId' in currentSlide &&
                      currentSlide.projectId &&
                      onOpenProject(currentSlide.projectId)
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F8F6F2]/95 px-4 py-2 text-xs font-medium text-[#1A1714] transition-colors hover:bg-[#FFFFFF] shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F6F2]"
                  >
                    View Project
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Architectural Index Strip Below Split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#E2DDD4] pt-8 sm:grid-cols-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8C8277]">
              Disciplines
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#1A1714]">
              Residential · Commercial · Furniture
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8C8277]">
              Client Commissions
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#1A1714]">
              Delhi NCR · Ghaziabad, UP
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8C8277]">
              3D Visualization
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#1A1714] tabular-nums">
              16 Photorealistic Interior Renders
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8C8277]">
              Technical Archive
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#1A1714] tabular-nums">
              10 AutoCAD Working Sheets
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
