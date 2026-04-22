import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Edit2, Trash2 } from 'lucide-react';
import { GlassCard, AnimatedItem } from '../components/design-system';
import { useNavigate } from 'react-router-dom';
import { DeleteAlertModal } from '../components/modals/DeleteAlertModal';

// 预警数据
const alertInfo = {
  type: '指数突破',
  target: '黑色金属指数',
  threshold: 160,
  createdAt: '2026-04-10',
  status: '已触发',
};

// 触发记录
const triggerRecords = [
  { time: '2026-04-14 10:30', value: 160.5 },
  { time: '2026-04-13 15:00', value: 161.2 },
];

export function AlertDetail() {
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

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
        <h1 className="flex-1 text-center text-lg font-bold text-[#0F172A]">预警详情</h1>
        <div className="w-10" />
      </header>

      {/* 预警信息 */}
      <div className="px-4 mb-4">
        <AnimatedItem index={0}>
          <GlassCard>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-[#64748B]">预警类型</span>
                <span className="text-sm text-[#0F172A]">{alertInfo.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#64748B]">监控对象</span>
                <span className="text-sm text-[#0F172A]">{alertInfo.target}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#64748B]">预警阈值</span>
                <span className="text-sm text-[#0F172A]">{alertInfo.threshold}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#64748B]">创建时间</span>
                <span className="text-sm text-[#0F172A]">{alertInfo.createdAt}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#64748B]">状态</span>
                <span className="text-sm text-[#EF4444]">{alertInfo.status}</span>
              </div>
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 触发记录 */}
      <div className="px-4 mb-4">
        <AnimatedItem index={1}>
          <GlassCard>
            <div className="text-[15px] font-semibold text-[#0F172A] mb-4">触发记录</div>
            <div className="space-y-3">
              {triggerRecords.map((record, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between py-3 ${
                    index !== triggerRecords.length - 1 ? 'border-b border-slate-50' : ''
                  }`}
                >
                  <span className="text-sm text-[#334555]">{record.time}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#64748B]">触发</span>
                    <span className="text-sm font-semibold text-[#0F172A] tabular-nums">
                      当前值：{record.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 底部操作 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-4">
        <div className="flex gap-3">
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="flex-1 py-3 rounded-xl bg-slate-100 text-[#64748B] text-sm font-medium flex items-center justify-center gap-2"
          >
            <Edit2 size={16} />
            编辑预警
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowDeleteModal(true)}
            className="flex-1 py-3 rounded-xl bg-[#EF4444] text-white text-sm font-medium flex items-center justify-center gap-2"
          >
            <Trash2 size={16} />
            删除预警
          </motion.button>
        </div>
      </div>

      {/* 删除预警确认弹窗 */}
      <DeleteAlertModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => {
          console.log('Alert deleted');
          setShowDeleteModal(false);
          navigate(-1);
        }}
      />
    </div>
  );
}

export default AlertDetail;
