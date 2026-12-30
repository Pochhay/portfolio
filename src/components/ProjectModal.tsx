import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, ArrowRight } from 'lucide-react';
import type { ArchNode, ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const NODE_COLORS: Record<ArchNode['accent'], { stroke: string; fill: string; text: string }> = {
  emerald: { stroke: '#38ef7d', fill: 'rgba(56,239,125,0.09)', text: '#b7fcd1' },
  brass: { stroke: '#c9d65b', fill: 'rgba(201,214,91,0.09)', text: '#f1f5b8' },
  violet: { stroke: '#a678d4', fill: 'rgba(166,120,212,0.11)', text: '#e5d3f8' },
  cyan: { stroke: '#36d1c4', fill: 'rgba(54,209,196,0.09)', text: '#aef5ee' },
  silver: { stroke: '#dbe4e2', fill: 'rgba(219,228,226,0.08)', text: '#f0f5f4' },
};

function ArchitectureDiagram({ nodes }: { nodes: ArchNode[] }) {
  const count = nodes.length;
  const boxW = 152;
  const boxH = 68;
  const gap = 36;
  const padX = 16;
  const totalW = padX * 2 + count * boxW + Math.max(0, count - 1) * gap;
  const totalH = 108;

  return (
    <div className="w-full overflow-x-auto rounded-2xl bg-[#040608]/80 border border-white/10 p-4">
      <svg
        viewBox={`0 0 ${totalW} ${totalH}`}
        className="w-full min-w-[540px] h-auto"
        role="img"
        aria-label="System architecture pipeline diagram"
      >
        <defs>
          <linearGradient id="archLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38ef7d" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#c9d65b" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#a678d4" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {nodes.map((node, i) => {
          const x = padX + i * (boxW + gap);
          const y = 20;
          const colors = NODE_COLORS[node.accent];
          return (
            <g key={node.label}>
              {/* Connecting arrow */}
              {i < count - 1 && (
                <g>
                  <line
                    x1={x + boxW + 2}
                    y1={y + boxH / 2}
                    x2={x + boxW + gap - 8}
                    y2={y + boxH / 2}
                    stroke="url(#archLineGrad)"
                    strokeWidth="2"
                  />
                  <polygon
                    points={`${x + boxW + gap - 9},${y + boxH / 2 - 4.5} ${x + boxW + gap - 1},${y + boxH / 2} ${x + boxW + gap - 9},${y + boxH / 2 + 4.5}`}
                    fill={colors.stroke}
                  />
                </g>
              )}

              {/* Node box */}
              <rect
                x={x}
                y={y}
                width={boxW}
                height={boxH}
                rx="14"
                fill={colors.fill}
                stroke={colors.stroke}
                strokeOpacity="0.48"
                strokeWidth="1.25"
              />
              <circle cx={x + 14} cy={y + 16} r="3" fill={colors.stroke} />
              <text
                x={x + boxW / 2}
                y={y + 34}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="12.5"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {node.label}
              </text>
              <text
                x={x + boxW / 2}
                y={y + 52}
                textAnchor="middle"
                fill={colors.text}
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.sublabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#090c11]/95 border border-white/15 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)] p-6 sm:p-8"
          >
            {/* Top metallic shimmer bar */}
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[2px]"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, #38ef7d 28%, #c9d65b 50%, #a678d4 72%, transparent 100%)',
              }}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study modal"
              className="sticky top-0 float-right inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/8 hover:bg-white/16 border border-white/14 text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[#38ef7d]/12 text-[#aefad0] border border-[#38ef7d]/30">
                {project.category}
              </span>
              <span className="font-mono text-[11px] text-[#9eb0ac]">{project.term}</span>
              <span className="font-mono text-[11px] text-[#9eb0ac]">· {project.role}</span>
            </div>

            <h2
              id="modal-project-title"
              className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white pr-10"
            >
              {project.title}
            </h2>
            <p className="mt-1.5 text-sm font-mono uppercase tracking-[0.12em] text-[#a678d4]">
              {project.subtitle}
            </p>

            {/* Problem & Solution */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c9d65b] mb-1.5">
                  Problem Context
                </div>
                <p className="text-sm text-[#c8d4d2] leading-relaxed">{project.problem}</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#38ef7d] mb-1.5">
                  Engineered Solution
                </div>
                <p className="text-sm text-[#c8d4d2] leading-relaxed">{project.summary}</p>
              </div>
            </div>

            {/* Architecture Pipeline */}
            <div className="mt-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#b4c3c0] mb-2.5 flex items-center gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-[#36d1c4]" />
                <span>System Architecture Flow</span>
              </div>
              <ArchitectureDiagram nodes={project.architecture} />
            </div>

            {/* Highlights */}
            <div className="mt-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#b4c3c0] mb-3">
                Key Technical Highlights
              </div>
              <ul className="space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#d1dcda] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#38ef7d] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Full Stack */}
            <div className="mt-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#b4c3c0] mb-2.5">
                Technologies Used
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/6 border border-white/10 text-[#dce6e4]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* External Actions */}
            {(project.liveUrl || project.githubUrl) && (
              <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-chrome-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Live App</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium bg-white/8 hover:bg-white/14 border border-white/15 text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub Repo</span>
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
