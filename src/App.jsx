import React, { useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';
import Experience from './scene/Experience.jsx';
import TicketCard from './components/TicketCard.jsx';
import RouteBar from './components/RouteBar.jsx';
import ShowreelModal from './components/ShowreelModal.jsx';
import ClassicView from './components/ClassicView.jsx';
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
  const [isLoading, setIsLoading] = useState(true);
  const [classicMode, setClassicMode] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [activeStationIdx, setActiveStationIdx] = useState(0);
  const [uiProgress, setUiProgress] = useState(0);

  // Mutable ref read at 60 FPS inside R3F's useFrame (zero React re-render lag)
  const scrollProgressRef = useRef(0);
  const lenisRef = useRef(null);

  // Minimal cream preloader fade-out
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1100);
    return () => clearTimeout(timer);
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
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [classicMode]);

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
    uiProgress >= activeStation.zone[0] - 0.02 &&
    uiProgress <= activeStation.zone[1] + 0.03;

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
        <div className="mt-6 w-52 h-2 rounded-full bg-[#8C6249]/20 overflow-hidden relative">
          <div className="h-full w-16 rounded-full bg-[#B84A39] animate-train-loader" />
        </div>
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
            onClick={() => scrollToProgress(0.24)}
            className="hover:text-[#B84A39] transition-colors"
          >
            ABOUT
          </button>
          <button
            onClick={() => scrollToProgress(0.45)}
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

        <button
          onClick={() => setClassicMode(true)}
          className="pointer-events-auto rounded-full bg-[#FFF9EF]/95 hover:bg-white text-[#2B2927] px-4 md:px-5 py-2 font-display text-xs md:text-sm font-extrabold tracking-wider uppercase shadow-md border border-[#8C6249]/15 transition-all hover:scale-[1.03] active:scale-[0.98]"
        >
          SKIP TOUR
        </button>
      </header>

      {/* Giant Left-Side Editorial Background Typography */}
      <div className="fixed left-5 md:left-12 top-20 md:top-[22%] z-10 pointer-events-none select-none max-w-[65vw] md:max-w-[44vw]">
        <div
          key={activeStation.id}
          className="transition-all duration-500 ease-out"
        >
          <h2 className="font-display text-5xl sm:text-7xl md:text-[6.2rem] font-extrabold uppercase leading-[0.9] tracking-tight text-[#2B2927] drop-shadow-[0_2px_12px_rgba(255,246,229,0.5)]">
            {activeStation.headline}
          </h2>
          <p className="mt-2 font-display text-base sm:text-xl md:text-2xl font-bold uppercase tracking-[0.08em] text-[#2B2927]/85">
            {activeStation.subtitle}
          </p>
        </div>
      </div>

      {/* Right-Side Physical Notched Train Ticket Overlay */}
      <TicketCard
        station={activeStation}
        visible={inStationZone}
        onScrollToProgress={scrollToProgress}
        onOpenShowreel={() => setShowreelOpen(true)}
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

      {/* Tall Invisible Scroll Track (600vh) driven by Lenis */}
      <div className="relative z-0 h-[600vh] w-full pointer-events-none" aria-hidden="true" />
    </div>
  );
}
