/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { 
  Radio, 
  Sparkles, 
  Flame, 
  HelpCircle, 
  Info, 
  Volume2, 
  ArrowDownRight, 
  Compass, 
  Layers, 
  Cpu, 
  ExternalLink,
  ChevronRight,
  Monitor
} from "lucide-react";
import Navbar from "./components/Navbar";
import SoundPlayer from "./components/SoundPlayer";
import PosterGenerator from "./components/PosterGenerator";
import Lookbook from "./components/Lookbook";
import Shoutouts from "./components/Shoutouts";

// Hero visual asset generated earlier
const HERO_IMAGE_URL = "/src/assets/images/tokyo_grunge_hero_1779935898981.png";

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  // Sync dark mode state with documentElement for full-page tailwind dark mode compatibility
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] dark:bg-charcoal-dark text-slate-900 dark:text-gray-100 transition-colors duration-300 flex flex-col font-sans selection:bg-acid-yellow selection:text-black">
      
      {/* Top sticky navigation */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} onNavigate={scrollToSection} />

      {/* Cyber Grid background decoration */}
      <div className="absolute inset-0 cyber-grid pointer-events-none opacity-30 z-0"></div>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 z-10 relative">
        
        {/* Aesthetic Alert top bar */}
        <div className="bg-black text-acid-yellow text-xs font-mono py-2 px-4 border-2 border-black dark:border-acid-yellow rounded-sm flex flex-col md:flex-row items-center justify-between space-y-1 md:space-y-0 shadow-[2px_2px_0px_rgba(0,0,0,0.1)]">
          <div className="flex items-center space-x-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#3ae285] animate-ping"></span>
            <span>RADIO FREQUENCY: FM-80.5 // HARAJUKU GRUNGE BROADCASTER ONLINE</span>
          </div>
          <div className="flex items-center space-x-3 text-[10px]">
            <span>STREET CAST-NET v2.4</span>
            <span className="opacity-50">|</span>
            <span className="underline cursor-pointer" onClick={() => scrollToSection("sound-deck")}>CONNECT AUDIO SLIDER</span>
          </div>
        </div>

        {/* HERO SECTION / THE PUNK poster showcase banner */}
        <div id="hero-top" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
          
          {/* Hero Left Info card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 text-xs font-mono text-black dark:text-acid-yellow font-bold uppercase tracking-widest bg-black/5 dark:bg-acid-yellow/10 p-1.5 px-3 rounded">
                <Flame className="w-3.5 h-3.5 animate-bounce" />
                <span>Tokyo Subculture Sound Machine</span>
              </div>

              {/* Massive Spliced title typography */}
              <h1 className="text-4xl sm:text-6xl font-display font-black tracking-tight text-black dark:text-white leading-none uppercase">
                SHIBUYA <br />
                <span className="text-acid-yellow bg-black dark:bg-acid-yellow dark:text-black px-2 mt-1 inline-block transform -rotate-1 shadow-[4px_4px_0px_#000000]">
                  GRUNGE
                </span> <br />
                SYSTEMS
              </h1>
              
              <div className="h-1.5 w-24 bg-black dark:bg-acid-yellow mt-4"></div>
            </div>

            <p className="text-sm sm:text-base font-mono text-slate-700 dark:text-gray-300 leading-relaxed max-w-xl">
              An immersive design framework capturing raw Tokyo punk culture. Seamlessly blending high-impact street-poster geometry with analog frequency synth modulations, a bespoke looking apparel stash, and custom poster generators. Inspired by raw underground vinyl slips.
            </p>

            {/* Quick Actions / Jump targets list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
              <button
                onClick={() => scrollToSection("sound-deck")}
                className="p-3 border-2 border-black dark:border-acid-yellow bg-black text-acid-yellow dark:bg-acid-yellow dark:text-black hover:bg-black/90 dark:hover:bg-acid-yellow/90 font-display font-bold text-xs tracking-wider uppercase rounded-sm flex items-center justify-between transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>OPEN SOUND SYSTEM</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollToSection("poster-lab")}
                className="p-3 border-2 border-black dark:border-white/25 text-black dark:text-white bg-white/5 hover:bg-black/5 dark:hover:bg-white/5 font-display font-bold text-xs tracking-wider uppercase rounded-sm flex items-center justify-between transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>VISIT POSTER LAB</span>
                <ChevronRight className="w-4 h-4 text-acid-yellow" />
              </button>
            </div>

            {/* Decorative metadata specs layout */}
            <div className="border-t border-dashed border-black/20 dark:border-white/10 pt-4 flex flex-wrap items-center gap-6 text-[10px] font-mono text-black/60 dark:text-white/40">
              <div>
                <span className="font-bold text-black dark:text-white block">COMPILER</span>
                ASTRO/REACT INTEGRATION
              </div>
              <div className="border-l border-black/10 dark:border-white/10 pl-6">
                <span className="font-bold text-black dark:text-white block">COLOR SYSTEM</span>
                ACID ACID-YELLOW #F7E018
              </div>
              <div className="border-l border-black/10 dark:border-white/10 pl-6">
                <span className="font-bold text-black dark:text-white block">LOCATION COORD</span>
                35.6580° N, 139.7016° E
              </div>
            </div>
          </div>

          {/* Hero Right Visual Column - Physical rendition of Japanese Girl poster */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative group p-3 bg-white dark:bg-charcoal-gray border-2 border-black dark:border-acid-yellow rounded-sm shadow-[8px_8px_0px_#000000] dark:shadow-[8px_8px_0px_var(--color-acid-yellow)] max-w-sm sm:max-w-md w-full overflow-hidden transition-transform duration-300 hover:scale-[1.01]">
              
              {/* Overlay sticker stamp */}
              <div className="absolute top-6 left-6 z-20 bg-black text-[#f7e018] font-mono font-bold text-[9px] uppercase px-2.5 py-1 tracking-widest transform -rotate-12 border border-[#f7e018] shadow-sm select-none">
                ORIGINAL GRAPHIC
              </div>

              {/* Side typography banner overlays */}
              <div className="absolute right-5 bottom-8 z-15 font-display font-black text-white bg-black/65 px-4 py-2 text-sm max-w-xs leading-none rounded-sm pointer-events-none select-none uppercase tracking-wide border border-white/20">
                <span className="text-acid-yellow text-[10px] block font-mono">MODEL PREVIEW</span>
                TOKYO UNDERGROUND
              </div>

              {/* Poster frame image */}
              <div className="aspect-[4/5] bg-neutral-900 border-2 border-black dark:border-neutral-800 rounded-sm overflow-hidden relative">
                <img
                  src={HERO_IMAGE_URL}
                  alt="Tokyo Street Punk Girl with Yellow headphones"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-110 saturate-110"
                />
                
                {/* Visual scanline mesh */}
                <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(0,0,0,0.07)_50%,rgba(0,0,0,0)_50%)] bg-[length:100%_6px] opacity-60"></div>
              </div>

              {/* Decorative design attributes block below description */}
              <div className="mt-3 pt-2.5 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[10px] font-mono text-black dark:text-acid-yellow font-bold uppercase tracking-wider select-none">
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2 animate-ping"></span>
                  <span>PREVIEW ACTIVE</span>
                </div>
                <span>STREET-SYSTEMS-#0969</span>
              </div>

            </div>
          </div>

        </div>

        {/* Feature block separations */}
        <div className="w-full h-[2px] bg-black/20 dark:bg-acid-yellow/20 my-10"></div>

        {/* SECTION 1: Dynamic Sound Deck Synthesizer Panel */}
        <SoundPlayer darkMode={darkMode} />

        {/* SECTION 2: Street Art Poster Customizer Playground */}
        <PosterGenerator darkMode={darkMode} />

        {/* SECTION 3: Streetwear catalog store & Closet outfit lookbook */}
        <Lookbook darkMode={darkMode} />

        {/* SECTION 4: Live shoutout terminal review forum */}
        <Shoutouts />

        {/* FAQ/Aesthetic Info Grid segment */}
        <div className="border-2 border-black dark:border-acid-yellow bg-black text-white p-6 rounded-sm relative overflow-hidden shadow-[4px_4px_0px_rgba(247,224,24,0.4)]">
          <div className="absolute right-4 bottom-4 opacity-10 pointer-events-none text-9xl font-black font-mono">
            東京
          </div>
          
          <h3 className="text-lg font-display font-bold uppercase tracking-tight flex items-center mb-3 text-acid-yellow">
            <Info className="w-5 h-5 mr-2" /> STATIONS SPECIFICATION INDEX
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-mono text-gray-300">
            <div className="space-y-1 bg-white/5 p-3 rounded border border-white/5">
              <h4 className="font-bold text-white uppercase flex items-center">
                <ChevronRight className="w-4 h-4 text-acid-yellow" /> Web Synth Logic
              </h4>
              <p className="leading-relaxed">
                Harnessing high-fidelity Web Audio API OscillatorNode structures. Allows interactive real-time waveforms adjusting (Sawtooth, Sine Waves) paired with fully editable low-pass Biquas filter thresholds in full native performance.
              </p>
            </div>

            <div className="space-y-1 bg-white/5 p-3 rounded border border-white/5">
              <h4 className="font-bold text-white uppercase flex items-center">
                <ChevronRight className="w-4 h-4 text-acid-yellow" /> Graphic Engine
              </h4>
              <p className="leading-relaxed">
                Utilizing customizable dynamic Canvas 2D render loops context. Fuses custom-built text overlays, dynamic Japanese translation maps, retro grid scanlines, noise grids, and triggers automatic exports via standard click triggers.
              </p>
            </div>

            <div className="space-y-1 bg-white/5 p-3 rounded border border-white/5">
              <h4 className="font-bold text-white uppercase flex items-center">
                <ChevronRight className="w-4 h-4 text-acid-yellow" /> Color Scheme
              </h4>
              <p className="leading-relaxed">
                A system transforming between intense Tokyo Acid Yellow (#f7e018) street punk themes and deep Neon Midnight Charcoal themes seamlessly without unnecessary third-party overhead. Fast-switching responsive viewport.
              </p>
            </div>
          </div>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="border-t-2 border-black dark:border-acid-yellow bg-[#0d0d0e] text-white py-12 mt-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Column 1 Branding */}
            <div className="space-y-3">
              <div className="text-lg font-display font-black tracking-tight text-white flex items-center">
                TOKYO<span className="text-acid-yellow">SOUND</span> SYSTEM
              </div>
              <p className="text-xs font-mono text-gray-400 leading-relaxed">
                Saturated streetwear punk landing layouts and browser synthesizing models. Curated offline for full compatibility. Made in the AI Studio environment.
              </p>
            </div>

            {/* Column 2 Navigation Links */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase text-acid-yellow tracking-widest mb-3">
                SYSTEM DECK
              </h4>
              <ul className="space-y-2 font-mono text-xs text-gray-400">
                <li><button onClick={() => scrollToSection("sound-deck")} className="hover:text-white transition-colors cursor-pointer-default">SOUND SYNTHESIZER</button></li>
                <li><button onClick={() => scrollToSection("poster-lab")} className="hover:text-white transition-colors cursor-pointer-default">POSTER GRAPHICS</button></li>
                <li><button onClick={() => scrollToSection("streetwear")} className="hover:text-white transition-colors cursor-pointer-default">STASH CLOTHING</button></li>
                <li><button onClick={() => scrollToSection("shout-box")} className="hover:text-white transition-colors cursor-pointer-default">SHOUT TRANSMITTER</button></li>
              </ul>
            </div>

            {/* Column 3 Technical specs */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase text-acid-yellow tracking-widest mb-3">
                HARDWARE STACK
              </h4>
              <ul className="space-y-1.5 font-mono text-[11px] text-gray-400">
                <li>OSCILLATOR: TRI/SAW/SQR</li>
                <li>BIQUAD FILTER: LOWPASS</li>
                <li>EXPORT RATIO: 600×900px PNG</li>
                <li>COORDS: HARAJUKU JUNCTION</li>
              </ul>
            </div>

            {/* Column 4 Copyright & Signature */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase text-acid-yellow tracking-widest mb-1">
                OUTLAW LICENSE
              </h4>
              <p className="text-[11px] font-mono text-gray-400 leading-snug">
                Apache-2.0 License. All rights free to distribute under open sound models.
              </p>
              <div className="text-xs font-mono text-gray-500 pt-2 border-t border-white/10 flex items-center justify-between">
                <span>© 2026 TOKYO SOUND</span>
                <span className="bg-[#242526] text-white p-1 rounded font-bold text-[9px] cursor-pointer" onClick={() => scrollToSection("hero-top")}>BACK UP ↑</span>
              </div>
            </div>

          </div>
        </div>
      </footer>

    </div>
  );
}
