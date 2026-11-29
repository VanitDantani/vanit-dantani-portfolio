import { motion } from 'framer-motion';
import { Brain, Layers, Database, Sparkles } from 'lucide-react';

const skillsData = [
  {
    category: 'AI, ML & Data Systems',
    icon: <Brain className="w-6 h-6 text-blue-400" />,
    borderColor: 'group-hover:border-blue-500/40',
    iconBg: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    skills: [
      'Python',
      'Scikit-Learn',
      'LangChain & RAG',
      'FastAPI',
      'Vector DB (Chroma)',
      'NLP / TF-IDF',
      'NumPy & Pandas',
    ],
  },
  {
    category: 'Full-Stack Web Engineering',
    icon: <Layers className="w-6 h-6 text-indigo-400" />,
    borderColor: 'group-hover:border-indigo-500/40',
    iconBg: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400',
    skills: [
      'React.js',
      'Node.js',
      'Express.js',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'RESTful APIs',
      'Bootstrap',
    ],
  },
  {
    category: 'Databases & Developer Tools',
    icon: <Database className="w-6 h-6 text-purple-400" />,
    borderColor: 'group-hover:border-purple-500/40',
    iconBg: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
    skills: [
      'MongoDB',
      'MySQL',
      'Git & GitHub',
      'VS Code & Linux',
      'Data Structures',
      'Java & C Basics',
      'Postman',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-transparent">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles size={12} />
            <span>Core Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white">
            Technical Arsenal
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3 max-w-xl mx-auto">
            Tools, languages, and frameworks I leverage to design robust AI solutions and full-stack software.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {skillsData.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={`bento-card p-6 sm:p-8 bg-[#0B0C16] border border-white/[0.08] ${group.borderColor} relative overflow-hidden flex flex-col justify-between h-full shadow-xl group transition-all duration-300`}
            >
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 flex-1 flex flex-col">
                {/* Category Icon */}
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-6 shadow-inner ${group.iconBg} group-hover:scale-110 transition-transform duration-300`}>
                  {group.icon}
                </div>

                {/* Category Title */}
                <h3 className="text-lg sm:text-xl font-bold text-white mb-6 font-display group-hover:text-blue-400 transition-colors">
                  {group.category}
                </h3>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {group.skills.map((skill, sIndex) => (
                    <span
                      key={sIndex}
                      className="px-3 py-1.5 bg-white/[0.04] border border-white/[0.08] hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white rounded-lg text-xs font-mono text-slate-300 transition-all cursor-default"
                    >
                      {skill}
                    </span>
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
