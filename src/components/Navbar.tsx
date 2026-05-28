/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Moon, Sun, Volume2, Flame, Menu, X, Radio } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ darkMode, setDarkMode, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const navItems = [
    { label: "SOUND DECK", target: "sound-deck", description: "ビート" },
    { label: "POSTER LAB", target: "poster-lab", description: "アート" },
    { label: "STREETWEAR", target: "streetwear", description: "衣類" },
    { label: "SHOUT BOX", target: "shout-box", description: "トーク" }
  ];

  const handleNavClick = (target: string) => {
    onNavigate(target);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b-2 border-black dark:border-acid-yellow bg-acid-yellow dark:bg-charcoal-dark transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Logo & Kanji branding */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavClick("hero-top")}>
            <div className="p-2 bg-black text-acid-yellow dark:bg-acid-yellow dark:text-black rounded-sm flex items-center justify-center font-bold">
              <Radio className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-xl font-display font-bold text-black dark:text-white tracking-tighter flex items-center">
                TOKYO<span className="text-black dark:text-acid-yellow ml-1 underline decoration-2">SOUND</span>
              </div>
              <p className="text-[10px] font-mono font-bold text-black/60 dark:text-acid-yellow/60 leading-none">
                東京音響システム v2.6.4
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <button
                key={item.target}
                id={`nav-${item.target}`}
                onClick={() => handleNavClick(item.target)}
                className="group flex flex-col items-start px-2 py-1 text-xs font-mono font-bold text-black hover:text-black/70 dark:text-white dark:hover:text-acid-yellow transition-colors relative"
              >
                <span className="text-[9px] text-black/40 dark:text-acid-yellow/50 group-hover:translate-x-0.5 transition-transform duration-200">
                  {item.description}
                </span>
                <span className="tracking-widest relative">
                  {item.label}
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black dark:bg-acid-yellow group-hover:w-full transition-all duration-300"></span>
                </span>
              </button>
            ))}
          </nav>

          {/* System Control Panel */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-1.5 px-2 py-1 bg-black/5 dark:bg-white/5 rounded text-[10px] font-mono text-black dark:text-acid-yellow border border-black/10 dark:border-acid-yellow/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>LIVE BROADCAST: ON</span>
            </div>

            {/* Dark mode switcher */}
            <button
              onClick={toggleDarkMode}
              className="p-2 border-2 border-black dark:border-acid-yellow rounded bg-black text-acid-yellow dark:bg-acid-yellow dark:text-black hover:bg-black/90 dark:hover:bg-acid-yellow/90 transition-colors cursor-pointer"
              aria-label="Toggle visual mode"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={toggleDarkMode}
              className="p-1.5 border-2 border-black dark:border-acid-yellow rounded bg-black text-acid-yellow dark:bg-acid-yellow dark:text-black"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border-2 border-black dark:border-acid-yellow rounded bg-black text-acid-yellow dark:bg-acid-yellow dark:text-black"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile nav drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t-2 border-black dark:border-acid-yellow bg-acid-yellow dark:bg-charcoal-dark px-4 py-6 space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 gap-3">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => handleNavClick(item.target)}
                className="w-full text-left py-3 px-4 border-2 border-black dark:border-acid-yellow/30 rounded font-display font-medium text-black dark:text-white hover:bg-black/10 dark:hover:bg-white/5 transition-all flex justify-between items-center"
              >
                <div>
                  <span className="text-[10px] block font-mono text-black/50 dark:text-acid-yellow/50">
                    {item.description}
                  </span>
                  <span className="font-bold tracking-wide">{item.label}</span>
                </div>
                <div className="p-1.5 bg-black text-acid-yellow dark:bg-acid-yellow dark:text-black rounded">
                  <Flame className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-black/10 dark:border-acid-yellow/10 flex items-center justify-between text-xs font-mono text-black dark:text-acid-yellow">
            <span className="flex items-center space-x-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span>128kbps Stream Connected</span>
            </span>
            <span className="opacity-60">TOKYO, JP</span>
          </div>
        </div>
      )}
    </header>
  );
}
