import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { MediaPlate } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface LightboxProps {
  plates: MediaPlate[];
  initialIndex: number;
  onClose: () => void;
}

export function Lightbox({ plates, initialIndex, onClose }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);

  const current = plates[currentIndex];
  const hasMultiple = plates.length > 1;

  useEffect(() => {
    setZoomed(false);
  }, [currentIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        setCurrentIndex((prev) => (prev + 1) % plates.length);
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        setCurrentIndex((prev) => (prev - 1 + plates.length) % plates.length);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [hasMultiple, onClose, plates.length]);

  if (!current) return null;

  const isDrawing = current.kind === 'drawing';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Fullscreen view: ${current.title}`}
      className="fixed inset-0 z-[60] flex flex-col bg-[#12100E]/96 text-[#F8F6F2]"
    >
      {/* Top Toolbar */}
      <div className="flex items-center justify-between gap-4 border-b border-[#F8F6F2]/10 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-4 font-mono text-xs text-[#F8F6F2]/75 tabular-nums">
          <span>
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(plates.length).padStart(2, '0')}
          </span>
          {current.sheetCode && (
            <span className="text-[#D4A373]">{current.sheetCode}</span>
          )}
          {current.dimensions && (
            <span className="hidden sm:inline">{current.dimensions}</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? 'Reset zoom' : 'Zoom in to inspect detail'}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F8F6F2]/20 px-3.5 py-1.5 text-xs font-medium text-[#F8F6F2] transition-colors hover:bg-[#F8F6F2]/10 cursor-pointer"
          >
            {zoomed ? (
              <>
                <ZoomOut className="h-3.5 w-3.5" />
                <span>Fit View</span>
              </>
            ) : (
              <>
                <ZoomIn className="h-3.5 w-3.5" />
                <span>Zoom Detail</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F8F6F2] px-3.5 py-1.5 text-xs font-medium text-[#1A1714] transition-colors hover:bg-[#EFECE5] cursor-pointer"
          >
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>
      </div>

      {/* Main Media Stage */}
      <div className="relative flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center">
        {hasMultiple && !zoomed && (
          <button
            type="button"
            onClick={() =>
              setCurrentIndex((prev) => (prev - 1 + plates.length) % plates.length)
            }
            aria-label="Previous plate"
            className="fixed left-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-[#F8F6F2]/20 bg-[#1A1714]/80 p-3 text-[#F8F6F2] transition-colors hover:bg-[#F8F6F2] hover:text-[#1A1714] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div
          onClick={() => setZoomed((z) => !z)}
          className={`transition-all duration-300 ${
            zoomed
              ? 'cursor-zoom-out max-w-none'
              : 'cursor-zoom-in max-h-[74vh] max-w-5xl'
          } ${
            isDrawing ? 'rounded-xl bg-[#FFFFFF] p-4 sm:p-6 shadow-2xl' : ''
          }`}
        >
          <SafeImage
            src={current.src}
            alt={current.title}
            loading="eager"
            className={
              zoomed
                ? 'w-[1400px] max-w-none h-auto rounded-lg'
                : 'max-h-[70vh] w-auto max-w-full object-contain rounded-lg'
            }
          />
        </div>

        {hasMultiple && !zoomed && (
          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => (prev + 1) % plates.length)}
            aria-label="Next plate"
            className="fixed right-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-[#F8F6F2]/20 bg-[#1A1714]/80 p-3 text-[#F8F6F2] transition-colors hover:bg-[#F8F6F2] hover:text-[#1A1714] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Caption Bar */}
      <div className="border-t border-[#F8F6F2]/10 px-6 py-4 sm:px-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h3 className="font-editorial text-2xl font-medium text-[#F8F6F2]">
              {current.title}
            </h3>
            <p className="text-xs text-[#F8F6F2]/70">{current.subtitle}</p>
          </div>
          {current.notes && (
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#F8F6F2]/65 sm:mt-0 sm:text-right">
              {current.notes}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
