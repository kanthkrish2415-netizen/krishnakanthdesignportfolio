import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Cpu,
  ExternalLink,
  Film,
  Play,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';

export default function ShowreelModal({ isOpen, onClose }) {
  const works = PORTFOLIO_DATA.showreelWorks;
  const [activeIdx, setActiveIdx] = useState(0);

  const currentWork = works[activeIdx] || works[0];

  const handlePrev = () => setActiveIdx((i) => (i - 1 + works.length) % works.length);
  const handleNext = () => setActiveIdx((i) => (i + 1) % works.length);

  // Keyboard navigation (Esc to close, Left/Right arrows to switch channels)
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const motionWorks = works
    .map((w, idx) => ({ ...w, globalIdx: idx }))
    .filter((w) => (w.category || 'motion') === 'motion');

  const aiWorks = works
    .map((w, idx) => ({ ...w, globalIdx: idx }))
    .filter((w) => w.category === 'ai');

  return (
    <div
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label="Digital Explorations Screening Kiosk"
      className="fixed inset-0 z-50 flex flex-col text-[#2B2927] overflow-hidden"
      style={{
        backgroundColor: '#FAF2E3',
        backgroundImage:
          'radial-gradient(circle at 18% 20%, rgba(246, 195, 67, 0.14), transparent 45%), radial-gradient(circle at 85% 80%, rgba(188, 227, 247, 0.25), transparent 50%), radial-gradient(rgba(140, 98, 73, 0.08) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 100% 100%, 22px 22px',
      }}
    >
      {/* Tactile Clay Top Marquee Canopy */}
      <header className="shrink-0 relative bg-gradient-to-r from-[#B84A39] via-[#C35341] to-[#A83F2F] px-5 sm:px-8 h-16 border-b-[3px] border-[#2B2927] shadow-[0_6px_20px_rgba(43,41,39,0.14)] flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-[#2B2927] hover:bg-[#1a1817] active:translate-y-0.5 text-[#FFF6E5] px-4 py-2 font-display text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-[0_3px_0_rgba(0,0,0,0.28)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to 3D Journey</span>
          </button>

          <div className="hidden md:flex items-center gap-3 pl-3 border-l border-[#FFF6E5]/25">
            <div className="flex items-center gap-1.5 bg-[#2B2927]/30 px-2.5 py-1.5 rounded-full border border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#F6C343] shadow-[0_0_8px_#F6C343]" />
              <span className="w-2 h-2 rounded-full bg-[#FFF6E5]/85" />
              <span className="w-2 h-2 rounded-full bg-[#F6C343] shadow-[0_0_8px_#F6C343]" />
            </div>
            <div>
              <p className="font-mono text-[9px] font-bold tracking-[0.22em] text-[#F6C343] uppercase leading-none">
                STATION 04 // SCREENING KIOSK
              </p>
              <h2 className="font-display text-xl font-extrabold uppercase tracking-wide text-[#FFF6E5] leading-none mt-0.5">
                DIGITAL EXPLORATIONS
              </h2>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#2B2927]/25 border border-white/15 px-3 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F6C343] animate-pulse" />
            <span className="font-mono text-[11px] font-bold text-[#FFF6E5] tracking-wider">
              CH 0{activeIdx + 1} / 0{works.length}
            </span>
          </div>
          {currentWork.demoUrl && (
            <a
              href={currentWork.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F6C343] hover:bg-[#eab32b] active:translate-y-0.5 text-[#2B2927] px-4 py-2 font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all shadow-[0_3px_0_#2B2927]"
            >
              <span>Open in New Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </header>

      {/* Main Full-Screen Kiosk Console */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-5 p-4 sm:p-6 overflow-y-auto lg:overflow-hidden">
        {/* LEFT (75%): Sculpted Clay Cinema Monitor + Exhibit Placard */}
        <div className="lg:col-span-9 flex flex-col gap-4 min-h-0">
          {/* Sculpted 3D Clay Monitor Housing */}
          <div className="flex-1 min-h-[380px] relative rounded-[2rem] bg-gradient-to-b from-[#2E2B28] to-[#1F1D1B] p-3.5 sm:p-4 shadow-[0_24px_55px_rgba(43,41,39,0.22),inset_0_1px_0_rgba(255,255,255,0.12)] border-[3px] border-[#1A1816] flex flex-col">
            {/* Subtle Corner Brass Screws */}
            <span className="hidden sm:block pointer-events-none absolute top-3 left-3 w-1.5 h-1.5 rounded-full bg-[#8C6249]/50" />
            <span className="hidden sm:block pointer-events-none absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-[#8C6249]/50" />
            <span className="hidden sm:block pointer-events-none absolute bottom-2.5 left-3 w-1.5 h-1.5 rounded-full bg-[#8C6249]/50" />
            <span className="hidden sm:block pointer-events-none absolute bottom-2.5 right-3 w-1.5 h-1.5 rounded-full bg-[#8C6249]/50" />

            {/* Monitor Top Status Strip */}
            <div className="shrink-0 flex items-center justify-between px-3 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFF6E5]/85">
                  {currentWork.demoUrl ? 'LIVE INTERACTIVE DEMO' : 'NOW SCREENING'} • CH 0{activeIdx + 1}
                </span>
              </div>
              <span className="rounded-full bg-white/10 border border-white/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F6C343]">
                {currentWork.badge}
              </span>
            </div>

            {/* Recessed Screen Viewport */}
            <div className="flex-1 min-h-0 overflow-hidden rounded-[1.35rem] bg-black relative ring-2 ring-black shadow-[inset_0_4px_18px_rgba(0,0,0,0.85)]">
              {currentWork.demoUrl ? (
                <iframe
                  key={currentWork.demoUrl}
                  src={currentWork.demoUrl}
                  title={currentWork.title}
                  className="w-full h-full border-0 bg-white"
                />
              ) : currentWork.videoGrid ? (
                <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-2.5 p-2.5 bg-[#141211]">
                  {currentWork.videoGrid.map((clip) => (
                    <div
                      key={clip.url}
                      className="relative overflow-hidden rounded-xl bg-black ring-1 ring-white/10 shadow-inner"
                    >
                      <video
                        src={clip.url}
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <video
                  key={currentWork.videoUrl}
                  src={currentWork.videoUrl}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-contain bg-black"
                />
              )}
            </div>
          </div>

          {/* Museum-Style Printed Exhibit Placard */}
          <div className="shrink-0 rounded-2xl bg-[#FFFDF9] border-2 border-[#8C6249]/20 px-5 py-3.5 shadow-[0_8px_24px_rgba(140,98,73,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3.5 min-w-0">
              <span className="mt-1 h-9 w-1.5 shrink-0 rounded-full bg-[#B84A39]" />
              <div className="min-w-0">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase text-[#2B2927] leading-tight tracking-wide">
                  {currentWork.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#2B2927]/75 mt-0.5 line-clamp-2">
                  {currentWork.description}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 shrink-0 pl-5 sm:pl-0">
              {currentWork.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-[#F4E9D8] text-[#2B2927] border border-[#8C6249]/20 shadow-[0_1px_0_rgba(140,98,73,0.15)]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT (25%): Recessed Tactile Clay Cartridge Rack */}
        <aside className="lg:col-span-3 rounded-[1.75rem] bg-[#EFE3CE]/75 border-2 border-[#8C6249]/20 shadow-[inset_0_3px_12px_rgba(140,98,73,0.12)] p-3.5 flex flex-col gap-4 overflow-y-auto">
          {/* MOTION & 3D SECTION */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#8C6249]">
                <Film className="w-3.5 h-3.5 text-[#B84A39]" />
                <span>Motion &amp; 3D Reels</span>
              </span>
              <span className="font-mono text-[9px] font-bold text-[#8C6249]/80">
                {motionWorks.length} Reels
              </span>
            </div>

            <div className="space-y-2">
              {motionWorks.map((work) => {
                const isSelected = work.globalIdx === activeIdx;
                return (
                  <button
                    key={work.id}
                    onClick={() => setActiveIdx(work.globalIdx)}
                    className={`w-full text-left rounded-2xl p-3 border-2 transition-all flex items-center justify-between gap-2.5 ${
                      isSelected
                        ? 'bg-[#F6C343] border-[#2B2927] shadow-[0_4px_0_#2B2927] -translate-y-0.5'
                        : 'bg-[#FFFDF9] border-[#8C6249]/20 hover:border-[#B84A39] hover:-translate-y-0.5 hover:shadow-sm'
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        className={`font-mono text-[9px] font-bold uppercase tracking-widest ${
                          isSelected ? 'text-[#2B2927]/75' : 'text-[#8C6249]'
                        }`}
                      >
                        {work.badge}
                      </p>
                      <p className="font-display text-base font-extrabold uppercase text-[#2B2927] truncate leading-tight mt-0.5">
                        {work.tabLabel}
                      </p>
                    </div>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#2B2927] text-[#F6C343]'
                          : 'bg-[#F4E9D8] text-[#2B2927]/70'
                      }`}
                    >
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subtle Tactile Divider */}
          <div className="h-[1px] w-full bg-[#8C6249]/20" />

          {/* AI LAB SECTION */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#B84A39]">
                <Cpu className="w-3.5 h-3.5" />
                <span>AI + Interactive Lab</span>
              </span>
            </div>

            <div className="space-y-2">
              {aiWorks.map((work) => {
                const isSelected = work.globalIdx === activeIdx;
                return (
                  <button
                    key={work.id}
                    onClick={() => setActiveIdx(work.globalIdx)}
                    className={`w-full text-left rounded-2xl p-3 border-2 transition-all flex items-center justify-between gap-2.5 ${
                      isSelected
                        ? 'bg-[#F6C343] border-[#2B2927] shadow-[0_4px_0_#2B2927] -translate-y-0.5'
                        : 'bg-[#FFFDF9] border-[#B84A39]/30 hover:border-[#B84A39] hover:-translate-y-0.5 hover:shadow-sm'
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        className={`font-mono text-[9px] font-bold uppercase tracking-widest ${
                          isSelected ? 'text-[#2B2927]/75' : 'text-[#B84A39]'
                        }`}
                      >
                        {work.badge}
                      </p>
                      <p className="font-display text-base font-extrabold uppercase text-[#2B2927] truncate leading-tight mt-0.5">
                        {work.tabLabel}
                      </p>
                    </div>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#2B2927] text-[#F6C343]'
                          : 'bg-[#B84A39]/15 text-[#B84A39]'
                      }`}
                    >
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
