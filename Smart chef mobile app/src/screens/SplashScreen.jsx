import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChefHat } from 'lucide-react';
import { EASE_SMOOTH } from '../lib/motion';

export default function SplashScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25, ease: EASE_SMOOTH } }}
      onClick={onComplete}
      className="h-full w-full smart-chef-ambient flex flex-col items-center justify-center px-8 select-none cursor-pointer"
    >
      <motion.div
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE_SMOOTH }}
        className="flex flex-col items-center text-center"
      >
        <div className="w-20 h-20 rounded-3xl bg-[#F97316] flex items-center justify-center shadow-[0_12px_28px_rgba(249,115,22,0.28)] mb-6">
          <ChefHat className="w-10 h-10 text-white" strokeWidth={2} />
        </div>

        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1C1917]">
          Smart <span className="text-[#F97316]">Chef</span>
        </h1>
        <p className="text-sm font-medium text-[#57534E] mt-2">
          Your intelligent cooking companion
        </p>

        <div className="mt-10 flex items-center gap-1.5">
          <motion.span
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
            className="w-2 h-2 rounded-full bg-[#F97316]"
          />
          <motion.span
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
            className="w-2 h-2 rounded-full bg-[#F97316]"
          />
          <motion.span
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }}
            className="w-2 h-2 rounded-full bg-[#15803D]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
