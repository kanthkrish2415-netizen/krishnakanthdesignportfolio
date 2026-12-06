import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Linkedin,
  Mail,
  TrainFront,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';

export default function ClassicView({ onReturnTo3D }) {
  const [copied, setCopied] = useState(false);
  const [activeVideo, setActiveVideo] = useState(PORTFOLIO_DATA.showreelWorks[0]);
  const { designer, stations, showreelWorks } = PORTFOLIO_DATA;

  const caseStudies = stations.filter((s) => s.caseStudyUrl);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(designer.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen sky-backdrop text-[#2B2927]">
      {/* Sticky Classic Header */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#FFF6E5]/80 border-b border-[#8C6249]/15">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-display text-2xl font-extrabold tracking-wide uppercase">
            {designer.name}
          </span>
          <button
            onClick={onReturnTo3D}
            className="inline-flex items-center gap-2 rounded-full bg-[#2B2927] hover:bg-[#B84A39] text-[#FFFDF9] px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
          >
            <TrainFront className="w-4 h-4" />
            <span>Enter 3D Journey</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 space-y-16">
        {/* Hero / About */}
        <section className="grid md:grid-cols-[1fr_220px] gap-8 items-center bg-white/85 rounded-3xl p-8 shadow-sm border border-[#8C6249]/15">
          <div className="space-y-4">
            <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest text-[#B84A39] bg-[#FFF4E5] px-3 py-1 rounded-full">
              {designer.location}
            </span>
            <h1 className="font-display text-5xl md:text-6xl font-extrabold uppercase leading-none">
              {designer.name}
            </h1>
            <p className="font-display text-lg font-bold tracking-wider uppercase text-[#2B2927]/75">
              {designer.role}
            </p>
            <p className="text-sm md:text-base leading-relaxed text-[#2B2927]/80 max-w-2xl">
              {designer.summary}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={designer.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F6C343] hover:bg-[#eab32b] px-5 py-2.5 font-display text-sm font-extrabold uppercase tracking-wider text-[#2B2927] transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
              <a
                href={designer.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F4E9D8] hover:bg-[#e8d8bf] px-5 py-2.5 font-display text-sm font-extrabold uppercase tracking-wider text-[#2B2927] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                LinkedIn
              </a>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F4E9D8] hover:bg-[#e8d8bf] px-5 py-2.5 font-display text-sm font-extrabold uppercase tracking-wider text-[#2B2927] transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied Email' : designer.email}
              </button>
            </div>
          </div>

          <div className="mx-auto">
            <img
              src={designer.profilePhoto}
              alt="Krishnakanth"
              className="w-44 h-44 md:w-52 md:h-52 object-cover rounded-2xl shadow-md border-4 border-[#F4E9D8]"
            />
          </div>
        </section>

        {/* 4 Pillars */}
        <section className="space-y-5">
          <h2 className="font-display text-3xl font-extrabold uppercase">
            01 // Core Capabilities
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {designer.pillars.map((p) => (
              <div
                key={p.index}
                className="rounded-2xl bg-white/85 p-5 border border-[#8C6249]/15 shadow-sm"
              >
                <span className="font-mono text-xs font-bold text-[#B84A39]">{p.index}</span>
                <h3 className="font-display text-xl font-extrabold uppercase mt-1">{p.title}</h3>
                <p className="text-xs leading-relaxed text-[#2B2927]/75 mt-1.5">{p.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Case Studies */}
        <section className="space-y-5">
          <h2 className="font-display text-3xl font-extrabold uppercase">
            02 // UX/UI Case Studies
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {caseStudies.map((proj) => (
              <article
                key={proj.id}
                className="group rounded-3xl overflow-hidden bg-white/90 border border-[#8C6249]/15 shadow-sm flex flex-col"
              >
                <div className="aspect-video overflow-hidden bg-[#F4E9D8]">
                  <img
                    src={proj.thumbnail}
                    alt={proj.headline}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#B84A39]">
                      {proj.subtitle}
                    </p>
                    <h3 className="font-display text-3xl font-extrabold uppercase mt-1">
                      {proj.headline}
                    </h3>
                    <p className="text-sm text-[#2B2927]/80 mt-2">{proj.description}</p>
                  </div>
                  <a
                    href={proj.caseStudyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F6C343] hover:bg-[#eab32b] px-4 py-2.5 font-display text-sm font-extrabold uppercase tracking-wider text-[#2B2927] transition-colors"
                  >
                    <span>Explore Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Motion & 3D Showroom */}
        <section className="space-y-5">
          <h2 className="font-display text-3xl font-extrabold uppercase">
            03 // Motion, 3D &amp; Film
          </h2>
          <div className="rounded-3xl bg-white/90 p-6 border border-[#8C6249]/15 shadow-sm space-y-5">
            <div className="flex flex-wrap gap-2">
              {showreelWorks.map((work) => (
                <button
                  key={work.id}
                  onClick={() => setActiveVideo(work)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                    activeVideo.id === work.id
                      ? 'bg-[#2B2927] text-white'
                      : 'bg-[#F4E9D8] text-[#2B2927] hover:bg-[#e9d7bc]'
                  }`}
                >
                  {work.tabLabel}
                </button>
              ))}
            </div>
            <div className="grid md:grid-cols-[1.5fr_1fr] gap-6 items-center">
              <div className="rounded-2xl overflow-hidden bg-[#2B2927] aspect-video">
                <video
                  key={activeVideo.videoUrl}
                  src={activeVideo.videoUrl}
                  controls
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-3">
                <span className="font-mono text-xs font-bold text-[#B84A39]">
                  {activeVideo.badge}
                </span>
                <h3 className="font-display text-2xl font-extrabold uppercase">
                  {activeVideo.title}
                </h3>
                <p className="text-sm text-[#2B2927]/80 leading-relaxed">
                  {activeVideo.description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-[#8C6249]/15 space-y-3">
          <h2 className="font-display text-3xl font-extrabold uppercase">
            LET&apos;S BUILD SOMETHING GREAT
          </h2>
          <div className="flex items-center justify-center gap-4 text-sm font-semibold">
            <a href={`mailto:${designer.email}`} className="inline-flex items-center gap-1.5 hover:text-[#B84A39]">
              <Mail className="w-4 h-4" /> {designer.email}
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
