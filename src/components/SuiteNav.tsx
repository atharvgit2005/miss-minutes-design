import React from 'react';
import { Monitor, Smartphone, Sparkles, Palette, Globe } from 'lucide-react';

export type SuiteMode = 'desktop' | 'mobile' | '3d' | 'design-system' | 'website';

interface SuiteNavProps {
  currentMode: SuiteMode;
  onSelectMode: (mode: SuiteMode) => void;
}

export function SuiteNav({ currentMode, onSelectMode }: SuiteNavProps) {
  const modes: { id: SuiteMode; label: string; icon: React.ReactNode; hash: string }[] = [
    { id: 'desktop', label: 'Desktop App', icon: <Monitor size={15} />, hash: '#/desktop' },
    { id: 'mobile', label: 'Mobile App', icon: <Smartphone size={15} />, hash: '#/mobile' },
    { id: '3d', label: '3D Character Rig', icon: <Sparkles size={15} />, hash: '#/3d' },
    { id: 'design-system', label: 'Design System & Figma', icon: <Palette size={15} />, hash: '#/design-system' },
    { id: 'website', label: 'Showcase Website', icon: <Globe size={15} />, hash: '#/website' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0d0f14]/90 backdrop-blur-md border-b border-white/10 px-4 py-2.5 transition">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full overflow-hidden border border-[#f78701] shadow-sm flex-shrink-0">
            <img src={`${import.meta.env.BASE_URL}favicon.png`} alt="Miss Minutes" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="font-extrabold text-sm tracking-tight text-white hidden sm:inline">
              Miss Minutes
            </span>
            <span className="ml-1.5 px-2 py-0.5 rounded-full bg-[#f78701]/20 border border-[#f78701]/40 text-[#f8c51f] text-[10px] font-mono">
              DESIGN SUITE
            </span>
          </div>
        </div>

        {/* Central Mode Switcher Pills */}
        <nav className="flex items-center gap-1 bg-[#141822] p-1 rounded-xl border border-white/5 overflow-x-auto scrollbar-none">
          {modes.map((m) => {
            const active = currentMode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => {
                  window.location.hash = m.hash;
                  onSelectMode(m.id);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap active:scale-95 ${
                  active
                    ? 'bg-[#f78701] text-white shadow-md'
                    : 'text-[#c4b89f] hover:text-white hover:bg-white/5'
                }`}
              >
                {m.icon}
                <span>{m.label}</span>
              </button>
            );
          })}
        </nav>

        {/* GitHub Link */}
        <a
          href="https://github.com/atharvgit2005/miss-minutes-design"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-mono border border-white/10 transition active:scale-95 shadow-sm"
        >
          <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
          <span className="hidden md:inline">GitHub Repo</span>
        </a>
      </div>
    </header>
  );
}
