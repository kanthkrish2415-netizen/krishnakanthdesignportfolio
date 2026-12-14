import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUp,
  BookOpen,
  Bookmark,
  Camera,
  ChefHat,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Mic,
  Paperclip,
  Refrigerator,
  Repeat,
  RotateCcw,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { RECIPES } from '../data/recipes';
import { screenTransition, EASE_SMOOTH } from '../lib/motion';

const ASSISTANCE_CARDS = [
  {
    id: 'ingredients',
    title: 'Use my ingredients',
    subtitle: 'Find recipes from what I have',
    icon: Refrigerator,
    prompt: 'I have eggs, tomatoes, and spinach. What can I make?',
  },
  {
    id: 'replace',
    title: 'Replace an ingredient',
    subtitle: 'Find suitable alternatives',
    icon: Repeat,
    prompt: 'Can I replace butter with something else?',
  },
  {
    id: 'photo',
    title: 'Ask with a photo',
    subtitle: "Show me what's happening",
    icon: Camera,
    prompt: 'My sauce looks too thin, how do I thicken it?',
  },
  {
    id: 'learn',
    title: 'Learn cooking',
    subtitle: 'Improve my cooking skills',
    icon: BookOpen,
    prompt: 'How do I make pasta sauce silky?',
  },
];

const DISH_KNOWLEDGE_BASE = [
  {
    pattern: /biriyani|biryani|pulao|dum\s*rice/,
    text: 'Great choice! For aromatic Hyderabadi-style Dum Biryani (45 mins): marinate chicken or paneer/veggies in thick curd, ginger-garlic paste, mint, fried onions (birista), and biryani masala. Parboil aged basmati rice to 70% with whole spices (bay leaf, cardamom, cloves), layer with saffron milk, and seal on low dum heat for 18 minutes.',
    details:
      'Chef Secret: Soak basmati rice for 30 minutes before boiling, and add 1 tsp ghee + lemon juice to the boiling water so every grain stays long, separate, and fluffy. Serve with chilled cucumber-mint raita!',
    followUps: ['Make it Veg Biryani', 'How to make crispy birista?', 'Quick 20-min dinner instead'],
  },
  {
    pattern: /butter\s*chicken|murgh|chicken\s*curry|tikka\s*masala|chicken/,
    text: 'For restaurant-style Butter Chicken (35 mins): sear spiced yogurt-marinated chicken until lightly charred, then simmer in a velvety tomato-cashew-butter gravy finished with kasuri methi (dried fenugreek) and a swirl of cream.',
    details:
      'Chef Secret: Roast crushed kasuri methi between your palms and add it in the last 2 minutes—that is the signature smoky aroma of great butter chicken.',
    followUps: ['Can I replace heavy cream?', 'Pair with garlic naan or jeera rice', 'Give me a biryani recipe'],
  },
  {
    pattern: /paneer|palak|kadai|shahi/,
    text: 'Try smoky Paneer Tikka Masala or 20-Min Kadai Paneer: lightly pan-sear paneer cubes in ghee until golden, then toss in a spiced onion-tomato-capsicum masala with freshly pounded coriander seeds and garam masala.',
    details:
      'Chef Secret: Soak seared paneer cubes in warm salted water for 5 minutes before adding to the gravy—they stay melt-in-the-mouth soft!',
    followUps: ['Make it high-protein', 'Give me a biryani recipe', 'What can I cook in 20 minutes?'],
  },
  {
    pattern: /dosa|idli|sambar|chutney|uttapam|south\s*indian|upma|pongal/,
    text: 'For crispy golden Masala Dosa: spread fermented rice-urad batter thin on a medium-hot cast-iron tawa, drizzle ghee along the edges, and fold over spiced potato-onion masala with curry leaves and mustard seeds.',
    details:
      'Chef Secret: Sprinkle a few drops of water on the hot tawa and wipe it clean with a cloth before pouring each dosa—this regulates heat for an even, restaurant-crisp crunch.',
    followUps: ['Quick coconut chutney recipe', 'Give me a biryani recipe', 'Healthy breakfast ideas'],
  },
  {
    pattern: /fried\s*rice|noodles|ramen|maggi|manchurian|stir\s*fry|chinese|asian|hakka/,
    text: 'For smoky street-style Veg or Egg Fried Rice (15 mins): toss chilled day-old rice on high flame with minced garlic, spring onion whites, crisp carrots & beans, light soy sauce, a dash of vinegar, and cracked white pepper.',
    details:
      'Chef Secret: Never use freshly cooked hot rice—spread it on a plate to cool for 15 minutes first so it fries instead of steaming.',
    followUps: ['Make it spicy chili garlic', 'What can I cook in 20 minutes?', 'High-protein add-ins'],
  },
  {
    pattern: /dal|khichdi|comfort|soup|rasam|curry/,
    text: 'Nothing beats a warm bowl of Dhaba-Style Dal Tadka (25 mins): pressure-cook toor & moong dal with turmeric until creamy, then top with a sizzling ghee tadka of cumin, crushed garlic, whole red chilies, and hing.',
    details:
      'Chef Secret: Add a pinch of Kashmiri red chili powder to the hot tadka off the flame so it turns vibrant red without burning.',
    followUps: ['Give me a biryani recipe', 'What can I cook in 20 minutes?', 'Replace butter or ghee'],
  },
  {
    pattern: /breakfast|pancake|omelette|oats|toast|morning|brunch/,
    text: 'For a 10-minute energizing breakfast: try Fluffy Masala Omelette Toast, Savory Spinach-Cheese Oats, or Banana Oat Pancakes topped with honey and toasted nuts.',
    details:
      'Chef Secret: Beat eggs with 1 tbsp milk and cook on medium-low heat with a lid for 90 seconds for an ultra-fluffy café-style omelette.',
    followUps: ['Make it high-protein', 'What can I cook in 20 minutes?', 'Show healthy bowls'],
  },
  {
    pattern: /dessert|sweet|cake|brownie|chocolate|gulab|payasam|kheer|ice\s*cream/,
    text: 'Craving something sweet? Try 5-Min Fudgy Mug Brownie, Cardamom Vermicelli Payasam (15 mins), or Warm Banana-Cinnamon Foster with vanilla ice cream.',
    details:
      'Chef Secret: Add a tiny pinch of sea salt to chocolate desserts and a drop of rose water or freshly crushed cardamom to Indian sweets to make the sweetness pop.',
    followUps: ['Make a low-sugar dessert', 'Give me a biryani recipe', 'What can I cook in 20 minutes?'],
  },
  {
    pattern: /pizza|burger|taco|sandwich|wrap|roll|snack|evening/,
    text: 'For a crisp 15-minute snack: make Grilled Paneer Tikka Wraps, Smashed Crispy Chickpea Tacos, or Cast-Iron Pan Pizza with blistered mozzarella and fresh basil.',
    details:
      'Chef Secret: Brush wraps or sandwiches with a thin layer of garlic butter before toasting on medium heat for a golden, café-style crunch.',
    followUps: ['Make it vegetarian', 'What can I cook in 20 minutes?', 'Give me a biryani recipe'],
  },
  {
    pattern: /salt|salty|too\s*spicy|burnt|bitter|fix|ruined/,
    text: 'Quick Kitchen Rescue: Too salty? Add a peeled raw potato, a splash of cream/coconut milk, or a squeeze of lemon to balance it. Too spicy? Stir in 1 tbsp yogurt, honey, or nut butter.',
    details:
      'Acid (lemon/vinegar) and fat (cream/ghee) soften excess salt and heat instantly without diluting the core flavor of your dish.',
    followUps: ['My sauce is too thin', 'Can I replace butter with something else?'],
  },
];

