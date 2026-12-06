import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, GraduationCap, Mail, FileDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './BrandIcons';
import profilePic from '../assets/profile.png';

const socialLinks = [
  {
    name: 'GitHub',
    icon: <GithubIcon size={18} />,
    href: 'https://github.com/VanitDantani',
    label: 'GitHub Profile',
    hoverStyle: 'hover:bg-[var(--badge-lime-bg)] hover:border-[var(--accent-olive)]',
  },
  {
    name: 'LinkedIn',
    icon: <LinkedinIcon size={18} />,
    href: 'https://www.linkedin.com/in/vanit-dantani-23b2582b1',
    label: 'LinkedIn Profile',
    hoverStyle: 'hover:bg-[var(--badge-blue-bg)] hover:border-[var(--accent-olive)]',
  },
  {
    name: 'LeetCode',
    icon: <LeetCodeIcon size={18} />,
    href: 'https://leetcode.com/u/vanitdantani/',
    label: 'LeetCode Profile',
    hoverStyle: 'hover:bg-[var(--badge-coral-bg)] hover:border-[var(--accent-coral)]',
  },
  {
    name: 'Email',
    icon: <Mail size={18} />,
    href: 'mailto:vanitdantani05@gmail.com',
    label: 'Send Email',
    hoverStyle: 'hover:bg-[var(--badge-lime-bg)] hover:border-[var(--accent-olive)]',
  },
];

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="section-padding bg-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10 sm:mb-12 md:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-primary)] text-[var(--accent-olive)] text-xs font-mono uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-olive)]" />
            <span>Profile & Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[var(--text-primary)]">
            About Me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">

          {/* Left Profile Card (lg:col-span-4) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 bento-card p-5 sm:p-8 flex flex-col items-center justify-between relative"
          >
            {/* Circular Headshot with Rotating Editorial Dashed Ring */}
            <div className="relative mb-5 flex flex-col items-center justify-center">
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 lg:w-48 lg:h-48 flex items-center justify-center">
                <motion.svg
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                  viewBox="0 0 200 200"
                  fill="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="96"
                    stroke="var(--accent-olive)"
                    strokeOpacity="0.45"
                    strokeWidth="1.25"
                    strokeDasharray="6 6"
                  />
                </motion.svg>

                <div className="w-[86%] h-[86%] rounded-full overflow-hidden p-1 bg-[var(--bg-inset)] border border-[var(--border-primary)]">
                  <img
                    src={profilePic}
                    alt="Vanit Dantani"
                    className="w-full h-full rounded-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
              </div>

              <span
                className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 w-4 h-4 rounded-full bg-[var(--accent-lime)] border-2 border-[var(--bg-surface)]"
                title="Available for hire"
              />
            </div>

            {/* Name & Role Badge */}
            <div className="text-center mb-5 w-full">
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] font-display">
                Vanit Dantani
              </h3>
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--badge-blue-bg)] border border-[var(--badge-blue-border)] text-[var(--text-primary)] text-xs font-mono font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-olive)]" />
                <span>AI & Full-Stack Engineer</span>
              </div>
            </div>

            {/* Touch-Friendly Social Icons */}
            <div className="w-full grid grid-cols-4 gap-2 mb-5 sm:mb-6">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.name}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`min-h-[44px] flex items-center justify-center rounded-xl bg-[var(--bg-inset)] border border-[var(--border-primary)] text-[var(--text-primary)] transition-colors ${s.hoverStyle}`}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>

            {/* Full-Width Download CV Button */}
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="/Vanit_Dantani_Resume.pdf"
              download="Vanit_Dantani_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] font-display font-medium text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <FileDown size={16} />
              <span>Download CV (PDF)</span>
            </motion.a>
          </motion.div>

          {/* Right Bio Card (lg:col-span-8) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 bento-card p-5 sm:p-8 md:p-10 flex flex-col justify-between relative"
          >
            <div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display text-[var(--text-primary)] mb-5 tracking-tight leading-snug">
                Hello! I'm{' '}
                <span className="font-serif italic font-normal underline decoration-[var(--accent-coral)] decoration-2 underline-offset-4">
                  Vanit Dantani
                </span>
              </h3>

              <div className="space-y-4 text-[var(--text-secondary)] font-sans text-sm sm:text-base leading-relaxed font-normal">
                <p>
                  I am a Computer Engineering student pursuing my{' '}
                  <strong className="text-[var(--text-primary)] font-semibold">B.E. at Government Engineering College Modasa (GTU)</strong>, having previously graduated with a{' '}
                  <strong className="text-[var(--text-primary)] font-semibold">Diploma in Computer Engineering from Government Polytechnic Gandhinagar</strong> with an{' '}
                  <span className="px-1.5 py-0.5 rounded bg-[var(--badge-lime-bg)] text-[var(--text-primary)] border border-[var(--badge-lime-border)] font-mono text-xs sm:text-sm font-semibold">
                    8.44 CGPA
                  </span>.
                </p>
                <p>
                  My engineering journey took off in production web systems during my internship at{' '}
                  <strong className="text-[var(--text-primary)] font-semibold">WayToWeb Pvt. Ltd.</strong>, where I contributed to customer-facing e-commerce platforms and developed an eye for resilient architectures and fluid UI experiences.
                </p>
                <p>
                  Today, I am deeply dedicated to becoming an{' '}
                  <span className="px-1.5 py-0.5 rounded bg-[var(--badge-blue-bg)] text-[var(--text-primary)] border border-[var(--badge-blue-border)] font-semibold">
                    AI Engineer
                  </span>. I build machine learning eligibility pipelines, NLP analysis tools, and full-stack applications like{' '}
                  <strong className="text-[var(--text-primary)] font-semibold">GTU Coach</strong> and{' '}
                  <strong className="text-[var(--text-primary)] font-semibold">Smart Scholarship Management System</strong>—turning practical ideas into working software.
                </p>
              </div>
            </div>

            {/* Education & Location Summary Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 mt-7 sm:mt-8 pt-6 border-t border-[var(--border-primary)]">
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-primary)] hover:border-[var(--accent-olive)] transition-colors">
                <div className="p-2.5 rounded-lg bg-[var(--badge-blue-bg)] border border-[var(--badge-blue-border)] text-[var(--text-primary)] shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--text-primary)] text-xs sm:text-sm mb-1 font-display">
                    Higher Education
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] font-mono leading-relaxed">
                    B.E. Computer Engineering<br />
                    GEC Modasa (GTU)<br />
                    <span className="text-[var(--accent-olive)] font-semibold">July 2025 – July 2028</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-primary)] hover:border-[var(--accent-coral)] transition-colors">
                <div className="p-2.5 rounded-lg bg-[var(--badge-coral-bg)] border border-[var(--badge-coral-border)] text-[var(--text-primary)] shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--text-primary)] text-xs sm:text-sm mb-1 font-display">
                    Location & Availability
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] font-mono leading-relaxed">
                    Ahmedabad, Gujarat, India<br />
                    <span className="text-[var(--accent-olive)] font-semibold">Open to Remote & Relocation</span><br />
                    <span>IST (UTC+5:30)</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
