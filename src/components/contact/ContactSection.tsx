"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { portfolioData } from "@/data/portfolioData";
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Download,
  MessageSquare
} from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon
} from "@/components/ui/SocialIcons";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Word-by-word reveal for headline
      gsap.from(".contact-word", {
        opacity: 0,
        y: 25,
        stagger: 0.1,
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus("error");
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setFormStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setFormStatus("loading");

    setTimeout(() => {
      setFormStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });

      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.7 },
        colors: ["#06b6d4", "#0066ff", "#8b5cf6"],
      });
    }, 1200);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen w-full py-28 px-6 lg:px-12 border-t border-white/5 bg-[#060608] flex items-center justify-center"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-cyan-500/5 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl w-full relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-3 mb-16 text-center lg:text-left">
          <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-cyan-400 font-mono text-xs tracking-widest uppercase">
            <MessageSquare className="h-4 w-4" />
            <span>07 // INITIATE COLLABORATION</span>
          </div>
          <h2
            ref={headlineRef}
            className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight"
          >
            <span className="contact-word inline-block">Let’s</span>{" "}
            <span className="contact-word inline-block">Create</span>{" "}
            <span className="contact-word inline-block">Something</span>{" "}
            <span className="contact-word inline-block text-gradient-cyan">Meaningful.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Contact Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Whether you are looking to build a high-performance web platform, integrate real-time workflows, or add a skilled Full-Stack engineer to your team—I am ready to collaborate.
            </p>

            {/* Email Copy Box */}
            <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-3">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                DIRECT EMAIL CONTACT
              </span>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-950/80 p-3">
                <span className="text-xs sm:text-sm font-mono text-cyan-300 truncate">
                  {portfolioData.personal.email}
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-all hover:bg-cyan-500/20 hover:text-cyan-300"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-3">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                DEVELOPER PROFILES & SOCIALS
              </span>
              <div className="flex flex-wrap gap-3">
                {portfolioData.socials.linkedin && (
                  <a
                    href={portfolioData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-900/60 text-slate-300 transition-all hover:border-cyan-400 hover:bg-slate-800 hover:text-white"
                  >
                    <LinkedinIcon className="h-5 w-5" />
                  </a>
                )}
                {portfolioData.socials.github && (
                  <a
                    href={portfolioData.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-900/60 text-slate-300 transition-all hover:border-cyan-400 hover:bg-slate-800 hover:text-white"
                  >
                    <GithubIcon className="h-5 w-5" />
                  </a>
                )}
              </div>
            </div>

            {/* Download CV Banner */}
            <a
              href={portfolioData.personal.cvDownloadPath}
              download
              className="group flex items-center justify-between rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-blue-900/40 via-cyan-950/40 to-slate-900/50 p-6 backdrop-blur-md transition-all hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]"
            >
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white">
                  Looking for my formal resume?
                </h4>
                <p className="text-xs text-slate-400">
                  Download complete resume file
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500 text-slate-950 transition-transform group-hover:scale-110">
                <Download className="h-5 w-5" />
              </div>
            </a>
          </div>

          {/* Right Interactive Form Column */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-8 border border-white/15 relative">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 uppercase tracking-wider">
                      Your Name <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-cyan-400 focus:bg-slate-900/90"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 uppercase tracking-wider">
                      Your Email <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-cyan-400 focus:bg-slate-900/90"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-300 uppercase tracking-wider">
                    Subject / Project Inquiry
                  </label>
                  <input
                    type="text"
                    placeholder="Full-Stack Web App / Open Position"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-cyan-400 focus:bg-slate-900/90"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-300 uppercase tracking-wider">
                    Message <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your vision, project goals, or requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-cyan-400 focus:bg-slate-900/90 resize-none"
                  />
                </div>

                {formStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-950/40 p-4 text-xs font-medium text-rose-300"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}

                {formStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/40 p-4 text-xs font-medium text-emerald-300"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Thank you! Your message has been sent successfully. I will get back to you shortly.</span>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={formStatus === "loading"}
                  className="group relative flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 py-4 text-sm font-semibold text-white shadow-[0_0_25px_rgba(0,102,255,0.4)] transition-all hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] hover:scale-[1.01] disabled:opacity-50"
                >
                  {formStatus === "loading" ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
