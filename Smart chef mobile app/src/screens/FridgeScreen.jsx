import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Refrigerator, RotateCcw } from 'lucide-react';
import { FRIDGE_STAPLES, RECIPES } from '../data/recipes';
import { Chip, RecipeCard } from '../components/ui';
import { screenTransition } from '../lib/motion';

export default function FridgeScreen({
  fridgeItems,
  onToggleFridgeItem,
  onClearFridge,
  onSelectRecipe,
  savedIds,
  onToggleSave,
  onBack,
}) {
  const matchedRecipes = useMemo(() => {
    const normalizedFridge = fridgeItems.map((i) => i.toLowerCase());

    return RECIPES.map((recipe) => {
      const total = recipe.ingredients.length;
      const have = recipe.ingredients.filter((ing) =>
        normalizedFridge.some((f) => ing.name.toLowerCase().includes(f))
      ).length;
      return {
        recipe,
        matchInfo: { have, total, missing: total - have },
      };
    }).sort((a, b) => b.matchInfo.have - a.matchInfo.have);
  }, [fridgeItems]);

  return (
    <motion.div
      {...screenTransition}
      className="h-full w-full bg-[#FFFBF5] overflow-y-auto no-scrollbar px-5 pt-4 pb-6 space-y-5"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="w-9 h-9 rounded-full bg-[#F6EFE4] text-[#1C1917] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          </button>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] bg-[#ECFDF3] px-3 py-1 rounded-full">
            <Refrigerator className="w-3.5 h-3.5" strokeWidth={2} />
            Fridge Assistant
          </span>

          {fridgeItems.length > 0 ? (
            <button
              type="button"
              onClick={onClearFridge}
              aria-label="Clear selected ingredients"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#57534E] h-9 px-3 rounded-full bg-[#F6EFE4] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={2} />
              Clear
            </button>
          ) : (
            <div className="w-9" />
          )}
        </div>

        <div>
          <h1 className="font-display text-[22px] font-extrabold text-[#1C1917] leading-tight">
            What’s in your kitchen?
          </h1>
          <p className="text-xs text-[#57534E] mt-1">
            Tap ingredients you have—recipes update in real time.
          </p>
        </div>
      </div>

      {/* Ingredient Chips */}
      <div className="flex flex-wrap gap-2">
        {FRIDGE_STAPLES.map((item) => (
          <Chip
            key={item}
            label={item}
            selected={fridgeItems.includes(item)}
            onClick={() => onToggleFridgeItem(item)}
          />
        ))}
      </div>

      {/* Matched Recipes */}
      <div className="space-y-4 pt-1">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-[#1C1917]">
            Best Matches
          </h2>
          <span className="text-xs font-medium text-[#57534E]">
            {fridgeItems.length} selected
          </span>
        </div>

        <div className="space-y-4">
          {matchedRecipes.map(({ recipe, matchInfo }, idx) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              index={idx}
              matchInfo={fridgeItems.length > 0 ? matchInfo : null}
              isSaved={savedIds.includes(recipe.id)}
              onToggleSave={onToggleSave}
              onSelect={onSelectRecipe}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
