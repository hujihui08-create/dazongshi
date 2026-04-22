import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

interface DeleteAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteAlertModal({ isOpen, onClose, onConfirm }: DeleteAlertModalProps) {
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
              <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mb-4">
                <AlertCircle size={28} className="text-[#EF4444]" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                确认删除预警
              </h3>

              {/* Message */}
              <p className="text-sm text-[#64748B] mb-6">
                删除后将不再接收该预警通知，此操作不可恢复
              </p>

              {/* Buttons */}
              <div className="flex gap-3 w-full">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl bg-slate-100 text-[#64748B] text-sm font-medium"
                >
                  取消
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={onConfirm}
                  className="flex-1 py-3 rounded-xl bg-[#EF4444] text-white text-sm font-medium shadow-md shadow-red-500/20"
                >
                  确认删除
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default DeleteAlertModal;
