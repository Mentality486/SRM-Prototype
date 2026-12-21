# SRM Prototype

SRM 采购供应链管理系统前端 UI 重构概念稿，基于现有系统截图重新规划首页信息层级与视觉风格。

## 原型图预览

![SRM Dashboard Prototype](./design/srm-dashboard-prototype.svg)

## 可交互布局预览

打开 [SRM Dashboard Prototype](./index.html) 即可预览自适应首页原型（纯 HTML/CSS，无需安装依赖）。

## 设计方向

- 深海军蓝侧边栏与品牌区域，蓝色作为主要操作色。
- 白色卡片、柔和阴影、圆角和清晰的信息层级。
- 首页工作台覆盖待办提醒、快捷入口、系统公告、业务指标、采购趋势、订单状态分布、供应商绩效和最近使用。
- 支持桌面端、平板和窄屏布局。

## 文件结构

- `design/srm-dashboard-prototype.svg`：首页静态视觉原型图（SVG，可缩放）。
- `index.html`：可直接打开的响应式首页布局原型。

## 说明

原型中的统计数字、公告、供应商名称和趋势数据均为演示内容；接入真实 SRM 系统时，应替换为后端接口数据，并按现有菜单权限、业务状态和组件规范适配。
