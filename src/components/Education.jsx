import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, BookOpen } from 'lucide-react';

const educationData = [
  {
    title: 'B.E. in Computer Engineering',
    institution: 'Government Engineering College Modasa, GTU',
    duration: 'July 2025 – July 2028',
    status: 'In Progress',
    statusColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    description: 'Specializing in computer systems, algorithms, distributed systems, and modern artificial intelligence architectures. Applying theoretical principles directly to production applications and AI projects.',
    highlights: ['Algorithms & Data Structures', 'Artificial Intelligence', 'Operating Systems', 'Database Engineering']
  },
  {
    title: 'Diploma in Computer Engineering',
    institution: 'Government Polytechnic Gandhinagar, GTU',
    duration: 'September 2022 – June 2025',
    status: 'CGPA: 8.44',
    statusColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    description: 'Graduated with high distinction. Built core competencies in object-oriented programming, software engineering, relational database management, and full-stack web application development.',
    highlights: ['Graduated with 8.44 CGPA', 'Web Technologies & PHP/MySQL', 'Core Java & OOP Concepts', 'Full-Stack Project Capstone']
  }
];

export default function Education() {
  return (
    <section id="education" className="section-padding bg-transparent">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-wider mb-3">
            <GraduationCap size={12} />
            <span>Academic Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white">
            Education Timeline
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3 max-w-xl mx-auto">
            Higher technical credentials forming the bedrock of my software and AI engineering capabilities.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 sm:pl-8 border-l border-blue-500/30 space-y-10 sm:space-y-12">
          {educationData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative group"
            >
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-6 w-4 h-4 rounded-full bg-[#05050A] border-2 border-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.6)] group-hover:scale-125 group-hover:border-violet-400 group-hover:bg-blue-500 transition-all duration-300" />

              {/* Education Bento Card */}
              <div className="bento-card p-6 sm:p-8 bg-[#0B0C16] border border-white/[0.08] hover:border-blue-500/40 shadow-xl relative overflow-hidden group/card">
                {/* Hover Ambient Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-violet-600/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10">
                  {/* Top Header Row with Badges */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white font-display group-hover/card:text-blue-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 mt-0.5 font-sans">
                        {item.institution}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 font-mono text-xs">
                        <Calendar size={12} className="text-slate-400" />
                        {item.duration}
                      </span>
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg border font-mono text-xs font-semibold ${item.statusColor}`}>
                        <Award size={12} />
                        {item.status}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-5 font-normal">
                    {item.description}
                  </p>

                  {/* Highlights / Key Coursework */}
                  <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mr-1 flex items-center gap-1">
                      <BookOpen size={11} className="text-blue-400" />
                      Key Focus:
                    </span>
                    {item.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-xs font-mono text-slate-300"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
