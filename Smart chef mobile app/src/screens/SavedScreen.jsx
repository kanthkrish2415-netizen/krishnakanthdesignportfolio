import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Bookmark } from 'lucide-react';
import { RECIPES } from '../data/recipes';
import { Button, RecipeCard } from '../components/ui';
import { screenTransition } from '../lib/motion';

export default function SavedScreen({ savedIds, onToggleSave, onSelectRecipe, onExplore, onBack }) {
  const savedRecipes = RECIPES.filter((r) => savedIds.includes(r.id));

  return (
    <motion.div
      {...screenTransition}
      className="h-full w-full smart-chef-ambient overflow-y-auto no-scrollbar px-5 pt-4 pb-6 space-y-5"
    >
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="w-9 h-9 rounded-full bg-[#F6EFE4] text-[#1C1917] flex items-center justify-center shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2} />
        </button>
        <div>
          <h1 className="font-display text-[22px] font-extrabold text-[#1C1917] leading-tight">
            Saved Recipes
          </h1>
          <p className="text-xs text-[#57534E] mt-1">
            Your personal cookbook for quick weeknight access.
          </p>
        </div>
      </div>

      {savedRecipes.length > 0 ? (
        <div className="space-y-4">
          {savedRecipes.map((recipe, idx) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              index={idx}
              isSaved={true}
              onToggleSave={onToggleSave}
              onSelect={onSelectRecipe}
            />
          ))}
        </div>
      ) : (
        <div className="bg-[#F6EFE4] rounded-2xl p-8 text-center mt-8">
          <div className="w-12 h-12 rounded-2xl bg-white text-[#F97316] flex items-center justify-center mx-auto mb-3">
            <Bookmark className="w-5 h-5" strokeWidth={2} />
          </div>
          <h2 className="font-display text-base font-bold text-[#1C1917]">
            No saved recipes yet
          </h2>
          <p className="text-xs text-[#57534E] mt-1 mb-5">
            Tap the bookmark icon on any recipe to save it here.
          </p>
          <Button variant="primary" size="sm" onClick={onExplore}>
            Explore Recipes
          </Button>
        </div>
      )}
    </motion.div>
  );
}
