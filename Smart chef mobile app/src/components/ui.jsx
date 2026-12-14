import React from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Flame,
  Check,
  Minus,
  Plus,
  Search,
  X,
  Bookmark,
  ChefHat,
  Refrigerator,
  Compass,
  ShoppingBag,
} from 'lucide-react';
import { EASE_SMOOTH } from '../lib/motion';

/**
 * Primary & Secondary Button System
 * Standardized 48px (h-12) height, 44px+ touch target, clear states.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon: Icon,
  className = '',
  onClick,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-colors select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] disabled:opacity-45 disabled:pointer-events-none cursor-pointer';

  const variants = {
    primary: 'bg-[#F97316] text-white active:bg-[#C2410C]',
    green: 'bg-[#15803D] text-white active:bg-[#14532D]',
    secondary: 'bg-[#F6EFE4] text-[#1C1917] active:bg-[#EBE1D1]',
    ghost: 'bg-transparent text-[#57534E] active:bg-[#F6EFE4]',
  };

  const sizes = {
    sm: 'h-10 px-4 text-sm',
    md: 'h-12 px-5 text-[15px]',
    lg: 'h-14 px-6 text-base',
  };

  return (
    <motion.button
      whileTap={disabled || loading ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.12, ease: EASE_SMOOTH }}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        Icon && <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
      )}
      {children}
    </motion.button>
  );
}

/**
 * Filter & Selection Chip
 */
export function Chip({ label, selected = false, icon: Icon, onClick, count }) {
  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.12 }}
      onClick={onClick}
      aria-pressed={selected}
      className={`inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
        selected
          ? 'bg-[#1C1917] text-[#FFFBF5]'
          : 'bg-[#F6EFE4] text-[#57534E] active:bg-[#EBE1D1]'
      }`}
    >
      {Icon && <Icon className="w-4 h-4" strokeWidth={2} />}
      <span>{label}</span>
      {typeof count === 'number' && (
        <span
          className={`text-xs px-1.5 py-0.5 rounded-full ${
            selected ? 'bg-white/20 text-white' : 'bg-[#EBE1D1] text-[#57534E]'
          }`}
        >
          {count}
        </span>
      )}
    </motion.button>
  );
}

/**
 * Search Field
 */
export function SearchInput({ value, onChange, placeholder = 'Search recipes, cuisines...', onClear }) {
  return (
    <div className="relative flex items-center">
      <Search className="w-[18px] h-[18px] text-[#A8A29E] absolute left-4 pointer-events-none" strokeWidth={2} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full h-12 pl-11 pr-10 rounded-xl bg-[#F6EFE4] text-[15px] text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#F97316]/40 transition-shadow"
      />
      {value && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="absolute right-2 w-8 h-8 flex items-center justify-center rounded-full text-[#57534E] hover:bg-[#EBE1D1] cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={2} />
        </button>
      )}
    </div>
  );
}

/**
 * Recipe Card — prioritizes food photography, minimal text, clear match badge.
 */
export function RecipeCard({
  recipe,
  onSelect,
  isSaved,
  onToggleSave,
  matchInfo,
  index = 0,
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.05, 0.2), ease: EASE_SMOOTH }}
      whileTap={{ scale: 0.985 }}
      onClick={() => onSelect(recipe)}
      className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(28,25,23,0.05)] cursor-pointer group"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F6EFE4]">
        <img
          src={recipe.image}
          alt={recipe.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        {matchInfo && (
          <div
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
              matchInfo.missing === 0
                ? 'bg-[#15803D] text-white'
                : 'bg-[#FFFBF5]/95 text-[#1C1917]'
            }`}
          >
            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span>
              {matchInfo.have}/{matchInfo.total} ingredients
            </span>
          </div>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(recipe.id);
          }}
          aria-label={isSaved ? 'Remove from saved' : 'Save recipe'}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            isSaved
              ? 'bg-[#F97316] text-white'
              : 'bg-[#FFFBF5]/90 text-[#1C1917]'
          }`}
        >
          <Bookmark className="w-4 h-4" strokeWidth={2} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="p-4">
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
        <h3 className="font-display text-[17px] font-bold text-[#1C1917] leading-snug line-clamp-1">
          {recipe.title}
        </h3>
      </div>
    </motion.article>
  );
}

