/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { Play, Square, Volume2, Music, Shuffle, Settings, Radio, Layers, Sliders } from "lucide-react";
import { Track } from "../types";
import { JAPANESE_TRACKS } from "../data";

interface SoundPlayerProps {
  darkMode: boolean;
}

export default function SoundPlayer({ darkMode }: SoundPlayerProps) {
  const [selectedTrack, setSelectedTrack] = useState<Track>(JAPANESE_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(selectedTrack.bpm);
  const [filterFreq, setFilterFreq] = useState(1200);
  const [synthType, setSynthType] = useState<OscillatorType>("sawtooth");
  const [volume, setVolume] = useState(0.5);
  const [synthStats, setSynthStats] = useState({ hz: 110, note: "A2" });

  // Web Audio handles
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);
  const analyserNodeRef = useRef<AnalyserNode | null>(null);
  const intervalIdRef = useRef<number | null>(null);
  const visualIdRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Synchronize dynamic values
  useEffect(() => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.setValueAtTime(volume * 0.15, audioCtxRef.current?.currentTime || 0);
    }
  }, [volume]);

  useEffect(() => {
    if (filterNodeRef.current) {
      filterNodeRef.current.frequency.setValueAtTime(filterFreq, audioCtxRef.current?.currentTime || 0);
    }
  }, [filterFreq]);

  // Adjust default track settings on switch
  useEffect(() => {
    setBpm(selectedTrack.bpm);
    if (isPlaying) {
      triggerStop();
      setTimeout(() => triggerPlay(), 150);
    }
  }, [selectedTrack]);

  // Ensure canvas draws idle wave when not playing
  useEffect(() => {
    startVisualizer();
    return () => {
      if (visualIdRef.current) cancelAnimationFrame(visualIdRef.current);
      if (intervalIdRef.current) window.clearInterval(intervalIdRef.current);
    };
  }, [isPlaying]);

  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      const gainNode = ctx.createGain();
      const filterNode = ctx.createBiquadFilter();
      const analyserNode = ctx.createAnalyser();

      // Configure Filter
      filterNode.type = "lowpass";
      filterNode.frequency.setValueAtTime(filterFreq, ctx.currentTime);

      // Configure Analyser
      analyserNode.fftSize = 128;

      // Connections: Synth Node -> Filter -> Gain -> Analyser -> Output
      filterNode.connect(gainNode);
      gainNode.connect(analyserNode);
      analyserNode.connect(ctx.destination);

      audioCtxRef.current = ctx;
      gainNodeRef.current = gainNode;
      filterNodeRef.current = filterNode;
      analyserNodeRef.current = analyserNode;
    }

    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
  };

  const playSynthesizerNote = () => {
    if (!audioCtxRef.current || !filterNodeRef.current) return;

    const ctx = audioCtxRef.current;
    
    // Choose notes from the current track's preset
    const noteSequence = selectedTrack.notes;
    const randomIndex = Math.floor(Math.random() * noteSequence.length);
    const selectedNote = noteSequence[randomIndex];

    // Main synthesizer oscillator
    const osc = ctx.createOscillator();
    osc.type = synthType;
    
    // Slightly randomize pitch or drift for fat analog feeling
    const baseFreq = selectedNote.frequency;
    const microDrift = (Math.random() - 0.5) * 4; // micro-tuning drift in Hz
    osc.frequency.setValueAtTime(baseFreq + microDrift, ctx.currentTime);

    // Filter envelope for classic "acid synth sweep"
    if (filterNodeRef.current) {
      const currentFilterVal = filterNodeRef.current.frequency.value;
      filterNodeRef.current.frequency.setValueAtTime(currentFilterVal, ctx.currentTime);
      filterNodeRef.current.frequency.exponentialRampToValueAtTime(
        Math.max(100, currentFilterVal * 2.2),
        ctx.currentTime + 0.15
      );
      filterNodeRef.current.frequency.exponentialRampToValueAtTime(
        currentFilterVal,
        ctx.currentTime + selectedNote.duration
      );
    }

    // Connect to pre-existing filter node
    osc.connect(filterNodeRef.current);

    // Audio envelope to mitigate click pops and create modern decay
    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0, ctx.currentTime);
    noteGain.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.02);
    noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + selectedNote.duration);
    
    osc.connect(noteGain);
    noteGain.connect(filterNodeRef.current);

    // Playback
    osc.start();
    osc.stop(ctx.currentTime + selectedNote.duration);

    // Parallel Sub-Bass oscillator trigger to give it heavy underground street punch!
    if (baseFreq > 150) {
      const subOsc = ctx.createOscillator();
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(baseFreq / 2, ctx.currentTime);
      
      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0.4, ctx.currentTime);
      subGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + selectedNote.duration);
      
      subOsc.connect(subGain);
      subGain.connect(filterNodeRef.current);
      
      subOsc.start();
      subOsc.stop(ctx.currentTime + selectedNote.duration);
    }

    // Update debug stats overlay
    const noteNames = ["A", "A#", "B", "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#"];
    const semitones = 12 * Math.log2(baseFreq / 440);
    const noteIndex = (Math.round(semitones) + 69) % 12;
    setSynthStats({
      hz: Math.round(baseFreq),
      note: noteNames[noteIndex] + (Math.floor((semitones + 69) / 12) - 1)
    });
  };

  const triggerPlay = () => {
    initAudio();
    setIsPlaying(true);

    const stepInterval = (60 / bpm) * 500; // Trigger note twice a beat for rhythmic techno drive

    if (intervalIdRef.current) window.clearInterval(intervalIdRef.current);
    
    // Play initial note instantly
    playSynthesizerNote();
    
    intervalIdRef.current = window.setInterval(() => {
      playSynthesizerNote();
    }, stepInterval);
  };

  const triggerStop = () => {
    setIsPlaying(false);
    if (intervalIdRef.current) {
      window.clearInterval(intervalIdRef.current);
      intervalIdRef.current = null;
    }
  };

  const randomizeControls = () => {
    setBpm(Math.floor(Math.random() * (160 - 75 + 1)) + 75);
    setFilterFreq(Math.floor(Math.random() * (3500 - 400 + 1)) + 400);
    const waves: OscillatorType[] = ["sine", "sawtooth", "triangle", "square"];
    setSynthType(waves[Math.floor(Math.random() * waves.length)]);
    if (isPlaying) {
      // Refresh step interval timer to apply new BPM instantly
      triggerStop();
      setTimeout(() => triggerPlay(), 120);
    }
  };

  const startVisualizer = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let barsCount = 36;
    let frequencies = new Uint8Array(barsCount);

    const render = () => {
      // Adjust size to adapt correctly to client resizing
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      if (isPlaying && analyserNodeRef.current) {
        const dataArray = new Uint8Array(analyserNodeRef.current.frequencyBinCount);
        analyserNodeRef.current.getByteFrequencyData(dataArray);
        for (let i = 0; i < barsCount; i++) {
          frequencies[i] = dataArray[i % dataArray.length];
        }
      } else {
        // Aesthetic idle math sine waves
        const time = Date.now() * 0.003;
        for (let i = 0; i < barsCount; i++) {
          const targetVal = Math.abs(Math.sin(i * 0.2 + time) * Math.cos(i * 0.1 - time * 0.5)) * 40 + 5;
          frequencies[i] = frequencies[i] * 0.9 + targetVal * 0.1; // lerp smooth idle wave
        }
      }

      // Draw custom visualizer bars
      const padding = 3;
      const barWidth = (w / barsCount) - padding;

      for (let i = 0; i < barsCount; i++) {
        const val = frequencies[i];
        // Calculate dynamic height
        const barHeight = (val / 255) * h * 0.85 + 4;
        const x = i * (barWidth + padding);
        const y = h - barHeight;

        // Custom theme gradient
        if (darkMode) {
          // Purple cyber to electric neon yellow
          ctx.fillStyle = `rgb(${Math.floor(247 * (val/255))}, ${Math.floor(224 + (31 * (1 - val/255)))}, ${Math.floor(24 + (231 * (1 - val/255)))})`;
        } else {
          // Yellow layout with black bars
          ctx.fillStyle = `rgba(15, 16, 17, ${0.45 + (val / 255) * 0.55})`;
        }

        ctx.fillRect(x, y, barWidth, barHeight);

        // Grid-line detail to give a technical modular look
        ctx.fillStyle = darkMode ? "rgba(0, 0, 0, 0.2)" : "rgba(247, 220, 24, 0.4)";
        for (let gridY = y + 4; gridY < h; gridY += 6) {
          ctx.fillRect(x, gridY, barWidth, 1.5);
        }
      }

      visualIdRef.current = requestAnimationFrame(render);
    };

    render();
  };

  return (
    <div id="sound-deck" className="border-2 border-black dark:border-acid-yellow bg-white dark:bg-charcoal-gray p-4 md:p-6 rounded-sm shadow-[4px_4px_0px_#000000] dark:shadow-[4px_4px_0px_var(--color-acid-yellow)] transition-colors duration-300 relative overflow-hidden group">
      {/* Tape grunge scanner effect line */}
      <div className="absolute top-0 left-0 w-full h-[5px] bg-acid-yellow dark:bg-acid-yellow/20 animate-pulse-slow"></div>

      <div className="flex flex-col md:flex-row md:items-center justify-between border-b-2 border-black dark:border-acid-yellow/30 pb-4 mb-5">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1 px-2 text-[9px] font-mono bg-black text-acid-yellow dark:bg-acid-yellow dark:text-black font-bold uppercase tracking-widest">
              Synthesizer Panel
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          </div>
          <h2 className="text-xl md:text-2xl font-display font-bold text-black dark:text-white mt-1 uppercase tracking-tight flex items-center">
            Street Audio Deck <Music className="w-5 h-5 ml-2 text-acid-yellow" />
          </h2>
        </div>

        <div className="flex items-center space-x-3 mt-3 md:mt-0 font-mono text-xs font-bold text-black dark:text-acid-yellow">
          <div className="bg-black/5 dark:bg-acid-yellow/10 p-1.5 px-3 rounded flex items-center space-x-2">
            <span>TRIGGER:</span>
            <span className="text-black dark:text-white">{synthStats.note} ({synthStats.hz}Hz)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Track selection & description */}
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs text-black/70 dark:text-white/70 font-mono leading-relaxed">
            Select an underground track template. This synth acts as a real-time analog low-frequency trigger. Tweak the filters below to create classic distortion sweeps.
          </p>

          <div className="space-y-2">
            <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-black/50 dark:text-white/40 block">
              TRACK SELECTION
            </label>
            <div className="space-y-1.5">
              {JAPANESE_TRACKS.map((track) => (
                <button
                  key={track.id}
                  onClick={() => setSelectedTrack(track)}
                  className={`w-full text-left p-2.5 border border-black/20 dark:border-white/10 rounded-sm font-mono text-xs flex justify-between items-center transition-all cursor-pointer ${
                    selectedTrack.id === track.id
                      ? "bg-black text-acid-yellow border-black dark:bg-acid-yellow dark:text-black dark:border-acid-yellow font-bold"
                      : "hover:bg-black/5 dark:hover:bg-white/5 text-black dark:text-white"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="opacity-50 text-[9px]">{track.japaneseTitle}</span>
                    <span className="font-semibold tracking-wide uppercase">{track.title}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[10px]">
                    <span className="px-1.5 py-0.5 bg-black/10 dark:bg-white/10 rounded">{track.bpm}BPM</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded">
            <span className="text-[10px] font-mono font-semibold text-black/60 dark:text-acid-yellow/70 block">
              TRACK PROFILE - {selectedTrack.genre}
            </span>
            <p className="text-xs font-mono text-black dark:text-white/80 mt-1 leading-snug">
              {selectedTrack.description}
            </p>
          </div>
        </div>

        {/* Synthesizer Knobs / Control Sliders */}
        <div className="lg:col-span-7 space-y-5 bg-black/5 dark:bg-white/5 p-4 rounded-sm border border-black/10 dark:border-white/10">
          
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold text-black dark:text-acid-yellow flex items-center uppercase tracking-wider">
              <Sliders className="w-4 h-4 mr-1.5" /> Analog Modifiers
            </h3>
            <button
              onClick={randomizeControls}
              className="text-[10px] font-mono text-black dark:text-acid-yellow hover:underline flex items-center space-x-1 cursor-pointer"
            >
              <Shuffle className="w-3 h-3" /> <span>GLITCH RANDOMIZER</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* BPM */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="font-bold text-black dark:text-white">CLOCK SPEED:</span>
                <span className="text-acid-yellow bg-black px-1.5 py-0.5 text-[10px] rounded font-bold">{bpm} BPM</span>
              </div>
              <input
                type="range"
                min="65"
                max="175"
                value={bpm}
                onChange={(e) => {
                  setBpm(Number(e.target.value));
                  if (isPlaying) {
                    // Trigger dynamic re-sync
                    setTimeout(() => { if (isPlaying) triggerPlay(); }, 10);
                  }
                }}
                className="w-full accent-acid-yellow h-1 bg-black/10 rounded dark:bg-white/10 cursor-pointer"
              />
              <span className="text-[9px] font-mono text-black/40 dark:text-white/40 block leading-tight">
                Controls the step trigger rate
              </span>
            </div>

            {/* Low-pass filter frequency */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="font-bold text-black dark:text-white">LOWPASS FILTER:</span>
                <span className="text-acid-yellow bg-black px-1.5 py-0.5 text-[10px] rounded font-bold">{filterFreq} HZ</span>
              </div>
              <input
                type="range"
                min="150"
                max="3200"
                value={filterFreq}
                onChange={(e) => setFilterFreq(Number(e.target.value))}
                className="w-full accent-acid-yellow h-1 bg-black/10 rounded dark:bg-white/10 cursor-pointer"
              />
              <span className="text-[9px] font-mono text-black/40 dark:text-white/40 block leading-tight">
                Cuts off high-frequency digital noise
              </span>
            </div>

            {/* Waveform type */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold text-black dark:text-white block">
                OSCILLATOR FORMULA
              </label>
              <div className="grid grid-cols-4 gap-1">
                {(["sine", "triangle", "sawtooth", "square"] as OscillatorType[]).map((wave) => (
                  <button
                    key={wave}
                    onClick={() => setSynthType(wave)}
                    className={`p-1 text-[9px] font-mono border rounded uppercase transition-all font-bold ${
                      synthType === wave
                        ? "bg-black text-acid-yellow border-black dark:bg-acid-yellow dark:text-black dark:border-acid-yellow"
                        : "border-black/20 dark:border-white/20 text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/5"
                    }`}
                  >
                    {wave}
                  </button>
                ))}
              </div>
            </div>

            {/* Volume control */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="font-bold text-black dark:text-white flex items-center">
                  <Volume2 className="w-3.5 h-3.5 mr-1" /> MASTER ATTN:
                </span>
                <span className="text-[10px] opacity-70">{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1.5"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-full h-1 accent-acid-yellow bg-black/10 rounded dark:bg-white/10 cursor-pointer"
              />
            </div>

          </div>

          {/* Canvas Dynamic Visualizer */}
          <div className="mt-4 pt-3 border-t border-black/10 dark:border-white/10">
            <span className="text-[9px] font-mono text-black/50 dark:text-white/40 block uppercase tracking-amber mb-2">
              Oscillating Freq-spectrum Realtime
            </span>
            <div className="w-full h-18 bg-black/5 dark:bg-black/45 rounded-sm p-1.5 border border-black/10 dark:border-black/60 relative">
              <canvas
                ref={canvasRef}
                width="340"
                height="65"
                className="w-full h-full block"
              />
              <div className="absolute top-1 right-2 text-[8px] font-mono text-black/40 dark:text-acid-yellow/40 leading-none">
                {isPlaying ? "STATE: SAMPLING" : "STATE: IDLE SINE WAVE"}
              </div>
            </div>
          </div>

          {/* Trigger Playback Actions */}
          <div className="flex items-center gap-3 pt-2">
            {!isPlaying ? (
              <button
                onClick={triggerPlay}
                className="flex-1 py-3 px-5 border-2 border-black dark:border-acid-yellow bg-black text-acid-yellow dark:bg-acid-yellow dark:text-black font-display font-bold text-sm tracking-widest flex items-center justify-center space-x-2 transition-transform hover:scale-[1.01] active:translate-y-0.5 rounded shadow-[3px_3px_0px_rgba(0,0,0,0.15)] cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>START BEAT SYSTEM</span>
              </button>
            ) : (
              <button
                onClick={triggerStop}
                className="flex-1 py-3 px-5 border-2 border-red-500 bg-red-500 text-white font-display font-medium text-sm tracking-widest flex items-center justify-center space-x-2 transition-transform hover:bg-red-650 rounded shadow-[3px_3px_0px_rgba(0,0,0,0.15)] cursor-pointer hover:scale-[1.01]"
              >
                <Square className="w-4 h-4 fill-current" />
                <span>STOP SIGNAL LOOP</span>
              </button>
            )}
          </div>

        </div>

      </div>

      {/* Decorative barcode & warning text */}
      <div className="mt-6 border-t-2 border-dashed border-black/20 dark:border-white/10 pt-4 flex flex-col sm:flex-row sm:items-center justify-between text-[9px] font-mono text-black/50 dark:text-white/30 space-y-2 sm:space-y-0">
        <p className="max-w-md">
          WARNING: SYSTEM CONTAINS RICH ANALOG BASE SINE ENVELOPES. ENGAGING THE STEP TRIGGER GENERARES HIGH VOLTAGE HARMONIC OSCILLATIONS. SUITABLE FOR HEADPHONES.
        </p>
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <div>S-SYSTEM-REG: #386BAB9D</div>
            <div>STREET DECK 1200</div>
          </div>
          <div className="bg-black dark:bg-white text-acid-yellow h-6 w-16 flex items-center justify-between px-1 tracking-tighter">
            |||||||||| ||||
          </div>
        </div>
      </div>
    </div>
  );
}
