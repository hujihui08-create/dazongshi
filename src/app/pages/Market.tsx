import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { GlassCard, AnimatedItem, ChangePercent } from '../components/design-system';
import { Segmented } from 'antd';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { LoginRequiredModal } from '../components/modals/LoginRequiredModal';

// 板块筛选标签
const categoryTags = ['黑色金属', '有色金属', '粮食', '能源', '化工', '贵金属'];

// 现货行情数据
const spotData = [
  // 黑色金属
  { id: '1', name: '螺纹钢', spec: 'HRB400', price: 3780, change: 0.53, category: '黑色金属' },
  { id: '2', name: '热卷', spec: 'Q235B', price: 3920, change: -0.25, category: '黑色金属' },
  { id: '3', name: '铁矿石', spec: 'PB粉', price: 980, change: 1.42, category: '黑色金属' },
  { id: '4', name: '焦炭', spec: '冶金焦', price: 2150, change: 1.42, category: '黑色金属' },
  // 有色金属
  { id: '5', name: '铜', spec: '1#电解铜', price: 72560, change: -0.31, category: '有色金属' },
  { id: '6', name: '铝', spec: 'A00铝', price: 19850, change: 0.85, category: '有色金属' },
  { id: '7', name: '锌', spec: '0#锌', price: 23450, change: -0.52, category: '有色金属' },
  // 粮食
  { id: '8', name: '玉米', spec: '二等', price: 2680, change: 0.35, category: '粮食' },
  { id: '9', name: '大豆', spec: '国产三等', price: 4850, change: -0.18, category: '粮食' },
  { id: '10', name: '小麦', spec: '三等', price: 3120, change: 0.22, category: '粮食' },
  { id: '11', name: '稻谷', spec: '早籼稻', price: 2780, change: 0.15, category: '粮食' },
  // 能源
  { id: '12', name: '原油', spec: 'WTI', price: 78.5, change: 1.25, category: '能源' },
  { id: '13', name: '布伦特原油', spec: 'Brent', price: 82.3, change: 1.18, category: '能源' },
  { id: '14', name: '动力煤', spec: 'Q5500', price: 895, change: -0.85, category: '能源' },
  { id: '15', name: '液化天然气', spec: 'LNG', price: 4250, change: 0.62, category: '能源' },
  // 化工
  { id: '16', name: 'PTA', spec: '现货', price: 5850, change: 0.45, category: '化工' },
  { id: '17', name: '甲醇', spec: '现货', price: 2450, change: -0.32, category: '化工' },
  // 贵金属
  { id: '18', name: '黄金', spec: 'Au99.99', price: 548.5, change: 0.85, category: '贵金属' },
  { id: '19', name: '白银', spec: 'Ag99.99', price: 7.25, change: 1.12, category: '贵金属' },
];

// 期货行情数据
const futuresData = [
  // 黑色金属
  { id: '1', name: '螺纹钢2610', spec: '主力', price: 3780, change: 0.53, isMain: true, category: '黑色金属' },
  { id: '2', name: '螺纹钢2609', spec: '非主力', price: 3750, change: -0.53, isMain: false, category: '黑色金属' },
  { id: '3', name: '铁矿石2609', spec: '主力', price: 842, change: 1.25, isMain: true, category: '黑色金属' },
  { id: '4', name: '焦炭2609', spec: '主力', price: 2156, change: 0.85, isMain: true, category: '黑色金属' },
  // 有色金属
  { id: '5', name: '沪铜2608', spec: '主力', price: 72560, change: -0.31, isMain: true, category: '有色金属' },
  { id: '6', name: '沪铝2608', spec: '主力', price: 19850, change: 0.85, isMain: true, category: '有色金属' },
  // 粮食
  { id: '7', name: '玉米2609', spec: '主力', price: 2680, change: 0.35, isMain: true, category: '粮食' },
  { id: '8', name: '豆一2609', spec: '主力', price: 4850, change: -0.18, isMain: true, category: '粮食' },
  // 能源
  { id: '9', name: '原油2608', spec: '主力', price: 585, change: 1.25, isMain: true, category: '能源' },
  { id: '10', name: '燃油2609', spec: '主力', price: 3250, change: 0.95, isMain: true, category: '能源' },
  // 化工
  { id: '11', name: 'PTA2609', spec: '主力', price: 5850, change: 0.45, isMain: true, category: '化工' },
  { id: '12', name: '甲醇2609', spec: '主力', price: 2450, change: -0.32, isMain: true, category: '化工' },
  // 贵金属
  { id: '13', name: '沪金2612', spec: '主力', price: 548.5, change: 0.85, isMain: true, category: '贵金属' },
  { id: '14', name: '沪银2612', spec: '主力', price: 7250, change: 1.12, isMain: true, category: '贵金属' },
];

