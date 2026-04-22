# 大宗师 App 剩余页面与弹窗补齐 Spec

## Why

根据功能架构文档《大宗师-前端功能架构图与全量页面清单 (2).md》，需要补齐"大宗师"大宗商品数据服务平台的剩余页面、子页面和弹窗组件，完善所有交互流程和页面跳转，确保用户操作流程完整顺畅。

## 当前状态分析

### 已完成的页面 (17个)
- ✅ Home.tsx - 首页 (F1)
- ✅ Market.tsx - 行情页 (F4/F5 现货+期货列表)
- ✅ News.tsx - 资讯列表页 (F3)
- ✅ Profile.tsx - 个人中心页 (F10)
- ✅ IndexDetail.tsx - 大宗指数详情页 (F2)
- ✅ NewsDetail.tsx - 资讯详情页 (F3)
- ✅ SpotDetail.tsx - 现货详情页 (F4)
- ✅ FuturesDetail.tsx - 期货详情页 (F5)
- ✅ Login.tsx - 登录/注册页（含验证码登录、密码登录）(F6)
- ✅ PreferenceGuide.tsx - 偏好设置引导页 (F7)
- ✅ PreferenceSummary.tsx - 画像摘要页 (F7)
- ✅ PointsDetail.tsx - 积分明细页 (F8)
- ✅ WatchlistManage.tsx - 关注管理页 (F9)
- ✅ AccountSettings.tsx - 账号设置页 (F10)
- ✅ Notifications.tsx - 消息通知列表页 (F10)
- ✅ AlertManage.tsx - 预警管理页 (F11)
- ✅ AlertDetail.tsx - 预警详情页 (F11)

### 已完成的弹窗 (2个)
- ✅ AlertSettingPanel.tsx - 预警设置面板
- ✅ LoginPromptModal.tsx - 登录引导弹窗

### 缺失的页面 (2个)
- ❌ EventDetail.tsx - 事件详情页 (F12)
- ❌ VarietyOffline.tsx - 品种已下架提示页 (F12)

### 缺失的弹窗/面板 (15个)
- ❌ SharePanel.tsx - 分享面板 (ActionSheet)
- ❌ ExportPanel.tsx - 导出选项面板 (ActionSheet)
- ❌ NewsFilterPanel.tsx - 资讯筛选面板（顶部滑入）
- ❌ AIGeneratingModal.tsx - AI生成等待提示 (Modal)
- ❌ AlertSuccessModal.tsx - 预警设置成功弹窗 (ActionSheet)
- ❌ AlertLimitModal.tsx - 预警额度用尽弹窗 (Modal)
- ❌ DeleteAlertModal.tsx - 删除预警确认弹窗 (Modal)
- ❌ CheckInSuccessModal.tsx - 签到成功弹窗 (ActionSheet)
- ❌ RegisterSuccessModal.tsx - 注册成功弹窗 (ActionSheet)
- ❌ BindPhoneModal.tsx - 微信绑定手机号弹窗 (ActionSheet)
- ❌ LoginRequiredModal.tsx - 非主力合约登录提示弹窗 (ActionSheet)
- ❌ LogoutConfirmModal.tsx - 退出登录确认弹窗 (Modal)
- ❌ UnfollowConfirmModal.tsx - 取消关注确认弹窗 (Modal)
- ❌ DeleteAccountModal.tsx - 账号注销确认弹窗 (Popup)
- ❌ EditNicknameModal.tsx - 修改昵称弹窗 (Modal)

### 缺失的独立页面 (2个)
- ❌ UserAgreement.tsx - 用户协议页
- ❌ PrivacyPolicy.tsx - 隐私政策页

### 需要完善的交互
- 页面间的跳转链接
- 弹窗的触发和关闭逻辑
- 登录状态的判断和引导
- 资讯筛选面板需要从News.tsx抽离

## What Changes

### 新增页面
- **EventDetail.tsx** - 事件详情页，展示事件信息和关联品种
- **VarietyOffline.tsx** - 品种已下架提示页
- **UserAgreement.tsx** - 用户协议页
- **PrivacyPolicy.tsx** - 隐私政策页

### 新增弹窗组件
- **SharePanel.tsx** - 底部弹出分享面板
- **ExportPanel.tsx** - 导出选项面板
- **NewsFilterPanel.tsx** - 资讯筛选面板（从News.tsx抽离）
- **AIGeneratingModal.tsx** - AI生成等待提示弹窗
- **AlertSuccessModal.tsx** - 预警设置成功提示
- **AlertLimitModal.tsx** - 预警额度用尽提示
- **DeleteAlertModal.tsx** - 删除预警确认弹窗
- **CheckInSuccessModal.tsx** - 签到成功弹窗
- **RegisterSuccessModal.tsx** - 注册成功弹窗
- **BindPhoneModal.tsx** - 微信绑定手机号弹窗
- **LoginRequiredModal.tsx** - 非主力合约登录提示
- **LogoutConfirmModal.tsx** - 退出登录确认弹窗
- **UnfollowConfirmModal.tsx** - 取消关注确认弹窗
- **DeleteAccountModal.tsx** - 账号注销确认弹窗
- **EditNicknameModal.tsx** - 修改昵称弹窗

### 完善交互
- 在相关页面集成弹窗组件
- 实现页面间的正确跳转
- 添加登录状态判断
- 完善滑动操作和删除确认

## Impact

- 新增文件: src/app/pages/EventDetail.tsx
- 新增文件: src/app/pages/VarietyOffline.tsx
- 新增文件: src/app/pages/UserAgreement.tsx
- 新增文件: src/app/pages/PrivacyPolicy.tsx
- 新增文件: src/app/components/modals/ 下的15个弹窗组件
- 修改文件: 多个页面文件添加弹窗集成和跳转逻辑
- 修改文件: App.tsx 添加新页面路由

## ADDED Requirements

### Requirement: 实现事件详情页

The system SHALL implement the EventDetail page to display event information and related varieties.

#### Scenario: Success case
- **WHEN** 用户点击关联事件
- **THEN** 跳转到事件详情页
- **AND** 页面展示事件标题、时间、来源、内容摘要、关联品种列表、关联指数

### Requirement: 实现品种已下架提示页

The system SHALL implement the VarietyOffline page for discontinued varieties.

#### Scenario: Success case
- **WHEN** 用户访问已下架品种
- **THEN** 显示品种已下架提示页
- **AND** 提供返回首页和查看其他品种的入口

### Requirement: 实现用户协议和隐私政策页

The system SHALL implement UserAgreement and PrivacyPolicy pages.

#### Scenario: Success case
- **WHEN** 用户点击登录页的协议链接
- **THEN** 正确跳转到对应页面
- **AND** 页面展示完整的协议内容

### Requirement: 实现所有缺失弹窗组件

The system SHALL implement all 15 missing modal components according to the design document.

#### Scenario: Success case
- **WHEN** 触发弹窗显示条件
- **THEN** 弹窗正确显示，支持关闭和操作
- **AND** 弹窗遵循 design-system-specs.md 的设计规范

### Requirement: 完善页面交互和跳转

The system SHALL integrate modals and navigation in relevant pages.

#### Scenario: Success case
- **WHEN** 用户点击操作按钮
- **THEN** 正确触发弹窗或跳转页面
- **AND** 未登录用户访问受限功能时显示登录引导
