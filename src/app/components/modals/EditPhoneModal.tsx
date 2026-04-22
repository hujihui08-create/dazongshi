import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Smartphone, Shield, Eye, EyeOff } from 'lucide-react';

interface EditPhoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (newPhone: string, code: string) => void;
  currentPhone: string;
}

export function EditPhoneModal({ isOpen, onClose, onConfirm, currentPhone }: EditPhoneModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [newPhone, setNewPhone] = useState('');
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
      setStep(1);
      setPassword('');
      setShowPassword(false);
      setNewPhone('');
      setCode('');
      setCountdown(0);
      setIsSending(false);
    }
  }, [isOpen]);

  const handleVerifyPassword = () => {
    if (password.length >= 6) {
      setStep(2);
    }
  };

  const handleSendCode = useCallback(() => {
    if (newPhone.length !== 11 || countdown > 0) return;
    
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setCountdown(60);
    }, 500);
  }, [newPhone, countdown]);

  const handleConfirm = () => {
    if (newPhone.length === 11 && code.length === 6) {
      onConfirm(newPhone, code);
    }
  };

  const isPhoneValid = newPhone.length === 11;
  const isCodeValid = code.length === 6;
  const canConfirm = isPhoneValid && isCodeValid;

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
                {step === 1 ? '验证身份' : '修改手机号'}
              </h3>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-1"
              >
                <X size={20} className="text-[#64748B]" />
              </motion.button>
            </div>

            {step === 1 ? (
              <>
                {/* 当前手机号提示 */}
                <p className="text-sm text-[#64748B] mb-6">
                  当前手机号：<span className="text-[#334155] font-medium">{currentPhone}</span>
                  <br />
                  请输入登录密码验证身份
                </p>

                {/* 密码输入 */}
                <div className="mb-6">
                  <label className="text-sm text-[#64748B] mb-2 block">登录密码</label>
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100 focus-within:border-[#2563EB] focus-within:ring-1 focus-within:ring-[#2563EB]/20 transition-all">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="请输入登录密码"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="flex-1 bg-transparent text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
                    />
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setShowPassword(!showPassword)}
                      className="p-1"
                    >
                      {showPassword ? (
                        <EyeOff size={16} className="text-[#94A3B8]" />
                      ) : (
                        <Eye size={16} className="text-[#94A3B8]" />
                      )}
                    </motion.button>
                  </div>
                </div>

                {/* 验证按钮 */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleVerifyPassword}
                  disabled={password.length < 6}
                  className={`w-full py-3 rounded-xl text-sm font-medium transition-colors ${
                    password.length >= 6
                      ? 'bg-[#2563EB] text-white shadow-md shadow-blue-500/20'
                      : 'bg-slate-100 text-[#94A3B8]'
                  }`}
                >
                  下一步
                </motion.button>
              </>
            ) : (
              <>
                {/* 新手机号输入 */}
                <div className="mb-4">
                  <label className="text-sm text-[#64748B] mb-2 block">新手机号码</label>
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100">
                    <Smartphone size={18} className="text-[#94A3B8]" />
                    <span className="text-sm text-[#334155] font-medium">+86</span>
                    <div className="w-px h-4 bg-slate-200" />
                    <input
                      type="tel"
                      placeholder="请输入新手机号"
                      maxLength={11}
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value.replace(/\D/g, ''))}
                      className="flex-1 bg-transparent text-sm text-[#334155] placeholder:text-[#94A3B8] focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                {/* 验证码输入 */}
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

                {/* 按钮组 */}
                <div className="flex gap-3">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 rounded-xl bg-slate-100 text-[#64748B] text-sm font-medium"
                  >
                    上一步
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleConfirm}
                    disabled={!canConfirm}
                    className={`flex-1 py-3 rounded-xl text-sm font-medium transition-colors ${
                      canConfirm
                        ? 'bg-[#2563EB] text-white shadow-md shadow-blue-500/20'
                        : 'bg-slate-100 text-[#94A3B8]'
                    }`}
                  >
                    确认修改
                  </motion.button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default EditPhoneModal;
