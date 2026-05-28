/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Track {
  id: string;
  title: string;
  japaneseTitle: string;
  bpm: number;
  genre: string;
  description: string;
  notes: Array<{
    frequency: number;
    time: number;
    type: OscillatorType;
    duration: number;
  }>;
}

export interface PosterConfig {
  name: string;
  japaneseLabel: string;
  mood: "acid_yellow" | "neon_pink" | "midnight_cyan" | "cyberpunk_red";
  slogan: string;
  badgeText: string;
  hasScanlines: boolean;
  hasNoise: boolean;
  scaleFactor: number;
}

export interface ApparelItem {
  id: string;
  name: string;
  japaneseName: string;
  category: "Hoodies" | "Headphones" | "Footwear" | "Accessories";
  price: number;
  imageAlt: string;
  description: string;
  accentColor: string;
  sizes: string[];
}

export interface RadioReview {
  id: string;
  author: string;
  text: string;
  stars: number;
  timestamp: string;
}
