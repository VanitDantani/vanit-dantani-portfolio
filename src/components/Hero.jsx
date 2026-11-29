import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Terminal, Sparkles, Check, Copy, ArrowRight, CornerDownRight } from 'lucide-react';

const terminalPrompts = [
  {
    id: 'ai-stack',
    chip: 'AI & ML Stack',
    cmd: 'query --focus "ai_ml_capabilities"',
    title: 'Applied AI & Machine Learning Pipeline',
    content: [
      'Core Languages: Python (FastAPI, NumPy, Pandas), JavaScript/TypeScript.',
      'AI & RAG Frameworks: LangChain, Vector Embeddings (ChromaDB / Pinecone), RAG chunking & retrieval pipelines.',
      'Machine Learning: Scikit-Learn (Random Forest, SVM, Logistic Regression, Ensemble Models), NLP (TF-IDF, Cosine Similarity).',
      'Engineering Focus: Deterministic, low-latency AI backends with resilient API contracts and clean React user experiences.'
    ],
    highlight: 'Production-ready RAG & ML architectures designed for real-world reliability.'
  },
  {
    id: 'gtu-coach',
    chip: 'GTU Coach Architecture',
    cmd: 'inspect --project "gtu_coach_v1"',
    title: 'GTU Coach: Intelligent Academic Analysis Platform',
    content: [
      'Problem: Thousands of GTU engineering students struggle to filter critical exam patterns across vast syllabi.',
      'Solution: Automated paper ingestion engine using NLP similarity analysis to cluster & rank recurring question distributions.',
      'Stack: React, Node.js, Express, MongoDB, NLP Similarity Analyzer.',
      'Key Metric: Generates instantaneous priority study PDFs with verified frequency scoring.'
    ],
    highlight: 'Live in production with active GTU student users.'
  },
  {
    id: 'internship',
    chip: 'Internship Experience',
    cmd: 'cat experience/waytoweb_internship.log',
    title: 'Web Development Intern @ WayToWeb Pvt. Ltd.',
    content: [
      'Period: June 2024 – August 2024 (Ahmedabad, Gujarat).',
      'Role: Collaborated with senior engineers on client-facing e-commerce web applications.',
      'Deliverables: Implemented responsive UI components, RESTful API integrations, and database schema workflows.',
      'Takeaway: Reinforced disciplined Git collaboration, agile sprint cycles, and cross-browser performance standards.'
    ],
    highlight: 'Hands-on full-stack development in commercial production environments.'
  },
  {
    id: 'goals',
    chip: 'Core Strengths & Goals',
    cmd: 'whoami --aspirations',
    title: 'Engineering Philosophy & Objectives',
    content: [
      'Academics: B.E. Computer Engineering @ GEC Modasa (GTU) | Diploma in CE @ GP Gandhinagar (8.44 CGPA).',
      'Philosophy: "Fast, intelligent, accessible." Code should be clean, modular, and performance-first.',
      'Target Roles: AI Engineer, Machine Learning Engineer, Full-Stack Software Engineer.',
      'Location: Ahmedabad, Gujarat (Available for onsite, hybrid, and remote opportunities).'
    ],
    highlight: 'Obsessed with bridging modern software engineering with practical AI intelligence.'
  }
];

