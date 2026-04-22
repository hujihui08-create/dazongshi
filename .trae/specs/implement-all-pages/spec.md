# 大宗师 App 全量页面实现 Spec

## Why

根据功能架构文档，需要实现"大宗师"大宗商品数据服务平台的全部页面，包括独立页面、子页面和弹窗组件。目前已完成首页、行情、资讯、我的四个核心 Tab 页面，需要补充实现其他所有页面。

## What Changes

### 独立页面 (16个)
- F2 大宗指数详情页
- F3 资讯详情页
- F4 现货详情页
- F5 期货详情页
- F6 登录/注册页
- F6 密码登录页
- F6 忘记密码页
- F7 偏好设置引导页
- F7 画像摘要页
- F8 积分明细页
- F9 关注管理页
- F10 账号设置页
- F10 消息通知列表页
- F11 预警管理页
- F11 预警详情页
- F12 事件详情页

### 弹窗/面板 (15个)
- 登录引导弹窗
- 分享面板
- 资讯筛选面板
- AI生成等待提示
- 预警设置面板
- 预警设置成功弹窗
- 预警额度用尽弹窗
- 取消关注确认弹窗
- 删除预警确认弹窗
- 签到成功弹窗
- 注册成功弹窗
- 微信绑定手机号弹窗
- 非主力合约登录提示弹窗
- 退出登录确认弹窗
- 账号注销确认弹窗

### 路由配置
- 配置 React Router 路由
- 实现页面间导航

## Impact

- 新增文件: src/app/pages/ 下的所有页面组件
- 新增文件: src/app/components/modals/ 下的弹窗组件
- 修改文件: src/App.tsx 添加路由配置
- 新增依赖: 无

## ADDED Requirements

### Requirement: 实现所有独立页面

The system SHALL implement all 16 independent pages according to the design document.

#### Scenario: Success case
- **WHEN** 用户访问任意页面
- **THEN** 页面按照设计文档展示正确的布局和内容
- **AND** 页面遵循 design-system-specs.md 的设计规范

### Requirement: 实现所有弹窗组件

The system SHALL implement all 15 modal/panel components.

#### Scenario: Success case
- **WHEN** 触发弹窗显示条件
- **THEN** 弹窗正确显示，支持关闭和操作

### Requirement: 配置路由导航

The system SHALL configure React Router for page navigation.

#### Scenario: Success case
- **WHEN** 用户点击导航链接
- **THEN** 正确跳转到对应页面
