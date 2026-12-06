import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Globe, Send, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

export default function Contact() {
  const [result, setResult] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult('Transmitting message...');
    const formData = new FormData(event.target);

    formData.append('access_key', '88b99e09-cdec-4328-91d3-ddc46127ef96');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult('Message sent successfully! I will reply shortly.');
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
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10 sm:mb-14 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-primary)] text-[var(--accent-olive)] text-xs font-mono uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-olive)]" />
            <span>Direct Communication</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[var(--text-primary)]">
            Get In Touch
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] mt-3 max-w-xl mx-auto">
            Have a project in mind, an engineering opening, or want to discuss AI architecture? Send a note!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-start">

          {/* Left Column: Direct Info & Social Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between h-full"
          >
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-[var(--text-primary)] mb-4 leading-snug">
                Let's collaborate on{' '}
                <span className="font-serif italic font-normal underline decoration-[var(--accent-coral)] decoration-2 underline-offset-4">
                  intelligent systems.
                </span>
              </h3>

              <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed mb-7 sm:mb-8 font-normal">
                I am currently interviewing for AI Engineering, Machine Learning, and Full-Stack developer positions. Whether you are building groundbreaking software or have questions about my past work, I'm always eager to connect.
              </p>
            </div>

            {/* Quick Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-auto">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="mailto:vanitdantani05@gmail.com"
                className="min-h-[56px] bento-card p-4 flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--badge-lime-bg)] border border-[var(--badge-lime-border)] text-[var(--text-primary)] flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono text-[var(--accent-olive)] block uppercase">Email</span>
                  <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate block">
                    vanitdantani05@gmail.com
                  </span>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="https://www.linkedin.com/in/vanit-dantani-23b2582b1"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[56px] bento-card p-4 flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--badge-blue-bg)] border border-[var(--badge-blue-border)] text-[var(--text-primary)] flex items-center justify-center shrink-0">
                  <Globe size={18} />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono text-[var(--accent-olive)] block uppercase">LinkedIn</span>
                  <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate block">
                    /in/vanit-dantani
                  </span>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="https://github.com/VanitDantani"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[56px] bento-card p-4 flex items-center gap-3.5 hover:border-[var(--accent-coral)] group col-span-1 sm:col-span-2"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--badge-coral-bg)] border border-[var(--badge-coral-border)] text-[var(--text-primary)] flex items-center justify-center shrink-0">
                  <GithubIcon size={18} />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono text-[var(--accent-olive)] block uppercase">GitHub Repositories</span>
                  <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate block">
                    github.com/VanitDantani
                  </span>
                </div>
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: Editorial Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="bento-card p-5 sm:p-8"
          >
            <form onSubmit={onSubmit} className="space-y-4 sm:space-y-5">
              <div>
                <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-[var(--accent-olive)] mb-2">
                  Your Name <span className="text-[var(--accent-coral)]">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="e.g. Alex Johnson"
                  className="w-full min-h-[48px] px-4 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-primary)] focus:border-[var(--accent-olive)] focus:bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm outline-none transition-colors placeholder:text-[var(--text-muted)]/60"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-[var(--accent-olive)] mb-2">
                  Your Email Address <span className="text-[var(--accent-coral)]">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="e.g. alex@company.com"
                  className="w-full min-h-[48px] px-4 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-primary)] focus:border-[var(--accent-olive)] focus:bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm outline-none transition-colors placeholder:text-[var(--text-muted)]/60"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-[var(--accent-olive)] mb-2">
                  Message <span className="text-[var(--accent-coral)]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="4"
                  placeholder="Share details on your project, role, or team..."
                  className="w-full p-4 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-primary)] focus:border-[var(--accent-olive)] focus:bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm outline-none transition-colors placeholder:text-[var(--text-muted)]/60 resize-none leading-relaxed"
                />
              </div>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[48px] py-3.5 px-6 rounded-xl bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] font-display font-medium text-sm sm:text-base flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </motion.button>

              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pt-2 text-center text-xs font-mono text-[var(--accent-olive)] flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 size={14} />
                  <span>{result}</span>
                </motion.div>
              )}
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
