import React from 'react';
import { motion } from 'framer-motion';
import { ChefHat, X } from 'lucide-react';
import { EASE_SMOOTH } from '../lib/motion';

const NOTIFICATIONS = [
  {
    id: 'saved-reminder',
    time: '10 mins ago',
    message: 'Saved a recipe long back, have you tried it yet?',
    action: 'Tap to see the recipe',
  },
  {
    id: 'challenge',
    time: 'now',
    message: '15 minutes challenge?',
    action: 'Double tap to see more',
  },
];

export default function NotificationScreen({ onOpenApp }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25, ease: EASE_SMOOTH } }}
      className="h-full w-full relative overflow-hidden flex flex-col items-center px-4 pt-12 pb-8 select-none"
    >
      {/* Blurred Lock-Screen Wallpaper */}
      <img
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl"
      />
      <div className="absolute inset-0 bg-[#1C1917]/55" />

      {/* Notification Cards */}
      <div className="relative z-10 w-full space-y-3">
        {NOTIFICATIONS.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.1, ease: EASE_SMOOTH }}
            whileTap={{ scale: 0.985 }}
            onClick={onOpenApp}
            className="w-full bg-[#FFFBF5]/92 backdrop-blur-md rounded-2xl p-3.5 flex items-center justify-between gap-3 text-left cursor-pointer shadow-[0_8px_24px_rgba(28,25,23,0.22)]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-[#15803D] flex items-center justify-center shrink-0">
                <ChefHat className="w-4 h-4 text-[#FFFBF5]" strokeWidth={2.2} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-[#F97316]">Smart Chef</span>
                  <span className="text-[11px] text-[#57534E]">• {item.time}</span>
                </div>
                <p className="text-xs font-medium text-[#1C1917] mt-0.5 leading-snug">
                  {item.message}
                </p>
              </div>
            </div>

            <span className="text-[10px] font-semibold text-[#57534E] text-right shrink-0 max-w-[76px] leading-tight">
              {item.action}
            </span>
          </motion.button>
        ))}

        {/* Dismiss / Close icon */}
        <div className="pt-2 flex justify-center">
          <button
            type="button"
            onClick={onOpenApp}
            aria-label="Dismiss notifications and open app"
            className="w-8 h-8 rounded-full bg-[#FFFBF5]/25 backdrop-blur-md text-[#FFFBF5] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>
      </div>

      <p className="relative z-10 mt-auto text-xs font-medium text-[#FFFBF5]/85">
        Tap a notification to open Smart Chef
      </p>
    </motion.div>
  );
}
