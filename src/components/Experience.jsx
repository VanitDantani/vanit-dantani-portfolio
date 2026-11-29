import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';

const experienceData = [
  {
    title: 'Freelance Software Developer',
    company: 'Independent Contractor',
    duration: 'July 2024 – Present',
    location: 'Ahmedabad, India (Remote / Hybrid)',
    description:
      'Engineered bespoke web applications, responsive portfolios, and database-driven solutions for clients. Managed full project lifecycles spanning requirement analysis, UI/UX prototyping, full-stack implementation, and cloud deployment.',
    deliverables: [
      'Delivered performant single-page applications with modern component architectures',
      'Designed and executed relational and NoSQL database schemas for fast read queries',
      'Integrated payment gateways, authentication flows, and automated contact pipelines',
    ],
  },
  {
    title: 'Web Development Intern',
    company: 'WayToWeb Pvt. Ltd.',
    duration: 'June 2024 – August 2024',
    location: 'Ahmedabad, Gujarat',
    description:
      'Collaborated within an agile development team on commercial e-commerce web applications. Implemented frontend interfaces, handled API payload validation, and resolved cross-browser compatibility issues.',
    deliverables: [
      'Built reusable, accessible UI modules following strict company coding guidelines',
      'Worked with team leads to diagnose state management and API integration bottlenecks',
      'Gained deep experience in team Git workflows, daily standups, and production releases',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-transparent">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles size={12} />
            <span>Practical Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white">
            Industry Experience
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3 max-w-xl mx-auto">
            Hands-on software delivery across agile client work and commercial production teams.
          </p>
        </div>

        {/* Experience List */}
        <div className="space-y-6 sm:space-y-8">
          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="bento-card p-6 sm:p-8 md:p-10 bg-[#0B0C16] border border-white/[0.08] hover:border-blue-500/40 relative overflow-hidden shadow-xl group transition-all duration-300"
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-violet-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10">
                
                {/* Header row with role, company and time */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-blue-500/40 transition-all">
                      <Briefcase size={22} />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold font-display text-white group-hover:text-blue-400 transition-colors">
                        {exp.title}
                      </h3>
                      <p className="text-sm font-mono text-blue-400 font-medium">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 font-mono text-xs">
                      <Calendar size={12} className="text-slate-400" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.03] text-slate-400 font-mono text-xs hidden xs:inline-flex">
                      <MapPin size={11} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Narrative */}
                <p className="text-slate-300 text-sm leading-relaxed mb-5 font-normal pl-0 sm:pl-[62px]">
                  {exp.description}
                </p>

                {/* Key Deliverables Bullet List */}
                <div className="pl-0 sm:pl-[62px] space-y-2 pt-3 border-t border-white/[0.06]">
                  {exp.deliverables.map((item, dIndex) => (
                    <div key={dIndex} className="flex items-start gap-2 text-xs sm:text-sm text-slate-400 font-sans">
                      <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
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
