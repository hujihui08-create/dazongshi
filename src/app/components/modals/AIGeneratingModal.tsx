import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface AIGeneratingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AIGeneratingModal({ isOpen, onClose }: AIGeneratingModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-full max-w-xs bg-white rounded-2xl p-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* AI Icon with Animation */}
            <div className="relative w-16 h-16 mx-auto mb-4">
              {/* Outer ring animation */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-[#2563EB]/20"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
              {/* Middle ring animation */}
              <motion.div
                className="absolute inset-2 rounded-full border-2 border-[#2563EB]/30"
                animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              />
              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Sparkles size={32} className="text-[#2563EB]" />
                </motion.div>
              </div>
            </div>

            {/* Loading dots */}
            <div className="flex justify-center gap-1 mb-4">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full bg-[#2563EB]"
                  animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>

            {/* Title */}
            <h3 className="text-base font-semibold text-[#0F172A] mb-2">
              AI正在生成文章
            </h3>

            {/* Description */}
            <p className="text-sm text-[#64748B] mb-6">
              预计需要30秒，请耐心等待...
            </p>

            {/* Cancel Button */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-[#F8FAFC] text-[#64748B] text-sm font-medium border border-slate-100 hover:bg-slate-100 transition-colors"
            >
              取消生成
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AIGeneratingModal;
