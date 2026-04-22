import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronRight, User, Lock, MessageSquare, Bell } from 'lucide-react';
import { GlassCard } from '../components/design-system';
import { useNavigate } from 'react-router-dom';
import { LogoutConfirmModal } from '../components/modals/LogoutConfirmModal';
import { DeleteAccountModal } from '../components/modals/DeleteAccountModal';
import { EditNicknameModal } from '../components/modals/EditNicknameModal';
import { EditAvatarModal } from '../components/modals/EditAvatarModal';
import { EditPhoneModal } from '../components/modals/EditPhoneModal';
import { EditPasswordModal } from '../components/modals/EditPasswordModal';
import { WechatBindModal } from '../components/modals/WechatBindModal';

export function AccountSettings() {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditNicknameModal, setShowEditNicknameModal] = useState(false);
  const [showEditAvatarModal, setShowEditAvatarModal] = useState(false);
  const [showEditPhoneModal, setShowEditPhoneModal] = useState(false);
  const [showEditPasswordModal, setShowEditPasswordModal] = useState(false);
  const [showWechatBindModal, setShowWechatBindModal] = useState(false);

  const [nickname, setNickname] = useState('用户A');
  const [avatar, setAvatar] = useState<string | null>(null);
  const [phone, setPhone] = useState('138****5678');
  const [wechatBound, setWechatBound] = useState(true);
  const [wechatNickname, setWechatNickname] = useState('微信用户');

  const settingsList = [
    { icon: User, label: '头像', value: avatar ? '[已上传]' : '[默认]', action: () => setShowEditAvatarModal(true) },
    { icon: User, label: '昵称', value: nickname, action: () => setShowEditNicknameModal(true) },
    { icon: MessageSquare, label: '手机号', value: phone.slice(0, 3) + '****' + phone.slice(-4), action: () => setShowEditPhoneModal(true) },
    { icon: Lock, label: '修改密码', value: '', action: () => setShowEditPasswordModal(true) },
    { icon: MessageSquare, label: '微信绑定', value: wechatBound ? '已绑定' : '未绑定', action: () => setShowWechatBindModal(true) },
  ];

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
        <h1 className="flex-1 text-center text-lg font-bold text-[#0F172A]">账号设置</h1>
        <div className="w-10" />
      </header>

      {/* 设置列表 */}
      <div className="px-4">
        <GlassCard>
          {settingsList.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.label}
                whileTap={{ scale: 0.97 }}
                onClick={item.action}
                className={`w-full flex items-center justify-between py-4 ${
                  index !== settingsList.length - 1 ? 'border-b border-slate-50' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} className="text-[#64748B]" />
                  <span className="text-sm text-[#334155]">{item.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {item.value && (
                    <span className="text-xs text-[#94A3B8]">{item.value}</span>
                  )}
                  <ChevronRight size={16} className="text-[#94A3B8]" />
                </div>
              </motion.button>
            );
          })}
        </GlassCard>
      </div>

      {/* 推送通知 */}
      <div className="px-4 mt-4">
        <GlassCard>
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <Bell size={18} className="text-[#64748B]" />
              <span className="text-sm text-[#334555]">推送通知</span>
            </div>
            <div className="w-12 h-6 rounded-full bg-[#2563EB] relative">
              <div className="w-5 h-5 rounded-full bg-white shadow-sm absolute top-0.5 right-0.5" />
            </div>
          </div>
        </GlassCard>
      </div>

      {/* 危险操作 */}
      <div className="px-4 mt-4">
        <GlassCard>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowDeleteModal(true)}
            className="w-full py-3 text-center text-sm text-[#EF4444] border-b border-slate-50"
          >
            注销账号
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowLogoutModal(true)}
            className="w-full py-3 text-center text-sm text-[#64748B]"
          >
            退出登录
          </motion.button>
        </GlassCard>
      </div>

      {/* 退出登录确认弹窗 */}
      <LogoutConfirmModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={() => {
          console.log('User logged out');
          setShowLogoutModal(false);
          navigate('/login');
        }}
      />

      {/* 注销账号确认弹窗 */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => {
          console.log('Account deleted');
          setShowDeleteModal(false);
          navigate('/login');
        }}
      />

      {/* 修改昵称弹窗 */}
      <EditNicknameModal
        isOpen={showEditNicknameModal}
        onClose={() => setShowEditNicknameModal(false)}
        onConfirm={(newNickname) => {
          setNickname(newNickname);
          setShowEditNicknameModal(false);
        }}
        currentNickname={nickname}
      />

      {/* 修改头像弹窗 */}
      <EditAvatarModal
        isOpen={showEditAvatarModal}
        onClose={() => setShowEditAvatarModal(false)}
        onConfirm={(newAvatar) => {
          setAvatar(newAvatar);
          setShowEditAvatarModal(false);
        }}
        currentAvatar={avatar}
      />

      {/* 修改手机号弹窗 */}
      <EditPhoneModal
        isOpen={showEditPhoneModal}
        onClose={() => setShowEditPhoneModal(false)}
        onConfirm={(newPhone, code) => {
          console.log('修改手机号:', newPhone, '验证码:', code);
          setPhone(newPhone);
          setShowEditPhoneModal(false);
        }}
        currentPhone={phone}
      />

      {/* 修改密码弹窗 */}
      <EditPasswordModal
        isOpen={showEditPasswordModal}
        onClose={() => setShowEditPasswordModal(false)}
        onConfirm={(oldPassword, newPassword) => {
          console.log('修改密码: 原密码', oldPassword, '新密码', newPassword);
          setShowEditPasswordModal(false);
        }}
      />

      {/* 微信绑定弹窗 */}
      <WechatBindModal
        isOpen={showWechatBindModal}
        onClose={() => setShowWechatBindModal(false)}
        onBind={() => {
          console.log('绑定微信');
          setWechatBound(true);
          setShowWechatBindModal(false);
        }}
        onUnbind={() => {
          console.log('解绑微信');
          setWechatBound(false);
          setShowWechatBindModal(false);
        }}
        isBound={wechatBound}
        wechatNickname={wechatNickname}
      />
    </div>
  );
}

export default AccountSettings;
