import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, X } from 'lucide-react';

interface EditNicknameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (nickname: string) => void;
  currentNickname: string;
}

const MAX_LENGTH = 20;

export function EditNicknameModal({ isOpen, onClose, onConfirm, currentNickname }: EditNicknameModalProps) {
  const [nickname, setNickname] = useState(currentNickname);
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setNickname(currentNickname);
    }
  }, [isOpen, currentNickname]);

  useEffect(() => {
    const trimmed = nickname.trim();
    setIsValid(trimmed.length > 0 && trimmed.length <= MAX_LENGTH && trimmed !== currentNickname);
  }, [nickname, currentNickname]);

  const handleClose = () => {
    setNickname(currentNickname);
    onClose();
  };

  const handleConfirm = () => {
    const trimmed = nickname.trim();
    if (isValid) {
      onConfirm(trimmed);
    }
  };

  const handleClear = () => {
    setNickname('');
  };

  const charCount = nickname.trim().length;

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
            {/* 图标 */}
            <div className="flex justify-center mb-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.1 }}
                className="w-14 h-14 rounded-full bg-[#EFF6FF] flex items-center justify-center"
              >
                <User size={24} className="text-[#2563EB]" />
              </motion.div>
            </div>

            {/* 标题 */}
            <h3 className="text-lg font-bold text-[#0F172A] text-center mb-2">
              修改昵称
            </h3>

            {/* 当前昵称提示 */}
            <p className="text-sm text-[#64748B] text-center mb-6">
              当前昵称：<span className="text-[#334155]">{currentNickname}</span>
            </p>

            {/* 输入框 */}
            <div className="mb-6">
              <label className="text-sm text-[#64748B] mb-2 block">
                新昵称
              </label>
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100 focus-within:border-[#2563EB] focus-within:ring-1 focus-within:ring-[#2563EB]/20 transition-all">
                <input
                  type="text"
                  placeholder="请输入新昵称"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  maxLength={MAX_LENGTH}
                  autoFocus
                  className="flex-1 bg-transparent text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
                />
                {nickname && (
                  <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleClear}
                    className="p-0.5 rounded-full bg-slate-200 hover:bg-slate-300 transition-colors"
                  >
                    <X size={12} className="text-[#64748B]" />
                  </motion.button>
                )}
              </div>
              {/* 字符计数 */}
              <div className="flex justify-end mt-1.5">
                <span className={`text-xs ${charCount > MAX_LENGTH ? 'text-[#EF4444]' : 'text-[#94A3B8]'}`}>
                  {charCount}/{MAX_LENGTH}
                </span>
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
                whileTap={{ scale: isValid ? 0.97 : 1 }}
                onClick={handleConfirm}
                disabled={!isValid}
                className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
                  isValid
                    ? 'bg-[#2563EB] text-white shadow-md shadow-blue-500/20'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                确认修改
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default EditNicknameModal;
