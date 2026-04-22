# Tasks

## 阶段一：详情页面

- [ ] Task 1: 创建大宗指数详情页 (IndexDetail)
  - [ ] SubTask 1.1: 创建页面组件
  - [ ] SubTask 1.2: 实现指数概览和走势图
  - [ ] SubTask 1.3: 实现成分品种涨跌列表
  - [ ] SubTask 1.4: 实现关联事件列表

- [ ] Task 2: 创建资讯详情页 (NewsDetail)
  - [ ] SubTask 2.1: 创建页面组件
  - [ ] SubTask 2.2: 实现标题区和正文区
  - [ ] SubTask 2.3: 实现浮动操作栏

- [ ] Task 3: 创建现货详情页 (SpotDetail)
  - [ ] SubTask 3.1: 创建页面组件
  - [ ] SubTask 3.2: 实现价格概览
  - [ ] SubTask 3.3: 实现走势图
  - [ ] SubTask 3.4: 实现趋势分析和相关政策

- [ ] Task 4: 创建期货详情页 (FuturesDetail)
  - [ ] SubTask 4.1: 创建页面组件
  - [ ] SubTask 4.2: 实现价格概览和K线图
  - [ ] SubTask 4.3: 实现趋势分析

## 阶段二：用户相关页面

- [ ] Task 5: 创建登录/注册页 (Login)
  - [ ] SubTask 5.1: 创建验证码登录页面
  - [ ] SubTask 5.2: 创建密码登录页面
  - [ ] SubTask 5.3: 创建忘记密码页面

- [ ] Task 6: 创建偏好设置相关页面
  - [ ] SubTask 6.1: 创建偏好设置引导页 (PreferenceGuide)
  - [ ] SubTask 6.2: 创建画像摘要页 (PreferenceSummary)

- [ ] Task 7: 创建积分明细页 (PointsDetail)
  - [ ] SubTask 7.1: 创建页面组件
  - [ ] SubTask 7.2: 实现积分概览和记录列表

- [ ] Task 8: 创建关注管理页 (WatchlistManage)
  - [ ] SubTask 8.1: 创建页面组件
  - [ ] SubTask 8.2: 实现Tab切换和关注列表

- [ ] Task 9: 创建账号设置相关页面
  - [ ] SubTask 9.1: 创建账号设置页 (AccountSettings)
  - [ ] SubTask 9.2: 创建消息通知列表页 (Notifications)

## 阶段三：预警相关页面

- [ ] Task 10: 创建预警管理页 (AlertManage)
  - [ ] SubTask 10.1: 创建页面组件
  - [ ] SubTask 10.2: 实现Tab切换和预警列表

- [ ] Task 11: 创建预警详情页 (AlertDetail)
  - [ ] SubTask 11.1: 创建页面组件
  - [ ] SubTask 11.2: 实现预警信息和触发记录

- [ ] Task 12: 创建事件详情页 (EventDetail)
  - [ ] SubTask 12.1: 创建页面组件
  - [ ] SubTask 12.2: 实现事件信息和关联品种

## 阶段四：弹窗组件

- [ ] Task 13: 创建通用弹窗组件
  - [ ] SubTask 13.1: 创建登录引导弹窗 (LoginPromptModal)
  - [ ] SubTask 13.2: 创建分享面板 (SharePanel)
  - [ ] SubTask 13.3: 创建资讯筛选面板 (NewsFilterPanel)
  - [ ] SubTask 13.4: 创建AI生成等待提示 (AIGeneratingModal)

- [ ] Task 14: 创建预警相关弹窗
  - [ ] SubTask 14.1: 创建预警设置面板 (AlertSettingPanel)
  - [ ] SubTask 14.2: 创建预警设置成功弹窗 (AlertSuccessModal)
  - [ ] SubTask 14.3: 创建预警额度用尽弹窗 (AlertLimitModal)
  - [ ] SubTask 14.4: 创建删除预警确认弹窗 (DeleteAlertModal)

- [ ] Task 15: 创建用户操作弹窗
  - [ ] SubTask 15.1: 创建签到成功弹窗 (CheckInSuccessModal)
  - [ ] SubTask 15.2: 创建注册成功弹窗 (RegisterSuccessModal)
  - [ ] SubTask 15.3: 创建微信绑定手机号弹窗 (BindPhoneModal)
  - [ ] SubTask 15.4: 创建非主力合约登录提示弹窗 (LoginRequiredModal)
  - [ ] SubTask 15.5: 创建退出登录确认弹窗 (LogoutConfirmModal)
  - [ ] SubTask 15.6: 创建取消关注确认弹窗 (UnfollowConfirmModal)
  - [ ] SubTask 15.7: 创建账号注销确认弹窗 (DeleteAccountModal)

## 阶段五：路由配置

- [ ] Task 16: 配置路由
  - [ ] SubTask 16.1: 更新 App.tsx 配置所有路由
  - [ ] SubTask 16.2: 实现页面间导航
  - [ ] SubTask 16.3: 验证所有路由可访问

# Task Dependencies

- 阶段二依赖于阶段一
- 阶段三依赖于阶段二
- 阶段四可并行执行
- 阶段五依赖于所有前面阶段
