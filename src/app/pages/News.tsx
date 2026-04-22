import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X, MessageCircle, ThumbsUp, Star } from 'lucide-react';
import { GlassCard, AnimatedItem } from '../components/design-system';
import { useNavigate } from 'react-router-dom';
import { NewsFilterPanel } from '../components/modals/NewsFilterPanel';

// 资讯 Tab 类型
const newsTabs = ['推荐', '热榜', '快讯'];

// 资讯数据
const newsData = [
  {
    id: 1,
    title: '螺纹钢现货价格小幅上涨，市场观望情绪浓厚',
    summary: '本周螺纹钢现货价格整体维持震荡走势，受碳减排政策持续发力影响...',
    image: true,
    comments: 99,
    likes: 31,
    isCollected: false,
    time: '2小时前',
    source: '谷蚁AI',
    views: 328,
  },
  {
    id: 2,
    title: '铁矿石期货主力合约收盘上涨1.42%',
    summary: '受钢厂减产预期及库存高企影响，期货价格承压下行...',
    image: false,
    comments: 45,
    likes: 28,
    isCollected: true,
    time: '3小时前',
    source: '上海证券报',
    views: 256,
  },
  {
    id: 3,
    title: '焦炭市场供需双弱格局延续，短期或维持震荡',
    summary: '焦炭第三轮提涨落地，市场反应积极...',
    image: true,
    comments: 23,
    likes: 15,
    isCollected: false,
    time: '5小时前',
    source: '我的钢铁网',
    views: 189,
  },
  {
    id: 4,
    title: '国务院发布钢铁行业碳减排新规',
    summary: '新政策将对钢铁行业产生深远影响，企业需提前布局...',
    image: false,
    comments: 156,
    likes: 89,
    isCollected: false,
    time: '昨天',
    source: '财联社',
    views: 1256,
  },
];

// 快讯数据
const flashData = [
  { time: '10:30', content: '螺纹钢主力合约突破3800元/吨关口' },
  { time: '10:15', content: '铁矿石港口库存环比下降2.5%' },
  { time: '09:45', content: '焦炭第三轮提涨落地，涨幅100元/吨' },
  { time: '09:30', content: '澳大利亚铁矿石发运量环比下降15%' },
  { time: '09:00', content: '国内原油期货开盘上涨0.8%' },
];

export function News() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('推荐');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilter, setShowFilter] = useState(false);

  return (
    <div className="pb-24 pt-4 px-4 bg-[#F8FAFC] min-h-screen font-sans">
      {/* NavBar */}
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold text-[#0F172A]">资讯</h1>
        <div className="flex gap-2">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="text"
              placeholder="搜索"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-32 h-9 pl-9 pr-7 rounded-full bg-white border border-slate-100 text-sm text-[#334155] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2563EB]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2"
              >
                <X size={14} className="text-[#94A3B8]" />
              </button>
            )}
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowFilter(true)}
            className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
          >
            <SlidersHorizontal size={18} className="text-[#64748B]" />
          </motion.button>
        </div>
      </header>

      {/* Tab 切换 */}
      <div className="mb-4">
        <AnimatedItem index={0}>
          <div className="flex gap-2 border-b border-slate-100">
            {newsTabs.map((tab) => (
              <motion.button
                key={tab}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab ? 'text-[#2563EB]' : 'text-[#64748B]'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB] rounded-full" />
                )}
              </motion.button>
            ))}
          </div>
        </AnimatedItem>
      </div>

      {/* 资讯列表 */}
      {activeTab !== '快讯' ? (
        <div className="space-y-3">
          {newsData.map((item, index) => (
            <div key={item.id} className="mb-3">
              <AnimatedItem index={index + 1}>
                <motion.div
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate(`/news/${item.id}`)}
                  className="cursor-pointer"
                >
                  <GlassCard>
                    <div className="flex gap-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm text-[#334155] leading-relaxed line-clamp-2 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#94A3B8] line-clamp-1 mb-3">
                          {item.summary}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-[#94A3B8]">
                          <span className="flex items-center gap-1">
                            <MessageCircle size={12} />
                            {item.comments}
                          </span>
                          <span className="flex items-center gap-1">
                            <ThumbsUp size={12} />
                            {item.likes}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star size={12} className={item.isCollected ? 'text-[#F59E0B] fill-[#F59E0B]' : ''} />
                          </span>
                          <span>{item.time}</span>
                        </div>
                      </div>
                      {item.image && (
                        <div className="w-20 h-20 rounded-lg bg-slate-200 flex-shrink-0" />
                      )}
                    </div>
                  </GlassCard>
                </motion.div>
              </AnimatedItem>
            </div>
          ))}
        </div>
      ) : (
        // 快讯列表
        <div className="space-y-3">
          {flashData.map((item, index) => (
            <div key={index} className="mb-3">
              <AnimatedItem index={index + 1}>
                <GlassCard>
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-12 text-center">
                      <div className="text-xs font-semibold text-[#2563EB]">{item.time}</div>
                    </div>
                    <div className="flex-1 border-l-2 border-slate-100 pl-3">
                      <p className="text-sm text-[#334155]">{item.content}</p>
                    </div>
                  </div>
                </GlassCard>
              </AnimatedItem>
            </div>
          ))}
        </div>
      )}

      {/* 筛选面板弹窗 */}
      <NewsFilterPanel
        isOpen={showFilter}
        onClose={() => setShowFilter(false)}
        onApply={(filters) => {
          console.log('Applied filters:', filters);
        }}
      />
    </div>
  );
}

export default News;
