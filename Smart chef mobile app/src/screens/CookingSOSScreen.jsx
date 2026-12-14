import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  LifeBuoy,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { Button, ProgressBar } from '../components/ui';
import { screenTransition, EASE_SMOOTH } from '../lib/motion';

const SOS_PROBLEMS = [
  {
    id: 'batter-thick',
    title: 'Batter too thick',
    question: 'How does the batter currently look?',
    options: [
      { id: 'dough', label: 'Almost like dough', severity: 'High' },
      { id: 'pourable', label: 'Thick but pourable', severity: 'Medium' },
      { id: 'slightly', label: 'Slightly thicker than normal', severity: 'Low' },
    ],
    plans: {
      dough: {
        cause: 'Too little liquid or over-fermented/cold batter.',
        immediate: 'Add 4–5 tbsp warm water gradually while whisking.',
        steps: [
          'Transfer batter to a wide bowl and whisk in 2 tbsp warm water at a time.',
          'Let it rest 5 minutes so the flour absorbs moisture evenly.',
          'Test with a ladle—it should fall in a smooth, continuous ribbon.',
        ],
        avoid: 'Do not dump a full cup of water at once; it will create lumps.',
        prevent: 'Measure water in increments and let chilled batter come to room temp.',
      },
      pourable: {
        cause: 'Slightly low hydration for spreading.',
        immediate: 'Stir in 2 tbsp room-temperature water.',
        steps: [
          'Add 2 tbsp water and mix gently in one direction.',
          'Pour a small test ladle on a medium-hot pan.',
        ],
        avoid: 'Avoid over-beating, which knocks out air.',
        prevent: 'Keep a small bowl of water nearby when starting.',
      },
      slightly: {
        cause: 'Minor evaporation while resting.',
        immediate: 'Add 1 tbsp water and stir gently.',
        steps: ['Fold in 1 tbsp water and cook immediately.'],
        avoid: 'No need to add baking soda.',
        prevent: 'Cover batter with a damp lid between batches.',
      },
    },
  },
  {
    id: 'curry-salty',
    title: 'Curry too salty',
    question: 'How salty does the dish taste right now?',
    options: [
      { id: 'way', label: 'Way too salty', severity: 'High' },
      { id: 'noticeable', label: 'Noticeably salty', severity: 'Medium' },
      { id: 'slight', label: 'Slightly over-seasoned', severity: 'Low' },
    ],
    plans: {
      way: {
        cause: 'Excess salt or sauce reduced more than expected.',
        immediate: 'Dilute with unsalted base (tomato puree, coconut milk, or water) + potato.',
        steps: [
          'Drop 2–3 peeled raw potato halves into the simmering curry for 8 minutes, then discard.',
          'Stir in 3–4 tbsp unsalted cream, yogurt, or coconut milk.',
          'Serve with plain unsalted rice or flatbread.',
        ],
        avoid: 'Do not add more spices—many spice blends contain salt.',
        prevent: 'Season in stages and taste after the gravy finishes reducing.',
      },
      noticeable: {
        cause: 'Sauce reduced slightly too far.',
        immediate: 'Add 2 tbsp cream or yogurt + a squeeze of lemon.',
        steps: [
          'Remove from high heat and stir in 2 tbsp fresh cream or yogurt.',
          'Add ½ tsp lemon juice to balance the palate.',
        ],
        avoid: 'Avoid simmering uncovered any longer.',
        prevent: 'Salt lightly at the start; finish seasoning at the end.',
      },
      slight: {
        cause: 'A tiny pinch extra.',
        immediate: 'Add a squeeze of fresh lemon juice.',
        steps: ['Squeeze ½ lemon and stir in a pinch of sugar or honey.'],
        avoid: 'Do not add raw water without re-simmering.',
        prevent: 'Taste before adding the final garnish.',
      },
    },
  },
  {
    id: 'gravy-watery',
    title: 'Gravy too watery',
    question: 'What is the current consistency?',
    options: [
      { id: 'soup', label: 'Thin like soup', severity: 'High' },
      { id: 'loose', label: 'Loose, not coating', severity: 'Medium' },
    ],
    plans: {
      soup: {
        cause: 'Too much liquid or lid kept on during simmering.',
        immediate: 'Simmer uncovered on medium-high + add a thickener.',
        steps: [
          'Remove the lid and simmer 6–8 minutes to evaporate excess water.',
          'Stir in 1 tbsp cashew paste or 1 tsp cornstarch mixed with 2 tbsp cold water.',
        ],
        avoid: 'Do not add dry flour directly—it will clump.',
        prevent: 'Add water ½ cup at a time when building the gravy.',
      },
      loose: {
        cause: 'Needs a few more minutes of reduction.',
        immediate: 'Simmer uncovered for 4 minutes.',
        steps: ['Boil gently uncovered, stirring occasionally until glossy.'],
        avoid: 'Avoid covering the pan.',
        prevent: 'Use ripe, low-water tomatoes or reduce puree first.',
      },
    },
  },
  {
    id: 'cake-rising',
    title: 'Cake not rising',
    question: 'Where are you in the baking process?',
    options: [
      { id: 'mid', label: 'Still in the oven', severity: 'Medium' },
      { id: 'done', label: 'Already baked & flat', severity: 'High' },
    ],
    plans: {
      mid: {
        cause: 'Oven temperature too low or door opened early.',
        immediate: 'Keep the oven door closed and bake 8–10 minutes longer.',
        steps: [
          'Check oven temp—ensure it is at 175°C / 350°F.',
          'If browning too fast on top, tent loosely with foil.',
        ],
        avoid: 'Do not open the oven door repeatedly.',
        prevent: 'Always preheat 15 minutes and check baking powder expiry.',
      },
      done: {
        cause: 'Expired leavening or over-mixed batter.',
        immediate: 'Repurpose into a layered trifle or cake pops.',
        steps: [
          'Slice horizontally and brush with warm sugar syrup or coffee.',
          'Layer with whipped cream and berries for an instant dessert.',
        ],
        avoid: 'Do not re-bake an already cooked cake.',
        prevent: 'Fold dry ingredients gently until just combined.',
      },
    },
  },
  {
    id: 'rice-overcooked',
    title: 'Rice overcooked',
    question: 'How soft is the rice?',
    options: [
      { id: 'mushy', label: 'Very mushy & sticky', severity: 'High' },
      { id: 'soft', label: 'Slightly too soft', severity: 'Low' },
    ],
    plans: {
      mushy: {
        cause: 'Too much water or cooked too long.',
        immediate: 'Drain immediately and spread on a wide tray.',
        steps: [
          'Drain any excess water right away.',
          'Spread rice on a flat tray and lay a slice of bread or clean towel on top for 5 minutes to absorb steam.',
        ],
        avoid: 'Do not stir aggressively while hot—it breaks the grains.',
        prevent: 'Use a 1:1.5 rice-to-water ratio for basmati.',
      },
      soft: {
        cause: 'Extra steam trapped in the pot.',
        immediate: 'Uncover and fluff gently with a fork.',
        steps: ['Remove lid and let steam escape for 3 minutes before serving.'],
        avoid: 'Do not leave it covered on the warm burner.',
        prevent: 'Turn off heat 2 minutes early and let it steam.',
      },
    },
  },
  {
    id: 'sauce-separated',
    title: 'Sauce separated',
    question: 'What kind of sauce split?',
    options: [
      { id: 'cream', label: 'Cream or butter sauce', severity: 'High' },
      { id: 'oil', label: 'Oil floating on top', severity: 'Medium' },
    ],
    plans: {
      cream: {
        cause: 'Heat was too high, breaking the emulsion.',
        immediate: 'Remove from heat and whisk in 1 tbsp cold water or cream.',
        steps: [
          'Take the pan completely off the burner.',
          'Whisk vigorously while drizzling in 1 tbsp cold water until smooth.',
        ],
        avoid: 'Do not boil dairy-based sauces.',
        prevent: 'Always temper yogurt/cream and add on low heat.',
      },
      oil: {
        cause: 'Gravy cooked too fast without enough emulsifier.',
        immediate: 'Whisk in 1 tbsp warm water or cashew paste.',
        steps: ['Lower heat and whisk briskly for 30 seconds to re-bind.'],
        avoid: 'Do not add more oil.',
        prevent: 'Simmer gently rather than rapid boiling.',
      },
    },
  },
];

