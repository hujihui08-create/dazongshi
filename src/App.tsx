import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { TabBar } from './app/components/TabBar';
import { Home } from './app/pages/Home';
import { Market } from './app/pages/Market';
import { News } from './app/pages/News';
import { Profile } from './app/pages/Profile';
import { IndexDetail } from './app/pages/IndexDetail';
import { NewsDetail } from './app/pages/NewsDetail';
import { SpotDetail } from './app/pages/SpotDetail';
import { FuturesDetail } from './app/pages/FuturesDetail';
import { Login } from './app/pages/Login';
import { PreferenceGuide } from './app/pages/PreferenceGuide';
import { PreferenceSummary } from './app/pages/PreferenceSummary';
import { PointsDetail } from './app/pages/PointsDetail';
import { WatchlistManage } from './app/pages/WatchlistManage';
import { AccountSettings } from './app/pages/AccountSettings';
import { Notifications } from './app/pages/Notifications';
import { AlertManage } from './app/pages/AlertManage';
import { AlertDetail } from './app/pages/AlertDetail';
import { EventDetail } from './app/pages/EventDetail';
import { UserAgreement } from './app/pages/UserAgreement';
import { PrivacyPolicy } from './app/pages/PrivacyPolicy';
import { VarietyOffline } from './app/pages/VarietyOffline';

// 主布局组件
function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');
  const [showAlerts, setShowAlerts] = useState(false);

  // 根据 URL 路径设置初始 activeTab
  useEffect(() => {
    const path = location.pathname;
    if (path === '/news') {
      setActiveTab('news');
    } else if (path === '/market') {
      setActiveTab('market');
    } else if (path === '/profile') {
      setActiveTab('profile');
    } else if (path === '/') {
      setActiveTab('home');
    }
  }, [location.pathname]);

  // 当 Tab 切换时，同步更新 URL
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') {
      navigate('/');
    } else if (tab === 'market') {
      navigate('/market');
    } else if (tab === 'news') {
      navigate('/news');
    } else if (tab === 'profile') {
      navigate('/profile');
    }
  };

  const handleNavigateToAlerts = () => {
    setShowAlerts(true);
  };

  const handleBackFromAlerts = () => {
    setShowAlerts(false);
  };

  const renderPage = () => {
    if (showAlerts) {
      return <AlertManage onBack={handleBackFromAlerts} />;
    }

    switch (activeTab) {
      case 'home':
        return <Home onNavigateToAlerts={handleNavigateToAlerts} />;
      case 'market':
        return <Market />;
      case 'news':
        return <News />;
      case 'profile':
        return <Profile />;
      default:
        return <Home onNavigateToAlerts={handleNavigateToAlerts} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {renderPage()}
      {!showAlerts && <TabBar activeTab={activeTab} onTabChange={handleTabChange} />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* 主布局路由 */}
        <Route path="/" element={<MainLayout />} />
        <Route path="/market" element={<MainLayout />} />
        <Route path="/news" element={<MainLayout />} />
        <Route path="/profile" element={<MainLayout />} />
        
        {/* 详情页面路由 */}
        <Route path="/index/:id" element={<IndexDetail />} />
        <Route path="/news/:id" element={<NewsDetail />} />
        <Route path="/spot/:id" element={<SpotDetail />} />
        <Route path="/futures/:id" element={<FuturesDetail />} />
        <Route path="/event/:id" element={<EventDetail />} />
        
        {/* 用户相关页面 */}
        <Route path="/login" element={<Login />} />
        <Route path="/preference/guide" element={<PreferenceGuide />} />
        <Route path="/preference/summary" element={<PreferenceSummary />} />
        <Route path="/points" element={<PointsDetail />} />
        <Route path="/watchlist" element={<WatchlistManage />} />
        <Route path="/settings" element={<AccountSettings />} />
        <Route path="/notifications" element={<Notifications />} />
        
        {/* 预警相关页面 */}
        <Route path="/alerts" element={<AlertManage />} />
        <Route path="/alerts/:id" element={<AlertDetail />} />
        
        {/* 隐私政策页面 */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        
        {/* 用户协议页面 */}
        <Route path="/user-agreement" element={<UserAgreement />} />
        
        {/* 品种下线页面 */}
        <Route path="/variety-offline" element={<VarietyOffline />} />
        
        {/* 默认重定向 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
