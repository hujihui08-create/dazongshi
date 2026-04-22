import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Share2, Link2, MoreHorizontal } from 'lucide-react';

interface SharePanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const shareOptions = [
  { key: 'wechat', label: '微信好友', icon: MessageCircle, color: '#10B981' },
  { key: 'moments', label: '朋友圈', icon: Share2, color: '#10B981' },
  { key: 'copy', label: '复制链接', icon: Link2, color: '#2563EB' },
  { key: 'more', label: '更多', icon: MoreHorizontal, color: '#64748B' },
];

export function SharePanel({ isOpen, onClose }: SharePanelProps) {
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
              <h3 className="text-lg font-bold text-[#0F172A]">分享到</h3>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-1"
              >
                <X size={20} className="text-[#64748B]" />
              </motion.button>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-6">
              {shareOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <motion.button
                    key={option.key}
                    whileTap={{ scale: 0.95 }}
                    className="flex flex-col items-center gap-2"
                    onClick={() => {
                      console.log(`Share to ${option.key}`);
                    }}
                  >
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center"
                      style={{ backgroundColor: `${option.color}15` }}
                    >
                      <Icon size={24} style={{ color: option.color }} />
                    </div>
                    <span className="text-xs text-[#64748B]">{option.label}</span>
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

export default SharePanel;
