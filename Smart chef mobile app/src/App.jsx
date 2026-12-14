import React, { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { RotateCcw, Wifi, Battery, Signal } from 'lucide-react';
import { BottomNav } from './components/ui';
import { RECIPES } from './data/recipes';
import NotificationScreen from './screens/NotificationScreen';
import SplashScreen from './screens/SplashScreen';
import MoodScreen from './screens/MoodScreen';
import HomeScreen from './screens/HomeScreen';
import FridgeScreen from './screens/FridgeScreen';
import AskSmartChefScreen from './screens/AskSmartChefScreen';
import SavedScreen from './screens/SavedScreen';
import RecipeDetailScreen from './screens/RecipeDetailScreen';
import CookingModeScreen from './screens/CookingModeScreen';
import ZeptoCheckoutScreen from './screens/ZeptoCheckoutScreen';

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const isEmbed = params.get('embed') === '1';
  const initialView = params.get('view'); // 'splash' | 'home' | 'mood' | 'fridge' | 'ask' | 'zepto'

  const [screen, setScreen] = useState(
    initialView === 'splash'
      ? 'splash'
      : initialView
      ? 'main'
      : 'notification'
  ); // 'notification' | 'splash' | 'main'
  const [showMoodModal, setShowMoodModal] = useState(initialView === 'mood');
  const [hasShownMoodPrompt, setHasShownMoodPrompt] = useState(Boolean(initialView));
  const [activeTab, setActiveTab] = useState(
    initialView === 'fridge' || initialView === 'ask' ? initialView : 'home'
  ); // 'home' | 'fridge' | 'ask' | 'saved'
  const [selectedMood, setSelectedMood] = useState('quick');
  const [fridgeItems, setFridgeItems] = useState(['Eggs', 'Tomatoes', 'Garlic']);
  const [savedIds, setSavedIds] = useState(['paneer-butter-masala']);
  const [selectedRecipe, setSelectedRecipe] = useState(
    initialView === 'zepto' ? RECIPES[0] : null
  );
  const [servings, setServings] = useState(2);
  const [checkedIngredients, setCheckedIngredients] = useState([]);
  const [cookingMode, setCookingMode] = useState(false);
  const [zeptoItems, setZeptoItems] = useState(
    initialView === 'zepto' ? RECIPES[0].ingredients.slice(0, 4) : null
  );

  const handleSelectRecipe = (recipe) => {
    setSelectedRecipe(recipe);
    setServings(recipe.baseServings);
    // Pre-check ingredients that match what's in the user's fridge
    const normalizedFridge = fridgeItems.map((i) => i.toLowerCase());
    const preChecked = recipe.ingredients
      .filter((ing) => normalizedFridge.some((f) => ing.name.toLowerCase().includes(f)))
      .map((ing) => ing.id);
    setCheckedIngredients(preChecked);
  };

  const handleToggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleFridgeItem = (item) => {
    setFridgeItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleToggleIngredient = (id) => {
    setCheckedIngredients((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    if (screen === 'main' && !hasShownMoodPrompt) {
      const timer = setTimeout(() => {
        setShowMoodModal(true);
        setHasShownMoodPrompt(true);
      }, 1600);
      return () => clearTimeout(timer);
    }
  }, [screen, hasShownMoodPrompt]);

  const handleRestart = () => {
    setSelectedRecipe(null);
    setCookingMode(false);
    setZeptoItems(null);
    setShowMoodModal(false);
    setHasShownMoodPrompt(false);
    setActiveTab('home');
    setScreen('notification');
  };

  return (
    <div
      className={
        isEmbed
          ? 'h-screen w-screen overflow-hidden bg-[#FAF6F1]'
          : 'min-h-screen w-full bg-[#EFE8DC] flex flex-col items-center justify-center sm:py-6 sm:px-4'
      }
    >
      {/* Portfolio Reviewer Bar (Desktop only, hidden when embedded inside phone mockup) */}
      {!isEmbed && (
        <div className="hidden sm:flex items-center justify-between w-full max-w-[390px] mb-3 px-1">
          <span className="text-xs font-semibold text-[#57534E]">
            Smart Chef • Interactive Prototype
          </span>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917] bg-white/80 hover:bg-white px-3 py-1.5 rounded-full transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={2} />
            Restart
          </button>
        </div>
      )}

      {/* Mobile Device Frame */}
      <div
        data-mood={selectedMood || 'comfort'}
        className={
          isEmbed
            ? 'relative w-full h-full bg-[#FAF6F1] overflow-hidden flex flex-col'
            : 'relative w-full h-screen sm:h-[812px] sm:max-w-[390px] bg-[#FAF6F1] sm:rounded-[40px] sm:shadow-[0_24px_60px_rgba(28,25,23,0.16)] sm:border-[8px] sm:border-[#1C1917] overflow-hidden flex flex-col'
        }
      >
        {/* Mood-Reactive Ambient Mesh Orbs */}
        <div className="ambient-mesh" aria-hidden="true">
          <div className="mesh-orb orb-1" />
          <div className="mesh-orb orb-2" />
          <div className="mesh-orb orb-3" />
        </div>

        {/* Android Status Bar */}
        <div className="relative z-10 h-9 px-8 pt-1.5 bg-transparent flex items-center justify-between text-[11px] font-semibold text-[#1C1917] shrink-0 select-none">
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5" strokeWidth={2} />
            <Wifi className="w-3.5 h-3.5" strokeWidth={2} />
            <Battery className="w-4 h-4" strokeWidth={2} />
          </div>
        </div>

        {/* App Viewport */}
        <div className="relative z-10 flex-1 overflow-hidden flex flex-col">
          <AnimatePresence mode="wait">
            {screen === 'notification' && (
              <NotificationScreen key="notification" onOpenApp={() => setScreen('splash')} />
            )}

            {screen === 'splash' && (
              <SplashScreen
                key="splash"
                onComplete={initialView === 'splash' ? () => {} : () => setScreen('main')}
              />
            )}

            {screen === 'main' && !selectedRecipe && (
              <div key="main" className="flex-1 flex flex-col overflow-hidden">
                <div className="flex-1 overflow-hidden">
                  <AnimatePresence mode="wait">
                    {activeTab === 'home' && (
                      <HomeScreen
                        key="home"
                        selectedMood={selectedMood}
                        onChangeMoodClick={() => setShowMoodModal(true)}
                        onOpenFridge={() => setActiveTab('fridge')}
                        onSelectRecipe={handleSelectRecipe}
                        savedIds={savedIds}
                        onToggleSave={handleToggleSave}
                      />
                    )}
                    {activeTab === 'fridge' && (
                      <FridgeScreen
                        key="fridge"
                        fridgeItems={fridgeItems}
                        onToggleFridgeItem={handleToggleFridgeItem}
                        onClearFridge={() => setFridgeItems([])}
                        onSelectRecipe={handleSelectRecipe}
                        savedIds={savedIds}
                        onToggleSave={handleToggleSave}
                        onBack={() => setActiveTab('home')}
                      />
                    )}
                    {activeTab === 'ask' && (
                      <AskSmartChefScreen
                        key="ask"
                        onBack={() => setActiveTab('home')}
                        onSelectRecipe={handleSelectRecipe}
                        savedIds={savedIds}
                        onToggleSave={handleToggleSave}
                      />
                    )}
                    {activeTab === 'saved' && (
                      <SavedScreen
                        key="saved"
                        savedIds={savedIds}
                        onToggleSave={handleToggleSave}
                        onSelectRecipe={handleSelectRecipe}
                        onExplore={() => setActiveTab('home')}
                        onBack={() => setActiveTab('home')}
                      />
                    )}
                  </AnimatePresence>
                </div>

                <BottomNav
                  activeTab={activeTab}
                  onChangeTab={setActiveTab}
                  onOpenGenie={() => setActiveTab('ask')}
                  savedCount={savedIds.length}
                />
              </div>
            )}

            {screen === 'main' && selectedRecipe && !cookingMode && (
              <RecipeDetailScreen
                key="detail"
                recipe={selectedRecipe}
                servings={servings}
                onChangeServings={setServings}
                checkedIngredients={checkedIngredients}
                onToggleIngredient={handleToggleIngredient}
                isSaved={savedIds.includes(selectedRecipe.id)}
                onToggleSave={handleToggleSave}
                onBack={() => setSelectedRecipe(null)}
                onStartCooking={() => setCookingMode(true)}
                onOpenZepto={(missing) => setZeptoItems(missing)}
              />
            )}

            {screen === 'main' && selectedRecipe && cookingMode && (
              <CookingModeScreen
                key="cooking"
                recipe={selectedRecipe}
                onClose={() => setCookingMode(false)}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Full-Screen Overlays (Cover Status Bar Cleanly) */}
        <AnimatePresence>
          {showMoodModal && (
            <div className="absolute inset-0 z-40">
              <MoodScreen
                selectedMood={selectedMood}
                onSelectMood={setSelectedMood}
                onContinue={() => setShowMoodModal(false)}
                onBack={() => setShowMoodModal(false)}
              />
            </div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {zeptoItems && (
            <div className="absolute inset-0 z-40">
              <ZeptoCheckoutScreen
                items={zeptoItems}
                onClose={() => setZeptoItems(null)}
                onOrderComplete={() => {
                  setCheckedIngredients((prev) => [
                    ...new Set([...prev, ...zeptoItems.map((i) => i.id)]),
                  ]);
                }}
              />
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
