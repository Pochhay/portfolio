import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  activeSkillFilter: string | null;
  onClearSkillFilter: () => void;
}

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Full-Stack',
  'AI & Data',
  'Cloud & DevOps',
  'Security & Systems',
];

export function ProjectsSection({ activeSkillFilter, onClearSkillFilter }: ProjectsSectionProps) {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const catOk = category === 'All' || p.category === category;
      const skillOk = !activeSkillFilter || p.skillTags.includes(activeSkillFilter);
      return catOk && skillOk;
    });
  }, [category, activeSkillFilter]);

  return (
    <section id="work" className="relative z-10 py-24 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#38ef7d] mb-2.5">
              01 · Selected Work
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-white">
              Shipped <span className="text-liquid-chrome">Systems</span>
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#9fb0ac] max-w-xl">
              Production APIs, geospatial full-stack marketplaces, agentic AI web apps, cloud-native clusters, and security tools — click any card to inspect its architecture.
            </p>
          </div>

          <div className="font-mono text-xs text-[#95a6a2]">
            Showing <span className="text-white">{filtered.length}</span> / {PROJECTS.length} builds
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {CATEGORIES.map((tab) => {
            const active = category === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setCategory(tab)}
                className={`relative rounded-full px-4 py-2 text-xs font-mono uppercase tracking-[0.12em] transition-all border ${
                  active
                    ? 'bg-white text-[#05070a] border-white font-medium shadow-[0_0_24px_-6px_rgba(56,239,125,0.65)]'
                    : 'bg-white/5 text-[#bcc8c5] border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}

          {activeSkillFilter && (
            <button
              type="button"
              onClick={onClearSkillFilter}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-mono bg-[#a678d4]/18 text-[#e7d4fa] border border-[#a678d4]/40 hover:bg-[#a678d4]/28 transition-colors"
            >
              <span>Skill: {activeSkillFilter}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Bento Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((project, index) => {
              const makeLarge =
                category === 'All' &&
                !activeSkillFilter &&
                (project.id === 'medrescue' ||
                  project.id === 'credit-risk-ml' ||
                  project.id === 'angkormart-bi' ||
                  project.id === 'subtrack' ||
                  project.id === 'cafequest');
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  isLarge={makeLarge}
                  onSelect={setSelected}
                />
              );
            })}
          </div>
        ) : (
          <div className="metal-card rounded-3xl p-10 text-center">
            <p className="text-sm text-[#bcc8c5]">
              No projects match this combined category and skill filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                onClearSkillFilter();
              }}
              className="mt-4 rounded-full px-4 py-2 text-xs font-mono uppercase tracking-[0.12em] bg-white text-[#05070a]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
