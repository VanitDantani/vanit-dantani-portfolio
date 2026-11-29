import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Background() {
  const [isTouchDevice, setIsTouchDevice] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
  });

  // Motion values for smooth hardware-accelerated spotlight
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const springConfig = { damping: 28, stiffness: 140, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(pointer: coarse)");
    const handleMediaChange = (e) => setIsTouchDevice(e.matches);
    mediaQuery.addEventListener("change", handleMediaChange);

    if (isTouchDevice) {
      return () => mediaQuery.removeEventListener("change", handleMediaChange);
    }

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY, isTouchDevice]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-50 bg-[#05050A] select-none" aria-hidden="true">
      {/* 1. Dark Obsidian Base Layer */}
      <div className="absolute inset-0 bg-[#05050A]" />

      {/* 2. Architectural Dot Grid Overlay */}
      <div
        className="absolute inset-0 opacity-60 bg-[radial-gradient(#ffffff14_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"
      />

      {/* Subtle Perspective Cyber Grid lines in the distance */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:96px_96px]" />

      {/* 3. Slow-moving Ambient Aurora 1: Deep Indigo behind Hero & Top */}
      <motion.div
        className="absolute -top-[10%] left-[15%] w-[45vw] min-w-[320px] max-w-[700px] h-[45vw] min-h-[320px] max-h-[700px] rounded-full bg-[#3B82F6] opacity-[0.12] blur-[100px] md:blur-[140px]"
        animate={{
          x: [0, 40, -30, 0],
          y: [0, 50, 20, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 4. Slow-moving Ambient Aurora 2: Electric Violet behind Projects & Mid Section */}
      <motion.div
        className="absolute top-[45%] right-[10%] w-[50vw] min-w-[340px] max-w-[750px] h-[50vw] min-h-[340px] max-h-[750px] rounded-full bg-[#8B5CF6] opacity-[0.11] blur-[110px] md:blur-[150px]"
        animate={{
          x: [0, -50, 30, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.12, 0.98, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Auxiliary Soft Accent Glow for Depth at Footer */}
      <motion.div
        className="absolute -bottom-[10%] left-[30%] w-[40vw] min-w-[280px] max-w-[600px] h-[30vw] min-h-[220px] rounded-full bg-[#3B82F6] opacity-[0.08] blur-[120px]"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.06, 0.1, 0.06],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 5. Smooth Hardware-Accelerated Mouse Spotlight Glow (Desktop Only) */}
      {!isTouchDevice && (
        <motion.div
          className="hidden md:block fixed top-0 left-0 w-[650px] h-[650px] rounded-full pointer-events-none -z-40"
          style={{
            x: smoothX,
            y: smoothY,
            translateX: "-50%",
            translateY: "-50%",
            background:
              "radial-gradient(circle closest-side, rgba(59, 130, 246, 0.10), rgba(139, 92, 246, 0.05), transparent 80%)",
          }}
        />
      )}

      {/* Top & Bottom Soft Vignette for pristine contrast */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#05050A] to-transparent opacity-80" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#05050A] to-transparent opacity-90" />
    </div>
  );
}
