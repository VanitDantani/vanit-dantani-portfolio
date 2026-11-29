import { ArrowUpRight, ArrowUp, Heart } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#05050A] pt-16 sm:pt-20 pb-10 overflow-hidden border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Main CTA Banner */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16 pb-12 border-b border-white/[0.08]">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white mb-4 leading-tight">
              Let's build something <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400">
                extraordinary.
              </span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6 font-normal">
              Available for full-time AI & Software Engineering opportunities, high-impact internships, and selective client projects.
            </p>
            <a
              href="mailto:vanitdantani05@gmail.com"
              className="inline-flex items-center gap-2 text-sm sm:text-lg font-mono text-blue-400 hover:text-white transition-colors group"
            >
              <span>vanitdantani05@gmail.com</span>
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="min-h-[44px] min-w-[44px] p-3 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 hover:border-blue-500/40 transition-all flex items-center justify-center gap-2 self-start md:self-auto cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
            <span className="text-xs font-mono hidden sm:inline">Back to top</span>
          </button>
        </div>

        {/* Bottom Credits Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div>
            <p>© {new Date().getFullYear()} Vanit Dantani. All rights reserved.</p>
          </div>

          <div className="flex items-center gap-1.5">
            <span>Crafted with</span>
            <Heart size={13} className="text-rose-500 fill-rose-500" />
            <span>using React, Tailwind CSS & Framer Motion</span>
          </div>

          <div className="text-slate-500">
            <span>Ahmedabad, Gujarat, India</span>
          </div>
        </div>
      </div>

      {/* Background Subtle Watermark  */}
      <div
        className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-full max-w-[1400px] overflow-hidden flex justify-center pointer-events-none opacity-[0.03] select-none"
        aria-hidden="true"
      >
        <span className="text-[13vw] font-bold text-white whitespace-nowrap leading-none tracking-tighter">
          VANIT DANTANI
        </span>
      </div>
    </footer>
  );
}
