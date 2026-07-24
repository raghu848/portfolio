"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolioData";
import { CheckCircle2, UserCheck, Compass, Globe } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pinBoxRef = useRef<HTMLDivElement | null>(null);
  const bgNavyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pinBox = pinBoxRef.current;
    if (!section || !pinBox) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // -------------------------------------------------------------
      // SCENE 3 & 4: PINNED ABOUT TIMELINE (120vh Scroll Distance)
      // -------------------------------------------------------------
      const aboutPinTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=120%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      aboutPinTl
        // Shift background color to dark navy
        .to(bgNavyRef.current, {
          opacity: 1,
          ease: "none",
        }, 0)
        // Reveal summary paragraphs sequentially
        .from(".about-p-1", { opacity: 0.2, y: 20, ease: "none" }, 0.1)
        .from(".about-p-2", { opacity: 0.2, y: 20, ease: "none" }, 0.35)
        .from(".about-p-3", { opacity: 0.2, y: 20, ease: "none" }, 0.6)
        // Reveal strength items
        .from(".about-strength-card", {
          opacity: 0,
          scale: 0.9,
          stagger: 0.08,
          ease: "none",
        }, 0.5)
        // Reveal stat counter cards
        .from(".about-stat-item", {
          opacity: 0,
          y: 30,
          stagger: 0.1,
          ease: "none",
        }, 0.4);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#060608]"
    >
      {/* Dark Navy Ambient Background Shift Layer */}
      <div
        ref={bgNavyRef}
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080e21] via-[#0b122c] to-[#060608] opacity-0 transition-opacity duration-700"
      />

      {/* Pinned Container Box */}
      <div
        ref={pinBoxRef}
        className="relative h-screen w-full flex items-center justify-center py-20 px-6 lg:px-12"
      >
        <div className="mx-auto max-w-7xl w-full relative z-10">
          
          {/* Section Header */}
          <div className="flex items-center justify-between mb-10">
            <div className="flex flex-col space-y-2">
              <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase">
                <UserCheck className="h-4 w-4" />
                <span>02 // ARCHITECTURE & SUMMARY</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Engineering Modern Systems <br />
                <span className="text-gradient-cyan">With Precision & Scale</span>
              </h2>
            </div>

            <div className="hidden sm:block font-mono text-xs font-bold text-slate-500 tracking-widest uppercase">
              SCENE [ 02 / 06 ]
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Bio & Capabilities Column */}
            <div className="lg:col-span-7 space-y-6">
              <p className="about-p-1 text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
                {portfolioData.personal.aboutSummary[0]}
              </p>
              <p className="about-p-2 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                {portfolioData.personal.aboutSummary[1]}
              </p>
              <p className="about-p-3 text-base sm:text-lg text-slate-400 leading-relaxed font-normal">
                {portfolioData.personal.aboutSummary[2]}
              </p>

              {/* Key Strengths Grid */}
              <div className="pt-4">
                <h3 className="text-xs font-mono tracking-wider text-slate-400 uppercase mb-3 flex items-center gap-2">
                  <Compass className="h-4 w-4 text-cyan-400" />
                  Core Competencies & Capabilities
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {portfolioData.personal.keyStrengths.map((strength, i) => (
                    <div
                      key={i}
                      className="about-strength-card flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900/60 p-3 backdrop-blur-md transition-all hover:border-cyan-500/40 hover:bg-slate-800/80"
                    >
                      <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                      <span className="text-xs font-medium text-slate-200">{strength}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Stat Metrics & Location */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="grid grid-cols-2 gap-4">
                {portfolioData.personal.stats.map((stat, i) => (
                  <div
                    key={i}
                    className="about-stat-item glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between space-y-2 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-cyan-500/10 to-transparent pointer-events-none" />
                    <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight text-gradient-silver">
                      {stat.value}
                      <span className="text-cyan-400 font-sans">{stat.suffix}</span>
                    </span>
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Location Card */}
              <div className="glass-card rounded-2xl p-5 border border-cyan-500/20 bg-slate-950/70 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-cyan-400" />
                    <span className="text-xs font-mono text-cyan-300 uppercase tracking-widest">
                      LOCATION & AVAILABILITY
                    </span>
                  </div>
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                </div>
                <p className="text-sm font-semibold text-white">
                  {portfolioData.personal.location}
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
