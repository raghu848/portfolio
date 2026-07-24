"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolioData";
import { Cpu, Sparkles, Layers } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pinBoxRef = useRef<HTMLDivElement | null>(null);
  const row1Ref = useRef<HTMLDivElement | null>(null);
  const row2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pinBox = pinBoxRef.current;
    if (!section || !pinBox) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // -------------------------------------------------------------
      // SCENE 6 & 7: PINNED SKILLS SCENE TIMELINE (150vh Scroll)
      // -------------------------------------------------------------
      const skillsPinTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      skillsPinTl
        // Row 1: Move left to right
        .to(row1Ref.current, {
          xPercent: 18,
          ease: "none",
        }, 0)
        // Row 2: Move right to left
        .to(row2Ref.current, {
          xPercent: -18,
          ease: "none",
        }, 0);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#060608]"
    >
      {/* Pinned Skills Container */}
      <div
        ref={pinBoxRef}
        className="relative h-screen w-full flex flex-col justify-center py-16 px-6 lg:px-12"
      >
        {/* Background Lights */}
        <div className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 -left-24 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />

        <div className="mx-auto max-w-7xl w-full relative z-10 space-y-10">
          
          {/* Section Header */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col space-y-2">
              <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase">
                <Cpu className="h-4 w-4" />
                <span>04 // TECHNICAL ECOSYSTEM</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Engineering Stack & <br />
                <span className="text-gradient-cyan">Framework Specialization</span>
              </h2>
            </div>

            <div className="hidden sm:block font-mono text-xs font-bold text-slate-500 tracking-widest uppercase">
              SCENE [ 04 / 06 ]
            </div>
          </div>

          {/* Marquee Infinite Banner */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 py-3.5 backdrop-blur-md">
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-slate-950 to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-slate-950 to-transparent" />
            
            <div className="flex w-max animate-[marquee_25s_linear_infinite] items-center gap-8 font-mono text-xs font-bold tracking-widest text-slate-300">
              {portfolioData.featuredToolsMarquee.concat(portfolioData.featuredToolsMarquee).map((tool, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                  <span className="hover:text-cyan-300 transition-colors uppercase">{tool}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dual Multi-Layered Moving Rows */}
          <div className="space-y-6 overflow-hidden py-2">
            
            {/* Row 1: Moves Left to Right */}
            <div
              ref={row1Ref}
              className="flex gap-4 w-max transition-transform"
            >
              {portfolioData.skillCategories[0]?.skills.concat(portfolioData.skillCategories[1]?.skills || []).map((skill, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/70 px-6 py-4 backdrop-blur-xl shadow-lg hover:border-cyan-400/50 hover:bg-slate-800/90 transition-all"
                >
                  <span className="text-sm font-bold text-white">{skill.name}</span>
                  {skill.level && (
                    <span className="rounded-full border border-cyan-500/30 bg-cyan-950/60 px-2.5 py-0.5 text-[10px] font-mono text-cyan-300">
                      {skill.level}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Row 2: Moves Right to Left */}
            <div
              ref={row2Ref}
              className="flex gap-4 w-max transition-transform"
            >
              {portfolioData.skillCategories[2]?.skills.concat(portfolioData.skillCategories[0]?.skills || []).map((skill, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/70 px-6 py-4 backdrop-blur-xl shadow-lg hover:border-purple-400/50 hover:bg-slate-800/90 transition-all"
                >
                  <span className="text-sm font-bold text-white">{skill.name}</span>
                  {skill.level && (
                    <span className="rounded-full border border-purple-500/30 bg-purple-950/60 px-2.5 py-0.5 text-[10px] font-mono text-purple-300">
                      {skill.level}
                    </span>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
