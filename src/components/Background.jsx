import { motion, useReducedMotion, useScroll, useTransform, useSpring } from "framer-motion";

export default function Background() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 70, damping: 24, mass: 0.4 });
  const driftUpSlow = useTransform(smoothProgress, [0, 1], [0, -36]);
  const driftDownSlow = useTransform(smoothProgress, [0, 1], [0, 32]);
  const driftUpGentle = useTransform(smoothProgress, [0, 1], [0, -22]);

  const floatSlow = (yOffset = 10, xOffset = 4, rotateDeg = 3, duration = 14, delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          animate: {
            y: [0, -yOffset, 0, yOffset * 0.65, 0],
            x: [0, xOffset, 0, -xOffset * 0.5, 0],
            rotate: [0, rotateDeg, 0, -rotateDeg * 0.6, 0],
          },
          transition: {
            duration,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
          },
        };

  const drawPath = (delay = 0.15, duration = 1.8) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration, delay, ease: "easeOut" },
        };

  const breathe = (scaleMax = 1.06, duration = 10, delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          animate: { scale: [1, scaleMax, 1] },
          transition: { duration, delay, repeat: Infinity, ease: "easeInOut" },
        };

  const twinkleStar = (duration = 6, delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          animate: {
            scale: [0.85, 1.18, 0.85],
            opacity: [0.35, 0.72, 0.35],
            rotate: [0, 15, 0],
          },
          transition: { duration, delay, repeat: Infinity, ease: "easeInOut" },
        };

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[var(--bg-primary)] select-none transition-colors duration-300"
      aria-hidden="true"
    >
      {/* 1. Theme Base */}
      <div className="absolute inset-0 bg-[var(--bg-primary)] transition-colors duration-300" />

      {/* 2. Subtle Dotted-Grid Paper Texture */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(var(--dot-color) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* 3. Architectural Margin Frame Rules & Corner Registration Marks */}
      <div className="hidden md:block absolute inset-y-0 left-8 lg:left-14 w-px bg-[var(--margin-line)]" />
      <div className="hidden md:block absolute inset-y-0 right-8 lg:right-14 w-px bg-[var(--margin-line)]" />
      <div className="hidden lg:block absolute top-24 left-8 lg:left-14 w-3 h-px bg-[var(--accent-olive)] opacity-35" />
      <div className="hidden lg:block absolute top-24 right-8 lg:right-14 w-3 -translate-x-3 h-px bg-[var(--accent-olive)] opacity-35" />

      {/* 4. Top-Left: Rotating Studio Compass & Registration Crosshair */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: driftUpGentle }}
        className="absolute -top-6 -left-6 w-28 h-28 sm:w-44 sm:h-44 lg:w-64 lg:h-64"
      >
        <motion.svg
          {...floatSlow(7, 3, 2, 16, 0)}
          viewBox="0 0 220 220"
          fill="none"
          className="w-full h-full opacity-90"
        >
          <motion.circle
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 85, repeat: Infinity, ease: "linear" }}
            style={{ originX: "82px", originY: "82px" }}
            cx="82"
            cy="82"
            r="68"
            stroke="var(--border-primary)"
            strokeWidth="1.25"
            strokeDasharray="4 6"
          />
          <motion.circle
            {...drawPath(0.2, 1.5)}
            cx="96"
            cy="94"
            r="46"
            stroke="var(--accent-olive)"
            strokeOpacity="0.34"
            strokeWidth="1.25"
          />
          <motion.circle
            {...breathe(1.15, 8, 0.5)}
            style={{ originX: "144px", originY: "52px" }}
            cx="144"
            cy="52"
            r="7.5"
            fill="var(--accent-blue)"
            fillOpacity="var(--shape-blue-opacity)"
          />
          <path
            d="M158 118V130M152 124H164"
            stroke="var(--accent-olive)"
            strokeOpacity="0.5"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </motion.svg>
      </motion.div>

      {/* 5. Top-Right: Hand-Drawn Organic Ribbon, Breathing Lime Pebble & Coral Bead */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: driftDownSlow }}
        className="absolute top-14 -right-6 sm:right-2 lg:right-12 w-28 h-28 sm:w-44 sm:h-44 lg:w-60 lg:h-60"
      >
        <motion.svg
          {...floatSlow(12, -5, -3, 18, 1.2)}
          viewBox="0 0 240 240"
          fill="none"
          className="w-full h-full"
        >
          <motion.path
            {...breathe(1.05, 11, 0)}
            style={{ originX: "138px", originY: "100px" }}
            d="M126 52C155 44 188 64 191 96C194 128 166 154 134 152C102 150 82 124 85 95C88 66 97 60 126 52Z"
            fill="var(--accent-lime)"
            fillOpacity="var(--shape-lime-opacity)"
          />
          <motion.path
            {...drawPath(0.25, 2.1)}
            d="M68 112C76 74 118 46 154 58C188 69 198 110 176 138C156 164 114 168 92 145C76 128 84 96 112 88C136 81 154 102 142 124"
            stroke="var(--ink-stroke)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.circle
            animate={prefersReducedMotion ? undefined : { y: [0, -5, 0], x: [0, 3, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            cx="72"
            cy="68"
            r="5"
            fill="var(--accent-coral)"
            fillOpacity="0.72"
          />
          <motion.path
            {...twinkleStar(6.5, 1)}
            style={{ originX: "184px", originY: "54px" }}
            d="M184 46C184 51 186 54 191 54C186 54 184 57 184 62C184 57 182 54 177 54C182 54 184 51 184 46Z"
            fill="var(--accent-olive)"
            fillOpacity="0.55"
          />
        </motion.svg>
      </motion.div>

      {/* 6. Upper-Mid Left: Botanical Swaying Leaf Curve & Pill Frame */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: driftUpSlow }}
        className="hidden sm:block absolute top-[35%] -left-4 lg:left-6 w-32 h-40 md:w-40 md:h-48"
      >
        <motion.svg
          {...floatSlow(10, 4, 2, 19, 0.8)}
          viewBox="0 0 180 220"
          fill="none"
          className="w-full h-full"
        >
          <rect
            x="28"
            y="40"
            width="74"
            height="98"
            rx="37"
            stroke="var(--border-primary)"
            strokeWidth="1.3"
          />
          <motion.path
            {...drawPath(0.35, 1.8)}
            d="M42 162C56 140 72 156 88 134C104 112 118 128 134 104"
            stroke="var(--accent-olive)"
            strokeOpacity="0.4"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <motion.path
            animate={prefersReducedMotion ? undefined : { rotate: [-2.5, 2.5, -2.5] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "65px", originY: "110px" }}
            d="M65 110C56 96 60 80 72 72C82 84 78 100 65 110Z"
            stroke="var(--accent-olive)"
            strokeOpacity="0.34"
            strokeWidth="1.2"
            fill="var(--accent-lime)"
            fillOpacity="var(--shape-lime-opacity)"
          />
          <motion.circle
            {...breathe(1.12, 9, 0.3)}
            style={{ originX: "114px", originY: "64px" }}
            cx="114"
            cy="64"
            r="9"
            stroke="var(--accent-coral)"
            strokeOpacity="0.58"
            strokeWidth="1.35"
          />
          <circle cx="52" cy="90" r="2.2" fill="var(--ink-stroke)" />
          <circle cx="62" cy="96" r="2.2" fill="var(--ink-stroke)" />
        </motion.svg>
      </motion.div>

      {/* 7. Mid-Right: Soft Powder Blue Cutout & Editorial Starbursts */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: driftDownSlow }}
        className="hidden sm:block absolute top-[50%] right-0 lg:right-10 w-36 h-36 md:w-48 md:h-48"
      >
        <motion.svg
          {...floatSlow(11, -4, -2, 17, 2)}
          viewBox="0 0 200 200"
          fill="none"
          className="w-full h-full"
        >
          <motion.rect
            animate={prefersReducedMotion ? undefined : { rotate: [12, 18, 12] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "115px", originY: "99px" }}
            x="74"
            y="58"
            width="82"
            height="82"
            rx="26"
            fill="var(--accent-blue)"
            fillOpacity="var(--shape-blue-opacity)"
          />
          <motion.path
            {...drawPath(0.35, 1.9)}
            d="M66 96C66 64 96 42 128 46C158 50 174 78 168 108C162 138 130 154 100 146C74 139 66 118 66 96Z"
            stroke="var(--ink-stroke)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <motion.path
            {...twinkleStar(5.5, 0.2)}
            style={{ originX: "50px", originY: "63px" }}
            d="M50 54C50 61 52 63 59 63C52 63 50 65 50 72C50 65 48 63 41 63C48 63 50 61 50 54Z"
            fill="var(--accent-olive)"
            fillOpacity="0.55"
          />
          <motion.path
            {...twinkleStar(7, 2)}
            style={{ originX: "164px", originY: "148px" }}
            d="M164 142C164 146 165 148 170 148C165 148 164 150 164 154C164 150 163 148 158 148C163 148 164 146 164 142Z"
            fill="var(--accent-coral)"
            fillOpacity="0.6"
          />
        </motion.svg>
      </motion.div>

      {/* 8. Lower-Mid Left: Minimal Drafting Triangle & Hand-Drawn Wave */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: driftUpGentle }}
        className="hidden md:block absolute top-[68%] left-4 lg:left-14 w-32 h-32 lg:w-40 lg:h-40"
      >
        <motion.svg
          {...floatSlow(9, 5, 3, 21, 0.6)}
          viewBox="0 0 160 160"
          fill="none"
          className="w-full h-full"
        >
          <motion.path
            {...drawPath(0.45, 1.7)}
            d="M42 118L76 44L116 112Z"
            stroke="var(--border-primary)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle
            cx="76"
            cy="88"
            r="10"
            fill="var(--accent-lime)"
            fillOpacity="var(--shape-lime-opacity)"
          />
          <motion.path
            {...drawPath(0.6, 1.6)}
            d="M28 62C42 54 52 68 64 58"
            stroke="var(--accent-coral)"
            strokeOpacity="0.48"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </motion.svg>
      </motion.div>

      {/* 9. Bottom-Left: Minimal Hand-Drawn Spiral & Muted Coral Sunburst */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: driftUpSlow }}
        className="absolute bottom-6 -left-6 sm:left-4 lg:left-10 w-24 h-24 sm:w-36 sm:h-36 md:w-44 md:h-44"
      >
        <motion.svg
          {...floatSlow(9, 4, 3, 15, 1)}
          viewBox="0 0 180 180"
          fill="none"
          className="w-full h-full"
        >
          <motion.circle
            {...breathe(1.08, 10, 0.5)}
            style={{ originX: "62px", originY: "116px" }}
            cx="62"
            cy="116"
            r="24"
            fill="var(--accent-coral)"
            fillOpacity="var(--shape-coral-opacity)"
          />
          <motion.path
            {...drawPath(0.5, 2.0)}
            d="M78 122C62 118 54 102 64 88C74 74 96 76 106 90C118 107 108 132 86 138C62 144 38 124 40 96"
            stroke="var(--ink-stroke)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <motion.rect
            animate={prefersReducedMotion ? undefined : { rotate: [0, 90, 180, 270, 360] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            style={{ originX: "122px", originY: "78px" }}
            x="118"
            y="74"
            width="8"
            height="8"
            rx="1.5"
            stroke="var(--accent-olive)"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
        </motion.svg>
      </motion.div>

      {/* 10. Bottom-Right: Geometric Arch, Floating Sun & Drafting Ruler */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: driftUpGentle }}
        className="absolute bottom-4 -right-4 sm:right-6 lg:right-14 w-28 h-24 sm:w-44 sm:h-36 md:w-52 md:h-44"
      >
        <motion.svg
          {...floatSlow(8, -3, -2, 20, 0.5)}
          viewBox="0 0 200 180"
          fill="none"
          className="w-full h-full"
        >
          <motion.path
            {...drawPath(0.45, 1.7)}
            d="M68 156V98C68 72.5949 88.5949 52 114 52C139.405 52 160 72.5949 160 98V156"
            stroke="var(--border-primary)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <motion.circle
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
            cx="114"
            cy="96"
            r="15"
            fill="var(--accent-lime)"
            fillOpacity="var(--shape-lime-opacity)"
            stroke="var(--accent-olive)"
            strokeOpacity="0.34"
            strokeWidth="1.15"
          />
          <motion.line
            animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, -24] }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            x1="44"
            y1="134"
            x2="172"
            y2="134"
            stroke="var(--ink-stroke)"
            strokeWidth="1.15"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          <path
            d="M60 128V134M88 128V134M116 128V134M144 128V134"
            stroke="var(--ink-stroke)"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </motion.svg>
      </motion.div>
    </div>
  );
}
