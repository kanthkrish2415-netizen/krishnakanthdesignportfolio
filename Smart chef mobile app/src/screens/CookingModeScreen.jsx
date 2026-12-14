import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Button, ProgressBar } from '../components/ui';
import { EASE_SMOOTH, screenTransition } from '../lib/motion';

function parseMinutes(durationStr) {
  const match = durationStr?.match(/(\d+)/);
  return match ? parseInt(match[1], 10) * 60 : 180;
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function CookingModeScreen({ recipe, onClose }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const steps = recipe.steps;
  const currentStep = steps[stepIndex];
  const nextStep = steps[stepIndex + 1];

  const [secondsLeft, setSecondsLeft] = useState(() => parseMinutes(steps[0].duration));
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(parseMinutes(currentStep.duration));
    setTimerRunning(false);
  }, [stepIndex, currentStep.duration]);

  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) {
      if (secondsLeft === 0) setTimerRunning(false);
      return;
    }
    const id = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [timerRunning, secondsLeft]);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const toggleVoiceRead = () => {
    if (!('speechSynthesis' in window)) return;

    if (isSpeaking) {
      stopSpeech();
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `Step ${stepIndex + 1}: ${currentStep.title}. ${currentStep.instruction}`
    );
    utterance.rate = 0.96;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const goToStep = (nextIdx) => {
    stopSpeech();
    setStepIndex(nextIdx);
  };

  if (isFinished) {
    return (
      <motion.div
        {...screenTransition}
        className="h-full w-full bg-[#FFFBF5] flex flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, ease: EASE_SMOOTH }}
          className="w-20 h-20 rounded-full bg-[#ECFDF3] text-[#15803D] flex items-center justify-center mb-5"
        >
          <CheckCircle2 className="w-10 h-10" strokeWidth={2} />
        </motion.div>
        <h1 className="font-display text-2xl font-extrabold text-[#1C1917]">
          Dish Complete
        </h1>
        <p className="text-sm text-[#57534E] mt-2 max-w-[260px] leading-relaxed">
          You just cooked <span className="font-semibold text-[#1C1917]">{recipe.title}</span>. Enjoy your meal!
        </p>
        <div className="w-full mt-8">
          <Button variant="primary" size="lg" className="w-full" onClick={onClose}>
            Back to Recipe
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      {...screenTransition}
      className="h-full w-full smart-chef-ambient flex flex-col px-5 pt-4 pb-6"
    >
      {/* Top Bar with Recipe Context */}
      <div className="flex items-center justify-between mb-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-9 h-9 rounded-xl object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#1C1917] truncate">{recipe.title}</p>
            <p className="text-[11px] font-medium text-[#57534E]">
              Step {stepIndex + 1} of {steps.length}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            stopSpeech();
            onClose();
          }}
          aria-label="Exit cooking mode"
          className="w-9 h-9 rounded-full bg-[#F6EFE4] text-[#1C1917] flex items-center justify-center shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={2} />
        </button>
      </div>

      <ProgressBar current={stepIndex + 1} total={steps.length} />

      {/* Main Content (top-aligned, no empty void) */}
      <div className="flex-1 overflow-y-auto no-scrollbar py-5 space-y-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={stepIndex}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.24, ease: EASE_SMOOTH }}
            className="bg-white rounded-2xl p-5 shadow-[0_2px_12px_rgba(28,25,23,0.05)] space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F97316] bg-[#FFF0E5] px-3 py-1 rounded-full">
                <Clock className="w-3.5 h-3.5" strokeWidth={2} />
                {currentStep.duration}
              </span>
              <span className="text-xs font-semibold text-[#A8A29E]">
                STEP 0{stepIndex + 1}
              </span>
            </div>

            <h1 className="font-display text-2xl font-extrabold text-[#1C1917] leading-snug">
              {currentStep.title}
            </h1>

            <p className="text-[15px] text-[#1C1917]/85 leading-relaxed">
              {currentStep.instruction}
            </p>

            {/* Built-in Step Timer */}
            <div className="pt-2 border-t border-[#F6EFE4] flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-[#57534E]">Step Timer</p>
                <p className="font-display text-lg font-extrabold text-[#1C1917] tabular-nums">
                  {formatTime(secondsLeft)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(parseMinutes(currentStep.duration));
                  }}
                  aria-label="Reset timer"
                  className="w-9 h-9 rounded-xl bg-[#F6EFE4] text-[#57534E] flex items-center justify-center cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className={`h-9 px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                    timerRunning
                      ? 'bg-[#1C1917] text-white'
                      : 'bg-[#FFF0E5] text-[#F97316]'
                  }`}
                >
                  {timerRunning ? (
                    <>
                      <Pause className="w-3.5 h-3.5" strokeWidth={2} />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" strokeWidth={2} />
                      Start
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Hands-Free Voice Assistant */}
        <button
          type="button"
          onClick={toggleVoiceRead}
          className={`w-full h-14 px-4 rounded-2xl flex items-center justify-between transition-colors cursor-pointer ${
            isSpeaking
              ? 'bg-[#15803D] text-white'
              : 'bg-[#F6EFE4] text-[#1C1917]'
          }`}
        >
          <div className="flex items-center gap-3">
            {isSpeaking ? (
              <VolumeX className="w-5 h-5" strokeWidth={2} />
            ) : (
              <Volume2 className="w-5 h-5 text-[#F97316]" strokeWidth={2} />
            )}
            <div className="text-left">
              <p className="text-sm font-semibold">
                {isSpeaking ? 'Tap to Stop Reading' : 'Tap to Read Aloud'}
              </p>
              <p className={`text-[11px] ${isSpeaking ? 'text-white/80' : 'text-[#57534E]'}`}>
                Hands-free Voice Assistant
              </p>
            </div>
          </div>

          {isSpeaking && (
            <div className="flex items-center gap-1">
              {[0, 1, 2].map((bar) => (
                <motion.span
                  key={bar}
                  animate={{ height: ['8px', '18px', '8px'] }}
                  transition={{ duration: 0.7, repeat: Infinity, delay: bar * 0.15 }}
                  className="w-1 bg-white rounded-full"
                />
              ))}
            </div>
          )}
        </button>

        {/* Up Next Preview */}
        {nextStep && (
          <div className="px-4 py-3 rounded-xl bg-[#F6EFE4]/60 flex items-center justify-between">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A8A29E]">
                Up Next
              </p>
              <p className="text-xs font-semibold text-[#1C1917] truncate mt-0.5">
                {nextStep.title}
              </p>
            </div>
            <span className="text-xs font-medium text-[#57534E] shrink-0 ml-3">
              {nextStep.duration}
            </span>
          </div>
        )}
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center gap-3 pt-2 shrink-0">
        <Button
          variant="secondary"
          size="lg"
          disabled={stepIndex === 0}
          onClick={() => goToStep(stepIndex - 1)}
          icon={ArrowLeft}
          className="px-4"
        >
          Prev
        </Button>

        {stepIndex < steps.length - 1 ? (
          <Button
            variant="primary"
            size="lg"
            className="flex-1"
            icon={ArrowRight}
            onClick={() => goToStep(stepIndex + 1)}
          >
            Next Step
          </Button>
        ) : (
          <Button
            variant="green"
            size="lg"
            className="flex-1"
            icon={CheckCircle2}
            onClick={() => {
              stopSpeech();
              setIsFinished(true);
            }}
          >
            Finish Cooking
          </Button>
        )}
      </div>
    </motion.div>
  );
}
