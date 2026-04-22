import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Share2, Star, MessageCircle, ThumbsUp, Eye } from 'lucide-react';
import { GlassCard, AnimatedItem } from '../components/design-system';
import { useNavigate } from 'react-router-dom';
import { SharePanel } from '../components/modals/SharePanel';

export function NewsDetail() {
  const navigate = useNavigate();
  const [showSharePanel, setShowSharePanel] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isCollected, setIsCollected] = useState(false);

  return (
    <div className="pb-24 pt-4 px-4 bg-[#F8FAFC] min-h-screen font-sans">
      {/* NavBar */}
      <header className="flex justify-between items-center mb-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate(-1)}
          className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
        >
          <ArrowLeft size={18} className="text-[#64748B]" />
        </motion.button>
        <div className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowSharePanel(true)}
            className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
          >
            <Share2 size={18} className="text-[#64748B]" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsCollected(!isCollected)}
            className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
          >
            <Star size={18} className={isCollected ? 'text-[#F59E0B] fill-[#F59E0B]' : 'text-[#64748B]'} />
          </motion.button>
        </div>
      </header>

      {/* 标题区 */}
      <div className="mb-4">
        <AnimatedItem index={0}>
          <h1 className="text-lg font-bold text-[#0F172A] leading-relaxed mb-3">
            螺纹钢现货价格小幅上涨，市场观望情绪浓厚
          </h1>
          <div className="flex items-center gap-2 text-xs text-[#64748B] mb-2">
            <span className="px-2 py-0.5 rounded bg-[#2563EB]/10 text-[#2563EB]">AI</span>
            <span>谷蚁AI生成 · 财联社</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[#94A3B8]">
            <span>2026-04-09 10:30</span>
            <span className="flex items-center gap-1">
              <Eye size={12} />
              328
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle size={12} />
              12
            </span>
          </div>
        </AnimatedItem>
      </div>

      {/* 正文区 */}
      <div className="mb-4">
        <AnimatedItem index={1}>
          <GlassCard>
            <div className="prose prose-sm max-w-none">
              <p className="text-[15px] text-[#334155] leading-[1.8] mb-4">
                本周螺纹钢现货价格整体维持震荡走势，受碳减排政策持续发力影响，市场观望情绪浓厚。截至发稿，螺纹钢HRB400现货价格为3,780元/吨，较昨日上涨30元，涨幅0.53%。
              </p>
              
              {/* 配图 */}
              <div className="w-full h-48 bg-slate-200 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-sm text-[#94A3B8]">图1：螺纹钢近7日走势</span>
              </div>
              
              {/* 引用块 */}
              <div className="border-l-4 border-[#2563EB] bg-slate-50 p-4 mb-4 italic">
                <p className="text-[#64748B] m-0">
                  "受碳减排政策持续发力影响，钢厂减产预期增强，对螺纹钢价格形成支撑。但下游需求恢复缓慢，市场成交一般，价格上行空间有限。"
                </p>
              </div>
              
              <h3 className="text-[17px] font-bold text-[#0F172A] border-b-2 border-[#2563EB] inline-block mb-3">
                二、市场分析
              </h3>
              <p className="text-[15px] text-[#334155] leading-[1.8] mb-4">
                从供给端来看，随着碳减排政策的持续推进，部分钢厂开始执行限产措施，螺纹钢产量有所下降。从需求端来看，下游房地产市场仍处调整期，基建投资增速放缓，整体需求表现一般。
              </p>
              
              <h3 className="text-[17px] font-bold text-[#0F172A] border-b-2 border-[#2563EB] inline-block mb-3">
                三、后市展望
              </h3>
              <p className="text-[15px] text-[#334155] leading-[1.8] mb-4">
                短期来看，螺纹钢价格或维持震荡偏强格局。一方面，碳减排政策将持续发力，供给端收缩预期较强；另一方面，下游需求有望逐步恢复，对价格形成支撑。建议投资者关注政策动向及下游需求变化。
              </p>
              
              {/* 走势图卡片 */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <div className="text-sm font-medium text-[#334155] mb-2">螺纹钢主力合约走势</div>
                <div className="h-32 bg-white rounded-lg border border-slate-100 flex items-end justify-center p-2">
                  <svg className="w-full h-full" viewBox="0 0 300 100">
                    <path
                      d="M0,80 Q50,70 100,60 T200,50 T300,40"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 底部声明 */}
      <AnimatedItem index={2}>
        <div className="text-xs text-[#94A3B8] text-center mb-20">
          数据来源：交易所官方 · 本文由谷蚁AI生成，仅供参考，不构成投资建议
        </div>
      </AnimatedItem>

      {/* 浮动操作栏 */}
      <div className="fixed bottom-16 left-4 right-4">
        <div className="bg-white rounded-full shadow-lg border border-slate-100 px-4 py-2 flex items-center justify-around">
          <span className="flex items-center gap-1 text-xs text-[#64748B]">
            <Eye size={14} />
            328
          </span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsLiked(!isLiked)}
            className={`flex items-center gap-1 text-xs ${isLiked ? 'text-[#2563EB]' : 'text-[#64748B]'}`}
          >
            <ThumbsUp size={14} className={isLiked ? 'fill-[#2563EB]' : ''} />
            点赞
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsCollected(!isCollected)}
            className={`flex items-center gap-1 text-xs ${isCollected ? 'text-[#F59E0B]' : 'text-[#64748B]'}`}
          >
            <Star size={14} className={isCollected ? 'fill-[#F59E0B]' : ''} />
            收藏
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="flex items-center gap-1 text-xs text-[#64748B]"
          >
            <MessageCircle size={14} />
            评论
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowSharePanel(true)}
            className="flex items-center gap-1 text-xs text-[#64748B]"
          >
            <Share2 size={14} />
            分享
          </motion.button>
        </div>
      </div>

      {/* 分享面板 */}
      <SharePanel isOpen={showSharePanel} onClose={() => setShowSharePanel(false)} />
    </div>
  );
}

export default NewsDetail;
