import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Film,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';

export default function ShowreelModal({ isOpen, onClose }) {
  const works = PORTFOLIO_DATA.showreelWorks;
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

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
      className="fixed inset-0 z-50 flex flex-col bg-gradient-to-b from-[#FFF6E5] to-[#F4E9D8] text-[#2B2927] overflow-hidden"
    >
      {/* Full-Screen Kiosk Top Marquee Canopy */}
      <header className="shrink-0 bg-[#B84A39] px-5 sm:px-8 h-16 border-b-4 border-[#2B2927] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-[#2B2927] hover:bg-[#1a1817] text-[#FFF6E5] px-4 py-2 font-display text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to 3D Journey</span>
          </button>

          <div className="hidden md:flex items-center gap-2 pl-2 border-l border-[#FFF6E5]/25">
            <div className="flex items-center gap-1 bg-[#2B2927]/25 px-2 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#F6C343] shadow-[0_0_6px_#F6C343]" />
              <span className="w-2 h-2 rounded-full bg-[#FFF6E5]/80" />
              <span className="w-2 h-2 rounded-full bg-[#F6C343] shadow-[0_0_6px_#F6C343]" />
            </div>
            <div>
              <p className="font-mono text-[9px] font-bold tracking-[0.2em] text-[#F6C343] uppercase leading-none">
                STATION 04 // SCREENING KIOSK
              </p>
              <h2 className="font-display text-xl font-extrabold uppercase tracking-wide text-[#FFF6E5] leading-none mt-0.5">
                DIGITAL EXPLORATIONS
              </h2>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden sm:inline-block font-mono text-[11px] font-bold text-[#FFF6E5]/85">
            CH 0{activeIdx + 1} / 0{works.length}
          </span>
          {currentWork.demoUrl && (
            <a
              href={currentWork.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F6C343] hover:bg-[#eab32b] text-[#2B2927] px-4 py-2 font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-colors shadow-sm"
            >
              <span>Open in New Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </header>

      {/* Main Full-Screen Kiosk Body */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-5 p-4 sm:p-6 overflow-y-auto lg:overflow-hidden">
        {/* LEFT (75%): Large Cinema Monitor + Details Strip */}
        <div className="lg:col-span-9 flex flex-col gap-3.5 min-h-0">
          <div className="flex-1 min-h-[380px] rounded-3xl bg-[#2B2927] p-3 sm:p-4 shadow-xl border-2 border-[#8C6249]/30 flex flex-col">
            {/* Monitor Status Strip */}
            <div className="shrink-0 flex items-center justify-between px-2 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FFF6E5]/85">
                  {currentWork.demoUrl ? 'LIVE INTERACTIVE DEMO' : 'NOW SCREENING'} • CH 0{activeIdx + 1}
                </span>
              </div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#F6C343]">
                {currentWork.badge}
              </span>
            </div>

            {/* Full-Size Viewport (Live AI Demo, 2x2 Documentary Grid, OR Single Video) */}
            <div className="flex-1 min-h-0 overflow-hidden rounded-2xl bg-black relative ring-1 ring-white/10">
              {currentWork.demoUrl ? (
                <iframe
                  key={currentWork.demoUrl}
                  src={currentWork.demoUrl}
                  title={currentWork.title}
                  className="w-full h-full border-0 bg-white"
                />
              ) : currentWork.videoGrid ? (
                <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-2 p-2 bg-[#161413]">
                  {currentWork.videoGrid.map((clip) => (
                    <div
                      key={clip.url}
                      className="relative overflow-hidden rounded-xl bg-black ring-1 ring-white/10"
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
                  muted={isMuted}
                  playsInline
                  className="w-full h-full object-contain bg-black"
                />
              )}
            </div>
          </div>

          {/* Compact Screening Info Bar */}
          <div className="shrink-0 rounded-2xl bg-[#FFFDF9] border border-[#8C6249]/20 px-5 py-3.5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase text-[#2B2927] leading-tight">
                {currentWork.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#2B2927]/75 mt-0.5 line-clamp-2">
                {currentWork.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 shrink-0">
              {currentWork.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#F4E9D8] text-[#2B2927] border border-[#8C6249]/15"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT (25%): Always-Visible All-Access Cartridge Deck (Motion & 3D first, AI Lab below) */}
        <aside className="lg:col-span-3 flex flex-col gap-4 overflow-y-auto pr-1">
          {/* MOTION & 3D SECTION */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#8C6249]">
                <Film className="w-3.5 h-3.5" />
                <span>Motion &amp; 3D Reels</span>
              </span>
              <span className="font-mono text-[9px] font-bold text-[#8C6249]">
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
                        : 'bg-[#FFFDF9] border-[#8C6249]/20 hover:border-[#B84A39] hover:bg-[#FFF8EE]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#8C6249]">
                        {work.badge}
                      </p>
                      <p className="font-display text-base font-extrabold uppercase text-[#2B2927] truncate leading-tight mt-0.5">
                        {work.tabLabel}
                      </p>
                    </div>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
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

          {/* AI LAB SECTION — At Bottom After Motion Reels */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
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
                        : 'bg-[#FFFDF9] border-[#B84A39]/30 hover:border-[#B84A39] hover:bg-[#FFF8EE]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#B84A39]">
                        {work.badge}
                      </p>
                      <p className="font-display text-base font-extrabold uppercase text-[#2B2927] truncate leading-tight mt-0.5">
                        {work.tabLabel}
                      </p>
                    </div>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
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
