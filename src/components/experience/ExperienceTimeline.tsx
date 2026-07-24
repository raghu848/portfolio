"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolioData";
import { Briefcase, Calendar, MapPin, CheckCircle, Award, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceTimeline() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pinBoxRef = useRef<HTMLDivElement | null>(null);
  const lineProgressRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pinBox = pinBoxRef.current;
    if (!section || !pinBox) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      // -------------------------------------------------------------
      // SCENE 5: PINNED WORK EXPERIENCE STEP TIMELINE (180vh Scroll)
      // -------------------------------------------------------------
      const expPinTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=180%",
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const count = portfolioData.experiences.length;
            const step = Math.min(Math.floor(self.progress * count), count - 1);
            setActiveIdx(step);
          },
        },
      });

      // Animate timeline vertical line draw
      expPinTl.to(lineProgressRef.current, {
        height: "100%",
        ease: "none",
      }, 0);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#060608]"
    >
      {/* Pinned Experience Screen Container */}
      <div
        ref={pinBoxRef}
        className="relative h-screen w-full flex flex-col justify-center py-16 px-6 lg:px-12"
      >
        <div className="mx-auto max-w-7xl w-full relative z-10">
          
          {/* Section Header */}
          <div className="flex items-center justify-between mb-10">
            <div className="flex flex-col space-y-2">
              <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase">
                <Briefcase className="h-4 w-4" />
                <span>03 // CAREER TIMELINE</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Production Experience & <br />
                <span className="text-gradient-purple">Impactful Track Record</span>
              </h2>
            </div>

            <div className="hidden sm:flex flex-col items-end">
              <span className="font-mono text-xs font-bold text-slate-500 tracking-widest uppercase">
                SCENE [ 03 / 06 ]
              </span>
              <span className="font-mono text-xs font-bold text-cyan-400 mt-1">
                ROLE 0{activeIdx + 1} / 0{portfolioData.experiences.length}
              </span>
            </div>
          </div>

          {/* Timeline & Active Card Display Area */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Timeline Step Selector List */}
            <div className="lg:col-span-4 space-y-3">
              {portfolioData.experiences.map((exp, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={exp.id}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full text-left rounded-2xl p-4 border transition-all duration-300 flex items-center justify-between ${
                      isActive
                        ? "border-cyan-400 bg-slate-900/90 shadow-[0_0_25px_rgba(6,182,212,0.25)]"
                        : "border-white/10 bg-slate-950/60 opacity-60 hover:opacity-90 hover:border-white/20"
                    }`}
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-cyan-300 uppercase tracking-widest">
                        {exp.company}
                      </span>
                      <h4 className="text-sm font-bold text-white">
                        {exp.role}
                      </h4>
                      <p className="text-[11px] font-mono text-slate-400">
                        {exp.period}
                      </p>
                    </div>

                    <ChevronRight
                      className={`h-5 w-5 transition-transform ${
                        isActive ? "text-cyan-400 translate-x-1" : "text-slate-600"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Main Active Role Display Card */}
            <div className="lg:col-span-8 relative min-h-[420px] flex items-center">
              {portfolioData.experiences.map((exp, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={exp.id}
                    className={`w-full glass-card rounded-3xl p-8 space-y-6 border border-white/20 bg-slate-900/95 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.7)] transition-all duration-500 filter-none ${
                      isActive
                        ? "relative z-20 opacity-100 scale-100 pointer-events-auto"
                        : "absolute inset-0 z-10 opacity-0 scale-95 pointer-events-none"
                    }`}
                  >
                    {/* Top Header Row */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
                      <div>
                        <span className="text-xs font-mono tracking-widest text-cyan-300 uppercase">
                          {exp.company}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                          {exp.role}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-950 px-3.5 py-1.5 text-slate-200">
                          <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-950 px-3.5 py-1.5 text-slate-200">
                          <MapPin className="h-3.5 w-3.5 text-purple-400" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Summary */}
                    <p className="text-base text-slate-200 leading-relaxed font-normal">
                      {exp.summary}
                    </p>

                    {/* Key Responsibilities */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                        Key Deliverables & Responsibilities:
                      </h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                        {exp.responsibilities.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed">
                            <CheckCircle className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                      {exp.skillsUsed.map((skill, i) => (
                        <span
                          key={i}
                          className="rounded-lg border border-cyan-500/20 bg-cyan-950/40 px-3 py-1 text-[11px] font-mono text-cyan-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
