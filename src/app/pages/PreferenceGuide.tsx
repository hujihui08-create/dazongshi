import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// 品种数据
const categories = [
  {
    name: '黑色金属',
    items: ['螺纹钢', '热卷', '铁矿石', '焦炭', '焦煤'],
  },
  {
    name: '有色金属',
    items: ['铜', '铝', '锌', '镍', '锡'],
  },
  {
    name: '能源化工',
    items: ['原油', '天然气', '橡胶', 'PTA'],
  },
  {
    name: '粮食',
    items: ['大豆', '玉米', '小麦', '水稻'],
  },
];

export function PreferenceGuide() {
  const navigate = useNavigate();
  const [selectedItems, setSelectedItems] = useState<string[]>(['螺纹钢', '铜']);

  const toggleItem = (item: string) => {
    setSelectedItems((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      {/* NavBar */}
      <header className="flex items-center justify-between p-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate(-1)}
          className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
        >
          <ArrowLeft size={18} className="text-[#64748B]" />
        </motion.button>
        <h1 className="text-lg font-bold text-[#0F172A]">选择您关注的品种（1/3）</h1>
        <div className="w-10" />
      </header>

      {/* 品种选择 */}
      <div className="px-4 pb-24">
        {categories.map((category) => (
          <div key={category.name} className="mb-6">
            <h2 className="text-sm font-medium text-[#64748B] mb-3">{category.name}：</h2>
            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => {
                const isSelected = selectedItems.includes(item);
                return (
                  <motion.button
                    key={item}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleItem(item)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1 ${
                      isSelected
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-white text-[#64748B] border border-slate-100'
                    }`}
                  >
                    {isSelected && <Check size={14} />}
                    {item}
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* 底部操作 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#64748B]">已选 {selectedItems.length} 个品种</span>
          <div className="flex gap-3">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/')}
              className="px-6 py-2.5 rounded-xl bg-slate-100 text-[#64748B] text-sm font-medium"
            >
              跳过
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/preference/summary')}
              className="px-6 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-medium shadow-md shadow-blue-500/20"
            >
              下一步 →
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PreferenceGuide;
