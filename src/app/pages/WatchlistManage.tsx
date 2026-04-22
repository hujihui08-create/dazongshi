import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Edit2, X, Bell } from 'lucide-react';
import { GlassCard, AnimatedItem, ChangePercent } from '../components/design-system';
import { useNavigate } from 'react-router-dom';
import { UnfollowConfirmModal } from '../components/modals/UnfollowConfirmModal';

// 关注列表数据
const initialWatchlistData = {
  spot: [
    { name: '螺纹钢', spec: 'HRB400', price: 3780, change: 0.53 },
    { name: '铜', spec: '1#电解铜', price: 72560, change: -0.31 },
    { name: '玉米', spec: '二等', price: 2680, change: 0.35 },
  ],
  futures: [
    { name: '螺纹钢2610', spec: '主力', price: 3780, change: 0.53 },
    { name: '铁矿石2609', spec: '主力', price: 842, change: 1.25 },
  ],
  index: [
    { name: '黑色金属指数', value: 158.32, change: 1.37 },
    { name: '有色金属指数', value: 234.56, change: -0.85 },
  ],
};

const tabs = [
  { key: 'spot', label: '现货' },
  { key: 'futures', label: '期货' },
  { key: 'index', label: '指数' },
];

export function WatchlistManage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'spot' | 'futures' | 'index'>('spot');
  const [watchlistData, setWatchlistData] = useState(initialWatchlistData);
  const [showUnfollowModal, setShowUnfollowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const currentData = watchlistData[activeTab];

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
        <h1 className="flex-1 text-center text-lg font-bold text-[#0F172A]">我的关注</h1>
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

      {/* 关注列表 */}
      <div className="px-4 pb-24">
        {currentData.length > 0 ? (
          <div className="space-y-3">
            {currentData.map((item: any, index: number) => (
              <AnimatedItem key={item.name} index={index + 1}>
                <motion.div
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    if (activeTab === 'spot') {
                      navigate(`/spot/${index + 1}`);
                    } else if (activeTab === 'futures') {
                      navigate(`/futures/${index + 1}`);
                    } else {
                      navigate(`/index/${index + 1}`);
                    }
                  }}
                  className="relative overflow-hidden cursor-pointer"
                >
                  <GlassCard>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[15px] font-semibold text-[#0F172A]">{item.name}</div>
                        <div className="text-xs text-[#64748B] mt-0.5">{item.spec}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-[#0F172A] tabular-nums">
                          {activeTab === 'index' ? item.value.toFixed(2) : `¥${item.price.toLocaleString()}`}
                        </div>
                        <ChangePercent value={item.change} />
                      </div>
                    </div>
                  </GlassCard>
                  {/* 滑动操作按钮 */}
                  <div className="absolute right-0 top-0 bottom-0 flex">
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      className="w-16 bg-[#2563EB] text-white flex items-center justify-center"
                    >
                      <Edit2 size={18} />
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedItem(item);
                        setShowUnfollowModal(true);
                      }}
                      className="w-16 bg-[#EF4444] text-white flex items-center justify-center"
                    >
                      <X size={18} />
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatedItem>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <Bell size={32} className="text-[#94A3B8]" />
            </div>
            <div className="text-sm text-[#64748B]">暂无关注的品种</div>
            <div className="text-xs text-[#94A3B8] mt-1">去行情页添加关注吧</div>
          </div>
        )}
      </div>

      {/* 取消关注确认弹窗 */}
      <UnfollowConfirmModal
        isOpen={showUnfollowModal}
        onClose={() => {
          setShowUnfollowModal(false);
          setSelectedItem(null);
        }}
        onConfirm={() => {
          if (selectedItem) {
            setWatchlistData(prev => ({
              ...prev,
              [activeTab]: prev[activeTab].filter((item: any) => item.name !== selectedItem.name)
            }));
          }
          setShowUnfollowModal(false);
          setSelectedItem(null);
        }}
        varietyName={selectedItem?.name || ''}
      />
    </div>
  );
}

export default WatchlistManage;
