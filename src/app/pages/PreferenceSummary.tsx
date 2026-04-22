import { motion } from 'framer-motion';
import { ArrowLeft, X, Bell } from 'lucide-react';
import { GlassCard, AnimatedItem } from '../components/design-system';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export function PreferenceSummary() {
  const navigate = useNavigate();
  const [preferences, setPreferences] = useState({
    varieties: ['螺纹钢', '铜', '大豆'],
    sectors: ['黑色金属', '有色金属'],
    contentTypes: ['新闻', '政策', '分析'],
  });
  const [settings, setSettings] = useState({
    pushNotification: true,
    alertNotification: true,
  });

  const removePreference = (category: keyof typeof preferences, item: string) => {
    setPreferences((prev) => ({
      ...prev,
      [category]: prev[category].filter((i) => i !== item),
    }));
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
        <h1 className="flex-1 text-center text-lg font-bold text-[#0F172A]">我的偏好</h1>
        <div className="w-10" />
      </header>

      {/* 偏好标签 */}
      <div className="px-4 pb-24">
        <div className="mb-4">
          <AnimatedItem index={0}>
            <GlassCard>
              <div className="mb-4">
                <h2 className="text-sm font-medium text-[#334155] mb-3">关注品种：</h2>
                <div className="flex flex-wrap gap-2">
                  {preferences.varieties.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] text-sm flex items-center gap-1"
                    >
                      {item}
                      <motion.button
                        whileTap={{ scale: 0.8 }}
                        onClick={() => removePreference('varieties', item)}
                      >
                        <X size={14} />
                      </motion.button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <h2 className="text-sm font-medium text-[#334555] mb-3">关注板块：</h2>
                <div className="flex flex-wrap gap-2">
                  {preferences.sectors.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-full bg-[#10B981]/10 text-[#10B981] text-sm flex items-center gap-1"
                    >
                      {item}
                      <motion.button
                        whileTap={{ scale: 0.8 }}
                        onClick={() => removePreference('sectors', item)}
                      >
                        <X size={14} />
                      </motion.button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-medium text-[#334555] mb-3">内容偏好：</h2>
                <div className="flex flex-wrap gap-2">
                  {preferences.contentTypes.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-full bg-[#F59E0B]/10 text-[#F59E0B] text-sm flex items-center gap-1"
                    >
                      {item}
                      <motion.button
                        whileTap={{ scale: 0.8 }}
                        onClick={() => removePreference('contentTypes', item)}
                      >
                        <X size={14} />
                      </motion.button>
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          </AnimatedItem>
        </div>

        {/* 推荐设置 */}
        <div className="mb-4">
          <AnimatedItem index={1}>
            <GlassCard>
              <div className="text-[15px] font-semibold text-[#0F172A] mb-4">推荐设置</div>
              
              <div className="flex items-center justify-between py-3 border-b border-slate-50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 flex items-center justify-center">
                    <Bell size={16} className="text-[#2563EB]" />
                  </div>
                  <span className="text-sm text-[#334555]">推送通知</span>
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSettings(s => ({ ...s, pushNotification: !s.pushNotification }))}
                  className={`w-12 h-6 rounded-full transition-colors relative ${
                    settings.pushNotification ? 'bg-[#2563EB]' : 'bg-slate-200'
                  }`}
                >
                  <motion.div
                    className="w-5 h-5 rounded-full bg-white shadow-sm absolute top-0.5"
                    animate={{ left: settings.pushNotification ? '26px' : '2px' }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </div>

              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EF4444]/10 flex items-center justify-center">
                    <Bell size={16} className="text-[#EF4444]" />
                  </div>
                  <span className="text-sm text-[#334555]">预警提醒</span>
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSettings(s => ({ ...s, alertNotification: !s.alertNotification }))}
                  className={`w-12 h-6 rounded-full transition-colors relative ${
                    settings.alertNotification ? 'bg-[#2563EB]' : 'bg-slate-200'
                  }`}
                >
                  <motion.div
                    className="w-5 h-5 rounded-full bg-white shadow-sm absolute top-0.5"
                    animate={{ left: settings.alertNotification ? '26px' : '2px' }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </div>
            </GlassCard>
          </AnimatedItem>
        </div>

        {/* 重新选择偏好 */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          className="w-full py-3 rounded-xl bg-white border border-slate-100 text-[#64748B] text-sm font-medium"
        >
          重新选择偏好
        </motion.button>
      </div>
    </div>
  );
}

export default PreferenceSummary;
