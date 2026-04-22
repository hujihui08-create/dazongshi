import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { AlertSuccessModal } from './AlertSuccessModal';

interface AlertSettingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  targetName?: string;
}

export function AlertSettingPanel({ isOpen, onClose, targetName = '螺纹钢' }: AlertSettingPanelProps) {
  const [alertType, setAlertType] = useState('price');
  const [condition, setCondition] = useState('above');
  const [threshold, setThreshold] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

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
              <h3 className="text-lg font-bold text-[#0F172A]">设置预警</h3>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-1"
              >
                <X size={20} className="text-[#64748B]" />
              </motion.button>
            </div>

            {/* 监控对象 */}
            <div className="mb-4">
              <label className="text-sm text-[#64748B] mb-2 block">监控对象</label>
              <div className="px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100">
                <span className="text-sm text-[#0F172A]">{targetName}</span>
              </div>
            </div>

            {/* 预警类型 */}
            <div className="mb-4">
              <label className="text-sm text-[#64748B] mb-2 block">预警类型</label>
              <div className="flex gap-2">
                {[
                  { key: 'price', label: '价格预警' },
                  { key: 'index', label: '指数预警' },
                ].map((type) => (
                  <motion.button
                    key={type.key}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setAlertType(type.key)}
                    className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                      alertType === type.key
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-slate-100 text-[#64748B]'
                    }`}
                  >
                    {type.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* 预警条件 */}
            <div className="mb-4">
              <label className="text-sm text-[#64748B] mb-2 block">预警条件</label>
              <div className="flex gap-2">
                {[
                  { key: 'above', label: '突破' },
                  { key: 'below', label: '跌破' },
                ].map((cond) => (
                  <motion.button
                    key={cond.key}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCondition(cond.key)}
                    className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                      condition === cond.key
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-slate-100 text-[#64748B]'
                    }`}
                  >
                    {cond.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* 预警阈值 */}
            <div className="mb-6">
              <label className="text-sm text-[#64748B] mb-2 block">预警阈值</label>
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100">
                <input
                  type="number"
                  placeholder="请输入预警值"
                  value={threshold}
                  onChange={(e) => setThreshold(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-[#334555] placeholder:text-[#94A3B8] focus:outline-none"
                />
              </div>
            </div>

            {/* 确认按钮 */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                if (threshold) {
                  setShowSuccessModal(true);
                }
              }}
              className="w-full py-3 rounded-xl bg-[#2563EB] text-white text-sm font-medium shadow-md shadow-blue-500/20"
            >
              确认设置
            </motion.button>
          </motion.div>
        </motion.div>
      )}

      {/* 预警设置成功弹窗 */}
      <AlertSuccessModal
        isOpen={showSuccessModal}
        onClose={() => {
          setShowSuccessModal(false);
          onClose();
        }}
        alertInfo={{
          targetName,
          condition: condition === 'above' ? '突破' : '跌破',
          threshold,
        }}
      />
    </AnimatePresence>
  );
}

export default AlertSettingPanel;
