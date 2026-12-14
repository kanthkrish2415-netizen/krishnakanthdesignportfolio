import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Linkedin,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';

export default function TicketCard({
  station,
  visible,
  onScrollToProgress,
  onOpenShowreel,
  onOpenCaseStudy,
}) {
  const [copied, setCopied] = useState(false);

  if (!station) return null;

  const { designer } = PORTFOLIO_DATA;
  const { ticket } = station;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(designer.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrimaryCta = () => {
    if (ticket.ctaAction === 'scrollNext') {
      const idx = PORTFOLIO_DATA.stations.findIndex((s) => s.id === station.id);
      const next = PORTFOLIO_DATA.stations[Math.min(idx + 1, PORTFOLIO_DATA.stations.length - 1)];
      onScrollToProgress(next.scrollTarget);
    } else if (ticket.ctaAction === 'openShowreel') {
      onOpenShowreel();
    } else if (ticket.ctaAction === 'returnStart') {
      onScrollToProgress(0);
    } else if (
      ticket.ctaAction === 'external' &&
      (station.id === 'vertex' || station.id === 'smart-chef') &&
      onOpenCaseStudy
    ) {
      onOpenCaseStudy(station.id);
    } else if (ticket.ctaAction === 'external' && ticket.url) {
      window.open(ticket.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <aside
      aria-label={`Station ticket for ${station.name}`}
      className={`fixed z-30 transition-opacity duration-300
        bottom-20 left-4 right-4 md:left-auto md:right-6 md:bottom-auto md:top-6
        ${station.isAboutCard ? 'md:w-[355px]' : 'md:w-[272px]'}
        ${visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
    >
      {/* Thermal Ticket Printer Housing — Ticket Emerges Directly Out of the Inner Dark Slit */}
      <div className="relative">
        {/* Outer Printer Bezel + Inner Dark Slot Hole */}
        <div className="-mx-2.5 h-4 rounded-full bg-[#2B2927] shadow-md flex items-center justify-center px-3 relative z-10">
          <div className="w-full h-1.5 rounded-full bg-[#0E0D0C] shadow-inner" />
        </div>

        {/* Overflow-hidden Mask Starting Right Inside the Dark Slit (z-20 in front of lower bezel lip) */}
        <div className="-mt-[9px] relative z-20 overflow-hidden">
          <div
            key={`${station.id}-${visible ? 'in' : 'out'}`}
            className={`ticket-notched !rounded-t-none overflow-hidden ${visible ? 'animate-ticket-print' : ''}`}
          >
            {/* Subtle Inner Slot Shadow Cast on Top of the Paper */}
            <div className="h-3 w-full bg-[#B84A39] shadow-[inset_0_3px_4px_rgba(0,0,0,0.3)]" />

            <div className="px-6 py-5">
          {/* Station 01: Professional Summary & 4-Pillar Card */}
          {station.isAboutCard ? (
            <div className="space-y-3">
              <div>
                <p className="font-mono text-[10px] font-bold tracking-widest text-[#B84A39] uppercase">
                  01 // PROFESSIONAL SUMMARY
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#2B2927]/85">
                  {designer.summary}
                </p>
              </div>

              <div className="ticket-divider pt-3 grid grid-cols-1 gap-2">
                {designer.pillars.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="rounded-lg bg-[#FFF8EE] px-3 py-2 border border-[#8C6249]/15"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] font-bold text-[#B84A39]">
                        {pillar.index}
                      </span>
                      <span className="font-display text-sm font-bold uppercase tracking-wide text-[#2B2927]">
                        {pillar.title}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#2B2927]/75 leading-snug mt-0.5">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>

              <button
                onClick={handlePrimaryCta}
                className="w-full rounded-lg bg-[#F6C343] hover:bg-[#eab32b] active:scale-[0.98] transition-all py-2.5 px-3 font-display text-sm font-extrabold uppercase tracking-wider text-[#2B2927] shadow-sm flex items-center justify-center gap-1.5"
              >
                <span>{ticket.ctaLabel}</span>
              </button>
            </div>
          ) : station.isTerminus ? (
            /* Station 05: Terminus Contact & Return Card */
            <div className="space-y-3">
              <div>
                <p className="font-mono text-[10px] font-bold tracking-widest text-[#B84A39] uppercase">
                  {ticket.topLabel}
                </p>
                <h3 className="font-display text-2xl font-extrabold uppercase leading-tight text-[#2B2927]">
                  LET&apos;S BUILD SOMETHING GREAT
                </h3>
              </div>

              <div className="ticket-divider pt-3 space-y-2">
                <a
                  href={designer.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between w-full rounded-lg bg-[#FFF8EE] hover:bg-[#F4E9D8] px-3 py-2 text-xs font-bold text-[#2B2927] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                    LinkedIn
                  </span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="flex items-center justify-between w-full rounded-lg bg-[#FFF8EE] hover:bg-[#F4E9D8] px-3 py-2 text-xs font-bold text-[#2B2927] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#B84A39]" />
                    {copied ? 'Email Copied!' : 'Copy Email'}
                  </span>
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3 h-3 opacity-60" />
                  )}
                </button>

                <a
                  href={designer.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between w-full rounded-lg bg-[#FFF8EE] hover:bg-[#F4E9D8] px-3 py-2 text-xs font-bold text-[#2B2927] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Download className="w-3.5 h-3.5 text-[#8C6249]" />
                    Resume / CV
                  </span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </div>

              <div className="ticket-divider pt-3">
                <button
                  onClick={handlePrimaryCta}
                  className="w-full rounded-lg bg-[#F6C343] hover:bg-[#eab32b] active:scale-[0.98] transition-all py-2.5 px-3 font-display text-sm font-extrabold uppercase tracking-wider text-[#2B2927] shadow-sm flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>RETURN TO MAS</span>
                </button>
              </div>
            </div>
          ) : (
            /* Standard Physical Train Ticket (MAS, Vertex, Smart Chef, Showreel) */
            <div className="space-y-3">
              <div>
                <p className="font-mono text-[10px] font-bold tracking-widest text-[#B84A39] uppercase">
                  {ticket.topLabel}
                </p>
                <h3 className="font-display text-2xl font-extrabold uppercase leading-[1.05] text-[#2B2927] mt-0.5">
                  {ticket.stationTitle}
                </h3>
              </div>

              <div className="ticket-divider pt-2.5">
                <p className="font-mono text-[10px] font-bold tracking-widest text-[#B84A39] uppercase">
                  {ticket.midLabel}
                </p>
                <p className="font-display text-2xl font-extrabold uppercase leading-tight text-[#2B2927]">
                  {ticket.midValue}
                </p>
              </div>

              <div className="ticket-divider pt-2.5">
                <p className="font-mono text-[10px] font-bold tracking-widest text-[#B84A39] uppercase">
                  {ticket.bottomLabel}
                </p>
                <p className="font-display text-xl font-extrabold uppercase leading-tight text-[#2B2927]">
                  {ticket.bottomValue}
                </p>
              </div>

              <button
                onClick={handlePrimaryCta}
                className="w-full rounded-lg bg-[#F6C343] hover:bg-[#eab32b] active:scale-[0.98] transition-all py-2.5 px-3 font-display text-sm font-extrabold uppercase tracking-wider text-[#2B2927] shadow-sm flex items-center justify-center gap-1.5"
              >
                <span>{ticket.ctaLabel}</span>
                {ticket.ctaAction === 'external' && <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </div>
          )}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