export default function Hero() {
  const [selectedPrompt, setSelectedPrompt] = useState(terminalPrompts[0]);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [copied, setCopied] = useState(false);

  // Typewriter effect triggered when prompt changes
  useEffect(() => {
    const fullText = selectedPrompt.content.join('\n');
    let index = 0;
    
    // Fast typing simulation without synchronous setState in effect root
    const timer = setInterval(() => {
      index++;
      setDisplayedText(fullText.slice(0, index));
      if (index >= fullText.length) {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, 12);

    return () => clearInterval(timer);
  }, [selectedPrompt]);

  const handleSelectPrompt = (prompt) => {
    if (prompt.id === selectedPrompt.id) return;
    setDisplayedText('');
    setIsTyping(true);
    setSelectedPrompt(prompt);
  };

  const handleCopy = () => {
    const textToCopy = `[${selectedPrompt.title}]\n${selectedPrompt.content.join('\n')}\nNote: ${selectedPrompt.highlight}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      if (window.lenis) {
        window.lenis.scrollTo(el, { offset: -80 });
      } else {
        const y = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center pt-28 sm:pt-36 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[92vh]"
    >
      <div className="max-w-5xl mx-auto w-full text-center relative z-10">
        
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs sm:text-sm font-mono mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(59,130,246,0.15)]"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Aspiring AI Engineer • Open for Summer & Full-time Roles</span>
        </motion.div>

        {/* Main Hero Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold font-display tracking-tight text-white mb-6 leading-[1.12] text-balance"
        >
          Building scalable{' '}
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent underline decoration-blue-500/30 decoration-wavy decoration-from-font">
            software systems.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-sans leading-relaxed mb-8 px-2 font-normal"
        >
          I'm <span className="text-white font-medium">Vanit Dantani</span>, an aspiring AI Engineer focused on creating high-performance, intelligent applications.
        </motion.p>

        {/* CTA Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto mb-14"
        >
          <button
            onClick={() => handleScrollTo('projects')}
            className="w-full sm:w-auto min-h-[46px] px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white font-display font-medium text-sm sm:text-base hover:opacity-95 hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>View Work</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => handleScrollTo('contact')}
            className="w-full sm:w-auto min-h-[46px] px-8 py-3 rounded-xl bg-[#0B0C16] text-slate-200 hover:text-white font-display font-medium text-sm sm:text-base border border-slate-700 hover:border-slate-500 active:scale-[0.98] transition-all flex items-center justify-center cursor-pointer shadow-md"
          >
            Contact Me
          </button>
        </motion.div>

        {/* Interactive "Ask Vanit's AI Terminal" Widget */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-2xl mx-auto text-left"
        >
          <div className="rounded-2xl border border-white/[0.12] bg-[#0B0C16]/90 backdrop-blur-xl shadow-2xl overflow-hidden">
            
            {/* Terminal Header Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#080811] border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="ml-2 text-xs font-mono text-slate-400 hidden xs:inline-flex items-center gap-1.5">
                  <Terminal size={13} className="text-blue-400" />
                  vanit@ai-terminal:~$
                </span>
              </div>
              
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  AI READY
                </span>
                <button
                  onClick={handleCopy}
                  className="text-slate-400 hover:text-white p-1 rounded hover:bg-white/[0.05] transition-colors"
                  title="Copy output"
                  aria-label="Copy terminal output"
                >
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            {/* Prompt Chips Navigation (Optimized for Mobile Thumbs) */}
            <div className="p-3 sm:p-4 bg-[#07070F] border-b border-white/[0.06]">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono mb-2.5">
                <Sparkles size={13} className="text-blue-400" />
                <span>Tap a query to inspect live intelligence:</span>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                {terminalPrompts.map((p) => {
                  const isActive = selectedPrompt.id === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => handleSelectPrompt(p)}
                      className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-mono font-medium transition-all text-left flex items-center justify-between gap-1.5 cursor-pointer ${
                        isActive
                          ? 'bg-blue-600/20 text-blue-300 border border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.25)]'
                          : 'bg-white/[0.04] text-slate-300 border border-white/[0.06] hover:bg-white/[0.08] hover:border-white/15'
                      }`}
                    >
                      <span className="truncate">{p.chip}</span>
                      <CornerDownRight size={12} className={isActive ? 'text-blue-400' : 'opacity-40'} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Terminal Screen & Response Area */}
            <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm min-h-[210px] sm:min-h-[190px] flex flex-col justify-between">
              <div>
                {/* Simulated Command Execution */}
                <div className="flex items-center gap-2 text-slate-400 mb-3 text-xs">
                  <span className="text-blue-400 font-bold">vanit@ai:~$</span>
                  <span className="text-slate-200 font-semibold">{selectedPrompt.cmd}</span>
                </div>

                {/* Response Title */}
                <div className="text-emerald-400 font-semibold text-xs sm:text-sm mb-2 flex items-center gap-1.5">
                  <span>❯ {selectedPrompt.title}</span>
                </div>

                {/* Typed Streaming Output */}
                <div className="text-slate-300 space-y-1.5 whitespace-pre-line text-xs sm:text-sm leading-relaxed pl-3 border-l-2 border-blue-500/40">
                  {displayedText}
                  {isTyping && (
                    <span className="inline-block w-2 h-4 bg-blue-400 ml-1 animate-pulse align-middle" />
                  )}
                </div>
              </div>

              {/* Bottom Insight Badge */}
              <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400">
                <span className="italic text-slate-300 font-sans">
                  💡 {selectedPrompt.highlight}
                </span>
                <span className="text-[10px] font-mono text-slate-500 shrink-0 ml-2 hidden sm:inline">
                  latency: 14ms
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-12 flex flex-col items-center gap-1.5 text-slate-500 cursor-pointer"
          onClick={() => handleScrollTo('about')}
        >
          <span className="text-[11px] font-mono tracking-widest uppercase">Explore Profile</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={16} />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
