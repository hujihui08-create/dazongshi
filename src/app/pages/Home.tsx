import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, ChevronRight, TrendingUp, FileText, BarChart3, BellRing, Newspaper } from 'lucide-react';
import { GlassCard, AnimatedItem, ChangePercent } from '../components/design-system';
import { useNavigate } from 'react-router-dom';
import { CheckInSuccessModal } from '../components/modals/CheckInSuccessModal';

// 大宗指数数据
const indexData = [
  { id: '1', name: '黑色金属', value: 158.32, change: 1.37 },
  { id: '2', name: '有色金属', value: 234.56, change: -0.85 },
  { id: '3', name: '粮食', value: 178.90, change: 0.52 },
  { id: '4', name: '能源', value: 89.45, change: -1.25 },
  { id: '5', name: '化工', value: 112.30, change: 0.78 },
  { id: '6', name: '贵金属', value: 345.67, change: 2.15 },
];

// 功能入口数据
const featureEntries = [
  { name: '现货行情', icon: TrendingUp, color: 'from-blue-500 to-blue-600', path: '/market?tab=spot' },
  { name: '期货行情', icon: BarChart3, color: 'from-emerald-500 to-emerald-600', path: '/market?tab=futures' },
  { name: '资讯', icon: Newspaper, color: 'from-orange-500 to-orange-600', path: '/news' },
  { name: '预警设置', icon: BellRing, color: 'from-red-500 to-red-600', path: '/alerts', isInternal: true },
];

// 政策动态数据
const policyData = [
  { id: '1', title: '国务院发布钢铁行业碳减排新规', time: '10:30', type: 'policy' },
  { id: '2', title: '澳大利亚铁矿石发运量下降15%', time: '09:15', type: 'news' },
  { id: '3', title: '发改委调整成品油价格', time: '昨天', type: 'policy' },
];

// 我的关注数据
const watchlistData = [
  { id: '1', name: '螺纹钢', spec: 'HRB400', price: 3780, change: 0.53 },
  { id: '2', name: '铜', spec: '1#电解铜', price: 72560, change: -0.31 },
];

// 热门资讯数据
const hotNewsData = [
  { id: '1', title: '螺纹钢现货价格小幅上涨，市场观望情绪浓厚', source: '谷蚁AI·财联社', time: '2小时前' },
  { id: '2', title: '铁矿石期货主力合约收盘上涨1.42%', source: '上海证券报', time: '3小时前' },
  { id: '3', title: '焦炭市场供需双弱格局延续，短期或维持震荡', source: '我的钢铁网', time: '5小时前' },
];

interface HomeProps {
  onNavigateToAlerts?: () => void;
}

