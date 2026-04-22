import { motion } from 'framer-motion';
import { ArrowLeft, Bell, Heart, FileText } from 'lucide-react';
import { GlassCard, AnimatedItem, ChangePercent } from '../components/design-system';
import { useNavigate } from 'react-router-dom';

// 相关政策数据
const relatedPolicies = [
  { title: '国务院发布钢铁行业碳减排新规', effect: '推涨', type: 'policy' },
];

export function FuturesDetail() {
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
          <h1 className="text-lg font-bold text-[#0F172A]">螺纹钢2610</h1>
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
            <div className="flex items-center justify-between mb-2">
              <div>
                <span className="text-3xl font-bold text-[#0F172A] tabular-nums">3,780</span>
                <span className="text-sm text-[#64748B] ml-1">元/吨</span>
              </div>
              <ChangePercent value={0.53} />
            </div>
            <div className="grid grid-cols-4 gap-2 text-xs text-[#64748B]">
              <div>
                <span className="text-[#94A3B8]">开盘:</span>
                <span className="ml-1 tabular-nums">3,760</span>
              </div>
              <div>
                <span className="text-[#94A3B8]">最高:</span>
                <span className="ml-1 tabular-nums text-[#EF4444]">3,800</span>
              </div>
              <div>
                <span className="text-[#94A3B8]">最低:</span>
                <span className="ml-1 tabular-nums text-[#10B981]">3,750</span>
              </div>
              <div>
                <span className="text-[#94A3B8]">成交量:</span>
                <span className="ml-1 tabular-nums">125万</span>
              </div>
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 日均趋势 */}
      <div className="mb-3">
        <AnimatedItem index={1}>
          <GlassCard>
            <div className="text-[15px] font-semibold text-[#0F172A] mb-3">日均趋势</div>
            {/* 折线图 */}
            <div className="h-48 bg-gradient-to-b from-[#2563EB]/5 to-transparent rounded-xl border border-slate-100 flex items-end justify-center p-4">
              <svg className="w-full h-full" viewBox="0 0 300 150">
                <path
                  d="M0,120 Q50,100 100,90 T200,70 T300,50"
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="2"
                />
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
              <div className="w-8 h-8 rounded-lg bg-[#10B981]/10 flex items-center justify-center flex-shrink-0">
                <span className="text-[#10B981] text-xs">📉</span>
              </div>
              <div>
                <div className="text-sm font-medium text-[#0F172A]">下降趋势</div>
                <div className="text-xs text-[#64748B] mt-1 leading-relaxed">
                  受钢厂减产预期及库存高企影响，期货价格承压下行，短期偏弱震荡
                </div>
              </div>
            </div>
            <div className="border-t border-slate-100 pt-3">
              <div className="text-xs text-[#64748B] leading-relaxed">
                <span className="text-[#2563EB] font-medium">谷蚁AI分析：</span>
                布林带下轨附近，MACD死叉延续，短期偏空，建议关注3,700支撑位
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
                    <div className="w-6 h-6 rounded flex items-center justify-center bg-[#2563EB]/10">
                      <FileText size={14} className="text-[#2563EB]" />
                    </div>
                    <span className="text-sm text-[#334155]">{item.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 rounded bg-[#FEF2F2] text-[#EF4444]">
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

export default FuturesDetail;
