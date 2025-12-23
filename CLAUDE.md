# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

RuoYi-Web（小豆同学）是一个基于 Vue 3 的企业级 AI 知识管理与智能办公平台前端应用，整合了多种 AI 能力：
- ChatGPT 智能对话
- Midjourney 图像生成
- Luma 视频生成
- Suno 音乐生成
- 知识库管理与知识图谱
- 工作流与定时任务

**技术栈**: Vue 3 + TypeScript + Vite + Pinia + TailwindCSS + Naive UI/Element Plus

## 开发命令

```bash
# 安装依赖（使用 pnpm 优先）
pnpm install
# 或
npm install

# 启动开发服务器 (http://localhost:1002)
pnpm run dev

# 构建生产版本
pnpm run build

# 代码检查和自动修复
pnpm run lint
pnpm run lint:fix

# TypeScript 类型检查
pnpm run type-check

# 运行测试
pnpm run test
# 测试监听模式
pnpm run test:watch

# 预览构建结果
pnpm run preview

# 文档开发和构建
pnpm run docs:dev
pnpm run docs:build
```

## 测试

- **测试框架**: Vitest + jsdom
- **测试文件位置**: `src/**/*.{test,spec}.{js,ts}`
- **运行单个测试**: `pnpm test -- src/utils/chatTitle.spec.ts`
- 项目使用 **fast-check** 进行属性测试（Property-based testing）
- 关键测试文件：
  - `src/utils/chatTitle.spec.ts`
  - `src/utils/sidebar.spec.ts`
  - `src/utils/validators.spec.ts`

## 核心架构

### 三种布局系统

项目使用三套独立的布局框架适配不同业务场景：

1. **MainLayout** (`src/views/chat/layout/MainLayout.vue`)
   - 用途：智能助手对话、知识图谱、用户中心、办公助手等
   - 结构：可折叠侧边栏 + 二级导航/历史记录面板 + 主内容区
   - 特点：三栏布局，支持历史记录面板（HistoryPanel）

2. **ChatLayout** (`src/views/chat/layout/ChatLayout.vue`)
   - 用途：模型选择页面 (`/m/:gid`)
   - 特点：简化版聊天布局

3. **专用布局**
   - `mjlayout` - Midjourney 绘图模块
   - `lumalayout` - Luma 视频生成
   - `musiclayout` - Suno 音乐生成
   - `pptlayout` - PPT 生成
   - `knowledgelayout` - 知识库管理

### 路由架构

- **路由模式**: Hash (`createWebHashHistory`)
- **路由定义**: `src/router/index.ts`
- **路由守卫**: `src/router/permission.ts`
- **主要路由**:
  ```
  /                      → 重定向到 /chat
  /chat                  → 智能助手（MainLayout）
  /chat/:uuid            → 指定对话
  /m/:gid                → 模型选择（ChatLayout）
  /draw/:uuid?           → Midjourney 绘图
  /video/:uuid?          → Luma 视频生成
  /music/:uuid?          → Suno 音乐生成
  /ppt/index             → PPT 生成
  /knowledge/t           → 知识库管理
  /knowledge-graph       → 知识图谱
  /workflow/index        → 工作流
  /schedule/index        → 定时任务
  /user/profile          → 用户资料
  /login, /regist        → 登录注册
  ```

### 状态管理

基于 Pinia 的模块化状态管理 (`src/store/modules/`):
- **app** - 应用全局状态（主题、语言、侧边栏状态）
- **auth** - 认证状态（token、登录状态）
- **chat** - 聊天状态（对话列表、消息历史、活动对话）
- **prompt** - 提示词管理
- **settings** - 系统设置
- **user** - 用户信息
- **homeStore** - 首页专用状态

### API 接口层

**接口文件位置**: `src/api/`

**关键模块**:
- `index.ts` - 基础接口（fetchChatAPI 等）
- `sse/` - SSE 流式响应处理
  - `fetch.ts` - SSE 请求封装
  - `fetchsse.ts` - SSE 响应解析
  - `stream-async-iterable.ts` - 异步迭代器
- `auth.ts` - 认证接口（登录/注册/重置密码）
- `chat.ts` - 聊天接口
- `mjapi.ts` - Midjourney 接口
- `luma.ts` - Luma 视频生成
- `suno.ts` - Suno 音乐生成
- `knowledge.ts` - 知识库管理
- `workflow.ts` - 工作流
- `user.ts` - 用户管理

**请求封装**:
- 基础请求：`src/utils/request/index.ts` (Axios 封装)
- Axios 实例：`src/utils/request/axios.ts`
- 自动处理 token 注入
- 统一错误处理：code 非 200 时自动清除 token 并刷新页面

### 组件结构

- `src/components/common/` - 通用组件
  - `HoverButton` - 悬停按钮
  - `IconSvg` - SVG 图标组件
  - `NaiveProvider` - Naive UI 提供者
  - `PromptStore` - 提示词存储
  - `Setting` - 设置组件
  - `UserAvatar` - 用户头像
- `src/components/custom/` - 自定义组件

### 关键功能模块

#### 智能助手对话 (Chat)
- **位置**: `src/views/chat/`
- **核心功能**:
  - 多轮对话，支持流式响应（SSE）
  - 历史记录管理（按时间分组：今天/昨天/本周/本月/更早）
  - `HistoryPanel.vue` - 历史记录面板（支持搜索过滤和分类标签）
  - 深度思考模式、联网搜索
  - 图片/附件上传
  - Markdown 渲染 + 代码高亮 + 数学公式（KaTeX）
