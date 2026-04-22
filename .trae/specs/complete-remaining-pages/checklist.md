# Checklist

## 新增页面

### 事件详情页 (EventDetail)
- [x] EventDetail.tsx 文件创建完成
- [x] 包含事件标题、时间、来源信息
- [x] 包含事件正文内容区
- [x] 包含关联品种列表（可点击跳转）
- [x] 包含关联指数（可点击跳转）
- [x] 路由配置正确 (/event/:id)

### 品种已下架提示页 (VarietyOffline)
- [x] VarietyOffline.tsx 文件创建完成
- [x] 显示下架提示图标和文字
- [x] 包含返回首页按钮
- [x] 包含查看其他品种按钮
- [x] 路由配置正确 (/variety-offline)

### 用户协议页 (UserAgreement)
- [x] UserAgreement.tsx 文件创建完成
- [x] 显示完整的用户协议内容
- [x] 包含返回按钮
- [x] 路由配置正确 (/user-agreement)
- [x] Login页协议链接可跳转

### 隐私政策页 (PrivacyPolicy)
- [x] PrivacyPolicy.tsx 文件创建完成
- [x] 显示完整的隐私政策内容
- [x] 包含返回按钮
- [x] 路由配置正确 (/privacy-policy)
- [x] Login页隐私政策链接可跳转

## 通用弹窗/面板

### 分享面板 (SharePanel)
- [x] SharePanel.tsx 创建完成
- [x] 底部ActionSheet弹出效果
- [x] 包含微信分享选项
- [x] 包含朋友圈分享选项
- [x] 包含复制链接选项
- [x] 包含更多分享选项
- [x] NewsDetail页集成分享功能

### 导出选项面板 (ExportPanel)
- [x] ExportPanel.tsx 创建完成
- [x] 底部ActionSheet弹出效果
- [x] 包含图片导出选项
- [x] 包含PDF导出选项
- [x] 包含Excel导出选项

### 资讯筛选面板 (NewsFilterPanel)
- [x] NewsFilterPanel.tsx 创建完成
- [x] 从News.tsx正确抽离
- [x] 顶部滑入动画效果
- [x] 包含品种筛选选项
- [x] 包含类型筛选选项
- [x] 包含时间筛选选项
- [x] 包含重置和确认按钮
- [x] News.tsx正确集成使用

### AI生成等待提示 (AIGeneratingModal)
- [x] AIGeneratingModal.tsx 创建完成
- [x] Modal居中显示
- [x] 包含加载动画
- [x] 包含提示文字
- [x] 包含取消生成按钮

## 预警相关弹窗

### 预警设置成功弹窗 (AlertSuccessModal)
- [x] AlertSuccessModal.tsx 创建完成
- [x] ActionSheet弹出效果
- [x] 显示成功图标和文字
- [x] 显示预警详情确认
- [x] 包含我知道了按钮
- [x] AlertSettingPanel集成触发

### 预警额度用尽弹窗 (AlertLimitModal)
- [x] AlertLimitModal.tsx 创建完成
- [x] Modal居中显示
- [x] 显示警告图标
- [x] 显示免费用户限制说明
- [x] 包含联系客服引导
- [x] 添加第4个预警时正确触发

### 删除预警确认弹窗 (DeleteAlertModal)
- [x] DeleteAlertModal.tsx 创建完成
- [x] Modal居中显示
- [x] 显示确认删除提示
- [x] 显示删除风险提示
- [x] 包含取消和确认删除按钮
- [x] AlertManage左滑删除时触发
- [x] AlertDetail页删除按钮触发

## 用户操作弹窗

### 签到成功弹窗 (CheckInSuccessModal)
- [x] CheckInSuccessModal.tsx 创建完成
- [x] ActionSheet弹出效果
- [x] 显示成功图标
- [x] 显示今日获得积分
- [x] 显示连续签到天数
- [x] 显示明日签到奖励预告
- [x] Home页签到按钮触发

### 注册成功弹窗 (RegisterSuccessModal)
- [x] RegisterSuccessModal.tsx 创建完成
- [x] ActionSheet弹出效果
- [x] 显示成功图标
- [x] 显示赠送积分
- [x] 包含去设置偏好按钮
- [x] 包含稍后再说按钮
- [x] Login页新用户登录后触发

