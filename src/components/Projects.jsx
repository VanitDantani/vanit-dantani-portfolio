import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, Play, Lock, Sparkles, Brain, FileText, Cpu, CheckCircle2 } from 'lucide-react';

const projectsData = [
  {
    id: 'gtu-coach',
    title: 'GTU Coach',
    subtitle: 'AI-Powered Exam Preparation Platform',
    description:
      'An AI-powered exam preparation platform that parses multi-year GTU syllabus and past question papers using NLP similarity analysis to rank high-probability questions and generate instant study PDFs.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'NLP / TF-IDF'],
    github: 'https://github.com/VanitDantani/GTU-Coach',
    live: 'https://gtucouch.netlify.app/',
    type: 'live',
    previewType: 'gtu-coach',
    badge: 'NLP Similarity Engine',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  },
  {
    id: 'scholarship-system',
    title: 'Smart Scholarship Management',
    subtitle: 'Ensemble ML Eligibility Digitization',
    description:
      'A full-stack scholarship digitization platform featuring a role-based admin workflow and a Scikit-Learn ensemble pipeline (Random Forest, SVM, Logistic Regression) that predicts applicant eligibility with high accuracy.',
    tech: ['Python', 'Scikit-Learn', 'PHP', 'MySQL', 'JavaScript'],
    github: null,
    live: 'https://www.youtube.com', // Video demo link
    type: 'video',
    previewType: 'scholarship',
    badge: 'ML Ensemble Classifier',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  },
  {
    id: 'docsmind-ai',
    title: 'DocsMind AI Assistant',
    subtitle: 'RAG Document Intelligence System',
    description:
      'A Retrieval-Augmented Generation (RAG) document intelligence system enabling semantic search and context-aware Q&A across technical PDFs with vector embeddings and low-latency streaming responses.',
    tech: ['Python', 'FastAPI', 'LangChain', 'Vector DB', 'React'],
    github: 'https://github.com/VanitDantani/docsmind-ai',
    live: 'https://docsmind-ai.netlify.app/',
    type: 'rag',
    previewType: 'docsmind',
    badge: 'LangChain & Vector RAG',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
  },
];

// Project Card Preview Mockups (16:9 Aspect Ratio)
function ProjectPreviewGraphic({ type }) {
  if (type === 'gtu-coach') {
    return (
      <div className="w-full h-full bg-[#070810] p-4 flex flex-col justify-between font-mono text-[11px] relative overflow-hidden select-none">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3B82F6_1px,transparent_1px)] [background-size:12px_12px]" />
        
        {/* Mock Top bar */}
        <div className="relative z-10 flex items-center justify-between pb-2 border-b border-white/[0.08]">
          <div className="flex items-center gap-1.5 text-blue-400 font-semibold">
            <Brain size={14} />
            <span>GTU-COACH-NLP v2.4</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px]">
            Accuracy: 95.4%
          </span>
        </div>

        {/* Mock Chart & Question Ranking */}
        <div className="relative z-10 space-y-2 my-auto py-1">
          <div className="bg-white/[0.03] p-2 rounded-lg border border-white/[0.06] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              <span className="text-slate-300 text-[10px]">TF-IDF Topic Frequency</span>
            </div>
            <span className="text-blue-400 font-bold text-[10px]">Cluster #4 (High)</span>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>Past Paper Ingestion (5 Years)</span>
              <span>100% Parsed</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-1.5 rounded-full w-[94%]" />
            </div>
          </div>
        </div>

        {/* Mock Bottom Actions */}
        <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/[0.08] text-[10px] text-slate-400">
          <span className="flex items-center gap-1 text-slate-300">
            <FileText size={12} className="text-blue-400" />
            <span>study_question_bank.pdf</span>
          </span>
          <span className="text-emerald-400 font-bold">READY TO EXPORT</span>
        </div>
      </div>
    );
  }

  if (type === 'scholarship') {
    return (
      <div className="w-full h-full bg-[#070810] p-4 flex flex-col justify-between font-mono text-[11px] relative overflow-hidden select-none">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10B981_1px,transparent_1px)] [background-size:12px_12px]" />
        
        {/* Mock Top bar */}
        <div className="relative z-10 flex items-center justify-between pb-2 border-b border-white/[0.08]">
          <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
            <Cpu size={14} />
            <span>ML-PREDICTOR-PIPELINE</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 border border-blue-500/30 text-[10px]">
            Ensemble 4-Models
          </span>
        </div>

        {/* Model Metrics */}
        <div className="relative z-10 grid grid-cols-3 gap-1.5 my-auto py-1">
          <div className="bg-white/[0.03] p-1.5 rounded border border-white/[0.06] text-center">
            <span className="text-[9px] text-slate-400 block">RandomForest</span>
            <span className="text-emerald-400 font-bold text-[11px]">96.2%</span>
          </div>
          <div className="bg-white/[0.03] p-1.5 rounded border border-white/[0.06] text-center">
            <span className="text-[9px] text-slate-400 block">SVM</span>
            <span className="text-blue-400 font-bold text-[11px]">93.8%</span>
          </div>
          <div className="bg-white/[0.03] p-1.5 rounded border border-white/[0.06] text-center">
            <span className="text-[9px] text-slate-400 block">LogReg</span>
            <span className="text-purple-400 font-bold text-[11px]">91.5%</span>
          </div>
        </div>

        {/* Verification Status */}
        <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/[0.08] text-[10px]">
          <span className="text-slate-300 flex items-center gap-1">
            <CheckCircle2 size={12} className="text-emerald-400" />
            <span>Applicant #4829 Eligibility</span>
          </span>
          <span className="text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded">VERIFIED</span>
        </div>
      </div>
    );
  }

  // DocsMind RAG Assistant
  return (
    <div className="w-full h-full bg-[#070810] p-4 flex flex-col justify-between font-mono text-[11px] relative overflow-hidden select-none">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#8B5CF6_1px,transparent_1px)] [background-size:12px_12px]" />
      
      {/* Mock Top bar */}
      <div className="relative z-10 flex items-center justify-between pb-2 border-b border-white/[0.08]">
        <div className="flex items-center gap-1.5 text-purple-400 font-semibold">
          <Sparkles size={14} />
          <span>DOCSMIND-RAG ENGINE</span>
        </div>
        <span className="px-2 py-0.5 rounded bg-purple-500/15 text-purple-400 border border-purple-500/30 text-[10px]">
          Embedding: 1536d
        </span>
      </div>

      {/* RAG Stream Box */}
      <div className="relative z-10 bg-white/[0.03] p-2.5 rounded-lg border border-white/[0.06] my-auto">
        <div className="flex items-center justify-between text-[10px] text-purple-300 mb-1">
          <span>Q: "Summarize distributed vector indexing"</span>
          <span className="text-slate-500">sim: 0.94</span>
        </div>
        <p className="text-[10px] text-slate-300 line-clamp-2 leading-relaxed">
          Retrieval chunks context from VectorDB; streams tokenized context with citations & zero hallucination.
        </p>
      </div>

      {/* Latency / Tokens */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/[0.08] text-[10px] text-slate-400">
        <span className="text-slate-300">FastAPI + LangChain Streaming</span>
        <span className="text-purple-400 font-bold">18ms / token</span>
      </div>
    </div>
  );
}

