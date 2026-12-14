import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChefHat,
  ExternalLink,
  Heart,
  RotateCcw,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

const LIVE_PROTOTYPE_URL = './smart-chef-prototype/index.html';

function PhoneMockup({
  src,
  title,
  interactive = false,
  scale = 0.62,
  className = '',
}) {
  const screenW = 390;
  const screenH = 812;
  const scaledW = Math.round(screenW * scale);
  const scaledH = Math.round(screenH * scale);

  return (
    <div
      className={`relative inline-block select-none shrink-0 rounded-[2.2rem] border-[6px] border-[#1C1917] bg-[#FAF6F1] shadow-[0_20px_50px_rgba(28,25,23,0.18)] overflow-hidden ${className}`}
      style={{ width: scaledW + 12, height: scaledH + 12 }}
    >
      <div
        className="relative overflow-hidden bg-[#FAF6F1]"
        style={{ width: scaledW, height: scaledH }}
      >
        <iframe
          src={src}
          title={title}
          loading="lazy"
          scrolling={interactive ? 'auto' : 'no'}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: `${screenW}px`,
            height: `${screenH}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className={`border-0 block ${interactive ? 'pointer-events-auto' : 'pointer-events-none'}`}
        />
      </div>
    </div>
  );
}

export default function SmartChefCaseStudy({ onClose, onOpenVertex }) {
  const scrollContainerRef = useRef(null);
  const [readProgress, setReadProgress] = useState(0);
  const [protoKey, setProtoKey] = useState(0);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = Math.max(1, el.scrollHeight - el.clientHeight);
      setReadProgress(Math.min(100, Math.round((el.scrollTop / max) * 100)));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = scrollContainerRef.current?.querySelector(`#${id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      ref={scrollContainerRef}
      data-lenis-prevent
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-gradient-to-b from-[#FFF6E5] via-[#FFF9EE] to-[#F3F9FD] text-[#2B2927]"
    >
      {/* Sticky Sunlit Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FFF6E5]/90 backdrop-blur-md border-b border-[#8C6249]/15">
        <div className="max-w-6xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-[#2B2927] hover:bg-[#B84A39] text-[#FFF6E5] px-4 py-2 font-display text-xs md:text-sm font-bold uppercase tracking-wider transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to 3D Journey</span>
          </button>

          <nav className="hidden lg:flex items-center gap-6 font-mono text-[11px] font-bold uppercase tracking-wider text-[#2B2927]/70">
            <button onClick={() => scrollToSection('sc-brief')} className="hover:text-[#B84A39] transition-colors">
              01 Brief
            </button>
            <button onClick={() => scrollToSection('sc-findings')} className="hover:text-[#B84A39] transition-colors">
              02 Findings
            </button>
            <button onClick={() => scrollToSection('sc-solutions')} className="hover:text-[#B84A39] transition-colors">
              03 Solutions
            </button>
            <button onClick={() => scrollToSection('sc-prototype')} className="hover:text-[#B84A39] transition-colors">
              04 Prototype
            </button>
            <button onClick={() => scrollToSection('sc-value')} className="hover:text-[#B84A39] transition-colors">
              05 Value
            </button>
          </nav>

          <a
            href={LIVE_PROTOTYPE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F6C343] hover:bg-[#eab32b] text-[#2B2927] px-4 py-2 font-display text-xs md:text-sm font-extrabold uppercase tracking-wider transition-colors shadow-sm"
          >
            <span>Live Prototype</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
        {/* Reading Progress Bar */}
        <div className="h-[3px] w-full bg-[#8C6249]/10">
          <div
            className="h-full bg-[#B84A39] transition-all duration-150"
            style={{ width: `${readProgress}%` }}
          />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 md:px-10 py-12 md:py-16 space-y-20 md:space-y-28">
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#B84A39]/10 border border-[#B84A39]/20 px-3.5 py-1">
              <span className="w-2 h-2 rounded-full bg-[#B84A39]" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#B84A39]">
                Case Study 02 // Consumer UX/UI Redesign
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase leading-[0.92] tracking-tight text-[#2B2927]">
              Redesigning a{' '}
              <span className="text-[#B84A39]">recipe app</span> for joy &amp; growth.
            </h1>

            <p className="text-base md:text-lg leading-relaxed text-[#2B2927]/80">
              Enhancing user engagement, recipe discovery, and natural revenue for an established culinary app — without compromising the experience loyal cooks already love.
            </p>

            {/* Clean Metadata Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {[
                { label: 'Role', value: 'Lead UI/UX Designer' },
                { label: 'Timeline', value: '1 Week Sprint' },
                { label: 'Focus', value: 'UX + Monetization' },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl bg-[#FFFDF9] border border-[#8C6249]/15 px-3.5 py-3 shadow-sm"
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8C6249]">
                    {m.label}
                  </p>
                  <p className="font-display text-base font-bold uppercase text-[#2B2927] mt-0.5">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Hero Visual: Single Centered Splash Screen Phone */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-gradient-to-br from-[#FFFDF9] to-[#F4E9D8]/70 border border-[#8C6249]/20 p-6 md:p-8 shadow-[0_18px_45px_rgba(140,98,73,0.12)] flex items-center justify-center overflow-hidden">
              <PhoneMockup
                src={`${LIVE_PROTOTYPE_URL}?embed=1&view=splash`}
                title="Smart Chef Splash Screen"
                scale={0.62}
              />
            </div>
          </div>
        </section>

        {/* 01 // THE BRIEF & CORE CHALLENGE */}
        <section id="sc-brief" className="scroll-mt-24 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
              01 // The Brief
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
              Grow revenue without <span className="text-[#8C6249]">breaking the kitchen flow.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 rounded-2xl bg-[#FFFDF9] border border-[#8C6249]/15 p-6 md:p-8 shadow-sm space-y-5">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8C6249]">
                  THE CLIENT
                </p>
                <p className="text-sm md:text-base leading-relaxed text-[#2B2927]/80 mt-1.5">
                  An established recipe platform with a loyal user base and a growing library spanning local and international cuisines.
                </p>
              </div>
              <blockquote className="rounded-2xl bg-[#FFF8EE] border-l-4 border-[#B84A39] p-5 font-handwritten text-2xl text-[#2B2927] leading-snug">
                &ldquo;I want to increase revenue from my existing platform, but I don&apos;t want monetization to come at the cost of my users&apos; experience.&rdquo;
              </blockquote>
            </div>

            <div className="md:col-span-5 rounded-2xl bg-[#2B2927] text-[#FFF6E5] p-6 md:p-8 shadow-sm flex flex-col justify-between space-y-4">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#F6C343]">
                THE CORE CHALLENGE
              </p>
              <p className="font-display text-2xl md:text-3xl font-extrabold uppercase leading-tight">
                How might we create new business opportunities within the recipe journey without frustrating users who already love the app?
              </p>
              <p className="text-xs text-[#FFF6E5]/70">
                Goal: Turn passive single-recipe visits into habitual discovery &amp; utility-first monetization.
              </p>
            </div>
          </div>
        </section>

        {/* 02 // RESEARCH FINDINGS & OPPORTUNITIES */}
        <section id="sc-findings" className="scroll-mt-24 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
                02 // Research &amp; Findings
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
                Three friction points across <span className="text-[#8C6249]">the cooking journey.</span>
              </h2>
              <p className="text-sm md:text-base text-[#2B2927]/75 max-w-xl pt-1">
                From empty-fridge panic to overwhelming recipe piles, users were hitting friction right before they even turned on the stove.
              </p>
            </div>

            <div className="lg:col-span-5">
              <figure className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-3 shadow-sm">
                <img
                  src="./assets/food-app/clay-problem.jpg"
                  alt="Clay diorama showing recipe overload and empty fridge friction"
                  className="w-full h-52 object-cover rounded-2xl"
                />
                <figcaption className="pt-2.5 px-2 font-handwritten text-xl text-[#B84A39]">
                  Before: empty fridge, recipe overload &amp; kitchen stress
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                icon: Heart,
                title: 'Discovery Ends Too Early',
                observation:
                  '70% of sessions are single-recipe views. Users grab one dish and exit, leaving low weekly retention.',
                opportunity:
                  'Give users an emotional, effortless reason to keep browsing via mood-based recommendations.',
              },
              {
                num: '02',
                icon: Search,
                title: 'Library Causes Decision Fatigue',
                observation:
                  'With hundreds of cuisines, users struggle to filter by what they actually have in their fridge or time available.',
                opportunity:
                  'Introduce a Smart Chef companion that suggests recipes from existing fridge ingredients.',
              },
              {
                num: '03',
                icon: ShoppingBag,
                title: 'Ads Break the Cooking Flow',
                observation:
                  'Users leave the app to order missing ingredients on grocery apps, while banner ads interrupt cooking.',
                opportunity:
                  'Offer one-tap 10-minute grocery delivery (Zepto) right at the moment ingredients are checked.',
              },
            ].map((f) => (
              <article
                key={f.num}
                className="rounded-2xl bg-[#FFFDF9] border border-[#8C6249]/15 p-6 shadow-sm flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#B84A39]">FINDING {f.num}</span>
                    <div className="w-8 h-8 rounded-lg bg-[#F6C343]/25 flex items-center justify-center">
                      <f.icon className="w-4 h-4 text-[#B84A39]" />
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-extrabold uppercase text-[#2B2927]">
                    {f.title}
                  </h3>
                  <div className="space-y-3 pt-1">
                    <div className="rounded-xl bg-[#FFF8EE] p-3.5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8C6249]">
                        Observation
                      </p>
                      <p className="text-xs leading-relaxed text-[#2B2927]/80 mt-1">{f.observation}</p>
                    </div>
                    <div className="rounded-xl bg-[#E7F5EE] p-3.5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2E7D5B]">
                        Opportunity
                      </p>
                      <p className="text-xs leading-relaxed text-[#2B2927]/85 mt-1">{f.opportunity}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 03 // DESIGNED SOLUTIONS (WITH REAL UI MOCKUPS) */}
        <section id="sc-solutions" className="scroll-mt-24 space-y-12">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
              03 // The Solutions
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
              Three focused updates that <span className="text-[#8C6249]">serve both cooks &amp; business.</span>
            </h2>
          </div>

          {/* Solution 01 */}
          <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-6 md:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block rounded-full bg-[#B84A39]/10 text-[#B84A39] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                Solution 01 // Increase Engagement
              </span>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#2B2927]">
                Mood-Based Recipe Discovery
              </h3>
              <p className="text-sm leading-relaxed text-[#2B2927]/75">
                Instead of forcing tired users to think of dish names, emotional mood filters let them tap how they feel and immediately receive curated comfort, quick, or celebratory feeds.
              </p>
              <ul className="space-y-2 text-sm text-[#2B2927]/85">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span>Tap a mood pill to surface tailored recipes in 1 second</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span>Contextual nudges give users a natural reason to return</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7 flex flex-wrap items-center justify-center gap-5 bg-[#FFF8EE] rounded-2xl p-6 border border-[#8C6249]/15">
              <PhoneMockup
                src={`${LIVE_PROTOTYPE_URL}?embed=1&view=mood`}
                title="Mood Selection Popup"
                scale={0.54}
              />
              <PhoneMockup
                src={`${LIVE_PROTOTYPE_URL}?embed=1&view=home`}
                title="Personalized Mood Feed"
                scale={0.54}
              />
            </div>
          </div>

          {/* Solution 02 */}
          <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-6 md:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 flex items-center justify-center bg-[#FFF8EE] rounded-2xl p-6 border border-[#8C6249]/15">
              <PhoneMockup
                src={`${LIVE_PROTOTYPE_URL}?embed=1&view=ask`}
                title="Smart Chef AI Companion"
                scale={0.62}
              />
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
              <span className="inline-block rounded-full bg-[#F6C343]/30 text-[#9A6B11] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                Solution 02 // Improve Discovery
              </span>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#2B2927]">
                Smart Chef AI Companion
              </h3>
              <p className="text-sm leading-relaxed text-[#2B2927]/75">
                A friendly kitchen assistant that turns whatever is already in your fridge into cookable recipes — reducing decision fatigue and food waste.
              </p>
              <ul className="space-y-2.5 text-sm text-[#2B2927]/85">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span><strong>Fridge Assistant:</strong> Match recipes to ingredients you already own.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span><strong>Hands-Free Voice Mode:</strong> &ldquo;Tap to Read&rdquo; steps aloud while cooking.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span><strong>Smart Servings:</strong> Auto-scales ingredient weights for any crowd size.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Solution 03 */}
          <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-6 md:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block rounded-full bg-[#2E7D5B]/15 text-[#2E7D5B] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                Solution 03 // Natural Revenue
              </span>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#2B2927]">
                One-Tap Zepto Grocery Delivery
              </h3>
              <p className="text-sm leading-relaxed text-[#2B2927]/75">
                Instead of intrusive banner ads, we turned missing ingredients into a utility: check off what you have and order the rest in 10 minutes via Zepto.
              </p>
              <ul className="space-y-2.5 text-sm text-[#2B2927]/85">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span><strong>Ingredient Checklist:</strong> Tick off pantry items to isolate what&apos;s missing.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span><strong>10-Minute Checkout:</strong> Missing items auto-bundle into a 1-tap Zepto cart.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                  <span><strong>Win-Win Monetization:</strong> Feels helpful to cooks while driving affiliate revenue.</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-6 flex items-center justify-center bg-[#FFF8EE] rounded-2xl p-6 border border-[#8C6249]/15">
              <PhoneMockup
                src={`${LIVE_PROTOTYPE_URL}?embed=1&view=zepto`}
                title="Zepto Grocery Integration Checkout"
                scale={0.62}
              />
            </div>
          </div>
        </section>

        {/* 04 // LIVE INTERACTIVE MOBILE PROTOTYPE */}
        <section id="sc-prototype" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
                04 // Interactive Prototype
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
                Try the live <span className="text-[#8C6249]">Smart Chef mobile app.</span>
              </h2>
            </div>

            <a
              href={LIVE_PROTOTYPE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#2B2927] hover:bg-[#B84A39] text-[#FFF6E5] px-5 py-2.5 font-display text-sm font-extrabold uppercase tracking-wider transition-colors self-start"
            >
              <span>Open Full-Screen</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-6 md:p-10 shadow-[0_18px_45px_rgba(140,98,73,0.12)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive iPhone Hardware Embed */}
            <div className="lg:col-span-7 flex flex-col items-center gap-4">
              <div className="flex items-center justify-between w-full max-w-[355px]">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E7F5EE] border border-[#2E7D5B]/25 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#2E7D5B]">
                  <span className="w-2 h-2 rounded-full bg-[#2E7D5B] animate-pulse" />
                  Live Interactive Phone — Tap to Try
                </span>
                <button
                  type="button"
                  onClick={() => setProtoKey((k) => k + 1)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F4E9D8] hover:bg-[#E7D8C3] text-[#2B2927] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  Restart
                </button>
              </div>

              <PhoneMockup
                key={protoKey}
                src={`${LIVE_PROTOTYPE_URL}?embed=1`}
                title="Smart Chef Interactive Mobile Prototype"
                interactive
                scale={0.9}
              />
            </div>

            {/* Prototype Guide */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F6C343]/25 text-[#2B2927] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                <Smartphone className="w-3.5 h-3.5 text-[#B84A39]" />
                <span>Clickable React Prototype</span>
              </div>
              <h3 className="font-display text-3xl font-extrabold uppercase leading-tight text-[#2B2927]">
                Explore every flow hands-on
              </h3>
              <p className="text-sm leading-relaxed text-[#2B2927]/75">
                Interact directly inside the phone frame on the left, or launch it in a dedicated tab to test the complete end-to-end cooking experience.
              </p>
              <ul className="space-y-3 text-sm text-[#2B2927]/85">
                {[
                  'Pick your mood on the Home screen to filter curated dishes',
                  'Open the Fridge Assistant to match ingredients you already own',
                  'Tap into any recipe to try hands-free Cooking Mode & Cooking SOS',
                  'Check off pantry items and test 1-tap Zepto Grocery Checkout',
                ].map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <a
                  href={LIVE_PROTOTYPE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F6C343] hover:bg-[#eab32b] text-[#2B2927] px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wider transition-colors shadow-sm"
                >
                  <span>Launch Live Prototype</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 05 // USER + BUSINESS VALUE */}
        <section id="sc-value" className="scroll-mt-24 space-y-10 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#2E7D5B]">
                05 // User + Business Value
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
                Effortless cooking, <span className="text-[#8C6249]">natural growth.</span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <figure className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-3 shadow-sm">
                <img
                  src="./assets/food-app/clay-solution.png"
                  alt="Clay diorama showing calm cooking and 10-minute grocery delivery"
                  className="w-full h-48 object-cover rounded-2xl"
                />
                <figcaption className="pt-2.5 px-2 font-handwritten text-xl text-[#2E7D5B]">
                  After: joyful cooking + 10-min grocery delivery
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-7 shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#B84A39]/10 text-[#B84A39] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                <Heart className="w-3.5 h-3.5" /> For the User
              </div>
              <ul className="space-y-2.5 text-sm text-[#2B2927]/85">
                {[
                  'A calmer, more useful end-to-end cooking journey',
                  'Relevant recipes matched to mood and fridge contents',
                  'Hands-free voice guidance while cooking',
                  'Zero friction between choosing a recipe and getting ingredients',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B84A39] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-7 shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#2E7D5B]/15 text-[#2E7D5B] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                <TrendingUp className="w-3.5 h-3.5" /> For the Business
              </div>
              <ul className="space-y-2.5 text-sm text-[#2B2927]/85">
                {[
                  'Higher session depth and repeat weekly engagement',
                  'Deeper discovery across the existing recipe library',
                  'Natural, utility-driven monetization via Zepto partnerships',
                  'Zero trust erosion from disruptive ad placements',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Closing Quote + Navigation Footer */}
          <div className="rounded-3xl bg-[#2B2927] text-[#FFF6E5] p-8 md:p-12 text-center space-y-6">
            <img
              src="./assets/food-app/logo_transparent.png"
              alt="Smart Chef Logo"
              className="w-12 h-12 mx-auto object-contain"
            />
            <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase leading-tight max-w-3xl mx-auto">
              &ldquo;By improving the moments around cooking, the product creates real value for users{' '}
              <span className="text-[#F6C343]">without compromising the experience for monetization.</span>&rdquo;
            </blockquote>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href={LIVE_PROTOTYPE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F6C343] hover:bg-[#eab32b] text-[#2B2927] px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wider transition-colors"
              >
                <span>Launch Interactive Prototype</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                onClick={onOpenVertex}
                className="inline-flex items-center gap-2 rounded-full bg-[#FFF6E5]/15 hover:bg-[#FFF6E5]/25 text-[#FFF6E5] px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wider transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous: Vertex Case Study</span>
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
