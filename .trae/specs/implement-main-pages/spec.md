# 大宗师 App 主要页面实现 Spec

## Why

根据功能架构文档，需要实现"大宗师"大宗商品数据服务平台的四个核心 Tab 页面：首页、行情、资讯、我的。这些页面构成了 App 的核心用户体验，需要严格按照设计规范实现。

## What Changes

- 创建首页 (Home) - 包含大宗指数、功能入口、政策动态、我的关注、热门资讯
- 创建行情页 (Market) - 包含现货/期货切换、品种列表、筛选功能
- 创建资讯页 (News) - 包含资讯列表、Tab 切换、筛选功能
- 创建我的页 (Profile) - 包含用户信息、功能列表
- 创建底部 TabBar 导航组件
- 配置 React Router 路由
- 更新 App.tsx 整合所有页面

## Impact

- 新增文件: src/app/pages/Home.tsx, Market.tsx, News.tsx, Profile.tsx
- 新增文件: src/app/components/TabBar.tsx
- 修改文件: src/App.tsx
- 新增依赖: react-router-dom

## ADDED Requirements

### Requirement: 首页实现

The system SHALL create the Home page with all required sections.

#### Scenario: Success case
- **WHEN** 用户访问首页
- **THEN** 展示大宗指数横向滚动卡片、功能入口（现货/期货/指数/预警）、政策动态列表、我的关注列表、热门资讯列表
- **AND** 页面遵循 design-system-specs.md 的设计规范

### Requirement: 行情页实现

The system SHALL create the Market page with spot and futures market data.

#### Scenario: Success case
- **WHEN** 用户访问行情页
- **THEN** 展示现货/期货 Tab 切换、品种列表、价格涨跌信息
- **AND** 支持筛选功能

### Requirement: 资讯页实现

The system SHALL create the News page with news listing.

#### Scenario: Success case
- **WHEN** 用户访问资讯页
- **THEN** 展示资讯列表、推荐/热榜/快讯 Tab 切换
- **AND** 支持筛选功能

### Requirement: 我的页实现

The system SHALL create the Profile page with user info and settings.

#### Scenario: Success case
- **WHEN** 用户访问我的页
- **THEN** 展示用户信息卡片、功能列表（消息通知、我的关注、我的预警、积分明细等）

### Requirement: TabBar 导航

The system SHALL create a bottom TabBar component for navigation.

#### Scenario: Success case
- **WHEN** 用户点击 TabBar 图标
- **THEN** 切换到对应页面
- **AND** 活跃 Tab 有高亮显示

### Requirement: 路由配置

The system SHALL configure React Router for page navigation.

#### Scenario: Success case
- **WHEN** 应用启动
- **THEN** 所有页面可以通过路由访问