// Individual Interactive Project Card with Mouse Spotlight
function ProjectCard({ project, index }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, isHovered: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setMousePos(prev => ({ ...prev, isHovered: false }));
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="bento-card group relative bg-[#0B0C16] border border-white/[0.08] hover:border-blue-500/40 rounded-2xl flex flex-col justify-between h-full overflow-hidden shadow-2xl transition-all duration-300"
    >
      {/* Radial Hover Spotlight Border Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: mousePos.isHovered
            ? `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59, 130, 246, 0.18), transparent 70%)`
            : 'none',
        }}
      />

      <div className="p-6 sm:p-7 flex flex-col flex-1 relative z-10">
        
        {/* 16:9 Aspect Ratio Preview Container */}
        <div className="aspect-video w-full overflow-hidden rounded-xl mb-5 border border-white/[0.08] group-hover:border-blue-500/30 transition-all shadow-inner relative">
          <ProjectPreviewGraphic type={project.previewType} />
        </div>

        {/* Badge & Title */}
        <div className="mb-3">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium border ${project.badgeColor}`}>
              {project.badge}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-blue-400 transition-colors">
            {project.title}
          </h3>
        </div>

        {/* Project Description */}
        <p className="text-slate-300 text-sm leading-relaxed mb-6 font-normal">
          {project.description}
        </p>

        {/* Tech Stack Tags (Keeps bottom links aligned) */}
        <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-slate-300 group-hover:border-blue-500/20 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Bottom Links Row */}
        <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3 text-xs font-mono">
          
          {/* Source Code Link */}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-blue-400 transition-colors py-1 group/link"
              aria-label={`Source Code for ${project.title}`}
            >
              <Code2 size={15} className="group-hover/link:text-blue-400" />
              <span>Source Code</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-slate-500 italic py-1">
              <Lock size={14} />
              <span>Private Repo</span>
            </span>
          )}

          {/* Live Demo or Video Demo Link */}
          {project.type === 'video' ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition-all font-semibold"
            >
              <Play size={13} fill="currentColor" />
              <span>Watch Video Demo</span>
            </a>
          ) : project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 hover:bg-blue-500/20 transition-all font-semibold"
            >
              <span>Live Demo</span>
              <ExternalLink size={13} />
            </a>
          ) : null}

        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-transparent">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles size={12} />
            <span>Featured Engineering Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white">
            Projects Showcase
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3 max-w-2xl mx-auto">
            Practical AI tools, machine learning pipelines, and scalable full-stack applications engineered for performance and real users.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
