import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';
import { handleMetalMove } from '../utils/metalGlow';

interface SkillsSectionProps {
  activeSkillFilter: string | null;
  onSelectSkill: (filterKey: string) => void;
}

const BAR_GRADIENTS = {
  emerald: 'from-[#38ef7d] to-[#c9d65b]',
  cyan: 'from-[#36d1c4] to-[#6ef3ff]',
  violet: 'from-[#a678d4] to-[#f472d0]',
  brass: 'from-[#c9d65b] to-[#fbbf24]',
  silver: 'from-[#dbe4e2] to-[#36d1c4]',
};

const MAX_EVIDENCE = 21;

export function SkillsSection({ activeSkillFilter, onSelectSkill }: SkillsSectionProps) {
  return (
    <section id="stack" className="relative z-10 py-24 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="chrome-divider mb-20" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a678d4] mb-2.5">
            03 · Capabilities
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-white">
            Technical <span className="text-liquid-chrome">Matrix</span>
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-[#9fb0ac] max-w-xl">
            Every skill is backed by verified AUPP courses, MPTC production work, or shipped builds. Click any skill with projects to filter the showcase above.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.domain}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              onMouseMove={handleMetalMove}
              className="metal-card rounded-3xl p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display font-bold text-lg text-white">{group.domain}</h3>
                <span
                  className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${BAR_GRADIENTS[group.accent]}`}
                />
              </div>

              <div className="space-y-3.5">
                {group.items.map((skill) => {
                  const pct = Math.max(18, Math.round((skill.evidence / MAX_EVIDENCE) * 100));
                  const isActive = Boolean(skill.filterKey && activeSkillFilter === skill.filterKey);
                  const clickable = Boolean(skill.filterKey);

                  const rowContent = (
                    <>
                      <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                        <span className={`font-medium ${isActive ? 'text-[#38ef7d]' : 'text-[#dce6e4]'}`}>
                          {skill.name}
                        </span>
                        <span className="font-mono text-[10px] text-[#95a6a2]">
                          {skill.evidence}× proof
                        </span>
                      </div>
                      <div className="h-[4px] w-full rounded-full bg-white/8 overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${BAR_GRADIENTS[group.accent]} transition-all duration-500`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </>
                  );

                  if (clickable && skill.filterKey) {
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => onSelectSkill(skill.filterKey!)}
                        className={`w-full text-left rounded-xl p-2 -mx-2 transition-colors ${
                          isActive
                            ? 'bg-white/10'
                            : 'hover:bg-white/[0.05]'
                        }`}
                      >
                        {rowContent}
                      </button>
                    );
                  }

                  return (
                    <div key={skill.name} className="p-2 -mx-2">
                      {rowContent}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
