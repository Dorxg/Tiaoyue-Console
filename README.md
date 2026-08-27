# Tiaoyue-Console

跳跃视界运营管理后台 — Tiaoyue Vision Operations Console.

A modern operations/admin dashboard for managing players, orders, and business metrics.

## 技术栈 (Tech Stack)

- [Vue 3](https://vuejs.org/) (`<script setup>`)
- [Vite](https://vitejs.dev/) — dev server & bundler
- [Element Plus](https://element-plus.org/) — UI component library
- [Vue Router](https://router.vuejs.org/) — routing with auth guard
- [Pinia](https://pinia.vuejs.org/) — state management
- [ECharts](https://echarts.apache.org/) (via `vue-echarts`) — data visualization

## 功能 (Features)

- 登录鉴权（演示账号：`admin` / `123456`）
- 运营概览（营收/活跃趋势、渠道占比、区服在线、最新订单）
- 数据分析（留存率、付费分布、月度营收对比）
- 玩家管理（搜索、筛选、分页、封禁/解封、新增）
- 订单管理（状态筛选、搜索、汇总卡片）
- 系统设置

## 本地开发 (Local Development)

Requires Node.js 18+.

```bash
npm install      # install dependencies
npm run dev      # start dev server at http://localhost:5173
```

## 构建 (Build)

```bash
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Cloud Agent 环境

The `.cursor/environment.json` file configures the Cursor Cloud Agent environment:
`install` runs `npm install`, and a `dev` terminal runs `npm run dev` (port `5173`).
