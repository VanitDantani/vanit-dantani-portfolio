import { motion } from 'framer-motion';
import { Code2, Globe, Brain, Wrench } from 'lucide-react';

const skillsData = [
  {
    category: 'Programming Languages',
    subtitle: 'Core logic, scripting & backend fundamentals',
    icon: <Code2 className="w-5 h-5 text-[var(--text-primary)]" />,
    iconBg: 'bg-[var(--badge-lime-bg)] border-[var(--badge-lime-border)]',
    accentBar: 'bg-[var(--accent-lime)]',
    tagHover: 'hover:bg-[var(--badge-lime-bg)] hover:border-[var(--accent-olive)]',
    skills: ['Python', 'JavaScript (ES6+)', 'Java', 'PHP', 'SQL'],
  },
  {
    category: 'Web Development',
    subtitle: 'Responsive UI & server-side APIs',
    icon: <Globe className="w-5 h-5 text-[var(--text-primary)]" />,
    iconBg: 'bg-[var(--badge-blue-bg)] border-[var(--badge-blue-border)]',
    accentBar: 'bg-[var(--accent-blue)]',
    tagHover: 'hover:bg-[var(--badge-blue-bg)] hover:border-[var(--accent-olive)]',
    skills: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS', 'Bootstrap', 'Node.js', 'Express.js'],
  },
  {
    category: 'AI & Machine Learning',
    subtitle: 'Classification models & text similarity',
    icon: <Brain className="w-5 h-5 text-[var(--text-primary)]" />,
    iconBg: 'bg-[var(--badge-coral-bg)] border-[var(--badge-coral-border)]',
    accentBar: 'bg-[var(--accent-coral)]',
    tagHover: 'hover:bg-[var(--badge-coral-bg)] hover:border-[var(--accent-coral)]',
    skills: [
      'Scikit-Learn',
      'NLP / TF-IDF',
      'Logistic Regression',
      'Decision Tree',
      'Random Forest',
      'SVM',
    ],
  },
  {
    category: 'Databases & Tools',
    subtitle: 'Data storage, version control & workflow',
    icon: <Wrench className="w-5 h-5 text-[var(--text-primary)]" />,
    iconBg: 'bg-[var(--badge-olive-bg)] border-[var(--badge-olive-border)]',
    accentBar: 'bg-[var(--accent-olive)]',
    tagHover: 'hover:bg-[var(--badge-olive-bg)] hover:border-[var(--accent-olive)]',
    skills: ['MongoDB', 'MySQL', 'Git & GitHub', 'VS Code', 'Netlify', 'Postman'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-transparent">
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
            <span>Core Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[var(--text-primary)]">
            Technical Arsenal
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] mt-3 max-w-xl mx-auto">
            Well-organized breakdown of the languages, frameworks, ML models, and developer tools I work with.
          </p>
        </motion.div>

        {/* Organized 2x2 Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-stretch">
          {skillsData.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="bento-card flex flex-col justify-between h-full group"
            >
              <div className={`h-1.5 w-full opacity-85 ${group.accentBar}`} />

              <div className="p-5 sm:p-6 md:p-7 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center shrink-0 ${group.iconBg}`}>
                      {group.icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] font-display leading-snug">
                        {group.category}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-[var(--text-muted)] font-sans mt-0.5 truncate">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-[11px] text-[var(--accent-olive)] bg-[var(--bg-inset)] border border-[var(--border-primary)] px-2 py-0.5 rounded-md shrink-0">
                    {String(group.skills.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-3 border-t border-[var(--border-primary)]">
                  {group.skills.map((skill, sIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.25, delay: 0.04 * sIndex }}
                      whileHover={{ y: -1.5 }}
                      className={`px-3 py-1.5 bg-[var(--bg-inset)] border border-[var(--border-primary)] rounded-lg text-[11px] sm:text-xs font-mono text-[var(--text-primary)] transition-colors cursor-default ${group.tagHover}`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
