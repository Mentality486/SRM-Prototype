# MING SRM · Unified UI Prototype

基于用户提供的 SRM 页面截图与 MING 品牌 Logo 建立的统一前端视觉原型。当前为独立静态交互演示，不连接真实业务接口，不写入真实业务数据。

## 状态图例
- **BASELINE**：已保留的基线（旧静态原型、品牌色数值、原始 Logo 资产等），仅作为起点，不代表真实系统。
- **PROPOSED**：本轮新增的设计提案（排版层级、间距、圆角阴影、语义扩展色、组件细化），待确认。
- **UNVERIFIED**：尚未与真实系统核验的页面、字段、状态与流程；禁止依据旧原型或猜测补全。
- **VERIFIED**：已与真实系统逐项核对通过的内容（当前为 0 项）。

## 当前交付状态
- 真实 SRM 页面采集当前被 `/api/auth/login` 502 阻断，全部真实业务页面保持 **UNVERIFIED**。
- Figma MCP 处于暂停状态，等待配额重置；当前不声称 “Figma delivery complete”。
- 本仓库当前新增的是本地设计基础与全局框架/通用组件（PROPOSED），不是真实业务页面。

## 三个入口
| 入口 | 说明 | 状态 |
|---|---|---|
| [prototype/login.html](./prototype/login.html) | 独立登录页（DEMO 演示：账号/密码非空校验，输入任意账号密码进入原型；不连接真实接口） | PROPOSED / DEMO |
| [prototype/index.html](./prototype/index.html) | 本地设计基础与全局框架/通用组件（色彩、排版、间距、基础组件、页面框架占位） | PROPOSED（视觉提案）/ BASELINE（保留的品牌基线）；真实 SRM 页面仍为 UNVERIFIED |
| [index.html](./index.html) | 旧静态交互原型基线，包含 12 个模块页面演示 | BASELINE（演示数据，不是真实系统的完整页面） |

## 本地查看
- 无需构建，可直接用浏览器打开 `prototype/login.html` 或 `prototype/index.html`（`file://` 离线可用，无 CDN、外部字体或网络请求）。
- 也可在仓库根目录启动本地静态服务器：
  ```bash
  python -m http.server 8080
  # 登录页 http://localhost:8080/prototype/login.html
  # 原型首页 http://localhost:8080/prototype/index.html
  ```
- 原型右上角“退出登录”按钮可返回登录页。

## 在线预览（旧版入口）
打开 [index.html](./index.html) 查看旧静态交互原型。页面内可切换不同业务模块、查看列表和通用详情、打开新建弹窗。
说明：该入口为旧静态原型基线（BASELINE），其 12 个页面均为演示数据，不代表真实系统的完整页面；最新设计基础请查看 [prototype/index.html](./prototype/index.html)。

## 品牌与设计规范
- 使用用户本轮直接上传的原始 `logo(1).webp`（170 × 24 px，RGBA 透明背景），完整保留原图，不裁切、不重绘；通过 `assets/ming-logo.svg` 内嵌原始 WebP 数据，离线可用。
- 左上角品牌区按真实系统样式展示 MING Logo + “明景物联传感”文字组合（侧栏与登录页一致）。
- 深海军蓝导航 + 企业蓝主操作色 + 浅灰页面背景；登录卡片与全站卡片采用加强毛玻璃（半透明表面 + 背景模糊 + 彩色环境光斑）。
- 统一顶部栏、侧边栏、面包屑、页面标题、筛选卡片、表格、状态标签、分页、详情时间线和弹窗。
- 设计 Token 与组件规则见 [design/STYLE_GUIDE.md](./design/STYLE_GUIDE.md)。

## 页面覆盖（旧版原型，BASELINE / 演示数据）
| 模块 | 原型页面 |
|---|---|
| 工作台 | 首页概览、我的待办 |
| 采购协同 | 供应商管理、采购需求、寻源项目、采购订单、合同管理 |
| 履约与质量 | 交付协同、质量管理、对账结算 |
| 系统管理 | 组织与权限、基础数据 |

## 资源
- [prototype/login.html](./prototype/login.html) — 独立登录页（PROPOSED / DEMO）
- [prototype/index.html](./prototype/index.html) — 本地设计基础与全局框架/通用组件（PROPOSED；真实业务页面 UNVERIFIED）
- [index.html](./index.html) — 旧版多模块静态交互原型（BASELINE；12 个页面为演示数据，不是真实系统的完整页面）
- [assets/ming-logo.svg](./assets/ming-logo.svg) — 用户提供的 MING 品牌 Logo（原始比例 170 × 24）
- [design/STYLE_GUIDE.md](./design/STYLE_GUIDE.md) — 品牌色、布局、组件规范
- [旧版首页视觉稿](./design/srm-dashboard-prototype.svg) — 初版首页视觉稿
- [design/PAGE_INVENTORY_TEMPLATE.md](./design/PAGE_INVENTORY_TEMPLATE.md) — 真实系统只读采集的页面清单模板（当前采集状态：BLOCKED，全部页面默认 UNVERIFIED）

## 重要说明
1. 所有业务记录、指标、供应商名称、金额、审批节点均为演示数据。
2. 原型不调用后端 API，不执行真实业务操作，不替代正式业务权限与状态校验。
3. 当前无法从本开发会话访问用户电脑的 `localhost:5173`，因此菜单和页面字段尚未完成与实际系统逐页核验；真实采集另受 `/api/auth/login` 502 阻断，Figma MCP 暂停等待配额重置。
4. 请后续提供各模块页面截图或可访问的测试环境地址，再逐页校准字段、筛选项、操作权限、状态文案和详情结构；本原型仅作为统一视觉基线。
5. 旧版 `index.html` 仅作为 BASELINE 参考，不应视为真实 SRM 的完整页面或菜单结构。
