import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Frown } from 'lucide-react';
import { Button } from 'antd';

export const VarietyOffline: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-6 font-sans">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="flex flex-col items-center text-center"
      >
        {/* 大图标 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4, ease: 'easeOut' }}
          className="mb-6"
        >
          <div className="w-24 h-24 rounded-full bg-[#F1F5F9] flex items-center justify-center">
            <Frown size={48} className="text-[#94A3B8]" />
          </div>
        </motion.div>

        {/* 主标题 */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4, ease: 'easeOut' }}
          className="text-2xl font-bold text-[#0F172A] mb-3"
        >
          该品种已下架
        </motion.h1>

        {/* 副标题 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4, ease: 'easeOut' }}
          className="text-[#64748B] text-base mb-10"
        >
          该品种数据已停止更新，感谢您的关注
        </motion.p>

        {/* 按钮组 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row gap-3 w-full max-w-xs"
        >
          <Button
            type="primary"
            size="large"
            onClick={() => navigate('/')}
            className="flex-1 h-12 rounded-xl font-medium"
            style={{
              backgroundColor: '#2563EB',
              borderColor: '#2563EB',
            }}
          >
            返回首页
          </Button>
          <Button
            size="large"
            onClick={() => navigate('/market')}
            className="flex-1 h-12 rounded-xl font-medium border-[#E2E8F0] text-[#334155]"
          >
            查看其他品种
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default VarietyOffline;