export function Market() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<'spot' | 'futures'>('spot');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('黑色金属');
  const [showFilter, setShowFilter] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);

  // 根据 URL 参数设置默认标签
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'spot' || tabParam === 'futures') {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const currentData = activeTab === 'spot' ? spotData : futuresData;
  
  const filteredData = activeTab === 'spot'
    ? currentData.filter(item =>
        (item.name.includes(searchQuery) || item.spec.includes(searchQuery)) &&
        item.category === selectedCategory
      )
    : currentData.filter(item =>
        (item.name.includes(searchQuery) || item.spec.includes(searchQuery)) &&
        item.category === selectedCategory &&
        (item as any).isMain === true
      );

  const handleItemClick = (item: any) => {
    // 非主力合约需要登录
    if ('isMain' in item && !item.isMain && !isLoggedIn) {
      setPendingNavigation(activeTab === 'spot' ? `/spot/${item.id}` : `/futures/${item.id}`);
      setShowLoginModal(true);
      return;
    }

    if (activeTab === 'spot') {
      navigate(`/spot/${item.id}`);
    } else {
      navigate(`/futures/${item.id}`);
    }
  };

  const handleLogin = (type: 'sms' | 'password' | 'wechat') => {
    console.log('Login type:', type);
    setIsLoggedIn(true);
    setShowLoginModal(false);
    // 登录成功后导航到之前点击的页面
    if (pendingNavigation) {
      navigate(pendingNavigation);
      setPendingNavigation(null);
    }
  };

  return (
    <div className="pb-24 pt-4 px-4 bg-[#F8FAFC] min-h-screen font-sans">
      {/* NavBar */}
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold text-[#0F172A]">行情</h1>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowFilter(true)}
          className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
        >
          <SlidersHorizontal size={18} className="text-[#64748B]" />
        </motion.button>
      </header>

      {/* 现货/期货切换 */}
      <div className="mb-4">
        <AnimatedItem index={0}>
          <div className="bg-slate-200/50 p-1 rounded-xl">
            <Segmented
              block
              value={activeTab}
              onChange={(value) => setActiveTab(value as 'spot' | 'futures')}
              options={[
                { label: '现货', value: 'spot' },
                { label: '期货', value: 'futures' },
              ]}
              className="w-full"
              style={{
                background: 'transparent',
              }}
            />
          </div>
        </AnimatedItem>
      </div>

      {/* 搜索栏 */}
      <div className="mb-4">
        <AnimatedItem index={1}>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="text"
              placeholder={`搜索${activeTab === 'spot' ? '品种名称/规格' : '品种/合约代码'}`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-9 rounded-xl bg-white border border-slate-100 text-sm text-[#334155] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2563EB]"
            />
            {searchQuery && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X size={16} className="text-[#94A3B8]" />
              </motion.button>
            )}
          </div>
        </AnimatedItem>
      </div>

      {/* 筛选条件标签栏 */}
      <div className="mb-2">
        <AnimatedItem index={2}>
          <div className="flex gap-2 overflow-x-auto pb-3 -mx-4 px-4 scrollbar-hide">
            {categoryTags.map((tag) => (
              <motion.button
                key={tag}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(tag)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedCategory === tag
                    ? 'bg-[#2563EB] text-white shadow-md shadow-blue-500/20'
                    : 'bg-white text-[#64748B] border border-slate-100'
                }`}
              >
                {tag}
              </motion.button>
            ))}
          </div>
        </AnimatedItem>
      </div>

      {/* 行情卡片列表 */}
      <div className="space-y-3">
        {filteredData.map((item) => (
          <div key={item.id} className="mb-3">
            <div
              onClick={() => handleItemClick(item)}
              className="cursor-pointer active:scale-95 transition-transform"
            >
              <GlassCard>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[15px] font-semibold text-[#0F172A]">{item.name}</span>
                      {'isMain' in item && !item.isMain && (
                        <span className="text-[10px] px-1 py-0.5 rounded bg-[#FEF3C7] text-[#D97706]">
                          需登录
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[#64748B] mt-0.5">{item.spec}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-[#0F172A] tabular-nums">
                      {activeTab === 'spot' ? '¥' : ''}{item.price.toLocaleString()}
                    </div>
                    <ChangePercent value={item.change} />
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        ))}
      </div>

      {/* 筛选面板弹窗 */}
      {showFilter && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-40 flex justify-end"
          onClick={() => setShowFilter(false)}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-[85%] max-w-sm h-full bg-white flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-[#0F172A]">筛选条件</h3>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowFilter(false)}
                className="p-1"
              >
                <X size={20} className="text-[#64748B]" />
              </motion.button>
            </div>

            {/* Filter Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* 板块筛选 */}
              <div>
                <h4 className="text-sm font-medium text-[#0F172A] mb-3">板块</h4>
                <div className="flex flex-wrap gap-2">
                  {categoryTags.map((tag) => (
                    <motion.button
                      key={tag}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedCategory(tag)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        selectedCategory === tag
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-[#F8FAFC] text-[#64748B] border border-slate-100'
                      }`}
                    >
                      {tag}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* 涨跌方向筛选 */}
              <div>
                <h4 className="text-sm font-medium text-[#0F172A] mb-3">涨跌方向</h4>
                <div className="flex flex-wrap gap-2">
                  {['全部', '上涨', '下跌', '持平'].map((tag) => (
                    <motion.button
                      key={tag}
                      whileTap={{ scale: 0.95 }}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F8FAFC] text-[#64748B] border border-slate-100"
                    >
                      {tag}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="p-4 border-t border-slate-100 flex gap-3">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setSelectedCategory('黑色金属');
                  setSearchQuery('');
                }}
                className="flex-1 py-3 rounded-xl bg-[#F8FAFC] text-[#64748B] text-sm font-medium border border-slate-100"
              >
                重置
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowFilter(false)}
                className="flex-1 py-3 rounded-xl bg-[#2563EB] text-white text-sm font-medium shadow-md shadow-blue-500/20"
              >
                查看结果({filteredData.length})
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* 登录 required 弹窗 */}
      <LoginRequiredModal
        isOpen={showLoginModal}
        onClose={() => {
          setShowLoginModal(false);
          setPendingNavigation(null);
        }}
        onLogin={handleLogin}
      />
    </div>
  );
}

export default Market;
