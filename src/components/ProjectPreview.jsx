import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function ProjectPreview({ type, title, screenshots }) {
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
      className="relative h-full w-full overflow-hidden bg-[#070a14] p-4 sm:p-6"
    >
      {/* Subtle internal glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-cyan-400/12 blur-3xl"
      />

      {/* Window Frame */}
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0b0f1c]/90 shadow-2xl">
        {/* Window Top Bar */}
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
            {activeShot ? activeShot.label : type === 'complaint' ? 'complaint-portal.mern' : 'skillswap.app'}
          </span>
        </div>

        {/* Real Screenshots Viewer */}
        {hasScreenshots ? (
          <div className="relative flex-1 overflow-hidden bg-[#060912]">
            <img
              src={activeShot.src}
              alt={`${title} — ${activeShot.label}`}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#05060b]/85 to-transparent" />

            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous screenshot"
                  className="absolute top-1/2 left-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#05060b]/75 text-white/90 backdrop-blur-md transition hover:bg-[#05060b] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next screenshot"
                  className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#05060b]/75 text-white/90 backdrop-blur-md transition hover:bg-[#05060b] hover:text-white"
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
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] backdrop-blur-md transition ${
                        idx === activeIndex
                          ? 'border border-indigo-400/50 bg-indigo-500/80 text-white'
                          : 'border border-white/15 bg-[#05060b]/70 text-slate-300 hover:bg-[#05060b]/90 hover:text-white'
                      }`}
                    >
                      {shot.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          /* Mockup: SkillSwap Platform */
          <div className="flex flex-1 flex-col gap-3 p-4 transition-transform duration-700 ease-out group-hover:scale-[1.02]">
            <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2">
              <span className="font-mono text-[9px] uppercase tracking-wider text-cyan-300">
                Skill Matching · MySQL
              </span>
              <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 font-mono text-[8px] text-indigo-200">
                2-Way Exchange
              </span>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-3">
              {[
                { offer: 'React.js', seek: 'UI/UX Design', badge: '94% Match' },
                { offer: 'Node.js & SQL', seek: 'Java OOP', badge: 'Request Sent' },
              ].map((pair) => (
                <div
                  key={pair.offer}
                  className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-white/[0.025] p-3"
                >
                  <div className="space-y-2">
                    <span className="inline-block rounded bg-cyan-400/15 px-1.5 py-0.5 font-mono text-[8px] text-cyan-300">
                      {pair.badge}
                    </span>
                    <div>
                      <p className="font-mono text-[8px] text-slate-500">OFFERING</p>
                      <p className="text-xs font-semibold text-white">{pair.offer}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[8px] text-slate-500">LEARNING</p>
                      <p className="text-xs font-medium text-indigo-300">{pair.seek}</p>
                    </div>
                  </div>
                  <div className="mt-3 h-5 w-full rounded-lg border border-white/10 bg-white/[0.05]" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
