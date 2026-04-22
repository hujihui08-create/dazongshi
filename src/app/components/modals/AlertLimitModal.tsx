import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

interface AlertLimitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AlertLimitModal({ isOpen, onClose }: AlertLimitModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center text-center">
              {/* Warning Icon */}
              <div className="w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center mb-4">
                <AlertTriangle size={28} className="text-amber-500" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                预警数量已达上限
              </h3>

              {/* Message */}
              <p className="text-sm text-[#64748B] mb-6">
                免费用户最多可设置3个预警
              </p>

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

export default AlertLimitModal;
