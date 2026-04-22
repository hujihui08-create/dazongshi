import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, MessageSquare } from 'lucide-react';
import { GlassCard } from '../components/design-system';
import { useNavigate } from 'react-router-dom';
import { RegisterSuccessModal } from '../components/modals/RegisterSuccessModal';
import { BindPhoneModal } from '../components/modals/BindPhoneModal';

export function Login() {
  const navigate = useNavigate();
  const [loginType, setLoginType] = useState<'code' | 'password'>('code');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [showRegisterSuccess, setShowRegisterSuccess] = useState(false);
  const [showBindPhone, setShowBindPhone] = useState(false);

  const sendCode = () => {
    if (countdown === 0 && phone) {
      setCountdown(60);
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      {/* NavBar */}
      <header className="flex items-center p-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate(-1)}
          className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
        >
          <ArrowLeft size={18} className="text-[#64748B]" />
        </motion.button>
      </header>

      {/* Logo区域 */}
      <div className="flex flex-col items-center py-8">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#3B82F6] flex items-center justify-center shadow-lg mb-4">
          <span className="text-white text-2xl font-bold">大</span>
        </div>
        <h1 className="text-xl font-bold text-[#0F172A]">大宗师</h1>
        <p className="text-sm text-[#64748B] mt-1">大宗商品数据服务平台</p>
      </div>

      {/* 登录表单 */}
      <div className="px-6">
        <GlassCard>
          {/* 登录方式切换 */}
          <div className="flex gap-4 mb-6 border-b border-slate-100">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setLoginType('code')}
              className={`pb-3 text-sm font-medium transition-colors relative ${
                loginType === 'code' ? 'text-[#2563EB]' : 'text-[#64748B]'
              }`}
            >
              验证码登录
              {loginType === 'code' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB] rounded-full" />
              )}
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setLoginType('password')}
              className={`pb-3 text-sm font-medium transition-colors relative ${
                loginType === 'password' ? 'text-[#2563EB]' : 'text-[#64748B]'
              }`}
            >
              密码登录
              {loginType === 'password' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB] rounded-full" />
              )}
            </motion.button>
          </div>

          {/* 手机号输入 */}
          <div className="mb-4">
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100">
              <span className="text-sm text-[#334155]">🇨🇳 +86</span>
              <span className="text-slate-300">|</span>
              <input
                type="tel"
                placeholder="请输入手机号"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="flex-1 bg-transparent text-sm text-[#334155] placeholder:text-[#94A3B8] focus:outline-none"
              />
            </div>
          </div>

          {/* 验证码/密码输入 */}
          <div className="mb-6">
            {loginType === 'code' ? (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100">
                <input
                  type="text"
                  placeholder="请输入验证码"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-[#334155] placeholder:text-[#94A3B8] focus:outline-none"
                />
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={sendCode}
                  disabled={countdown > 0 || !phone}
                  className={`text-xs font-medium whitespace-nowrap ${
                    countdown > 0 || !phone
                      ? 'text-[#94A3B8]'
                      : 'text-[#2563EB]'
                  }`}
                >
                  {countdown > 0 ? `${countdown}s` : '获取验证码'}
                </motion.button>
              </div>
            ) : (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="请输入密码"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-[#334555] placeholder:text-[#94A3B8] focus:outline-none"
                />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[#64748B]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </motion.button>
              </div>
            )}
          </div>

          {/* 登录按钮 */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              // 模拟登录成功，显示注册成功弹窗
              setShowRegisterSuccess(true);
            }}
            className="w-full py-3 rounded-xl bg-[#2563EB] text-white text-sm font-medium shadow-md shadow-blue-500/20 mb-4"
          >
            登录 / 注册
          </motion.button>

          {/* 忘记密码 */}
          {loginType === 'password' && (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/forgot-password')}
              className="text-xs text-[#64748B] mb-4"
            >
              忘记密码？
            </motion.button>
          )}
        </GlassCard>

        {/* 其他登录方式 */}
        <div className="mt-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-xs text-[#94A3B8]">其他登录方式</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              // 微信登录后，需要绑定手机号
              setShowBindPhone(true);
            }}
            className="w-full py-3 rounded-xl bg-[#10B981] text-white text-sm font-medium flex items-center justify-center gap-2"
          >
            <MessageSquare size={16} />
            微信一键登录
          </motion.button>
        </div>

        {/* 用户协议 */}
        <p className="text-xs text-[#94A3B8] text-center mt-6">
          登录即表示同意
          <span className="text-[#2563EB] cursor-pointer" onClick={() => navigate('/user-agreement')}>《用户协议》</span>
          和
          <span className="text-[#2563EB] cursor-pointer" onClick={() => navigate('/privacy-policy')}>《隐私政策》</span>
        </p>
      </div>

      {/* 注册成功弹窗 */}
      <RegisterSuccessModal
        isOpen={showRegisterSuccess}
        onClose={() => {
          setShowRegisterSuccess(false);
          navigate(-1);
        }}
        onSetPreference={() => {
          setShowRegisterSuccess(false);
          navigate('/settings');
        }}
      />

      {/* 绑定手机号弹窗 */}
      <BindPhoneModal
        isOpen={showBindPhone}
        onClose={() => setShowBindPhone(false)}
        onBind={(phone, code) => {
          console.log('Bind phone:', phone, code);
          setShowBindPhone(false);
          navigate(-1);
        }}
      />
    </div>
  );
}

export default Login;
