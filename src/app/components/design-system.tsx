import React from 'react';
import { Card } from 'antd';
import { motion } from 'framer-motion';

// 设计系统常量 - 来自 design-system-specs.md
export const colors = {
  // 品牌主色
  primary: '#2563EB',
  // 行情色
  marketUp: '#EF4444',
  marketDown: '#10B981',
  // 背景色
  appBg: '#F8FAFC',
  cardBg: '#FFFFFF',
  // 文字色
  textPrimary: '#0F172A',
  textSecondary: '#334155',
  textTertiary: '#64748B',
  textQuaternary: '#94A3B8',
  // 边框色
  borderLight: '#F8FAFC', // slate-50
  borderDefault: '#F1F5F9', // slate-100
  borderDark: '#E2E8F0', // slate-200
} as const;

// GlassCard 组件 Props
interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  bodyStyle?: React.CSSProperties;
  onClick?: () => void;
  hoverable?: boolean;
}

/**
 * GlassCard 组件 - 纯白微拟态卡片
 * 遵循 design-system-specs.md 规范
 * Tailwind 配置: bg-white border-slate-50 shadow-sm
 */
export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  style,
  bodyStyle,
  onClick,
  hoverable = false,
}) => {
  const cardContent = (
    <Card
      className={`bg-white border-slate-50 shadow-sm ${className}`}
      style={{
        borderRadius: '12px',
        ...style,
      }}
      styles={{
        body: {
          padding: '1rem',
          ...bodyStyle,
        },
      }}
      onClick={onClick}
      hoverable={hoverable}
    >
      {children}
    </Card>
  );

  // 如果有点击事件，添加点击动效
  if (onClick) {
    return (
      <motion.div
        whileTap={{ scale: 0.97 }}
        className="cursor-pointer"
      >
        {cardContent}
      </motion.div>
    );
  }

  return cardContent;
};

/**
 * 动画容器 - 用于列表项进场动画
 * 遵循 design-system-specs.md 的微动效规范
 */
interface AnimatedItemProps {
  children: React.ReactNode;
  index?: number;
  className?: string;
}

export const AnimatedItem: React.FC<AnimatedItemProps> = ({
  children,
  index = 0,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.05,
        duration: 0.3,
        ease: 'easeOut',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * 活跃指示器 - 用于 Tab 底部下划线或指示条切换
 * 使用 layoutId 弹簧动画
 */
interface ActiveIndicatorProps {
  layoutId?: string;
  className?: string;
}

export const ActiveIndicator: React.FC<ActiveIndicatorProps> = ({
  layoutId = 'activeTabIndicator',
  className = '',
}) => {
  return (
    <motion.div
      layoutId={layoutId}
      className={`absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB] rounded-full ${className}`}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 30,
      }}
    />
  );
};

/**
 * 页面容器 - 标准页面布局结构
 * 遵循 design-system-specs.md 的布局规范
 */
interface PageContainerProps {
  children: React.ReactNode;
  title?: string;
  rightAction?: React.ReactNode;
  className?: string;
}

export const PageContainer: React.FC<PageContainerProps> = ({
  children,
  title,
  rightAction,
  className = '',
}) => {
  return (
    <div className={`pb-24 pt-4 px-4 bg-[#F8FAFC] min-h-screen font-sans ${className}`}>
      {title && (
        <header className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-[#0F172A]">{title}</h1>
          {rightAction}
        </header>
      )}
      <div className="space-y-3">{children}</div>
    </div>
  );
};

/**
 * 价格显示组件 - 自动处理涨跌颜色和 tabular-nums
 */
interface PriceDisplayProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  showSign?: boolean;
  className?: string;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  value,
  prefix = '',
  suffix = '',
  decimals = 2,
  showSign = false,
  className = '',
}) => {
  const isPositive = value >= 0;
  const colorClass = value === 0 ? 'text-[#64748B]' : isPositive ? 'text-[#EF4444]' : 'text-[#10B981]';
  const sign = showSign ? (isPositive ? '+' : '') : '';

  return (
    <span className={`tabular-nums ${colorClass} ${className}`}>
      {prefix}{sign}{value.toFixed(decimals)}{suffix}
    </span>
  );
};

/**
 * 涨跌幅显示组件
 */
interface ChangePercentProps {
  value: number;
  className?: string;
}

export const ChangePercent: React.FC<ChangePercentProps> = ({
  value,
  className = '',
}) => {
  const isPositive = value >= 0;
  const bgColor = isPositive ? 'bg-[#FEF2F2]' : 'bg-[#ECFDF5]';
  const textColor = isPositive ? 'text-[#EF4444]' : 'text-[#10B981]';

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs tabular-nums ${bgColor} ${textColor} ${className}`}>
      {isPositive ? '+' : ''}{value.toFixed(2)}%
    </span>
  );
};

// 导出所有组件
export default {
  GlassCard,
  AnimatedItem,
  ActiveIndicator,
  PageContainer,
  PriceDisplay,
  ChangePercent,
  colors,
};
