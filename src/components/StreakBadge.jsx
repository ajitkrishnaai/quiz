import { motion, AnimatePresence } from 'framer-motion';

function StreakBadge({ streak }) {
  // Only show when streak is 2 or more
  if (streak < 2) return null;

  // Get fire emoji count based on streak
  const getFireEmojis = () => {
    if (streak >= 10) return '🔥🔥🔥';
    if (streak >= 5) return '🔥🔥';
    return '🔥';
  };

  // Get label based on streak
  const getStreakLabel = () => {
    if (streak >= 10) return "You're UNSTOPPABLE!";
    if (streak >= 7) return "On fire!";
    if (streak >= 5) return "Killing it!";
    if (streak >= 3) return "Nice streak!";
    return "Keep going!";
  };

  return (
    <AnimatePresence>
      <motion.div
        key={streak}
        initial={{ scale: 0, y: -10 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0, y: -10 }}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-pink/20 border border-accent-pink/30"
      >
        <span className="text-sm">{getFireEmojis()}</span>
        <span className="text-sm font-bold text-accent-pink">{streak}</span>
        <span className="text-xs text-gray-400 hidden sm:inline">
          {getStreakLabel()}
        </span>
      </motion.div>
    </AnimatePresence>
  );
}

export default StreakBadge;
