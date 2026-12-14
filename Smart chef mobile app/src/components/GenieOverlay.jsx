import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChefHat, LifeBuoy, MessageCircle, X } from 'lucide-react';
import { EASE_SMOOTH, SPRING_SNAPPY } from '../lib/motion';

export default function GenieOverlay({ onSelectAsk, onSelectSOS, onClose }) {
  const [hoveredTarget, setHoveredTarget] = useState(null); // 'ask' | 'sos' | null

  const handleDrag = (_, info) => {
    if (info.offset.x < -38 && info.offset.y < -20) {
      setHoveredTarget('ask');
    } else if (info.offset.x > 38 && info.offset.y < -20) {
      setHoveredTarget('sos');
    } else {
      setHoveredTarget(null);
    }
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -42 && info.offset.y < -20) {
      onSelectAsk();
    } else if (info.offset.x > 42 && info.offset.y < -20) {
      onSelectSOS();
    } else {
      setHoveredTarget(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2, ease: EASE_SMOOTH } }}
      className="absolute inset-0 z-50 bg-[#1C1917]/65 backdrop-blur-sm flex flex-col justify-end items-center pb-8 px-6 select-none"
    >
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close Smart Chef Genie"
        className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
      >
        <X className="w-4 h-4" strokeWidth={2} />
      </button>

      {/* Instruction */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: EASE_SMOOTH }}
        className="text-xs font-medium text-white/85 mb-8 text-center"
      >
        Drag Smart Chef to a feature, or tap
      </motion.p>

      {/* Two Circle Targets */}
      <div className="w-full max-w-[290px] flex items-center justify-between mb-12">
        {/* Left Target: Ask Smart Chef */}
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.7, y: 24 }}
          animate={{
            opacity: 1,
            scale: hoveredTarget === 'ask' ? 1.15 : 1,
            y: 0,
          }}
          transition={SPRING_SNAPPY}
          onClick={onSelectAsk}
          className="flex flex-col items-center gap-2 cursor-pointer"
        >
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-colors ${
              hoveredTarget === 'ask'
                ? 'bg-[#16A34A] ring-4 ring-white/50 text-white'
                : 'bg-[#15803D] text-white'
            }`}
          >
            <MessageCircle className="w-7 h-7" strokeWidth={2} />
          </div>
          <span className="text-xs font-semibold text-white">Ask Smart Chef</span>
        </motion.button>

        {/* Right Target: Cooking SOS */}
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.7, y: 24 }}
          animate={{
            opacity: 1,
            scale: hoveredTarget === 'sos' ? 1.15 : 1,
            y: 0,
          }}
          transition={SPRING_SNAPPY}
          onClick={onSelectSOS}
          className="flex flex-col items-center gap-2 cursor-pointer"
        >
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-colors ${
              hoveredTarget === 'sos'
                ? 'bg-[#EA580C] ring-4 ring-white/50 text-white'
                : 'bg-[#F97316] text-white'
            }`}
          >
            <LifeBuoy className="w-7 h-7" strokeWidth={2} />
          </div>
          <span className="text-xs font-semibold text-white">Cooking SOS</span>
        </motion.button>
      </div>

      {/* Draggable Smart Chef Genie */}
      <motion.div
        drag
        dragSnapToOrigin
        dragElastic={0.28}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        whileDrag={{ scale: 1.1 }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={SPRING_SNAPPY}
        className="w-16 h-16 rounded-full bg-white text-[#F97316] flex items-center justify-center shadow-[0_0_28px_rgba(249,115,22,0.55)] ring-4 ring-[#F97316] cursor-grab active:cursor-grabbing touch-none"
      >
        <ChefHat className="w-8 h-8" strokeWidth={2.2} />
      </motion.div>
    </motion.div>
  );
}
