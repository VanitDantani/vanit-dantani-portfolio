import { motion } from 'framer-motion';
import { ExternalLink, Code2, Lock, ArrowUpRight } from 'lucide-react';

const projectsData = [
  {
    id: 'gtu-coach',
    number: '01',
    title: 'GTU Coach',
    category: 'Smart Exam Prep • Full-Stack',
    description:
      'A smart study platform where GTU students input their syllabus and past question papers, and the system identifies repeated and high-priority questions using NLP similarity analysis, allowing users to download them as an organized PDF.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'NLP / TF-IDF'],
    github: 'https://github.com/VanitDantani/GTU-Coach',
    live: 'https://gtucouch.netlify.app/',
    accentBar: 'bg-[var(--accent-blue)]',
    badgeStyle: 'bg-[var(--badge-blue-bg)] text-[var(--text-primary)] border-[var(--badge-blue-border)]',
  },
  {
    id: 'scholarship-system',
    number: '02',
    title: 'Smart Scholarship Management System',
    category: 'ML Eligibility • Web App',
    description:
      'A full-stack scholarship digitization platform featuring a role-based admin dashboard, application review workflow, and Machine Learning eligibility prediction using Logistic Regression, Decision Tree, Random Forest, and SVM.',
    tech: ['Python', 'Scikit-Learn', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    github: null,
    live: null,
    accentBar: 'bg-[var(--accent-lime)]',
    badgeStyle: 'bg-[var(--badge-lime-bg)] text-[var(--text-primary)] border-[var(--badge-lime-border)]',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-transparent">
      <div className="max-w-5xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10 sm:mb-14 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-primary)] text-[var(--accent-olive)] text-xs font-mono uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-coral)]" />
            <span>Selected Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[var(--text-primary)]">
            Projects
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] mt-3 max-w-xl mx-auto">
            Real-world full-stack applications and machine learning workflows built to solve practical problems.
          </p>
        </motion.div>

        {/* Minimal Editorial 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 items-stretch">
          {projectsData.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="bento-card group rounded-2xl flex flex-col justify-between h-full overflow-hidden"
            >
              <div className={`h-1.5 w-full opacity-85 ${project.accentBar}`} />

              <div className="p-5 sm:p-7 md:p-8 flex flex-col flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-olive)]">
                    {project.number} /
                  </span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium border ${project.badgeStyle}`}>
                    {project.category}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-[var(--text-primary)] group-hover:text-[var(--accent-olive)] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="w-9 h-9 rounded-full bg-[var(--bg-inset)] border border-[var(--border-primary)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--badge-lime-bg)] hover:border-[var(--accent-olive)] transition-colors shrink-0"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>

                <p className="text-[var(--text-secondary)] text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-[var(--bg-inset)] border border-[var(--border-primary)] text-[11px] sm:text-xs font-mono text-[var(--text-primary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-[var(--border-primary)] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[38px] inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent-coral)] transition-colors py-1"
                      aria-label={`Source Code for ${project.title}`}
                    >
                      <Code2 size={15} />
                      <span>Source Code</span>
                    </a>
                  ) : (
                    <span className="min-h-[38px] inline-flex items-center gap-1.5 text-[var(--text-muted)] italic py-1">
                      <Lock size={14} />
                      <span>Private / Local Project</span>
                    </span>
                  )}

                  {project.live && (
                    <motion.a
                      whileTap={{ scale: 0.96 }}
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] transition-colors font-semibold"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={13} />
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
