/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { APPAREL_LOOKBOOK } from "../data";
import { ApparelItem } from "../types";
import { Shirt, ShoppingBag, Check, Heart, HelpCircle, Sparkles } from "lucide-react";

interface LookbookProps {
  darkMode: boolean;
}

export default function Lookbook({ darkMode }: LookbookProps) {
  const [equippedIds, setEquippedIds] = useState<string[]>(["look-2"]); // Start with yellow headphones pre-equipped!
  const [selectedSizes, setSelectedSizes] = useState<{ [itemId: string]: string }>({
    "look-1": "L",
    "look-3": "M (35-40)"
  });

  const toggleEquip = (itemId: string) => {
    if (equippedIds.includes(itemId)) {
      setEquippedIds(equippedIds.filter(id => id !== itemId));
    } else {
      setEquippedIds([...equippedIds, itemId]);
    }
  };

  const handleSizeChange = (itemId: string, size: string) => {
    setSelectedSizes({
      ...selectedSizes,
      [itemId]: size
    });
  };

  const totalValue = APPAREL_LOOKBOOK
    .filter(item => equippedIds.includes(item.id))
    .reduce((sum, item) => sum + item.price, 0);

  return (
    <div id="streetwear" className="border-2 border-black dark:border-acid-yellow bg-white dark:bg-charcoal-gray p-4 md:p-6 rounded-sm shadow-[4px_4px_0px_#000000] dark:shadow-[4px_4px_0px_var(--color-acid-yellow)] transition-colors duration-300">
      
      {/* Block Header */}
      <div className="border-b-2 border-black dark:border-acid-yellow/30 pb-4 mb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="p-1 px-2 text-[9px] font-mono bg-black text-acid-yellow dark:bg-acid-yellow dark:text-black font-bold uppercase tracking-widest">
            Aesthetic Store Showcase
          </span>
          <h2 className="text-xl md:text-2xl font-display font-bold text-black dark:text-white mt-1 uppercase tracking-tight flex items-center">
            Underground Lookbook <Shirt className="w-5 h-5 ml-1.5 text-acid-yellow" />
          </h2>
        </div>

        {/* Dynamic Outfitter Status panel */}
        <div className="bg-black text-acid-yellow dark:bg-acid-yellow dark:text-black p-2.5 px-4 rounded-sm flex items-center justify-between md:justify-end space-x-6">
          <div className="font-mono text-[9px] leading-tight">
            <div>TOKYO STASH STACK:</div>
            <div className="font-bold text-xs text-white dark:text-black">{equippedIds.length} ITEMS EQUIPPED</div>
          </div>
          <div className="font-mono text-[9px] leading-tight border-l border-white/20 dark:border-black/20 pl-6">
            <div>ESTIMATED STRETCH:</div>
            <div className="font-bold text-xs text-white dark:text-black">${totalValue}.00 USD</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        
        {/* Lookbook apparel grid items */}
        <div className="xl:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {APPAREL_LOOKBOOK.map((item) => {
            const isEquipped = equippedIds.includes(item.id);
            const chosenSize = selectedSizes[item.id] || item.sizes[0];

            return (
              <div
                key={item.id}
                className={`border-2 rounded transition-all duration-300 flex flex-col relative overflow-hidden bg-black/[0.02] dark:bg-white/[0.02] ${
                  isEquipped
                    ? "border-black dark:border-acid-yellow shadow-[3px_3px_0px_#000000] dark:shadow-[3px_3px_0px_var(--color-acid-yellow)] scale-[0.99]"
                    : "border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/20"
                }`}
              >
                {/* Visual Accent Badge */}
                <span className="absolute top-2 right-2 p-1 px-2 text-[8px] font-mono rounded bg-black text-white font-bold leading-none uppercase z-10">
                  {item.category}
                </span>

                <div className="p-4 flex-1 space-y-3">
                  <div>
                    <h3 className="text-base font-display font-black text-black dark:text-white uppercase leading-tight tracking-tight">
                      {item.name}
                    </h3>
                    <p className="text-[10px] font-mono text-black/50 dark:text-acid-yellow/60 font-bold mt-0.5 uppercase">
                      {item.japaneseName}
                    </p>
                  </div>

                  <p className="text-xs text-black/75 dark:text-white/70 font-mono leading-relaxed h-[62px] overflow-hidden">
                    {item.description}
                  </p>

                  <div className="border-t border-dashed border-black/10 dark:border-white/10 pt-3 space-y-2.5">
                    {/* Sizes Selection */}
                    <div className="flex items-center space-x-2 text-[9px] font-mono">
                      <span className="text-black/40 dark:text-white/40 uppercase">Select Size:</span>
                      <div className="flex flex-wrap gap-1">
                        {item.sizes.map((sz) => (
                          <button
                            key={sz}
                            onClick={() => handleSizeChange(item.id, sz)}
                            className={`p-1 px-2 border rounded-sm text-[8px] tracking-tight font-bold transition-all ${
                              chosenSize === sz
                                ? "bg-black text-acid-yellow border-black dark:bg-acid-yellow dark:text-black dark:border-acid-yellow"
                                : "border-black/15 dark:border-white/10 text-black dark:text-white hover:bg-black/5"
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-black/40 dark:text-white/40 uppercase">Original Price:</span>
                      <span className="text-sm font-black text-black dark:text-white">${item.price}.00 USD</span>
                    </div>
                  </div>
                </div>

                {/* Equip Button Trigger bottom banner */}
                <button
                  onClick={() => toggleEquip(item.id)}
                  className={`w-full py-2.5 font-mono text-[10px] font-bold tracking-wider uppercase border-t flex items-center justify-center space-x-2 transition-colors cursor-pointer ${
                    isEquipped
                      ? "bg-emerald-50 text-emerald-800 border-black dark:bg-emerald-900/10 dark:text-emerald-400 dark:border-acid-yellow"
                      : "bg-black text-acid-yellow border-black dark:bg-[#151617] dark:text-white dark:border-white/10"
                  }`}
                >
                  {isEquipped ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>EQUIPPED IN LOOKBOOK</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>ADD/EQUIP TO STASH</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Modular Avatar Wardrobe Outfit Review Stash panel */}
        <div className="xl:col-span-4 space-y-4">
          <div className="border-2 border-black dark:border-acid-yellow/40 p-4 rounded bg-black/[0.02] dark:bg-white/[0.02] outline-dashed outline-1 outline-offset-2 outline-black/10">
            <h3 className="text-xs font-mono font-bold text-black dark:text-acid-yellow uppercase flex items-center mb-3">
              <ShoppingBag className="w-4 h-4 mr-1.5" /> Closet Generator
            </h3>

            {equippedIds.length === 0 ? (
              <div className="text-center py-8">
                <span className="text-[10px] font-mono text-black/40 dark:text-white/45 block">
                  CLOSET EMPTY. SELECT ITEMS ON THE LEFT TO EQUIP THE URBAN LOOKBOOK MODEL.
                </span>
              </div>
            ) : (
              <div className="space-y-2">
                {APPAREL_LOOKBOOK
                  .filter(item => equippedIds.includes(item.id))
                  .map((item) => {
                    const size = selectedSizes[item.id] || item.sizes[0];
                    return (
                      <div
                        key={item.id}
                        className="p-2 border border-black/15 dark:border-white/10 rounded-sm bg-white dark:bg-charcoal-gray flex justify-between items-center text-xs font-mono"
                      >
                        <div className="truncate pr-4">
                          <div className="font-bold text-black dark:text-white truncate uppercase select-none leading-normal">
                            {item.name.replace("Streetwear ", "").replace("Yellow ", "")}
                          </div>
                          <span className="text-[9px] text-black/50 dark:text-acid-yellow/60 font-bold uppercase block leading-none mt-0.5">
                            SIZE: {size}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 shrink-0">
                          <span className="font-bold text-black dark:text-white">${item.price}</span>
                          <button
                            onClick={() => toggleEquip(item.id)}
                            className="p-1 hover:text-red-500 transition-colors text-black/30 dark:text-white/30 font-bold"
                            title="Remove"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    );
                  })}

                <div className="border-t border-dashed border-black/20 dark:border-white/20 pt-3 mt-4 space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-black/60 dark:text-white/40">OUTFIT TOTAL:</span>
                    <span className="font-black text-black dark:text-white text-base">${totalValue}.00 USD</span>
                  </div>

                  <div className="p-2 px-3 bg-acid-yellow/10 dark:bg-acid-yellow/5 border border-acid-yellow/20 rounded flex items-start space-x-2 text-[10px] font-mono text-black dark:text-acid-yellow">
                    <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <p className="leading-tight">
                      This outfit set fully matches the Tokyo Subculture Streetwear lookbook illustrated draft. Feel free to collect.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
