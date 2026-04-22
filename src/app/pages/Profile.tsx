import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, 
  Bookmark, 
  AlertTriangle, 
  Heart, 
  Coins, 
  MessageSquare, 
  Info, 
  Settings, 
  ChevronRight,
  User
} from 'lucide-react';
import { GlassCard, AnimatedItem } from '../components/design-system';
import { useNavigate } from 'react-router-dom';
import { FeedbackModal } from '../components/modals/FeedbackModal';
import { AboutUsModal } from '../components/modals/AboutUsModal';

// 功能列表数据
const functionList = [
  { icon: Bell, label: '消息通知', badge: '3条未读', showBadge: true, path: '/notifications', type: 'navigate' },
  { icon: Bookmark, label: '我的关注品种', badge: '5个', showBadge: false, path: '/watchlist', type: 'navigate' },
  { icon: AlertTriangle, label: '我的预警', badge: '2个', showBadge: false, path: '/alerts', type: 'navigate' },
  { icon: Heart, label: '我的偏好', badge: '', showBadge: false, path: '/preference/summary', type: 'navigate' },
  { icon: Coins, label: '积分明细', badge: '580分', showBadge: false, path: '/points', type: 'navigate' },
  { icon: MessageSquare, label: '意见反馈', badge: '', showBadge: false, type: 'feedback' },
  { icon: Info, label: '关于我们', badge: '', showBadge: false, type: 'about' },
];

export function Profile() {
  const navigate = useNavigate();
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);

  return (
    <div className="pb-24 pt-4 px-4 bg-[#F8FAFC] min-h-screen font-sans">
      {/* NavBar */}
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold text-[#0F172A]">我的</h1>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/settings')}
          className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
        >
          <Settings size={18} className="text-[#64748B]" />
        </motion.button>
      </header>

      {/* 用户信息卡片 */}
      <div className="mb-4">
        <AnimatedItem index={0}>
          <GlassCard onClick={() => navigate('/settings')}>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2563EB] to-[#3B82F6] flex items-center justify-center shadow-lg">
                <User size={28} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="text-lg font-semibold text-[#0F172A]">用户昵称</div>
                <div className="text-xs text-[#64748B] mt-0.5">ID: 138****5678</div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#D97706] font-medium">
                    积分: 580
                  </span>
                </div>
              </div>
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 功能列表 */}
      <div className="mb-4">
        <AnimatedItem index={1}>
          <GlassCard>
            <div className="space-y-1">
              {functionList.map((item, index) => {
                const Icon = item.icon;
                const handleClick = () => {
                  if (item.type === 'navigate' && item.path) {
                    navigate(item.path);
                  } else if (item.type === 'feedback') {
                    setShowFeedbackModal(true);
                  } else if (item.type === 'about') {
                    setShowAboutModal(true);
                  }
                };
                return (
                  <motion.button
                    key={item.label}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleClick}
                    className={`w-full flex items-center justify-between py-3 ${
                      index !== functionList.length - 1 ? 'border-b border-slate-50' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#F1F5F9] flex items-center justify-center">
                        <Icon size={16} className="text-[#64748B]" />
                      </div>
                      <span className="text-sm text-[#334155]">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.showBadge && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-[#EF4444] text-white">
                          {item.badge}
                        </span>
                      )}
                      {!item.showBadge && item.badge && (
                        <span className="text-xs text-[#94A3B8]">{item.badge}</span>
                      )}
                      <ChevronRight size={16} className="text-[#94A3B8]" />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </GlassCard>
        </AnimatedItem>
      </div>

      {/* 版本信息 */}
      <AnimatedItem index={3}>
        <div className="mt-8 text-center">
          <div className="text-xs text-[#94A3B8]">大宗师 v1.0.0</div>
          <div className="text-xs text-[#94A3B8] mt-1">大宗商品数据服务平台</div>
        </div>
      </AnimatedItem>

      {/* 意见反馈弹窗 */}
      <FeedbackModal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
        onSubmit={(content, contact, images) => {
          console.log('反馈内容:', content);
          console.log('联系方式:', contact);
          console.log('图片:', images);
        }}
      />

      {/* 关于我们弹窗 */}
      <AboutUsModal
        isOpen={showAboutModal}
        onClose={() => setShowAboutModal(false)}
      />
    </div>
  );
}

export default Profile;
