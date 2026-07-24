"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function CustomCursor() {
  const [cursorText, setCursorText] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth springs for outer ring trailing effect
  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  useEffect(() => {
    // Check if device supports touch only
    const checkTouch = () => {
      if (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 1024) {
        setIsTouchDevice(true);
      } else {
        setIsTouchDevice(false);
        document.body.classList.add("custom-cursor-active");
      }
    };

    checkTouch();
    window.addEventListener("resize", checkTouch);

    const moveCursor = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);

      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);

      // Check hover targets under cursor
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactiveEl = target.closest(
        "a, button, input, textarea, [data-cursor], .interactive-hover"
      ) as HTMLElement | null;

      if (interactiveEl) {
        setIsHovered(true);
        const customText = interactiveEl.getAttribute("data-cursor");
        if (customText) {
          setCursorText(customText);
        } else if (interactiveEl.tagName === "A" && interactiveEl.getAttribute("target") === "_blank") {
          setCursorText("OPEN");
        } else if (interactiveEl.classList.contains("project-card")) {
          setCursorText("VIEW");
        } else {
          setCursorText("");
        }
      } else {
        setIsHovered(false);
        setCursorText("");
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("resize", checkTouch);
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [cursorX, cursorY, dotX, dotY, isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden">
      {/* Small Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#06b6d4]"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* Trailing Outer Ring / Badge */}
      <motion.div
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-all duration-300 ${
          cursorText
            ? "h-16 w-16 bg-cyan-500/20 border-cyan-400 backdrop-blur-sm"
            : isHovered
            ? "h-12 w-12 bg-blue-500/10 border-blue-500/60 scale-110"
            : "h-8 w-8 border-white/30"
        }`}
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        {cursorText && (
          <span className="text-[10px] font-bold tracking-widest text-cyan-300 uppercase">
            {cursorText}
          </span>
        )}
      </motion.div>
    </div>
  );
}
