import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Zap, Flame, Gift } from 'lucide-react';

interface CheckInSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  points: number;
  streakDays: number;
}

export function CheckInSuccessModal({ isOpen, onClose, points, streakDays }: CheckInSuccessModalProps) {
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
                签到成功
              </h3>
              <p className="text-sm text-[#64748B] mb-6">
                今日签到已完成，继续加油！
              </p>

              {/* Stats Cards */}
              <div className="flex gap-3 w-full mb-4">
                {/* Points Earned */}
                <div className="flex-1 bg-[#F8FAFC] rounded-xl p-4">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Zap size={16} className="text-[#2563EB]" />
                    <span className="text-xs text-[#64748B]">获得积分</span>
                  </div>
                  <span className="text-2xl font-bold text-[#2563EB] tabular-nums">+{points}</span>
                </div>

                {/* Streak Days */}
                <div className="flex-1 bg-[#F8FAFC] rounded-xl p-4">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Flame size={16} className="text-[#EF4444]" />
                    <span className="text-xs text-[#64748B]">连续签到</span>
                  </div>
                  <span className="text-2xl font-bold text-[#EF4444] tabular-nums">{streakDays}天</span>
                </div>
              </div>

              {/* Tomorrow Reward Preview */}
              <div className="w-full bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                    <Gift size={20} className="text-amber-500" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-[#0F172A]">明日签到奖励</p>
                    <p className="text-xs text-[#64748B]">连续签到可获得更多积分</p>
                  </div>
                </div>
              </div>

              {/* Confirm Button */}
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-[#2563EB] text-white text-sm font-medium shadow-md shadow-blue-500/20"
              >
                我知道了
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CheckInSuccessModal;
