import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Bookmark,
  Clock,
  Flame,
  Play,
  ShoppingBag,
  Zap,
} from 'lucide-react';
import { Button, ChecklistItem, QuantityStepper } from '../components/ui';
import { screenTransition } from '../lib/motion';

export default function RecipeDetailScreen({
  recipe,
  servings,
  onChangeServings,
  checkedIngredients,
  onToggleIngredient,
  isSaved,
  onToggleSave,
  onBack,
  onStartCooking,
  onOpenZepto,
}) {
  const scale = servings / recipe.baseServings;

  const scaledIngredients = recipe.ingredients.map((ing) => {
    const raw = ing.amount * scale;
    const formatted = Number.isInteger(raw) ? raw : Number(raw.toFixed(1));
    return { ...ing, scaledAmount: formatted };
  });

  const missingIngredients = scaledIngredients.filter(
    (ing) => !checkedIngredients.includes(ing.id)
  );
  const missingTotal = missingIngredients.reduce((sum, ing) => sum + ing.price, 0);

  return (
    <motion.div
      {...screenTransition}
      className="h-full w-full bg-[#FFFBF5] flex flex-col relative"
    >
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-36">
        {/* Hero Image */}
        <div className="relative aspect-[4/3] w-full bg-[#F6EFE4]">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 top-0 p-4 flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="w-10 h-10 rounded-full bg-[#FFFBF5]/95 text-[#1C1917] flex items-center justify-center shadow-sm hover:bg-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => onToggleSave(recipe.id)}
              aria-label={isSaved ? 'Remove from saved' : 'Save recipe'}
              className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#F97316] text-white'
                  : 'bg-[#FFFBF5]/95 text-[#1C1917] hover:bg-white'
              }`}
            >
              <Bookmark className="w-4 h-4" strokeWidth={2} fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-5 pt-5 space-y-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#57534E] mb-1.5">
              <span className="text-[#F97316] font-semibold">{recipe.cuisine}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" strokeWidth={2} />
                {recipe.time} min
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" strokeWidth={2} />
                {recipe.calories} kcal
              </span>
            </div>
            <h1 className="font-display text-2xl font-extrabold text-[#1C1917] leading-tight">
              {recipe.title}
            </h1>
            <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
              {recipe.description}
            </p>
          </div>

          {/* Smart Servings */}
          <QuantityStepper
            value={servings}
            onChange={onChangeServings}
            label="Smart Servings (auto-scales quantities)"
          />

          {/* Ingredient Checklist */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[#1C1917]">
                Ingredients Checklist
              </h2>
              <span className="text-xs font-medium text-[#57534E]">
                Tick what you have
              </span>
            </div>

            <div className="space-y-2">
              {scaledIngredients.map((ing) => (
                <ChecklistItem
                  key={ing.id}
                  name={ing.name}
                  quantity={ing.scaledAmount}
                  unit={ing.unit}
                  price={ing.price}
                  checked={checkedIngredients.includes(ing.id)}
                  onToggle={() => onToggleIngredient(ing.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="absolute inset-x-0 bottom-0 bg-[#FFFBF5] border-t border-[#EBE1D1] px-5 py-3.5 space-y-2.5">
        {missingIngredients.length > 0 && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onOpenZepto(missingIngredients)}
            className="w-full h-12 px-4 rounded-xl bg-[#6D28D9] active:bg-[#5B21B6] text-white flex items-center justify-between text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Zap className="w-4 h-4 fill-current text-[#FDE047]" strokeWidth={2} />
              <span>Order {missingIngredients.length} missing • Zepto 10m</span>
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white/15 px-2.5 py-1 rounded-lg text-xs font-bold">
              ₹{missingTotal}
              <ShoppingBag className="w-3.5 h-3.5" strokeWidth={2} />
            </span>
          </motion.button>
        )}

        <Button
          variant="primary"
          size="lg"
          className="w-full"
          icon={Play}
          onClick={onStartCooking}
        >
          Start Cooking ({recipe.steps.length} steps)
        </Button>
      </div>
    </motion.div>
  );
}
