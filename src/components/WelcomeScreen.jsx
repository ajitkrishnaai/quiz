import { motion } from 'framer-motion';

function WelcomeScreen({ onStart, totalBrainPower = 0 }) {
  const isReturningUser = totalBrainPower > 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12 safe-top safe-bottom"
    >
      {/* Logo/Icon */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="w-24 h-24 mb-8"
      >
        <div className="w-full h-full rounded-full bg-gradient-to-br from-accent-teal to-accent-pink p-1">
          <div className="w-full h-full rounded-full bg-bg-dark flex items-center justify-center">
            <span className="text-4xl">🧠</span>
          </div>
        </div>
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-3xl md:text-4xl font-bold text-center mb-4"
      >
        <span className="bg-gradient-to-r from-accent-teal to-accent-pink bg-clip-text text-transparent">
          Living Earth
        </span>
        <br />
        <span className="text-white">Quiz</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-400 text-center text-lg mb-8 max-w-xs"
      >
        {isReturningUser
          ? "Ayy, you're back! Ready to level up?"
          : "Ready to flex your science brain? Let's go!"}
      </motion.p>

      {/* Brain Power Display (returning users) */}
      {isReturningUser && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-2xl px-6 py-4 mb-8 text-center"
        >
          <p className="text-sm text-gray-400 mb-1">Your Brain Power</p>
          <p className="text-3xl font-bold text-accent-teal">
            ⚡ {totalBrainPower.toLocaleString()}
          </p>
        </motion.div>
      )}

      {/* Start Button */}
      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="w-full max-w-xs py-4 px-8 rounded-2xl font-bold text-lg
                   bg-gradient-to-r from-accent-teal to-accent-pink
                   text-white shadow-glow-teal
                   transition-all duration-200"
      >
        {isReturningUser ? "Let's Go Again!" : "Let's Go!"}
      </motion.button>

      {/* Info text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-gray-500 text-sm mt-6 text-center"
      >
        9th Grade Biology • NGSS Aligned
      </motion.p>
    </motion.div>
  );
}

export default WelcomeScreen;
