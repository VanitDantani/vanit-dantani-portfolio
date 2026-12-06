import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      if (window.lenis) {
        window.lenis.scrollTo(el, { offset: -76 });
      } else {
        const y = el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center pt-28 sm:pt-36 md:pt-40 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto w-full text-center relative z-10">

        {/* Editorial Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-primary)] text-[var(--accent-olive)] text-[11px] sm:text-sm font-mono mb-7 max-w-full"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--accent-coral)] shrink-0" />
          <span className="truncate">Aspiring AI Engineer • Open for Roles</span>
        </motion.div>

        {/* Main Editorial Headline with Animated Highlighter Sweep */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="text-[2.25rem] sm:text-5xl md:text-7xl font-bold font-display tracking-tight text-[var(--text-primary)] mb-6 leading-[1.12] text-balance"
        >
          Building scalable{' '}
          <span className="relative inline-block">
            <span className="font-serif italic font-normal text-[var(--text-primary)] tracking-normal px-1 sm:px-1.5 relative z-10">
              software systems.
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-1 sm:bottom-2 left-0 right-0 h-3 sm:h-4 bg-[var(--highlight-sweep)] -z-0 rounded-sm origin-left"
              aria-hidden="true"
            />
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto font-sans leading-relaxed mb-9 sm:mb-10 px-1 font-normal"
        >
          I'm{' '}
          <span className="text-[var(--text-primary)] font-semibold underline decoration-[var(--accent-coral)] decoration-2 underline-offset-4">
            Vanit Dantani
          </span>
          , an aspiring AI Engineer focused on creating high-performance, intelligent applications.
        </motion.p>

        {/* Tactile Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto mb-10 sm:mb-12"
        >
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleScrollTo('projects')}
            className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-xl bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-display font-medium text-sm sm:text-base hover:bg-[var(--btn-primary-hover)] transition-colors flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>View Work</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleScrollTo('contact')}
            className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] font-display font-medium text-sm sm:text-base border border-[var(--border-primary)] hover:border-[var(--accent-olive)] transition-colors flex items-center justify-center cursor-pointer"
          >
            Contact Me
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="flex flex-col items-center gap-1.5 text-[var(--accent-olive)] cursor-pointer"
          onClick={() => handleScrollTo('about')}
        >
          <span className="text-[11px] font-mono tracking-widest uppercase">Explore Profile</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={16} />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