export function Home({ onNavigateToAlerts }: HomeProps = {}) {
  const navigate = useNavigate();
  const [showCheckInModal, setShowCheckInModal] = useState(false);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [streakDays, setStreakDays] = useState(7);

  return (
    <div className="pb-24 pt-4 px-4 bg-[#F8FAFC] min-h-screen font-sans">
      {/* NavBar */}
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold text-[#0F172A]">首页</h1>
        <div className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/notifications')}
            className="p-2 rounded-full bg-white border border-slate-100 shadow-sm relative"
          >
            <Bell size={18} className="text-[#64748B]" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#EF4444] rounded-full"></span>
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              if (!isCheckedIn) {
                setShowCheckInModal(true);
                setIsCheckedIn(true);
                setStreakDays(prev => prev + 1);
              }
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-medium shadow-md shadow-blue-500/20 ${
              isCheckedIn 
                ? 'bg-[#10B981] text-white' 
                : 'bg-[#2563EB] text-white'
            }`}
          >
            {isCheckedIn ? '已签到' : '签到'}
          </motion.button>
        </div>
      </header>

      {/* 大宗指数 - 横向滚动卡片 */}
      <div className="mb-4">
        <AnimatedItem index={0}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[15px] font-semibold text-[#0F172A]">大宗指数</span>
          </div>
        </AnimatedItem>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {indexData.map((item, index) => (
            <div
              key={item.id}
              onClick={() => navigate(`/index/${item.id}`)}
              className="flex-shrink-0 w-28 p-3 rounded-xl bg-white border border-slate-50 shadow-sm cursor-pointer active:scale-95 transition-transform"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="text-xs text-[#64748B] mb-1">{item.name}</div>
              <div className="text-lg font-bold text-[#0F172A] tabular-nums">
                {item.value.toFixed(2)}
              </div>
              <ChangePercent value={item.change} className="mt-1" />
            </div>
          ))}
        </div>
      </div>

      {/* 功能入口 */}
      <div className="mb-4">
        <AnimatedItem index={1}>
          <GlassCard>
            <div className="grid grid-cols-4 gap-4">
              {featureEntries.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    onClick={() => {
                      if (item.isInternal && onNavigateToAlerts) {
                        onNavigateToAlerts();
                      } else {
                        navigate(item.path);
                      }
                    }}
                    className="flex flex-col items-center gap-2 cursor-pointer active:scale-90 transition-transform"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                      <Icon size={22} className="text-white" />
                    </div>
                    <span className="text-xs text-[#334155]">{item.name}</span>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 政策动态 */}
      <div className="mb-4">
        <AnimatedItem index={2}>
          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[15px] font-semibold text-[#0F172A]">政策动态</span>
            </div>
            <div className="space-y-3">
              {policyData.map((item) => (
                <motion.div
                  key={item.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate(`/news/${item.id}`)}
                  className="flex items-start gap-3 cursor-pointer"
                >
                  <div className={`w-6 h-6 rounded flex items-center justify-center flex-shrink-0 ${
                    item.type === 'policy' ? 'bg-[#2563EB]/10' : 'bg-[#10B981]/10'
                  }`}>
                    {item.type === 'policy' ? (
                      <FileText size={14} className="text-[#2563EB]" />
                    ) : (
                      <Bell size={14} className="text-[#10B981]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-[#334155] truncate">{item.title}</div>
                  </div>
                  <span className="text-xs text-[#94A3B8] flex-shrink-0">{item.time}</span>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 我的关注 */}
      <div className="mb-4">
        <AnimatedItem index={3}>
          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[15px] font-semibold text-[#0F172A]">我的关注</span>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigateToAlerts ? onNavigateToAlerts() : navigate('/alerts')}
                className="flex items-center text-xs text-[#64748B]"
              >
                预警管理 <ChevronRight size={14} />
              </motion.button>
            </div>
            <div className="space-y-3">
              {watchlistData.map((item) => (
                <motion.div
                  key={item.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate(`/spot/${item.id}`)}
                  className="flex items-center justify-between p-3 rounded-lg bg-[#F8FAFC] border border-slate-100 cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-medium text-[#0F172A]">{item.name}</div>
                    <div className="text-xs text-[#64748B]">{item.spec}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-[#0F172A] tabular-nums">
                      ¥{item.price.toLocaleString()}
                    </div>
                    <ChangePercent value={item.change} />
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 热门资讯 */}
      <div className="mb-4">
        <AnimatedItem index={4}>
          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[15px] font-semibold text-[#0F172A]">热门资讯</span>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/news')}
                className="flex items-center text-xs text-[#64748B]"
              >
                更多资讯 <ChevronRight size={14} />
              </motion.button>
            </div>
            <div className="space-y-4">
              {hotNewsData.map((item, index) => (
                <motion.div
                  key={item.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate(`/news/${item.id}`)}
                  className={`cursor-pointer ${index !== hotNewsData.length - 1 ? 'pb-4 border-b border-slate-100' : ''}`}
                >
                  <div className="text-sm text-[#334155] leading-relaxed mb-2">
                    {item.title}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                    <span>{item.source}</span>
                    <span>·</span>
                    <span>{item.time}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 签到成功弹窗 */}
      <CheckInSuccessModal
        isOpen={showCheckInModal}
        onClose={() => setShowCheckInModal(false)}
        points={10}
        streakDays={streakDays}
      />
    </div>
  );
}

export default Home;
