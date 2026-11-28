import React, { useEffect, useState } from 'react';
import { SuiteNav, type SuiteMode } from './components/SuiteNav';
import App from './App';
import Website from './Website';
import { MobileAppPreview } from './components/MobileAppPreview';
import { ThreeDCharacterPreview } from './components/ThreeDCharacterPreview';
import { DesignSystemShowcase } from './components/DesignSystemShowcase';

function parseHashMode(hash: string): SuiteMode {
  if (hash.startsWith('#/mobile')) return 'mobile';
  if (hash.startsWith('#/3d')) return '3d';
  if (hash.startsWith('#/design-system')) return 'design-system';
  if (hash.startsWith('#/website')) return 'website';
  if (hash.startsWith('#/desktop') || hash.startsWith('#/app')) return 'desktop';
  return 'desktop';
}

export default function AppSuite() {
  const [mode, setMode] = useState<SuiteMode>(() => parseHashMode(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setMode(parseHashMode(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [mode]);

  return (
    <div className="min-h-screen bg-[#0d0f14] text-[#f9fce8] flex flex-col font-sans">
      <SuiteNav currentMode={mode} onSelectMode={setMode} />
      
      <main className="flex-1 w-full">
        {mode === 'desktop' && <App />}
        {mode === 'mobile' && <MobileAppPreview />}
        {mode === '3d' && <ThreeDCharacterPreview />}
        {mode === 'design-system' && <DesignSystemShowcase />}
        {mode === 'website' && <Website />}
      </main>
    </div>
  );
}
