"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { portfolioData } from "@/data/portfolioData";
import { Sparkles, MapPin, Code2 } from "lucide-react";

export default function AnimatedPortrait() {
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const imageFrameRef = useRef<HTMLDivElement | null>(null);
  const lightSweepRef = useRef<HTMLDivElement | null>(null);

  const imageCandidates = [
    portfolioData.personal.portraitImagePath,
    "/cvimage/IMG_1902.PNG",
    "/portrait.png",
  ];
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  const handleImageError = () => {
    if (currentImgIndex < imageCandidates.length - 1) {
      setCurrentImgIndex((prev) => prev + 1);
    } else {
      setImgError(true);
    }
  };

  useEffect(() => {
    const el = portraitRef.current;
    const frame = imageFrameRef.current;
    if (!el || !frame) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Light sweep effect on load
      gsap.fromTo(
        lightSweepRef.current,
        { x: "-100%", opacity: 0 },
        { x: "200%", opacity: 0.9, duration: 1.4, ease: "power2.inOut", delay: 0.2 }
      );

      // Continuous Idle Floating Animation
      gsap.to(frame, {
        y: -14,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, portraitRef);

    // 3D Mouse Parallax Tilt
    const handleMouseMove = (e: MouseEvent) => {
      if (!frame) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 18;
      const y = (e.clientY / innerHeight - 0.5) * 18;

      gsap.to(frame, {
        rotationY: x,
        rotationX: -y,
        duration: 0.8,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={portraitRef}
      className="relative z-20 flex items-center justify-center pointer-events-auto opacity-100 filter-none"
      style={{ perspective: 1000 }}
    >
      {/* Dynamic Ambient Rotating Halo */}
      <div className="absolute -inset-8 rounded-full bg-gradient-to-r from-blue-600/35 via-cyan-400/25 to-purple-600/35 blur-3xl animate-pulse opacity-80" />
      <div className="absolute -inset-12 rounded-full border border-cyan-400/30 border-dashed animate-[spin_35s_linear_infinite]" />
      <div className="absolute -inset-20 rounded-full border border-purple-500/15 animate-[spin_55s_linear_infinite_reverse]" />

      {/* Main Glass Frame Container */}
      <div
        ref={imageFrameRef}
        className="relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-b from-slate-900/85 to-slate-950/95 p-3.5 shadow-[0_25px_70px_rgba(0,102,255,0.3)] backdrop-blur-2xl transition-all duration-300"
      >
        {/* Light Sweep Effect */}
        <div
          ref={lightSweepRef}
          className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent skew-x-12"
        />

        {/* Cyber Brackets */}
        <div className="absolute top-2 left-2 h-3.5 w-3.5 border-t-2 border-l-2 border-cyan-400 z-30" />
        <div className="absolute top-2 right-2 h-3.5 w-3.5 border-t-2 border-r-2 border-cyan-400 z-30" />
        <div className="absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-cyan-400 z-30" />
        <div className="absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-cyan-400 z-30" />

        {/* Photo Container */}
        <div className="relative h-[390px] w-[310px] sm:h-[470px] sm:w-[370px] overflow-hidden rounded-2xl bg-gradient-to-b from-slate-900 via-slate-950 to-black">
          {!imgError ? (
            <img
              src={imageCandidates[currentImgIndex]}
              alt={portfolioData.personal.name}
              onError={handleImageError}
              className="h-full w-full object-cover object-top filter drop-shadow-[0_12px_30px_rgba(6,182,212,0.45)] transition-transform duration-700 hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center relative overflow-hidden">
              <div className="absolute inset-0 cyber-grid opacity-30" />
              <div className="relative mb-6 flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-tr from-blue-600/40 via-cyan-400/30 to-purple-600/40 p-1 shadow-[0_0_40px_rgba(6,182,212,0.5)]">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950/90 border border-cyan-400/40">
                  <Sparkles className="h-16 w-16 text-cyan-400 animate-pulse" />
                </div>
              </div>
              <div className="relative z-10">
                <h4 className="text-base font-bold text-white tracking-wider">
                  {portfolioData.personal.name}
                </h4>
                <p className="mt-1 text-xs text-slate-400">
                  Full-Stack Software Engineer
                </p>
              </div>
            </div>
          )}

          {/* Bottom Gradient Fade */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent z-10" />
        </div>

        {/* Floating Detail Badges */}
        <div className="absolute bottom-6 left-6 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/85 px-4 py-1.5 backdrop-blur-md shadow-lg">
          <MapPin className="h-3.5 w-3.5 text-cyan-400" />
          <span className="text-xs font-mono font-medium text-slate-200">
            {portfolioData.personal.location}
          </span>
        </div>

        <div className="absolute top-6 right-6 z-20 flex items-center gap-1.5 rounded-full border border-cyan-500/40 bg-cyan-950/85 px-3.5 py-1 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.3)]">
          <Code2 className="h-3.5 w-3.5 text-cyan-300" />
          <span className="text-[11px] font-mono font-semibold text-cyan-300 uppercase">
            Full-Stack
          </span>
        </div>
      </div>
    </div>
  );
}
