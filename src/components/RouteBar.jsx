import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';

export default function RouteBar({ progress, activeIndex, onSelectStation }) {
  const { stations } = PORTFOLIO_DATA;

  return (
    <nav
      aria-label="Railway route progress"
      className="fixed bottom-4 left-4 right-4 md:left-10 md:right-10 z-20 select-none"
    >
      <div className="relative mx-auto max-w-6xl pt-5 pb-1">
        {/* Background Rail Track */}
        <div className="h-[2px] w-full bg-[#2B2927]/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#B84A39] transition-all duration-150 ease-out"
            style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }}
          />
        </div>

        {/* 6 Clickable Station Nodes */}
        <div className="absolute inset-x-0 top-5 -translate-y-1/2 flex items-center justify-between">
          {stations.map((stn, idx) => {
            const isPassed = progress >= stn.scrollTarget - 0.03;
            const isActive = idx === activeIndex;

            return (
              <button
                key={stn.id}
                onClick={() => onSelectStation(stn.scrollTarget)}
                className="group relative flex flex-col items-center focus:outline-none"
                title={`Jump to ${stn.name}`}
              >
                {/* Station label above node */}
                <span
                  className={`absolute -top-6 whitespace-nowrap font-display text-[11px] md:text-xs font-bold tracking-wider uppercase transition-colors ${
                    isActive
                      ? 'text-[#2B2927]'
                      : isPassed
                      ? 'text-[#2B2927]/70'
                      : 'text-[#2B2927]/35 group-hover:text-[#2B2927]/70'
                  }`}
                >
                  {stn.shortLabel}
                </span>

                {/* Circular Node */}
                <span
                  className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                    isActive
                      ? 'bg-[#E28743] border-[#2B2927] scale-125 shadow-sm'
                      : isPassed
                      ? 'bg-[#E28743] border-[#2B2927]/80'
                      : 'bg-white border-[#2B2927]/25 group-hover:border-[#B84A39]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
