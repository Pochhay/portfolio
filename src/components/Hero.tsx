import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { HeroSculpture } from './HeroSculpture';
import { handleMetalMove } from '../utils/metalGlow';

interface HeroProps {
  fxEnabled: boolean;
}

export function Hero({ fxEnabled }: HeroProps) {
  return (
    <section
      id="top"
      className="relative z-10 min-h-[100svh] flex items-center pt-28 pb-16 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
        {/* Left Typography & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 mb-6 border border-white/12 bg-[#0b0f14]/70 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38ef7d] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#38ef7d]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#cdd8d5]">
              {PROFILE.availability}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-[clamp(2.1rem,4.7vw,4.5rem)] text-white max-w-full"
          >
            <span className="block">{PROFILE.firstName}</span>
            <span className="block text-liquid-chrome">{PROFILE.lastName}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mt-6 text-lg sm:text-xl font-medium text-[#dde6e4] max-w-xl leading-snug"
          >
            {PROFILE.headline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="mt-3.5 text-sm sm:text-[15px] text-[#a7b5b2] max-w-xl leading-relaxed"
          >
            {PROFILE.bio}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#work"
              className="btn-chrome-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <span>Explore Selected Work</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href={PROFILE.resumePath}
              download="Eng_Pochhay_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white bg-white/6 hover:bg-white/12 border border-white/14 backdrop-blur-md transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full text-[#d5dfdd] hover:text-white bg-white/5 hover:bg-white/12 border border-white/14 backdrop-blur-md transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Verified Proof Metric Tiles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36 }}
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl"
          >
            {PROFILE.heroStats.map((stat) => (
              <div
                key={stat.label}
                onMouseMove={handleMetalMove}
                className="metal-card rounded-2xl px-4 py-3.5"
              >
                <div className="font-display font-bold text-2xl sm:text-[26px] tracking-tight text-white leading-none">
                  {stat.value}
                </div>
                <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.11em] text-[#98a8a4] leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Interactive Liquid-Chrome 3D Sculpture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          <HeroSculpture fxEnabled={fxEnabled} />
        </motion.div>
      </div>
    </section>
  );
}
