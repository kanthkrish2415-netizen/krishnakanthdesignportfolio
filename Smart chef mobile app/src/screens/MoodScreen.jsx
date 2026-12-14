import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Flame, Leaf, Sparkles, X } from 'lucide-react';
import { bottomSheetTransition, EASE_SMOOTH } from '../lib/motion';

const MOOD_CARDS = [
  {
    id: 'comfort',
    title: 'Cozy & Warm',
    subtitle: 'Rich, comforting bowls',
    icon: Coffee,
    dot: 'bg-[#F97316]',
  },
  {
    id: 'quick',
    title: 'Quick & Light',
    subtitle: 'Fresh & under 20 min',
    icon: Leaf,
    dot: 'bg-[#16A34A]',
  },
  {
    id: 'spicy',
    title: 'Spicy Craving',
    subtitle: 'Bold heat & aromatics',
    icon: Flame,
    dot: 'bg-[#EF4444]',
  },
  {
    id: 'healthy',
    title: "Chef's Special",
    subtitle: 'Elevated gourmet plates',
    icon: Sparkles,
    dot: 'bg-[#D97706]',
  },
];

export default function MoodScreen({ selectedMood, onSelectMood, onContinue, onBack }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2, ease: EASE_SMOOTH } }}
      onClick={onBack}
      className="absolute inset-0 z-40 bg-[#1F1814]/35 backdrop-blur-[5px] flex items-end"
    >
      <motion.div
        {...bottomSheetTransition}
        onClick={(e) => e.stopPropagation()}
        className="w-full bg-[#FCF8F3]/95 backdrop-blur-xl rounded-t-[28px] px-5 pt-3 pb-6 shadow-[0_-12px_40px_rgba(28,25,23,0.18)]"
      >
        {/* Drag Handle */}
        <div className="w-10 h-1 rounded-full bg-[#D6D3D1] mx-auto mb-4" />

        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="pr-4">
            <h2 className="font-display text-xl font-extrabold text-[#1C1917] leading-tight">
              Set your culinary mood
            </h2>
            <p className="text-xs text-[#57534E] mt-1 leading-relaxed">
              The ambiance and recipe highlights adapt to how you feel.
            </p>
          </div>
          <button
            type="button"
            onClick={onBack}
            aria-label="Close mood sheet"
            className="w-8 h-8 rounded-full bg-[#EFE8DC] text-[#57534E] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        {/* 2x2 Mood Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {MOOD_CARDS.map((card) => {
            const Icon = card.icon;
            const isSelected = selectedMood === card.id;

            return (
              <motion.button
                key={card.id}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  onSelectMood(card.id);
                  onContinue();
                }}
                aria-pressed={isSelected}
                className={`p-3.5 rounded-2xl text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#FFF0E5] ring-2 ring-[#F97316]'
                    : 'bg-[#F3ECE2]/90 active:bg-[#EBE1D1]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isSelected ? 'text-[#F97316]' : 'text-[#57534E]'
                    }`}
                    strokeWidth={2}
                  />
                  <span className={`w-3.5 h-3.5 rounded-full ${card.dot}`} />
                </div>
                <p className="font-display text-sm font-bold text-[#1C1917] leading-snug">
                  {card.title}
                </p>
                <p className="text-[11px] text-[#57534E] mt-0.5 leading-snug">
                  {card.subtitle}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Reset Mood Filter */}
        <button
          type="button"
          onClick={() => {
            onSelectMood(null);
            onContinue();
          }}
          className="w-full h-11 rounded-xl bg-[#EFE8DC] text-xs font-semibold text-[#57534E] active:bg-[#E5DCCD] transition-colors cursor-pointer"
        >
          Reset Mood Filter
        </button>
      </motion.div>
    </motion.div>
  );
}
