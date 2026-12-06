import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const educationData = [
  {
    title: 'B.E. in Computer Engineering',
    institution: 'Government Engineering College Modasa, GTU',
    duration: 'July 2025 – July 2028',
    status: 'In Progress',
    statusStyle: 'bg-[var(--badge-lime-bg)] text-[var(--text-primary)] border-[var(--badge-lime-border)]',
    topAccent: 'bg-[var(--accent-lime)]',
    description:
      'Pursuing undergraduate engineering in Computer Engineering with a focus on algorithms, software architecture, databases, and applied artificial intelligence.',
  },
  {
    title: 'Diploma in Computer Engineering',
    institution: 'Government Polytechnic Gandhinagar, GTU',
    duration: 'September 2022 – June 2025',
    status: 'CGPA: 8.44',
    statusStyle: 'bg-[var(--badge-blue-bg)] text-[var(--text-primary)] border-[var(--badge-blue-border)]',
    topAccent: 'bg-[var(--accent-blue)]',
    description:
      'Graduated with strong academic standing. Built foundational expertise in object-oriented programming, relational databases, and full-stack web application development.',
  },
  {
    title: '10th Standard (SSC)',
    institution: 'Mani-Prabhu High School',
    duration: 'May 2022',
    status: '71%',
    statusStyle: 'bg-[var(--badge-coral-bg)] text-[var(--text-primary)] border-[var(--badge-coral-border)]',
    topAccent: 'bg-[var(--accent-coral)]',
    description:
      'Completed secondary education with a solid foundation in mathematics, science, and early analytical problem solving.',
  },
];

export default function Education() {
  return (
    <section id="education" className="section-padding bg-transparent">
      <div className="max-w-4xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10 sm:mb-14 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-primary)] text-[var(--accent-olive)] text-xs font-mono uppercase tracking-wider mb-3">
            <GraduationCap size={12} />
            <span>Academic Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[var(--text-primary)]">
            Education
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] mt-3 max-w-xl mx-auto">
            Academic journey shaping my engineering foundation and analytical problem-solving approach.
          </p>
        </motion.div>

        {/* Pixel-Aligned Architectural Timeline */}
        <div className="relative space-y-6 sm:space-y-8">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-[7px] sm:left-[9px] top-3 bottom-3 w-[1.5px] bg-[var(--border-primary)] origin-top"
          />

          {educationData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-7 sm:pl-11 group"
            >
              {/* Timeline Indicator Node */}
              <div className="absolute left-0 top-6 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[var(--bg-surface)] border-2 border-[var(--accent-olive)] group-hover:scale-115 group-hover:border-[var(--accent-coral)] group-hover:bg-[var(--accent-lime)] transition-all duration-200 z-10" />

              {/* Education Card */}
              <div className="bento-card">
                <div className={`h-1.5 w-full opacity-85 ${item.topAccent}`} />
                <div className="p-4 sm:p-7">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3.5">
                    <div>
                      <h3 className="text-lg sm:text-2xl font-bold text-[var(--text-primary)] font-display group-hover:text-[var(--accent-olive)] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-base text-[var(--text-muted)] mt-1 font-sans">
                        {item.institution}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 self-start shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-primary)] text-[var(--text-primary)] font-mono text-[11px] sm:text-xs">
                        <Calendar size={12} className="text-[var(--accent-olive)]" />
                        {item.duration}
                      </span>
                      <span className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-lg border font-mono text-[11px] sm:text-xs font-semibold ${item.statusStyle}`}>
                        <Award size={12} />
                        {item.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-[var(--text-secondary)] text-xs sm:text-sm leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
