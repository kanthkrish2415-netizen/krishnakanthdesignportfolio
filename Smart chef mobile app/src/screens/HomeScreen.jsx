import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { MOODS, RECIPES } from '../data/recipes';
import { Chip, RecipeCard, SearchInput } from '../components/ui';
import { screenTransition } from '../lib/motion';

const FILTERS = ['All', 'Under 20 min', 'Indian', 'Mediterranean', 'Italian', 'Asian'];

export default function HomeScreen({
  selectedMood,
  onChangeMoodClick,
  onOpenFridge,
  onSelectRecipe,
  savedIds,
  onToggleSave,
}) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const currentMoodObj = MOODS.find((m) => m.id === selectedMood);

  const filteredRecipes = useMemo(() => {
    return RECIPES.filter((r) => {
      const matchesMood = !selectedMood || r.moods.includes(selectedMood);
      const matchesSearch =
        !search.trim() ||
        r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.cuisine.toLowerCase().includes(search.toLowerCase());
      const matchesFilter =
        activeFilter === 'All' ||
        (activeFilter === 'Under 20 min' ? r.time <= 20 : r.cuisine === activeFilter);

      return matchesMood && matchesSearch && matchesFilter;
    });
  }, [selectedMood, search, activeFilter]);

  return (
    <motion.div
      {...screenTransition}
      className="h-full w-full smart-chef-ambient overflow-y-auto no-scrollbar px-5 pt-4 pb-6 space-y-5"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-[#57534E]">Good evening, Chef</p>
          <h1 className="font-display text-[22px] font-extrabold text-[#1C1917] leading-tight">
            What’s cooking?
          </h1>
        </div>
        <button
          type="button"
          onClick={onChangeMoodClick}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-[#FFF0E5] text-[#F97316] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
          <span>{currentMoodObj ? currentMoodObj.label : 'Set Mood'}</span>
        </button>
      </div>

      {/* Search */}
      <SearchInput
        value={search}
        onChange={setSearch}
        onClear={() => setSearch('')}
        placeholder="Search recipes or cuisines..."
      />

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-5 px-5">
        {FILTERS.map((filter) => (
          <Chip
            key={filter}
            label={filter}
            selected={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          />
        ))}
      </div>

      {/* Recipe Feed */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-[#1C1917]">
            {currentMoodObj ? `${currentMoodObj.label} Picks` : 'Recommended for You'}
          </h2>
          <span className="text-xs font-medium text-[#57534E]">
            {filteredRecipes.length} {filteredRecipes.length === 1 ? 'recipe' : 'recipes'}
          </span>
        </div>

        {filteredRecipes.length > 0 ? (
          <div className="space-y-4">
            {filteredRecipes.map((recipe, idx) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                index={idx}
                isSaved={savedIds.includes(recipe.id)}
                onToggleSave={onToggleSave}
                onSelect={onSelectRecipe}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#F6EFE4] rounded-2xl p-6 text-center">
            <p className="font-display text-base font-bold text-[#1C1917]">
              No exact matches found
            </p>
            <p className="text-xs text-[#57534E] mt-1 mb-4">
              Try clearing your filter or switching your mood.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setActiveFilter('All');
              }}
              className="text-sm font-semibold text-[#F97316] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
