# Tasks

- [ ] Task 1: 安装 react-router-dom 路由库
  - [ ] SubTask 1.1: 安装 react-router-dom 依赖

- [ ] Task 2: 创建底部 TabBar 组件
  - [ ] SubTask 2.1: 创建 src/app/components/TabBar.tsx
  - [ ] SubTask 2.2: 实现四个 Tab（首页、行情、资讯、我的）
  - [ ] SubTask 2.3: 实现活跃状态样式和切换动画

- [ ] Task 3: 创建首页 (Home)
  - [ ] SubTask 3.1: 创建 src/app/pages/Home.tsx
  - [ ] SubTask 3.2: 实现 NavBar（搜索、消息、签到按钮）
  - [ ] SubTask 3.3: 实现大宗指数横向滚动卡片
  - [ ] SubTask 3.4: 实现功能入口（现货/期货/指数/预警）
  - [ ] SubTask 3.5: 实现政策动态列表
  - [ ] SubTask 3.6: 实现我的关注列表
  - [ ] SubTask 3.7: 实现热门资讯列表

- [ ] Task 4: 创建行情页 (Market)
  - [ ] SubTask 4.1: 创建 src/app/pages/Market.tsx
  - [ ] SubTask 4.2: 实现现货/期货 Tab 切换
  - [ ] SubTask 4.3: 实现搜索栏
  - [ ] SubTask 4.4: 实现筛选条件标签栏
  - [ ] SubTask 4.5: 实现行情卡片列表

- [ ] Task 5: 创建资讯页 (News)
  - [ ] SubTask 5.1: 创建 src/app/pages/News.tsx
  - [ ] SubTask 5.2: 实现 NavBar（搜索、筛选）
  - [ ] SubTask 5.3: 实现推荐/热榜/快讯 Tab 切换
  - [ ] SubTask 5.4: 实现资讯卡片列表

- [ ] Task 6: 创建我的页 (Profile)
  - [ ] SubTask 6.1: 创建 src/app/pages/Profile.tsx
  - [ ] SubTask 6.2: 实现用户信息卡片
  - [ ] SubTask 6.3: 实现功能列表（消息通知、我的关注、我的预警、积分明细等）

- [ ] Task 7: 更新 App.tsx 整合所有页面
  - [ ] SubTask 7.1: 配置 React Router 路由
  - [ ] SubTask 7.2: 整合 TabBar 和页面组件
  - [ ] SubTask 7.3: 设置默认路由为首页

- [ ] Task 8: 验证所有页面
  - [ ] SubTask 8.1: 验证首页正常显示
  - [ ] SubTask 8.2: 验证 Tab 切换正常
  - [ ] SubTask 8.3: 验证所有页面符合设计规范

# Task Dependencies

- Task 2 依赖于 Task 1
- Task 3, Task 4, Task 5, Task 6 依赖于 Task 2
- Task 7 依赖于 Task 3, Task 4, Task 5, Task 6
- Task 8 依赖于 Task 7
