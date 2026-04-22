import { motion } from 'framer-motion';
import { ArrowLeft, Bell, Heart, FileText, TrendingUp } from 'lucide-react';
import { GlassCard, AnimatedItem, ChangePercent } from '../components/design-system';
import { useNavigate } from 'react-router-dom';
import { Segmented } from 'antd';
import { useState } from 'react';

// 相关政策数据
const relatedPolicies = [
  { title: '国务院发布钢铁行业碳减排新规', effect: '推涨', type: 'policy' },
  { title: '澳大利亚铁矿石发运量环比下降15%', effect: '压低', type: 'news' },
];

export function SpotDetail() {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState('1日');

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
          <h1 className="text-lg font-bold text-[#0F172A]">螺纹钢</h1>
        </div>
        <div className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
          >
            <Heart size={18} className="text-[#64748B]" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
          >
            <Bell size={18} className="text-[#64748B]" />
          </motion.button>
        </div>
      </header>

      {/* 价格概览 */}
      <div className="mb-3">
        <AnimatedItem index={0}>
          <GlassCard>
            <div className="mb-2">
              <span className="text-3xl font-bold text-[#0F172A] tabular-nums">3,780</span>
              <span className="text-sm text-[#64748B] ml-1">元/吨</span>
            </div>
            <ChangePercent value={0.53} />
            <div className="text-xs text-[#64748B] mt-2">较昨日 +30元</div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 走势图 */}
      <div className="mb-3">
        <AnimatedItem index={1}>
          <GlassCard>
            {/* 时间周期切换 */}
            <div className="bg-slate-200/50 p-1 rounded-xl mb-4">
              <Segmented
                block
                value={timeRange}
                onChange={(value) => setTimeRange(value as string)}
                options={['1日', '1周', '1月', '3月', '1年', '全部']}
                className="w-full"
                style={{ background: 'transparent' }}
              />
            </div>
            {/* 走势图占位 */}
            <div className="h-48 bg-gradient-to-b from-[#2563EB]/5 to-transparent rounded-xl border border-slate-100 flex items-end justify-center p-4">
              <svg className="w-full h-full" viewBox="0 0 300 150">
                <path
                  d="M0,120 Q50,100 100,90 T200,70 T300,50"
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="2"
                />
                <path
                  d="M0,120 Q50,100 100,90 T200,70 T300,50 L300,150 L0,150 Z"
                  fill="url(#gradientSpot)"
                  opacity="0.2"
                />
                <defs>
                  <linearGradient id="gradientSpot" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 趋势分析 */}
      <div className="mb-3">
        <AnimatedItem index={2}>
          <GlassCard>
            <div className="text-[15px] font-semibold text-[#0F172A] mb-3">趋势分析</div>
            <div className="flex items-start gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#EF4444]/10 flex items-center justify-center flex-shrink-0">
                <TrendingUp size={16} className="text-[#EF4444]" />
              </div>
              <div>
                <div className="text-sm font-medium text-[#0F172A]">上升趋势</div>
                <div className="text-xs text-[#64748B] mt-1 leading-relaxed">
                  近7日价格持续走高，受碳减排政策推动及铁矿石成本支撑，短期维持偏强格局
                </div>
              </div>
            </div>
            <div className="border-t border-slate-100 pt-3">
              <div className="text-xs text-[#64748B] leading-relaxed">
                <span className="text-[#2563EB] font-medium">谷蚁AI分析：</span>
                布林带中轨上方，MACD金叉确认，RSI指标显示强势，短期有望继续上行
              </div>
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 相关政策 */}
      <div className="mb-3">
        <AnimatedItem index={3}>
          <GlassCard>
            <div className="text-[15px] font-semibold text-[#0F172A] mb-3">相关政策</div>
            <div className="space-y-3">
              {relatedPolicies.map((item, index) => (
                <motion.div
                  key={index}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate(`/event/${index + 1}`)}
                  className="flex items-center justify-between py-2 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded flex items-center justify-center ${
                      item.type === 'policy' ? 'bg-[#2563EB]/10' : 'bg-[#10B981]/10'
                    }`}>
                      <FileText size={14} className={item.type === 'policy' ? 'text-[#2563EB]' : 'text-[#10B981]'} />
                    </div>
                    <span className="text-sm text-[#334155]">{item.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      item.effect === '推涨' ? 'bg-[#FEF2F2] text-[#EF4444]' : 'bg-[#ECFDF5] text-[#10B981]'
                    }`}>
                      [{item.effect}]
                    </span>
                    <span className="text-xs text-[#94A3B8]">&gt;</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>
    </div>
  );
}

export default SpotDetail;
