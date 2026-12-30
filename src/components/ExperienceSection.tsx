import { motion } from 'framer-motion';
import { Award, GraduationCap, Calendar, MapPin } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '../data/portfolio';
import { handleMetalMove } from '../utils/metalGlow';

const CERT_ACCENTS = {
  violet: 'border-[#a678d4]/35 from-[#a678d4]/18 to-transparent text-[#dfc9f7]',
  cyan: 'border-[#36d1c4]/35 from-[#36d1c4]/18 to-transparent text-[#a3f4ec]',
  emerald: 'border-[#38ef7d]/35 from-[#38ef7d]/18 to-transparent text-[#aaf8c8]',
};

export function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 py-24 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="chrome-divider mb-20" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#c9d65b] mb-2.5">
            02 · Track Record
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-white">
            Experience &amp; <span className="text-liquid-chrome">Credentials</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Timeline */}
          <div className="lg:col-span-7 relative pl-6 sm:pl-8 space-y-5">
            {/* Vertical liquid-chrome rail */}
            <div
              aria-hidden="true"
              className="absolute left-[7px] top-3 bottom-3 w-[1.5px]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(56,239,125,0.75) 0%, rgba(201,214,91,0.5) 35%, rgba(166,120,212,0.6) 68%, transparent 100%)',
              }}
            />

            {EXPERIENCE.map((item, i) => (
              <motion.div
                key={`${item.org}-${item.period}`}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                onMouseMove={handleMetalMove}
                className="metal-card relative rounded-3xl p-6"
              >
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[30px] top-7 w-3 h-3 rounded-full bg-[#040507] border-2 border-[#38ef7d] shadow-[0_0_12px_rgba(56,239,125,0.75)]"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-white/8 text-[#dde6e4] border border-white/12">
                    {item.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9eb0ac]">
                    <Calendar className="w-3 h-3" />
                    {item.period}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-white">{item.role}</h3>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#a9b9b6]">
                  <span className="font-medium text-[#d5e0de]">{item.org}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {item.location}
                  </span>
                </div>

                <p className="mt-3 text-sm text-[#bcc8c5] leading-relaxed">{item.summary}</p>
                <ul className="mt-3 space-y-1.5">
                  {item.bullets.map((b) => (
                    <li key={b} className="text-[13px] text-[#a7b6b2] leading-relaxed pl-3.5 relative">
                      <span className="absolute left-0 top-[9px] w-1.5 h-1.5 rounded-full bg-[#38ef7d]/70" />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Right Education + AWS Certifications */}
          <div className="lg:col-span-5 space-y-5">
            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              onMouseMove={handleMetalMove}
              className="metal-card rounded-3xl p-6"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/8 border border-white/14 text-[#e2f5e9]">
                  <GraduationCap className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9eb0ac]">
                    Education
                  </div>
                  <div className="font-display font-bold text-white text-base">
                    {EDUCATION.institution}
                  </div>
                </div>
              </div>

              <div className="text-sm font-semibold text-[#e6efed]">{EDUCATION.degree}</div>
              <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] text-[#9eb0ac]">
                <span>{EDUCATION.period}</span>
                <span className="text-[#aefad0] font-medium">GPA {EDUCATION.gpa}</span>
              </div>

              <ul className="mt-4 pt-4 border-t border-white/10 space-y-2">
                {EDUCATION.highlights.map((h) => (
                  <li key={h} className="text-[13px] text-[#b4c2bf] leading-relaxed">
                    • {h}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* 3 AWS Academy Badges */}
            <div className="space-y-3.5">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#a678d4] px-1">
                Verified AWS Academy Training Badges
              </div>
              {CERTIFICATIONS.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  onMouseMove={handleMetalMove}
                  className={`metal-card rounded-2xl p-4 bg-gradient-to-br ${CERT_ACCENTS[cert.accent]}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-black/45 border border-white/14 shrink-0">
                        <Award className="w-4 h-4" />
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-sm text-white leading-snug">
                          {cert.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#b5c2bf]">{cert.course}</p>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9eb0ac]">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0 font-mono text-[10px]">
                      <div className="text-white">{cert.hours}</div>
                      <div className="text-[#95a6a2] mt-0.5">{cert.date}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
