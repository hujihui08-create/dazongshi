# “大宗师” App 设计规范与组件指南

本文档汇总了“大宗师”大宗资讯行业 App 的视觉规范与组件实现细节。在开发新页面时，请严格遵守本指南，以确保应用保持高对比度、纯白卡片、轻度玻璃拟态及专业内敛的科技风格。

## 1. 色彩系统 (Color System)

系统大量依托 Tailwind CSS 预设色板，结合特定的品牌十六进制值进行约束。

### 品牌主色与状态色

- **科技蓝 (Primary Blue)**: `#2563EB` —— 用于主按钮、活跃标签 (Active Tab)、重要强调元素。
- **行情红涨 (Market Up)**: `#EF4444` —— 用于上涨的数值、上涨状态底色（搭配 10% 透明度或 `#FEF2F2` 浅红背景）。
- **行情绿跌 (Market Down)**: `#10B981` —— 用于下跌的数值、下跌状态底色（搭配 10% 透明度或 `#ECFDF5` 浅绿背景）。

### 灰阶与背景 (Grayscale & Background)

- **App 页面背景**: `#F8FAFC` (冷调灰蓝) —— 确保与纯白卡片形成干净的高对比。
- **卡片背景**: `#FFFFFF` (纯白) 或 `bg-white/90 backdrop-blur-xl` (带毛玻璃效果)。
- **一级文字 (标题/强调)**: `#0F172A` (Slate 900)
- **二级文字 (正文/普通列名)**: `#334155` (Slate 700)
- **三级文字 (次要信息/作者/时间)**: `#64748B` (Slate 500)
- **四级文字 (极弱信息/占位符)**: `#94A3B8` (Slate 400)
- **边框与分割线**: `border-slate-50` 或 `border-slate-100` 或 `border-slate-200`。

## 2. 排版规范 (Typography)

- **字体族**: 默认无衬线字体 (`font-sans`)。
- **数字特殊处理**: 所有价格、涨跌幅、时间的数字，**必须加上 `tabular-nums` 类名**，以保证数字在实时跳动更新时宽度一致，不对齐产生抖动。
- **字号层级**:
  - 大标题 (Page Header): `text-2xl font-bold`
  - 卡片标题 (Card Title): `text-[15px]` 或 `text-[16px] font-semibold`
  - 正文 (Body): `text-sm`
  - 辅助文字 (Meta/Tags): `text-xs` 或 `text-[10px]`

## 3. 核心组件库使用 (Core Components)

本项目底层基于 **Ant Design (antd)** 组件库与 **Tailwind CSS**，请通过 Tailwind 覆盖 antd 的默认样式，不直接修改全剧 CSS，以保持代码内聚。

### 3.1 纯白微拟态卡片 (GlassCard)

页面中几乎所有区块均使用 `GlassCard` (位于 `/src/app/components/design-system.tsx` 中)。

- **Tailwind 配置**: `bg-white border-slate-50 shadow-sm`。
- 内部布局通过 `styles={{ body: { padding: '1rem' } }}` 控制边距。

### 3.2 标签分栏 (Tabs & Segments)

- **大板块切换 (如顶部横向滚动标签)**:
  - 选中态: `bg-[#2563EB] text-white shadow-md shadow-blue-500/20`。
  - 未选中态: `bg-white text-[#64748B] border border-slate-100`。
- **次级分类 (如期货/现货子类)**:
  - 直接使用 antd 的 `<Segmented />`，并在外层包裹灰色低管底色：`className="bg-slate-200/50 p-1 rounded-xl"`。

### 3.3 图标 (Icons)

- 统一使用 `lucide-react`。
- 大小规范：常规图标 `size={20}` 或 `size={16}`，微型附加图标（如作者旁边的时钟） `size={12}`。

## 4. 微动效规范 (Motion)

全局使用 `motion/react` (原 Framer Motion) 控制。禁止使用过于夸张的弹跳，强调“克制”和“顺滑”。

- **点击缩放 (Tap Scale)**:
  - 按钮/卡片: `whileTap={{ scale: 0.97 }}`
  - 圆形小按钮: `whileTap={{ scale: 0.9 }}`
- **列表进场动画 (Staggered List Entrance)**:
  - 所有卡片列表需采用顺延浮出效果：
    ```tsx
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }} // 每项间隔 50ms
    >
    ```
- **活跃指示器 (Active Indicator)**:
  - Tab 底部下划线或指示条的切换需使用 `layoutId` 弹簧动画：
    ```tsx
    <motion.div
      layoutId="activeTabIndicator"
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 30,
      }}
    />
    ```

## 5. 常用页面布局 (Layout Setup)

标准页面的容器应当遵循以下结构：

```tsx
<div className="pb-24 pt-4 px-4 bg-[#F8FAFC] min-h-screen font-sans">
  {/* Header: 页面大标题与右侧图标槽位 */}
  <header className="flex justify-between items-center mb-4">
    <h1 className="text-2xl font-bold text-[#0F172A]">
      页面标题
    </h1>
    {/* 右侧动作 */}
  </header>

  {/* Content: 列表和卡片流 */}
  <div className="space-y-3">{/* 这里放置 GlassCard 等 */}</div>
</div>
```

---

> **AI 编码助手 (如 Trae) 提示**：在编写新代码时，请始终参考本文件定义的颜色 HEX 值、`tabular-nums` 的使用习惯以及 `lucide-react` / `motion/react` 的引入方式。保持代码洁净，避免直接手写内联 `#RGB`，优先使用这里约束的变量。