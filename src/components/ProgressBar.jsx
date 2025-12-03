import { motion } from 'framer-motion';

function ProgressBar({ brainPower, maxPower = 1000 }) {
  // Calculate percentage (cap at 100%)
  const percentage = Math.min((brainPower / maxPower) * 100, 100);

  return (
    <div className="w-full">
      {/* Label */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-gray-400 flex items-center gap-1">
          <span>⚡</span> Brain Power
        </span>
        <motion.span
          key={brainPower}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          className="text-sm font-bold text-accent-teal"
        >
          {brainPower}
        </motion.span>
      </div>

      {/* Progress Bar Container */}
      <div className="h-3 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          className="h-full bg-gradient-to-r from-accent-teal to-accent-pink rounded-full"
          style={{
            boxShadow: '0 0 10px rgba(0, 217, 255, 0.5)'
          }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
