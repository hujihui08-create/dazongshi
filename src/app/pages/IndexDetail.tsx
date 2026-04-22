import { motion } from 'framer-motion';
import { ArrowLeft, Bell, TrendingUp, FileText } from 'lucide-react';
import { GlassCard, AnimatedItem, ChangePercent } from '../components/design-system';
import { useNavigate } from 'react-router-dom';

// 成分品种数据
const componentData = [
  { name: '螺纹钢', price: 3780, change: 0.53 },
  { name: '热卷', price: 3920, change: -0.25 },
  { name: '铁矿石', price: 980, change: 1.42 },
  { name: '焦炭', price: 2150, change: 1.42 },
  { name: '焦煤', price: 1568, change: -0.85 },
];

// 关联事件数据
const relatedEvents = [
  { title: '国务院发布钢铁行业碳减排新规', time: '10:30', type: 'policy' },
  { title: '澳大利亚铁矿石发运量环比下降15%', time: '09:15', type: 'news' },
];

export function IndexDetail() {
  const navigate = useNavigate();

  return (
    <div className="pb-24 pt-4 px-4 bg-[#F8FAFC] min-h-screen font-sans">
      {/* NavBar */}
      <header className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate(-1)}
            className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
          >
            <ArrowLeft size={18} className="text-[#64748B]" />
          </motion.button>
          <h1 className="text-lg font-bold text-[#0F172A]">黑色金属指数</h1>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
        >
          <Bell size={18} className="text-[#64748B]" />
        </motion.button>
      </header>

      {/* 指数概览 */}
      <div className="mb-3">
        <AnimatedItem index={0}>
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-3xl font-bold text-[#0F172A] tabular-nums">158.32</div>
                <ChangePercent value={1.37} className="mt-1" />
              </div>
              <div className="text-right">
                <div className="text-xs text-[#64748B]">半年内高位</div>
                <div className="text-xs text-[#10B981] mt-0.5">▲ 较上月 +5.2%</div>
              </div>
            </div>
            {/* 走势图占位 */}
            <div className="h-40 bg-gradient-to-b from-[#2563EB]/5 to-transparent rounded-xl border border-slate-100 flex items-end justify-center p-4">
              <svg className="w-full h-full" viewBox="0 0 300 120">
                <path
                  d="M0,100 Q50,80 100,70 T200,50 T300,30"
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="2"
                />
                <path
                  d="M0,100 Q50,80 100,70 T200,50 T300,30 L300,120 L0,120 Z"
                  fill="url(#gradient)"
                  opacity="0.2"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 成分品种涨跌 */}
      <div className="mb-3">
        <AnimatedItem index={1}>
          <GlassCard>
            <div className="text-[15px] font-semibold text-[#0F172A] mb-3">成分品种涨跌</div>
            <div className="space-y-3">
              {componentData.map((item) => (
                <motion.div
                  key={item.name}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0"
                >
                  <span className="text-sm text-[#334155]">{item.name}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-[#0F172A] tabular-nums">
                      {item.price.toLocaleString()}
                    </span>
                    <ChangePercent value={item.change} />
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 关联事件 */}
      <div className="mb-3">
        <AnimatedItem index={2}>
          <GlassCard>
            <div className="text-[15px] font-semibold text-[#0F172A] mb-3">关联事件</div>
            <div className="space-y-3">
              {relatedEvents.map((item, index) => (
                <motion.div
                  key={index}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate(`/event/${index + 1}`)}
                  className="flex items-start gap-3 cursor-pointer"
                >
                  <div className={`w-6 h-6 rounded flex items-center justify-center flex-shrink-0 ${
                    item.type === 'policy' ? 'bg-[#2563EB]/10' : 'bg-[#10B981]/10'
                  }`}>
                    {item.type === 'policy' ? (
                      <FileText size={14} className="text-[#2563EB]" />
                    ) : (
                      <TrendingUp size={14} className="text-[#10B981]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-[#334155]">{item.title}</div>
                  </div>
                  <span className="text-xs text-[#94A3B8] flex-shrink-0">{item.time}</span>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>
    </div>
  );
}

export default IndexDetail;
