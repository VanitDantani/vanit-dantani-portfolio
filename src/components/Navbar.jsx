import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, FileDown, ArrowUpRight } from 'lucide-react';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleScrollEvent = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScrollEvent, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollEvent);
  }, []);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      if (window.lenis) {
        window.lenis.scrollTo(element, { 
          offset: -80,
          duration: 1.2, 
          easing: (t) => 1 - Math.pow(1 - t, 4)
        });
      } else {
        const y = element.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        <div
          className={`w-full transition-all duration-300 ${
            isScrolled || isMobileMenuOpen
              ? 'bg-[#05050A]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-lg shadow-black/40 py-3'
              : 'bg-transparent py-4 sm:py-5'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            {/* Brand Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex items-center gap-2.5 focus:outline-none"
              aria-label="Vanit Dantani Home"
            >
              <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-violet-600 flex items-center justify-center font-bold text-white text-sm shadow-[0_0_15px_rgba(59,130,246,0.5)] group-hover:shadow-[0_0_20px_rgba(139,92,246,0.6)] transition-all">
                VD
              </span>
              <div className="flex flex-col">
                <span className="text-base sm:text-lg font-bold tracking-tight font-display text-white flex items-center gap-1.5">
                  Vanit Dantani
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </span>
                <span className="text-[10px] font-mono text-slate-400 tracking-wider uppercase -mt-0.5 hidden xs:block">
                  Aspiring AI Engineer
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links & Action */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              <div className="flex items-center space-x-1 lg:space-x-2 mr-2">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="relative text-xs lg:text-sm font-medium text-slate-300 hover:text-white px-3 py-1.5 rounded-md hover:bg-white/[0.04] transition-all group"
                  >
                    {item.name}
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-blue-500 to-violet-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
                  </a>
                ))}
              </div>

              {/* Highlighted Resume Button */}
              <a
                href="/Vanit_Dantani_Resume.pdf"
                download="Vanit_Dantani_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-medium rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/30 hover:bg-blue-500/20 hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.25)] transition-all ml-1"
                aria-label="Download Resume"
              >
                <FileDown size={14} className="text-blue-400" />
                <span>Resume</span>
              </a>

              {/* Theme Toggle Pill */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="relative flex items-center w-14 h-7 rounded-full bg-slate-900 border border-slate-700/60 p-0.5 cursor-pointer transition-all ml-2 hover:border-slate-500"
                aria-label="Toggle theme"
              >
                <div
                  className={`w-6 h-6 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(59,130,246,0.6)] flex items-center justify-center transition-transform duration-300 ${
                    isDarkMode ? 'translate-x-0' : 'translate-x-7'
                  }`}
                >
                  {isDarkMode ? (
                    <Moon size={12} className="text-white" strokeWidth={2.5} />
                  ) : (
                    <Sun size={12} className="text-white" strokeWidth={2.5} />
                  )}
                </div>
                <div className="flex justify-between w-full px-1.5 absolute inset-0 items-center pointer-events-none opacity-40">
                  <Moon size={11} className="text-slate-400" />
                  <Sun size={11} className="text-slate-400" />
                </div>
              </button>
            </nav>

            {/* Mobile Actions: Theme + Hamburger Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 flex items-center justify-center hover:text-white"
                aria-label="Toggle theme"
              >
                {isDarkMode ? <Moon size={17} /> : <Sun size={17} />}
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/[0.06] border border-white/10 text-white hover:bg-white/10 active:scale-95 transition-all"
                aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-Down Glassmorphic Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden overflow-hidden bg-[#05050A]/95 backdrop-blur-2xl border-b border-white/10 shadow-2xl"
            >
              <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col space-y-1">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="min-h-[46px] flex items-center justify-between px-4 rounded-xl text-slate-200 hover:text-white hover:bg-white/[0.06] active:bg-white/[0.1] text-base font-medium transition-colors"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight size={16} className="text-slate-500" />
                  </motion.a>
                ))}

                {/* Mobile Drawer Resume CTA Button */}
                <div className="pt-4 mt-2 border-t border-white/10">
                  <a
                    href="/Vanit_Dantani_Resume.pdf"
                    download="Vanit_Dantani_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="min-h-[48px] w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white font-medium text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 active:scale-[0.98] transition-transform"
                  >
                    <FileDown size={18} />
                    <span>Download Full Resume (PDF)</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
