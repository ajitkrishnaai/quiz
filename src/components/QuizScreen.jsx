import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import QuestionCard from './QuestionCard';
import AnswerButton from './AnswerButton';
import FeedbackModal from './FeedbackModal';
import ProgressBar from './ProgressBar';
import StreakBadge from './StreakBadge';

function QuizScreen({
  question,
  questionNumber,
  brainPower,
  streak,
  onAnswer,
  onNext,
  onEnd,
  slangResponse,
  isAnswered,
  isCorrect,
  selectedAnswer
}) {
  const answerLetters = ['A', 'B', 'C', 'D'];

  // Trigger confetti on correct answer
  useEffect(() => {
    if (isAnswered && isCorrect) {
      // Fire confetti!
      const colors = ['#00d9ff', '#ff6b9d', '#00ff88'];

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: colors
      });

      // Extra burst for streaks
      if (streak >= 3) {
        setTimeout(() => {
          confetti({
            particleCount: 50,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors
          });
          confetti({
            particleCount: 50,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: colors
          });
        }, 200);
      }
    }
  }, [isAnswered, isCorrect, streak]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col safe-top safe-bottom"
    >
      {/* Top Bar */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="px-4 pt-4 pb-2"
      >
        <div className="flex items-center justify-between mb-3">
          {/* Brain Power */}
          <div className="flex-1 mr-4">
            <ProgressBar brainPower={brainPower} />
          </div>

          {/* Streak Badge */}
          <StreakBadge streak={streak} />

          {/* End Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onEnd}
            className="ml-3 px-4 py-2 text-sm font-medium text-gray-400
                       hover:text-white transition-colors rounded-lg
                       hover:bg-white/10"
          >
            I'm Done
          </motion.button>
        </div>
      </motion.div>

      {/* Question Area */}
      <div className="flex-1 px-4 py-6 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <QuestionCard
              question={question}
              questionNumber={questionNumber}
            />

            {/* Answer Buttons */}
            <div className="mt-8 space-y-3">
              {answerLetters.map((letter, index) => (
                <motion.div
                  key={letter}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <AnswerButton
                    letter={letter}
                    text={question.choices[letter]}
                    onClick={() => onAnswer(letter)}
                    disabled={isAnswered}
                    isSelected={selectedAnswer === letter}
                    isCorrect={isAnswered ? letter === question.correctAnswer : null}
                    showResult={isAnswered}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Feedback Modal */}
      <FeedbackModal
        isOpen={isAnswered}
        isCorrect={isCorrect}
        slangResponse={slangResponse}
        explanation={question.explanation}
        streak={streak}
        onNext={onNext}
      />
    </motion.div>
  );
}

export default QuizScreen;
