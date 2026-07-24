# Vishal Dhiman — Futuristic Interactive Portfolio

A premium, futuristic, and highly interactive personal portfolio website built for **Vishal Dhiman (Full-Stack Software Engineer)** using **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP & ScrollTrigger**, **Lenis Smooth Scroll**, **Framer Motion**, and **Three.js/Canvas**.

---

## 🌟 Key Features

- **Master Scroll-Driven Experience**: Continuous GSAP ScrollTrigger timelines synced with Lenis smooth inertia scrolling across 11 master scroll scenes.
- **Storyteller Animated Portrait Actor**: Interactive 3D mouse parallax tilt, glowing cyber brackets, light sweep effects, and floating animations.
- **Production Experience Timeline**: Step-pinned work experience cards (Klocrix Business Solutions, WorkVEU, Antier Solutions) with active role highlights and progress line draws.
- **Multi-Layered Skills Ecosystem**: Infinite tech marquee ticker paired with dual-direction opposite scrolling skill rows.
- **Horizontal Project Showcase Gallery**: 300vh pinned horizontal scroll track featuring generated high-resolution project mockups (`UIForge`, `RailFlow`, `AI/LLM Automation Studio`) with 3D Y-axis depth rotations and scale focus.
- **Interactive Contact Section**: Form validation, toast feedback, email copy trigger, download resume button, and canvas confetti celebration on submit.
- **Performance & Accessibility**: Production-ready static page pre-rendering, hardware acceleration (`will-change`), and `prefers-reduced-motion` compliance.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14+ (App Router, React 18/19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4, Glassmorphism, Custom Design System
- **Animations**: GSAP, GSAP ScrollTrigger, Lenis Smooth Scroll, Framer Motion
- **Background Effects**: HTML5 Canvas Particle Constellations, Radial Lighting Orbs
- **Icons & UI**: Lucide React, Custom SVG Social Icons, Canvas Confetti

---

## 🚀 Quick Start & Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/raghu848/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── cvimage/              # Portrait photo assets (IMG_1902.PNG)
│   ├── projects/             # Generated high-resolution project mockups
│   └── portrait.png          # Shared portrait actor file
├── src/
│   ├── app/
│   │   ├── globals.css       # Design tokens, glassmorphism utilities, Lenis styles
│   │   ├── layout.tsx        # SEO metadata and font configuration
│   │   └── page.tsx          # Main single-page scroll journey
│   ├── components/
│   │   ├── about/            # AboutSection component
│   │   ├── background/       # Canvas ParticleBackground component
│   │   ├── contact/          # ContactSection with form validation & confetti
│   │   ├── cursor/           # Dual-ring CustomCursor component
│   │   ├── education/        # Education & Certifications timeline
│   │   ├── experience/       # Step-pinned ExperienceTimeline component
│   │   ├── hero/             # HeroSection component
│   │   ├── navbar/           # Fixed Navbar & ScrollProgress line
│   │   ├── portrait/         # Storyteller AnimatedPortrait component
│   │   ├── projects/         # Pinned horizontal ProjectGallery & ProjectCard
│   │   └── skills/           # Dual-direction SkillsSection & tech marquee
│   └── data/
│       └── portfolioData.ts  # Structured dataset for portfolio content
└── README.md
```

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
