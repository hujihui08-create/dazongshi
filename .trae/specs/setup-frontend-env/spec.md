# 前端开发环境搭建 Spec

## Why

当前项目目录为空，需要搭建完整的前端开发环境，以支持"大宗师"大宗资讯行业 App 的开发。环境需要包含 React + TypeScript + Tailwind CSS + Ant Design + Recharts + lucide-react + motion/react 完整技术栈。

## What Changes

- 初始化 React + TypeScript 项目
- 配置 Tailwind CSS
- 安装并配置 Ant Design
- 安装图表库 Recharts
- 安装图标库 lucide-react
- 安装动画库 motion/react
- 创建基础目录结构
- 创建设计系统组件 (GlassCard 等)

## Impact

- 新增文件: package.json, tsconfig.json, vite.config.ts, tailwind.config.js, postcss.config.js, index.html
- 新增目录: src/, src/app/, src/app/components/, src/app/pages/, public/
- 新增依赖: react, react-dom, typescript, tailwindcss, antd, recharts, lucide-react, framer-motion

## ADDED Requirements

### Requirement: 项目初始化

The system SHALL initialize a React + TypeScript project using Vite.

#### Scenario: Success case
- **WHEN** 执行项目初始化命令
- **THEN** 创建完整的项目结构和基础配置文件

### Requirement: Tailwind CSS 配置

The system SHALL configure Tailwind CSS with custom color theme matching the design system.

#### Scenario: Success case
- **WHEN** 安装并配置 Tailwind CSS
- **THEN** 支持设计规范中定义的所有颜色值和样式类

### Requirement: Ant Design 集成

The system SHALL install and configure Ant Design components library.

#### Scenario: Success case
- **WHEN** 安装 antd 依赖
- **THEN** 可以在项目中使用 antd 组件并通过 Tailwind 覆盖样式

### Requirement: 其他依赖安装

The system SHALL install Recharts, lucide-react, and motion/react.

#### Scenario: Success case
- **WHEN** 安装图表、图标、动画库
- **THEN** 项目中可以正常使用这些库的功能

### Requirement: 设计系统组件

The system SHALL create the GlassCard component and other design system utilities.

#### Scenario: Success case
- **WHEN** 创建设计系统组件文件
- **THEN** 组件符合 design-system-specs.md 中的规范要求

### Requirement: 基础页面结构

The system SHALL create the basic page layout structure.

#### Scenario: Success case
- **WHEN** 创建基础页面文件
- **THEN** 页面遵循规范中的布局标准
