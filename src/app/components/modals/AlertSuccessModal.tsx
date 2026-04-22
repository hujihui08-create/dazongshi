import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Bell } from 'lucide-react';

interface AlertInfo {
  targetName?: string;
  condition?: string;
  threshold?: string;
}

interface AlertSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  alertInfo?: AlertInfo;
}

export function AlertSuccessModal({ isOpen, onClose, alertInfo }: AlertSuccessModalProps) {
  const { targetName = '螺纹钢', condition = '突破', threshold = '3500' } = alertInfo || {};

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
            {/* Success Icon */}
            <div className="flex justify-center mb-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 0.1 }}
                className="w-16 h-16 rounded-full bg-[#10B981]/10 flex items-center justify-center"
              >
                <CheckCircle2 size={32} className="text-[#10B981]" />
              </motion.div>
            </div>

            {/* Success Message */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-6"
            >
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                预警设置成功
              </h3>
              <p className="text-sm text-[#64748B]">
                当{targetName}价格{condition}{threshold}时，我们将第一时间通知您
              </p>
            </motion.div>

            {/* Alert Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#F8FAFC] rounded-xl p-4 mb-6 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-[#2563EB]/10 flex items-center justify-center flex-shrink-0">
                <Bell size={18} className="text-[#2563EB]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#0F172A] truncate">
                  {targetName} {condition} {threshold}
                </p>
                <p className="text-xs text-[#94A3B8]">价格预警 · 实时监控中</p>
              </div>
            </motion.div>

            {/* Confirm Button */}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              whileTap={{ scale: 0.97 }}
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-[#2563EB] text-white text-sm font-medium shadow-md shadow-blue-500/20"
            >
              我知道了
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AlertSuccessModal;
