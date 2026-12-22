# MING SRM · Unified UI Prototype

基于用户提供的 SRM 页面截图与 MING 品牌 Logo 建立的统一前端视觉原型。当前为独立静态交互演示，不连接真实业务接口。

## 在线预览
打开 [index.html](./index.html) 查看完整原型。页面内可切换不同业务模块、查看列表和通用详情、打开新建弹窗。

## 品牌与设计规范
- 使用用户本轮直接上传的原始 `logo(1).webp`（170 × 24 px，RGBA 透明背景），完整保留原图，不裁切、不重绘；通过 `assets/ming-logo.svg` 内嵌原始 WebP 数据，离线可用。
- 深海军蓝导航 + 企业蓝主操作色 + 浅灰页面背景。
- 统一顶部栏、侧边栏、面包屑、页面标题、筛选卡片、表格、状态标签、分页、详情时间线和弹窗。
- 设计 Token 与组件规则见 [design/STYLE_GUIDE.md](./design/STYLE_GUIDE.md)。

## 页面覆盖
| 模块 | 原型页面 |
|---|---|
| 工作台 | 首页概览、我的待办 |
| 采购协同 | 供应商管理、采购需求、寻源项目、采购订单、合同管理 |
| 履约与质量 | 交付协同、质量管理、对账结算 |
| 系统管理 | 组织与权限、基础数据 |

## 资源
- [index.html](./index.html) — 多模块响应式交互原型
- [assets/ming-logo.svg](./assets/ming-logo.svg) — 用户提供的 MING 品牌 Logo
- [design/STYLE_GUIDE.md](./design/STYLE_GUIDE.md) — 品牌色、布局、组件规范
- [旧版首页视觉稿](./design/srm-dashboard-prototype.svg) — 初版首页视觉稿
- [design/PAGE_INVENTORY_TEMPLATE.md](./design/PAGE_INVENTORY_TEMPLATE.md) — 真实系统只读采集的页面清单模板（当前采集状态：BLOCKED，全部页面默认 UNVERIFIED）

## 重要说明
1. 所有业务记录、指标、供应商名称、金额、审批节点均为演示数据。
2. 原型不调用后端 API，不执行真实业务操作，不替代正式业务权限与状态校验。
3. 当前无法从本开发会话访问用户电脑的 `localhost:5173`，因此菜单和页面字段尚未完成与实际系统逐页核验。
4. 请后续提供各模块页面截图或可访问的测试环境地址，再逐页校准字段、筛选项、操作权限、状态文案和详情结构；本原型仅作为统一视觉基线。
