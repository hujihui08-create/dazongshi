import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Globe, TrendingUp, BarChart3, FileText, Bell, AlertTriangle } from 'lucide-react';
import { GlassCard, AnimatedItem, ChangePercent } from '../components/design-system';
import { useNavigate } from 'react-router-dom';

// 事件数据
const eventData = {
  title: '美联储宣布加息25个基点，符合市场预期',
  time: '2024-01-15 14:30',
  source: '财联社',
  content: `美联储在1月货币政策会议上宣布加息25个基点，将联邦基金利率目标区间上调至5.25%-5.50%。这是美联储连续第11次加息，累计加息幅度达到525个基点。

美联储在声明中表示，近期指标表明美国经济活动以温和速度扩张，就业增长强劲，失业率保持在低位。通货膨胀率虽然仍处于高位，但已出现缓和迹象。

鲍威尔在新闻发布会上表示，美联储将继续密切关注经济数据，在确定通胀率可持续地向2%的目标迈进之前，货币政策将保持限制性立场。

市场普遍预期，美联储可能会在2024年下半年开始降息，但具体时间点仍存在较大不确定性。投资者需密切关注后续通胀数据和就业报告。`,
};

// 关联品种数据
const relatedVarieties = [
  { name: '黄金', price: 2045.80, change: 1.25, type: 'futures' },
  { name: '白银', price: 23.45, change: 0.85, type: 'futures' },
  { name: '美元指数', price: 103.25, change: -0.35, type: 'index' },
  { name: '原油', price: 78.90, change: 0.52, type: 'futures' },
  { name: '铜', price: 8560, change: 1.12, type: 'futures' },
];

// 关联板块指数数据
const relatedIndices = [
  { name: '黑色金属', value: 158.32, change: 1.37 },
  { name: '有色金属', value: 234.56, change: -0.85 },
];

// 关联预警数据
const relatedAlerts = [
  { id: 1, type: '价格突破', target: '黄金', threshold: 2050, status: 'triggered', triggeredAt: '14:32' },
  { id: 2, type: '指数突破', target: '有色金属', threshold: 235, status: 'active', triggeredAt: null },
];

export function EventDetail() {
  const navigate = useNavigate();

  const handleVarietyClick = (name: string) => {
    navigate(`/futures/${name}`);
  };

  const handleIndexClick = (name: string) => {
    navigate(`/index/${name}`);
  };

  const handleAlertClick = (id: number) => {
    navigate(`/alert/${id}`);
  };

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
          <h1 className="text-lg font-bold text-[#0F172A]">事件详情</h1>
        </div>
      </header>

      {/* 事件信息 */}
      <div className="mb-3">
        <AnimatedItem index={0}>
          <GlassCard>
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 flex items-center justify-center flex-shrink-0">
                <FileText size={20} className="text-[#2563EB]" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-base font-semibold text-[#0F172A] leading-relaxed">
                  {eventData.title}
                </h2>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-[#64748B]">
              <div className="flex items-center gap-1">
                <Clock size={14} />
                <span>{eventData.time}</span>
              </div>
              <div className="flex items-center gap-1">
                <Globe size={14} />
                <span>来源：{eventData.source}</span>
              </div>
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 事件内容 */}
      <div className="mb-3">
        <AnimatedItem index={1}>
          <GlassCard>
            <div className="text-[15px] font-semibold text-[#0F172A] mb-3">事件详情</div>
            <div className="text-sm text-[#334155] leading-relaxed whitespace-pre-line">
              {eventData.content}
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 关联品种 */}
      <div className="mb-3">
        <AnimatedItem index={2}>
          <GlassCard>
            <div className="text-[15px] font-semibold text-[#0F172A] mb-3">关联品种</div>
            <div className="space-y-3">
              {relatedVarieties.map((item) => {
                const isPositive = item.change >= 0;
                const changeColor = isPositive ? 'text-[#EF4444]' : 'text-[#10B981]';
                const bgColor = isPositive ? 'bg-[#FEF2F2]' : 'bg-[#ECFDF5]';

                return (
                  <motion.div
                    key={item.name}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleVarietyClick(item.name)}
                    className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#F1F5F9] flex items-center justify-center">
                        <TrendingUp size={16} className="text-[#64748B]" />
                      </div>
                      <span className="text-sm text-[#334155]">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold text-[#0F172A] tabular-nums">
                        {item.price.toLocaleString()}
                      </span>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs tabular-nums ${bgColor} ${changeColor}`}>
                        {isPositive ? '+' : ''}{item.change}%
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 关联板块指数 */}
      <div className="mb-3">
        <AnimatedItem index={3}>
          <GlassCard>
            <div className="text-[15px] font-semibold text-[#0F172A] mb-3">关联板块指数</div>
            <div className="space-y-3">
              {relatedIndices.map((item) => {
                const isPositive = item.change >= 0;
                const changeColor = isPositive ? 'text-[#EF4444]' : 'text-[#10B981]';

                return (
                  <motion.div
                    key={item.name}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleIndexClick(item.name)}
                    className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#F1F5F9] flex items-center justify-center">
                        <BarChart3 size={16} className="text-[#64748B]" />
                      </div>
                      <span className="text-sm text-[#334155]">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold text-[#0F172A] tabular-nums">
                        {item.value.toFixed(2)}
                      </span>
                      <span className={`text-xs tabular-nums ${changeColor}`}>
                        {isPositive ? '+' : ''}{item.change}%
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 关联预警 */}
      <div className="mb-3">
        <AnimatedItem index={4}>
          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <div className="text-[15px] font-semibold text-[#0F172A]">关联预警</div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/alerts')}
                className="text-xs text-[#2563EB] font-medium"
              >
                查看全部
              </motion.button>
            </div>
            <div className="space-y-3">
              {relatedAlerts.map((item) => {
                const isTriggered = item.status === 'triggered';
                const statusBg = isTriggered ? 'bg-[#FEF2F2]' : 'bg-[#FEF3C7]';
                const statusText = isTriggered ? 'text-[#EF4444]' : 'text-[#D97706]';
                const statusLabel = isTriggered ? '已触发' : '监控中';
                const iconColor = isTriggered ? 'text-[#EF4444]' : 'text-[#F59E0B]';
                const iconBg = isTriggered ? 'bg-[#EF4444]/10' : 'bg-[#F59E0B]/10';

                return (
                  <motion.div
                    key={item.id}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleAlertClick(item.id)}
                    className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0`}>
                        {isTriggered ? (
                          <AlertTriangle size={18} className={iconColor} />
                        ) : (
                          <Bell size={18} className={iconColor} />
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#0F172A]">
                          {item.target}{item.type.includes('突破') ? '突破' : '跌破'}{item.threshold}
                        </div>
                        <div className="text-xs text-[#64748B] mt-0.5">
                          {isTriggered ? `触发时间：${item.triggeredAt}` : `阈值：${item.threshold}`}
                        </div>
                      </div>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusBg} ${statusText}`}>
                      {statusLabel}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>
    </div>
  );
}

export default EventDetail;
