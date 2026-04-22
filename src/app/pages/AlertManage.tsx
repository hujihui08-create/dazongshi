import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Edit2, Trash2, Bell, AlertTriangle, ChevronRight, Activity, CheckCircle2, Clock } from 'lucide-react';
import { GlassCard, AnimatedItem } from '../components/design-system';
import { useNavigate } from 'react-router-dom';
import { DeleteAlertModal } from '../components/modals/DeleteAlertModal';
import { AlertLimitModal } from '../components/modals/AlertLimitModal';
import { AlertSettingPanel } from '../components/modals/AlertSettingPanel';

// 预警数据
const initialAlertData = {
  index: [
    { id: 1, type: '指数突破', target: '黑色金属指数', threshold: 160, status: 'triggered', triggerCount: 1, createdAt: '04-10' },
    { id: 2, type: '指数跌破', target: '有色金属指数', threshold: 220, status: 'active', triggerCount: 0, createdAt: '04-12' },
  ],
  price: [
    { id: 3, type: '价格突破', target: '螺纹钢', threshold: 3800, status: 'active', triggerCount: 0, createdAt: '04-11' },
    { id: 4, type: '价格跌破', target: '螺纹钢', threshold: 3700, status: 'active', triggerCount: 0, createdAt: '04-12' },
  ],
  history: [
    { id: 5, type: '价格突破', target: '铜', threshold: 73000, status: 'expired', triggerCount: 2, createdAt: '04-01' },
  ],
};

const tabs = [
  { key: 'index', label: '指数预警' },
  { key: 'price', label: '价格预警' },
  { key: 'history', label: '预警历史' },
];

interface AlertManageProps {
  onBack?: () => void;
}

