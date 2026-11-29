import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Mail, FileDown, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './BrandIcons';
import profilePic from '../assets/profile.png';

const socialLinks = [
  {
    name: 'GitHub',
    icon: <GithubIcon size={18} />,
    href: 'https://github.com/VanitDantani',
    label: 'GitHub Profile',
    color: 'hover:text-white hover:border-slate-400'
  },
  {
    name: 'LinkedIn',
    icon: <LinkedinIcon size={18} />,
    href: 'https://www.linkedin.com/in/vanit-dantani-23b2582b1',
    label: 'LinkedIn Profile',
    color: 'hover:text-[#0A66C2] hover:border-[#0A66C2]/50'
  },
  {
    name: 'LeetCode',
    icon: <LeetCodeIcon size={18} />,
    href: 'https://leetcode.com/u/vanitdantani/',
    label: 'LeetCode Profile',
    color: 'hover:text-amber-400 hover:border-amber-400/50'
  },
  {
    name: 'Email',
    icon: <Mail size={18} />,
    href: 'mailto:vanitdantani05@gmail.com',
    label: 'Send Email',
    color: 'hover:text-blue-400 hover:border-blue-400/50'
  }
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-transparent">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl mx-auto"
      >
        {/* Section Heading */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles size={12} />
            <span>Profile & Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white">
            About Me
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Profile Card (lg:col-span-4) - Zero Dead Space */}
          <div className="lg:col-span-4 bento-card p-6 sm:p-8 flex flex-col items-center justify-between relative overflow-hidden group bg-[#0B0C16] border border-white/[0.08] shadow-2xl">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 via-violet-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Circular Headshot Container */}
            <div className="relative mb-5 flex flex-col items-center">
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden p-1 bg-gradient-to-tr from-blue-500 via-indigo-500 to-violet-500 shadow-[0_0_30px_rgba(59,130,246,0.3)] group-hover:shadow-[0_0_40px_rgba(139,92,246,0.4)] transition-all duration-500">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#05050A]">
                  <img
                    src={profilePic}
                    alt="Vanit Dantani"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              </div>
              <span className="absolute bottom-2 right-4 sm:right-6 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#0B0C16] shadow-[0_0_10px_rgba(16,185,129,0.8)]" title="Available for hire" />
            </div>

            {/* Role Badge */}
            <div className="text-center mb-5 w-full">
              <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
                Vanit Dantani
              </h3>
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-medium">
                <Sparkles size={12} className="text-blue-400" />
                <span>AI & Full-Stack Engineer</span>
              </div>
            </div>

            {/* Touch-Friendly Social Icons (44px min tap target) */}
            <div className="w-full grid grid-cols-4 gap-2 mb-6">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`min-h-[44px] flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 transition-all ${s.color} hover:bg-white/[0.08] active:scale-95`}
                >
                  {s.icon}
                </a>
              ))}
            </div>

            {/* Full-Width Download CV Button */}
            <a
              href="/Vanit_Dantani_Resume.pdf"
              download="Vanit_Dantani_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[46px] py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white font-display font-medium text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 active:scale-[0.98] transition-all cursor-pointer"
            >
              <FileDown size={16} />
              <span>Download CV (PDF)</span>
            </a>
          </div>

          {/* Right Bio Card (lg:col-span-8) */}
          <div className="lg:col-span-8 bento-card p-6 sm:p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group bg-[#0B0C16] border border-white/[0.08] shadow-2xl">
            {/* Ambient Background Glow */}
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-violet-500/15 transition-all duration-700" />

            <div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display text-white mb-5 tracking-tight leading-snug">
                Hello! I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400">
                  Vanit Dantani
                </span>
              </h3>

              <div className="space-y-4 text-slate-300 font-sans text-sm sm:text-base leading-relaxed font-normal">
                <p>
                  I am a Computer Engineering student pursuing my <strong className="text-white font-medium">B.E. at Government Engineering College Modasa (GTU)</strong>, having previously graduated with a <strong className="text-white font-medium">Diploma in Computer Engineering from Government Polytechnic Gandhinagar</strong> with an <strong className="text-emerald-400 font-mono">8.44 CGPA</strong>.
                </p>
                <p>
                  My engineering journey took off in production web systems during my internship at <strong className="text-white font-medium">WayToWeb Pvt. Ltd.</strong>, where I contributed to customer-facing e-commerce platforms and developed an eye for resilient architectures and fluid UI experiences.
                </p>
                <p>
                  Today, I am deeply dedicated to becoming an <strong className="text-blue-400 font-medium">AI Engineer</strong>. I design Retrieval-Augmented Generation (RAG) systems, vector-search workflows, and full-stack applications like <strong className="text-white font-medium">GTU Coach</strong>—turning complex Machine Learning capabilities into tangible, practical solutions for real users.
                </p>
              </div>
            </div>

            {/* Education & Location Summary Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/[0.08]">
              
              {/* Education Mini Card */}
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-blue-500/40 transition-colors">
                <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-xs sm:text-sm mb-1 font-display">
                    Higher Education
                  </h4>
                  <p className="text-xs text-slate-400 font-mono leading-relaxed">
                    B.E. Computer Engineering<br />
                    GEC Modasa (GTU)<br />
                    <span className="text-blue-400">July 2025 – July 2028</span>
                  </p>
                </div>
              </div>

              {/* Location Mini Card */}
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-violet-500/40 transition-colors">
                <div className="p-2 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-400 shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-xs sm:text-sm mb-1 font-display">
                    Location & Availability
                  </h4>
                  <p className="text-xs text-slate-400 font-mono leading-relaxed">
                    Ahmedabad, Gujarat, India<br />
                    <span className="text-emerald-400">Open to Remote & Relocation</span><br />
                    <span className="text-slate-500">IST (UTC+5:30)</span>
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
