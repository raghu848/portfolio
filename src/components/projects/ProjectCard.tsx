"use client";

import { ExternalLink } from "lucide-react";
import { ProjectItem } from "@/data/portfolioData";
import { GithubIcon } from "@/components/ui/SocialIcons";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  isActive?: boolean;
}

export default function ProjectCard({ project, index, isActive = false }: ProjectCardProps) {
  return (
    <div
      className={`project-card group relative flex flex-col justify-between h-[530px] w-[340px] sm:w-[480px] shrink-0 rounded-3xl border transition-all duration-500 overflow-hidden ${
        isActive
          ? "border-cyan-400/60 bg-slate-900/95 scale-105 shadow-[0_20px_60px_rgba(6,182,212,0.35)] filter-none z-20"
          : "border-white/10 bg-slate-900/60 scale-95 opacity-70 blur-[1px] rotate-y-6 z-10"
      }`}
      style={{ perspective: 1000, willChange: "transform, opacity, filter" }}
    >
      {/* Project Image Banner Header (Clickable Link) */}
      {project.image && (
        <a
          href={project.liveUrl || "#"}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="OPEN"
          className="relative block h-48 sm:h-56 w-full overflow-hidden border-b border-white/10 bg-slate-950 group-hover:cursor-pointer"
        >
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110 filter brightness-[0.9] group-hover:brightness-100"
          />
          {/* Subtle Gradient Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-black/40" />

          {/* Top Category Badge */}
          <div className="absolute top-3 left-3 z-10 rounded-full border border-white/15 bg-slate-950/80 px-3 py-1 text-[10px] font-mono font-semibold text-cyan-300 backdrop-blur-md">
            0{index + 1} // {project.category}
          </div>

          <div className="absolute top-3 right-3 z-10 rounded-full border border-white/15 bg-slate-950/80 px-3 py-1 text-[10px] font-mono text-slate-300 backdrop-blur-md">
            {project.role}
          </div>
        </a>
      )}

      {/* Card Body Content */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-6 space-y-4">
        
        {/* Title & Description */}
        <div className="space-y-2">
          <a
            href={project.liveUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="OPEN"
            className="group/title block"
          >
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight group-hover/title:text-cyan-300 transition-colors flex items-center gap-2">
              <span>{project.title}</span>
              <ExternalLink className="h-4 w-4 opacity-0 group-hover/title:opacity-100 text-cyan-400 transition-opacity" />
            </h3>
          </a>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Tech Badges & Links */}
        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech, i) => (
              <span
                key={i}
                className="rounded-full border border-white/10 bg-slate-950/80 px-2.5 py-0.5 text-[10px] font-mono text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="flex items-center gap-3 pt-2 border-t border-white/10">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-1.5 text-xs font-semibold text-white shadow-md transition-all duration-300 hover:shadow-[0_0_20px_#06b6d4] hover:scale-105"
              >
                <span>Visit Live Site</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/60 px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition-all hover:border-cyan-400 hover:text-white"
              >
                <GithubIcon className="h-3 w-3" />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
