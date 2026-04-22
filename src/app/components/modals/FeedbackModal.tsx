import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageSquare, Send, Image as ImageIcon, CheckCircle } from 'lucide-react';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (content: string, contact: string, images: string[]) => void;
}

const FEEDBACK_TYPES = [
  { id: 'bug', label: '功能异常' },
  { id: 'feature', label: '功能建议' },
  { id: 'content', label: '内容问题' },
  { id: 'other', label: '其他' },
];

export function FeedbackModal({ isOpen, onClose, onSubmit }: FeedbackModalProps) {
  const [selectedType, setSelectedType] = useState('bug');
  const [content, setContent] = useState('');
  const [contact, setContact] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  // 关闭时重置状态
  useEffect(() => {
    if (!isOpen) {
      setSelectedType('bug');
      setContent('');
      setContact('');
      setImages([]);
      setShowSuccess(false);
    }
  }, [isOpen]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && images.length < 3) {
      Array.from(files).slice(0, 3 - images.length).forEach(file => {
        const reader = new FileReader();
        reader.onload = (event) => {
          setImages(prev => [...prev, event.target?.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (content.trim().length >= 10) {
      onSubmit(content.trim(), contact.trim(), images);
      setShowSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1500);
    }
  };

  const canSubmit = content.trim().length >= 10;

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
            className="w-full bg-white rounded-t-2xl p-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {showSuccess ? (
              <div className="py-12 flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.1 }}
                  className="w-16 h-16 rounded-full bg-[#ECFDF5] flex items-center justify-center mb-4"
                >
                  <CheckCircle size={32} className="text-[#10B981]" />
                </motion.div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-2">提交成功</h3>
                <p className="text-sm text-[#64748B] text-center">
                  感谢您的反馈，我们会尽快处理
                </p>
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-[#0F172A]">意见反馈</h3>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={onClose}
                    className="p-1"
                  >
                    <X size={20} className="text-[#64748B]" />
                  </motion.button>
                </div>

                {/* 反馈类型 */}
                <div className="mb-4">
                  <label className="text-sm text-[#64748B] mb-2 block">反馈类型</label>
                  <div className="flex flex-wrap gap-2">
                    {FEEDBACK_TYPES.map((type) => (
                      <motion.button
                        key={type.id}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedType(type.id)}
                        className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                          selectedType === type.id
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-[#F1F5F9] text-[#64748B]'
                        }`}
                      >
                        {type.label}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* 反馈内容 */}
                <div className="mb-4">
                  <label className="text-sm text-[#64748B] mb-2 block">
                    问题描述 <span className="text-[#EF4444]">*</span>
                  </label>
                  <textarea
                    placeholder="请详细描述您遇到的问题或建议，至少10个字..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    maxLength={500}
                    className="w-full h-32 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/20 resize-none"
                  />
                  <div className="flex justify-end mt-1">
                    <span className={`text-xs ${content.length < 10 ? 'text-[#EF4444]' : 'text-[#94A3B8]'}`}>
                      {content.length}/500 (至少10字)
                    </span>
                  </div>
                </div>

                {/* 图片上传 */}
                <div className="mb-4">
                  <label className="text-sm text-[#64748B] mb-2 block">添加图片（选填，最多3张）</label>
                  <div className="flex gap-2 flex-wrap">
                    {images.map((img, index) => (
                      <div key={index} className="relative w-20 h-20 rounded-lg overflow-hidden">
                        <img src={img} alt="" className="w-full h-full object-cover" />
                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeImage(index)}
                          className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/50 flex items-center justify-center"
                        >
                          <X size={12} className="text-white" />
                        </motion.button>
                      </div>
                    ))}
                    {images.length < 3 && (
                      <label className="w-20 h-20 rounded-lg bg-[#F8FAFC] border border-dashed border-slate-300 flex flex-col items-center justify-center cursor-pointer">
                        <ImageIcon size={20} className="text-[#94A3B8] mb-1" />
                        <span className="text-xs text-[#94A3B8]">添加图片</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                {/* 联系方式 */}
                <div className="mb-6">
                  <label className="text-sm text-[#64748B] mb-2 block">联系方式（选填）</label>
                  <input
                    type="text"
                    placeholder="手机号或邮箱，方便我们联系您"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-100 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/20"
                  />
                </div>

                {/* 提交按钮 */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSubmit}
                  disabled={!canSubmit}
                  className={`w-full py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
                    canSubmit
                      ? 'bg-[#2563EB] text-white shadow-md shadow-blue-500/20'
                      : 'bg-slate-100 text-[#94A3B8]'
                  }`}
                >
                  <Send size={16} />
                  提交反馈
                </motion.button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default FeedbackModal;
