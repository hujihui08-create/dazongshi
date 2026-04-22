import { motion } from 'framer-motion';
import { Home, TrendingUp, Newspaper, User } from 'lucide-react';

interface TabBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { key: 'home', label: '首页', icon: Home },
  { key: 'market', label: '行情', icon: TrendingUp },
  { key: 'news', label: '资讯', icon: Newspaper },
  { key: 'profile', label: '我的', icon: User },
];

export function TabBar({ activeTab, onTabChange }: TabBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-4 z-50">
      <div className="flex justify-around items-center h-14 pb-safe">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const Icon = tab.icon;
          return (
            <motion.button
              key={tab.key}
              whileTap={{ scale: 0.9 }}
              onClick={() => onTabChange(tab.key)}
              className="flex flex-col items-center justify-center flex-1 h-full relative"
            >
              <div className="relative">
                <Icon
                  size={22}
                  className={`transition-colors duration-200 ${
                    isActive ? 'text-[#2563EB]' : 'text-[#94A3B8]'
                  }`}
                />
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#2563EB]" />
                )}
              </div>
              <span
                className={`text-[10px] mt-1 transition-colors duration-200 ${
                  isActive ? 'text-[#2563EB] font-medium' : 'text-[#94A3B8]'
                }`}
              >
                {tab.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export default TabBar;