function buildAssistantResponse(raw) {
  const q = raw.toLowerCase().trim();

  if (/^(hi|hello|hey|hii|yo|good\s*(morning|evening|afternoon))/.test(q)) {
    return {
      text: "Hey Chef! I'm your personal cooking companion. Ask me for any dish (like Biryani, Butter Chicken, Dosa, Pasta, Fried Rice), quick 20-min meals, or ingredient swaps.",
      followUps: ['I want Biryani', 'What can I cook in 20 minutes?', 'Replace an ingredient'],
    };
  }

  // 1. Check rich dish & cooking knowledge base first
  for (const entry of DISH_KNOWLEDGE_BASE) {
    if (entry.pattern.test(q)) {
      const related = RECIPES.filter((r) => {
        const hay = `${r.title} ${r.cuisine || ''} ${(r.tags || []).join(' ')}`.toLowerCase();
        return q.split(/\s+/).some((w) => w.length > 3 && hay.includes(w));
      }).slice(0, 2);

      return {
        text: entry.text,
        details: entry.details,
        recipes: related.length > 0 ? related : undefined,
        followUps: entry.followUps,
      };
    }
  }

  // 2. Match directly against app RECIPES catalog (title, tags, ingredients)
  const words = q.split(/\s+/).filter((w) => w.length > 2 && !['want', 'make', 'cook', 'recipe', 'give', 'show', 'some', 'with', 'have', 'for', 'the', 'and'].includes(w));
  if (words.length > 0) {
    const matchedRecipes = RECIPES.filter((r) => {
      const hay = `${r.title} ${r.cuisine || ''} ${r.description || ''} ${(r.tags || []).join(' ')} ${(r.ingredients || []).map((i) => i.name || i).join(' ')}`.toLowerCase();
      return words.some((w) => hay.includes(w));
    }).slice(0, 2);

    if (matchedRecipes.length > 0) {
      const names = matchedRecipes.map((r) => r.title).join(' or ');
      return {
        text: `Here's what I recommend from your Smart Chef kitchen: ${names}. Tap a card below to see full ingredients, step-by-step voice mode, or 1-tap Zepto delivery!`,
        details: `Matched directly to "${raw}" — you can also scale servings or swap ingredients inside the recipe screen.`,
        recipes: matchedRecipes,
        followUps: ['Make it vegetarian', 'What can I cook in 20 minutes?', 'I want Biryani'],
      };
    }
  }

  if (/eggs|tomatoes|20\s*min|15\s*min|quick|fast|dinner|lunch/.test(q)) {
    const picks = RECIPES.filter((r) => r.time <= 20).slice(0, 2);
    return {
      text: 'You can make Spiced Tomato Shakshuka or 15-Min Garlic Herb Pasta—both take under 20 minutes.',
      details:
        'Tip: Warm your skillet on medium heat first, and reserve a splash of pasta water or cover the shakshuka pan for 5 minutes so the eggs set evenly.',
      recipes: picks,
      followUps: ['I want Biryani', 'Make it vegetarian', 'Reduce the calories'],
    };
  }
  if (/pasta|silky|emulsif/.test(q)) {
    const pasta = RECIPES.find((r) => r.id === 'garlic-butter-pasta');
    return {
      text: 'Reserve ½ cup of starchy pasta water and toss it with butter and parmesan off the heat to form a glossy emulsion.',
      details:
        'Why it works: Starch acts as a natural binder between fat and water, preventing the sauce from turning oily or clumping.',
      recipes: pasta ? [pasta] : undefined,
      followUps: ['Make it vegetarian', 'Reduce the calories', 'I want Biryani'],
    };
  }
  if (/butter|cream|milk|egg|replace|substitut|swap/.test(q)) {
    return {
      text: 'Swap butter 1:1 with olive oil or ghee for sautéing, or mashed avocado / coconut oil for baking. For heavy cream, use blended cashew paste or thick coconut milk.',
      details:
        'For curries and sauces, 1 tbsp of blended cashew paste gives the same velvety richness without dairy.',
      followUps: ['I want Biryani', 'What can I cook in 20 minutes?'],
    };
  }
  if (/thin|watery|sauce|thicken/.test(q)) {
    return {
      text: 'Simmer uncovered for 5 minutes to reduce, or stir in 1 tsp cornstarch mixed with 2 tbsp cold water.',
      details:
        'Avoid adding dry flour directly—always make a smooth slurry first so it thickens evenly without lumps.',
      followUps: ['How do I fix too much salt?', 'Show quick dinner ideas'],
    };
  }
  if (/vegetarian|vegan|calories|healthier|healthy|protein|diet|salad/.test(q)) {
    const bowl = RECIPES.find((r) => r.id === 'avocado-chickpea-bowl');
    return {
      text: 'Use olive oil instead of butter, load up on leafy greens, and top with crispy chickpeas or grilled paneer for clean protein.',
      details:
        'Cutting butter in half and finishing with fresh lemon juice keeps the flavor bright while reducing calories by ~120 kcal per serving.',
      recipes: bowl ? [bowl] : undefined,
      followUps: ['What can I cook in 20 minutes?', 'I want Biryani'],
    };
  }

  // Smart contextual fallback that acknowledges the user's request + surfaces popular recipes
  const fallbackPicks = RECIPES.slice(0, 2);
  return {
    text: `I'd love to help you with "${raw}"! Tell me if you want a quick 15-min version, a traditional recipe, or specific ingredients you have on hand—or try one of these chef favorites below.`,
    details:
      'You can ask me for Biryani, Butter Chicken, Paneer, Dosa, Fried Rice, Pasta, Desserts, ingredient swaps, or kitchen rescue tips.',
    recipes: fallbackPicks,
    followUps: ['I want Biryani', 'Butter Chicken recipe', 'What can I cook in 20 minutes?'],
  };
}

