import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { handleMetalMove } from '../utils/metalGlow';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  isLarge?: boolean;
  onSelect: (project: ProjectItem) => void;
}

const ACCENT_STYLES: Record<
  ProjectItem['accentHue'],
  { gradient: string; pill: string; line: string }
> = {
  emerald: {
    gradient:
      'radial-gradient(ellipse 80% 100% at 15% 10%, rgba(56,239,125,0.22), transparent 55%), radial-gradient(ellipse 70% 90% at 88% 85%, rgba(201,214,91,0.16), transparent 60%)',
    pill: 'bg-[#38ef7d]/12 text-[#9bf9bf] border-[#38ef7d]/28',
    line: 'from-[#38ef7d]/70 via-[#c9d65b]/45 to-transparent',
  },
  violet: {
    gradient:
      'radial-gradient(ellipse 80% 100% at 20% 15%, rgba(166,120,212,0.26), transparent 58%), radial-gradient(ellipse 65% 90% at 85% 85%, rgba(54,209,196,0.16), transparent 62%)',
    pill: 'bg-[#a678d4]/14 text-[#dfcaf7] border-[#a678d4]/30',
    line: 'from-[#a678d4]/75 via-[#6ef3ff]/40 to-transparent',
  },
  cyan: {
    gradient:
      'radial-gradient(ellipse 80% 100% at 12% 15%, rgba(54,209,196,0.24), transparent 56%), radial-gradient(ellipse 70% 90% at 85% 75%, rgba(56,239,125,0.15), transparent 60%)',
    pill: 'bg-[#36d1c4]/12 text-[#9ef2ea] border-[#36d1c4]/28',
    line: 'from-[#36d1c4]/75 via-[#38ef7d]/45 to-transparent',
  },
  brass: {
    gradient:
      'radial-gradient(ellipse 80% 100% at 15% 12%, rgba(201,214,91,0.22), transparent 58%), radial-gradient(ellipse 70% 90% at 85% 82%, rgba(166,120,212,0.18), transparent 62%)',
    pill: 'bg-[#c9d65b]/14 text-[#ecf2a7] border-[#c9d65b]/30',
    line: 'from-[#c9d65b]/75 via-[#a678d4]/45 to-transparent',
  },
};

export function ProjectCard({ project, index, isLarge = false, onSelect }: ProjectCardProps) {
  const accent = ACCENT_STYLES[project.accentHue];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      onMouseMove={handleMetalMove}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      data-interactive="true"
      className={`metal-card group rounded-3xl overflow-hidden flex flex-col justify-between p-6 sm:p-7 cursor-pointer hover:-translate-y-1 ${
        isLarge ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Subtle iridescent top corner wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: accent.gradient }}
      />

      <div className="relative z-10">
        {/* Card header metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-white/8 text-[#dde6e4] border border-white/12">
              {project.category}
            </span>
            {project.featured && (
              <span className={`font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border ${accent.pill}`}>
                Featured
              </span>
            )}
          </div>
          <span className="font-mono text-[11px] text-[#98a8a4]">{project.term}</span>
        </div>

        {/* Hairline liquid chrome stripe */}
        <div className={`h-[1.5px] w-24 rounded-full bg-gradient-to-r ${accent.line} mb-4`} />

        <h3 className={`font-display font-bold tracking-tight text-white group-hover:text-[#f4fbf8] transition-colors ${isLarge ? 'text-2xl sm:text-[28px]' : 'text-xl sm:text-[22px]'}`}>
          {project.title}
        </h3>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9eb0ac]">
          {project.subtitle}
        </p>

        <p className="mt-4 text-sm text-[#bcc8c5] leading-relaxed line-clamp-3">
          {project.summary}
        </p>

        {/* Impact stat badge */}
        <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-black/40 border border-white/10 px-3 py-1.5 font-mono text-[11px] text-[#e6f0ee]">
          <Layers className="w-3.5 h-3.5 text-[#38ef7d] shrink-0" />
          <span>{project.impactMetric}</span>
        </div>
      </div>

      {/* Footer: tech stack + links */}
      <div className="relative z-10 mt-6 pt-5 border-t border-white/8 flex flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, isLarge ? 7 : 5).map((tech) => (
            <span
              key={tech}
              className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-white/5 text-[#cad5d3] border border-white/8"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > (isLarge ? 7 : 5) && (
            <span className="font-mono text-[10px] px-2 py-1 rounded-md text-[#8e9d99]">
              +{project.techStack.length - (isLarge ? 7 : 5)}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#aefad0] hover:text-white transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#cfd9d7] hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source</span>
              </a>
            )}
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#dde6e4] group-hover:text-[#38ef7d] transition-colors">
            <span>Architecture</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
