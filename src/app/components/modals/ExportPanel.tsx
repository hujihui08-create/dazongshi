import { motion, AnimatePresence } from 'framer-motion';
import { X, Image, FileText, FileSpreadsheet } from 'lucide-react';

interface ExportPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const exportOptions = [
  { key: 'image', label: '导出图片', icon: Image, description: '生成高清图片分享', color: '#2563EB' },
  { key: 'pdf', label: '导出PDF', icon: FileText, description: '生成PDF文档', color: '#EF4444' },
  { key: 'excel', label: '导出Excel', icon: FileSpreadsheet, description: '生成Excel表格', color: '#10B981' },
];

export function ExportPanel({ isOpen, onClose }: ExportPanelProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-end"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-full bg-white rounded-t-2xl p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-[#0F172A]">导出选项</h3>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-1"
              >
                <X size={20} className="text-[#64748B]" />
              </motion.button>
            </div>

            <div className="space-y-3 mb-6">
              {exportOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <motion.button
                    key={option.key}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-100 hover:bg-slate-50 transition-colors"
                    onClick={() => {
                      console.log(`Export as ${option.key}`);
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${option.color}15` }}
                    >
                      <Icon size={24} style={{ color: option.color }} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium text-[#0F172A]">{option.label}</p>
                      <p className="text-xs text-[#94A3B8]">{option.description}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-[#F8FAFC] text-[#64748B] text-sm font-medium border border-slate-100"
            >
              取消
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ExportPanel;
