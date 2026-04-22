import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Trash2 } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteAccountModal({ isOpen, onClose, onConfirm }: DeleteAccountModalProps) {
  const [confirmText, setConfirmText] = useState('');
  const expectedText = '确认注销';
  const isConfirmed = confirmText === expectedText;

  const handleClose = () => {
    setConfirmText('');
    onClose();
  };

  const handleConfirm = () => {
    if (isConfirmed) {
      onConfirm();
      setConfirmText('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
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
                className="w-14 h-14 rounded-full bg-[#FEF2F2] flex items-center justify-center"
              >
                <AlertTriangle size={24} className="text-[#EF4444]" />
              </motion.div>
            </div>

            {/* 标题 */}
            <h3 className="text-lg font-bold text-[#0F172A] text-center mb-2">
              注销账号确认
            </h3>

            {/* 警告内容 */}
            <div className="mb-6 space-y-3">
              <div className="flex items-start gap-2 p-3 rounded-xl bg-[#FEF2F2]">
                <Trash2 size={16} className="text-[#EF4444] mt-0.5 flex-shrink-0" />
                <div className="text-sm text-[#7F1D1D]">
                  <p className="font-medium mb-1">账号注销后，以下数据将被永久删除：</p>
                  <ul className="space-y-1 text-[#991B1B]">
                    <li>• 个人资料和账户信息</li>
                    <li>• 关注品种和预警设置</li>
                    <li>• 交易记录和收藏内容</li>
                    <li>• 历史浏览记录</li>
                  </ul>
                </div>
              </div>

              <p className="text-sm text-[#64748B] text-center">
                此操作不可恢复，请谨慎操作
              </p>
            </div>

            {/* 确认输入 */}
            <div className="mb-6">
              <label className="text-sm text-[#64748B] mb-2 block">
                请输入 <span className="text-[#EF4444] font-medium">"确认注销"</span> 以继续
              </label>
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100 focus-within:border-[#EF4444] focus-within:ring-1 focus-within:ring-[#EF4444]/20 transition-all">
                <input
                  type="text"
                  placeholder="确认注销"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
                />
              </div>
            </div>

            {/* 按钮组 */}
            <div className="flex gap-3">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleClose}
                className="flex-1 py-3 rounded-xl bg-slate-100 text-[#64748B] text-sm font-medium"
              >
                取消
              </motion.button>
              <motion.button
                whileTap={{ scale: isConfirmed ? 0.97 : 1 }}
                onClick={handleConfirm}
                disabled={!isConfirmed}
                className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
                  isConfirmed
                    ? 'bg-[#EF4444] text-white shadow-md shadow-red-500/20'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                确认注销
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default DeleteAccountModal;
