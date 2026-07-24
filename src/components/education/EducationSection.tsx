"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolioData";
import { GraduationCap, Award } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function EducationSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Line draw timeline
      gsap.to(lineRef.current, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          end: "bottom 75%",
          scrub: 1,
        },
      });

      // Cards staggered reveal
      gsap.from(".edu-card-item", {
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative min-h-screen w-full py-28 px-6 lg:px-12 border-t border-white/5 bg-[#060608] flex items-center"
    >
      <div className="mx-auto max-w-7xl w-full">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase">
            <GraduationCap className="h-4 w-4" />
            <span>06 // ACADEMIC & CERTIFICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Education Credentials & <br />
            <span className="text-gradient-purple">Verified Certifications</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">
          
          {/* Connecting Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2 pointer-events-none">
            <div
              ref={lineRef}
              className="w-full h-full bg-gradient-to-b from-cyan-400 via-purple-500 to-blue-600 scale-y-0 origin-top"
            />
          </div>

          {/* Left Degree Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-sm font-mono tracking-wider text-slate-400 uppercase flex items-center gap-2 mb-6">
              <GraduationCap className="h-4 w-4 text-cyan-400" />
              Degree & Academic Foundation
            </h3>

            {portfolioData.education.map((edu) => (
              <div
                key={edu.id}
                className="edu-card-item glass-card glass-card-hover rounded-3xl p-8 space-y-4 border border-white/15 relative overflow-hidden"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-2xl font-extrabold font-mono text-cyan-300">
                    {edu.period}
                  </span>
                  {edu.location && (
                    <span className="text-xs font-mono text-slate-400">
                      {edu.location}
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                  <p className="text-sm font-semibold text-cyan-400 mt-1">
                    {edu.institution}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-2">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>

          {/* Right Certifications Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-sm font-mono tracking-wider text-slate-400 uppercase flex items-center gap-2 mb-6">
              <Award className="h-4 w-4 text-purple-400" />
              Verified Professional Badges
            </h3>

            <div className="space-y-4">
              {portfolioData.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="edu-card-item glass-card glass-card-hover rounded-2xl p-6 flex items-center justify-between border border-white/10"
                >
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-white">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-mono text-slate-400">
                      {cert.issuer}
                    </p>
                  </div>

                  <span className="rounded-full border border-purple-500/30 bg-purple-950/50 px-3.5 py-1 text-xs font-mono text-purple-300 shrink-0">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
