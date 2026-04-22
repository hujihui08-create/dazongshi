import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, AlertTriangle, Info } from 'lucide-react';
import { GlassCard, AnimatedItem } from '../components/design-system';
import { useNavigate } from 'react-router-dom';

// 消息数据
const notificationsData = {
  all: [
    { type: 'alert', title: '预警触发', content: '螺纹钢价格突破3,800元/吨', time: '2小时前', read: false },
    { type: 'system', title: '系统通知', content: '您关注的铜品种数据已更新', time: '昨天', read: false },
    { type: 'system', title: '系统通知', content: '积分到账通知：签到+10分', time: '04-13', read: true },
  ],
  alert: [
    { type: 'alert', title: '预警触发', content: '螺纹钢价格突破3,800元/吨', time: '2小时前', read: false },
  ],
  system: [
    { type: 'system', title: '系统通知', content: '您关注的铜品种数据已更新', time: '昨天', read: false },
    { type: 'system', title: '系统通知', content: '积分到账通知：签到+10分', time: '04-13', read: true },
  ],
};

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'alert', label: '预警通知' },
  { key: 'system', label: '系统通知' },
];

export function Notifications() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'all' | 'alert' | 'system'>('all');

  const currentData = notificationsData[activeTab];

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
        <h1 className="flex-1 text-center text-lg font-bold text-[#0F172A]">消息通知</h1>
        <div className="w-10" />
      </header>

      {/* Tab切换 */}
      <div className="px-4 mb-4">
        <AnimatedItem index={0}>
          <div className="flex gap-2 border-b border-slate-100">
            {tabs.map((tab) => (
              <motion.button
                key={tab.key}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`relative px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.key ? 'text-[#2563EB]' : 'text-[#64748B]'
                }`}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB] rounded-full" />
                )}
              </motion.button>
            ))}
          </div>
        </AnimatedItem>
      </div>

      {/* 消息列表 */}
      <div className="px-4 pb-24">
        <div className="space-y-3">
          {currentData.map((item, index) => (
            <AnimatedItem key={index} index={index + 1}>
              <motion.div
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  if (item.type === 'alert') {
                    navigate('/alerts');
                  } else {
                    navigate('/news');
                  }
                }}
                className={`cursor-pointer ${item.read ? 'opacity-60' : ''}`}
              >
                <GlassCard>
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      item.type === 'alert' ? 'bg-[#EF4444]/10' : 'bg-[#2563EB]/10'
                    }`}>
                      {item.type === 'alert' ? (
                        <AlertTriangle size={16} className="text-[#EF4444]" />
                      ) : (
                        <Info size={16} className="text-[#2563EB]" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-[#0F172A]">{item.title}</span>
                        {!item.read && (
                          <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                        )}
                      </div>
                      <div className="text-sm text-[#64748B] mt-1">{item.content}</div>
                      <div className="text-xs text-[#94A3B8] mt-2">{item.time}</div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Notifications;
