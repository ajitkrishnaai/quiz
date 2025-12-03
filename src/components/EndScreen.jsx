import { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

function EndScreen({
  sessionCorrect,
  sessionTotal,
  brainPowerEarned,
  totalBrainPower,
  onShare,
  onPlayAgain
}) {
  // Calculate percentage
  const percentage = sessionTotal > 0 ? Math.round((sessionCorrect / sessionTotal) * 100) : 0;

  // Get verdict message based on performance
  const getVerdict = () => {
    if (sessionTotal === 0) {
      return { emoji: '👋', message: "No worries, come back when you're ready!" };
    }
    if (percentage >= 90) {
      return { emoji: '🏆', message: "You absolutely DEMOLISHED that! Certified genius vibes!" };
    }
    if (percentage >= 80) {
      return { emoji: '🔥', message: "Okay you really said 'science is my thing' and MEANT it!" };
    }
    if (percentage >= 70) {
      return { emoji: '💪', message: "Solid work! You're lowkey crushing this bio stuff!" };
    }
    if (percentage >= 60) {
      return { emoji: '✨', message: "Not bad at all! Keep grinding and you'll be goated!" };
    }
    if (percentage >= 50) {
      return { emoji: '📚', message: "You're getting there! A little more practice and you'll slay!" };
    }
    return { emoji: '💭', message: "Hey, every expert was once a beginner. You got this!" };
  };

  const verdict = getVerdict();

  // Celebration confetti for good scores
  useEffect(() => {
    if (percentage >= 70) {
      const colors = ['#00d9ff', '#ff6b9d', '#00ff88', '#ffd700'];

      // Big celebration for 90%+
      if (percentage >= 90) {
        const end = Date.now() + 2000;
        const frame = () => {
          confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors
          });
          confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors
          });
          if (Date.now() < end) {
            requestAnimationFrame(frame);
          }
        };
        frame();
      } else {
        // Regular celebration
        confetti({
          particleCount: 80,
          spread: 100,
          origin: { y: 0.6 },
          colors: colors
        });
      }
    }
  }, [percentage]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12 safe-top safe-bottom"
    >
      {/* Verdict Emoji */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="text-7xl mb-6"
      >
        {verdict.emoji}
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-2xl md:text-3xl font-bold text-center mb-2"
      >
        Session Complete!
      </motion.h1>

      {/* Verdict Message */}
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-300 text-center text-lg mb-8 max-w-sm"
      >
        {verdict.message}
      </motion.p>

      {/* Stats Card */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-6 mb-8 w-full max-w-sm"
      >
        {/* Score */}
        <div className="text-center mb-6">
          <p className="text-sm text-gray-400 mb-1">Your Score</p>
          <p className="text-5xl font-bold">
            <span className="text-correct">{sessionCorrect}</span>
            <span className="text-gray-500"> / </span>
            <span className="text-white">{sessionTotal}</span>
          </p>
          <p className="text-lg text-gray-400 mt-1">{percentage}% correct</p>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-6" />

        {/* Brain Power Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-xs text-gray-500 mb-1">Earned This Session</p>
            <motion.p
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.6, type: 'spring' }}
              className="text-xl font-bold text-accent-teal"
            >
              +{brainPowerEarned} ⚡
            </motion.p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500 mb-1">Total Brain Power</p>
            <motion.p
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, type: 'spring' }}
              className="text-xl font-bold text-accent-pink"
            >
              {totalBrainPower} ⚡
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-sm space-y-3"
      >
        {/* Share Button */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onShare}
          className="w-full py-4 px-8 rounded-2xl font-bold text-lg
                     bg-gradient-to-r from-accent-teal to-accent-pink
                     text-white shadow-glow-teal
                     transition-all duration-200"
        >
          Share My Score 🎯
        </motion.button>

        {/* Play Again Button */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onPlayAgain}
          className="w-full py-4 px-8 rounded-2xl font-bold text-lg
                     glass border border-white/20
                     text-white hover:bg-white/10
                     transition-all duration-200"
        >
          Play Again
        </motion.button>
      </motion.div>

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-gray-600 text-xs mt-8 text-center"
      >
        Living Earth Quiz • 9th Grade Biology
      </motion.p>
    </motion.div>
  );
}

export default EndScreen;
