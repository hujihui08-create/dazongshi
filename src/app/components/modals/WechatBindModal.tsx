import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, CheckCircle, AlertCircle, Unlink } from 'lucide-react';

interface WechatBindModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBind: () => void;
  onUnbind: () => void;
  isBound: boolean;
  wechatNickname?: string;
}

export function WechatBindModal({ isOpen, onClose, onBind, onUnbind, isBound, wechatNickname }: WechatBindModalProps) {
  const [showUnbindConfirm, setShowUnbindConfirm] = useState(false);

  // 关闭时重置状态
  useEffect(() => {
    if (!isOpen) {
      setShowUnbindConfirm(false);
    }
  }, [isOpen]);

  const handleUnbindClick = () => {
    setShowUnbindConfirm(true);
  };

  const handleConfirmUnbind = () => {
    onUnbind();
    setShowUnbindConfirm(false);
  };

  const handleCancelUnbind = () => {
    setShowUnbindConfirm(false);
  };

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
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-white rounded-2xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-[#0F172A]">
                微信{isBound ? '绑定' : '绑定'}
              </h3>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-1"
              >
                <X size={20} className="text-[#64748B]" />
              </motion.button>
            </div>

            {showUnbindConfirm ? (
              <>
                {/* 解绑确认 */}
                <div className="flex justify-center mb-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.1 }}
                    className="w-14 h-14 rounded-full bg-[#FEF2F2] flex items-center justify-center"
                  >
                    <AlertCircle size={24} className="text-[#EF4444]" />
                  </motion.div>
                </div>

                <h4 className="text-base font-semibold text-[#0F172A] text-center mb-2">
                  确认解绑微信？
                </h4>

                <p className="text-sm text-[#64748B] text-center mb-6">
                  解绑后将无法使用微信快速登录，需使用手机号登录
                </p>

                {/* 按钮组 */}
                <div className="flex gap-3">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleCancelUnbind}
                    className="flex-1 py-3 rounded-xl bg-slate-100 text-[#64748B] text-sm font-medium"
                  >
                    取消
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleConfirmUnbind}
                    className="flex-1 py-3 rounded-xl bg-[#EF4444] text-white text-sm font-medium shadow-md shadow-red-500/20"
                  >
                    确认解绑
                  </motion.button>
                </div>
              </>
            ) : isBound ? (
              <>
                {/* 已绑定状态 */}
                <div className="flex justify-center mb-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.1 }}
                    className="w-14 h-14 rounded-full bg-[#ECFDF5] flex items-center justify-center"
                  >
                    <CheckCircle size={24} className="text-[#10B981]" />
                  </motion.div>
                </div>

                <div className="text-center mb-2">
                  <h4 className="text-base font-semibold text-[#0F172A]">
                    已绑定微信
                  </h4>
                  {wechatNickname && (
                    <p className="text-sm text-[#64748B] mt-1">
                      微信昵称：{wechatNickname}
                    </p>
                  )}
                </div>

                <p className="text-sm text-[#64748B] text-center mb-6">
                  您可以使用微信快速登录账号
                </p>

                {/* 解绑按钮 */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleUnbindClick}
                  className="w-full py-3 rounded-xl border border-[#EF4444] text-[#EF4444] text-sm font-medium flex items-center justify-center gap-2"
                >
                  <Unlink size={16} />
                  解除绑定
                </motion.button>
              </>
            ) : (
              <>
                {/* 未绑定状态 */}
                <div className="flex justify-center mb-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.1 }}
                    className="w-14 h-14 rounded-full bg-[#ECFDF5] flex items-center justify-center"
                  >
                    <MessageCircle size={24} className="text-[#10B981]" />
                  </motion.div>
                </div>

                <h4 className="text-base font-semibold text-[#0F172A] text-center mb-2">
                  绑定微信账号
                </h4>

                <p className="text-sm text-[#64748B] text-center mb-6">
                  绑定微信后，您可以使用微信快速登录，更加便捷安全
                </p>

                {/* 绑定按钮 */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={onBind}
                  className="w-full py-3 rounded-xl bg-[#10B981] text-white text-sm font-medium shadow-md shadow-green-500/20 flex items-center justify-center gap-2"
                >
                  <MessageCircle size={16} />
                  立即绑定
                </motion.button>

                <p className="text-xs text-[#94A3B8] text-center mt-4">
                  点击绑定即表示您同意《微信授权协议》
                </p>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default WechatBindModal;
