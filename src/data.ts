/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Track, ApparelItem, RadioReview } from "./types";

export const JAPANESE_TRACKS: Track[] = [
  {
    id: "track-1",
    title: "SHIBUYA SHIFT",
    japaneseTitle: "渋谷シフト",
    bpm: 85,
    genre: "Lo-Fi Industrial",
    description: "Deep heavy kick base mixed with dark ambient pads and synthesized hi-hats. Chill but high attitude.",
    notes: [
      { frequency: 110, time: 0, type: "sawtooth", duration: 0.15 },
      { frequency: 165, time: 0.5, type: "triangle", duration: 0.2 },
      { frequency: 220, time: 1.0, type: "sawtooth", duration: 0.15 },
      { frequency: 110, time: 1.5, type: "square", duration: 0.3 }
    ]
  },
  {
    id: "track-2",
    title: "NEON GEISHA",
    japaneseTitle: "ネオン芸者",
    bpm: 110,
    genre: "Glitch wave / Cyberpunk",
    description: "Fast-paced synth bleeps and rhythmic frequency sweeps designed for night walks under Tokyo billboard lights.",
    notes: [
      { frequency: 330, time: 0, type: "sine", duration: 0.1 },
      { frequency: 440, time: 0.25, type: "sine", duration: 0.1 },
      { frequency: 330, time: 0.5, type: "sawtooth", duration: 0.2 },
      { frequency: 554, time: 0.75, type: "sine", duration: 0.1 }
    ]
  },
  {
    id: "track-3",
    title: "HARAJUKU CHROME",
    japaneseTitle: "原宿クローム",
    bpm: 78,
    genre: "Vinyl Drift / Lo-Fi Beats",
    description: "Relaxed hip hop rhythm with dirty digital noise layers and warm classic square-wave chord triggers.",
    notes: [
      { frequency: 147, time: 0, type: "triangle", duration: 0.4 },
      { frequency: 294, time: 0.6, type: "sine", duration: 0.2 },
      { frequency: 220, time: 1.2, type: "square", duration: 0.3 },
      { frequency: 196, time: 1.8, type: "sine", duration: 0.4 }
    ]
  }
];

export const APPAREL_LOOKBOOK: ApparelItem[] = [
  {
    id: "look-1",
    name: "Swank Overdrive Oversized Hoodie",
    japaneseName: "「スワンク」極太パーカー",
    category: "Hoodies",
    price: 89,
    imageAlt: "Heavyweight premium cotton pullover with high-impact screenprint graphics and raw edge hemlines.",
    description: "Slightly oversized drop-shoulder fit in mineral-washed black, carrying direct high-contrast screenglitch Katakana patterns.",
    accentColor: "#f7e018",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "look-2",
    name: "Yellow Streetwear Sound Monitor DJ-1",
    japaneseName: "イエローモニター・ヘッドフォン",
    category: "Headphones",
    price: 149,
    imageAlt: "Heavy bass custom tuned streetwear headset with bold yellow housing, coiled yellow wires, and matte-black structural metal.",
    description: "The exact statement-making hardware seen on our model. Custom-wound 45mm drivers, heavy physical volume dials, and thick noise-isolating memory foam cushions.",
    accentColor: "#f7e018",
    sizes: ["ONE SIZE"]
  },
  {
    id: "look-3",
    name: "Triple-Stripe Acid Knit Knee Socks",
    japaneseName: "3ストライプ・アシッドソックス",
    category: "Footwear",
    price: 19,
    imageAlt: "Bright high-vis yellow long socks with ribbed bands and pristine vintage stripe highlights.",
    description: "Durable cotton-stretch athletic socks. High elasticity ribbed design with double-layered sweat protection, and authentic skate-punk aesthetics.",
    accentColor: "#ffffff",
    sizes: ["M (35-40)", "L (41-45)"]
  },
  {
    id: "look-4",
    name: "Tokyo Underground Modular Messenger Bag",
    japaneseName: "東京アンダーグラウンド・メッセンジャー",
    category: "Accessories",
    price: 65,
    imageAlt: "Heavy canvas tactical utility pack with modular nylon straps, metal buckles, and barcode custom branding sticker placement.",
    description: "Water-resistant techwear bag featuring high-grade alloy buckles, fast-release cord pulls, and velcro panels for custom sound-stickers.",
    accentColor: "#f7e018",
    sizes: ["ONE SIZE"]
  }
];

export const INITIAL_REVIEWS: RadioReview[] = [
  {
    id: "rev-1",
    author: "Kaito S.",
    text: "The synthesizer works beautifully in the browser. Lowpass filter cutoff on Shibuya Shift is absolutely filthy!",
    stars: 5,
    timestamp: "2 mins ago"
  },
  {
    id: "rev-2",
    author: "Mina_Cyber",
    text: "Generated my customized Katakana poster name sticker and downloaded it instantly. Perfect desktop wallpaper, the vintage print distortion feels very authentic.",
    stars: 5,
    timestamp: "12 mins ago"
  },
  {
    id: "rev-3",
    author: "Zane_0X",
    text: "Incredible responsive design. The yellow and black grunge layout looks crisp on my pixel display. The dark mode transformation turns the acid punk into a dark cyber wonderland.",
    stars: 5,
    timestamp: "1 hour ago"
  }
];

// Simple helper to transcribe English phonetic strings to Katakana for the poster builder
export function transcribeToKatakana(input: string): string {
  const normalized = input.trim().toUpperCase();
  if (!normalized) return "トウキョウ"; // Default: Tokyo
  
  // Basic Katakana matching for common sounds
  const lookup: { [key: string]: string } = {
    "A": "ア", "B": "ブ", "C": "シ", "D": "デ", "E": "エ",
    "F": "フ", "G": "ジ", "H": "ハ", "I": "イ", "J": "ジ",
    "K": "カ", "L": "ル", "M": "マ", "N": "ン", "O": "オ",
    "P": "プ", "Q": "ク", "R": "ラ", "S": "ス", "T": "ト",
    "U": "ウ", "V": "ブ", "W": "ウ", "X": "エ", "Y": "ヤ",
    "Z": "ゼ",
    // Common words
    "TOKYO": "トウキョウ",
    "SWANK": "スワンク",
    "PUNK": "パンク",
    "SOUND": "サウンド",
    "FODAY": "フォーデイ",
    "GEMINI": "ジェミニ",
    "LOFI": "ローファイ"
  };

  // If a full custom term matches exactly
  if (lookup[normalized]) return lookup[normalized];

  // Otherwise transcribe sound syllable approximations
  let result = "";
  let i = 0;
  while (i < normalized.length) {
    const char = normalized[i];
    const nextChar = normalized[i + 1] || "";
    const pair = char + nextChar;

    if (lookup[pair]) {
      result += lookup[pair];
      i += 2;
    } else if (lookup[char]) {
      result += lookup[char];
      i += 1;
    } else {
      result += "・";
      i += 1;
    }
  }

  // Cap length to prevent overflowing the sticker
  return result.substring(0, 8);
}