- **关键文件**:
  - `components/` - 聊天组件（消息气泡、输入框）
  - `hooks/` - 聊天逻辑 Hooks
  - `layout/` - 布局组件

#### Midjourney 绘图
- **位置**: `src/views/mj/`
- **核心功能**: 文生图、图生图、图片混合、局部重绘、画布编辑、人脸替换、图库管理
- **关键文件**:
  - `draw.vue` - 主绘图页面
  - `aiGallery.vue` - 图库
  - `aiCanvas.vue` - 画布编辑器
  - `aiBlend.vue` - 图片混合

#### 知识库管理
- **位置**: `src/views/knowledge/`
- **核心功能**: 知识库广场、企业/个人知识库、文档管理、附件管理、片段管理、回收站
- **关键文件**:
  - `index.vue` - 知识库主页
  - `annex.vue` - 附件管理
  - `fragment.vue` - 片段管理
  - `trash.vue` - 回收站

#### 知识图谱
- **位置**: `src/views/knowledge-graph/`
- **核心功能**: 知识概览、图谱列表、实体管理、关系管理、类型管理、图谱设计器

## 开发注意事项

### 环境配置

项目使用 `.env` 文件配置环境变量：
```env
VITE_GLOB_API_URL=/api
VITE_APP_API_BASE_URL=http://127.0.0.1:6039/
VITE_GLOB_OPEN_LONG_REPLY=false
VITE_GLOB_APP_PWA=false
```

**开发服务器配置**:
- 端口: 1002
- API 代理: `/api` → `VITE_APP_API_BASE_URL`
- 文件代理: `/uploads` → `VITE_APP_API_BASE_URL/uploads`

### 代码规范

- **ESLint**: 使用 `@antfu/eslint-config`
- **Commitlint**: 遵循 Conventional Commits 规范
- **Git Hooks**: Husky + lint-staged
  - 提交前自动运行 `pnpm lint:fix` 修复 `.ts`, `.tsx`, `.vue` 文件

### 国际化

- **配置位置**: `src/locales/`
- **支持语言**: 简体中文、繁体中文、英语、法语、韩语、俄语、土耳其语、越南语（共 9 种）
- **使用**: Vue I18n

### 主题系统

- **配置**: TailwindCSS 的 `darkMode: 'class'`
- **Hook**: `src/hooks/useTheme.ts`
- **支持**: 明暗主题切换

### SVG 图标

- **插件**: `vite-plugin-svg-icons`
- **图标目录**: `src/assets/icons/`
- **symbolId 格式**: `icon-[name]`
- **使用**: 通过 `IconSvg` 组件或 `useIconRender` Hook

### PWA 支持

- **插件**: `vite-plugin-pwa`
- **启用条件**: `VITE_GLOB_APP_PWA=true`
- **manifest**: 应用名 "chatGPT"，图标 192x192 和 512x512

### 流式响应处理

项目使用 **SSE (Server-Sent Events)** 实现 AI 对话的流式响应：
- **核心文件**: `src/api/sse/fetchsse.ts`
- **特点**: 支持异步迭代器、流式解析 JSON、错误重连、进度回调
- **解析器**: `eventsource-parser` 库

### Markdown 渲染

- **渲染器**: `markdown-it`
- **增强功能**:
  - 代码高亮：`highlight.js`
  - 数学公式：`@traptitech/markdown-it-katex` + `katex`
  - 链接属性：`markdown-it-link-attributes`

### 存储方案

- **本地存储**: `localforage` (增强 IndexedDB/WebSQL/localStorage)
- **缓存管理**: `src/plugins/cache.ts`

## 部署

### Docker 构建

**多阶段构建**:
1. 前端构建 (node:lts-alpine) → `pnpm install` → `pnpm run build`
2. 后端构建 (如果存在 service 层)
3. 生产镜像 → 暴露 3002 端口

### Docker Compose

配置文件: `docker-compose/docker-compose.yml`

### Kubernetes

配置文件:
- `kubernetes/deploy.yaml` - 部署配置
- `kubernetes/ingress.yaml` - 入口路由

### Nginx 配置

```nginx
server {
    listen 8081;
    location / {
        root /usr/share/nginx/html/web;
        try_files $uri $uri/ /index.html;  # SPA 路由支持
    }
    location /api/ {
        proxy_pass http://ruoyi-server:6039/;
    }
}
```

## 工具函数

- **src/utils/functions/** - 通用函数工具
- **src/utils/is/** - 类型判断工具
- **src/utils/storage/** - 存储工具
- **src/utils/chatTitle.ts** - 聊天标题处理（生成摘要）
- **src/utils/sidebar.ts** - 侧边栏工具（历史记录分组、搜索过滤）
- **src/utils/validators.ts** - 表单验证器

## 组合式函数 (Hooks)

- **useBasicLayout** - 布局响应式逻辑（判断移动端/桌面端）
- **useIconRender** - 图标渲染
- **useLanguage** - 语言切换
- **useTheme** - 主题切换

## 别名配置

TypeScript 和 Vite 中配置了路径别名：
- `@` → `src/`

引用示例: `import { useAuthStore } from '@/store'`

## 项目特色

1. **多模态 AI 集成** - 文本/图像/视频/音乐生成一站式平台
2. **知识管理双体系** - 知识库 + 知识图谱
3. **企业级功能** - 团队管理、工作流、定时任务
4. **响应式三栏布局** - 可折叠侧边栏 + 历史记录面板
5. **流式对话体验** - SSE 实现实时响应
6. **完整国际化** - 9 种语言支持
7. **PWA 支持** - 可离线访问，应用级体验
8. **暗色模式** - 完整主题切换系统
