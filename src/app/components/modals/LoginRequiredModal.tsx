import { motion, AnimatePresence } from 'framer-motion';
import { Lock, MessageSquare, KeyRound, MessageCircle } from 'lucide-react';

interface LoginRequiredModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (type: 'sms' | 'password' | 'wechat') => void;
}

export function LoginRequiredModal({ isOpen, onClose, onLogin }: LoginRequiredModalProps) {
  const loginOptions = [
    {
      key: 'sms' as const,
      label: '验证码登录',
      icon: MessageSquare,
      color: '#2563EB',
    },
    {
      key: 'password' as const,
      label: '密码登录',
      icon: KeyRound,
      color: '#2563EB',
    },
    {
      key: 'wechat' as const,
      label: '微信一键登录',
      icon: MessageCircle,
      color: '#10B981',
    },
  ];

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
            {/* 锁图标 */}
            <div className="flex justify-center mb-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.1 }}
                className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center"
              >
                <Lock size={28} className="text-[#64748B]" />
              </motion.div>
            </div>

            {/* 提示文字 */}
            <p className="text-center text-[#334155] text-base mb-6">
              非主力合约需要登录后查看
            </p>

            {/* 登录选项 */}
            <div className="space-y-3">
              {loginOptions.map((option, index) => (
                <motion.button
                  key={option.key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + index * 0.05 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onLogin(option.key)}
                  className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border border-slate-100 bg-white hover:bg-slate-50 transition-colors"
                >
                  <option.icon size={20} style={{ color: option.color }} />
                  <span className="flex-1 text-left text-sm font-medium text-[#0F172A]">
                    {option.label}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* 取消按钮 */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={onClose}
              className="w-full mt-4 py-3.5 rounded-xl bg-slate-100 text-[#64748B] text-sm font-medium"
            >
              暂不登录
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LoginRequiredModal;
