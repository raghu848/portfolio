"use client";

import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import ParticleBackground from "@/components/background/ParticleBackground";
import CustomCursor from "@/components/cursor/CustomCursor";
import Navbar from "@/components/navbar/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import AboutSection from "@/components/about/AboutSection";
import ExperienceTimeline from "@/components/experience/ExperienceTimeline";
import SkillsSection from "@/components/skills/SkillsSection";
import ProjectGallery from "@/components/projects/ProjectGallery";
import EducationSection from "@/components/education/EducationSection";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <SmoothScrollProvider>
      {/* Noise Grain Backdrop Overlay */}
      <div className="grain-bg" />

      {/* Cyber Canvas Particle Constellation */}
      <ParticleBackground />

      {/* Custom Desktop Physics Cursor */}
      <CustomCursor />

      {/* Fixed Navigation Header */}
      <Navbar />

      {/* Main Single Page Cinematic Journey */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ExperienceTimeline />
        <SkillsSection />
        <ProjectGallery />
        <EducationSection />
        <ContactSection />
      </main>

      {/* Site Footer */}
      <Footer />
    </SmoothScrollProvider>
  );
}
