import { useState } from 'react';
import { LiquidMetalBackground } from './components/LiquidMetalBackground';
import { ShimmerLavaCursor } from './components/ShimmerLavaCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [fxEnabled, setFxEnabled] = useState(true);
  const [activeSkillFilter, setActiveSkillFilter] = useState<string | null>(null);

  const handleSelectSkill = (filterKey: string) => {
    setActiveSkillFilter((prev) => (prev === filterKey ? null : filterKey));
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#040507] text-[#e7eceb]">
      {/* Fixed WebGL2 obsidian liquid-chrome background (Reference 1) */}
      <LiquidMetalBackground fxEnabled={fxEnabled} />

      {/* Full-viewport iridescent lava-lamp metaball mouse cursor (Reference 2) */}
      <ShimmerLavaCursor fxEnabled={fxEnabled} />

      {/* Foreground Portfolio */}
      <Navbar fxEnabled={fxEnabled} onToggleFx={() => setFxEnabled((v) => !v)} />

      <main className="relative z-10">
        <Hero fxEnabled={fxEnabled} />
        <ProjectsSection
          activeSkillFilter={activeSkillFilter}
          onClearSkillFilter={() => setActiveSkillFilter(null)}
        />
        <ExperienceSection />
        <SkillsSection
          activeSkillFilter={activeSkillFilter}
          onSelectSkill={handleSelectSkill}
        />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
