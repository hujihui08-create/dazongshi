import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, X, Camera, Check } from 'lucide-react';

interface EditAvatarModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (avatarUrl: string | null) => void;
  currentAvatar?: string | null;
}

const PRESET_AVATARS = [
  { color: 'from-[#2563EB] to-[#3B82F6]', bg: '#EFF6FF' },
  { color: 'from-[#EF4444] to-[#F87171]', bg: '#FEF2F2' },
  { color: 'from-[#10B981] to-[#34D399]', bg: '#ECFDF5' },
  { color: 'from-[#F59E0B] to-[#FBBF24]', bg: '#FEF3C7' },
  { color: 'from-[#8B5CF6] to-[#A78BFA]', bg: '#F5F3FF' },
  { color: 'from-[#EC4899] to-[#F472B6]', bg: '#FDF2F8' },
];

export function EditAvatarModal({ isOpen, onClose, onConfirm, currentAvatar }: EditAvatarModalProps) {
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(currentAvatar || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setUploadedImage(currentAvatar || null);
      setSelectedPreset(null);
    }
  }, [isOpen, currentAvatar]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
        setSelectedPreset(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePresetSelect = (index: number) => {
    setSelectedPreset(index);
    setUploadedImage(null);
  };

  const handleConfirm = () => {
    if (uploadedImage) {
      onConfirm(uploadedImage);
    } else if (selectedPreset !== null) {
      onConfirm(`preset-${selectedPreset}`);
    } else {
      onConfirm(null);
    }
  };

  const handleClose = () => {
    setUploadedImage(currentAvatar || null);
    setSelectedPreset(null);
    onClose();
  };

  const hasChange = uploadedImage !== (currentAvatar || null) || selectedPreset !== null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-white rounded-2xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 图标 */}
            <div className="flex justify-center mb-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.1 }}
                className="w-14 h-14 rounded-full bg-[#EFF6FF] flex items-center justify-center"
              >
                <Camera size={24} className="text-[#2563EB]" />
              </motion.div>
            </div>

            {/* 标题 */}
            <h3 className="text-lg font-bold text-[#0F172A] text-center mb-2">
              修改头像
            </h3>

            {/* 当前头像预览 */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                {uploadedImage ? (
                  <img
                    src={uploadedImage}
                    alt="Avatar"
                    className="w-20 h-20 rounded-full object-cover border-2 border-[#2563EB]"
                  />
                ) : selectedPreset !== null ? (
                  <div
                    className={`w-20 h-20 rounded-full bg-gradient-to-br ${PRESET_AVATARS[selectedPreset].color} flex items-center justify-center border-2 border-white shadow-lg`}
                  >
                    <User size={36} className="text-white" />
                  </div>
                ) : (
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2563EB] to-[#3B82F6] flex items-center justify-center border-2 border-white shadow-lg">
                    <User size={36} className="text-white" />
                  </div>
                )}
              </div>
            </div>

            {/* 上传按钮 */}
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-3 mb-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[#334155] text-sm font-medium flex items-center justify-center gap-2"
            >
              <Camera size={16} />
              上传图片
            </motion.button>

            {/* 预设头像 */}
            <div className="mb-6">
              <label className="text-sm text-[#64748B] mb-3 block">选择预设头像</label>
              <div className="flex justify-center gap-3 flex-wrap">
                {PRESET_AVATARS.map((avatar, index) => (
                  <motion.button
                    key={index}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handlePresetSelect(index)}
                    className={`relative w-12 h-12 rounded-full bg-gradient-to-br ${avatar.color} flex items-center justify-center ${
                      selectedPreset === index ? 'ring-2 ring-[#2563EB] ring-offset-2' : ''
                    }`}
                  >
                    <User size={20} className="text-white" />
                    {selectedPreset === index && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#2563EB] flex items-center justify-center">
                        <Check size={12} className="text-white" />
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* 按钮组 */}
            <div className="flex gap-3">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleClose}
                className="flex-1 py-3 rounded-xl bg-slate-100 text-[#64748B] text-sm font-medium"
              >
                取消
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleConfirm}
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

export default EditAvatarModal;
