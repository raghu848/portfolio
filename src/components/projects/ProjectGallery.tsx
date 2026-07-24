"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolioData";
import ProjectCard from "./ProjectCard";
import { FolderGit2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectGallery() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pinBoxRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeCardIdx, setActiveCardIdx] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pinBox = pinBoxRef.current;
    const track = trackRef.current;
    if (!section || !pinBox || !track) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // -------------------------------------------------------------
      // SCENE 8 & 9: PINNED HORIZONTAL PROJECTS GALLERY (300vh Scroll)
      // -------------------------------------------------------------
      const scrollWidth = track.scrollWidth - window.innerWidth + 120;

      const projectPinTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${scrollWidth + 400}`,
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const count = portfolioData.projects.length;
            const index = Math.min(Math.floor(self.progress * count), count - 1);
            setActiveCardIdx(index);
          },
        },
      });

      // Move horizontal track right to left
      projectPinTl.to(track, {
        x: -scrollWidth,
        ease: "none",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#060608]"
    >
      {/* Pinned Projects Screen Container */}
      <div
        ref={pinBoxRef}
        className="relative h-screen w-full flex flex-col justify-center py-12"
      >
        <div className="mx-auto max-w-7xl w-full px-6 lg:px-12 mb-8">
          
          {/* Section Header */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col space-y-2">
              <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase">
                <FolderGit2 className="h-4 w-4" />
                <span>05 // FEATURED PROJECTS & PLATFORMS</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Cinematic Works & <br />
                <span className="text-gradient-cyan">Engineering Showcases</span>
              </h2>
            </div>

            <div className="hidden sm:flex flex-col items-end">
              <span className="font-mono text-xs font-bold text-slate-500 tracking-widest uppercase">
                SCENE [ 05 / 06 ]
              </span>
              <span className="font-mono text-xs text-cyan-400 font-bold mt-1">
                PROJECT 0{activeCardIdx + 1} / 0{portfolioData.projects.length}
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal Track Container */}
        <div className="w-full overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-8 px-6 lg:px-12 w-max items-center"
          >
            {portfolioData.projects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                isActive={idx === activeCardIdx}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
