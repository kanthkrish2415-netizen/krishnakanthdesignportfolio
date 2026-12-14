/**
 * Motion presets tuned for 60fps+ GPU-accelerated performance.
 * Uses transform & opacity only; avoids excessive bounce or distraction.
 */

export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

export const SPRING_SNAPPY = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.8,
};

export const screenTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.28, ease: EASE_SMOOTH } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2, ease: EASE_SMOOTH } },
};

export const cardEntrance = (index = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.32,
      delay: Math.min(index * 0.05, 0.25),
      ease: EASE_SMOOTH,
    },
  },
});

export const bottomSheetTransition = {
  initial: { y: '100%' },
  animate: { y: 0, transition: { duration: 0.32, ease: EASE_SMOOTH } },
  exit: { y: '100%', transition: { duration: 0.24, ease: EASE_SMOOTH } },
};
