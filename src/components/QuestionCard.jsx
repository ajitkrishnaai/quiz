import { motion } from 'framer-motion';

function QuestionCard({ question, questionNumber }) {
  return (
    <motion.div
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -50, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="w-full"
    >
      {/* Unit/Topic Tag */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs font-medium px-3 py-1 rounded-full bg-accent-teal/20 text-accent-teal">
          Unit {question.unit}
        </span>
        <span className="text-xs text-gray-500">
          {question.topic}
        </span>
      </div>

      {/* Question Number */}
      <p className="text-sm text-gray-500 mb-2">
        Question {questionNumber}
      </p>

      {/* Question Text */}
      <h2 className="text-xl md:text-2xl font-semibold text-white leading-relaxed">
        {question.question}
      </h2>
    </motion.div>
  );
}

export default QuestionCard;
