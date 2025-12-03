import { motion, AnimatePresence } from 'framer-motion';

function FeedbackModal({
  isOpen,
  isCorrect,
  slangResponse,
  explanation,
  streak = 0,
  onNext
}) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 100 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed bottom-0 left-0 right-0 z-50 safe-bottom"
      >
        <div className={`
          mx-4 mb-4 p-6 rounded-2xl glass-stronger
          border-2 ${isCorrect ? 'border-correct/50' : 'border-incorrect/50'}
        `}>
          {/* Result Header */}
          <div className="flex items-center gap-3 mb-4">
            <span className={`
              text-3xl ${isCorrect ? 'animate-bounce' : ''}
            `}>
              {isCorrect ? '🎉' : '💭'}
            </span>
            <div>
              <p className={`
                text-lg font-bold
                ${isCorrect ? 'text-correct' : 'text-incorrect'}
              `}>
                {isCorrect ? 'Correct!' : 'Not quite!'}
              </p>
              {/* Streak celebration */}
              {isCorrect && streak >= 3 && (
                <motion.p
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-sm text-accent-pink font-medium"
                >
                  🔥 {streak} in a row!
                </motion.p>
              )}
            </div>
          </div>

          {/* Slang Response */}
          <p className="text-white text-lg font-medium mb-4 leading-relaxed">
            {slangResponse}
          </p>

          {/* Explanation */}
          <div className="bg-white/5 rounded-xl p-4 mb-6">
            <p className="text-sm text-gray-400 mb-1">Why?</p>
            <p className="text-gray-200 text-sm leading-relaxed">
              {explanation}
            </p>
          </div>

          {/* Next Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNext}
            className={`
              w-full py-4 rounded-xl font-bold text-lg
              transition-all duration-200
              ${isCorrect
                ? 'bg-correct text-bg-dark'
                : 'bg-gradient-to-r from-accent-teal to-accent-pink text-white'}
            `}
          >
            Next Question →
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default FeedbackModal;
