import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Eye, EyeOff, Shield, CheckCircle } from 'lucide-react';

interface EditPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (oldPassword: string, newPassword: string) => void;
}

export function EditPasswordModal({ isOpen, onClose, onConfirm }: EditPasswordModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // 关闭时重置状态
  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setShowOldPassword(false);
      setShowNewPassword(false);
      setShowConfirmPassword(false);
    }
  }, [isOpen]);

  const handleVerifyOldPassword = () => {
    if (oldPassword.length >= 6) {
      setStep(2);
    }
  };

  const handleConfirm = () => {
    if (newPassword.length >= 6 && newPassword === confirmPassword) {
      onConfirm(oldPassword, newPassword);
    }
  };

  const passwordStrength = (password: string): { level: number; text: string; color: string } => {
    if (password.length === 0) return { level: 0, text: '', color: '' };
    if (password.length < 6) return { level: 1, text: '太短', color: '#EF4444' };
    
    let score = 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;

    if (score <= 2) return { level: 2, text: '弱', color: '#EF4444' };
    if (score <= 4) return { level: 3, text: '中', color: '#F59E0B' };
    return { level: 4, text: '强', color: '#10B981' };
  };

  const strength = passwordStrength(newPassword);
  const passwordsMatch = newPassword === confirmPassword && confirmPassword.length > 0;
  const canConfirm = newPassword.length >= 6 && passwordsMatch;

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
                {step === 1 ? '验证身份' : '设置新密码'}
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
                <p className="text-sm text-[#64748B] mb-6">
                  为了账户安全，请先验证原密码
                </p>

                {/* 原密码输入 */}
                <div className="mb-6">
                  <label className="text-sm text-[#64748B] mb-2 block">原密码</label>
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100 focus-within:border-[#2563EB] focus-within:ring-1 focus-within:ring-[#2563EB]/20 transition-all">
                    <Lock size={18} className="text-[#94A3B8]" />
                    <input
                      type={showOldPassword ? 'text' : 'password'}
                      placeholder="请输入原密码"
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      className="flex-1 bg-transparent text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
                    />
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setShowOldPassword(!showOldPassword)}
                      className="p-1"
                    >
                      {showOldPassword ? (
                        <EyeOff size={16} className="text-[#94A3B8]" />
                      ) : (
                        <Eye size={16} className="text-[#94A3B8]" />
                      )}
                    </motion.button>
                  </div>
                </div>

                {/* 下一步按钮 */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleVerifyOldPassword}
                  disabled={oldPassword.length < 6}
                  className={`w-full py-3 rounded-xl text-sm font-medium transition-colors ${
                    oldPassword.length >= 6
                      ? 'bg-[#2563EB] text-white shadow-md shadow-blue-500/20'
                      : 'bg-slate-100 text-[#94A3B8]'
                  }`}
                >
                  下一步
                </motion.button>
              </>
            ) : (
              <>
                {/* 新密码输入 */}
                <div className="mb-4">
                  <label className="text-sm text-[#64748B] mb-2 block">新密码</label>
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100 focus-within:border-[#2563EB] focus-within:ring-1 focus-within:ring-[#2563EB]/20 transition-all">
                    <Shield size={18} className="text-[#94A3B8]" />
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      placeholder="请输入新密码（至少6位）"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="flex-1 bg-transparent text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
                    />
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="p-1"
                    >
                      {showNewPassword ? (
                        <EyeOff size={16} className="text-[#94A3B8]" />
                      ) : (
                        <Eye size={16} className="text-[#94A3B8]" />
                      )}
                    </motion.button>
                  </div>
                  {/* 密码强度 */}
                  {newPassword.length > 0 && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full transition-all duration-300"
                          style={{
                            width: `${(strength.level / 4) * 100}%`,
                            backgroundColor: strength.color,
                          }}
                        />
                      </div>
                      <span className="text-xs" style={{ color: strength.color }}>
                        {strength.text}
                      </span>
                    </div>
                  )}
                </div>

                {/* 确认密码输入 */}
                <div className="mb-6">
                  <label className="text-sm text-[#64748B] mb-2 block">确认新密码</label>
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100 focus-within:border-[#2563EB] focus-within:ring-1 focus-within:ring-[#2563EB]/20 transition-all">
                    <CheckCircle size={18} className="text-[#94A3B8]" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="请再次输入新密码"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="flex-1 bg-transparent text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
                    />
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="p-1"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={16} className="text-[#94A3B8]" />
                      ) : (
                        <Eye size={16} className="text-[#94A3B8]" />
                      )}
                    </motion.button>
                  </div>
                  {/* 密码匹配提示 */}
                  {confirmPassword.length > 0 && (
                    <div className="mt-1.5 flex items-center gap-1">
                      {passwordsMatch ? (
                        <>
                          <CheckCircle size={12} className="text-[#10B981]" />
                          <span className="text-xs text-[#10B981]">密码一致</span>
                        </>
                      ) : (
                        <span className="text-xs text-[#EF4444]">密码不一致</span>
                      )}
                    </div>
                  )}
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

export default EditPasswordModal;
