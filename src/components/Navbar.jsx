import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileDown, ArrowUpRight, Sun, Moon } from 'lucide-react';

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
  const [activeSection, setActiveSection] = useState('');
  const [isNightMode, setIsNightMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('portfolio-theme') === 'night';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isNightMode);
    localStorage.setItem('portfolio-theme', isNightMode ? 'night' : 'day');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isNightMode ? '#161814' : '#F6F3EB');
    }
  }, [isNightMode]);

  useEffect(() => {
    const handleScrollEvent = () => {
      setIsScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const item of navItems) {
        const id = item.href.replace('#', '');
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScrollEvent, { passive: true });
    handleScrollEvent();
    return () => window.removeEventListener('scroll', handleScrollEvent);
  }, []);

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
          offset: -76,
          duration: 1.0,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        const y = element.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-200">
      <div
        className={`w-full transition-colors duration-300 ${
          isScrolled || isMobileMenuOpen
            ? 'bg-[var(--bg-primary)] border-b border-[var(--border-primary)] py-3'
            : 'bg-[var(--bg-primary)]/95 border-b border-transparent py-3.5 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3">
          {/* Editorial Brand Monogram */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setIsMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-2.5 focus:outline-none shrink-0"
            aria-label="Vanit Dantani Home"
          >
            <motion.span
              whileHover={{ rotate: -4, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="w-9 h-9 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border border-[var(--border-primary)] flex items-center justify-center font-bold text-xs tracking-wider group-hover:bg-[var(--btn-primary-hover)] transition-colors"
            >
              VD
            </motion.span>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-bold tracking-tight font-display text-[var(--text-primary)] flex items-center gap-1.5">
                Vanit Dantani
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--accent-coral)]" />
              </span>
              <span className="text-[10px] font-mono text-[var(--accent-olive)] tracking-wider uppercase -mt-0.5 hidden sm:block">
                Aspiring AI Engineer
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links, Resume & Day/Night Switcher */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5" aria-label="Primary navigation">
            <div className="flex items-center space-x-1 mr-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`relative text-xs lg:text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
                      isActive
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 bg-[var(--badge-lime-bg)] border border-[var(--badge-lime-border)] rounded-lg -z-10"
                      />
                    )}
                    {item.name}
                  </a>
                );
              })}
            </div>

            {/* Highlighted Resume Pill */}
            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              href="/Vanit_Dantani_Resume.pdf"
              download="Vanit_Dantani_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-semibold rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] transition-colors ml-1"
              aria-label="Download Resume"
            >
              <FileDown size={14} />
              <span>Resume</span>
            </motion.a>

            {/* Editorial Day / Night Mode Toggle Pill */}
            <button
              onClick={() => setIsNightMode(!isNightMode)}
              className="relative flex items-center w-16 h-8 rounded-full bg-[var(--bg-surface)] border border-[var(--border-primary)] hover:border-[var(--accent-olive)] p-1 cursor-pointer transition-colors ml-2 shrink-0"
              aria-label={isNightMode ? 'Switch to Day mode' : 'Switch to Night mode'}
              title={isNightMode ? 'Day Mode' : 'Night Mode'}
            >
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                className={`w-6 h-6 rounded-full flex items-center justify-center z-10 ${
                  isNightMode
                    ? 'ml-auto bg-[#C8E476] text-[#161814]'
                    : 'mr-auto bg-[#232822] text-[#FFFDF6]'
                }`}
              >
                {isNightMode ? <Moon size={13} strokeWidth={2.3} /> : <Sun size={13} strokeWidth={2.3} />}
              </motion.span>
              <span className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none opacity-45">
                <Sun size={12} className="text-[var(--text-muted)]" />
                <Moon size={12} className="text-[var(--text-muted)]" />
              </span>
            </button>
          </nav>

          {/* Mobile Actions: Day/Night Toggle + Quick CV + Hamburger */}
          <div className="flex md:hidden items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setIsNightMode(!isNightMode)}
              className="w-10 h-10 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-primary)] text-[var(--text-primary)] hover:border-[var(--accent-olive)] flex items-center justify-center active:scale-95 transition-all cursor-pointer"
              aria-label={isNightMode ? 'Switch to Day mode' : 'Switch to Night mode'}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isNightMode ? (
                  <motion.span
                    key="moon"
                    initial={{ rotate: -60, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 60, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Moon size={17} className="text-[#C8E476]" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="sun"
                    initial={{ rotate: 60, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -60, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Sun size={17} className="text-[#EF754C]" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <a
              href="/Vanit_Dantani_Resume.pdf"
              download="Vanit_Dantani_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-xl bg-[var(--badge-lime-bg)] border border-[var(--badge-lime-border)] text-[var(--text-primary)] text-xs font-mono font-semibold flex items-center gap-1 active:scale-95 transition-transform"
              aria-label="Download Resume"
            >
              <FileDown size={14} />
              <span>CV</span>
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-[var(--bg-surface)] border border-[var(--border-primary)] text-[var(--text-primary)] hover:border-[var(--accent-olive)] active:scale-95 transition-all"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isMobileMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <X size={20} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Menu size={20} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-[var(--bg-surface)] border-b border-[var(--border-primary)]"
          >
            <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col space-y-1.5">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <motion.a
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.035 }}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`min-h-[48px] flex items-center justify-between px-4 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--badge-lime-bg)] text-[var(--text-primary)] border border-[var(--badge-lime-border)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-inset)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive ? 'bg-[var(--accent-coral)]' : 'bg-[var(--border-primary)]'
                        }`}
                      />
                      {item.name}
                    </span>
                    <ArrowUpRight size={16} className="text-[var(--accent-olive)]" />
                  </motion.a>
                );
              })}

              {/* Mobile Drawer Mode & Resume Actions */}
              <div className="pt-4 mt-2 border-t border-[var(--border-primary)] space-y-2.5">
                <button
                  onClick={() => setIsNightMode(!isNightMode)}
                  className="min-h-[46px] w-full px-4 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-primary)] text-[var(--text-primary)] text-sm font-mono flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    {isNightMode ? (
                      <>
                        <Moon size={16} className="text-[#C8E476]" />
                        <span>Night Mode Active</span>
                      </>
                    ) : (
                      <>
                        <Sun size={16} className="text-[#EF754C]" />
                        <span>Day Mode Active</span>
                      </>
                    )}
                  </span>
                  <span className="text-xs text-[var(--accent-olive)]">
                    Switch to {isNightMode ? 'Day' : 'Night'}
                  </span>
                </button>

                <a
                  href="/Vanit_Dantani_Resume.pdf"
                  download="Vanit_Dantani_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="min-h-[48px] w-full bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-medium text-sm rounded-xl flex items-center justify-center gap-2 hover:bg-[var(--btn-primary-hover)] active:scale-[0.98] transition-all"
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
  );
}
