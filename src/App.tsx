import React, { useState } from 'react';
import { 
  ArrowRight, Check, ExternalLink, Globe, Laptop, Play, Sparkles, AlertTriangle, Info, HelpCircle
} from 'lucide-react';
import { prototypes } from './data';
import { ActiveSimulation, VersionType } from './types';

// Import our custom interactive simulators
import SiaSimulator from './components/SiaSimulator';
import NetflixSimulator from './components/NetflixSimulator';
import AmazonSimulator from './components/AmazonSimulator';

export default function App() {
  // Input URL states for each project and version
  const [urls, setUrls] = useState({
    sia_v1: '',
    sia_v2: '',
    netflix_v1: '',
    netflix_v2: '',
    amazon_v1: '',
    amazon_v2: ''
  });

  // State to manage which high-fidelity simulation is active
  const [activeSim, setActiveSim] = useState<ActiveSimulation | null>(null);

  // Helper to handle URL updating
  const handleUrlChange = (key: keyof typeof urls, value: string) => {
    setUrls(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // Main action handler for opening a prototype
  const handleOpenPrototype = (prototypeId: string, version: VersionType) => {
    const urlKey = `${prototypeId}_${version}` as keyof typeof urls;
    const targetUrl = urls[urlKey];

    if (targetUrl && targetUrl.trim() !== '') {
      // If user typed a custom URL, try to safely open it in a new window/tab
      let formattedUrl = targetUrl.trim();
      if (!/^https?:\/\//i.test(formattedUrl)) {
        formattedUrl = `https://${formattedUrl}`;
      }
      window.open(formattedUrl, '_blank');
    } else {
      // Otherwise, open our interactive in-app simulator!
      setActiveSim({ prototypeId, version });
    }
  };

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen font-sans selection:bg-amber-400 selection:text-neutral-900 pb-20">
      
      {/* Interactive Simulators Overlay Portal */}
      {activeSim && (
        <>
          {activeSim.prototypeId === 'sia' && (
            <SiaSimulator 
              version={activeSim.version} 
              onClose={() => setActiveSim(null)} 
            />
          )}
          {activeSim.prototypeId === 'netflix' && (
            <NetflixSimulator 
              version={activeSim.version} 
              onClose={() => setActiveSim(null)} 
            />
          )}
          {activeSim.prototypeId === 'amazon' && (
            <AmazonSimulator 
              version={activeSim.version} 
              onClose={() => setActiveSim(null)} 
            />
          )}
        </>
      )}

      {/* TopAppBar Navigation */}
      <header id="top-bar" className="flex justify-between items-center w-full px-8 py-6 sticky top-0 z-40 bg-background/80 glass-header border-b border-border-subtle">
        <div className="text-sm font-bold tracking-widest uppercase text-on-surface flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-status-revised animate-pulse" />
          Usability Testing Prototypes
        </div>
        
        <nav className="hidden md:flex gap-8">
          <button 
            onClick={() => scrollToSection('sia')} 
            className="text-on-surface-variant hover:text-on-surface transition-colors text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            SMU Academy
          </button>
          <button 
            onClick={() => scrollToSection('netflix')} 
            className="text-on-surface-variant hover:text-on-surface transition-colors text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            NTUC Online
          </button>
          <button 
            onClick={() => scrollToSection('amazon')} 
            className="text-on-surface-variant hover:text-on-surface transition-colors text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            FWD Insurance
          </button>
        </nav>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Hero Section */}
        <section className="py-20 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/10 border border-amber-400/20 text-amber-300 rounded-full text-xs font-bold mb-6 tracking-wide">
            <Sparkles className="h-3.5 w-3.5" /> High-Fidelity UX Portfolio Study
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 max-w-3xl tracking-tight text-white leading-none">
            Usability Testing Prototypes
          </h1>
          <p className="text-base text-on-surface-variant max-w-2xl leading-relaxed">
            An iterative usability study comparing original interface replicas with revised versions informed by classmate feedback. Each row shows the current replica alongside its upcoming revised counterpart.
          </p>

          <div className="mt-8 p-4 bg-neutral-900 border border-neutral-800 rounded-xl text-left max-w-xl text-xs text-neutral-400 leading-relaxed flex items-start gap-3">
            <Info className="h-5 w-5 text-amber-400 shrink-0" />
            <div>
              <span className="text-white font-bold">Interactive Sandbox Engaged:</span> Enter a custom URL to open external assets, or leave the input empty and click the button to launch the fully interactive usability simulator directly in your browser.
            </div>
          </div>
        </section>

        {/* Singapore Airlines Section */}
        <section id="sia" className="mt-20 scroll-mt-24">
          <div className="flex items-center gap-4 mb-8 border-b border-border-subtle pb-4">
            <span className="text-xs font-bold text-on-surface-variant opacity-50 tracking-widest">01 —</span>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight uppercase text-white">SMU Academy</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* SIA Current Replica */}
            <div className="bg-surface-container rounded-2xl border border-border-subtle overflow-hidden flex flex-col h-full transition-all-custom hover:border-sia-blue">
              <div className="h-64 bg-sia-blue flex items-center justify-center relative group">
                <span className="text-6xl font-black text-[#FFB81C] tracking-tight drop-shadow-md">SMU</span>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-white bg-sia-blue px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                    <Play className="h-3.5 w-3.5 fill-current" /> Run V1 Simulator
                  </span>
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Current Replica — Education</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-3">SMU Academy</h3>
                  <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                    Course registration flow with navigation bars, modular course builders, intake lists, and training grant categories.
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    <span className="px-3 py-1 rounded-full border border-border-subtle text-xs font-semibold bg-neutral-800 text-neutral-300">Course Enrollment</span>
                    <span className="px-3 py-1 rounded-full border border-border-subtle text-xs font-semibold bg-neutral-800 text-neutral-300">Intake Selector</span>
                    <span className="px-3 py-1 rounded-full border border-border-subtle text-xs font-semibold bg-neutral-800 text-neutral-300">Sponsorship Tier</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <input 
                    type="text"
                    value={urls.sia_v1}
                    onChange={(e) => handleUrlChange('sia_v1', e.target.value)}
                    placeholder="Enter URL to open..."
                    className="w-full bg-background border border-border-subtle rounded-xl px-4 py-3 text-sm text-white focus:border-sia-blue focus:ring-0 transition-colors"
                  />
                  <button 
                    onClick={() => handleOpenPrototype('sia', 'v1')}
                    className="w-full bg-sia-blue text-white py-3 px-6 rounded-xl flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Open Prototype <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* SIA Revised Version */}
            <div className="bg-surface-container rounded-2xl border border-border-subtle overflow-hidden flex flex-col h-full transition-all-custom hover:border-status-revised">
              <div className="h-64 bg-sia-blue/80 flex items-center justify-center relative overflow-hidden group">
                <span className="text-6xl font-black text-[#FFB81C] opacity-80 tracking-tight drop-shadow-md">SMU</span>
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-white bg-status-revised px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                    <Play className="h-3.5 w-3.5 fill-current" /> Run V2 Simulator
                  </span>
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-status-revised/20 text-status-revised px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1">
                      <Check className="h-3.5 w-3.5" /> V2 — REVISED
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Revised Version — Education</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-3">SMU Academy</h3>
                  <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                    Revised registration widget with intuitive undo state controls, dynamic multi-module supports, real-time grant errors, and a persistent sponsorship info panel.
                  </p>
                </div>

                <div className="space-y-3">
                  <input 
                    type="text"
                    value={urls.sia_v2}
                    onChange={(e) => handleUrlChange('sia_v2', e.target.value)}
                    placeholder="Enter URL for V2..."
                    className="w-full bg-background border border-border-subtle rounded-xl px-4 py-3 text-sm text-white focus:border-status-revised focus:ring-0 transition-colors"
                  />
                  <button 
                    onClick={() => handleOpenPrototype('sia', 'v2')}
                    className="w-full bg-sia-blue text-white py-3 px-6 rounded-xl flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Open V2 <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Netflix Singapore Section */}
        <section id="netflix" className="mt-20 scroll-mt-24">
          <div className="flex items-center gap-4 mb-8 border-b border-border-subtle pb-4">
            <span className="text-xs font-bold text-on-surface-variant opacity-50 tracking-widest">02 —</span>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight uppercase text-white">NTUC Online</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Netflix Current Replica */}
            <div className="bg-surface-container rounded-2xl border border-border-subtle overflow-hidden flex flex-col h-full transition-all-custom hover:border-netflix-red">
              <div className="h-64 bg-black flex items-center justify-center relative group">
                <span className="text-6xl font-black text-netflix-red select-none">NTUC</span>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-white bg-netflix-red px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                    <Play className="h-3.5 w-3.5 fill-current" /> Run V1 Simulator
                  </span>
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Current Replica — Union Benefits</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-3">NTUC Online</h3>
                  <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                    Logged-in member benefits portal with high-impact hero campaign, horizontal category rows, and perk details.
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    <span className="px-3 py-1 rounded-full border border-border-subtle text-xs font-semibold bg-neutral-800 text-neutral-300">Perks Discovery</span>
                    <span className="px-3 py-1 rounded-full border border-border-subtle text-xs font-semibold bg-neutral-800 text-neutral-300">Saved Vouchers</span>
                    <span className="px-3 py-1 rounded-full border border-border-subtle text-xs font-semibold bg-neutral-800 text-neutral-300">Membership Status</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <input 
                    type="text"
                    value={urls.netflix_v1}
                    onChange={(e) => handleUrlChange('netflix_v1', e.target.value)}
                    placeholder="Enter URL to open..."
                    className="w-full bg-background border border-border-subtle rounded-xl px-4 py-3 text-sm text-white focus:border-netflix-red focus:ring-0 transition-colors"
                  />
                  <button 
                    onClick={() => handleOpenPrototype('netflix', 'v1')}
                    className="w-full bg-netflix-red text-white py-3 px-6 rounded-xl flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Open Prototype <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Netflix Revised Version */}
            <div className="bg-surface-container rounded-2xl border border-border-subtle overflow-hidden flex flex-col h-full transition-all-custom hover:border-status-revised">
              <div className="h-64 bg-black/60 flex items-center justify-center relative overflow-hidden group">
                <span className="text-6xl font-black text-netflix-red opacity-60 select-none">NTUC</span>
                
                {/* Skeleton loading visual effect */}
                <div className="absolute bottom-4 left-6 right-6 h-3 rounded bg-neutral-800 animate-pulse" />
                <div className="absolute bottom-10 left-6 w-1/3 h-3 rounded bg-neutral-800 animate-pulse" />

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-white bg-status-revised px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                    <Play className="h-3.5 w-3.5 fill-current" /> Run V2 Simulator
                  </span>
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-status-revised/20 text-status-revised px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1">
                      <Check className="h-3.5 w-3.5" /> V2 — REVISED
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Revised Version — Union Benefits</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-3">NTUC Online</h3>
                  <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                    Reordered priority benefits, instant skeleton load shimmers, always-visible progress trackers, consistent voucher grids & info icon card overlay.
                  </p>
                </div>

                <div className="space-y-3">
                  <input 
                    type="text"
                    value={urls.netflix_v2}
                    onChange={(e) => handleUrlChange('netflix_v2', e.target.value)}
                    placeholder="Enter URL for V2..."
                    className="w-full bg-background border border-border-subtle rounded-xl px-4 py-3 text-sm text-white focus:border-status-revised focus:ring-0 transition-colors"
                  />
                  <button 
                    onClick={() => handleOpenPrototype('netflix', 'v2')}
                    className="w-full bg-netflix-red text-white py-3 px-6 rounded-xl flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Open V2 <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Amazon Singapore Section */}
        <section id="amazon" className="mt-20 scroll-mt-24">
          <div className="flex items-center gap-4 mb-8 border-b border-border-subtle pb-4">
            <span className="text-xs font-bold text-on-surface-variant opacity-50 tracking-widest">03 —</span>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight uppercase text-white">FWD Insurance</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Amazon Current Replica */}
            <div className="bg-surface-container rounded-2xl border border-border-subtle overflow-hidden flex flex-col h-full transition-all-custom hover:border-amazon-orange">
              <div className="h-64 bg-[#232F3E] flex items-center justify-center relative group">
                <span className="text-6xl font-black text-amazon-orange select-none">FWD</span>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-neutral-950 bg-amazon-orange px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                    <Play className="h-3.5 w-3.5 fill-current" /> Run V1 Simulator
                  </span>
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Current Replica — Insurance Quotes</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-3">FWD Insurance</h3>
                  <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                    Quote builder homepage with policy search, hero coverage carousel, Campaign Offers, and product category grids.
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    <span className="px-3 py-1 rounded-full border border-border-subtle text-xs font-semibold bg-neutral-800 text-neutral-300">Policy Search</span>
                    <span className="px-3 py-1 rounded-full border border-border-subtle text-xs font-semibold bg-neutral-800 text-neutral-300">Coverage Cards</span>
                    <span className="px-3 py-1 rounded-full border border-border-subtle text-xs font-semibold bg-neutral-800 text-neutral-300">Quote Builder</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <input 
                    type="text"
                    value={urls.amazon_v1}
                    onChange={(e) => handleUrlChange('amazon_v1', e.target.value)}
                    placeholder="Enter URL to open..."
                    className="w-full bg-background border border-border-subtle rounded-xl px-4 py-3 text-sm text-white focus:border-amazon-orange focus:ring-0 transition-colors"
                  />
                  <button 
                    onClick={() => handleOpenPrototype('amazon', 'v1')}
                    className="w-full bg-amazon-orange text-[#131921] py-3 px-6 rounded-xl flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Open Prototype <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Amazon Revised Version */}
            <div className="bg-surface-container rounded-2xl border border-border-subtle overflow-hidden flex flex-col h-full transition-all-custom hover:border-status-revised">
              <div className="h-64 bg-[#232F3E]/60 flex items-center justify-center relative group">
                <span className="text-6xl font-black text-amazon-orange opacity-60 select-none">FWD</span>
                <div className="absolute inset-0 bg-gradient-to-tr from-amazon-orange/10 to-transparent" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-white bg-status-revised px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                    <Play className="h-3.5 w-3.5 fill-current" /> Run V2 Simulator
                  </span>
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-status-revised/20 text-status-revised px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1">
                      <Check className="h-3.5 w-3.5" /> V2 — REVISED
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Revised Version — Insurance Quotes</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-3">FWD Insurance</h3>
                  <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                    Decluttered visual layout, instant pill-shaped policy toggle filters, premium-first highlighted coverage cards, direct Buy Now quotes & progressive coverage sheet.
                  </p>
                </div>

                <div className="space-y-3">
                  <input 
                    type="text"
                    value={urls.amazon_v2}
                    onChange={(e) => handleUrlChange('amazon_v2', e.target.value)}
                    placeholder="Enter URL for V2..."
                    className="w-full bg-background border border-border-subtle rounded-xl px-4 py-3 text-sm text-white focus:border-status-revised focus:ring-0 transition-colors"
                  />
                  <button 
                    onClick={() => handleOpenPrototype('amazon', 'v2')}
                    className="w-full bg-amazon-orange text-[#131921] py-3 px-6 rounded-xl flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Open V2 <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="mt-24 border-t border-border-subtle bg-background pt-12">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">
            Usability Testing Prototypes — Built with React & Tailwind CSS
          </div>
          
          <div className="flex gap-6">
            <button 
              onClick={() => scrollToSection('sia')} 
              className="text-on-surface-variant hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              SMU Revision
            </button>
            <button 
              onClick={() => scrollToSection('netflix')} 
              className="text-on-surface-variant hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              NTUC Revision
            </button>
            <button 
              onClick={() => scrollToSection('amazon')} 
              className="text-on-surface-variant hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              FWD Revision
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
