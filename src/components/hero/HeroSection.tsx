"use client";

import { ArrowRight, Mail, ChevronDown } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import AnimatedPortrait from "@/components/portrait/AnimatedPortrait";

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-[#060608] flex items-center justify-center pt-28 pb-16 px-6 lg:px-12"
    >
      {/* Background Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none" />

      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Editorial Content Column */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
          
          {/* Live Availability Status Badge */}
          <div className="flex items-center gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="text-xs font-mono font-medium text-cyan-300 tracking-wider uppercase">
                Available for Full-Stack Roles
              </span>
            </div>

            <div className="font-mono text-xs font-bold text-slate-500 tracking-widest uppercase">
              PORTFOLIO // {new Date().getFullYear()}
            </div>
          </div>

          {/* Editorial Headline Name */}
          <div className="space-y-1">
            <h2 className="text-xs font-mono tracking-[0.35em] text-slate-400 uppercase">
              FULL-STACK SOFTWARE ENGINEER
            </h2>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
              <span className="block text-gradient-silver">
                {portfolioData.personal.name}
              </span>
            </h1>
          </div>

          {/* Professional Title */}
          <p className="text-lg sm:text-2xl font-medium text-gradient-cyan max-w-2xl">
            {portfolioData.personal.title}
          </p>

          {/* Short Introduction Paragraph */}
          <p className="text-base text-slate-300 max-w-xl leading-relaxed font-normal">
            {portfolioData.personal.tagline}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => scrollToSection("projects")}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(0,102,255,0.4)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.7)] hover:scale-105"
            >
              <span>View Selected Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-900/60 px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/50 hover:bg-slate-800/80 hover:text-white"
            >
              <Mail className="h-4 w-4 text-cyan-400" />
              <span>Get In Touch</span>
            </button>
          </div>

          {/* Specialization Tags Row */}
          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/10">
            {portfolioData.personal.specializations.map((spec, i) => (
              <span
                key={i}
                className="rounded-full border border-white/5 bg-slate-900/40 px-3.5 py-1 text-[11px] font-mono text-slate-400"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Right Portrait Column */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <AnimatedPortrait />
        </div>

      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-500 animate-bounce pointer-events-none">
        <span className="text-[10px] font-mono tracking-widest uppercase">SCROLL TO DISCOVER</span>
        <ChevronDown className="h-4 w-4 text-cyan-400" />
      </div>
    </section>
  );
}
