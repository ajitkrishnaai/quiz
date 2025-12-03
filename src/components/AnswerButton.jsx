import { motion } from 'framer-motion';

function AnswerButton({
  letter,
  text,
  onClick,
  disabled = false,
  isSelected = false,
  isCorrect = null,
  showResult = false
}) {
  // Determine styling based on state
  const getButtonStyles = () => {
    if (!showResult) {
      if (isSelected) {
        return 'border-accent-teal bg-accent-teal/20 shadow-glow-teal';
      }
      return 'border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/30';
    }

    if (isCorrect === true) {
      return 'border-correct bg-correct/20 shadow-glow-correct';
    }
    if (isCorrect === false && isSelected) {
      return 'border-incorrect bg-incorrect/20 shadow-glow-incorrect';
    }
    return 'border-white/10 bg-white/5 opacity-50';
  };

  const getLetterStyles = () => {
    if (!showResult) {
      if (isSelected) {
        return 'bg-accent-teal text-bg-dark';
      }
      return 'bg-white/10 text-white';
    }

    if (isCorrect === true) {
      return 'bg-correct text-bg-dark';
    }
    if (isCorrect === false && isSelected) {
      return 'bg-incorrect text-bg-dark';
    }
    return 'bg-white/10 text-white/50';
  };

  // Animation variants
  const buttonVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    shake: {
      x: [0, -10, 10, -10, 10, 0],
      transition: { duration: 0.4 }
    },
    correct: {
      scale: [1, 1.02, 1],
      transition: { duration: 0.3 }
    }
  };

  return (
    <motion.button
      initial="initial"
      animate={
        showResult && isCorrect === false && isSelected
          ? "shake"
          : showResult && isCorrect === true
          ? "correct"
          : "animate"
      }
      variants={buttonVariants}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full p-4 rounded-xl border-2 transition-colors duration-200
        flex items-start gap-4 text-left min-h-[60px]
        ${getButtonStyles()}
        ${disabled ? 'cursor-default' : 'cursor-pointer'}
      `}
    >
      {/* Letter Badge */}
      <motion.span
        className={`
          flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center
          font-bold text-sm transition-all duration-200
          ${getLetterStyles()}
        `}
        animate={showResult && isCorrect === true ? { rotate: [0, 10, -10, 0] } : {}}
        transition={{ duration: 0.3 }}
      >
        {letter}
      </motion.span>

      {/* Answer Text */}
      <span className={`
        flex-1 text-base md:text-lg font-medium leading-snug
        ${showResult && isCorrect !== true && !isSelected ? 'text-white/50' : 'text-white'}
      `}>
        {text}
      </span>

      {/* Result Icon */}
      {showResult && isCorrect === true && (
        <motion.span
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          className="text-correct text-xl flex-shrink-0"
        >
          ✓
        </motion.span>
      )}
      {showResult && isCorrect === false && isSelected && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          className="text-incorrect text-xl flex-shrink-0"
        >
          ✗
        </motion.span>
      )}
    </motion.button>
  );
}

export default AnswerButton;
