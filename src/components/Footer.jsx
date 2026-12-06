import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowUp, Heart } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative z-10 bg-transparent pt-14 sm:pt-20 pb-10 overflow-hidden border-t border-[var(--border-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Main CTA Banner */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 sm:gap-8 mb-12 sm:mb-16 pb-10 sm:pb-12 border-b border-[var(--border-primary)]">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-[var(--text-primary)] mb-4 leading-tight">
              Let's build something <br />
              <span className="font-serif italic font-normal underline decoration-[var(--accent-coral)] decoration-2 underline-offset-4">
                extraordinary.
              </span>
            </h2>
            <p className="text-[var(--text-muted)] text-sm sm:text-base leading-relaxed mb-6 font-normal">
              Available for full-time AI & Software Engineering opportunities, high-impact internships, and selective client projects.
            </p>
            <a
              href="mailto:vanitdantani05@gmail.com"
              className="inline-flex items-center gap-2 text-sm sm:text-lg font-mono text-[var(--text-primary)] hover:text-[var(--accent-coral)] transition-colors group break-all"
            >
              <span>vanitdantani05@gmail.com</span>
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-[var(--accent-coral)] shrink-0" size={18} />
            </a>
          </div>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={scrollToTop}
            className="min-h-[44px] min-w-[44px] px-4 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-primary)] text-[var(--text-primary)] hover:border-[var(--accent-olive)] hover:bg-[var(--badge-lime-bg)] transition-colors flex items-center justify-center gap-2 self-start md:self-auto cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
            <span className="text-xs font-mono">Back to top</span>
          </motion.button>
        </div>

        {/* Bottom Credits Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs font-mono text-[var(--text-muted)] text-center sm:text-left">
          <div>
            <p>© {new Date().getFullYear()} Vanit Dantani. All rights reserved.</p>
          </div>

          <div className="flex items-center justify-center gap-1.5 flex-wrap">
            <span>Crafted with</span>
            <Heart size={13} className="text-[var(--accent-coral)] fill-[var(--accent-coral)]" />
            <span>by Vanit Dantani</span>
          </div>

          <div className="text-[var(--accent-olive)]">
            <span>Ahmedabad, Gujarat, India</span>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Watermark */}
      <div
        className="absolute -bottom-3 sm:-bottom-5 left-1/2 -translate-x-1/2 w-full max-w-[1400px] overflow-hidden flex justify-center pointer-events-none opacity-[0.045] select-none"
        aria-hidden="true"
      >
        <span className="text-[12vw] font-bold text-[var(--text-primary)] whitespace-nowrap leading-none tracking-tighter">
          VANIT DANTANI
        </span>
      </div>
    </footer>
  );
}
