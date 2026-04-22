import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, BellOff } from 'lucide-react';

interface UnfollowConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  varietyName: string;
}

export function UnfollowConfirmModal({ isOpen, onClose, onConfirm, varietyName }: UnfollowConfirmModalProps) {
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
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-white rounded-2xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 警告图标 */}
            <div className="flex justify-center mb-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.1 }}
                className="w-14 h-14 rounded-full bg-[#FEF3C7] flex items-center justify-center"
              >
                <AlertTriangle size={24} className="text-[#F59E0B]" />
              </motion.div>
            </div>

            {/* 标题 */}
            <h3 className="text-lg font-bold text-[#0F172A] text-center mb-2">
              取消关注确认
            </h3>

            {/* 品种名称 */}
            <div className="flex justify-center mb-3">
              <span className="px-3 py-1 rounded-lg bg-[#F8FAFC] text-[#2563EB] text-sm font-medium">
                {varietyName}
              </span>
            </div>

            {/* 警告提示 */}
            <div className="flex items-start gap-2 mb-6 p-3 rounded-xl bg-[#FEF3C7]/30">
              <BellOff size={16} className="text-[#F59E0B] mt-0.5 flex-shrink-0" />
              <p className="text-sm text-[#92400E]">
                取消关注后，您将不再接收该品种的价格预警和行情推送通知
              </p>
            </div>

            {/* 按钮组 */}
            <div className="flex gap-3">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={onClose}
                className="flex-1 py-3 rounded-xl bg-slate-100 text-[#64748B] text-sm font-medium"
              >
                暂不取消
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={onConfirm}
                className="flex-1 py-3 rounded-xl bg-[#EF4444] text-white text-sm font-medium shadow-md shadow-red-500/20"
              >
                确认取消关注
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default UnfollowConfirmModal;
