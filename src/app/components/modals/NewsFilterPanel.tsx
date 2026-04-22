import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCcw } from 'lucide-react';

interface NewsFilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onApply?: (filters: FilterState) => void;
}

interface FilterState {
  varieties: string[];
  types: string[];
  timeRange: string;
}

const varietyTags = ['螺纹钢', '铁矿石', '焦煤', '焦炭', '热轧卷板', '原油', '铜', '铝'];
const typeTags = ['行业新闻', '政策解读', '市场分析', '价格行情', '供需报告'];
const timeTags = ['今日', '近3天', '近7天', '近30天'];

export function NewsFilterPanel({ isOpen, onClose, onApply }: NewsFilterPanelProps) {
  const [filters, setFilters] = useState<FilterState>({
    varieties: [],
    types: [],
    timeRange: '今日',
  });

  const toggleVariety = (variety: string) => {
    setFilters((prev) => ({
      ...prev,
      varieties: prev.varieties.includes(variety)
        ? prev.varieties.filter((v) => v !== variety)
        : [...prev.varieties, variety],
    }));
  };

  const toggleType = (type: string) => {
    setFilters((prev) => ({
      ...prev,
      types: prev.types.includes(type)
        ? prev.types.filter((t) => t !== type)
        : [...prev.types, type],
    }));
  };

  const selectTime = (time: string) => {
    setFilters((prev) => ({ ...prev, timeRange: time }));
  };

  const handleReset = () => {
    setFilters({
      varieties: [],
      types: [],
      timeRange: '今日',
    });
  };

  const handleApply = () => {
    onApply?.(filters);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-40 flex justify-end"
          onClick={onClose}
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
                onClick={onClose}
                className="p-1"
              >
                <X size={20} className="text-[#64748B]" />
              </motion.button>
            </div>

            {/* Filter Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* 品种筛选 */}
              <div>
                <h4 className="text-sm font-medium text-[#0F172A] mb-3">品种</h4>
                <div className="flex flex-wrap gap-2">
                  {varietyTags.map((variety) => (
                    <motion.button
                      key={variety}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleVariety(variety)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        filters.varieties.includes(variety)
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-[#F8FAFC] text-[#64748B] border border-slate-100'
                      }`}
                    >
                      {variety}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* 类型筛选 */}
              <div>
                <h4 className="text-sm font-medium text-[#0F172A] mb-3">资讯类型</h4>
                <div className="flex flex-wrap gap-2">
                  {typeTags.map((type) => (
                    <motion.button
                      key={type}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleType(type)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        filters.types.includes(type)
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-[#F8FAFC] text-[#64748B] border border-slate-100'
                      }`}
                    >
                      {type}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* 时间筛选 */}
              <div>
                <h4 className="text-sm font-medium text-[#0F172A] mb-3">时间范围</h4>
                <div className="flex flex-wrap gap-2">
                  {timeTags.map((time) => (
                    <motion.button
                      key={time}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => selectTime(time)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        filters.timeRange === time
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-[#F8FAFC] text-[#64748B] border border-slate-100'
                      }`}
                    >
                      {time}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="p-4 border-t border-slate-100 flex gap-3">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleReset}
                className="flex-1 py-3 rounded-xl bg-[#F8FAFC] text-[#64748B] text-sm font-medium border border-slate-100 flex items-center justify-center gap-2"
              >
                <RotateCcw size={16} />
                重置
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleApply}
                className="flex-1 py-3 rounded-xl bg-[#2563EB] text-white text-sm font-medium shadow-md shadow-blue-500/20"
              >
                确认
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default NewsFilterPanel;
