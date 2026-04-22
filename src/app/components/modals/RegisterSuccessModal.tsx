import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Sparkles, Settings, Clock } from 'lucide-react';

interface RegisterSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSetPreference: () => void;
}

export function RegisterSuccessModal({ isOpen, onClose, onSetPreference }: RegisterSuccessModalProps) {
  // 注册奖励积分
  const bonusPoints = 100;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-end"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-full bg-white rounded-t-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center text-center">
              {/* Success Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 0.1 }}
                className="w-20 h-20 rounded-full bg-[#ECFDF5] flex items-center justify-center mb-4"
              >
                <CheckCircle2 size={40} className="text-[#10B981]" />
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-bold text-[#0F172A] mb-1">
                注册成功
              </h3>
              <p className="text-sm text-[#64748B] mb-6">
                欢迎加入大宗师，开启您的大宗商品之旅
              </p>

              {/* Bonus Points Card */}
              <div className="w-full bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-5 mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Sparkles size={20} className="text-[#2563EB]" />
                  <span className="text-sm font-medium text-[#0F172A]">新用户注册奖励</span>
                </div>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl font-bold text-[#2563EB] tabular-nums">+{bonusPoints}</span>
                  <span className="text-sm text-[#64748B]">积分</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 w-full">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl bg-slate-100 text-[#64748B] text-sm font-medium flex items-center justify-center gap-2"
                >
                  <Clock size={16} />
                  稍后再说
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={onSetPreference}
                  className="flex-1 py-3 rounded-xl bg-[#2563EB] text-white text-sm font-medium shadow-md shadow-blue-500/20 flex items-center justify-center gap-2"
                >
                  <Settings size={16} />
                  去设置偏好
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default RegisterSuccessModal;