/**
 * Quantity Stepper (Smart Servings)
 */
export function QuantityStepper({ value, onChange, min = 1, max = 8, label = 'Servings' }) {
  return (
    <div className="flex items-center justify-between bg-[#F6EFE4] rounded-xl px-4 py-2.5">
      <div>
        <span className="text-xs font-medium text-[#57534E] block">{label}</span>
        <span className="font-display text-base font-bold text-[#1C1917]">
          {value} {value === 1 ? 'person' : 'people'}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label="Decrease servings"
          className="w-10 h-10 rounded-lg bg-white text-[#1C1917] flex items-center justify-center disabled:opacity-40 hover:bg-[#FFFBF5] transition-colors cursor-pointer"
        >
          <Minus className="w-4 h-4" strokeWidth={2.2} />
        </button>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label="Increase servings"
          className="w-10 h-10 rounded-lg bg-white text-[#1C1917] flex items-center justify-center disabled:opacity-40 hover:bg-[#FFFBF5] transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={2.2} />
        </button>
      </div>
    </div>
  );
}

/**
 * Checklist Item (Ingredient availability)
 * Never relies solely on color: uses checkmark + strikethrough + status label.
 */
export function ChecklistItem({ name, quantity, unit, checked, onToggle, price }) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.99 }}
      onClick={onToggle}
      role="checkbox"
      aria-checked={checked}
      className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-colors text-left cursor-pointer ${
        checked ? 'bg-[#ECFDF3]' : 'bg-[#F6EFE4]/70 hover:bg-[#F6EFE4]'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
            checked ? 'bg-[#15803D] text-white' : 'bg-white border border-[#D6D3D1]'
          }`}
        >
          {checked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
        </div>
        <div className="min-w-0">
          <p
            className={`text-[15px] font-medium truncate transition-colors ${
              checked ? 'line-through text-[#57534E]' : 'text-[#1C1917]'
            }`}
          >
            {name}
          </p>
          <p className="text-xs text-[#57534E]">
            {checked ? 'In your kitchen' : `Missing • ₹${price} on Zepto`}
          </p>
        </div>
      </div>
      <span className="text-sm font-semibold text-[#1C1917] ml-3 shrink-0">
        {quantity} {unit}
      </span>
    </motion.button>
  );
}

/**
 * Progress Indicator
 */
export function ProgressBar({ current, total }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="w-full h-1.5 bg-[#EBE1D1] rounded-full overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <motion.div
        className="h-full bg-[#F97316] rounded-full"
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.3, ease: EASE_SMOOTH }}
      />
    </div>
  );
}

/**
 * Android-style Bottom Navigation Bar
 */
export function BottomNav({ activeTab, onChangeTab, onOpenGenie, savedCount = 0 }) {
  const tabs = [
    { id: 'home', label: 'Discover', icon: Compass },
    { id: 'genie', label: 'Smart Chef', icon: ChefHat, isGenie: true },
    { id: 'saved', label: 'Saved', icon: Bookmark, badge: savedCount },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="bg-[#FFFBF5] border-t border-[#EBE1D1] px-4 py-2 flex items-center justify-around shrink-0"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = activeTab === tab.id || (tab.isGenie && activeTab === 'ask');
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => (tab.isGenie ? onOpenGenie() : onChangeTab(tab.id))}
            className={`relative flex flex-col items-center justify-center min-w-[72px] py-1.5 rounded-xl transition-colors cursor-pointer ${
              active ? 'text-[#F97316]' : 'text-[#57534E]'
            }`}
          >
            <div className="relative">
              <Icon className="w-5 h-5" strokeWidth={active ? 2.3 : 1.9} />
              {tab.badge > 0 && (
                <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#15803D] text-white text-[10px] font-bold flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
            </div>
            <span className={`text-[11px] mt-1 ${active ? 'font-semibold' : 'font-medium'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
