import { useEffect, useState } from 'react';
import { Download, Sparkles, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  fxEnabled: boolean;
  onToggleFx: () => void;
}

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#stack', label: 'Stack' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ fxEnabled, onToggleFx }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 pt-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto max-w-6xl mx-auto flex items-center justify-between gap-4 rounded-full px-4 sm:px-6 py-2.5 transition-all duration-300 border ${
          scrolled
            ? 'bg-[#07090d]/82 backdrop-blur-xl border-white/14 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)]'
            : 'bg-[#07090d]/42 backdrop-blur-md border-white/8'
        }`}
      >
        <a
          href="#top"
          className="font-display font-bold tracking-[0.14em] text-xs sm:text-sm uppercase flex items-center gap-2.5 text-white shrink-0"
        >
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[conic-gradient(from_90deg,#38ef7d,#c9d65b,#a678d4,#36d1c4,#38ef7d)] shadow-[0_0_12px_rgba(56,239,125,0.65)]" />
          <span>{PROFILE.name}</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-mono uppercase tracking-[0.16em] text-[#b4c0be] hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleFx}
            title="Toggle WebGL visual shaders and lava-lamp cursor"
            aria-pressed={fxEnabled}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.12em] border transition-all ${
              fxEnabled
                ? 'border-[#38ef7d]/35 bg-[#38ef7d]/10 text-[#aefad0]'
                : 'border-white/12 bg-white/5 text-[#8f9b99] hover:text-white'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>FX {fxEnabled ? 'ON' : 'OFF'}</span>
          </button>

          <a
            href={PROFILE.resumePath}
            download="Eng_Pochhay_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/18 text-white border border-white/15 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Resume</span>
            <span className="sm:hidden">CV</span>
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/8 border border-white/12 text-white"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mt-2 max-w-6xl mx-auto rounded-2xl bg-[#070a0f]/94 backdrop-blur-xl border border-white/12 p-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-mono text-xs uppercase tracking-[0.16em] text-[#c8d4d2] py-1.5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              onToggleFx();
              setMobileOpen(false);
            }}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#aefad0] pt-2 border-t border-white/10"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Shaders &amp; FX: {fxEnabled ? 'ON' : 'OFF'}
          </button>
        </div>
      )}
    </header>
  );
}