export default function CookingSOSScreen({ onBack }) {
  const [step, setStep] = useState(1); // 1: Problem, 2: Severity, 3: Plan, 4: Resolved
  const [selectedProblemId, setSelectedProblemId] = useState(null);
  const [selectedOptionId, setSelectedOptionId] = useState(null);

  const problem = SOS_PROBLEMS.find((p) => p.id === selectedProblemId);
  const plan = problem && selectedOptionId ? problem.plans[selectedOptionId] : null;

  const handleBack = () => {
    if (step === 1) {
      onBack();
    } else if (step === 2) {
      setStep(1);
    } else if (step === 3) {
      setStep(2);
    } else {
      setStep(3);
    }
  };

  const handleReset = () => {
    setSelectedProblemId(null);
    setSelectedOptionId(null);
    setStep(1);
  };

  return (
    <motion.div
      {...screenTransition}
      className="h-full w-full bg-[#FFFBF5] flex flex-col px-5 pt-4 pb-6 overflow-y-auto no-scrollbar"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-3 shrink-0">
        <button
          type="button"
          onClick={handleBack}
          aria-label="Go back"
          className="w-9 h-9 rounded-full bg-[#F6EFE4] text-[#1C1917] flex items-center justify-center shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2} />
        </button>

        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F97316] bg-[#FFF0E5] px-3 py-1 rounded-full">
          <LifeBuoy className="w-3.5 h-3.5" strokeWidth={2} />
          Cooking SOS • Step {step} of 4
        </span>

        <div className="w-9" />
      </div>

      <div className="mb-5 shrink-0">
        <ProgressBar current={step} total={4} />
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1: Identify Problem */}
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.22, ease: EASE_SMOOTH }}
            className="space-y-4 flex-1"
          >
            <div>
              <h1 className="font-display text-[22px] font-extrabold text-[#1C1917] leading-tight">
                What went wrong?
              </h1>
              <p className="text-xs text-[#57534E] mt-1">
                Select the issue to start a guided recovery.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {SOS_PROBLEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedProblemId(item.id);
                    setSelectedOptionId(null);
                    setStep(2);
                  }}
                  className="w-full p-4 rounded-2xl bg-[#F6EFE4] active:bg-[#EBE1D1] flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-sm font-semibold text-[#1C1917]">{item.title}</span>
                  <ChevronRight className="w-4 h-4 text-[#F97316]" strokeWidth={2} />
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* STEP 2: Understand Situation */}
        {step === 2 && problem && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.22, ease: EASE_SMOOTH }}
            className="space-y-4 flex-1"
          >
            <div>
              <span className="text-xs font-semibold text-[#F97316]">{problem.title}</span>
              <h1 className="font-display text-[22px] font-extrabold text-[#1C1917] leading-tight mt-1">
                {problem.question}
              </h1>
              <p className="text-xs text-[#57534E] mt-1">
                This helps tailor the exact fix.
              </p>
            </div>

            <div className="space-y-2.5">
              {problem.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSelectedOptionId(opt.id);
                    setStep(3);
                  }}
                  className="w-full p-4 rounded-2xl bg-[#F6EFE4] active:bg-[#EBE1D1] flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-sm font-semibold text-[#1C1917]">{opt.label}</span>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#57534E]">
                    {opt.severity}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* STEP 3: Recovery Plan */}
        {step === 3 && problem && plan && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.22, ease: EASE_SMOOTH }}
            className="space-y-4 flex-1 flex flex-col"
          >
            <div>
              <span className="text-xs font-semibold text-[#15803D]">Recovery Plan</span>
              <h1 className="font-display text-xl font-extrabold text-[#1C1917] leading-tight mt-0.5">
                {problem.title}
              </h1>
            </div>

            <div className="bg-[#FFF0E5] rounded-2xl p-3.5 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
                Do This Immediately
              </p>
              <p className="text-xs font-medium text-[#1C1917] leading-relaxed">
                {plan.immediate}
              </p>
            </div>

            <div className="bg-[#ECFDF3] rounded-2xl p-4 space-y-2.5">
              <p className="text-xs font-bold text-[#15803D]">Step-by-Step Fix</p>
              {plan.steps.map((s, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" strokeWidth={2.2} />
                  <p className="text-xs text-[#1C1917] leading-relaxed">{s}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#F6EFE4] rounded-2xl p-3.5 space-y-2 text-xs text-[#57534E]">
              <p>
                <strong className="text-[#1C1917]">Why it happened:</strong> {plan.cause}
              </p>
              <p className="flex items-start gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-[#F97316] shrink-0 mt-0.5" strokeWidth={2} />
                <span>
                  <strong className="text-[#1C1917]">Avoid:</strong> {plan.avoid}
                </span>
              </p>
              <p>
                <strong className="text-[#1C1917]">Next time:</strong> {plan.prevent}
              </p>
            </div>

            <div className="pt-2 mt-auto space-y-2">
              <Button variant="green" size="lg" className="w-full" onClick={() => setStep(4)}>
                Mark Issue Resolved
              </Button>
              <button
                type="button"
                onClick={handleReset}
                className="w-full h-9 text-xs font-semibold text-[#57534E] cursor-pointer"
              >
                Try another issue
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 4: Resolution */}
        {step === 4 && (
          <motion.div
            key="step-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, ease: EASE_SMOOTH }}
            className="flex-1 flex flex-col items-center justify-center text-center px-4"
          >
            <div className="w-16 h-16 rounded-full bg-[#ECFDF3] text-[#15803D] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8" strokeWidth={2.2} />
            </div>
            <h1 className="font-display text-2xl font-extrabold text-[#1C1917]">
              Crisis Averted!
            </h1>
            <p className="text-xs text-[#57534E] mt-2 max-w-[240px] leading-relaxed">
              Your dish is back on track. Enjoy cooking!
            </p>
            <div className="w-full mt-8 space-y-2">
              <Button variant="primary" size="lg" className="w-full" onClick={onBack}>
                Back to Recipes
              </Button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-1.5 w-full h-10 text-xs font-semibold text-[#57534E] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={2} />
                Fix another issue
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
