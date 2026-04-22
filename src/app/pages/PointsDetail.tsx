import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { GlassCard, AnimatedItem } from '../components/design-system';
import { useNavigate } from 'react-router-dom';

// 积分记录数据
const pointsRecords = [
  { type: '每日签到', points: 10, date: '04-14', positive: true },
  { type: '点赞资讯', points: 2, date: '04-14', positive: true },
  { type: '收藏资讯', points: 5, date: '04-13', positive: true },
  { type: '注册奖励', points: 100, date: '04-10', positive: true },
  { type: '兑换商品', points: -50, date: '04-08', positive: false },
];

export function PointsDetail() {
  const navigate = useNavigate();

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
        <h1 className="flex-1 text-center text-lg font-bold text-[#0F172A]">积分明细</h1>
        <div className="w-10" />
      </header>

      {/* 积分概览 */}
      <div className="px-4 mb-4">
        <AnimatedItem index={0}>
          <GlassCard>
            <div className="text-center mb-4">
              <div className="text-sm text-[#64748B] mb-1">当前积分</div>
              <div className="text-4xl font-bold text-[#0F172A] tabular-nums">580</div>
            </div>
            <div className="flex justify-around border-t border-slate-100 pt-4">
              <div className="text-center">
                <div className="text-xs text-[#64748B] mb-1">累计获得</div>
                <div className="text-lg font-semibold text-[#0F172A] tabular-nums">1,280</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-[#64748B] mb-1">累计消耗</div>
                <div className="text-lg font-semibold text-[#0F172A] tabular-nums">700</div>
              </div>
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 积分记录列表 */}
      <div className="px-4">
        <AnimatedItem index={1}>
          <GlassCard>
            <div className="text-[15px] font-semibold text-[#0F172A] mb-4">积分记录</div>
            <div className="space-y-0">
              {pointsRecords.map((record, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between py-3 ${
                    index !== pointsRecords.length - 1 ? 'border-b border-slate-50' : ''
                  }`}
                >
                  <div>
                    <div className="text-sm text-[#334155]">{record.type}</div>
                    <div className="text-xs text-[#94A3B8] mt-0.5">{record.date}</div>
                  </div>
                  <span
                    className={`text-sm font-semibold tabular-nums ${
                      record.positive ? 'text-[#EF4444]' : 'text-[#10B981]'
                    }`}
                  >
                    {record.positive ? '+' : ''}{record.points}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>
    </div>
  );
}

export default PointsDetail;
