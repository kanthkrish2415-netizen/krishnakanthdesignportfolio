import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useProgress } from '@react-three/drei';
import Lenis from 'lenis';
import Experience from './scene/Experience.jsx';
import TicketCard from './components/TicketCard.jsx';
import RouteBar from './components/RouteBar.jsx';
import ShowreelModal from './components/ShowreelModal.jsx';
import ClassicView from './components/ClassicView.jsx';
import VertexCaseStudy from './components/VertexCaseStudy.jsx';
import SmartChefCaseStudy from './components/SmartChefCaseStudy.jsx';
import { PORTFOLIO_DATA } from './data/portfolioData.js';

function getActiveStationIndex(progress) {
  const { stations } = PORTFOLIO_DATA;
  for (let i = stations.length - 1; i >= 0; i--) {
    if (progress >= stations[i].zone[0]) {
      return i;
    }
  }
  return 0;
}

export default function App() {
  const { active: assetsLoading, progress: loadProgress } = useProgress();
  const [isLoading, setIsLoading] = useState(true);
  const [ticketReady, setTicketReady] = useState(false);
  const [classicMode, setClassicMode] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [activeStationIdx, setActiveStationIdx] = useState(0);
  const [uiProgress, setUiProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  // Mutable ref read at 60 FPS inside R3F's useFrame (zero React re-render lag)
  const scrollProgressRef = useRef(0);
  const lenisRef = useRef(null);
  const scrollStopTimerRef = useRef(null);

  // Real asset-aware preloader: stays visible until 3D models load (with 6s safety cap)
  useEffect(() => {
    if (!assetsLoading && loadProgress >= 99) {
      const doneTimer = setTimeout(() => setIsLoading(false), 350);
      const ticketTimer = setTimeout(() => setTicketReady(true), 850);
      return () => {
        clearTimeout(doneTimer);
        clearTimeout(ticketTimer);
      };
    }
  }, [assetsLoading, loadProgress]);

  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      setIsLoading(false);
      setTicketReady(true);
    }, 6500);
    return () => clearTimeout(safetyTimer);
  }, []);

  // Initialize Lenis smooth scroll when in 3D mode
  useEffect(() => {
    if (classicMode) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId;
    let lastUiUpdate = 0;

    lenis.on('scroll', () => {
      setIsScrolling(true);
      if (scrollStopTimerRef.current) clearTimeout(scrollStopTimerRef.current);
      scrollStopTimerRef.current = setTimeout(() => setIsScrolling(false), 280);
    });

    function raf(time) {
      lenis.raf(time);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollProgressRef.current = p;

      // Update lightweight UI state at ~20Hz so RouteBar & active station stay crisp
      if (time - lastUiUpdate > 50) {
        lastUiUpdate = time;
        setUiProgress(p);
        const nextIdx = getActiveStationIndex(p);
        setActiveStationIdx((prev) => (prev !== nextIdx ? nextIdx : prev));
      }

      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      if (scrollStopTimerRef.current) clearTimeout(scrollStopTimerRef.current);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [classicMode]);

  // Pause Lenis scroll when a full-screen case study or modal is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (activeCaseStudy || showreelOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [activeCaseStudy, showreelOpen]);

  const scrollToProgress = useCallback((targetProgress) => {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const targetY = targetProgress * maxScroll;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.35 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  if (classicMode) {
    return <ClassicView onReturnTo3D={() => setClassicMode(false)} />;
  }

  const activeStation = PORTFOLIO_DATA.stations[activeStationIdx];
  const inStationZone =
    uiProgress >= activeStation.zone[0] &&
    uiProgress <= activeStation.zone[1];

  return (
    <div className="relative w-full">
      {/* Minimal Cream Preloader with Tiny Animated Train Progress Bar */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF6E5] transition-opacity duration-700 ${
          isLoading ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-[#B84A39] uppercase mb-2">
          DEPARTING CHENNAI CENTRAL (MAS)
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight uppercase text-[#2B2927]">
          KRISHNAKANTH
        </h1>
        <div className="mt-6 w-60 h-2.5 rounded-full bg-[#8C6249]/20 overflow-hidden relative">
          <div
            className="h-full rounded-full bg-[#B84A39] transition-all duration-300 ease-out"
            style={{ width: `${Math.max(12, Math.round(loadProgress))}%` }}
          />
        </div>
        <p className="mt-3 font-mono text-[11px] font-bold tracking-[0.18em] text-[#8C6249] uppercase">
          LOADING 3D WORLD • {Math.round(loadProgress)}%
        </p>
      </div>

      {/* 3D Isometric Clay Experience Canvas */}
      <Experience scrollProgressRef={scrollProgressRef} />

      {/* Top Navigation Bar */}
      <header className="fixed top-0 inset-x-0 z-30 px-5 md:px-10 h-16 md:h-20 flex items-center justify-between pointer-events-none">
        <button
          onClick={() => scrollToProgress(0)}
          className="pointer-events-auto font-display text-xl md:text-2xl font-extrabold tracking-wide uppercase text-[#2B2927] hover:text-[#B84A39] transition-colors"
        >
          KRISHNAKANTH
        </button>

        <nav className="hidden md:flex items-center gap-8 pointer-events-auto font-display text-sm font-bold tracking-widest uppercase text-[#2B2927]/85">
          <button
            onClick={() => scrollToProgress(0.19)}
            className="hover:text-[#B84A39] transition-colors"
          >
            ABOUT
          </button>
          <button
            onClick={() => scrollToProgress(0.36)}
            className="flex items-center gap-2 hover:text-[#B84A39] transition-colors"
          >
            <span>THE ROUTE</span>
            <span className="w-12 h-1.5 rounded-full bg-[#2B2927]/15 overflow-hidden inline-block">
              <span
                className="block h-full bg-[#B84A39]"
                style={{ width: `${Math.round(uiProgress * 100)}%` }}
              />
            </span>
          </button>
          <button
            onClick={() => scrollToProgress(1.0)}
            className="hover:text-[#B84A39] transition-colors"
          >
            TERMINUS
          </button>
        </nav>

        <div className="hidden md:block w-28" aria-hidden="true" />
      </header>

      {/* Giant Left-Side Editorial Background Typography — Staggered Blurry Letter Fade-In/Out for All Stations */}
      <div className="fixed left-5 md:left-12 top-20 md:top-[22%] z-10 pointer-events-none select-none max-w-[65vw] md:max-w-[44vw]">
        {PORTFOLIO_DATA.stations.map((stn) => {
          const isVisible =
            stn.id === 'mas'
              ? uiProgress < 0.055
              : uiProgress >= stn.zone[0] && uiProgress <= stn.zone[1];

          return (
            <div
              key={stn.id}
              className="absolute left-0 top-0 w-max max-w-[65vw] md:max-w-[44vw]"
              aria-hidden={!isVisible}
            >
              <h2
                aria-label={stn.headline}
                className="font-display text-5xl sm:text-7xl md:text-[6.2rem] font-extrabold uppercase leading-[0.9] tracking-tight text-[#2B2927] drop-shadow-[0_2px_12px_rgba(255,246,229,0.5)] flex flex-wrap"
              >
                {stn.headline.split('').map((char, idx) => (
                  <span
                    key={idx}
                    style={{
                      transitionDelay: `${idx * 32}ms`,
                      filter: isVisible ? 'blur(0px)' : 'blur(12px)',
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible
                        ? 'translateY(0px) scale(1)'
                        : 'translateY(-10px) scale(0.93)',
                    }}
                    className="inline-block transition-all duration-500 ease-out will-change-[opacity,filter,transform]"
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </h2>
              <p
                style={{
                  transitionDelay: isVisible ? '220ms' : '120ms',
                  filter: isVisible ? 'blur(0px)' : 'blur(8px)',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0px)' : 'translateY(-6px)',
                }}
                className="mt-2 font-display text-base sm:text-xl md:text-2xl font-bold uppercase tracking-[0.08em] text-[#2B2927]/85 transition-all duration-500 ease-out"
              >
                {stn.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Orchestrated Frosted Glass Handwritten Note — Synced with Each Station's Heading Fade-In / Fade-Out */}
      <div className="fixed left-5 md:left-12 top-[48%] md:top-[50%] -translate-y-1/2 z-20 pointer-events-none select-none">
        {PORTFOLIO_DATA.stations.map((stn) => {
          const notesByStation = {
            depot: 'Hey Hi, have an overview of what I can do',
            vertex: 'Unifying enterprise workflows into one calm hub',
            'smart-chef': 'Cooking made effortless with an AI companion',
            showreel: '3D, motion & visual storytelling in action',
            terminus: "Thanks for riding along — let's build together!",
          };
          const noteText = notesByStation[stn.id];
          if (!noteText) return null;

          const isVisible = uiProgress >= stn.zone[0] && uiProgress <= stn.zone[1];

          return (
            <div
              key={`${stn.id}-frosted-note`}
              aria-hidden={!isVisible}
              style={{
                transitionDelay: isVisible ? '180ms' : '60ms',
                filter: isVisible ? 'blur(0px)' : 'blur(10px)',
                opacity: isVisible ? 1 : 0,
                transform: isVisible
                  ? 'translateY(-50%) scale(1)'
                  : 'translateY(calc(-50% - 8px)) scale(0.96)',
              }}
              className="absolute left-0 top-1/2 w-[285px] md:w-[310px] rounded-2xl bg-white/45 backdrop-blur-xl border border-white/65 shadow-[0_18px_40px_-12px_rgba(43,41,39,0.12)] px-5 py-4 transition-all duration-500 ease-out will-change-[opacity,filter,transform]"
            >
              <div className="flex items-start gap-3">
                <span className="mt-2 h-6 w-1 shrink-0 rounded-full bg-[#B84A39]/75" />
                <p className="font-handwritten text-2xl md:text-[1.75rem] font-bold leading-snug text-[#2B2927]">
                  {noteText}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right-Side Physical Notched Train Ticket Overlay */}
      <TicketCard
        station={activeStation}
        visible={ticketReady && inStationZone}
        onScrollToProgress={scrollToProgress}
        onOpenShowreel={() => setShowreelOpen(true)}
        onOpenCaseStudy={(id) => setActiveCaseStudy(id)}
      />

      {/* Fixed Bottom 6-Node Route Progress Bar */}
      <RouteBar
        progress={uiProgress}
        activeIndex={activeStationIdx}
        onSelectStation={scrollToProgress}
      />

      {/* Station 04 Showreel 4-Tab Slide-Over Drawer */}
      <ShowreelModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
      />

      {/* Redesigned Sunlit Editorial Case Studies */}
      {activeCaseStudy === 'vertex' && (
        <VertexCaseStudy
          onClose={() => setActiveCaseStudy(null)}
          onOpenSmartChef={() => setActiveCaseStudy('smart-chef')}
        />
      )}
      {activeCaseStudy === 'smart-chef' && (
        <SmartChefCaseStudy
          onClose={() => setActiveCaseStudy(null)}
          onOpenVertex={() => setActiveCaseStudy('vertex')}
        />
      )}

      {/* Tall Invisible Scroll Track (600vh) driven by Lenis */}
      <div className="relative z-0 h-[600vh] w-full pointer-events-none" aria-hidden="true" />
    </div>
  );
}