### 微信绑定手机号弹窗 (BindPhoneModal)
- [x] BindPhoneModal.tsx 创建完成
- [x] ActionSheet弹出效果
- [x] 包含手机号输入框
- [x] 包含验证码输入和获取按钮
- [x] 包含确认绑定按钮
- [x] Login页微信登录新用户触发

### 非主力合约登录提示弹窗 (LoginRequiredModal)
- [x] LoginRequiredModal.tsx 创建完成
- [x] ActionSheet弹出效果
- [x] 显示锁定图标和提示文字
- [x] 包含验证码登录选项
- [x] 包含密码登录选项
- [x] 包含微信一键登录选项
- [x] Market页非主力合约点击触发

### 退出登录确认弹窗 (LogoutConfirmModal)
- [x] LogoutConfirmModal.tsx 创建完成
- [x] Modal居中显示
- [x] 显示确认退出提示
- [x] 包含取消和确认退出按钮
- [x] AccountSettings页退出登录触发

### 取消关注确认弹窗 (UnfollowConfirmModal)
- [x] UnfollowConfirmModal.tsx 创建完成
- [x] Modal居中显示
- [x] 显示确认取消关注提示
- [x] 显示取消关注风险提示
- [x] 包含取消和确认取消关注按钮
- [x] WatchlistManage页左滑触发

### 账号注销确认弹窗 (DeleteAccountModal)
- [x] DeleteAccountModal.tsx 创建完成
- [x] Popup弹出效果
- [x] 显示警告图标
- [x] 显示数据删除风险提示
- [x] 包含文字输入验证（"确认注销"）
- [x] 包含取消和确认注销按钮
- [x] AccountSettings页注销账号触发

### 修改昵称弹窗 (EditNicknameModal)
- [x] EditNicknameModal.tsx 创建完成
- [x] Modal居中显示
- [x] 包含昵称输入框
- [x] 包含取消和确认按钮
- [x] AccountSettings页昵称行触发

## 页面交互完善

### 资讯详情页 (NewsDetail)
- [x] SharePanel分享功能正常
- [x] 收藏功能正常（状态切换）
- [x] 点赞功能正常（状态切换）
- [x] 评论按钮可触发

### 行情页 (Market)
- [x] 非主力合约点击触发LoginRequiredModal
- [x] 关注/取消关注功能正常
- [x] 预警设置面板可正常打开

### 关注管理页 (WatchlistManage)
- [x] 取消关注时触发UnfollowConfirmModal
- [x] 滑动删除交互正常
- [x] 点击关注项正确跳转详情页

### 预警管理页 (AlertManage)
- [x] 删除预警时触发DeleteAlertModal
- [x] 预警点击正确跳转详情页
- [x] 预警额度检查正常
- [x] 添加预警按钮可打开设置面板

### 账号设置页 (AccountSettings)
- [x] 退出登录触发LogoutConfirmModal
- [x] 注销账号触发DeleteAccountModal
- [x] 昵称修改触发EditNicknameModal
- [x] 头像修改功能正常

### 首页 (Home)
- [x] 签到按钮触发CheckInSuccessModal
- [x] 各功能入口跳转正常
- [x] 指数卡片正确跳转指数详情
- [x] 关注品种点击跳转详情
- [x] 热门资讯点击跳转详情

### 登录页 (Login)
- [x] 新用户登录触发RegisterSuccessModal
- [x] 微信登录新用户触发BindPhoneModal
- [x] 用户协议链接跳转UserAgreement
- [x] 隐私政策链接跳转PrivacyPolicy
- [x] 密码登录链接可切换
- [x] 忘记密码链接可跳转

## 路由与导航

- [x] App.tsx包含EventDetail路由 (/event/:id)
- [x] App.tsx包含VarietyOffline路由 (/variety-offline)
- [x] App.tsx包含UserAgreement路由 (/user-agreement)
- [x] App.tsx包含PrivacyPolicy路由 (/privacy-policy)
- [x] 所有页面跳转链接正确
- [x] 返回按钮导航正常

## 构建验证

- [x] npm run build 成功
- [x] 无TypeScript编译错误
- [x] 无ESLint错误
