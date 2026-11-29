import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Globe, Send, Sparkles, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

export default function Contact() {
  const [result, setResult] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult('Transmitting message...');
    const formData = new FormData(event.target);

    // Web3Forms Access Key
    formData.append('access_key', '88b99e09-cdec-4328-91d3-ddc46127ef96');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult('Message sent successfully! I will reply shortly. 🎉');
        event.target.reset();
      } else {
        setResult(data.message || 'Transmission failed. Please email directly.');
      }
    } catch {
      setResult('An error occurred. Please email me at vanitdantani05@gmail.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-transparent">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles size={12} />
            <span>Direct Communication</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-white">
            Get In Touch
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3 max-w-xl mx-auto">
            Have a project in mind, an engineering opening, or want to discuss AI architecture? Send a note!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Direct Info & Social Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between h-full"
          >
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mb-4 leading-snug">
                Let's collaborate on{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400">
                  intelligent systems.
                </span>
              </h3>
              
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 font-normal">
                I am currently interviewing for AI Engineering, Machine Learning, and Full-Stack developer positions. Whether you are building groundbreaking software or have questions about my past work, I'm always eager to connect.
              </p>
            </div>

            {/* Quick Contact Buttons (Mobile-friendly 44px+ tap targets) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-auto">
              
              {/* Email Card */}
              <a
                href="mailto:vanitdantani05@gmail.com"
                className="min-h-[56px] bento-card p-4 flex items-center gap-3.5 bg-[#0B0C16] border border-white/[0.08] hover:border-blue-500/40 hover:bg-blue-500/5 group transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Mail size={18} />
                </div>
                <div className="overflow-hidden">
                  <span className="text-[11px] font-mono text-slate-400 block uppercase">Email</span>
                  <span className="text-xs sm:text-sm font-semibold text-white truncate block group-hover:text-blue-400 transition-colors">
                    vanitdantani05@gmail.com
                  </span>
                </div>
              </a>

              {/* LinkedIn Card */}
              <a
                href="https://www.linkedin.com/in/vanit-dantani-23b2582b1"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[56px] bento-card p-4 flex items-center gap-3.5 bg-[#0B0C16] border border-white/[0.08] hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/5 group transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0A66C2]/10 border border-[#0A66C2]/20 text-[#0A66C2] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Globe size={18} />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-slate-400 block uppercase">LinkedIn</span>
                  <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#0A66C2] transition-colors">
                    /in/vanit-dantani
                  </span>
                </div>
              </a>

              {/* GitHub Card */}
              <a
                href="https://github.com/VanitDantani"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[56px] bento-card p-4 flex items-center gap-3.5 bg-[#0B0C16] border border-white/[0.08] hover:border-white/30 hover:bg-white/[0.04] group transition-all col-span-1 sm:col-span-2"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <GithubIcon size={18} />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-slate-400 block uppercase">GitHub Repositories</span>
                  <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                    github.com/VanitDantani
                  </span>
                </div>
              </a>

            </div>
          </motion.div>

          {/* Right Column: Web3Forms Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="bento-card p-6 sm:p-8 bg-[#0B0C16] border border-white/[0.08] shadow-2xl relative overflow-hidden"
          >
            {/* Ambient Corner Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[90px] pointer-events-none" />

            <form onSubmit={onSubmit} className="space-y-5 relative z-10">
              
              <div>
                <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Your Name <span className="text-blue-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="e.g. Alex Johnson"
                  className="w-full min-h-[46px] px-4 rounded-xl bg-white/[0.04] border border-white/[0.08] focus:border-blue-500 focus:bg-white/[0.06] text-white text-sm outline-none transition-all placeholder:text-slate-500"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Your Email Address <span className="text-blue-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="e.g. alex@company.com"
                  className="w-full min-h-[46px] px-4 rounded-xl bg-white/[0.04] border border-white/[0.08] focus:border-blue-500 focus:bg-white/[0.06] text-white text-sm outline-none transition-all placeholder:text-slate-500"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Message <span className="text-blue-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="4"
                  placeholder="Share details on your project, role, or team..."
                  className="w-full p-4 rounded-xl bg-white/[0.04] border border-white/[0.08] focus:border-blue-500 focus:bg-white/[0.06] text-white text-sm outline-none transition-all placeholder:text-slate-500 resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[48px] py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white font-display font-medium text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </button>

              {result && (
                <div className="pt-2 text-center text-xs font-mono text-emerald-400 flex items-center justify-center gap-1.5 animate-fadeIn">
                  <CheckCircle2 size={14} />
                  <span>{result}</span>
                </div>
              )}
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
