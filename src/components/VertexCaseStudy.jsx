import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  Folder,
  Inbox,
  Layers,
  Link2,
  Mail,
  MessageSquare,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Table2,
  X,
  Zap,
} from 'lucide-react';

const LIVE_PROTOTYPE_URL =
  'https://kanthkrish2415-netizen.github.io/krishnakanthportfolioworks/vertex-case-study/prototype/index.html';

export default function VertexCaseStudy({ onClose, onOpenSmartChef }) {
  const scrollContainerRef = useRef(null);
  const [readProgress, setReadProgress] = useState(0);
  const [compareMode, setCompareMode] = useState('before');
  const [activeScreen, setActiveScreen] = useState('schedule');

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
            <button onClick={() => scrollToSection('v-problem')} className="hover:text-[#B84A39] transition-colors">
              01 Problem
            </button>
            <button onClick={() => scrollToSection('v-compare')} className="hover:text-[#B84A39] transition-colors">
              02 Before / After
            </button>
            <button onClick={() => scrollToSection('v-decisions')} className="hover:text-[#B84A39] transition-colors">
              03 UX Decisions
            </button>
            <button onClick={() => scrollToSection('v-screens')} className="hover:text-[#B84A39] transition-colors">
              04 Product UI
            </button>
            <button onClick={() => scrollToSection('v-impact')} className="hover:text-[#B84A39] transition-colors">
              05 Impact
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
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#B84A39]/10 border border-[#B84A39]/20 px-3.5 py-1">
              <span className="w-2 h-2 rounded-full bg-[#B84A39]" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#B84A39]">
                Case Study 01 // Enterprise Product Design
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase leading-[0.92] tracking-tight text-[#2B2927]">
              Work was connected.
              <br />
              <span className="text-[#B84A39]">The workflow wasn&apos;t.</span>
            </h1>

            <p className="text-base md:text-lg leading-relaxed text-[#2B2927]/80 max-w-2xl">
              Project Owners and Production Crew were juggling Outlook, Microsoft Teams, and Smartsheet every day — yet critical handoffs, approvals, and client changes kept slipping through the cracks between tools.
            </p>

            {/* Clean Metadata Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                { label: 'Role', value: 'Product Designer' },
                { label: 'Platform', value: 'Enterprise Web App' },
                { label: 'Users', value: 'POs & Production' },
                { label: 'Outcome', value: 'Unified Workflow' },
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

          {/* Right Hero Visual: Clean Sunlit Architecture Diagram */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-6 shadow-[0_18px_45px_rgba(140,98,73,0.12)] space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8C6249]">
                  THE FRAGMENTATION GAP
                </span>
                <span className="rounded-full bg-[#B84A39]/10 text-[#B84A39] px-2.5 py-0.5 font-mono text-[10px] font-bold">
                  3 Siloed Apps
                </span>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    icon: Mail,
                    app: 'Microsoft Outlook',
                    issue: 'Client SLA changes buried in 42+ email threads',
                    badge: 'Communication',
                    color: 'bg-[#E6F4FA] text-[#2B6E91]',
                  },
                  {
                    icon: Calendar,
                    app: 'Microsoft Teams',
                    issue: 'Schedule blocks unlinked to actual tasks or QC',
                    badge: 'Planning',
                    color: 'bg-[#FEF3D6] text-[#9A6B11]',
                  },
                  {
                    icon: Table2,
                    app: 'Smartsheet',
                    issue: 'Manual status updates & constant follow-up pings',
                    badge: 'Tracking',
                    color: 'bg-[#FBEAE7] text-[#B84A39]',
                  },
                ].map((item) => (
                  <div
                    key={item.app}
                    className="rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-3.5 flex items-start gap-3"
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display text-sm font-bold uppercase text-[#2B2927]">
                          {item.app}
                        </p>
                        <span className="font-mono text-[9px] uppercase tracking-wider text-[#8C6249]">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#2B2927]/70 mt-0.5 leading-snug">{item.issue}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#2B2927] text-[#FFF6E5] px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                  <Layers className="w-3.5 h-3.5 text-[#F6C343]" />
                  <span>Unified into Vertex FlowOps</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 // THE REAL PROBLEM */}
        <section id="v-problem" className="scroll-mt-24 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
              01 // The Real Problem
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
              The problem wasn&apos;t the tools.
              <span className="text-[#8C6249]"> It was the space between them.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                tag: 'Broken Handoff Loop',
                title: "Tasks moved forward. The right people didn't know.",
                desc: 'When a Production member finished a 3D pass, Project Owners had to manually check spreadsheets or send follow-up pings. Newly assigned tasks sat unacknowledged in long email chains.',
                note: 'Zero bidirectional trigger between planning and review.',
              },
              {
                num: '02',
                tag: 'High Navigation Tax',
                title: 'Finding the next action took 4+ context switches.',
                desc: 'Project Owners spent up to 40% of their day bridging isolated apps: Outlook → Teams → Smartsheet → Outlook just to confirm a single schedule change.',
                note: 'High-frequency actions buried 4–5 levels deep.',
              },
              {
                num: '03',
                tag: 'Buried Requests',
                title: 'Urgent client SLAs hid inside a busy inbox.',
                desc: 'Critical milestone changes and approval requests were treated like passive conversational emails with no direct path to execution.',
                note: 'Users had to read first, then hunt elsewhere to act.',
              },
            ].map((p) => (
              <article
                key={p.num}
                className="rounded-2xl bg-[#FFFDF9] border border-[#8C6249]/15 p-6 shadow-sm flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#B84A39]">PROBLEM {p.num}</span>
                    <span className="rounded-full bg-[#B84A39]/10 text-[#B84A39] px-2.5 py-0.5 font-mono text-[10px] font-bold">
                      {p.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-extrabold uppercase leading-tight text-[#2B2927]">
                    {p.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#2B2927]/75">{p.desc}</p>
                </div>
                <div className="pt-3 border-t border-[#8C6249]/15">
                  <p className="font-handwritten text-lg text-[#B84A39] leading-snug">→ {p.note}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 02 // BEFORE VS AFTER INTERACTIVE COMPARISON */}
        <section id="v-compare" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
                02 // Before vs. After
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
                From fragmented context switching to a{' '}
                <span className="text-[#B84A39]">single source of action.</span>
              </h2>
            </div>

            {/* Segmented Toggle */}
            <div className="inline-flex rounded-full bg-[#F4E9D8] p-1.5 border border-[#8C6249]/20 self-start">
              <button
                onClick={() => setCompareMode('before')}
                className={`rounded-full px-5 py-2 font-display text-sm font-extrabold uppercase tracking-wider transition-all ${
                  compareMode === 'before'
                    ? 'bg-[#B84A39] text-[#FFF6E5] shadow-sm'
                    : 'text-[#2B2927]/70 hover:text-[#2B2927]'
                }`}
              >
                Before (3 Silos)
              </button>
              <button
                onClick={() => setCompareMode('after')}
                className={`rounded-full px-5 py-2 font-display text-sm font-extrabold uppercase tracking-wider transition-all ${
                  compareMode === 'after'
                    ? 'bg-[#2E7D5B] text-[#FFF6E5] shadow-sm'
                    : 'text-[#2B2927]/70 hover:text-[#2B2927]'
                }`}
              >
                After (Vertex)
              </button>
            </div>
          </div>

          <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-6 md:p-8 shadow-[0_14px_38px_rgba(140,98,73,0.1)]">
            {compareMode === 'before' ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-extrabold uppercase text-[#2B6E91]">
                        1. Outlook Inbox
                      </span>
                      <span className="font-mono text-[10px] text-[#8C6249]">08:30 AM</span>
                    </div>
                    <p className="text-xs font-bold text-[#2B2927]">
                      URGENT: Social Cutdown V1 Master QC Handover
                    </p>
                    <p className="text-xs text-[#2B2927]/70 leading-relaxed">
                      &ldquo;Can you verify the 9:16 conform and route to Amsterdam staging? Need this locked today.&rdquo;
                    </p>
                    <div className="rounded-lg bg-[#B84A39]/10 px-3 py-2 text-[11px] font-semibold text-[#B84A39]">
                      Must leave Outlook to check calendar &amp; tasks
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-extrabold uppercase text-[#9A6B11]">
                        2. Teams Schedule
                      </span>
                      <span className="font-mono text-[10px] text-[#8C6249]">10:00 – 13:00</span>
                    </div>
                    <p className="text-xs font-bold text-[#2B2927]">
                      Krishnakanth — 3D Hero Animation Pass
                    </p>
                    <p className="text-xs text-[#2B2927]/70 leading-relaxed">
                      Calendar block exists, but shows no live completion state or QC status.
                    </p>
                    <div className="rounded-lg bg-[#B84A39]/10 px-3 py-2 text-[11px] font-semibold text-[#B84A39]">
                      Not linked to Smartsheet row or QC approval
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-extrabold uppercase text-[#B84A39]">
                        3. Smartsheet Tracker
                      </span>
                      <span className="font-mono text-[10px] text-[#8C6249]">Row 18</span>
                    </div>
                    <div className="text-xs space-y-1.5">
                      <div className="flex justify-between py-1 border-b border-[#8C6249]/15">
                        <span className="font-semibold">TSK-104 Hero 3D</span>
                        <span className="text-[#9A6B11] font-mono text-[10px]">Finished ?</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="font-semibold">TSK-105 QC Conform</span>
                        <span className="text-[#B84A39] font-mono text-[10px]">Pending PO</span>
                      </div>
                    </div>
                    <div className="rounded-lg bg-[#B84A39]/10 px-3 py-2 text-[11px] font-semibold text-[#B84A39]">
                      PO manually updates sheet after pinging crew
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#B84A39]/10 border border-[#B84A39]/20 px-4 py-3 text-xs md:text-sm text-[#2B2927] flex items-center gap-3">
                  <X className="w-4 h-4 text-[#B84A39] shrink-0" />
                  <span>
                    <strong>High cognitive load:</strong> Switching across 3 separate platforms drains production time and causes stalled handoffs.
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* KPI Strip */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { label: 'Active Tasks', val: '12', sub: 'in progress', tone: 'bg-[#FFF8EE]' },
                    { label: "Today's Delivery", val: '2', sub: 'SLA Critical', tone: 'bg-[#FEF3D6]' },
                    { label: 'Ready for Dispatch', val: '2', sub: '100% QC Pass', tone: 'bg-[#E7F5EE]' },
                    { label: 'QC Pass Rate', val: '87.4%', sub: '+4.2% this week', tone: 'bg-[#E6F4FA]' },
                  ].map((k) => (
                    <div key={k.label} className={`rounded-2xl ${k.tone} border border-[#8C6249]/15 p-4`}>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8C6249]">
                        {k.label}
                      </p>
                      <p className="font-display text-3xl font-extrabold text-[#2B2927] mt-1">{k.val}</p>
                      <p className="text-[11px] font-semibold text-[#2B2927]/70">{k.sub}</p>
                    </div>
                  ))}
                </div>

                {/* Connected Action Stream */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2B6E91]">
                        Actionable Client Mail
                      </span>
                      <span className="rounded-full bg-[#2B6E91]/15 text-[#2B6E91] px-2.5 py-0.5 font-mono text-[10px] font-bold">
                        Auto-Parsed
                      </span>
                    </div>
                    <p className="font-display text-lg font-extrabold uppercase text-[#2B2927]">
                      Nike Global — Aurora Social Master
                    </p>
                    <p className="text-xs text-[#2B2927]/75">
                      &ldquo;Verify 9:16 conform and route to Amsterdam staging today.&rdquo;
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#2E7D5B]">
                        <Link2 className="w-3.5 h-3.5" /> Linked to #deliv-1
                      </span>
                      <span className="rounded-lg bg-[#2B2927] text-[#FFF6E5] px-3 py-1.5 font-display text-xs font-bold uppercase tracking-wider">
                        Review Deliverable →
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2E7D5B]">
                        Closed Feedback Loop
                      </span>
                      <span className="rounded-full bg-[#2E7D5B]/15 text-[#2E7D5B] px-2.5 py-0.5 font-mono text-[10px] font-bold">
                        Real-Time Sync
                      </span>
                    </div>
                    <ul className="space-y-2.5 text-xs">
                      <li className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#2E7D5B] shrink-0" />
                          <span><strong>Krishnakanth</strong> marked 3D Pass <em>Finished</em></span>
                        </span>
                        <span className="font-mono text-[10px] text-[#8C6249]">09:12 AM</span>
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-[#2E7D5B] shrink-0" />
                          <span><strong>Marcus (QC)</strong> verified broadcast specs</span>
                        </span>
                        <span className="font-mono text-[10px] text-[#8C6249]">09:45 AM</span>
                      </li>
                      <li className="flex items-center justify-between gap-2 pt-1">
                        <span className="flex items-center gap-2 font-semibold text-[#2B2927]">
                          <Send className="w-4 h-4 text-[#B84A39] shrink-0" />
                          <span><strong>Shalin (PO)</strong>: 1-Click Client Dispatch</span>
                        </span>
                        <span className="rounded-md bg-[#2E7D5B] text-white px-2.5 py-1 font-mono text-[10px] font-bold">
                          Dispatch
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl bg-[#2E7D5B]/10 border border-[#2E7D5B]/25 px-4 py-3 text-xs md:text-sm text-[#2B2927] flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#2E7D5B] shrink-0" />
                  <span>
                    <strong>Single Source of Action:</strong> Communication, scheduling, execution, and QC approval linked in one uninterrupted loop.
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 03 // THREE CORE UX DECISIONS */}
        <section id="v-decisions" className="scroll-mt-24 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
              03 // UX Decisions
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
              Small decisions. <span className="text-[#8C6249]">Less friction.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                icon: Bell,
                title: 'Close the Task Loop',
                desc: 'Automated assignment and completion notifications keep Project Owners, Production Crew, and QC synced in real time — eliminating manual spreadsheet checks.',
                result: 'Zero unacknowledged task handoffs',
              },
              {
                num: '02',
                icon: Zap,
                title: 'Quick Actions Over Deep Nav',
                desc: 'High-frequency operations are surfaced in a role-aware Quick Action launcher tailored to whether you are a Project Owner or a Production Member.',
                result: 'Navigation collapsed from 4 clicks to 1',
              },
              {
                num: '03',
                icon: Inbox,
                title: 'Communication → Action',
                desc: 'Client emails are auto-categorized by SLA urgency and paired with inline execution buttons (Dispatch QC, Assign Crew) right inside the reading pane.',
                result: 'Zero critical milestones buried in inbox',
              },
            ].map((d) => (
              <div
                key={d.num}
                className="rounded-2xl bg-[#FFFDF9] border border-[#8C6249]/15 p-6 shadow-sm flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F6C343]/25 text-[#2B2927] flex items-center justify-center">
                    <d.icon className="w-5 h-5 text-[#B84A39]" />
                  </div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8C6249]">
                    DECISION {d.num}
                  </p>
                  <h3 className="font-display text-2xl font-extrabold uppercase text-[#2B2927]">
                    {d.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#2B2927]/75">{d.desc}</p>
                </div>
                <div className="rounded-xl bg-[#E7F5EE] px-3.5 py-2.5 text-xs font-bold text-[#2E7D5B]">
                  Result: {d.result}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04 // PRODUCT EXPERIENCE (CLEAN TABBED UI SHOWCASE) */}
        <section id="v-screens" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
                04 // Product Experience
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold uppercase leading-tight text-[#2B2927]">
                Four core interfaces, <span className="text-[#8C6249]">one unified system.</span>
              </h2>
            </div>
          </div>

          {/* Screen Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'schedule', label: '01 Resource Schedule' },
              { id: 'mail', label: '02 Actionable Mail' },
              { id: 'quick', label: '03 Quick Actions' },
              { id: 'notifs', label: '04 Notification Triggers' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveScreen(tab.id)}
                className={`rounded-full px-4 py-2 font-display text-sm font-extrabold uppercase tracking-wider transition-all border ${
                  activeScreen === tab.id
                    ? 'bg-[#2B2927] text-[#FFF6E5] border-[#2B2927] shadow-sm'
                    : 'bg-[#FFFDF9] text-[#2B2927]/75 border-[#8C6249]/20 hover:border-[#B84A39]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Active Screen Frame */}
          <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 overflow-hidden shadow-[0_18px_45px_rgba(140,98,73,0.12)]">
            {/* Browser Top Bar */}
            <div className="bg-[#F4E9D8]/70 border-b border-[#8C6249]/15 px-5 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#B84A39]/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F6C343]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#2E7D5B]/70" />
              </div>
              <span className="font-mono text-[11px] text-[#8C6249]">
                app.vertexflowops.internal/{activeScreen}
              </span>
              <span className="font-mono text-[10px] font-bold uppercase text-[#2E7D5B]">
                Live System UI
              </span>
            </div>

            <div className="p-6 md:p-8">
              {activeScreen === 'schedule' && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-extrabold uppercase text-[#2B2927]">
                        Crew Work Blocking &amp; Weekly Planner
                      </h3>
                      <p className="text-xs text-[#2B2927]/70">
                        Allocate weekly production blocks, spot holds immediately, and route finished work to QC.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#B84A39] text-[#FFF6E5] px-3.5 py-2 font-display text-xs font-bold uppercase tracking-wider self-start">
                      <Plus className="w-3.5 h-3.5" /> Block Slot
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    {[
                      {
                        day: 'Mon Sep 1',
                        title: 'Styleframe Lookdev',
                        time: '09:30 – 12:30',
                        status: 'Finished',
                        tone: 'bg-[#E7F5EE] border-[#2E7D5B]/25 text-[#2E7D5B]',
                      },
                      {
                        day: 'Tue Sep 2',
                        title: '3D Rigging & Dynamics',
                        time: '10:00 – 13:00',
                        status: 'Finished',
                        tone: 'bg-[#E7F5EE] border-[#2E7D5B]/25 text-[#2E7D5B]',
                      },
                      {
                        day: 'Wed Sep 3',
                        title: 'Hero 3D Animation Pass',
                        time: '09:30 – 12:30',
                        status: 'Finished',
                        tone: 'bg-[#E7F5EE] border-[#2E7D5B]/25 text-[#2E7D5B]',
                      },
                      {
                        day: 'Thu Sep 4',
                        title: 'Nike Sole Shader',
                        time: '10:00 – 13:00',
                        status: 'On Hold',
                        tone: 'bg-[#FEF3D6] border-[#9A6B11]/25 text-[#9A6B11]',
                      },
                      {
                        day: 'Fri Sep 5 (Today)',
                        title: 'Final 4K Master Conform',
                        time: '10:00 – 13:00',
                        status: 'In Progress',
                        tone: 'bg-[#E6F4FA] border-[#2B6E91]/25 text-[#2B6E91]',
                      },
                    ].map((col) => (
                      <div key={col.day} className="rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-3.5 space-y-2.5">
                        <p className="font-mono text-[10px] font-bold uppercase text-[#8C6249]">{col.day}</p>
                        <div className={`rounded-xl border p-3 space-y-1.5 ${col.tone}`}>
                          <div className="flex items-center justify-between text-[10px] font-mono font-bold">
                            <span>{col.time}</span>
                          </div>
                          <p className="text-xs font-bold text-[#2B2927] leading-snug">{col.title}</p>
                          <div className="flex items-center justify-between pt-1">
                            <span className="inline-flex items-center gap-1 text-[10px] text-[#2B2927]/60">
                              <Folder className="w-3 h-3" /> Aurora
                            </span>
                            <span className="font-mono text-[9px] font-bold uppercase">{col.status}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeScreen === 'mail' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  <div className="md:col-span-5 space-y-2.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8C6249]">
                      Priority-Sorted Inbox
                    </p>
                    {[
                      {
                        sender: 'Sarah Jenkins (Nike)',
                        subject: 'Fall Campaign 4K Cutdown Timeline',
                        tag: 'CRITICAL SLA',
                        action: 'Dispatch QC Master',
                        active: true,
                      },
                      {
                        sender: 'Elena Rostova (Adobe)',
                        subject: 'MAX 2026 8K Spatial Staging Check',
                        tag: 'HIGH PRIORITY',
                        action: 'View Deliverable',
                        active: false,
                      },
                      {
                        sender: 'Claire Vance (Apple)',
                        subject: 'Dolby Vision HDR Peak Luma Specs',
                        tag: 'CRITICAL SLA',
                        action: 'Review Specs',
                        active: false,
                      },
                    ].map((m) => (
                      <div
                        key={m.sender}
                        className={`rounded-2xl p-4 border space-y-1.5 ${
                          m.active
                            ? 'bg-[#FFF8EE] border-[#B84A39]/40 shadow-sm'
                            : 'bg-[#FFFDF9] border-[#8C6249]/15'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#2B2927]">{m.sender}</span>
                          <span className="rounded-full bg-[#B84A39]/10 text-[#B84A39] px-2 py-0.5 font-mono text-[9px] font-bold">
                            {m.tag}
                          </span>
                        </div>
                        <p className="text-xs text-[#2B2927]/75">{m.subject}</p>
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#2B6E91]">
                          <Zap className="w-3 h-3" /> {m.action}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="md:col-span-7 rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-5 space-y-4">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="rounded-full bg-[#B84A39]/10 text-[#B84A39] px-2.5 py-0.5 font-mono text-[10px] font-bold">
                        CRITICAL SLA • Project Aurora
                      </span>
                      <span className="font-mono text-[10px] text-[#8C6249]">Client Verified Channel</span>
                    </div>
                    <h4 className="font-display text-2xl font-extrabold uppercase text-[#2B2927]">
                      Keynote Product Reveal Dolby Vision HDR Specs
                    </h4>
                    <div className="rounded-xl bg-[#FEF3D6] border border-[#F6C343]/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold text-[#2B2927]">PO Action Required: Quality Audit Notes</p>
                        <p className="text-[11px] text-[#2B2927]/75">
                          Flagged with strict deadline SLA. Execute resolution directly without switching apps.
                        </p>
                      </div>
                      <span className="rounded-lg bg-[#2B2927] text-[#FFF6E5] px-3.5 py-2 font-display text-xs font-bold uppercase tracking-wider shrink-0">
                        Take Action Now →
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#2B2927]/80">
                      &ldquo;Sharing the updated PQ / Rec.2020 color target curve for the upcoming product introduction video. Please ensure all specular highlights stay below 1,000 nits peak luma.&rdquo;
                    </p>
                  </div>
                </div>
              )}

              {activeScreen === 'quick' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      role: 'Production Member Context',
                      desc: 'Fast updates to calendar blocks, instant task viewing, reschedule requests, and direct chat.',
                      actions: [
                        'Update Calendar Status',
                        'View My Tasks',
                        'Request Reschedule',
                        'Teams Chat',
                      ],
                    },
                    {
                      role: 'Project Owner Context',
                      desc: 'Immediate task assignment, direct artist calendar blocking, deliverables, and email triage.',
                      actions: [
                        'Assign Task',
                        'Block Calendar',
                        'Client Deliverables',
                        'Client Email',
                      ],
                    },
                  ].map((col) => (
                    <div key={col.role} className="rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-5 space-y-4">
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#B84A39]">
                          {col.role}
                        </span>
                        <p className="text-xs text-[#2B2927]/75 mt-1">{col.desc}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        {col.actions.map((a) => (
                          <div
                            key={a}
                            className="rounded-xl bg-[#FFFDF9] border border-[#8C6249]/15 px-3.5 py-3 text-xs font-bold text-[#2B2927] flex items-center gap-2 shadow-sm"
                          >
                            <Zap className="w-3.5 h-3.5 text-[#B84A39] shrink-0" />
                            <span>{a}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeScreen === 'notifs' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-5 space-y-3">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#2B6E91]">
                      Production Member Receives
                    </p>
                    <div className="space-y-2.5 text-xs">
                      <div className="rounded-xl bg-[#FFFDF9] border border-[#8C6249]/15 p-3.5">
                        <p className="font-bold text-[#2B2927]">New Schedule Block: Project Aurora</p>
                        <p className="text-[#2B2927]/70 mt-0.5">
                          Shalin Ruth blocked your calendar for &ldquo;Motion Design &amp; Lookdev Pass&rdquo; (10:00 – 13:00).
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#FFFDF9] border border-[#8C6249]/15 p-3.5">
                        <p className="font-bold text-[#2B2927]">New Task Assigned: Audio Mastering Pass</p>
                        <p className="text-[#2B2927]/70 mt-0.5">
                          Due Sep 14 • Linked directly to Deliverable #deliv-1.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#FFF8EE] border border-[#8C6249]/15 p-5 space-y-3">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#2E7D5B]">
                      Project Owner Receives
                    </p>
                    <div className="space-y-2.5 text-xs">
                      <div className="rounded-xl bg-[#FFFDF9] border border-[#8C6249]/15 p-3.5 space-y-2">
                        <p className="font-bold text-[#2B2927]">Production Block Finished: Project Aurora</p>
                        <p className="text-[#2B2927]/70">
                          Krishnakanth marked &ldquo;Broadcast Handoff&rdquo; as FINISHED. Ready to route to QC Inspector.
                        </p>
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#2E7D5B] text-white px-2.5 py-1 font-mono text-[10px] font-bold">
                          <ShieldCheck className="w-3 h-3" /> Assign to QC
                        </span>
                      </div>
                      <div className="rounded-xl bg-[#FFFDF9] border border-[#8C6249]/15 p-3.5">
                        <p className="font-bold text-[#9A6B11]">Block On Hold: Unclear Color LUT Specs</p>
                        <p className="text-[#2B2927]/70 mt-0.5">
                          Blocker escalated automatically with exact reason attached.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 05 // SYSTEM IMPACT & REFLECTION */}
        <section id="v-impact" className="scroll-mt-24 space-y-10 pb-10">
          <div className="rounded-3xl bg-[#FFFDF9] border border-[#8C6249]/20 p-6 md:p-8 shadow-sm space-y-6">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39]">
                05 // System Impact
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold uppercase text-[#2B2927] mt-1">
                What Changed Across the Workflow
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#8C6249]/20 font-mono text-[11px] uppercase tracking-wider text-[#8C6249]">
                    <th className="py-3 pr-4">Dimension</th>
                    <th className="py-3 px-4">Previous (Outlook + Teams + Smartsheet)</th>
                    <th className="py-3 pl-4 text-[#2E7D5B]">Vertex Unified Experience</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#8C6249]/10">
                  {[
                    [
                      'Task Handoff',
                      'Manual status checking, chat pings, and unacknowledged handoffs.',
                      'Automated bidirectional notification loop between Crew, PO, and QC.',
                    ],
                    [
                      'Action Access',
                      '4–5 levels of navigation across distinct browser tabs and apps.',
                      'Single-click Quick Actions launcher tailored to user role.',
                    ],
                    [
                      'Client Mail',
                      'Passive email text with manual milestone cross-referencing.',
                      'Prioritized Actionable Inbox with embedded execution triggers.',
                    ],
                    [
                      'Quality Control',
                      'Disjointed QC feedback scattered across chats and spreadsheets.',
                      'Centralized QC pipeline with 1-click client brand portal dispatch.',
                    ],
                  ].map(([dim, prev, next]) => (
                    <tr key={dim}>
                      <td className="py-4 pr-4 font-display text-base font-bold uppercase text-[#2B2927]">
                        {dim}
                      </td>
                      <td className="py-4 px-4 text-[#2B2927]/70">{prev}</td>
                      <td className="py-4 pl-4 font-medium text-[#2B2927] bg-[#E7F5EE]/40">{next}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Closing Quote + Navigation Footer */}
          <div className="rounded-3xl bg-[#2B2927] text-[#FFF6E5] p-8 md:p-12 text-center space-y-6">
            <Sparkles className="w-7 h-7 text-[#F6C343] mx-auto" />
            <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase leading-tight max-w-3xl mx-auto">
              &ldquo;Good enterprise UX isn&apos;t about adding another place to work. It&apos;s about making the work already happening{' '}
              <span className="text-[#F6C343]">easier to see, decide, and execute.</span>&rdquo;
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
                onClick={onOpenSmartChef}
                className="inline-flex items-center gap-2 rounded-full bg-[#FFF6E5]/15 hover:bg-[#FFF6E5]/25 text-[#FFF6E5] px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wider transition-colors"
              >
                <span>Next: Smart Chef Case Study</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