export function AlertManage({ onBack }: AlertManageProps = {}) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'index' | 'price' | 'history'>('index');
  const [alertData, setAlertData] = useState(initialAlertData);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [showAlertPanel, setShowAlertPanel] = useState(false);
  const [editingAlert, setEditingAlert] = useState<typeof initialAlertData.index[0] | null>(null);
  const [selectedAlertId, setSelectedAlertId] = useState<number | null>(null);

  const currentData = alertData[activeTab];

  // 计算所有活跃的预警数量
  const totalActiveAlerts = alertData.index.length + alertData.price.length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      {/* NavBar */}
      <header className="flex items-center p-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => onBack ? onBack() : navigate(-1)}
          className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
        >
          <ArrowLeft size={18} className="text-[#64748B]" />
        </motion.button>
        <h1 className="flex-1 text-center text-lg font-bold text-[#0F172A]">预警管理</h1>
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

      {/* 预警列表 */}
      <div className="px-4 pb-24">
        {currentData.length > 0 ? (
          <div className="space-y-3">
            {currentData.map((item, index) => {
              const isTriggered = item.status === 'triggered';
              const isExpired = item.status === 'expired';
              const iconColor = isTriggered ? 'text-[#EF4444]' : isExpired ? 'text-[#94A3B8]' : 'text-[#F59E0B]';
              const iconBg = isTriggered ? 'bg-[#EF4444]/10' : isExpired ? 'bg-slate-100' : 'bg-[#F59E0B]/10';
              const statusBg = isTriggered ? 'bg-[#FEF2F2]' : isExpired ? 'bg-slate-100' : 'bg-[#FEF3C7]';
              const statusText = isTriggered ? 'text-[#EF4444]' : isExpired ? 'text-[#64748B]' : 'text-[#D97706]';
              const statusLabel = isTriggered ? '已触发' : isExpired ? '已过期' : '监控中';

              return (
                <AnimatedItem key={item.id} index={index + 1}>
                  <GlassCard>
                    <div className="flex items-center justify-between">
                      <motion.div
                        whileTap={{ scale: 0.97 }}
                        onClick={() => navigate(`/alerts/${item.id}`)}
                        className="flex items-center gap-3 flex-1 cursor-pointer"
                      >
                        <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0`}>
                          {isTriggered ? (
                            <AlertTriangle size={20} className={iconColor} />
                          ) : (
                            <Bell size={20} className={iconColor} />
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-[#0F172A]">
                            {item.target}{item.type.includes('突破') ? '突破' : '跌破'}{item.threshold}
                          </div>
                          <div className="text-xs text-[#64748B] mt-0.5">
                            阈值：{item.threshold.toLocaleString()} · 创建：{item.createdAt}
                            {item.triggerCount > 0 && ` · 已触发 ${item.triggerCount} 次`}
                          </div>
                        </div>
                      </motion.div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div className={`flex items-center justify-center gap-1.5 w-[72px] py-1.5 rounded-lg ${statusBg}`}>
                          {isTriggered ? (
                            <>
                              <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                              >
                                <Activity size={14} className={statusText} />
                              </motion.div>
                              <span className={`text-xs font-semibold ${statusText}`}>{statusLabel}</span>
                            </>
                          ) : isExpired ? (
                            <>
                              <CheckCircle2 size={14} className={statusText} />
                              <span className={`text-xs font-semibold ${statusText}`}>{statusLabel}</span>
                            </>
                          ) : (
                            <>
                              <motion.div
                                animate={{ rotate: [0, 15, -15, 0] }}
                                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                              >
                                <Clock size={14} className={statusText} />
                              </motion.div>
                              <span className={`text-xs font-semibold ${statusText}`}>{statusLabel}</span>
                            </>
                          )}
                        </div>
                        {/* 编辑按钮 - 仅未过期预警可编辑 */}
                        {!isExpired && (
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingAlert(item);
                              setShowAlertPanel(true);
                            }}
                            className="p-2 rounded-lg bg-slate-100 text-[#64748B] hover:bg-[#2563EB]/10 hover:text-[#2563EB] transition-colors"
                          >
                            <Edit2 size={16} />
                          </motion.button>
                        )}
                        {/* 删除按钮 */}
                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedAlertId(item.id);
                            setShowDeleteModal(true);
                          }}
                          className="p-2 rounded-lg bg-slate-100 text-[#64748B] hover:bg-[#EF4444]/10 hover:text-[#EF4444] transition-colors"
                        >
                          <Trash2 size={16} />
                        </motion.button>
                      </div>
                    </div>
                  </GlassCard>
                </AnimatedItem>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <Bell size={32} className="text-[#94A3B8]" />
            </div>
            <div className="text-sm text-[#64748B]">暂无预警</div>
            <div className="text-xs text-[#94A3B8] mt-1">点击右下角"+"添加预警</div>
          </div>
        )}
      </div>

      {/* 添加预警按钮 */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          // 检查是否超过3个预警限制
          if (totalActiveAlerts >= 3) {
            setShowLimitModal(true);
          } else {
            setEditingAlert(null);
            setShowAlertPanel(true);
          }
        }}
        className="fixed bottom-20 right-4 w-14 h-14 rounded-full bg-[#2563EB] text-white shadow-lg shadow-blue-500/30 flex items-center justify-center"
      >
        <Plus size={24} />
      </motion.button>

      {/* 预警设置弹窗 */}
      <AlertSettingPanel
        isOpen={showAlertPanel}
        onClose={() => {
          setShowAlertPanel(false);
          setEditingAlert(null);
        }}
        targetName={editingAlert?.target}
      />

      {/* 删除预警确认弹窗 */}
      <DeleteAlertModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedAlertId(null);
        }}
        onConfirm={() => {
          if (selectedAlertId) {
            setAlertData(prev => ({
              ...prev,
              [activeTab]: prev[activeTab].filter((item: any) => item.id !== selectedAlertId)
            }));
          }
          setShowDeleteModal(false);
          setSelectedAlertId(null);
        }}
      />

      {/* 预警数量限制弹窗 */}
      <AlertLimitModal
        isOpen={showLimitModal}
        onClose={() => setShowLimitModal(false)}
      />
    </div>
  );
}

export default AlertManage;
