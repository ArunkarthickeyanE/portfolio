import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function ProjectPreview({ title, screenshots }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const hasScreenshots = Array.isArray(screenshots) && screenshots.length > 0;
  const activeShot = hasScreenshots ? screenshots[activeIndex] : null;

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % screenshots.length);
  };

  return (
    <div
      aria-label={`${title} interface preview`}
      className="relative h-full w-full overflow-hidden bg-slate-100/80 p-4 sm:p-5"
    >
      {/* Minimal Browser Frame */}
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Browser Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/90 px-4 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          </div>
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[10px] text-slate-500">
            {activeShot ? activeShot.label : 'preview'}
          </span>
        </div>

        {/* Real Screenshots Viewer */}
        {hasScreenshots && (
          <div className="relative flex-1 overflow-hidden bg-slate-100">
            <img
              src={activeShot.src}
              alt={`${title} — ${activeShot.label}`}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-900/55 to-transparent" />

            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous screenshot"
                  className="absolute top-1/2 left-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-sm backdrop-blur-md transition hover:bg-white hover:text-slate-900"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next screenshot"
                  className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-sm backdrop-blur-md transition hover:bg-white hover:text-slate-900"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                <div className="absolute inset-x-3 bottom-2.5 flex flex-wrap items-center justify-center gap-1.5">
                  {screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveIndex(idx);
                      }}
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] shadow-xs backdrop-blur-md transition ${
                        idx === activeIndex
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white/90 text-slate-700 hover:bg-white hover:text-slate-900'
                      }`}
                    >
                      {shot.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
