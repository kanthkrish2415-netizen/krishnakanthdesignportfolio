import React, { useState } from 'react';
import { X, Film } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';

export default function ShowreelModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState(PORTFOLIO_DATA.showreelWorks[0].id);

  if (!isOpen) return null;

  const currentWork =
    PORTFOLIO_DATA.showreelWorks.find((w) => w.id === activeTab) ||
    PORTFOLIO_DATA.showreelWorks[0];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2B2927]/45 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative h-full w-full max-w-2xl bg-[#FFFDF9] shadow-2xl flex flex-col overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terracotta accent top bar */}
        <div className="h-2 w-full bg-[#B84A39] shrink-0" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#8C6249]/15">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-widest text-[#B84A39] uppercase">
              STATION 04 // THE SHOWROOM
            </p>
            <h2 className="font-display text-3xl font-extrabold uppercase text-[#2B2927]">
              MOTION &amp; 3D WORKS
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close showroom drawer"
            className="p-2 rounded-full bg-[#F4E9D8] hover:bg-[#e7d6bd] text-[#2B2927] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 4 Tabs */}
        <div className="px-6 pt-4 flex flex-wrap gap-2">
          {PORTFOLIO_DATA.showreelWorks.map((work) => {
            const isSelected = work.id === activeTab;
            return (
              <button
                key={work.id}
                onClick={() => setActiveTab(work.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-[#2B2927] text-[#FFFDF9] shadow-sm'
                    : 'bg-[#F4E9D8] text-[#2B2927]/80 hover:bg-[#ead9bf]'
                }`}
              >
                {work.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Video Player & Details */}
        <div className="p-6 space-y-5 flex-1">
          <div className="overflow-hidden rounded-2xl bg-[#2B2927] shadow-lg aspect-video relative">
            <video
              key={currentWork.videoUrl}
              src={currentWork.videoUrl}
              controls
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#B84A39] bg-[#FFF4E5] px-2.5 py-1 rounded-md">
                <Film className="w-3.5 h-3.5" />
                {currentWork.badge}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {currentWork.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F4E9D8] text-[#2B2927]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <h3 className="font-display text-2xl font-extrabold uppercase text-[#2B2927]">
              {currentWork.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#2B2927]/80">
              {currentWork.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
