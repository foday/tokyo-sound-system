/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { Download, Sparkles, RefreshCw, Layers, Smile, HelpCircle, Check, Eye } from "lucide-react";
import { PosterConfig } from "../types";
import { transcribeToKatakana } from "../data";

// Correct reference to the newly generated hero asset
const HERO_IMAGE_URL = "/src/assets/images/tokyo_grunge_hero_1779935898981.png";

interface PosterGeneratorProps {
  darkMode: boolean;
}

export default function PosterGenerator({ darkMode }: PosterGeneratorProps) {
  const [name, setName] = useState("SWANK");
  const [slogan, setSlogan] = useState("UNDERGROUND NOISE");
  const [mood, setMood] = useState<PosterConfig["mood"]>("acid_yellow");
  const [badgeText, setBadgeText] = useState("AISTUDIO.BUILD");
  const [hasScanlines, setHasScanlines] = useState(true);
  const [hasNoise, setHasNoise] = useState(true);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Preload poster image to ensure it draws immediately in canvas
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = HERO_IMAGE_URL;
    img.onload = () => {
      setImageLoaded(true);
    };
    imgRef.current = img;
  }, []);

  const moods = [
    { id: "acid_yellow", name: "Acid Yellow", bg: "bg-[#f4df1d]", text: "text-black", hoverBorder: "border-[#f4df1d]", hexBg: "#f4df1d", hexText: "#000000" },
    { id: "neon_pink", name: "Neon Cyber", bg: "bg-[#ff007f]", text: "text-white", hoverBorder: "border-[#ff007f]", hexBg: "#ff007f", hexText: "#ffffff" },
    { id: "midnight_cyan", name: "Midnight Cyan", bg: "bg-[#0ce3ac]", text: "text-black", hoverBorder: "border-[#0ce3ac]", hexBg: "#0ce3ac", hexText: "#000000" },
    { id: "cyberpunk_red", name: "Sheng-Red", bg: "bg-[#ea262a]", text: "text-white", hoverBorder: "border-[#ea262a]", hexBg: "#ea262a", hexText: "#ffffff" }
  ];

  const currentMoodObj = moods.find(m => m.id === mood) || moods[0];
  const translatedKatakana = transcribeToKatakana(name);

  const downloadPoster = () => {
    setDownloadSuccess(false);

    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 900;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // 1. Draw solid background
    ctx.fillStyle = currentMoodObj.hexBg;
    ctx.fillRect(0, 0, 600, 900);

    // 2. Draw cyber grid mesh lines
    ctx.strokeStyle = "rgba(0, 0, 0, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x < 600; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 900);
      ctx.stroke();
    }
    for (let y = 0; y < 900; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(600, y);
      ctx.stroke();
    }

    // 3. Draw Hero illustration underlay (if loaded)
    if (imgRef.current && imageLoaded) {
      // Draw center scaled
      const targetW = 540;
      const targetH = 540;
      const xOffset = (600 - targetW) / 2;
      const yOffset = 180;
      ctx.drawImage(imgRef.current, xOffset, yOffset, targetW, targetH);
    } else {
      // Fallback placeholder geometric art
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(300, 450, 160, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Draw large Japanese stamp text rotated sideways
    ctx.save();
    ctx.translate(560, 480);
    ctx.rotate(Math.PI / 2);
    ctx.font = "italic bold 64px 'Space Grotesk', system-ui";
    ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
    ctx.fillText(translatedKatakana, 0, 0);
    ctx.restore();

    // 5. Huge Header Brand Text
    ctx.font = '900 84px "Space Grotesk", sans-serif';
    ctx.fillStyle = currentMoodObj.hexText === "#ffffff" ? "#ffffff" : "#000000";
    ctx.fillText(name.toUpperCase().substring(0, 10), 30, 120);

    // 6. Draw barcode sticker label on bottom-left
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(30, 800, 150, 60);
    
    // Draw vertical barcode lines
    ctx.fillStyle = "#000000";
    for (let step = 38; step < 160; step += Math.floor(Math.random() * 4) + 2) {
      ctx.fillRect(step, 805, Math.floor(Math.random() * 2.5) + 1, 35);
    }
    ctx.font = "10px monospace";
    ctx.fillText("CODE: " + badgeText.toUpperCase().slice(0, 15), 35, 852);

    // 7. Slogan Overlay footer
    ctx.font = "bold 24px monospace";
    ctx.fillStyle = "rgba(0,0,0,0.65)";
    ctx.fillText(slogan, 32, 160);

    // 8. Custom Decorative Crosshairs / Marks
    ctx.strokeStyle = "rgba(0,0,0,0.4)";
    ctx.lineWidth = 1.5;
    // Crosshair +
    ctx.beginPath();
    ctx.moveTo(550, 50); ctx.lineTo(570, 50);
    ctx.moveTo(560, 40); ctx.lineTo(560, 60);
    ctx.stroke();

    // Box border details
    ctx.strokeStyle = "rgba(0,0,0,0.85)";
    ctx.lineWidth = 4;
    ctx.strokeRect(15, 15, 570, 870);

    // 9. Scanline aesthetic layer (optional)
    if (hasScanlines) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      for (let scanLine = 0; scanLine < 900; scanLine += 6) {
        ctx.fillRect(0, scanLine, 600, 1.5);
      }
    }

    // 10. Heavy Grunge Overlay (noise)
    if (hasNoise) {
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      for (let noise = 0; noise < 2200; noise++) {
        const nx = Math.random() * 600;
        const ny = Math.random() * 900;
        ctx.fillRect(nx, ny, 1.5, 1.5);
      }
    }

    // Convert to image anchor and download automatically
    const link = document.createElement("a");
    link.download = `TOKYO_STREET_${name.toUpperCase()}_POSTER.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  return (
    <div id="poster-lab" className="border-2 border-black dark:border-acid-yellow bg-white dark:bg-charcoal-gray p-4 md:p-6 rounded-sm shadow-[4px_4px_0px_#000000] dark:shadow-[4px_4px_0px_var(--color-acid-yellow)] transition-colors duration-300">
      
      <div className="border-b-2 border-black dark:border-acid-yellow/30 pb-4 mb-5 flex justify-between items-center">
        <div>
          <span className="p-1 px-2 text-[9px] font-mono bg-black text-acid-yellow dark:bg-acid-yellow dark:text-black font-bold uppercase tracking-widest">
            Creative Playground
          </span>
          <h2 className="text-xl md:text-2xl font-display font-bold text-black dark:text-white mt-1 uppercase tracking-tight flex items-center">
            Street Art Poster Maker <Sparkles className="w-5 h-5 ml-1.5 text-acid-yellow" />
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Interactive Customizer Config Form */}
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs text-black/70 dark:text-white/70 font-mono leading-relaxed">
            Customize typography, graphic theme layouts, and stickers to assemble a high-intensity underground poster. 
          </p>

          <div className="space-y-3.5">
            {/* Name input */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-black/50 dark:text-white/40 block">
                MAIN EMBLEM NAME (MAX 12 CHARS)
              </label>
              <input
                type="text"
                maxLength={12}
                value={name}
                onChange={(e) => setName(e.target.value.replace(/[^a-zA-Z0-9\s]/g, ""))}
                placeholder="e.g. SWANK"
                className="w-full p-2.5 bg-black/5 border-2 border-black dark:bg-[#121314] dark:border-white/10 dark:text-white rounded font-mono text-sm uppercase focus:outline-none focus:border-acid-yellow"
              />
              <div className="text-[10px] font-mono text-black/40 dark:text-white/40 flex justify-between items-center">
                <span>Katakana Transcription:</span>
                <span className="font-bold text-black dark:text-acid-yellow">{translatedKatakana}</span>
              </div>
            </div>

            {/* Slogan selection */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-black/50 dark:text-white/40 block">
                POSTER SUB-TEXT SLOGAN
              </label>
              <input
                type="text"
                maxLength={25}
                value={slogan}
                onChange={(e) => setSlogan(e.target.value.toUpperCase())}
                placeholder="e.g. SHIBUYA OVERDRIVE"
                className="w-full p-2.5 bg-black/5 border-2 border-black dark:bg-[#121314] dark:border-white/10 dark:text-white rounded font-mono text-sm uppercase focus:outline-none focus:border-acid-yellow"
              />
            </div>

            {/* Badge serial text */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-black/50 dark:text-white/40 block">
                STICKER WATERMARK LABEL
              </label>
              <input
                type="text"
                maxLength={15}
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value.toUpperCase())}
                placeholder="e.g. AISTUDIO.BUILD"
                className="w-full p-2.5 bg-black/5 border-2 border-black dark:bg-[#121314] dark:border-white/10 dark:text-white rounded font-mono text-sm uppercase focus:outline-none focus:border-acid-yellow"
              />
            </div>

            {/* Color/Mood chooser */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-black/50 dark:text-white/40 block">
                COLOR BLOCK SCHEME
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {moods.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMood(m.id as PosterConfig["mood"])}
                    className={`p-2 border rounded-sm flex flex-col items-center justify-center space-y-1 cursor-pointer transition-all ${
                      mood === m.id
                        ? "border-black dark:border-acid-yellow ring-2 ring-black dark:ring-acid-yellow"
                        : "border-black/10 dark:border-white/10"
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-full block border border-black/20 ${m.bg}`}></span>
                    <span className="text-[8px] font-mono font-bold uppercase text-black dark:text-white leading-none">
                      {m.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Filter toggles */}
            <div className="space-y-1 pt-1.5">
              <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-black/50 dark:text-white/40 block">
                AESTHETIC OVERLAYS
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setHasScanlines(!hasScanlines)}
                  className={`p-2 border font-mono text-[10px] font-bold rounded-sm flex items-center justify-between cursor-pointer ${
                    hasScanlines
                      ? "bg-black text-acid-yellow border-black dark:bg-acid-yellow dark:text-black dark:border-acid-yellow"
                      : "border-black/20 dark:border-white/10 text-black dark:text-white"
                  }`}
                >
                  <span>GRID SCANLINES</span>
                  <span>{hasScanlines ? "ON" : "OFF"}</span>
                </button>

                <button
                  onClick={() => setHasNoise(!hasNoise)}
                  className={`p-2 border font-mono text-[10px] font-bold rounded-sm flex items-center justify-between cursor-pointer ${
                    hasNoise
                      ? "bg-black text-acid-yellow border-black dark:bg-acid-yellow dark:text-black dark:border-acid-yellow"
                      : "border-black/20 dark:border-white/10 text-black dark:text-white"
                  }`}
                >
                  <span>DISTRESS NOISE</span>
                  <span>{hasNoise ? "ON" : "OFF"}</span>
                </button>
              </div>
            </div>

          </div>

          <button
            onClick={downloadPoster}
            className="w-full mt-4 py-3 border-2 border-black dark:border-acid-yellow bg-black text-acid-yellow dark:bg-acid-yellow dark:text-black font-display font-bold text-xs tracking-wider flex items-center justify-center space-x-2 rounded shadow-[3px_3px_0px_rgba(0,0,0,0.15)] cursor-pointer hover:scale-[1.01] transition-transform active:translate-y-0.5"
          >
            {downloadSuccess ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>POSTER COMPILED SUCCESSFULLY!</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>DOWNLOAD HI-RES POSTER (PNG)</span>
              </>
            )}
          </button>
        </div>

        {/* Live Visual Poster Preview (rendered real-time) */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center">
          <span className="text-[10px] font-mono text-black/50 dark:text-white/40 mb-2 uppercase flex items-center">
            <Eye className="w-3.5 h-3.5 mr-1" /> Vector Stamp Live Preview
          </span>

          <div
            className={`w-full max-w-[360px] aspect-[2/3] border-4 border-black relative rounded-sm overflow-hidden select-none shadow-[6px_6px_0px_rgba(0,0,0,0.25)] transition-colors duration-200 ${currentMoodObj.bg}`}
          >
            {/* Grid overlay */}
            <div className="absolute inset-0 cyber-grid pointer-events-none opacity-40"></div>

            {/* Custom Scanlines layer */}
            {hasScanlines && (
              <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(0,0,0,0.06)_50%,rgba(0,0,0,0)_50%)] bg-[length:100%_4px] opacity-80"></div>
            )}

            {/* Distress noise overlay */}
            {hasNoise && (
              <div className="absolute inset-0 pointer-events-none opacity-10 bg-repeat bg-[url('data:image/svg+xml;utf8,<svg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22><filter id=%22noise%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/></filter><rect width=%22200%22 height=%22200%22 filter=%22url(%23noise)%22/></svg>')]"></div>
            )}

            {/* Large background print text girl artwork underlay */}
            <div className="absolute inset-x-0 bottom-0 top-18 flex items-center justify-center overflow-hidden pointer-events-none opacity-90 p-4">
              <img
                src={HERO_IMAGE_URL}
                alt="Tokyo street model artwork"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain filter contrast-125 saturate-110"
              />
            </div>

            {/* Sideways giant red or black stamp katakana sticker */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 origin-right pointer-events-none">
              <span className="text-3xl sm:text-4xl font-display font-black tracking-widest text-black/85 bg-[#ffffff]/30 px-3 py-1 border border-black/10 select-none uppercase">
                {translatedKatakana}
              </span>
            </div>

            {/* Top primary typography emblem bar */}
            <div className="absolute top-4 left-4 right-4 text-left">
              <div className="text-3xl sm:text-4xl font-display font-black tracking-tight leading-none uppercase select-none text-black drop-shadow-sm truncate">
                {name || "SWANK"}
              </div>
              <div className="text-[10px] font-mono tracking-widest font-bold text-black/60 uppercase mt-1 leading-none select-none truncate">
                {slogan || "UNDERGROUND HARMONY"}
              </div>
            </div>

            {/* Aesthetic bottom labels */}
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between pointer-events-none">
              {/* White mock sticker label */}
              <div className="bg-white p-1.5 border border-black rounded-sm shadow-sm flex flex-col items-center">
                <span className="text-[5px] text-black font-mono font-bold leading-none select-none mb-[2px]">
                  STREET SOUND SYSTEM
                </span>
                <div className="h-6 w-16 bg-black flex items-center justify-between px-1.5 py-1 tracking-tight select-none">
                  {/* Mock barcode lines */}
                  <div className="w-[1px] h-full bg-white"></div>
                  <div className="w-[2px] h-full bg-white"></div>
                  <div className="w-[1px] h-full bg-white"></div>
                  <div className="w-[3px] h-full bg-white"></div>
                  <div className="w-[1px] h-full bg-white"></div>
                  <div className="w-[2px] h-full bg-white"></div>
                  <div className="w-[1px] h-full bg-white"></div>
                </div>
                <span className="text-[6px] text-black font-mono mt-[2px] leading-none tracking-normal">
                  {badgeText || "AISTUDIO.BUILD"}
                </span>
              </div>

              {/* Dynamic stamp crosshair watermark details */}
              <div className="text-right text-[7px] font-mono text-black/60 font-bold uppercase leading-tight select-none">
                <div>CR-PROJECT: #386B</div>
                <div>TOKYO OUTLAW GEAR</div>
                <div>GRID: 35.6762° N, 139.6503° E</div>
              </div>
            </div>

            {/* Crosshair marking details */}
            <div className="absolute top-4 right-4">
              <span className="text-sm font-light text-black/70 font-mono tracking-[4px] leading-none">+</span>
            </div>
            
            <div className="absolute top-1/2 left-4 w-4 h-[1px] bg-black/40"></div>
            <div className="absolute top-1/2 right-4 w-4 h-[1px] bg-black/40"></div>
          </div>
        </div>

      </div>
    </div>
  );
}
