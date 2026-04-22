---
alwaysApply: true
---

# 大宗师前端项目开发规则

本规则适用于"大宗师"大宗资讯行业 App 的前端开发，确保代码风格一致、组件使用规范。

## 技术栈约束

本项目使用以下技术栈，开发时必须严格遵守：

- **UI 组件库**: Ant Design (antd)
- **CSS 框架**: Tailwind CSS
- **前端框架**: React
- **图表库**: Recharts
- **图标库**: lucide-react
- **动画库**: motion/react (Framer Motion)

## 新建页面时必须遵守的规范

### 1. 必须参考设计规范文档

在创建任何新页面或组件时，**必须**参考项目根目录下的 `design-system-specs.md` 文件，严格遵循其中的：

- 色彩系统（Color System）- 使用规定的 HEX 色值
- 排版规范（Typography）- 数字必须加 `tabular-nums`
- 核心组件库使用方式
- 微动效规范（Motion）
- 常用页面布局结构

### 2. 色彩使用规范

- **科技蓝 (Primary)**: `#2563EB` - 主按钮、活跃标签
- **行情红涨**: `#EF4444` - 上涨数值、状态
- **行情绿跌**: `#10B981` - 下跌数值、状态
- **页面背景**: `#F8FAFC`
- **卡片背景**: `#FFFFFF` 或带毛玻璃效果
- **一级文字**: `#0F172A`
- **二级文字**: `#334155`
- **三级文字**: `#64748B`
- **四级文字**: `#94A3B8`

### 3. 组件使用规范

- 使用 `GlassCard` 组件作为卡片容器（位于 `/src/app/components/design-system.tsx`）
- 图标统一使用 `lucide-react`，常规大小 `size={20}` 或 `size={16}`
- 动画使用 `motion/react`，强调克制和顺滑
- 数字显示必须添加 `tabular-nums` 类名

### 4. 布局规范

标准页面容器结构：

```tsx
<div className="pb-24 pt-4 px-4 bg-[#F8FAFC] min-h-screen font-sans">
  <header className="flex justify-between items-center mb-4">
    <h1 className="text-2xl font-bold text-[#0F172A]">页面标题</h1>
  </header>
  <div className="space-y-3">{/* GlassCard 等内容 */}</div>
</div>
```

### 5. 禁止事项

- 禁止直接手写内联 `#RGB` 颜色值，优先使用规范中定义的变量
- 禁止直接修改全局 CSS，通过 Tailwind 覆盖 antd 样式
- 禁止使用过于夸张的弹跳动画

## 代码风格

- 使用函数组件和 React Hooks
- 优先使用 TypeScript 类型定义
- 组件命名使用 PascalCase
- 文件命名使用 kebab-case
