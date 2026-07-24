"use client";

import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-slate-950 py-12 px-6 lg:px-12 text-slate-400 text-xs">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Info */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-bold text-white tracking-wider">
            {portfolioData.personal.name}
          </span>
          <span className="text-[11px] font-mono text-slate-400">
            © {new Date().getFullYear()} All Rights Reserved. Built with Next.js & GSAP.
          </span>
        </div>

        {/* Scroll To Top Button */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-xs font-mono text-slate-300 transition-all hover:border-cyan-400 hover:text-white"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5 text-cyan-400" />
        </button>

      </div>
    </footer>
  );
}
