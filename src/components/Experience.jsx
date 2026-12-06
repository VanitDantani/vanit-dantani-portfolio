import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

const experienceData = [
  {
    title: 'Freelance Developer',
    company: 'Self-Employed',
    duration: 'June 2026 – Present',
    location: 'Ahmedabad, Gujarat',
    accentBorder: 'border-l-4 border-l-[var(--accent-lime)]',
    iconBg: 'bg-[var(--badge-lime-bg)] border-[var(--badge-lime-border)]',
    description:
      'Designed and developed custom web applications and responsive websites for clients. Managed end-to-end project lifecycles from UI/UX prototyping to backend implementation and deployment.',
    deliverables: [
      'Built fast, mobile-responsive web applications tailored to client requirements',
      'Designed relational and NoSQL database schemas with clean API integrations',
      'Handled deployment, optimization, and post-launch maintenance',
    ],
  },
  {
    title: 'Web Development Intern',
    company: 'WayToWeb Pvt. Ltd.',
    duration: 'June 2024 – August 2024',
    location: 'Ahmedabad, Gujarat',
    accentBorder: 'border-l-4 border-l-[var(--accent-blue)]',
    iconBg: 'bg-[var(--badge-blue-bg)] border-[var(--badge-blue-border)]',
    description:
      "Collaborated with the development team on the company's e-commerce website project, contributing to frontend interfaces, backend workflows, and cross-browser stability.",
    deliverables: [
      'Built reusable, responsive UI components matching design specifications',
      'Collaborated with senior developers on feature integration and bug fixes',
      'Practiced disciplined Git version control and team code workflows',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-transparent">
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
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-olive)]" />
            <span>Practical Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[var(--text-primary)]">
            Experience
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] mt-3 max-w-xl mx-auto">
            Hands-on software delivery across freelance client work and commercial internship teams.
          </p>
        </motion.div>

        {/* Experience List */}
        <div className="space-y-5 sm:space-y-7">
          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`bento-card p-5 sm:p-8 ${exp.accentBorder} group`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-3.5 mb-4">
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl border ${exp.iconBg} text-[var(--text-primary)] flex items-center justify-center shrink-0`}>
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold font-display text-[var(--text-primary)] group-hover:text-[var(--accent-olive)] transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-sm font-mono text-[var(--accent-coral)] font-semibold">
                      {exp.company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
                  <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-primary)] text-[var(--text-primary)] font-mono text-[11px] sm:text-xs">
                    <Calendar size={12} className="text-[var(--accent-olive)]" />
                    {exp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-primary)] text-[var(--text-muted)] font-mono text-[11px] sm:text-xs">
                    <MapPin size={11} className="text-[var(--accent-coral)]" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <p className="text-[var(--text-secondary)] text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 font-normal pl-0 md:pl-[62px]">
                {exp.description}
              </p>

              <div className="pl-0 md:pl-[62px] space-y-2 pt-3.5 border-t border-[var(--border-primary)]">
                {exp.deliverables.map((item, dIndex) => (
                  <motion.div
                    key={dIndex}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: 0.06 * dIndex }}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-muted)] font-sans"
                  >
                    <CheckCircle2 size={15} className="text-[var(--accent-olive)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
