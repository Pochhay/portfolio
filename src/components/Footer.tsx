import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="relative z-10 pb-10 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#7f908c]">
        <div>
          © {new Date().getFullYear()} {PROFILE.name} · Built with React, Three.js &amp; WebGL2 Shaders
        </div>
        <div className="flex items-center gap-4">
          <a href="#top" className="hover:text-white transition-colors">
            Back to top ↑
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
