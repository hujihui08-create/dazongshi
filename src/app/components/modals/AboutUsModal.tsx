import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Info, ChevronRight, Shield, FileText, Mail, Globe, ExternalLink } from 'lucide-react';

interface AboutUsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_ITEMS = [
  { id: 'privacy', icon: Shield, label: '隐私政策', hasArrow: true },
  { id: 'terms', icon: FileText, label: '用户协议', hasArrow: true },
  { id: 'contact', icon: Mail, label: '联系我们', value: 'support@dazongshi.com', hasArrow: false },
  { id: 'website', icon: Globe, label: '官方网站', value: 'www.dazongshi.com', hasArrow: true },
];

export function AboutUsModal({ isOpen, onClose }: AboutUsModalProps) {
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const handleMenuClick = (id: string) => {
    if (id === 'privacy' || id === 'terms') {
      setActiveTab(id);
    } else if (id === 'website') {
      window.open('https://www.dazongshi.com', '_blank');
    }
  };

  const handleBack = () => {
    setActiveTab(null);
  };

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
            className="w-full bg-white rounded-t-2xl p-4 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {activeTab === 'privacy' ? (
              <PrivacyContent onBack={handleBack} />
            ) : activeTab === 'terms' ? (
              <TermsContent onBack={handleBack} />
            ) : (
              <MainContent onClose={onClose} onMenuClick={handleMenuClick} />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MainContent({ onClose, onMenuClick }: { onClose: () => void; onMenuClick: (id: string) => void }) {
  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-[#0F172A]">关于我们</h3>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="p-1"
        >
          <X size={20} className="text-[#64748B]" />
        </motion.button>
      </div>

      {/* Logo & 版本 */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#3B82F6] flex items-center justify-center shadow-lg mb-4">
          <span className="text-2xl font-bold text-white">大宗</span>
        </div>
        <h2 className="text-xl font-bold text-[#0F172A] mb-1">大宗师</h2>
        <p className="text-sm text-[#64748B]">版本 v1.0.0</p>
        <p className="text-xs text-[#94A3B8] mt-1">Build 2024.01.15</p>
      </div>

      {/* 简介 */}
      <div className="bg-[#F8FAFC] rounded-xl p-4 mb-6">
        <p className="text-sm text-[#334155] leading-relaxed">
          大宗师是专业的大宗商品数据服务平台，为投资者提供实时行情、资讯分析、预警提醒等一站式服务，助力投资决策。
        </p>
      </div>

      {/* 菜单列表 */}
      <div className="space-y-1">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => onMenuClick(item.id)}
              className="w-full flex items-center justify-between py-3 px-2 rounded-lg hover:bg-[#F8FAFC] transition-colors"
            >
              <div className="flex items-center gap-3">
                <Icon size={18} className="text-[#64748B]" />
                <span className="text-sm text-[#334155]">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.value && (
                  <span className="text-xs text-[#94A3B8]">{item.value}</span>
                )}
                {item.hasArrow && (
                  <ChevronRight size={16} className="text-[#94A3B8]" />
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* 版权信息 */}
      <div className="mt-8 pt-6 border-t border-slate-100">
        <p className="text-xs text-[#94A3B8] text-center">
          © 2024 大宗师 版权所有
        </p>
        <p className="text-xs text-[#94A3B8] text-center mt-1">
          大宗资讯行业数据服务领导者
        </p>
      </div>
    </>
  );
}

function PrivacyContent({ onBack }: { onBack: () => void }) {
  return (
    <>
      {/* Header */}
      <div className="flex items-center mb-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="p-1 -ml-1"
        >
          <ChevronRight size={20} className="text-[#64748B] rotate-180" />
        </motion.button>
        <h3 className="flex-1 text-lg font-bold text-[#0F172A] text-center pr-6">隐私政策</h3>
      </div>

      <div className="space-y-4 text-sm text-[#334155] leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
        <section>
          <h4 className="font-semibold text-[#0F172A] mb-2">1. 信息收集</h4>
          <p className="text-[#64748B]">
            我们收集您在使用服务过程中提供的信息，包括但不限于：手机号、设备信息、使用日志等，用于提供服务和改进产品体验。
          </p>
        </section>

        <section>
          <h4 className="font-semibold text-[#0F172A] mb-2">2. 信息使用</h4>
          <p className="text-[#64748B]">
            我们使用您的信息来提供、维护和改进服务，包括个性化推荐、安全保障、客户支持等。
          </p>
        </section>

        <section>
          <h4 className="font-semibold text-[#0F172A] mb-2">3. 信息保护</h4>
          <p className="text-[#64748B]">
            我们采用行业标准的安全措施保护您的个人信息，防止未经授权的访问、使用或泄露。
          </p>
        </section>

        <section>
          <h4 className="font-semibold text-[#0F172A] mb-2">4. 信息共享</h4>
          <p className="text-[#64748B]">
            我们不会向第三方出售您的个人信息。仅在法律要求或获得您同意的情况下，才会与第三方共享必要信息。
          </p>
        </section>

        <section>
          <h4 className="font-semibold text-[#0F172A] mb-2">5. 您的权利</h4>
          <p className="text-[#64748B]">
            您有权访问、更正、删除您的个人信息，也可以随时撤回授权或注销账户。
          </p>
        </section>
      </div>

      <p className="text-xs text-[#94A3B8] mt-4 pt-4 border-t border-slate-100">
        最后更新：2024年1月15日
      </p>
    </>
  );
}

function TermsContent({ onBack }: { onBack: () => void }) {
  return (
    <>
      {/* Header */}
      <div className="flex items-center mb-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="p-1 -ml-1"
        >
          <ChevronRight size={20} className="text-[#64748B] rotate-180" />
        </motion.button>
        <h3 className="flex-1 text-lg font-bold text-[#0F172A] text-center pr-6">用户协议</h3>
      </div>

      <div className="space-y-4 text-sm text-[#334155] leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
        <section>
          <h4 className="font-semibold text-[#0F172A] mb-2">1. 服务条款</h4>
          <p className="text-[#64748B]">
            欢迎使用大宗师服务。使用我们的服务即表示您同意本协议条款。请仔细阅读以下内容。
          </p>
        </section>

        <section>
          <h4 className="font-semibold text-[#0F172A] mb-2">2. 账户注册</h4>
          <p className="text-[#64748B]">
            您需要提供真实、准确的个人信息进行注册。您有责任维护账户安全，对账户下的所有活动负责。
          </p>
        </section>

        <section>
          <h4 className="font-semibold text-[#0F172A] mb-2">3. 服务内容</h4>
          <p className="text-[#64748B]">
            我们提供大宗商品行情数据、资讯分析、预警提醒等服务。服务内容可能随时更新，请以实际提供为准。
          </p>
        </section>

        <section>
          <h4 className="font-semibold text-[#0F172A] mb-2">4. 使用规范</h4>
          <p className="text-[#64748B]">
            禁止利用本服务从事违法违规活动，包括但不限于：传播虚假信息、侵犯他人权益、干扰服务正常运行等。
          </p>
        </section>

        <section>
          <h4 className="font-semibold text-[#0F172A] mb-2">5. 免责声明</h4>
          <p className="text-[#64748B]">
            本服务提供的行情数据仅供参考，不构成投资建议。投资有风险，决策需谨慎。我们不对因使用本服务而产生的任何损失承担责任。
          </p>
        </section>

        <section>
          <h4 className="font-semibold text-[#0F172A] mb-2">6. 协议修改</h4>
          <p className="text-[#64748B]">
            我们保留随时修改本协议的权利。修改后的协议将在应用中公布，继续使用服务即表示接受新协议。
          </p>
        </section>
      </div>

      <p className="text-xs text-[#94A3B8] mt-4 pt-4 border-t border-slate-100">
        最后更新：2024年1月15日
      </p>
    </>
  );
}

export default AboutUsModal;
