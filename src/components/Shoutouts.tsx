/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { MessageSquare, Send, ThumbsUp, Star, Gift, User2 } from "lucide-react";
import { RadioReview } from "../types";
import { INITIAL_REVIEWS } from "../data";

export default function Shoutouts() {
  const [reviews, setReviews] = useState<RadioReview[]>(INITIAL_REVIEWS);
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [stars, setStars] = useState(5);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;

    const newReview: RadioReview = {
      id: "user-rev-" + Date.now(),
      author: author.trim(),
      text: text.trim(),
      stars: stars,
      timestamp: "Just now"
    };

    setReviews([newReview, ...reviews]);
    setAuthor("");
    setText("");
    setStars(5);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <div id="shout-box" className="border-2 border-black dark:border-acid-yellow bg-white dark:bg-charcoal-gray p-4 md:p-6 rounded-sm shadow-[4px_4px_0px_#000000] dark:shadow-[4px_4px_0px_var(--color-acid-yellow)] transition-colors duration-300">
      
      {/* Box Header */}
      <div className="border-b-2 border-black dark:border-acid-yellow/30 pb-4 mb-5">
        <span className="p-1 px-2 text-[9px] font-mono bg-black text-acid-yellow dark:bg-acid-yellow dark:text-black font-bold uppercase tracking-widest">
          COMMUNITY FEEDBACK CHANNEL
        </span>
        <h2 className="text-xl md:text-2xl font-display font-bold text-black dark:text-white mt-1 uppercase tracking-tight flex items-center">
          Terminal Shout Box <MessageSquare className="w-5 h-5 ml-2 text-acid-yellow" />
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Shout input form block */}
        <div className="lg:col-span-5 bg-black/[0.02] dark:bg-white/[0.01] p-4 border border-black/10 dark:border-white/10 rounded-sm">
          <h3 className="text-xs font-mono font-bold text-black dark:text-acid-yellow uppercase flex items-center mb-3">
            <Send className="w-4 h-4 mr-1.5" /> Broadcast Shoutout
          </h3>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-black/50 dark:text-white/40 block mb-1">
                HANDLE / NAME *
              </label>
              <div className="relative">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-mono text-black/40 dark:text-white/40">
                  @
                </span>
                <input
                  type="text"
                  required
                  maxLength={18}
                  placeholder="e.g. cyber_samurai"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
                  className="w-full pl-6 p-2 bg-white dark:bg-[#121314] border-2 border-black dark:border-white/10 dark:text-white rounded font-mono text-xs focus:outline-none focus:border-acid-yellow"
                />
              </div>
            </div>

            <div>
              <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-black/50 dark:text-white/40 block mb-1">
                SHOUT MESSAGE (MAX 140 CHARS) *
              </label>
              <textarea
                required
                maxLength={140}
                rows={3}
                placeholder="What do you think of Shibuya Shift beats?"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full p-2 bg-white dark:bg-[#121314] border-2 border-black dark:border-white/10 dark:text-white rounded font-mono text-xs focus:outline-none focus:border-acid-yellow resize-none"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-black/50 dark:text-white/40 block">
                INTENSITY RATING
              </label>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((starIdx) => (
                  <button
                    key={starIdx}
                    type="button"
                    onClick={() => setStars(starIdx)}
                    className="p-1 cursor-pointer hover:scale-110 transition-transform"
                    aria-label={`Rate ${starIdx} status`}
                  >
                    <Star
                      className={`w-4 h-4 ${
                        starIdx <= stars
                          ? "fill-acid-yellow text-acid-yellow"
                          : "text-black/25 dark:text-white/20"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-black text-acid-yellow border-2 border-black dark:bg-acid-yellow dark:text-black dark:border-acid-yellow font-display font-bold text-xs tracking-wider rounded shadow-sm hover:scale-[1.01] transition-transform cursor-pointer"
            >
              {success ? "TRANSMITTING SIGNAL..." : "BROADCAST SIGNAL"}
            </button>
          </form>
        </div>

        {/* Real-time shout list column */}
        <div className="lg:col-span-7 space-y-3 max-h-[352px] overflow-y-auto pr-1">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-3.5 border-2 border-black/10 dark:border-white/10 rounded-sm bg-[#fafafa] dark:bg-charcoal-dark transition-colors hover:border-black/30 dark:hover:border-acid-yellow/20 relative group"
            >
              {/* Dynamic decorative time banner */}
              <span className="absolute top-3.5 right-3.5 text-[8px] font-mono text-black/40 dark:text-white/30 font-bold">
                {rev.timestamp}
              </span>

              <div className="flex items-center space-x-2">
                <div className="p-1 px-2 bg-black text-white dark:bg-white/10 dark:text-acid-yellow rounded-full font-mono text-[9px] font-bold">
                  @{rev.author}
                </div>
                
                {/* Visual stars count representing intensity */}
                <div className="flex items-center">
                  {Array.from({ length: rev.stars }).map((_, idx) => (
                    <Star key={idx} className="w-3 h-3 fill-acid-yellow text-acid-yellow" />
                  ))}
                </div>
              </div>

              <p className="text-xs font-mono text-black/85 dark:text-white/85 mt-2 leading-relaxed">
                {rev.text}
              </p>

              {/* Action decoration */}
              <div className="mt-3 pt-2.5 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-[9px] font-mono text-black/40 dark:text-white/30 font-bold">
                <span>SIGNAL STATION ID: #CR-SHOUT</span>
                <button className="flex items-center space-x-1 hover:text-black dark:hover:text-acid-yellow transition-colors cursor-pointer">
                  <ThumbsUp className="w-3 h-3" /> <span>UPVOTE</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