export default function AskSmartChefScreen({
  onBack,
  onSelectRecipe,
  savedIds = [],
  onToggleSave,
}) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [expandedIds, setExpandedIds] = useState({});
  const [feedback, setFeedback] = useState({});
  const endRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    const reply = buildAssistantResponse(trimmed);
    const botMsg = {
      id: `b-${Date.now() + 1}`,
      role: 'assistant',
      text: reply.text,
      details: reply.details,
      recipes: reply.recipes,
      followUps: reply.followUps,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleVoiceTap = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setInput('I have eggs and tomatoes. What can I make in 20 minutes?');
    }, 1100);
  };

  const latestFollowUps =
    [...messages].reverse().find((m) => m.role === 'assistant' && m.followUps)?.followUps || [];

  return (
    <motion.div
      {...screenTransition}
      className="h-full w-full smart-chef-ambient flex flex-col"
    >
      {/* Top Bar */}
      <div className="px-5 pt-4 pb-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="w-9 h-9 rounded-full bg-[#F6EFE4] text-[#1C1917] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          </button>
          <div className="w-9 h-9 rounded-xl bg-[#ECFDF3] text-[#15803D] flex items-center justify-center shrink-0">
            <ChefHat className="w-5 h-5" strokeWidth={2} />
          </div>
          <div>
            <h2 className="font-display text-sm font-bold text-[#1C1917] leading-tight">
              Smart Chef
            </h2>
            <p className="text-[11px] font-medium text-[#15803D]">
              Your personal cooking companion
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => setMessages([])}
            aria-label="New conversation"
            className="w-9 h-9 rounded-full bg-[#F6EFE4] text-[#57534E] flex items-center justify-center cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" strokeWidth={2} />
          </button>
        )}
      </div>

      {/* Main Content: Welcome State OR Conversation */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-4">
        {messages.length === 0 ? (
          <div className="pt-2 space-y-5">
            <div>
              <h1 className="font-display text-[22px] font-extrabold text-[#1C1917] leading-tight">
                What can I help you cook today?
              </h1>
              <p className="text-xs text-[#57534E] mt-1.5 leading-relaxed">
                Ask me anything, explore recipes or make something with what you have.
              </p>
            </div>

            {/* Try Something New Card */}
            <button
              type="button"
              onClick={() =>
                sendMessage('I have eggs and tomatoes. What can I make in 20 minutes?')
              }
              className="w-full bg-[#F6EFE4] rounded-2xl p-4 text-left space-y-1.5 cursor-pointer active:bg-[#EBE1D1]"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1C1917]">
                <Sparkles className="w-3.5 h-3.5 text-[#F97316]" strokeWidth={2} />
                <span>Try something new</span>
              </div>
              <p className="text-xs text-[#57534E] leading-relaxed">
                I have eggs and tomatoes. What can I make in 20 minutes?
              </p>
            </button>

            {/* Explore Assistance 2x2 Grid */}
            <div className="space-y-2.5">
              <h2 className="font-display text-sm font-bold text-[#1C1917]">
                Explore assistance
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {ASSISTANCE_CARDS.map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => sendMessage(card.prompt)}
                      className="bg-[#F6EFE4]/80 active:bg-[#EBE1D1] rounded-2xl p-3.5 text-left space-y-2 cursor-pointer"
                    >
                      <Icon className="w-4 h-4 text-[#F97316]" strokeWidth={2} />
                      <div>
                        <p className="text-xs font-bold text-[#1C1917] leading-snug">
                          {card.title}
                        </p>
                        <p className="text-[11px] text-[#57534E] mt-0.5 leading-snug">
                          {card.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="pt-2 space-y-4">
            {messages.map((msg) => {
              const isExpanded = !!expandedIds[msg.id];
              const msgFeedback = feedback[msg.id];

              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                  className="space-y-2"
                >
                  <div className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.role === 'assistant' && (
                      <div className="w-7 h-7 rounded-full bg-[#F97316] text-white flex items-center justify-center mr-2 shrink-0 mt-0.5">
                        <ChefHat className="w-3.5 h-3.5" strokeWidth={2.2} />
                      </div>
                    )}
                    <div
                      className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-[#1C1917] text-[#FFFBF5] rounded-br-sm'
                          : 'bg-[#F6EFE4] text-[#1C1917] rounded-bl-sm'
                      }`}
                    >
                      <p>{msg.text}</p>

                      {/* Expandable Details */}
                      {msg.details && (
                        <div className="mt-2 pt-2 border-t border-[#EBE1D1]">
                          {isExpanded && (
                            <p className="text-xs text-[#57534E] mb-1.5 leading-relaxed">
                              {msg.details}
                            </p>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedIds((prev) => ({
                                ...prev,
                                [msg.id]: !prev[msg.id],
                              }))
                            }
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F97316] cursor-pointer"
                          >
                            {isExpanded ? (
                              <>
                                <span>Show less</span>
                                <ChevronUp className="w-3 h-3" strokeWidth={2} />
                              </>
                            ) : (
                              <>
                                <span>Show chef tip & details</span>
                                <ChevronDown className="w-3 h-3" strokeWidth={2} />
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Embedded Recipe Cards with Direct Save */}
                  {msg.recipes && msg.recipes.length > 0 && (
                    <div className="pl-9 space-y-2">
                      {msg.recipes.map((recipe) => {
                        const isSaved = savedIds.includes(recipe.id);
                        return (
                          <div
                            key={recipe.id}
                            onClick={() => onSelectRecipe?.(recipe)}
                            className="w-full bg-white rounded-xl p-2.5 flex items-center gap-3 shadow-[0_2px_8px_rgba(28,25,23,0.06)] cursor-pointer"
                          >
                            <img
                              src={recipe.image}
                              alt={recipe.title}
                              className="w-12 h-12 rounded-lg object-cover shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-[#1C1917] truncate">
                                {recipe.title}
                              </p>
                              <p className="text-[11px] text-[#57534E] flex items-center gap-1 mt-0.5">
                                <Clock className="w-3 h-3" strokeWidth={2} />
                                {recipe.time} min • {recipe.cuisine}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleSave?.(recipe.id);
                              }}
                              aria-label={isSaved ? 'Remove from saved' : 'Save recipe'}
                              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer ${
                                isSaved
                                  ? 'bg-[#F97316] text-white'
                                  : 'bg-[#F6EFE4] text-[#57534E]'
                              }`}
                            >
                              <Bookmark
                                className="w-3.5 h-3.5"
                                strokeWidth={2}
                                fill={isSaved ? 'currentColor' : 'none'}
                              />
                            </button>
                            <ChevronRight className="w-4 h-4 text-[#A8A29E] shrink-0" strokeWidth={2} />
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Response Feedback */}
                  {msg.role === 'assistant' && (
                    <div className="pl-9 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setFeedback((prev) => ({ ...prev, [msg.id]: 'up' }))
                        }
                        aria-label="Helpful"
                        className={`p-1 rounded-md cursor-pointer ${
                          msgFeedback === 'up' ? 'text-[#15803D]' : 'text-[#A8A29E]'
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" strokeWidth={2} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setFeedback((prev) => ({ ...prev, [msg.id]: 'down' }))
                        }
                        aria-label="Not helpful"
                        className={`p-1 rounded-md cursor-pointer ${
                          msgFeedback === 'down' ? 'text-[#F97316]' : 'text-[#A8A29E]'
                        }`}
                      >
                        <ThumbsDown className="w-3.5 h-3.5" strokeWidth={2} />
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}

            {/* Contextual Follow-Up Chips */}
            {latestFollowUps.length > 0 && (
              <div className="pl-9 flex flex-wrap gap-1.5">
                {latestFollowUps.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="text-xs font-medium bg-white border border-[#EBE1D1] text-[#1C1917] px-3 py-1.5 rounded-full text-left cursor-pointer active:bg-[#F6EFE4]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <div ref={endRef} />
          </div>
        )}
      </div>

      {/* Bottom Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="mx-4 mb-3 p-2.5 rounded-2xl bg-white border border-[#EBE1D1] shadow-[0_2px_10px_rgba(28,25,23,0.04)] shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isListening ? 'Listening...' : 'Ask Smart Chef anything...'}
          className="w-full px-2 py-1 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none bg-transparent"
        />
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-1">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  sendMessage(`Uploaded photo: ${file.name} — what can I do with this?`);
                  e.target.value = '';
                }
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Upload image"
              className="w-8 h-8 rounded-full text-[#57534E] flex items-center justify-center cursor-pointer active:bg-[#F6EFE4]"
            >
              <Paperclip className="w-4 h-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={handleVoiceTap}
              aria-label="Voice input"
              className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${
                isListening
                  ? 'bg-[#F97316] text-white'
                  : 'text-[#57534E] active:bg-[#F6EFE4]'
              }`}
            >
              <Mic className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>

          <button
            type="submit"
            aria-label="Send message"
            className="w-9 h-9 rounded-full bg-[#F97316] text-white flex items-center justify-center cursor-pointer active:bg-[#EA580C]"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </div>
      </form>
    </motion.div>
  );
}
