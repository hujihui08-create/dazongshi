import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Smartphone, Shield } from 'lucide-react';

interface BindPhoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBind: (phone: string, code: string) => void;
}

export function BindPhoneModal({ isOpen, onClose, onBind }: BindPhoneModalProps) {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [isSending, setIsSending] = useState(false);

  // 倒计时逻辑
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // 关闭时重置状态
  useEffect(() => {
    if (!isOpen) {
      setPhone('');
      setCode('');
      setCountdown(0);
      setIsSending(false);
    }
  }, [isOpen]);

  const handleSendCode = useCallback(() => {
    if (phone.length !== 11 || countdown > 0) return;
    
    setIsSending(true);
    // 模拟发送验证码
    setTimeout(() => {
      setIsSending(false);
      setCountdown(60);
    }, 500);
  }, [phone, countdown]);

  const handleBind = useCallback(() => {
    if (phone.length === 11 && code.length === 6) {
      onBind(phone, code);
    }
  }, [phone, code, onBind]);

  const isPhoneValid = phone.length === 11;
  const isCodeValid = code.length === 6;
  const canBind = isPhoneValid && isCodeValid;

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
            className="w-full bg-white rounded-t-2xl p-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-[#0F172A]">绑定手机号</h3>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-1"
              >
                <X size={20} className="text-[#64748B]" />
              </motion.button>
            </div>

            {/* Description */}
            <p className="text-sm text-[#64748B] mb-6">
              绑定手机号后可享受更多服务，保障账户安全
            </p>

            {/* Phone Input */}
            <div className="mb-4">
              <label className="text-sm text-[#64748B] mb-2 block">手机号码</label>
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100">
                <Smartphone size={18} className="text-[#94A3B8]" />
                <span className="text-sm text-[#334155] font-medium">+86</span>
                <div className="w-px h-4 bg-slate-200" />
                <input
                  type="tel"
                  placeholder="请输入手机号"
                  maxLength={11}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  className="flex-1 bg-transparent text-sm text-[#334155] placeholder:text-[#94A3B8] focus:outline-none tabular-nums"
                />
              </div>
            </div>

            {/* Verification Code Input */}
            <div className="mb-6">
              <label className="text-sm text-[#64748B] mb-2 block">验证码</label>
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100">
                <Shield size={18} className="text-[#94A3B8]" />
                <input
                  type="tel"
                  placeholder="请输入验证码"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                  className="flex-1 bg-transparent text-sm text-[#334155] placeholder:text-[#94A3B8] focus:outline-none tabular-nums"
                />
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendCode}
                  disabled={!isPhoneValid || countdown > 0 || isSending}
                  className={`text-sm font-medium whitespace-nowrap ${
                    isPhoneValid && countdown === 0 && !isSending
                      ? 'text-[#2563EB]'
                      : 'text-[#94A3B8]'
                  }`}
                >
                  {isSending
                    ? '发送中...'
                    : countdown > 0
                    ? `${countdown}s后重发`
                    : '获取验证码'}
                </motion.button>
              </div>
            </div>

            {/* Bind Button */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleBind}
              disabled={!canBind}
              className={`w-full py-3 rounded-xl text-sm font-medium transition-colors ${
                canBind
                  ? 'bg-[#2563EB] text-white shadow-md shadow-blue-500/20'
                  : 'bg-slate-100 text-[#94A3B8]'
              }`}
            >
              确认绑定
            </motion.button>

            {/* Privacy Notice */}
            <p className="text-xs text-[#94A3B8] text-center mt-4">
              点击确认绑定即表示您同意《用户协议》和《隐私政策》
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default BindPhoneModal;
