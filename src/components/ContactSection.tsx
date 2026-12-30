import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Github, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { handleMetalMove } from '../utils/metalGlow';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard denied
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 pt-20 pb-24 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="chrome-divider mb-20" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          onMouseMove={handleMetalMove}
          className="metal-card rounded-[2rem] p-8 sm:p-12 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy & Actions */}
            <div className="lg:col-span-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#36d1c4] mb-3">
                04 · Contact
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.02]">
                Let’s build something <span className="text-shimmer-prism">memorable.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-[#b4c2bf] max-w-xl leading-relaxed">
                Available for Software Engineer, AI Agent Engineer, Backend, and Cloud/DevOps roles in Phnom Penh or remote. Reach out directly on Telegram or email.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="btn-chrome-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Me</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium bg-white/8 hover:bg-white/14 border border-white/14 text-white transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#38ef7d]" />
                      <span className="text-[#aefad0]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span className="font-mono text-xs">{PROFILE.email}</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.resumePath}
                  download="Eng_Pochhay_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium bg-white/5 hover:bg-white/12 border border-white/12 text-[#dde6e4] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Resume PDF</span>
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#9eb0ac]">
                <a
                  href={PROFILE.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-[#36d1c4]" />
                  <span>Telegram · {PROFILE.phone}</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-[#a678d4]" />
                  <span>github.com/Pochhay</span>
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#38ef7d]" />
                  <span>{PROFILE.location}</span>
                </span>
              </div>
            </div>

            {/* Right Portrait + Reference */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end gap-5">
              <div className="relative p-[2px] rounded-[1.75rem] bg-[conic-gradient(from_120deg,#38ef7d,#c9d65b,#a678d4,#36d1c4,#dbe4e2,#38ef7d)] shadow-[0_24px_60px_-20px_rgba(56,239,125,0.28)]">
                <div className="relative w-44 h-52 sm:w-48 sm:h-56 rounded-[1.6rem] overflow-hidden bg-[#0a0d12]">
                  <img
                    src={PROFILE.avatarPath}
                    alt={`${PROFILE.name} portrait`}
                    className="w-full h-full object-cover object-top brightness-[0.88] contrast-[1.08] saturate-[0.9]"
                  />
                  {/* Subtle studio obsidian vignette + iridescent rim sheen to blend bright ID background */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_80%_at_50%_42%,transparent_48%,rgba(6,8,12,0.72)_100%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 mix-blend-color opacity-25 bg-[linear-gradient(140deg,#38ef7d_0%,transparent_45%,#a678d4_100%)]"
                  />
                </div>
              </div>

              <div className="text-center lg:text-right text-xs text-[#9eb0ac]">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7f918d]">
                  Academic Reference
                </div>
                <div className="mt-1 font-semibold text-white">{PROFILE.reference.name}</div>
                <div>{PROFILE.reference.title}</div>
                <a
                  href={`mailto:${PROFILE.reference.email}`}
                  className="font-mono text-[11px] text-[#aefad0] hover:underline"
                >
                  {PROFILE.reference.email}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
