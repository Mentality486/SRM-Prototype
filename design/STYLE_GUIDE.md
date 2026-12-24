# MING SRM 统一 UI 设计规范

## 品牌资产
- 使用用户本轮直接上传的原始 `logo(1).webp`，尺寸 170 × 24 px，RGBA 透明背景。
- 不从截图裁切、不重绘、不替换字样或颜色；`assets/ming-logo.svg` 仅作为容器内嵌原始 WebP 字节，保持原图像素内容。
- 桌面侧栏按 170 × 24 原比例展示登录页品牌区；侧栏品牌区按真实系统样式展示为「MING Logo + 明景物联传感」横向组合（Logo 等比例 16px 高 + 13px 白字），不裁切、不拉伸；折叠态隐藏图片与文字，改用 `MING` 文本占位。

## 视觉 Token
| Token | 值 | 用途 |
|---|---|---|
| Brand Navy | #142D49 | 侧边栏、品牌区域 |
| Navy Hover | #203E61 | 导航悬停/选中背景 |
| Primary | #2878ED | 主按钮、链接、图表 |
| Page Background | #F4F6FA | 页面底色 |
| Surface | #FFFFFF | 卡片、表格、弹窗 |
| Text | #24344A | 标题与正文 |
| Muted | #8491A3 | 辅助信息 |
| Border | #E9EDF3 | 分隔线、边框 |
| Success | #159B72 | 成功、已完成 |
| Warning | #E99A39 | 待处理、风险提示 |

## 全局布局
- 左侧固定导航：工作台、采购协同、履约与质量、系统管理。
- 顶部统一工具栏：面包屑、消息、帮助、用户信息。
- 主内容区统一页面标题、描述、操作按钮、内容卡片。
- 桌面端主导航宽度 220px；窄屏收缩为图标导航。
- 内容区使用统一间距、圆角、边框和轻阴影。

## 组件规范
- 列表页：标题与主操作、筛选卡片、表格卡片、分页。
- 表单：字段标签置于输入框上方，统一高度、边框、焦点态。
- 详情页：基本信息网格、流程步骤、操作时间线。
- 状态标签：成功/进行中/待处理/风险使用语义色，并始终保留文字。
- 弹窗：统一遮罩、宽度、标题、表单和底部操作。
- 反馈：统一 Toast 提示，避免浏览器原生 alert。

## 原型覆盖页面
首页概览、我的待办、供应商管理、采购需求、寻源项目、采购订单、合同管理、交付协同、质量管理、对账结算、组织与权限、基础数据。列表项支持进入通用详情视图；新建入口展示统一表单弹窗。

## 数据与边界
- 页面中的业务编号、金额、供应商、指标和审批记录均为演示数据。
- 本仓库是独立 UI 原型，不连接真实 SRM API，不修改原业务项目。
- 菜单、字段、按钮和状态需在取得真实页面截图/接口契约后逐项核对，不应把演示数据或示例状态当作正式业务规则。

## Phase 1 校准状态与证据规则
- 本文件现有的视觉 Token、全局布局与组件规范仍为**旧原型基线**，不代表真实 SRM 页面已核验；在获得真实采集证据与 owner 确认前，不新增或改动任何视觉 Token。
- 所有真实系统的菜单、页面、字段、状态与交互默认标记为 `UNVERIFIED`；仅当具备真实 URL/路由、截图或实际观察证据时，才可标记为 `VERIFIED`。
- 遵循“证据优先、`UNVERIFIED` 默认、禁止猜测/补全”的规则：不得依据旧原型或主观推断填写真实系统行为；采集与记录规范见 [design/PAGE_INVENTORY_TEMPLATE.md](./PAGE_INVENTORY_TEMPLATE.md)。
- 上述证据规则不改变本文件“品牌资产”条款：原始 MING Logo 不裁切、不重绘、不替换，`assets/ming-logo.svg` 仅作为原始 WebP 字节的容器。

## 设计基础与组件规范（Phase 1 · A1/A2 · 2026-12-22）

> 标记约定：
> - **BASELINE**：来自旧原型 `index.html` 与本文档既有条款的基线，保留其数值与约束。
> - **PROPOSED**：本轮为本地静态原型新增/细化的提案，待 owner 与真实采集确认，不代表已定稿。
> - **UNVERIFIED**：真实 SRM 业务页面、字段、状态与流程仍未验证；旧原型 12 个页面名称仅作菜单占位，不得当作真实系统页面。
>
> 实现见 `prototype/index.html`、`prototype/styles/tokens.css`、`prototype/styles/foundation.css`（本地离线，无外部 CDN/字体/接口）。

### 1. 字体与排版层级（PROPOSED）

- 字体栈（BASELINE 延续）：`--font-sans: "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Segoe UI", Arial, sans-serif`；数字/指标使用 `--font-numeric`（Segoe UI / Bahnschrift，等宽数字）；代码与 Token 展示使用 `--font-mono`（Cascadia Mono / Consolas）。不加载任何外部字体。
- 基线正文仍为 14px / 1.5；以下层级为 PROPOSED。

| 层级 | Token | 字号 / 行高 / 字重 | 用途 |
|---|---|---|---|
| Display | `--font-size-3xl` | 30 / 1.25 / 600 | 设计规范页与关键标题上限 |
| Heading 1 | `--font-size-2xl` | 24 / 1.3 / 600 | 视图标题 |
| Heading 2 | `--font-size-xl` | 18 / 1.4 / 600 | 区块标题 |
| Heading 3 | 15px | 15 / 1.4 / 600 | 卡片标题 |
| Body | `--font-size-md` | 14 / 1.6 / 400 | 正文、表格正文 |
| Small | `--font-size-sm` | 13 / 1.5 / 400 | 辅助正文、说明 |
| Caption | `--font-size-xs` | 12 / 1.5 / 400 | 字段标签、元数据、提示 |
| Eyebrow | `--font-size-2xs` | 11 / 1.35 / 700，字距 0.12em | 区块眉标、Token 标签（仅 Latin/数字） |

### 2. 间距体系（PROPOSED）

- 基准步进 4px，全部通过 Token 引用，不在组件内写孤立魔法数。

| Token | 值 | 典型用途 |
|---|---|---|
| `--space-1` | 4px | 紧凑图文间距 |
| `--space-2` | 8px | 图标与文字、标签间距 |
| `--space-3` | 12px | 紧凑表单/控件内间距 |
| `--space-4` | 16px | 常规控件/卡片栅格间距 |
| `--space-5` | 20px | 卡片内边距（常规） |
| `--space-6` | 24px | 区块间距 |
| `--space-7` | 32px | 大区块分隔 |
| `--space-8` | 40px | 页面级留白 |
| `--space-9` | 48px | 展示型留白 |
| `--space-10` | 64px | 极端留白（慎用） |

### 3. 圆角、边框与阴影（PROPOSED）

| 类别 | Token / 规格 | 值 | 用途 |
|---|---|---|---|
| 圆角 | `--radius-xs` / `--radius-sm` / `--radius-md` / `--radius-lg` / `--radius-xl` / `--radius-pill` | 4 / 6 / 8 / 12 / 16 / 999px | 标签 / 控件 / 小容器 / 卡片 / 弹窗 / 胶囊 |
| 边框 | `--border-width` / `--border-width-strong` | 1px / 2px | 默认分隔；2px 仅用于强调或选中态 |
| 边框色 | `--color-border` / `--color-border-strong` | #E9EDF3（BASELINE） / #D7DFEA（PROPOSED） | 默认分隔线 / 可交互控件边框 |
| 焦点环 | `--focus-ring` / `--focus-ring-danger` | `0 0 0 3px rgba(40,120,237,.22)` / `0 0 0 3px rgba(201,59,75,.20)` | 键盘 focus-visible；危险操作使用红色环 |
| 阴影 | `--shadow-xs` / `--shadow-sm` / `--shadow-md` / `--shadow-lg` | 低透明度海军蓝分层 | 卡片 / 吸顶栏 / Toast、下拉 / Modal、移动端抽屉 |

### 4. 状态语义色（新增均为 PROPOSED）

- 既有 Success `#159B72`、Warning `#E99A39`、Primary `#2878ED` 为 BASELINE，数值不变。
- 本轮新增 Danger、Info、Neutral 及软底色/文字色，均标注 PROPOSED，待 owner 确认；完整数值见 `prototype/styles/tokens.css`。

| Token | 值 | 用途 |
|---|---|---|
| `--color-danger` | #C93B4B | 风险、破坏性操作 |
| `--color-danger-soft` / `--color-danger-text` | #FCECEE / #9E2A39 | 风险标签与提示底色 / 文字 |
| `--color-danger-hover` | #B22F3E | 危险按钮悬停 |
| `--color-info` / `--color-info-soft` / `--color-info-text` | #2878ED / #EAF2FE / #1B5FBF | 信息提示（Info 复用 Primary） |
| `--color-neutral` / `--color-neutral-soft` / `--color-neutral-text` | #64748B / #EEF2F7 / #4F5E72 | 中性标签与辅助信息 |
| `--color-success-soft` / `--color-success-text` | #E7F6F0 / #0F7A5A | 成功标签底色 / 文字 |
| `--color-warning-soft` / `--color-warning-text` | #FEF3E4 / #94560F | 待处理标签底色 / 文字 |
| `--color-primary-hover` / `--color-primary-active` / `--color-primary-soft` | #1F67D2 / #1857BC / #EAF2FE | 主操作悬停 / 按下 / 浅底色 |

### 5. 布局尺寸与响应式（BASELINE + PROPOSED）

| 项目 | BASELINE（旧原型） | PROPOSED（本地静态原型） | 说明 |
|---|---|---|---|
| 桌面侧栏宽度 | 220px | 240px | 折叠轨道 76px（仅桌面） |
| 顶部栏高度 | 62px | 60px | 吸顶、白色半透明底 |
| 内容区最大宽度 | 1600px | 1440px | 内容居中 |
| 页面内边距 | 22px / 25px | 28px（≤1080px 为 20px；≤760px 为 16px） | 通过 `--layout-content-pad*` |
| 卡片内边距 | 17px | 20px（≤760px 为 16px） | — |
| 控件高度 | 约 35px | 36px（SM 30px / LG 42px） | — |
| 响应式断点 | 1050px / 680px | ≤1080px：侧栏转为离屏抽屉；≤760px：单列紧凑布局 | 桌面折叠与移动抽屉分开 |

### 6. 全局页面框架（PROPOSED）

- **Sidebar**：深海军蓝（`#142D49` → `#10263C` 纵向渐变）；顶部品牌区为原始 `../assets/ming-logo.svg`（等比例 16px 高、不裁切/不重绘/不拉伸）+「明景物联传感」白色文字组合，与真实系统左上角样式一致；分组导航使用旧原型 12 个页面名称作为 BASELINE 菜单占位，组标题标注 `BASELINE`，并明确全部为 UNVERIFIED。底部显示真实采集状态 `BLOCKED` 与 `UNVERIFIED` 说明。
- **Header**：吸顶 60px；左侧为侧栏折叠/抽屉触发按钮 + 面包屑；右侧为 `LOCAL · OFFLINE` 状态胶囊、帮助/消息占位按钮与用户占位信息。不调用真实通知、账号或接口。
- **Breadcrumb**：`父级 / 当前页`，当前页 600 字重；占位视图切换时显示 `分组 / 菜单名 · 占位`。
- **主内容区**：页面标题区（eyebrow、H1、说明、操作按钮）+ 内容卡片；内容区背景 `--color-page #F4F6FA`，卡片使用 `--color-surface #FFFFFF`、1px `--color-border` 与 `--shadow-xs`。
- **侧栏折叠**：桌面端点击 `data-action="toggle-sidebar"` 在 240px 与 76px 之间切换（折叠态隐藏文字标签，保留图标与文本占位 `MING`，不裁剪 Logo）；≤1080px 时侧栏变为离屏抽屉，由 `is-sidebar-open` 控制展开，遮罩可关闭。

### 7. 基础组件规范（PROPOSED，结构沿用 BASELINE 思路）

| 组件 | 变体 / 状态 | 规范要点 |
|---|---|---|
| Button | primary / secondary / ghost / danger / disabled；sm / md / lg | 高度 36px（sm 30 / lg 42）、圆角 6px；primary 使用 `#2878ED`，danger 使用 PROPOSED `#C93B4B`；hover 明确变化，focus-visible 使用 `--focus-ring`（danger 用 `--focus-ring-danger`），disabled 不响应且无阴影 |
| Input | 默认 / placeholder / focus / error / disabled | 标签置于输入框上方（BASELINE）；高度 36px、圆角 6px；focus 使用主色边框 + 焦点环；error 使用 danger 边框与 `--color-danger-text` 提示文字；disabled 使用浅灰底 |
| Select | 默认 / disabled | 与 Input 同高度同圆角；自定义右侧箭头，禁用态不可展开 |
| Table | 表头 / 行 hover / 状态列 / 操作列 | 表头 `#F7F9FC`、12px 600 文字；行分隔 1px；操作列右对齐；窄屏横向滚动；表格列与数据必须为中性占位，不得编造真实业务字段 |
| Tag | success / warning / info / neutral / danger | 11px 文字、4px 圆角、始终保留文字并配 6px 语义圆点；仅在真实采集确认后映射真实业务状态；示例文字不得冒充真实状态清单 |
| Modal | 默认隐藏 / 打开态 / 遮罩 / 标题 / 表单 / 底部操作 | 宽度上限 520px、圆角 12px、`--shadow-lg`；遮罩点击、关闭按钮与 Esc 可关闭；焦点先进入关闭按钮，关闭后回到触发元素；表单字段仅为示例 |
| Empty State | 空态标题 / 说明 / 次要操作 | 居中布局、48px 图标容器、中性说明；不得用空态伪造业务文案 |
| Alert / Notice | info / warning / danger | 左侧图标 + 标题 + 说明，圆角 8px；未验证状态使用 warning 提示条，明确写出 UNVERIFIED |
| Toast | 默认隐藏 / 显示态 | 单一样式容器 `#toast`，顶部右侧（≤760px 移至底部），深海军蓝底白字，2.4s 自动隐藏；用于轻量反馈，不使用原生 alert |
| Pagination | 上一页 / 当前页 / 页码 / 下一页 | 28px 高、4px 圆角；当前页使用 Primary；禁用箭头降低对比度；数据未接入前显示 `共 -- 条` 占位 |

### 8. 本地静态原型的 Hook 约定（已由 app.js 接入）

- 视图：`data-view="foundation"` 与 `data-view="placeholder"` 为视图面板；导航项使用 `data-nav`、`data-view-target`、`data-nav-id`、`data-nav-group`；`data-action="set-view"` + `data-view-target` 用于按钮切视图。
- 动作：`data-action="toggle-sidebar"`、`data-action="close-sidebar"`、`data-action="open-modal"`（可带 `data-modal-target="demo-modal"`）、`data-action="close-modal"`、`data-action="show-toast"`（可带 `data-toast-message`）。
- 节点：`#app-shell`、`#sidebar`、`#sidebar-backdrop`、`#app-header`、`#main-content`、`#demo-modal`、`#toast`；状态类 `is-active`、`is-collapsed`、`is-sidebar-open`、`is-open`、`is-visible`。
- 原型内仅包含一个最小离线 demo 脚本（`data-demo-script`）用于本地预览；无网络请求、无本地存储、无凭据/Cookie/Token。当前交互脚本已由 app.js 实现；应保持上述 hook 稳定。

### 9. 边界与待确认事项

- 本文件“品牌资产”条款与既有 BASELINE Token 数值未改动；所有新增结构/语义/组件细化均为 PROPOSED，待 owner 确认后再视为正式规范。
- 本地静态原型不调用真实 API、无外部 CDN/字体依赖、不包含真实业务数据；根目录 `index.html` 继续保留为旧版 BASELINE，不改动 `assets/`、`design/srm-dashboard-prototype.svg` 与 `design/PAGE_INVENTORY_TEMPLATE.md`。
- 真实 SRM 的页面、菜单、字段、状态与流程仍为 `UNVERIFIED`，后续以 `design/PAGE_INVENTORY_TEMPLATE.md` 的真实只读采集结果为准，禁止按旧原型或本提案补全业务内容。

## 轻量 Glassmorphism 视觉增强（PROPOSED · 2026-12-22 · 未正式批准）

> 本节所有新增参数均为 **PROPOSED** 视觉提案，未正式批准；不修改既有品牌资产条款、10 个 BASELINE 品牌色数值、排版/间距/组件基线及真实业务 UNVERIFIED 边界。实现位于 `prototype/styles/tokens.css`、`prototype/styles/foundation.css` 与 `prototype/index.html`，离线可用、无外部资源。

### 1. Glass Tokens（PROPOSED）

| Token | 值 | 用途 |
|---|---|---|
| `--glass-background` | `rgba(255, 255, 255, 0.58)` | 轻量半透明表面（Ghost hover、Modal 底部操作区、Header 状态胶囊） |
| `--glass-background-strong` | `rgba(255, 255, 255, 0.70)` | 主要玻璃表面（Header、卡片、Modal 弹窗、Dropdown 菜单、次要按钮） |
| `--glass-border` | `rgba(211, 221, 234, 0.68)` | 低透明度冷灰边框（Header/卡片/弹窗/下拉/Modal 底栏） |
| `--glass-blur` | `12px` | 默认局部模糊（Modal 弹窗、Toast） |
| `--glass-blur-card` | `14px` | 内容卡片 / 依据条 / Dropdown 菜单模糊（范围 8–14px） |
| `--glass-blur-header` | `18px` | 吸顶 Header 模糊（范围 12–18px） |
| `--glass-overlay-blur` | `7px` | Modal 遮罩模糊（范围 6–8px，勿过度） |
| `--glass-shadow` | `0 1px 2px rgba(20,45,73,.05), 0 12px 32px rgba(20,45,73,.09)` | 玻璃表面柔和投影（薄荷/海军蓝基调） |
| `--glass-highlight` | `rgba(255, 255, 255, 0.78)` | 表面顶部 1px 内高光（inset） |
| `--glass-overlay-background` | `rgba(16, 38, 60, 0.38)` | Modal 半透明遮罩 |
| `--glass-toast-background` | `rgba(23, 57, 87, 0.86)` | Toast 深海军蓝玻璃底（保持白字高对比） |
| `--glass-field-background` | `rgba(255, 255, 255, 0.84)` | Input / Select 轻玻璃底 |
| `--glass-field-border` | `rgba(190, 204, 221, 0.82)` | Input / Select 边框 |
| `--glass-ambient-primary` / `--glass-ambient-navy` / `--glass-ambient-success` / `--glass-ambient-warning` | `rgba(40,120,237,.22)` / `rgba(20,45,73,.10)` / `rgba(21,155,114,.14)` / `rgba(233,154,57,.14)` | 页面背景固定环境光晕，让玻璃材质可感知，不影响阅读 |
| `--glass-fallback-background` / `--glass-fallback-background-strong` | `rgba(255,255,255,.96)` / `rgba(255,255,255,.985)` | 不支持 backdrop-filter 时的近实色降级 |
| `--glass-sidebar-glow` / `--glass-sidebar-edge` | `rgba(40,120,237,.14)` / `rgba(255,255,255,.08)` | Sidebar 顶部微弱品牌光与边缘高光 |
| `--z-dropdown` | `15` | Dropdown 菜单层级（低于 Header 20） |

### 2. 适用范围与限制

- **Header**：`--glass-background-strong` + `--glass-blur-header`（18px）+ 低透明度边框 + 柔和阴影，保持 sticky 吸顶；内容滚过时呈现背景模糊与层次。
- **内容卡片 / 依据条（`.card` / `.provenance`）**：`--glass-background-strong`、`--glass-border`、`--glass-shadow`、`--glass-highlight` + `--glass-blur-card`（14px）；保证卡片内正文、表格与标签可读。
- **页面环境**：`.app-shell::before` 使用固定定位的低透明度品牌色径向渐变（Primary / Navy / Success / Warning），不阻挡交互、不参与滚动内容；主内容区与 `body` 不使用大面积高强度 blur。
- **Sidebar**：保持不透明深海军蓝基底与品牌色数值，仅叠加顶部微弱 Primary 光晕、右侧边缘高光与柔和投影；不改为透明毛玻璃，不改变 Logo 170×24 显示比例与原始文件。
- **Modal**：遮罩 `--glass-overlay-background` + 7px 适度背景模糊；弹窗表面使用 `--glass-background-strong` + 12px 局部模糊 + 顶部高光 + `--shadow-lg`，保持宽度上限 520px、关闭/焦点管理可读性。
- **Toast**：`--glass-toast-background` + 12px 模糊 + 细亮边/内高光，白字对比度保持。
- **Button / Input / Select**：仅增加适度半透明背景、边框与 hover 层次；Primary/Danger 主操作保持实色，不把所有按钮改为透明玻璃；原有 hover / active / focus-visible / disabled 状态不被削弱。
- **性能**：blur 仅用于 Header、卡片/依据条、Modal/遮罩、Toast、Dropdown；不用于 body、主内容大容器或表格行；遵守卡片 8–14px、Header 12–18px、遮罩 6–8px 范围。

### 3. 兼容与降级（PROPOSED）

- 所有 `backdrop-filter` 声明同时输出标准属性与 `-webkit-backdrop-filter`。
- 使用 `@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))` 提供降级：Header、卡片、依据条、Modal 弹窗、Dropdown 菜单、次要按钮改用 `--glass-fallback-background-strong` 近实色；Modal 底部/Header 胶囊/Input 使用 `--glass-fallback-background`；Toast 回退为 `#173957` 实色；Modal 遮罩回退为 `rgba(16,38,60,.56)`。

### 4. Dropdown 新增组件（PROPOSED）

- 新增于 `prototype/index.html` “基础组件”区，作为最小静态示例（默认隐藏，选项文字均为中性“示例选项 A/B/C”，不代表真实业务选项）。
- 外观：触发器复用 `btn btn-secondary dropdown-trigger`；菜单 `.dropdown-menu` 使用 `--glass-background-strong`、`--glass-border`、`--glass-shadow`、`--glass-highlight` 与 `--glass-blur-card`（14px），圆角 8px，最大宽度受视口约束，窄屏不溢出。
- Hook 契约（已由 app.js 接入开关/键盘/点击外部关闭）：
  - 根节点：`[data-dropdown]`（示例 `#demo-dropdown`）
  - 触发器：`data-action="toggle-dropdown"`、`aria-haspopup="menu"`、`aria-expanded="false|true"`、`aria-controls="demo-dropdown-menu"`；当前值挂载点 `[data-dropdown-label]`
  - 菜单：`#demo-dropdown-menu`、`role="menu"`、`aria-labelledby="demo-dropdown-trigger"`、`data-dropdown-menu`、`data-open="false|true"`、`hidden`
  - 菜单项：`.dropdown-item`、`role="menuitem"`、`data-dropdown-item`（按钮）
  - 打开时移除 `hidden` 并设 `data-open="true"`、`aria-expanded="true"`；菜单项的 hover / focus-visible 已定义为浅蓝底与信息文字色，方向键/Home/End/Enter/Space、Esc/点击外部关闭与选中态已由 app.js 实现。
- 边界：Dropdown 开合、键盘（方向键/Home/End/Enter/Space）、Esc/外部点击关闭、选中更新 label 与示例 Toast 已由 app.js 实现为静态演示；其余 glass 参数仍为 PROPOSED 待 owner 确认。

## Wave 1 基础组件补充（PROPOSED · 2026-12-22 · 未正式批准）

> 本节新增的 Drawer、Loading/Skeleton、No-result、表单校验样式与相关 Tokens 均为 **PROPOSED**，未正式批准；不修改既有品牌资产条款、10 个 BASELINE 品牌色数值、既有排版/间距/组件规范与 Glassmorphism 条款。实现位于 `prototype/styles/tokens.css`、`prototype/styles/foundation.css` 与 `prototype/index.html`；交互逻辑已由 app.js 接入（静态演示）。

### 1. 新增 Tokens（PROPOSED）

| Token | 值 | 用途 |
|---|---|---|
| `--z-drawer` | `45` | 抽屉层级：高于 Sidebar(40) / Header(20)，低于 Modal(50) / Toast(60) |
| `--layout-drawer-w` | `420px` | 桌面端右侧抽屉宽度；≤760px 使用 `100vw` |
| `--glass-blur-drawer` | `13px` | 抽屉面板局部模糊（12–14px 范围） |
| `--glass-drawer-shadow` | `-18px 0 48px rgba(20,45,73,.18), inset 0 1px 0 var(--glass-highlight)` | 抽屉左侧投影与顶部内高光 |
| `--skeleton-base` / `--skeleton-highlight` / `--skeleton-duration` | `rgba(20,45,73,.07)` / `rgba(255,255,255,.60)` / `1.8s` | 骨架屏底色 / 高光 / 周期 |
| `--focus-ring-success` | `0 0 0 3px rgba(21,155,114,.20)` | 成功态输入聚焦环 |

### 2. Drawer（右侧抽屉）规范

- **尺寸与布局**：固定右侧；桌面宽度 420px（`--layout-drawer-w`），≤760px 全宽 `100vw`、无圆角、无左边框，不溢出视口；高度 `100dvh`；内部 `.drawer-body` 独立纵向滚动，头部/底部固定。
- **表面**：复用 `--glass-background-strong`、`--glass-border`、`--glass-highlight` 与 `--glass-blur-drawer`（13px）局部模糊 + `--glass-drawer-shadow`；左侧圆角 16px（移动端 0）。遮罩复用 `--glass-overlay-background` + `--glass-overlay-blur`（7px），同时输出 `-webkit-backdrop-filter` 并在 `@supports not` 下降级为近实色。
- **层级**：`--z-drawer: 45`，位于 Sidebar/Header 之上、Modal 与 Toast 之下；打开时需锁定 body 滚动（复用 `is-scroll-locked`）。
- **焦点**：打开时焦点进入关闭按钮或首个可聚焦元素；焦点陷阱限制在 `.drawer` 内；Esc、遮罩点击、关闭/取消按钮可关闭；关闭后焦点回到触发按钮。
- **状态契约**：触发按钮 `[data-action="open-drawer"][data-drawer-target="demo-drawer"][aria-haspopup="dialog"][aria-controls="demo-drawer"][aria-expanded="false|true"]`；根 `#demo-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="demo-drawer-title"][aria-describedby="demo-drawer-desc"][hidden][data-open="false|true"]`；遮罩 `.drawer-backdrop[data-action="close-drawer"][data-drawer-backdrop]`；关闭按钮与底部取消/确认均 `data-action="close-drawer"`（确认可带 `data-toast-message`）。打开：移除 `hidden`、添加 `.is-open`、设 `data-open="true"`、同步 `aria-expanded="true"`；关闭反向执行。CSS 同时兼容 `.is-open` 或 `data-open="true"` 任一状态显示面板。
- **内容边界**：内容仅中性示例字段/选择/文本域；底部操作标注“静态演示，不执行真实操作”，不编造真实业务。

### 3. Loading / Skeleton 与 No-result 规范

- **Loading（`[data-demo="loading"]` 表格骨架、`[data-demo="loading-inline"]` 小型 spinner）**：仅用于数据加载中占位；骨架条采用低对比 `--skeleton-base` / `--skeleton-highlight` 柔和 shimmer（`--skeleton-duration: 1.8s`），克制不闪动；容器使用 `role="status"` + `aria-label` / `aria-busy="true"`，装饰骨架 `aria-hidden="true"`；`prefers-reduced-motion: reduce` 下关闭动画并保留静态底色。
- **No-result（`[data-demo="no-result"]`）**：用于“已有筛选条件但无匹配结果”，区别于通用 Empty State（首次无数据）；标题与说明使用中性“（示例）”文案，重置按钮 `[data-demo-action="reset-no-result"]` 当前仅触发示例 Toast（`data-action="show-toast"`），不代表真实查询或真实业务结果。
- 两个状态在基础组件区静态同时展示，供验收参考；当前为静态同时展示，未执行真实业务数据切换。

### 4. 表单校验（Form validation）规范

- **结构**：`form[data-form="demo-validation"][novalidate]`；字段 `name` 为 `demoName` / `demoType` / `demoCode` / `demoNote`；必填标签使用 `.required-mark` 星号（装饰性 `aria-hidden="true"`），控件保留 `required` / `aria-required="true"`。
- **状态**：默认（neutral）→ 错误 `.field.is-error`（`--color-danger` 边框 + `.field-error` `--color-danger-text` 文案）→ 成功 `.field.is-success`（`--color-success` 边框 + `--focus-ring-success` 聚焦环 + `.field-success` `--color-success-text` 文案）；帮助文案 `.field-hint` 位于输入框下方。示例同时展示错误态（示例名称）与成功态（示例类型），均为 UI 演示。
- **可访问性**：错误容器 `[data-error-for="demoName"]` 使用 `role="alert"`，成功容器 `[data-success-for="demoType"]`，控件通过 `aria-describedby` 关联帮助与错误/成功文案；错误控件设置 `aria-invalid="true"`；键盘 focus-visible 保持既有 `--focus-ring` 或状态色焦点环；提交/重置按钮 `[data-form-submit]` / `[data-form-reset]` 保持可聚焦。实际校验与提交阻止已由 app.js 接入（静态演示，不提交真实数据）。
- **文案边界**：所有标签、选项与提示均为中性示例，不连接真实接口，不使用真实供应商/合同等业务数据。

### 5. 边界

- 所有新增 Token 与组件均为 PROPOSED，未正式批准；不改既有品牌/BASELINE/Glass 条款；不改 README、assets、根目录 `index.html`、`design/PAGE_INVENTORY_TEMPLATE.md` 与 `design/srm-dashboard-prototype.svg`。
- Drawer 开合/焦点陷阱/滚动锁、表单校验与提交阻止、No-result reset 已由 app.js 接入；Loading 与 No-result 为静态同时展示（不执行真实业务数据切换）。

## Wave 2 · 首页工作台设计方案（PROPOSED · DEMO 数据 · 2026-12-22 · 未正式批准）

> 本方案是 **PROPOSED 演示页设计**：首页工作台（首页概览）为已获授权的演示页面，**页面内所有指标、趋势、待办、活动与通知均为 DEMO 演示数据**，不代表真实 SRM 业务数据或业务规则。旧原型 12 个模块/页面名称仅为 BASELINE 规划参考；除首页工作台外的其余 11 个菜单仍保持 UNVERIFIED 占位。本方案不修改品牌资产条款、10 个 BASELINE 品牌色、既有排版/间距/组件/Glass/Wave 1 条款，不改 README、assets、根目录 `index.html`、`design/PAGE_INVENTORY_TEMPLATE.md` 与 `design/srm-dashboard-prototype.svg`。

### 1. 页面定位与状态标注

- **定位**：面向采购/供应管理人员的首页工作台，概括“金额/项目/审批/交付”四类运营概览，提供趋势、结构分布、待办、快捷入口、近期活动与一条紧凑提醒。视觉目标：Modern Enterprise SaaS + 轻量 Glassmorphism + Premium Dashboard，深海军蓝 Sidebar、明亮干净主内容区、克制不花哨。
- **状态标注**：
  - 页面顶部标题区固定展示 `DEMO` 徽标（建议 `.badge badge-demo` 或沿用 `tag-warning` 语义色配文字 `DEMO 演示数据`）与 `asOf` 日期占位（如“数据截至：示例日期”）。
  - 标题区下方放置一条紧凑 `notice notice-warning` 说明条（`data-demo-banner`）：`本页为 PROPOSED 演示工作台，全部指标、待办、活动与图表均为 DEMO 演示数据，不代表真实 SRM 业务规则；真实业务页面仍为 UNVERIFIED。`
  - 每张 KPI 卡片、趋势图、分布图、待办列表、活动列表、快捷入口与提醒在标题/数值/脚注中显式带有“DEMO”或“（DEMO）”字样；`window.SRM_DEMO_DATA.meta.isDemo === true` 为唯一数据真源。
  - 无 JS 时（`<noscript>` 或 view 内最小静态占位）显示简短说明：“首页工作台为 DEMO 演示数据，需启用 JavaScript 查看示例内容；真实业务页面保持 UNVERIFIED。”

### 2. 布局结构（三分法）

#### 2.1 页面标题区
- 左侧：Eyebrow `WORKBENCH · DEMO`（PROPOSED 小号大写）；H1“首页概览”或面包屑语境下“工作台 / 首页概览”，说明“采购运营概览与个人工作入口（演示页面，全部为 DEMO 数据）。”；标题旁/右上状态胶囊显示 `DEMO 演示数据` 与 `数据截至：示例日期`。
- 右侧主操作：主按钮“新建示例”（`data-action="open-modal"` 打开现有 `#demo-modal` 或 `data-action="open-drawer"` 打开通用 Drawer；`data-demo-action="new-demo"` 可选）与次按钮“查看示例抽屉/查看详情”类入口。**不得触发真实业务提交**；结果仅显示示例 Toast/示例 Modal/Drawer。
- 面包屑：父级“工作台” / 当前“首页概览”；Sidebar 中 `data-nav-id="home"` 高亮为当前页，其余 11 个菜单维持 `data-view-target="placeholder"`。

#### 2.2 KPI 概览卡片区（4 张）
- 桌面 ≥1280px：4 列等宽（`grid-template-columns: repeat(4, minmax(0, 1fr))`）；≤1080px：2 列；≤760px：1 列。
- 每张卡片（建议 `.kpi-card`，复用 `.card` 玻璃表面但只做轻量：避免再叠加高 blur）：
  - 顶部：小图标（复用现有 `#i-*` 内联 symbol，置于 36px 圆角底内）+ 指标 label + `DEMO` 小徽标。
  - 中部：主数值（24–30px，`--font-numeric`，600/700）；单位/后缀小字。
  - 底部：环比/趋势占位（如“较上月示例 +12.5%”或“示例趋势平稳”，带 `--chart-trend-up/down/flat` 文字色与小箭头），右侧可选 60×24px 内联 SVG sparkline（`aria-hidden="true"`）。
  - 示例指标建议（具体数值由 Prototyper 在统一 data 中定义，此处仅示例）：
    1. 本月采购金额（DEMO）— 示例 `¥ 2,456 万`，趋势 `+12.5%`（up）
    2. 进行中寻源项目（DEMO）— 示例 `18 个`，趋势 `+3 个`（up）
    3. 待审批事项（DEMO）— 示例 `7 条`，趋势 `示例说明`（flat）
    4. 准时交付率（DEMO）— 示例 `96.4%`，趋势 `+1.2 pt`（up）

#### 2.3 主体布局（三栏 / 两栏）
- 桌面 ≥1280px 建议：左侧主栏（约 2fr：采购趋势 + 模块分布并排或上下）+ 右侧辅栏（约 1fr：我的待办 + 快捷入口）；或采用 12 栅格：趋势图 7 列、分布 5 列、待办 7 列、快捷入口 5 列，保持视觉平衡。推荐结构：
  - 行 A：采购趋势图表卡（`grid-column: span 7` / `minmax(0, 1.4fr)`）+ 模块分布卡（`minmax(0, 1fr)`）。
  - 行 B：近期业务活动（`minmax(0, 1.4fr)`）+ 我的待办 + 快捷入口（右侧列或合并为 `minmax(0, 1fr)` 内的两张卡片）。
- ≤1080px：两栏折叠为 2 列或单列（趋势/分布 2 列，待办/快捷入口 2 列；活动占满行）；≤760px：全部单列，卡片顺序建议为 KPI → 趋势 → 分布 → 待办 → 快捷入口 → 活动 → 提醒。**页面级禁止横向滚动**；图表容器 `max-width:100%`、SVG 使用 `viewBox` + `width:100%; height:auto` 或固定 aspect-ratio，窄屏不溢出。

#### 2.4 采购趋势图表（PROPOSED，内联 SVG）
- 形式：近 6 个月柱状图（推荐，便于对比）或折线/柱线组合；纯 HTML/CSS + 内联 SVG，不引入外部库。建议 6 个月示例 label：`示例 1 月 … 示例 6 月`（或 `M1…M6（示例）`），data 单位示例“万元（DEMO）”。
- 结构：图例（系列圆点 + 文字，如“采购金额（DEMO）”）、Y 轴网格线（`--chart-grid`）、X 轴标签（`--chart-axis`）、柱体使用 `--chart-1`（可带 `--chart-1-soft` 底轨），峰值/强调柱可用 `--chart-1` 实色、其余透明或弱化；图形角部圆角 4px 内。
- 无障碍：图表容器 `role="img"` + `aria-label="示例采购金额趋势图（DEMO 演示数据）"` 或内联 `<title>`/`<desc>`；旁边或下方提供文字摘要（如“示例汇总：近 6 个月示例金额呈平稳上升趋势”）；坐标轴关键点文字需可读；Tooltip 可选，若实现需支持键盘 focus 与触屏点击且不得成为唯一信息源（文本摘要始终保留）。

#### 2.5 模块分布 / 类别占比（PROPOSED）
- 二选一：建议用**横向条形/堆叠条**（比环形更易读且实现简单）；数据示例如“示例类别 A 38%、示例类别 B 27%、示例类别 C 20%、示例类别 D 15%（均为 DEMO）”。
- 每行：类别名 + 进度条（底轨 `--chart-track`，填充 `--chart-1/2/3/4`）+ 百分比（`--font-numeric`）；图例/类别必须以文字呈现，不以颜色单独表意；容器 `role="img"` + `aria-label` 或使用语义列表逐项可读。
- 若 Prototyper 选择环形图：需配中心总数文字、文字图例与 `aria-label`，并控制在 ≤4 个分类以保持清晰。

#### 2.6 我的待办（右侧列表，3–5 条）
- 每条为按钮或可点击列表项（建议 `<button type="button" class="todo-item" data-demo-action="open-todo" data-todo-id="TD-01">` 包在 `<ul role="list">` 内，键盘可聚焦）：左侧优先级/状态 Tag（语义色 + 文字，如“高优先级”/“待处理”/“示例状态”），中间标题（如“示例待办事项 01 · 演示采购需求审批”）+ 来源模块（如“来源：采购需求（DEMO）”），右侧相对时间（如“2 小时前（示例）”）。
- 点击行为：打开右侧 Drawer 展示该待办详情。**建议新增通用详情抽屉 `#demo-detail-drawer`**（复用现有 `.drawer` 样式与 `data-action="open-drawer"` / `data-drawer-target="demo-detail-drawer"` 模式），避免与组件示例 `#demo-drawer` 内容混杂；Prototyper 也可选择复用现有抽屉，但须保证标题/内容语义清晰。抽屉内展示 DEMO 详情字段（标题、来源、时间、状态、说明占位）与“关闭”按钮，底部按钮仅示例 Toast，不提交真实操作。
- 列表区域带“查看全部示例待办（DEMO）”文字链接/按钮（`data-demo-action="view-all-todos"`：Toast 占位或跳转占位视图；不实现真实筛选）。

#### 2.7 快捷入口网格
- 建议 4 个入口（桌面 2×2 或 4 列，窄屏 2 列/1 列）：每项为可点击卡片/按钮（`data-quick-action="..."`，兼具 `data-action="navigate-placeholder"` 或直接复用导航语义），含图标（复用 `#i-*`）+ 名称 + 一行说明（DEMO）。
  - 新建采购需求（示例）→ 切换至 `request` 占位视图并显示示例 Toast（`示例演示：新建采购需求为 UNVERIFIED 占位`）。
  - 供应商准入（示例）→ 切换至 `supplier` 占位视图 + Toast。
  - 发起寻源（示例）→ 切换至 `sourcing` 占位视图 + Toast。
  - 查看采购订单（示例）→ 切换至 `order` 占位视图 + Toast。
- 快捷入口不得触发真实业务；跳转占位视图时同步 active 导航、面包屑（“采购协同 / 采购需求 · 占位”等）与标题，与现有 `data-action="set-view"` / `data-nav-id` 逻辑一致。

#### 2.8 近期业务活动时间线 / 列表（4–5 条）
- 形式：紧凑时间线或列表（`.activity-list`，`<ol>`/`<ul>` 语义列表）；每条含时间（如“12-20 10:30（示例）”）、操作人占位（“演示用户 A/B/C”）、模块 Tag（如“采购需求（DEMO）”）、动作摘要（如“创建了示例采购需求（DEMO）”）；不得使用真实客户、供应商、合同或人员姓名。
- 底部可提供“加载更多示例（DEMO）”按钮（`data-demo-action="load-more-activities"`）：仅 Toast 提示“示例：无更多演示数据”；若不实现，文本说明“仅展示最近 5 条示例活动”即可。

#### 2.9 待处理提醒 / 公告（可选一条紧凑提示条）
- 页面底部或活动卡下方一条 `notice notice-warning` 或 `notice-info`：例如“示例提醒（DEMO）：本页所有数据为演示数据，真实业务请以实际系统为准。”与可选链接“查看说明”（打开示例 Modal/Toast）。
- 保持紧凑，不喧宾夺主。

### 3. 数据模型（统一 DEMO 数据）

- **文件建议**：`prototype/data/dashboard-demo.js`（无构建、无模块依赖，IIFE 挂载到 `window.SRM_DEMO_DATA`；避免污染其他全局变量；不用 `fetch`/`XMLHttpRequest`；可被 `prototype/index.html` 以 `<script src="./data/dashboard-demo.js" defer></script>` 或同步引入）。若后续多页面复用可改名 `prototype/data/demo-data.js`，命名空间保持 `window.SRM_DEMO_DATA`。
- **Schema（建议，字段可扩展但需保持语义稳定）**：
```js
window.SRM_DEMO_DATA = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-21', note: '全部数据为演示用途，不代表真实 SRM 业务' },
  kpis: [
    { id: 'kpi-amount', label: '本月采购金额（DEMO）', value: '¥ 2,456 万', delta: '+12.5%', trend: 'up', trendLabel: '较上月示例', icon: 'i-wallet', spark: [12, 15, 14, 18, 17, 22], demo: true },
    { id: 'kpi-sourcing', label: '进行中寻源项目（DEMO）', value: '18 个', delta: '+3 个', trend: 'up', trendLabel: '示例环比', icon: 'i-search', spark: null, demo: true },
    { id: 'kpi-approvals', label: '待审批事项（DEMO）', value: '7 条', delta: '示例说明', trend: 'flat', trendLabel: '示例趋势', icon: 'i-check-square', spark: null, demo: true },
    { id: 'kpi-delivery', label: '准时交付率（DEMO）', value: '96.4%', delta: '+1.2 pt', trend: 'up', trendLabel: '示例环比', icon: 'i-truck', spark: null, demo: true }
  ],
  trends: {
    title: '采购趋势（DEMO）', unit: '万元（DEMO）',
    labels: ['示例 1 月', '示例 2 月', '示例 3 月', '示例 4 月', '示例 5 月', '示例 6 月'],
    series: [{ name: '采购金额（DEMO）', type: 'bar', colorToken: '--chart-1', values: [320, 410, 385, 470, 520, 596] }],
    summary: '示例汇总：近 6 个月示例采购金额呈平稳上升趋势（DEMO）。', demo: true
  },
  breakdown: {
    title: '模块分布（DEMO）', kind: 'bar',
    items: [
      { label: '示例类别 A', value: 38, colorToken: '--chart-1', demo: true },
      { label: '示例类别 B', value: 27, colorToken: '--chart-2', demo: true },
      { label: '示例类别 C', value: 20, colorToken: '--chart-3', demo: true },
      { label: '示例类别 D', value: 15, colorToken: '--chart-4', demo: true }
    ]
  },
  todos: [
    { id: 'TD-01', title: '示例待办事项 01 · 演示需求审批', module: '采购需求（DEMO）', priority: 'high', priorityLabel: '高优先级', status: 'pending', statusLabel: '待处理', time: '2 小时前（示例）', detail: '示例说明：该待办仅用于演示详情抽屉，不关联真实业务。', demo: true }
  ],
  activities: [
    { id: 'AC-01', time: '12-20 10:30（示例）', actor: '演示用户 A', module: '采购需求（DEMO）', action: '创建了示例采购需求（DEMO）', demo: true }
  ],
  quickActions: [
    { id: 'qa-request', label: '新建采购需求（示例）', desc: '跳转到占位说明', icon: 'i-file-text', action: 'navigate-placeholder', targetNavId: 'request', demo: true }
  ],
  notice: { tone: 'warning', title: '示例提醒（DEMO）', text: '本页全部数据为演示用途，不代表真实 SRM 业务规则；真实业务页面仍为 UNVERIFIED。', demo: true }
});
```
- 数组建议数量：kpis 4；trends.labels 6 且每个 series.values 等长；breakdown.items 3–4；todos 3–5；activities 4–5；quickActions 4；对象内全部带 `demo: true`（或由 `meta.isDemo` 统一渲染 DEMO 徽标，但每个展示块仍需显式 DEMO 字样）。禁止真实企业/供应商/合同/人员姓名与真实业务编号；统一使用“示例/演示”前缀。
- **数据驱动渲染**：Prototyper 在 `app.js` 中读取 `window.SRM_DEMO_DATA` 渲染 `#view-dashboard` 的 KPI/趋势/分布/待办/活动/快捷入口/提醒；HTML 中仅保留加载失败/无 JS 时最小占位说明（无硬编码业务数据散落）。渲染前若数据缺失，显示“DEMO 数据未加载”占位而非报错。
- **可访问性/安全**：渲染时对文本使用 `textContent` 或安全转义，不将未经处理的 HTML 注入 DOM（避免 XSS 面）；所有图标复用内联 `#i-*` symbol。

### 4. 交互与 Hook 契约（供 Prototyper 实现并测试）

- **视图切换**：建议新增 `<div class="view" data-view="dashboard" id="view-dashboard" hidden>`（推荐 `data-view="dashboard"`，语义清晰；若沿用 `data-view="home"` 亦可，但需与现有 `foundation`/`placeholder` 命名保持一致的文档说明）。Sidebar 菜单 `data-nav-id="home"` 的 `data-view-target` 由 `placeholder` 改为 `dashboard`；其余 11 个菜单保持 `data-view-target="placeholder"`。
  - `handleSetView('dashboard', nav)`：高亮 `home` 菜单（`is-active` + `aria-current="page"`），面包屑设为 父级“工作台” / 当前“首页概览”，显示 `#view-dashboard` 并隐藏其他视图；移动端点击后关闭侧栏抽屉（复用现有 `isMobile()` 行为）。
  - 从 dashboard 点击其他旧菜单仍进入 `placeholder`；从占位视图返回设计基础逻辑保持不变；建议在概念上支持返回 dashboard（点击“首页概览”即可）。
- **面包屑更新**：复用 `[data-breadcrumb-parent]` / `[data-breadcrumb-current]`，不要新增第二套面包屑节点；dashboard 视图内标题使用独立元素，不依赖面包屑文本。
- **主操作**：
  - “新建示例”按钮：`data-action="open-modal"` + `data-modal-target="demo-modal"`（复用现有 Modal）或 `data-action="open-drawer"` + `data-drawer-target="demo-detail-drawer"`；建议 `data-demo-action="new-demo"` 便于测试定位。不提交任何数据。
- **KPI 卡片**：`<article class="kpi-card" data-kpi-id="kpi-amount" data-demo="kpi">`；非交互（纯展示）或可选点击触发 Toast；如需读屏友好，数值用 `<strong>`，趋势文字与箭头图标同时呈现（颜色不单独表意）。可选焦点不强制。
- **图表区域**：
  - 趋势卡 `data-widget="trend"`；SVG 容器 `role="img"` + `aria-label`（含“DEMO 演示数据”）+ `<title>/<desc>`；文字摘要节点 `[data-trend-summary]`（始终可见，作为无障碍替代与降级）。
  - 分布卡 `data-widget="breakdown"`；每个条形可用 `<li>` 或 table 语义，label + 百分比文字可直接朗读。
  - 若实现 Tooltip：每个可交互点需 `tabindex="0"` + `role="img"`/`aria-label` 或按钮语义；Tooltip 容器 `role="tooltip"`，Esc/失焦关闭；可省略（不强制）。
- **待办**：列表 `[data-widget="todos"]`（`<ul role="list">`）；每条按钮 `data-demo-action="open-todo"` + `data-todo-id="TD-01"`；点击后调用 `openDrawer('demo-detail-drawer', trigger)`（复用现有 `data-action="open-drawer"` 机制：建议按钮同时带 `data-action="open-drawer"`、`data-drawer-target="demo-detail-drawer"`、`aria-haspopup="dialog"`、`aria-expanded="false"`，或由 Prototyper 在 click 委托中调用既有 `openDrawer`）。抽屉 `#demo-detail-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby][hidden][data-open="false"]`，内容由 `todos[].detail` 渲染；关闭复用 `data-action="close-drawer"`，焦点归还触发按钮。
  - “查看全部示例待办”按钮：`data-demo-action="view-all-todos"` → 仅 Toast 示例提示（不实现真实页面）。
- **快捷入口**：按钮/链接 `data-demo-action="quick-action"` + `data-quick-action="request|supplier|sourcing|order"` + `data-target-nav-id="request"`；点击后定位到对应 `[data-nav-id]` 并复用 `handleSetView('placeholder', nav)` 逻辑（不调用真实 API），随后 `showToast('示例演示：已切换到 <模块> 占位视图（UNVERIFIED）')`；若目标为 `dashboard` 内 Modal 则不切换视图。键盘可聚焦、focus-visible 保持。
- **活动**：列表 `[data-widget="activities"]`；可选按钮 `data-demo-action="load-more-activities"` → Toast “示例：仅展示最近 5 条演示活动”；不请求网络。
- **提醒**：`[data-widget="notice"]` 使用现有 `.notice`（warning/info），语义 `role="note"`。
- **既有行为保持**：Modal、Drawer、Dropdown、Toast、表单校验、Loading/No-result、侧栏折叠/移动抽屉、foundation/placeholder 切换逻辑不得回退；Modal 与 Drawer 互斥逻辑（现有 `openDrawer` 会关闭已开 Modal）保持。

### 5. 视觉细节

- **复用 tokens/foundation**：卡片玻璃表面（`.card`：`--glass-background-strong`、`--glass-border`、`--glass-shadow`、`--glass-highlight`、`--glass-blur-card`）；圆角 12px（大卡片/图表容器）、间距遵循 4px 基准；标题 H1 24–30px、卡片标题 15px 600、KPI 数值 26–30px `--font-numeric` 600/700；辅助文字 `--color-muted` 12px；正文 `--color-text`/`--color-text-strong`。
- **KPI 卡片**：优先复用 `.card` 但建议轻量变体 `.kpi-card`（白色/近白半透明底、细边框、`--shadow-sm`；避免再叠加高 blur 或彩色渐变；图标底可为 `--color-primary-soft` / `--color-success-soft` / `--color-warning-soft` / `--color-neutral-soft` 的低饱和圆角块）。四张卡片保持相同结构，仅图标语义色不同。
- **图表专用色（新增 PROPOSED `--chart-*`，位于 `tokens.css` 第 10 节）**：
  - `--chart-1: #2878ED`（主系列/Primary）
  - `--chart-2: #159B72`（Success）
  - `--chart-3: #E99A39`（Warning）
  - `--chart-4: #64748B`（Neutral）
  - `--chart-1-soft: rgba(40,120,237,.14)`、`--chart-2-soft: rgba(21,155,114,.14)`
  - `--chart-grid: rgba(20,45,73,.08)`、`--chart-axis: #8491A3`、`--chart-track: rgba(20,45,73,.06)`
  - `--chart-trend-up: #0F7A5A`、`--chart-trend-down: #9E2A39`、`--chart-trend-flat: #64748B`、`--chart-tooltip-background: rgba(23,57,87,.92)`
  - 以上仅用于图形/趋势箭头/底轨，文字标签仍使用标准文本与语义文字色；不修改 10 个 BASELINE 品牌色。
- **图标**：复用现有内联 SVG symbol（`#i-home/#i-wallet/#i-search/#i-check-square/#i-truck/#i-file-text/#i-building/#i-receipt/#i-bell/#i-info/#i-alert` 等）；如确需新增简单图标，沿用 24×24、1.75 stroke、round linecap 的 `#i-*` symbol 风格（例如 `#i-trending-up`、`#i-activity`、`#i-arrow-right`、`#i-plus`、`#i-clock`），不引入外部图标库。
- **动效**：仅保留 hover/focus 过渡与克制的进入过渡；不做夸张数字滚动/闪烁动画；遵守 `prefers-reduced-motion`（已有全局降级）。
- **响应式**：≥1280 建议 4 KPI 列 + 两栏主体；≤1080 KPI 2 列、主体 2 列/折行；≤760 全部单列（KPI 1 列），图表与 SVG 宽度 100% 不溢出，表格/长文本可换行；页面级禁止横向滚动。

### 6. 验收标准（Designer 视角）

1. 三视口 `1440×1000` / `1024×900` / `390×844` 页面无横向溢出（`scrollWidth <= clientWidth`），无 console error/warning、无 pageerror，无外部网络请求（仅本地 file:// 资源）。
2. 首页工作台 DEMO 标识清晰：顶部徽标 + 说明条 + 各卡片/列表/图表标题/脚注中至少一处 DEMO 标注；`window.SRM_DEMO_DATA.meta.isDemo === true`；页面不含真实客户/供应商/合同/人员姓名或真实业务编号。
3. 视觉与既有 token/foundation/glass 一致：KPI 4 张卡片齐整、图表/分布/待办/快捷入口/活动/提醒完整且层级清晰，无过度 blur 或花哨渐变，文字对比度足够、表格/图表可读。
4. 交互：点击 `home` 菜单进入 dashboard 且高亮/面包屑正确；点击其他 11 个旧菜单仍进入 UNVERIFIED 占位（不被 dashboard 冒充）；快捷入口跳转占位并 Toast；待办点击打开 Drawer 且焦点管理正常；主操作仅打开示例 Modal/Drawer 或 Toast；返回设计基础正常。
5. 可访问性：图表有 `role="img"` + `aria-label`/文字摘要；待办/活动为语义列表；可交互元素键盘可聚焦、focus-visible 可见；状态不以颜色单独承载（Tag/趋势均带文字）；`prefers-reduced-motion` 生效。
6. 数据驱动：dashboard 内容由 `window.SRM_DEMO_DATA` 渲染，HTML 中无散落的硬编码业务数据；无 JS 时有最小可读占位说明。
7. 既有组件/页面不回退：Modal、Drawer、Dropdown、Toast、表单校验、Loading/No-result、侧栏折叠/移动抽屉、foundation/placeholder 视图切换均保持工作。

### 7. 待决定项 / 风险（非阻塞）

- 视图命名：本方案推荐 `data-view="dashboard"`（`#view-dashboard`）；若 Prototyper 选择 `data-view="home"`，需在实现与测试中统一并更新本文件对应说明。
- 待办详情抽屉：推荐新增通用 `#demo-detail-drawer`（复用 `.drawer` 与 `data-action="open-drawer"` 机制），不复用组件示例 `#demo-drawer` 以避免语义混杂；若复用现有抽屉需保证 `aria-labelledby`/标题内容随待办动态更新并正确复位。
- 图表实现：柱状图推荐纯 SVG/CSS；若 Prototyper 选择折线或环形，需保留文字图例、文字摘要与 `aria-label`，并控制数据点数（≤6）与分类数（≤4）。
- 数据日期与数值均为示例（`asOf: '示例日期 2026-12-21'`），仅作演示，不代表真实统计口径。
- Tooltip 为可选增强，不作为验收硬要求；若实现需满足键盘/触屏可访问并且文本摘要始终可见。
- 本方案不实现交互代码；dashboard 实现、`prototype/data/dashboard-demo.js` 新增与 `app.js` 扩展由 Prototyper 完成，QA 随后独立验收。

## BLOCKED 期间全站 UI/UX 通用页面模式（PROPOSED · 通用规范 · 不含真实 SRM 业务字段）

> **定位与边界（先读）**
> - 真实 SRM 登录接口 `/api/auth/login` 仍为 HTTP 502，Researcher 已确认真实采集 BLOCKED。本节所有内容均为 **PROPOSED 通用设计规范**，不是真实 SRM 页面、字段或流程的证据，**不得标为 VERIFIED**；真实结构、字段、状态、权限与流程待 Researcher 采集后按 `design/PAGE_INVENTORY_TEMPLATE.md` 逐项校准。
> - 旧系统/旧原型只作业务蓝图参考，新 UI 不机械复制旧布局；任何布局/视觉调整不得改变业务含义、权限、状态或流程。在缺少真实证据时，本节只定义**通用页面模式与交互规则**，不定义任何业务语义。
> - 所有示例字段、数据、名称与文案必须使用“示例 / 占位 / DEMO / 演示用户 A”等中性表述；**禁止出现真实企业、供应商、合同、人员姓名、真实业务编号或真实统计口径**。
> - 本节只引用既有 BASELINE / PROPOSED tokens 与 `prototype/` 现有组件/Hooks；不修改 10 个 BASELINE 品牌色数值、Logo 资产条款、Glass/Wave 1/Wave 2 既有条款，不新增真实业务页面、字段或故事。

### 1. 通用结构与层级约定

- **页面壳**：复用 `.app-shell`（240px Sidebar + 主区）/ `.sidebar` / `.app-header`（sticky 60px）/ `.main` / `.content-frame`（max 1440px）；每个视图为一个 `[data-view]` 面板（现有 `foundation`、`dashboard`、`placeholder`），同一时间只显示一个视图，切换由 `app.js` 的 `setView()` / `handleSetView()` 负责。
- **页面标题区**：`.page-head` > `.page-head-copy`（`.eyebrow`、`h1`、`.page-lede`）+ `.page-actions`（主操作在右，窄屏自动换行/堆叠）。页面级说明/状态使用 `.notice`（info / warning / danger）。
- **卡片**：复用 `.card`（玻璃表面、12px 圆角、`--glass-shadow`）、`.card-head`（标题 + 右侧 badge/操作）；卡片间距 16px，区块间距 24px，卡片内边距 20px（≤760px 为 16px）。**避免嵌套多层玻璃/高 blur**；需轻量卡片时优先单层 `.card` 或 `.kpi-card` 轻量变体。
- **排版与间距**：沿用既有字号层级（H1 24–30、卡片标题 15、正文 14、辅助 12、Caption 11）、4px 间距步进（`--space-1..10`）、`--color-text-strong/text/secondary/muted` 文本层级。
- **通用原则**：所有交互控件保留 `:focus-visible`（`--focus-ring` / `--focus-ring-danger` / `--focus-ring-success`）；颜色不单独承载状态（必须配文字/图标/`aria-*`）；所有示例内容显式 DEMO 或“示例”标注；不引入外部库/CDN/字体/API。

### 2. 列表页模式（通用结构）

#### 2.1 结构、层级与间距
1. **页面标题区** `.page-head`：Eyebrow（区段/模式，如 `LIST · PATTERN`）+ H1（中性示例标题）+ 说明（说明本页为通用模式/示例，不代表真实业务）+ 主操作（`.page-actions`，如“新建示例”按钮，仅打开示例 Modal/Drawer 或 Toast）。
2. **状态/DEMO 说明**（如需）：紧凑 `.notice`；若为 DEMO 演示页，需在标题区与数据区均出现 DEMO 标识（参考 `.badge-demo` / `.badge-unverified` / `tag-warning`）。
3. **筛选卡片** `.card`：筛选控件区（参见第 6 节）；与标题区、表格卡片之间间距 16px。
4. **结果工具栏**：左侧结果计数（示例文案“共 -- 条（示例）”，可加 `aria-live="polite"`）+ 已选条件说明；右侧批量操作区（仅在存在批量选择时出现，按钮 `.btn` 次/主操作，破坏性操作使用 `.btn-danger` 并配确认，不贴边拥挤）。
5. **表格卡片** `.card`：可选 `.card-head`（表格标题/列说明/轻量操作）+ `.table-scroll`（`role="region"`、`aria-label`、`tabindex="0"`，`overflow-x:auto`）> `.data-table` + `.table-footer`（`.table-meta` + `.pagination`）。
6. **信息密度**：默认行高舒适（单元格 padding 12px 14px，表头 11px 14px）；不压缩字号低于 12px；如后续真实场景需要紧凑模式，仅通过统一密度 modifier 实现，不在单页硬改间距。
7. **移动端策略**：仅表格容器内部横向滚动（`.table-scroll` + `.data-table` 最小宽度），**页面级严禁横向溢出**；窄屏隐藏次要列需有真实字段证据后才可决定，当前只做容器滚动；分页与批量操作允许换行，操作按钮保持可点。

#### 2.2 状态标签、操作列与列表状态
- **状态标签**：统一 `.tag` + `.tag-dot` + 文字（`tag-success` / `tag-warning` / `tag-info` / `tag-neutral` / `tag-danger`），色彩仅作辅助；示例文字如“成功示例 / 待处理示例 / 中性示例”。真实状态文案与语义映射在采集前不定义。
- **操作列**：`th.is-actions` / `td.is-actions` 右对齐；每行仅保留 1 个首要行操作（`.link-btn` 文本，如“查看示例”），其余收进“更多”下拉菜单（Dropdown，见第 7 节）或删除；图标按钮须有 `aria-label`；破坏性操作使用 `.link-btn` 危险样式或放入确认流，不得单击即执行。
- **列表状态**：仅替换表格卡片内的数据区域（保持标题、筛选区、工具栏位置稳定）：
  - Loading：`.skeleton-table[data-demo="loading"]` 占位，保留表头轮廓，`aria-busy="true"`，不显示伪数据；
  - Empty State：首次无数据，`.empty-state`（标题“暂无示例内容”+ 中性说明 + 可选次要操作）；
  - No-result：已应用筛选但无匹配，`.no-result[data-demo="no-result"]`（“未找到匹配结果（示例）”，提供“重置示例筛选”）；
  - Error/Retry：加载失败使用 `.notice.notice-danger` 或列表内错误占位（通用能力，见第 9 节），提供“重试示例”按钮，不用空态冒充错误。
- **DEMO 列表标注**：卡片标题旁/表格上方展示“DEMO 演示数据”标识，示例记录中含“示例/占位”；不得用真实编号、真实企业名或真实统计数字。

### 3. 详情页模式（通用结构）

- **头部**：返回入口（“返回列表”，`button.link-btn` 或 `.btn.btn-ghost/.btn-secondary`，`data-action="set-view"` / 示例返回逻辑）+ 面包屑（Header 既有 `[data-breadcrumb-parent/current]`）+ Eyebrow + H1 标题 + 状态 `Tag`（文字 + 语义色）；右侧 `.page-actions` 放主操作与次操作，操作名称须表达真实动作（如“编辑示例”“打印示例”），演示中仅 Toast / 打开示例 Modal / Drawer。
- **内容分组**：基本信息使用 `.card` + `.card-head`；字段使用 `dl` 语义或 `.detail-list` / `.detail-row` / `.detail-label` / `.detail-text`（现有 dashboard.css 中详情抽屉已用，可在 foundation 通用化），桌面 2 列 / 窄屏 1 列；分组标题清晰，空值使用 `—` 并注明“示例/占位”，不得臆造字段。
- **关联 Tab / 明细**：仅在存在真实分组证据时增加 Tab；语义使用 `role="tablist"` / `role="tab"` / `aria-selected` / `aria-controls`，键盘左右切换；无证据时用中性占位（“示例分组 A/B”）或省略，不编造真实业务页签。
- **流程时间线 / 操作记录**：语义 `<ol>` 列表，每条含时间占位、操作人占位（“演示用户 A”）、动作摘要（“示例操作 01”）；节点颜色不单独表意，使用文字/图标；无真实数据时不声称真实审批流程或真实权限。
- **只读优先**：详情页默认只读展示；演示操作只触发 Toast/示例 Modal，不写真实数据；破坏性操作需确认（Modal），并明确“示例反馈，不执行真实操作”。
- **移动端**：单列、字段可换行、长文本 `overflow-wrap:anywhere`；内嵌表格用 `.table-scroll`；操作区允许换行，必要时底部操作条（仅在有真实操作需求后实现），不得遮挡内容或超出视口。
- **Drawer 详情 vs 独立详情页**：列表行快速查看、轻量说明、保留列表上下文 → 复用 `.drawer`（现成示例 `#demo-detail-drawer`，由 `data-action="open-drawer"` + `data-drawer-target` 打开）；多分组、长表单、复杂关联与独立深链 → 独立 `[data-view]` 详情页（具体结构待真实采集确认）。组件示例抽屉 `#demo-drawer` 保留给设计基础，不与业务详情混用。

### 4. 表单页模式（通用结构）

- **布局**：按组拆分 `.card`（组标题 `.card-head` + 简短说明）；字段网格 `.form-demo-grid` 桌面 2 列、≤760px 单列；长文本/文本域占整行；独立表单页在 `.content-frame` 内建议限制内容宽度约 880–960px（左对齐或居中），Modal 表单宽度见 `.modal-dialog`（≤520px），Drawer 表单宽度 `--layout-drawer-w`（420px，窄屏 100vw）。
- **字段结构**：标签始终在控件上方（`<label for>`）；必填标记 `.required-mark` 星号（`aria-hidden="true"`）+ 控件 `required`/`aria-required="true"`；帮助文案 `.field-hint` 通过 `aria-describedby` 关联；占位符不是标签；示例标签用“示例名称 * / 示例类型 * / 示例编码 / 补充说明”等中性文案。
- **校验时机**：
  - 初次输入不打断；字段失焦（blur）或提交时校验；已出错字段在输入时实时复核；
  - 提交时校验全部字段，阻止示例提交（`novalidate` + 自定义校验，现有 `app.js` 的 form submit 阻止可复用），聚焦首个错误字段并滚动到可见位置；
  - 长表单错误摘要已作为通用示例实现：form[data-form="demo-validation"] 顶部 `.form-error-summary`（role="alert"）+ `.form-error-link` 可聚焦错误项，失败时汇总并可定位字段、输入修复实时更新/清空，样式见 patterns.css。
- **错误与成功样式**：错误 `.field.is-error`（`--color-danger` 边框）+ `.field-error[role="alert"]`（图标 + 文案，绑定 `data-error-for="<name>"`，控件 `aria-invalid="true"`）；成功 `.field.is-success`（`--color-success` 边框 + `--focus-ring-success`）+ `.field-success`（`data-success-for="<name>"`，`aria-describedby` 关联）；状态不得仅用颜色；保留既有示例 `form[data-form="demo-validation"]` 的 `name`、`data-error-for`、`data-success-for`、`[data-form-submit]`、`[data-form-reset]` 契约。
- **操作位置与键盘顺序**：保存/提交为主按钮（`.btn-primary`），取消为次按钮（`.btn-secondary`）或 Ghost，置于表单底部右侧（`.form-actions` / `.modal-foot` / `.drawer-foot`）；Modal/Drawer 底部固定、主体滚动；DOM 顺序即 Tab 顺序（自上而下、从左到右），禁止正数 `tabindex`；Enter 仅在合理时提交（不在 textarea 内误触），Esc 关闭浮层（不丢失已填内容时应有提示策略，当前原型仅关闭演示）。
- **成功反馈**：字段级用 `.field-success`；表单级/整体提交用表单内 `.notice.notice-success`（PROPOSED 通用状态，可基于既有 success-soft/success-text）或 Toast 简短说明“示例已提交（静态演示，不保存真实数据）”；不写真实数据、不调用真实 API。
- **无障碍**：所有控件有可访问名称；`aria-describedby` 同时关联帮助与错误/成功文案；错误容器 `role="alert"`；成功容器可用 `aria-live="polite"`；保持 `:focus-visible`；禁用态与只读态区分并说明原因。

### 5. 工作台模式（通用规范，参考已实现 Wave 2）

- **结构基线**：已实现 `[data-view="dashboard"]`（`#view-dashboard`，`data-nav-id="home"` → `data-view-target="dashboard"`），由 `window.SRM_DEMO_DATA`（`prototype/data/dashboard-demo.js`）驱动；通用模式：页面标题区（Eyebrow + H1 + DEMO 徽标 + 数据截至占位 + 主操作）→ DEMO 说明条 → KPI 概览（4 张，示例标签/数值/趋势）→ 趋势图（内联 SVG）→ 分布（条形）→ 我的待办（3–5 条）→ 快捷入口 → 近期活动（4–5 条）→ 紧凑提醒。
- **数据与标注**：所有 KPI/趋势/待办/活动/快捷入口/提醒必须 DEMO，统一来自数据模块；每个区块/卡片标题或脚注显式 DEMO；无 JS 保留最小可读占位（`.dashboard-fallback` / `<noscript>`）；真实接入后按 Researcher 证据重新定义指标口径与字段，不得把示例 KPI、示例类别或示例待办当作真实业务规则。
- **图表与无障碍**：内联 SVG/HTML/CSS 纯实现，无外部图表库；图表 `role="img"` + `aria-label`/`aria-labelledby`/`<title>`/`<desc>`，并始终提供可见文字摘要（`[data-trend-summary]`）；柱/条/线使用 `--chart-1..4` 与 `--chart-*` tokens，颜色不单独承载含义；图例与数值文字可读；Tooltip 可选，若实现须键盘/触屏可达；分布用文字标签 + 百分比，控制分类 ≤4。
- **待办 / 活动 / 快捷入口**：待办为语义列表（`ul[role="list"]` + 按钮项），优先级为文字 Tag；点击打开通用 Drawer（`#demo-detail-drawer`）展示示例详情；活动为 `<ol>` 语义列表，时间/操作人/动作均为示例；快捷入口仅跳转到对应 UNVERIFIED 占位视图并 Toast，不执行真实业务；所有演示操作不写数据。
- **布局断点与层级**：≥1280px KPI 4 列 + 主/辅栏（趋势/分布/待办/活动/快捷入口）；≤1080px KPI 2 列、主体 2 列/折行；≤760px 全部单列（KPI 1 列）；KPI 卡片使用轻量玻璃 `.kpi-card`，内容卡片用 `.dashboard-card`/`.card`，避免全部区块重 blur 或花哨渐变；SVG `width:100%`、`viewBox` 防溢出。

### 6. 搜索与筛选模式（通用规范）

- **结构**：筛选卡片 `.card`（现有 `.filter-grid` / `.filter-actions` 可复用）：关键字输入（`input[type="search"]` 或带搜索图标的文本输入，占位“请输入示例关键字”，有可访问 label）→ 2–3 个通用筛选控件（Select / 日期 / 级联等，label 在控件上方）→ 主按钮“查询”（`.btn-primary`）+ 次按钮“重置”（`.btn-secondary` 或 `.btn-ghost`）→ 可选“高级筛选”折叠按钮（`aria-expanded`、`aria-controls`）。
- **已选条件**：应用后的条件以可移除 Tag/Chip 展示（按钮 `aria-label="移除筛选：示例筛选项 A"`），旁有“清空全部”；结果计数区（“共 -- 条（示例）”）与已选条件区位于表格卡片上方，更新时使用 `aria-live="polite"`。
- **时机与清空**：显式“查询”提交（Enter 在关键字输入中触发查询）；若需即时筛选，关键字需防抖（约 250–300ms）且不频繁抖动结果区；重置清空输入/下拉/已选标签并回到初始状态（Loading → 初始结果/Empty）；筛选后无匹配必须进入 **No-result**（`.no-result`），与“初次无数据”的 Empty State 区分。
- **移动端**：筛选区在 ≤760px 折叠为单列或由按钮打开筛选 Drawer/面板；抽屉内保留“查询/重置”按钮、滚动与焦点陷阱；不加页面级横向滚动；已选条件换行显示。
- **无障碍与边界**：每个控件 label 明确关联、键盘可达、focus-visible 可见；下拉/日期控件可用原生控件优先；重置与查询按钮在键盘序列中位于筛选控件之后；**不定义真实筛选字段/选项**，示例只用“示例筛选项 A/B/C”。

### 7. 表格操作模式（通用规范）

- **行操作**：每行 1 个主要操作（`.link-btn` 文本或带 `aria-label` 的图标按钮）+ 可选“更多”菜单；更多操作用 Dropdown（`[data-dropdown]`、`button[data-action="toggle-dropdown"][aria-haspopup="menu"][aria-expanded][aria-controls]`、`#...menu[role="menu"]`、`button[role="menuitem"]`，复用现有 Dropdown 组件与 `app.js` 键盘/外部点击逻辑）；**注意**：`.table-scroll` 的 `overflow-x:auto` 会裁剪其内部绝对定位菜单，后续 Prototyper 需将菜单挂在非裁剪层（如 body 级浮层/固定定位）或改用行内操作，确保菜单可见且不溢出视口。
- **批量选择**：表头复选框（`aria-label="选择当前页全部行"`，支持 `indeterminate` 半选态）+ 行复选框（`aria-label="选择示例行 01"`）；选中后上方出现批量操作栏（“已选择 N 项（示例）” + 批量按钮）；是否跨页保持选择属业务规则，采集前不定义（通用默认：明确显示作用范围）；破坏性批量操作需确认 Modal。不声称任何真实权限。
- **列排序**：可排序表头用 `<button>`（而非可点击 `<th>`），带 `aria-sort="ascending|descending|none"`（置于 `th`）、可见排序箭头/文字提示；状态循环 asc → desc → none；排序只重排当前示例占位行，不改变真实业务规则；不支持排序的列不显示可交互提示。
- **分页**：复用 `.pagination` / `.page-btn`；包含上一页/下一页（`aria-label="上一页/下一页"`，首/尾禁用）、页码（当前页 `aria-current="page"` + `.is-current`）、总数文案“共 -- 条（示例）”，可选每页条数 Select（带 label）；当前实现为静态占位/Toast，Prototyper 补充真实可交互分页时须保持上述 aria 属性与演示数据标注。
- **破坏性操作确认**：不得单击直接执行；使用 Modal（短确认，标题+影响说明+取消/确认，确认按钮建议 `.btn-danger` 或明确的危险主操作，默认焦点置于取消）或 Drawer（复杂确认/需查看上下文）；Esc/遮罩等关闭等同取消；确认后仅展示示例反馈 Toast“示例反馈：演示操作已触发，未修改真实数据”；确认层遵循第 8 节焦点规则。
- **无障碍**：图标按钮必须有 `aria-label`；排序用 `aria-sort`；当前页用 `aria-current="page"`；复选框/菜单有可访问名称与键盘操作；表格用 `<caption>` 或 `aria-label` 描述；禁用原因通过文字/`title` 说明而非仅降低对比度。

### 8. Drawer / Modal / Dropdown 规范（复用现有 PROPOSED 实现）

| 场景 | 推荐容器 | 现有实现 / Hooks |
|---|---|---|
| 侧向复杂详情/多字段表单、保留列表上下文、从行/待办打开 | **Drawer**（右侧） | `#demo-drawer`、`#demo-detail-drawer`；`.drawer` > `.drawer-backdrop` + `.drawer-panel` + `.drawer-head/.drawer-body/.drawer-foot`；`data-action="open-drawer"` + `data-drawer-target="<drawer-id>"`、`data-action="close-drawer"`（`app.js openDrawer/closeDrawer` 支持任意 `.drawer` id） |
| 短表单（≤5 字段）、破坏性操作确认、聚焦单任务 | **Modal**（居中） | `#demo-modal`；`.modal` > `.modal-backdrop` + `.modal-dialog` + `.modal-head/.modal-body/.modal-foot`；`data-action="open-modal"` + `data-modal-target`、`data-action="close-modal"` |
| 菜单/选项/更多操作/单选 | **Dropdown** | `#demo-dropdown`；`[data-dropdown]`、`data-action="toggle-dropdown"`、`[data-dropdown-menu]`、`[data-dropdown-item]`、`.dropdown-menu`/`.dropdown-item` |
| 轻量反馈 | **Toast** | `#toast`，`data-action="show-toast"` + `data-toast-message`，`role="status" aria-live="polite"` |

- **尺寸与定位**：Drawer 宽 `min(var(--layout-drawer-w), 100vw)`（420px），右侧全高，≤760px 100vw、无圆角；Modal `min(520px, 100%)` 居中，`max-height: calc(100dvh - 40px)` 内部滚动；Dropdown 锚定触发器下方，`min-width:220px`（≤760px 200px），`max-width:min(280px, 100vw - 32px)`；所有浮层放在 body 级容器（现有 `#demo-modal`/`#demo-drawer`/`#demo-detail-drawer` 在 `.app-shell` 外），避免被父级 `backdrop-filter`/`transform` 影响定位与裁剪。
- **层级**：`--z-header:20`、`--z-dropdown:15`、`--z-backdrop:30`、`--z-sidebar:40`、`--z-drawer:45`、`--z-modal:50`、`--z-toast:60`；同一时间只保留一个主浮层（现有 `openDrawer` 会关闭已开 Modal/移动侧栏）；不嵌套 Modal/Drawer。
- **焦点与关闭**：Modal/Drawer 打开后焦点进入关闭按钮或首个可聚焦元素（或 `data-autofocus`），Tab 焦点陷阱循环；Esc、遮罩点击、关闭按钮关闭；关闭后焦点返回触发元素；打开期间 `body.is-scroll-locked` 禁止背景滚动；背景内容 `inert`/不可交互；关闭按钮 `aria-label` 明确（“关闭弹窗/关闭抽屉/关闭待办详情”）；多个抽屉使用唯一 id 与 `aria-labelledby`/`aria-describedby`。Dropdown 支持方向键/Home/End/Enter/Space/Esc/点击外部关闭，触发器 `aria-expanded` 同步。
- **轻量毛玻璃复用**：只使用现有 PROPOSED glass tokens——`--glass-background-strong`、`--glass-border`、`--glass-shadow`、`--glass-highlight`、`--glass-blur-card`（14px，Dropdown/卡片）、`--glass-blur`（12px，Modal/Toast）、`--glass-blur-drawer`（13px，Drawer）、`--glass-overlay-background` + `--glass-overlay-blur`（7px，遮罩）、`--glass-fallback-*`（不支持 backdrop-filter 时近实色降级）；保留 `-webkit-backdrop-filter`。不叠加多层高 blur，不新增未登记颜色。
- **移动端**：Drawer 100vw、Modal `padding:12px` 且 `width:min(520px,100%)`、底部操作按钮可换行且不超出视口；Dropdown 不超出视口；Toast 在 ≤760px 固定底部、左右 12px。

### 9. 状态与反馈规范（使用场景区分）

| 状态 | 使用场景 | 现有实现 / Hooks | 规范要点 |
|---|---|---|---|
| **Empty State** | 首次进入、无任何数据（未筛选） | `.empty-state` + `.empty-icon` + 标题/说明/次要操作 | 中性文案“暂无示例内容”；不得伪造记录；与 No-result 区分；动态出现时可 `role="status"` |
| **No-result** | 已应用筛选/搜索但无匹配 | `.empty-state.no-result[data-demo="no-result"]` + 搜索图标 + 重置按钮 | 标题“未找到匹配结果（示例）”；提供“重置示例筛选”；不得声称真实原因；重置清空筛选并返回初始态 |
| **Loading / Skeleton** | 数据加载中 | `.skeleton-table[data-demo="loading"]`、`.skeleton-row`、`.skeleton`；`.loading-inline[data-demo="loading-inline"]` + `.spinner` | 保持布局稳定、只替换数据区；`role="status"` + `aria-label` + `aria-busy="true"`；骨架装饰 `aria-hidden="true"`；`prefers-reduced-motion` 下动画关闭（已验证）；不展示伪数据 |
| **Error / Retry** | 请求失败或加载错误（通用交互示例已实现；真实接入时替换数据源） | `.state-error`（复用 `.notice.notice-danger`，`data-demo="error"`、`role="alert"`）+ `.state-retry-result`（`role="status"`）+ `[data-component-action="retry-demo"]` / `reset-error-demo`；样式见 patterns.css | 显示简洁错误标题与中性说明，不泄露技术细节；提供“重试示例”按钮（`data-component-action="retry-demo"`，静态 Toast + 恢复示例）；全区域错误用 `role="alert"`；不得用空态或 No-result 冒充错误 |
| **Toast** | 轻量、瞬时操作反馈 | `#toast`，`showToast()`，`data-action="show-toast"`，`role="status" aria-live="polite"`，2.4s，`pointer-events:none` | 单行/短句，中性示例文案；不承载字段级错误（用 `.field-error`）；不替代破坏性操作确认；不堆叠多条；移动端底部提示；不阻断操作 |

- 补充：`Alert/Notice`（`.notice.notice-info/.notice-warning/.notice-danger`）用于页面级/区块级持久提示（DEMO 说明、BLOCKED/UNVERIFIED、系统提示）；`Tag` 用于状态/优先级短标签；两者不可与 Toast 混用。所有状态文案均为中性示例，不得借状态组件虚构真实业务数据或业务规则。

### 10. 响应式布局规范（三视口基准）

- **验证视口**：`1440×1000`、`1024×900`、`390×844` 必须无页面级横向溢出（`documentElement.scrollWidth <= clientWidth`）、无 console error/warning、无 pageerror、无外部网络请求；既有断点：`@media (max-width: 1080px)` 与 `@media (max-width: 760px)`；现有布局 tokens：`--layout-sidebar-w:240px`、`--layout-sidebar-collapsed-w:76px`、`--layout-header-h:60px`、`--layout-content-max:1440px`、`--layout-content-pad:28px`（≤1080：20px；≤760：16px）、`--layout-drawer-w:420px`。
- **≥1280px（含 1440 验证）**：Sidebar 240px 固定/可折叠 76px；Header 60px sticky；主内容 padding 28px、内容最大 1440px 居中；KPI 4 列；工作台主辅栏；列表筛选 3–4 列；表格在卡片内按需横向滚动；Modal 520px、Drawer 420px。
- **≤1080px（含 1024 验证）**：Sidebar 转为离屏抽屉（280px / `min(280px,86vw)`，带关闭按钮/遮罩/焦点陷阱，`is-sidebar-open`）；Header padding 20px；主内容 padding 20px；KPI 2 列；主体两栏或折行；KPI/卡片网格保持不溢出；Drawer 420px、Modal ≤520px；筛选/表单可 2 列折行。
- **≤760px（含 390 验证）**：主内容 padding 16px；全部主要区块单列（KPI 1 列、表单 1 列、筛选 1 列、工作台各区块单列）；卡片 padding 16px；Modal padding 12px 居中、宽 `min(520px,100%)`、底部按钮换行；Drawer 100vw、无圆角/左边框、内部滚动；Toast 底部左右 12px；表格仅 `.table-scroll` 内横向滚动；图表 SVG `width:100%`/`viewBox` 不溢出；长文本换行。
- **触控与键盘**：交互控件保持 ≥36px 高度（现有 `--layout-control-h`，小号 30px 仅桌面紧凑场景）；触屏场景建议有效命中区域 ≥44px（通过间距/内边距扩展）；触控设备不可依赖 hover 作为唯一提示（active/focus 同样可辨）；所有可交互元素保留可见 `:focus-visible` 样式，禁止 `outline:none` 无替代；不隐藏键盘焦点；Logo 始终 170×24 原比例不裁切。

### 11. 设计到实现的映射与检查清单

#### 11.1 模式 → 现有实现映射

| 模式/组件 | 现有文件与类 / Hooks | 状态 | 通用能力现状 / 后续建议（不涉及真实业务） |
|---|---|---|---|
| 全局壳 / 导航 / 面包屑 | `prototype/index.html` `.app-shell`、`#sidebar`、`#app-header`、`.breadcrumb`、`[data-breadcrumb-parent/current]`；`prototype/app.js` `setView()` / `handleSetView()`；视图 `data-view="foundation|dashboard|placeholder"`；`data-nav-id`、`data-view-target` | 已有，可复用 | 仅当 Researcher 提供真实结构证据后才新增导航/视图；禁止用 placeholder 冒充完成页 |
| 标题区 / 卡片 / 按钮 / 徽标 / 提示条 | `.page-head`、`.card`、`.card-head`、`.btn`（primary/secondary/ghost/danger/disabled/sm/lg）、`.badge-*`、`.badge-demo`（dashboard.css）、`.notice-*`、`.tag-*` | 已有，可复用 | 提取列表页/详情页公共样式为通用类（如 `.page-toolbar`、`.list-toolbar`），勿重复造轮子 |
| 表单控件与校验 | `.field`、`.input`、`.select`、`.textarea`、`.field-hint/.field-error/.field-success`、`.field.is-error/.is-success`、`.required-mark`、`.form-demo`、`.form-demo-grid`、`.form-actions`；`form[data-form="demo-validation"]`、`name`、`data-error-for`、`data-success-for`、`[data-form-submit]`、`[data-form-reset]`；`app.js` 校验与 submit 阻止 | 已有 DEMO 表单 | 基础校验与错误摘要已实现于 demo-validation（app.js + patterns.css）；后续可按真实页面需要抽象复用校验函数 |
| 列表 / 表格 / 分页 | `.table-scroll`、`.data-table`、`.table-footer`、`.table-meta`、`.pagination`、`.page-btn`、`.is-current`（现为静态占位/Toast） | 已有视觉占位 | 已实现 data-table="component-demo" 的筛选/排序/分页/No-result 交互示例（12 条中性 DEMO，5/页；component-demo.js + patterns.css）；批量选择与行更多菜单为后续通用能力 |
| 搜索 / 筛选 | `.filter-grid`、`.filter-actions`、`.field`、`.select`、`.input`（placeholder 视图示例） | 已有基础 | 已有 pattern-filter 通用筛选示例（关键词/类型/查询/重置/计数 aria-live）；高级筛选折叠、Chips、移动端筛选 Drawer 为后续通用能力 |
| 状态：Empty / No-result / Loading | `.empty-state`、`.empty-icon`、`.no-result`、`.skeleton-table`、`.skeleton-row`、`.skeleton`、`.loading-inline`、`.spinner`、`data-demo="loading|loading-inline|no-result"`；`prefers-reduced-motion` 已降级 | 已有静态展示 | Loading/Skeleton/No-result 静态示例 + Error/Retry 交互示例已实现；通用状态切换 API 可按真实页面需要再抽象 |
| Modal / Drawer / Dropdown / Toast | `#demo-modal`、`#demo-drawer`、`#demo-detail-drawer`、`#demo-dropdown`、`#toast`；`data-action="open-modal/close-modal/open-drawer/close-drawer/toggle-dropdown/show-toast"` + `data-*-target`、`data-toast-message`；`app.js` 焦点陷阱/滚动锁/Esc/外部点击处理 | 已有，可复用 | 保持 hooks 稳定；在不改机制前提下抽通用 overlay 初始化/销毁、抽屉内容渲染函数；注意 `table-scroll` 内下拉定位 |
| 工作台 | `#view-dashboard`、`data-view="dashboard"`、`window.SRM_DEMO_DATA`（`prototype/data/dashboard-demo.js`）、`data-widget="kpis|trend|breakdown|todos|quick-actions|activities|notice"`、`data-demo-action="new-demo|open-todo|quick-action|view-all-todos|load-more-activities"`、`#demo-detail-drawer`、`data-todo-id`、`data-detail-fields`/`data-detail-desc` | 已有 DEMO 演示 | 真实接入时按证据重定指标与数据口径；保留 DEMO 标记与数据驱动渲染，不把示例数据当真实 KPI |
| 响应式与可访问性基础设施 | `foundation.css` 媒体查询 1080/760、`:focus-visible`、`.skip-link`、`.sr-only` 已添加于 patterns.css、`prefers-reduced-motion`、`is-scroll-locked`、`inert` 侧栏 | 已有 | 复用 `.sr-only`、触控命中区域检查、焦点顺序与 aria 回归测试 |

#### 11.2 全站通用检查清单（后续 Prototyper / QA 共用）

- [ ] 仅实现通用页面模式/组件能力；**未新增任何真实 SRM 页面、字段、状态、权限规则或业务故事**；示例数据均为中性“示例/DEMO”。
- [ ] 复用既有类名、hooks、数据模块与 `--color-* / --glass-* / --space-* / --radius-* / --shadow-* / --chart-* / --z-* / --skeleton-* / --focus-ring*` tokens；未新增任意未登记颜色或品牌色改动。
- [ ] 列表/详情/表单/工作台/筛选/表格操作均按本规范覆盖 Loading、Empty、No-result、Error（如适用）；状态区分正确，不用空态/加载态伪造业务数据。
- [ ] 键盘可达、focus-visible 可见、Tab 顺序自然、Modal/Drawer 焦点陷阱与焦点返回、Esc/遮罩关闭、滚动锁正常；图表有文字替代；颜色不单独承载状态；`aria-label` / `aria-describedby` / `aria-invalid` / `role=alert` / `aria-sort` / `aria-current="page"` 按规范使用。
- [ ] 三视口 1440×1000 / 1024×900 / 390×844：无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求；Logo 170×24 原比例；玻璃/图表/骨架动效克制且 reduced-motion 生效。
- [ ] 既有 `foundation` / `dashboard` / `placeholder` 视图、Modal/Drawer/Dropdown/Toast、表单校验、Loading/No-result、侧栏折叠/移动抽屉均无回归；其余 11 个旧菜单仍为 UNVERIFIED 占位，不被冒充真实业务页面。
- [ ] 待 Researcher 解除 502 并完成真实采集后，按 `design/PAGE_INVENTORY_TEMPLATE.md` 补充证据，只有具备 URL/截图/实际观察证据的内容才可标为 `VERIFIED`；本节的通用模式本身不自动成为真实业务结论。

## 正式重构前设计准备总览（PROPOSED · 2026-12-22 · 非真实 SRM 业务验证）

> **性质与边界**：真实 SRM 登录仍 HTTP 502，Researcher 暂停重试；本节是正式重构前的**设计准备与综合索引**，所有内容均为 **PROPOSED** 通用设计规范，不是真实 SRM 业务要求、页面或流程证据，**不得标为 VERIFIED**。不得据此填入未经验证的真实业务字段、指标口径、状态/权限规则或流程节点；所有示例只用“示例/占位/DEMO”。本节不删除、不改写既有品牌资产/10 个 BASELINE 品牌色/证据规则/Glass/Wave 1/Wave 2/BLOCKED 条款，只做引用与补充。
>
> **既有章节速查（去重引用）**：
> - **《设计基础》** = `设计基础与组件规范（Phase 1 · A1/A2 · 2026-12-22）`（§1 排版、§2 间距、§3 圆角/阴影、§4 语义色、§5 布局/响应式、§6 页面框架、§7 基础组件、§8 Hooks、§9 边界）
> - **《Glass》** = `轻量 Glassmorphism 视觉增强`
> - **《Wave 1》** = `Wave 1 基础组件补充`（§2 Drawer、§3 Loading/No-result、§4 表单校验）
> - **《Wave 2》** = `Wave 2 · 首页工作台设计方案`（布局/数据/Hooks/视觉/验收）
> - **《BLOCKED 模式》** = `BLOCKED 期间全站 UI/UX 通用页面模式`（§2 列表、§3 详情、§4 表单、§5 工作台、§6 搜索筛选、§7 表格操作、§8 浮层、§9 状态、§10 响应式、§11 映射与清单）

### A. 全局视觉设计方案（15 项：已有引用 + 补充细则）

1. **品牌色与辅助色**
   - 见 `视觉 Token`、`《设计基础》§4`、`《Wave 2》§5`。
   - 10 个 BASELINE 品牌色数值不得改；语义扩展色（danger/info/neutral 及 soft/text）与图表色 `--chart-*` 仅作 PROPOSED 辅助色，不得替代品牌色。
   - **60-30-10 配色比例（PROPOSED 使用原则）**：约 60% 中性基底（页面 `#F4F6FA`、卡片/表面白、中性边框）；约 30% 深海蓝与深色结构（Sidebar 海军蓝、标题/正文文本层级、深色导航）；约 10% 强调与语义色（Primary 主操作/链接、Focus、Success/Warning/Danger/Info 状态、图表数据色）。页面主强调色控制在低占比，避免整页高饱和。
   - 状态色必须“文字/图标 + 语义色”同时表达，不得仅靠颜色；正文文本只使用 `--color-text* / --color-muted` 等文本 token，不用状态色写长段正文。

2. **字体与字号体系**
   - 见 `《设计基础》§1`（字号层级、行高、字重、字体栈）。
   - 补充：字体栈不加载任何外部字体；中文用 `--font-sans` 首选 Microsoft YaHei/PingFang SC，英文与数字优先 Segoe UI/Bahnschrift（`--font-numeric`，表格/指标启用等宽数字 `font-variant-numeric: tabular-nums`），代码/Token 用 `--font-mono`。不混用超过 2 种正文字体，不做伪粗体/伪斜体。
   - 最大行宽：正文/说明段落约 65–75ch（中文约 36–44 字），提示/辅助文案约 40–48ch；标题可略宽但避免跨屏长行；表格单元格按需截断或换行，不强行压成超长单行。行高与字重按既有层级；数字列右对齐、不换行。

3. **间距体系**
   - 见 `《设计基础》§2`（`--space-1..10`，4px 步进）。
   - 布局级：主内容 padding `28 / 20 / 16px`（由 `--layout-content-pad*` 控制，对应 ≥1081 / ≤1080 / ≤760）；页面标题区下方 16–20px；区块间距 `--layout-section-gap` 24px（大区块 32px）。
   - 组件级：卡片内边距 20px（≤760px 16px）；卡片间距 16px；表单单行字段间距 16px、标签与控件 6px、同组字段行距 16–18px；按钮组间距 8–10px；表格表头 padding 11px 14px、单元格 12px 14px；UI 元素间距只用 4px 步进值，不写孤立魔法数。
   - 密度规则：默认舒适密度；仅数据密集表格/紧凑工具栏可使用紧凑密度（单元格 padding 约 8–12px、行高保持可点击与可读，不压缩字号低于 12px）；同一页面不得混合多套密度；移动端优先保留垂直呼吸与可点击间距。

4. **圆角与阴影体系**
   - 见 `《设计基础》§3`、`《Glass》§1/§2`。
   - 圆角：标签/小控件 XS 4px，控件 SM 6px，小容器/下拉 MD 8px，卡片/弹窗 LG 12px，大容器/抽屉 XL 16px，胶囊 pill；同级组件圆角统一，不随意混用。
   - 阴影选用：静态普通卡片/表格容器用 `--shadow-xs`（或玻璃卡片的 `--glass-shadow`）；轻浮层/吸顶栏参考 `--shadow-sm` 或 Header 专属阴影；Toast/下拉面板用 `--shadow-md`；Modal 用 `--shadow-lg` + 顶部高光；Drawer 用 `--glass-drawer-shadow`；行/单元格/纯文本不使用投影。
   - 已有玻璃表面（Header、`.card`、`.provenance`、Dropdown、Modal、Drawer、Toast）使用 `--glass-shadow` 系列与 `--glass-highlight`；非玻璃/普通视觉上下文使用普通 `--shadow-*`；**不嵌套叠加阴影或玻璃阴影**，避免“卡片套卡片 + 多层投影”。

5. **Sidebar 设计**
   - 见 `《设计基础》§5/§6`、`《Glass》§2`、`《BLOCKED 模式》§10`。
   - 深海军蓝不透明基底（`#142D49` → 顶部微弱 Primary 光晕/深色渐变），仅可加边缘高光/阴影，不做透明毛玻璃；桌面宽 240px、折叠 76px（仅显图标，保留 `MING` 文本占位，不裁剪 Logo）；≤1080px 变 280px 离屏抽屉（`min(280px,86vw)`，带遮罩与关闭按钮）。
   - 分组标题使用 11px 大写/加宽字距辅助色与 `BASELINE`/`PROPOSED` 元信息；菜单项 38px 最小高度、图标 17px + 标签 13px；默认文字 `--color-sidebar-text`，hover 用 `--color-sidebar-hover-bg` + 白字，激活用 `--color-sidebar-active-bg` + 白字 + 左侧 3px Primary 指示条；焦点可见 `2px` 亮蓝 outline；禁用/不可用项降低对比度并保留文字说明。
   - 品牌区：原始 `../assets/ming-logo.svg` 与「明景物联传感」文字组合（侧栏 Logo 等比例 16px 高 + 13px 白字；登录页 Logo 170×24 原比例 + 20px 白字），不裁切/不重绘/不替换；折叠态隐藏图片与文字，改用 `MING` 文本占位而非缩放变形；底部保留采集状态（BLOCKED/UNVERIFIED）与产品/版本占位，nav 区域内部纵向滚动。

6. **Header 设计**
   - 见 `《设计基础》§6`、`《Glass》§2`、`《BLOCKED 模式》§8/§10`。
   - 高 60px、`position: sticky`、z-index 20；半透明玻璃 `--glass-background-strong` + `--glass-blur-header`(16px) + 低透明度边框 + 顶部高光/柔和阴影；下方内容滚过时透出模糊，保证文字可读。
   - 左侧：侧栏折叠/抽屉触发按钮（36×36，`aria-controls`/`aria-expanded`）+ 面包屑（父级 muted、当前页 600 字重、`aria-current="page"`）；右侧：`LOCAL · OFFLINE` 状态胶囊、帮助/消息占位按钮（`aria-label` 清晰，未读点不单靠颜色，带文字/`aria-label`）、分隔线、用户信息占位（头像 + 名称/角色占位，不显示真实账号）。
   - 移动端（≤760px）：隐藏状态胶囊/用户文字/分隔线，保留菜单按钮 + 面包屑 + 图标按钮；不换行溢出；所有按钮 focus-visible 可见。

7. **内容区域布局**
   - 见 `《设计基础》§5/§6`、`《BLOCKED 模式》§10`。
   - 主内容 `.main` 内 `.content-frame` 最大宽度 1440px 居中；padding 28px（≤1080：20px，≤760：16px）；背景使用 `--color-page` + 低透明度固定环境光晕，不用第三方背景图。
   - 页面标题区 `.page-head` 左文案 + 右操作；窄屏自动纵向堆叠且动作按钮可换行；页面标题区下通常留 16–20px 再进入卡片。
   - 栅格：卡片/组件示例桌面 4 列、≤1080 2 列、≤760 1 列；工作台主体主栏约 1.4–1.65fr + 辅栏 1fr（≥1280）；正文/说明不横跨过长；禁止页面级横向滚动，宽表/图表只在自身容器内适配；内容区留白与信息密度保持页面间一致。

8. **卡片与数据展示**
   - 见 `《Wave 2》§2/§5/§6`、`《BLOCKED 模式》§5`。
   - 卡片类型：内容卡片 `.card`（白/玻璃、12px 圆角、20px 内边距）、KPI 卡片 `.kpi-card`（轻量玻璃变体，不叠加多层 blur）、图表/统计卡片 `.dashboard-card`、列表/表格卡片。每张卡片只承载一个主题；标题在 `.card-head`，右侧可放 badge/操作。
   - 数据层级：KPI 标签 12–13px muted + 主数值 26–30px 600/700 `--font-numeric` + 单位小字 + 趋势（文字 + 箭头/语义色，不单靠颜色）+ 可选 sparkline（`aria-hidden`）；每个 KPI 保持相同结构，不要多主数字竞争；数据更新/变化强调不过度动画。
   - 图表：内联 SVG/HTML/CSS 纯实现，无外部图表库；主色 `--chart-1..4`、网格 `--chart-grid`、轴 `--chart-axis`、趋势 `--chart-trend-*`；图表容器 `role="img"` + `aria-label`/`<title>`/`<desc>`，并且始终有可见文字摘要/数据说明；图例带文字，颜色不单独承载含义；控制数据点（趋势 ≤6–12）与分类（≤4）避免拥挤。
   - DEMO 标注：演示页/演示数据在标题区、每个数据卡片/图表/列表或脚注至少显式出现 DEMO/示例；不得把演示指标、示例分类或示例数据呈现为真实统计口径或真实业务规则。卡片内状态切换遵循 BLOCKED §9（Loading/Empty/No-result/Error）。

9. **表格视觉规范**
   - 见 `《设计基础》§7`、`《BLOCKED 模式》§2/§7`、`《BLOCKED 模式》§11` 与 `patterns.css` 的 list-pattern。
   - 表头：背景 `#F7F9FC`、12px/600、默认左对齐、`white-space: nowrap`；操作列表头右对齐；表头与内容由 1px `--color-border` 分隔。
   - 行与对齐：正文 13px/`--color-text-secondary`；单元格 padding 12px 14px（舒适密度，行高约 44–48px）；文本列左对齐、**数字/金额/百分比列右对齐并使用 `--font-numeric` + 等宽数字**、日期/时间保持统一格式左对齐或按列统一对齐、状态列左对齐、操作列右对齐且不换行；空值显示 `—` 并加 `aria-label`/说明（如“无数据示例”）。
   - 分隔与底色：默认不使用重斑马纹，采用 1px 浅分隔线 + 行 hover 轻底色（`#FAFCFF`）；如后续真实密集表确需斑马纹，使用极低对比度交替底色且不削弱分隔与可读性；表头吸顶仅在有真实长表时作为增强。
   - 状态列：统一 `.tag`（文字 + 语义色/圆点），不单靠颜色；状态标签保持单行，过长时换行/缩略但保留可访问文本。操作列：1 个主要文本链接（`.link-btn`）+ “更多”菜单（Dropdown）或少量次要操作，图标按钮必须有 `aria-label`。
   - 列宽与截断：长文本/长名称需设定列宽策略（优先换行或截断 + `title`/可访问完整文本；“数字不截断、金额不折行”）；最小宽度保证可读；窄屏只在 `.table-scroll` 容器内横向滚动（`role="region"` + `aria-label` + `tabindex="0"`），不产生页面级横向溢出。
   - 排序与分页：可排序表头使用 `<button class="sort-btn">` + `aria-sort="ascending|descending|none"` + 可见排序指示，循环升序→降序→无排序；分页使用 `.pagination`/`.page-btn`，当前页 `aria-current="page"` + `.is-current`，上一页/下一页 `aria-label`，总数文案“共 -- 条（示例）”；不定义真实字段/排序规则。

10. **表单视觉规范**
    - 见 `《设计基础》§7`、`《Wave 1》§4`、`《BLOCKED 模式》§4`。
    - 分组：复杂表单按逻辑拆成多个 `.card` 分组（组标题 + 一句说明），避免单卡长表单；字段网格桌面 2 列（仅相关短字段并排），≤760px 单列；文本域/长内容整行；表单页内容宽度约 880–960px，Modal ≤520px，Drawer 420px。
    - 标签与提示：label 位于控件上方 12px/500；必填使用 `.required-mark` 星号（`aria-hidden`）+ `required`/`aria-required="true"`；可选字段可注明“选填”；帮助文案 `.field-hint` 位于控件下方并通过 `aria-describedby` 关联；占位符不替代 label。
    - 校验与反馈：错误态 `.field.is-error` + `.field-error[role="alert"]`（danger 边框/文字 + 图标），成功态 `.field.is-success` + `.field-success`（success 边框/文字），控件同步 `aria-invalid`/`aria-describedby`；长表单顶部可显示 `.form-error-summary`（`role="alert"`，`.form-error-list`/`.form-error-link` 可点击定位字段）并在提交失败后聚焦首个错误；提交中如需异步，按钮应进入 loading/disabled 态（`aria-busy`）但本原型仅静态演示，不发起真实请求。
    - 提交区：`.form-actions` 位于表单底部右侧（主按钮在右、次按钮在左/次位，文字明确“保存示例/提交示例/取消/重置”）；Modal/Drawer 底部固定（`.modal-foot`/`.drawer-foot`）且按钮可换行；保存错误不得清空已填内容；提交成功以字段成功态、顶部成功提示或 Toast 反馈（示例）；键盘顺序按 DOM 顺序、无正数 `tabindex`。

11. **Button / Input / Select / Tag 规范**
    - 见 `《设计基础》§7`、`《BLOCKED 模式》§4/§7`。
    - Button：尺寸 SM 30px / MD 36px / LG 42px，圆角 6px，字号 13px（SM 12 / LG 14）；变体 primary（页面唯一主操作，Primary 底白字）、secondary（白/玻璃底 + 边框）、ghost（透明底文本按钮，轻量操作）、danger（危险/破坏性操作用 Danger 色）；状态包含 hover / active / focus-visible（3px 焦点环）/ disabled（低对比、不可点、无阴影）；可选加载中：保留按钮宽度 + spinner/`aria-busy="true"` + 禁用重复点击（通用能力，待需要时实现）；纯图标按钮用 `.icon-btn` 36×36 且必须有 `aria-label`；每个区域只保留一个主按钮，其他降级为 secondary/ghost/link。
    - Input / Select：默认高 36px（紧凑筛选可用 30px 场景需保证可读与点击）、圆角 6px、边框 `--glass-field-border`/`--color-border-strong`；状态：默认 / placeholder / hover / focus（Primary 边框 + `--focus-ring`）/ error（Danger 边框 + `--focus-ring-danger`）/ success（Success 边框 + `--focus-ring-success`）/ disabled（浅灰底不可点）/ readonly（保留可读但不可编辑，样式需与 disabled 区分）；Select 使用统一右侧箭头与 `appearance:none`；标签、帮助、错误/成功文案关联 `aria-describedby`。触屏窄屏建议输入控件字号 ≥16px 以避免部分移动浏览器聚焦缩放（PROPOSED 待实测）。
    - Tag：11px 字号、4px 圆角、3px 8px 内边距、6px 语义圆点 + 文字；success/warning/info/neutral/danger 仅表达状态语义，不单独用颜色；只读标签不可带按钮交互，若可点击需用 button 语义 + focus-visible；同组标签可换行、不挤压布局。

12. **Modal / Drawer / Dropdown 规范**
    - 见 `《Wave 1》§2`、`《BLOCKED 模式》§8`、`《Glass》§4`。
    - 选择：短确认/破坏性确认/≤5 字段短表单用 Modal（520px 居中）；侧向多字段表单、复杂详情、保留列表上下文用 Drawer（420px 右滑，≤760px 100vw）；菜单/选项/行更多操作用 Dropdown（锚定触发器，宽 220–280px 且受视口约束）。长表单/复杂页面超出 Drawer 承载时使用独立页面；不嵌套 Modal/Drawer。
    - 统一行为：`role="dialog"` + `aria-modal="true"` + `aria-labelledby`/`aria-describedby`；焦点进入首个可交互元素/关闭按钮并陷阱循环；Esc、遮罩点击、关闭按钮关闭；关闭后焦点返回触发元素；打开时锁定 body 滚动；同一时间只保留一个主浮层；层级按既有 `--z-dropdown:15 / --z-header:20 / --z-backdrop:30 / --z-sidebar:40 / --z-drawer:45 / --z-modal:50 / --z-toast:60`；Dropdown 键盘方向键/Home/End/Enter/Space/Esc 与点击外部关闭；注意 `.table-scroll` 内菜单裁剪问题（行更多菜单需挂载到非裁剪层/固定定位）。

13. **Toast / Alert / Empty / Loading 规范**
    - 见 `《Wave 1》§3`、`《BLOCKED 模式》§9` 与已提交的 `patterns.css` 中的 error-retry 实现。
    - 使用边界：Toast `#toast` 仅用于瞬时、非阻断的轻提示（约 2.4s，`role="status"`/`aria-live="polite"`，`pointer-events:none`），不用于字段错误、不替代破坏性确认、不同时堆叠多条；Alert/Notice（`.notice-info/.notice-warning/.notice-danger`）用于持续可见的页面/区块级说明（DEMO、UNVERIFIED、错误重试）；Empty State（首次无数据）、No-result（筛选无匹配）、Loading/Skeleton（加载中）、Error/Retry（失败 + 重试，`.state-error` / `[data-component-action="retry-demo"]`）必须明确区分且只替换数据区；Skeleton/Spinner 在 `prefers-reduced-motion: reduce` 下停止动画；空态/加载态不得伪造业务数据；错误文案不含真实技术细节、提供中性重试入口。

14. **Glassmorphism 使用规范**
    - 见 `《Glass》§1/§2/§3`（Tokens、适用范围、fallback）。
    - 禁止整页玻璃/过度 blur：全页背景与主内容容器不使用高强度 blur；仅 Header（`--glass-blur-header` 18px）、内容卡片/依据条（`--glass-blur-card` 14px）、Dropdown（14px）、Modal 弹窗（`--glass-blur` 12px）、Drawer 面板（`--glass-blur-drawer` 13px）、Toast（12px）与遮罩（`--glass-overlay-blur` 7px）使用；Sidebar 保持不透明深海军蓝，仅叠加微弱光晕/边缘高光/阴影，不做透明玻璃。
    - 读性与性能底线：玻璃表面背景不透明度以 `--glass-background-strong`(0.86)/`--glass-background`(0.72) 为基准，保证正文对比度；不在 `.card` 内再嵌套 `.card` 级 backdrop-filter；避免大面积同时多层 blur；`backdrop-filter` 与 `-webkit-backdrop-filter` 成对输出；`@supports not` 下回退到 `--glass-fallback-background*` 近实色（Toast 回退深蓝实色、遮罩加深）；Dense 表单/表格区域优先清晰层级而非玻璃装饰。

15. **桌面 / 平板 / 移动适配规范**
    - 见 `《设计基础》§5`、`《BLOCKED 模式》§10`、`《Wave 2》§2/§5`。
    - 基准视口：`1440×1000` 桌面、`1024×900` 平板、`390×844` 手机；现有断点 `max-width:1080px`（Sidebar 变抽屉、Header 压缩、padding 20px、KPI/栅格 2 列或折行）与 `max-width:760px`（单列、padding 16px、KPI 1 列、表单单列、Modal 12px 边距、Drawer 100vw、Toast 底部 12px）。
    - 策略：所有列数/主辅栏可在断点处折叠；表格仅容器内横向滚动（`.table-scroll`）；图表 SVG 宽度 100% 不溢出；卡片/面板 `min-width:0` + 文本换行；长操作按钮组换行；触控命中区域有效高度建议 ≥44px（现有控件 36px，可通过间距/内边距扩大）；所有可交互元素保留 `:focus-visible`；禁止页面级横向滚动；固定 Logo 170×24 不裁切。

### B. 页面设计模式（7 类通用模式，基于现有组件，禁止真实业务字段/流程）

> 所有模式均需按 **PROPOSED / DEMO（示例数据）/ UNVERIFIED（真实业务未核验）** 标注；以下只定义结构与通用交互，不定义真实业务语义。每类均遵循第 A 节与 `《BLOCKED 模式》` 的无障碍、状态与响应式底线。

#### B1. 工作台（Dashboard）
- **适用场景**：登录后首页概览、个人/角色工作入口（当前仅 DEMO 演示，真实指标口径待采集确认）。
- **页面结构（区段顺序）**：页面标题区（Eyebrow + H1 + 说明 + DEMO 徽标/示例日期 + 主操作）→ DEMO/状态说明条 → KPI 概览（4 张）→ 趋势图 + 分布 → 我的待办 + 快捷入口 → 近期活动 → 紧凑提醒。详见 `《Wave 2》§2–§4`。
- **核心组件复用**：`.page-head`、`.notice`、`.kpi-grid/.kpi-card`、`.dashboard-grid/.dashboard-card`、`.trend-chart`（内联 SVG）、`.breakdown-list`、`.todo-list`、`.quick-grid`、`.activity-list`、`data-widget`、`data-demo-action`、`#demo-detail-drawer`、`window.SRM_DEMO_DATA`。
- **关键状态**：Loading（KPI/图表/列表骨架）、Empty（首次无待办/无活动）、No-result（筛选无匹配）、Error/Retry（数据加载失败占位）、Disabled（无权限操作仅占位），数据缺失使用 `.dashboard-fallback`/`<noscript>` 可读说明；所有数据/指标标 DEMO；真实接入后按证据重定指标口径与刷新规则。
- **响应式**：≥1280 KPI 4 列 + 主辅栏；≤1080 KPI 2 列、主体 2 列/折行；≤760 全部单列（KPI 1 列）；图表/svg `width:100%` 不溢出。
- **无障碍要点**：语义列表（待办/活动）、按钮可键盘聚焦、图表 `role="img"` + `aria-label`/文字摘要、数据变更 `aria-live`（若实现）、状态颜色不单独承载含义、focus-visible 可见。
- **标注要求**：顶部 DEMO 徽标 + 说明条 + 每张 KPI/图表/列表标题 DEMO；真实数据接入前不得删除 DEMO 标识或宣称真实业务结果。

#### B2. 列表页
- **适用场景**：通用数据集合展示、筛选、排序、分页与行操作（参考已有 `data-component="list-pattern"` 与 `window.SRM_COMPONENT_DEMO_DATA`）。
- **页面结构（区段顺序）**：标题区（Eyebrow/H1/说明/主操作）→ DEMO/状态说明（如需）→ 筛选卡片（关键字 + 条件 + 查询/重置，高级筛选可折叠）→ 结果工具栏（结果计数/已选条件 Chips/批量操作区）→ 表格卡片（标题 + `.table-scroll` + `.data-table` + `.pagination`/`.table-footer`）→ 说明脚注。详见 `《BLOCKED 模式》§2/§6/§7`。
- **核心组件复用**：`.page-head`、`.card`、`.pattern-filter`/`.pattern-filter-grid`、`.list-toolbar`、`.table-scroll/.data-table`、`.sort-btn`/`aria-sort`、`.pagination/.page-btn`、`.tag`、`.dropdown`（行更多操作，注意裁剪）、`.empty-state/.pattern-no-result`、`.skeleton-table`、`.state-error`、`.link-btn`。
- **关键状态**：Loading（表格骨架，保留表头/工具栏）、Empty State（首次无数据）、No-result（筛选无匹配 + 重置）、Error/Retry（错误提示 + 重试）、Disabled（按钮禁用需有原因/说明）、Readonly（只读行不提供编辑入口）；状态只替换数据区，不伪造记录。
- **响应式**：筛选 3–4 列 → 2 列 → 1 列；工具栏可换行；表格容器内横向滚动，不页面溢出；分页/批量操作在窄屏换行；触控/键盘均可用。
- **无障碍要点**：表格 `caption`/`aria-label`；排序按钮 `aria-sort`；分页 `aria-current="page"` 与上一页/下一页 `aria-label`；批量复选框可访问名称；行操作按钮语义与 `aria-label`；结果计数 `aria-live="polite"`；focus-visible。
- **标注要求**：演示数据必须用 DEMO/示例（记录编号如 `DEMO-001`、示例类型/状态），真实字段、排序规则、分页规则待采集。

#### B3. 详情页
- **适用场景**：单条记录完整信息查看、轻量编辑入口、流程/操作记录展示。
- **页面结构（区段顺序）**：返回入口 + 面包屑 → 标题区（Eyebrow/H1/状态 Tag/主操作与次操作）→ 基本信息分组卡片（2 列 → 1 列）→ 关联 Tab/明细（仅在真实证据后增加）→ 流程时间线/操作记录 → 底部返回列表/相关说明。详见 `《BLOCKED 模式》§3`。
- **核心组件复用**：`.page-head`、`.card/.card-head`、`.detail-list/.detail-row/.detail-label/.detail-text`（由详情抽屉 CSS 通用化）、`.tag`、`.timeline/activity-list` 语义列表、`.btn/.link-btn`、`.drawer`（快速查看）/ `[data-view]` 独立详情页。
- **关键状态**：Loading（分组骨架）、Empty（无关联记录）、No-result（关联筛选无匹配）、Error/Retry（详情加载失败 + 重试）、Disabled（无操作权限/不可用按钮仅占位，不声称真实权限）、Readonly（只读默认）；演示操作只触发 Toast/示例 Modal/Drawer，不写真实数据。
- **响应式**：桌面 2 列字段分组，≤760px 单列；长文本换行；内嵌表格 `.table-scroll`；操作区可换行；Drawer 详情 420px → 100vw。
- **无障碍要点**：语义标题层级；字段 `dl/dt/dd` 或 `.detail-label` 关联文本；时间线 `<ol>`；按钮明确文本；状态 Tag 带文字；focus-visible；Drawer 焦点陷阱与返回。
- **标注要求**：Demo 字段、示例值、演示用户/时间统一标注；真实详情结构、字段与状态待证据确认。

#### B4. 新增 / 编辑表单页
- **适用场景**：通用数据创建与修改（模态、抽屉或独立页面承载）；与 `《BLOCKED 模式》§4`、`《Wave 1》§4` 一致。
- **页面结构（区段顺序）**：标题区（新增/编辑语义 + 说明 + 返回取消）→ 表单分组卡片（组标题 + 描述 + 字段网格）→ 底部操作区（取消/重置 + 主提交）→ 提交结果反馈/错误摘要在表单顶部。编辑模式可增加只读标识/创建信息占位（如“示例创建信息”，不定义真实字段）。
- **核心组件复用**：`.form-demo`、`.form-demo-grid`、`.field/.input/.select/.textarea`、`.required-mark`、`.field-hint/.field-error/.field-success`、`.form-error-summary/.form-error-list/.form-error-link`、`.form-actions`、`.notice`、`.btn`；`data-form="demo-validation"` 风格的 `name`/`data-error-for`/`data-success-for`/提交与重置 hooks；Modal `.modal-dialog` / Drawer `.drawer` / 独立视图。
- **新增 vs 编辑通用差异**：
  - 新增：空值/默认值起始；主按钮语义“创建示例”；帮助文案强调必填规则；提交成功后示意关闭浮层/返回并 Toast 示例，不写真实数据。
  - 编辑：加载既有数据（用 Loading/Skeleton 占位），回填字段并保留只读标识（如编号/创建信息占位），记录原始值用于取消/离开确认；主按钮语义“保存示例”；取消/返回时若有未保存变更（dirty）应二次确认（通用模式，当前原型不要求存储/持久化）；删除/停用属于独立破坏性操作，不在编辑表单内直接执行，须先确认。
- **关键状态**：Loading（编辑数据加载）、Empty（无数据占位）、Error/Retry（加载失败可重试/提交失败保留已填内容并显示错误摘要）、Disabled（字段不可编辑/按钮禁用需有原因）、Readonly（只读字段与禁用视觉区分）；校验错误聚焦首个无效字段；演示提交只显示示例反馈。
- **响应式**：桌面 2 列（相关短字段）→ ≤760px 单列；Modal 520px、Drawer 420px、独立页约 880–960px；底部操作条固定/可换行；键盘 Tab 顺序与 DOM 一致。
- **无障碍要点**：`<label for>`；`required`/`aria-required`；`aria-describedby` 关联帮助与错误/成功；`aria-invalid`；`role="alert"` 错误摘要与错误文本；focus-visible；提交/取消按钮可聚焦；成功反馈 `aria-live="polite"`（如实现）。
- **标注要求**：标签/占位/选项均为“示例/占位/DEMO”；不得填写真实字段与真实值。

#### B5. 数据统计页（新增通用模式）
- **适用场景**：面向通用指标的概览/分析页（当前仅 DEMO 演示，不指定真实统计口径、指标名称或计算公式）。
- **页面结构（区段顺序）**：
  1. 页面标题区（Eyebrow/H1/说明 + DEMO 徽标 + 数据截至示例日期）。
  2. 时间范围 / 筛选占位区（示例控件：时间范围 Select/日期占位、示例分组维度 Select、查询/重置；控件标签如“示例时间范围”“示例分组维度”，不定义真实字段或口径）。
  3. KPI 区（4 张 `.kpi-card`，标签/数值/趋势 + 可选 sparkline，均带 DEMO）。
  4. 趋势图区（内联 SVG 柱/折线，图例、坐标、`role="img"` + `aria-label` + 可见文字摘要同步更新 `[data-trend-summary]`）。
  5. 分布/构成区（横向条形或 ≤4 分类环形，配文字图例与百分比）。
  6. 明细表（可排序/分页的 `.data-table`，可复用 B2 列表能力，数字右对齐）。
  7. 页脚操作占位（“导出示例”“刷新示例”按钮：仅 Toast 静态演示，不触发下载/请求）与说明脚注。
- **核心组件复用**：`.page-head`、`.card`、`.kpi-grid/.kpi-card`、`.trend-chart`、`.breakdown-list`、`.table-scroll/.data-table`、`.sort-btn/.pagination`、`.badge-demo`、`.notice`、`.pattern-filter`、`--chart-*` tokens、`data-widget` 风格挂载点。
- **关键状态**：Loading（KPI/图表/表格各自骨架，不闪烁）；Empty（无数据时的中性空态，不伪造曲线）；No-result（筛选条件下无数据 + 重置）；Error/Retry（图表/明细加载失败用 `.state-error` + 重试示例）；Disabled（导出/刷新在无数据或无权限时禁用并说明原因，不声称真实权限）；Readonly（图表/表格纯展示）。
- **响应式**：≥1280 KPI 4 列、图表与分布可并排；≤1080 KPI 2 列、图表/分布折行；≤760 全部单列；表格容器内滚动；SVG `width:100%` + `viewBox`，触屏点按/悬停提示可选且需键盘可达；禁止页面级横向滚动。
- **无障碍要点**：图表 `role="img"` + `aria-label`/`<title>`/`<desc>` + 可见文字摘要/数据摘要；不依赖颜色区分系列（文字图例/图案/标签）；表格 `caption`/`aria-sort`/`aria-current`；时间范围/筛选控件 label 关联；更新数据后通过 `aria-live="polite"` 通知摘要变化（如实现）；focus-visible。
- **标注要求**：标题区、KPI、图表、分布、明细表和脚注均显式 DEMO/示例；时间范围与指标口径为占位，不得宣称真实统计结果；真实页面上线前需 Researcher 提供口径与字段证据并回填校准。

#### B6. 审批与待办页（新增通用模式）
- **适用场景**：待办事项列表查看、单条/批量处理入口、只读详情（不定义真实审批流程、节点名称、通过/驳回等业务语义）。
- **页面结构（区段顺序）**：
  1. 标题区（Eyebrow/H1/说明 + DEMO 徽标 + 计数占位“共 -- 条示例待办”）。
  2. 筛选/切换占位（优先级/状态 Select 或 Tabs 仅用“全部示例/示例状态 A”等中性项，不定义真实状态体系）。
  3. 主区域：≥1280 可双栏（左侧待办列表 + 右侧只读详情/摘要面板）或列表 + 右侧 Drawer；≤1080/≤760 使用列表 + Drawer（`#demo-detail-drawer` 模式），避免窄屏强行分栏。
  4. 待办列表：语义 `<ul>`，每项显示优先级/状态 Tag（文字 + 语义色）、标题示例、来源模块占位（如“示例模块 A”）、时间占位；可包含行复选框（批量）；点击打开只读详情 Drawer。
  5. 批量/单项操作区：仅出现中性占位动作按钮（如“示例操作 A”“示例操作 B”），不预设真实业务动作；执行前弹确认 Modal/Drawer（说明静态演示，不修改真实数据），确认后 Toast 示例反馈；无真实权限依据，不声称“可审批/已授权”。
  6. 详情（只读）：标题、状态/优先级 Tag、来源/时间/说明等示例字段（`.detail-list`/`.detail-row`），操作日志用示例时间线；无真实数据。
- **核心组件复用**：`.page-head`、`.notice`、`.card`、`.pattern-filter`（可选筛选）、`.todo-list/.todo-item` 风格按钮列表、`.tag`、`.btn/.btn-danger`（确认）、`.drawer`/`#demo-detail-drawer`、`.modal`（确认）、`.toast`、`.state-error`、`.skeleton-table`、`.empty-state/.no-result`、`.form-error-summary` 不需要用于只读详情。
- **关键状态**：Loading（列表骨架/详情加载占位）；Empty（首次无待办的中性空态）；No-result（筛选无匹配 + 重置）；Error/Retry（加载失败 + 重试示例）；Disabled（未选择批量项时批量操作 disabled；无权限操作仅占位并说明，不声称真实权限）；Readonly（详情默认只读，不直接编辑业务字段）；确认中/处理中按钮可禁用并显示示例 loading（通用能力，按需实现）。
- **响应式**：≥1280 双栏或列表 + Drawer；≤1080 收为单列 + Drawer；≤760 单列、Drawer 100vw、批量操作栏换行、列表项不溢出；触控目标与 focus-visible 保持。
- **无障碍要点**：列表语义 `<ul>`/`<li>`、每项操作按钮/可点击区域语义化（button）、Tag 文字 + 语义色不单靠颜色、批量复选框 `aria-label`/全选半选态、确认 Modal/Drawer 焦点陷阱/Esc/返回焦点、Toast `role="status"`；键盘可完成选择与查看详情。
- **标注要求**：标题、列表计数、Tag、详情与操作按钮均标 DEMO/示例；真实审批节点、状态名、权限、操作语义与流程待 Researcher 采集确认，当前不得定义或暗示。

#### B7. 复杂业务操作页（新增通用模式）
- **适用场景**：需要分步/分组录入、影响范围确认、二次确认、审核摘要或较长流程的通用复杂操作（不定义真实业务流程或步骤名称）。
- **页面结构（区段顺序）**：
  1. 标题区（Eyebrow/H1/说明 + DEMO/UNVERIFIED 标注 + 返回/取消入口）。
  2. 步骤/分组导航（若分步：仅用中性“示例步骤 1/2/3”或分组标题，`aria-current="step"`；不定义真实流程节点；若不分步则用分组卡片顺序）。
  3. 表单/配置分组（`.card` + `.form-demo-grid`，字段规则见 B4/第 A-10 项）。
  4. 影响范围/只读审核摘要（`.card` + `.detail-list`/`.detail-row` 或 `.notice`，展示“示例：将处理 2 项示例内容”类中性摘要，不声称真实业务影响）。
  5. 二次确认（Modal 短确认或 Drawer 详情确认：取消 + 确认危险/主操作，默认焦点置于取消，说明静态演示不写真实数据）。
  6. 结果/进度反馈（提交后 Toast 或 `.notice` 结果卡片：示例成功/失败状态、返回入口、重试/重新填写入口；不发起网络请求）。
- **核心组件复用**：`.page-head`、`.card`、`.form-demo/.form-demo-grid/.field`、`.form-error-summary`、`.detail-list/.detail-row`、`.notice`（info/warning/danger）、`.modal/.drawer` 确认、`.toast`、`.btn`（primary/secondary/ghost/danger）、`.state-error`；表单校验 hooks 复用 B4。
- **关键状态**：Loading/处理中（按钮禁用 + spinner/`aria-busy` 示例）；Empty（无关联项可操作时的只读空态说明）；No-result（选择/筛选无匹配）；Error/Retry（校验失败显示错误摘要并聚焦首个错误字段；确认/处理失败保留已填内容与草稿提示，提供重试）；Disabled（不满足前置条件时按钮禁用并显示原因文案；readonly 只读摘要不可编辑）；Readonly（审核摘要只读）；取消/返回时若有未保存更改（dirty）给出确认提示（通用模式；当前原型不做真实存储/草稿持久化，草稿仅以示例文案/Toast 表示）。
- **响应式**：≤760px 全部单列，步骤导航纵向/可换行，表单 1 列，确认 Modal ≤520px（padding 12px）或 Drawer 100vw；底部操作区可换行；长文本换行；表格滚动在容器内。
- **无障碍要点**：每步标题有语义层级、步骤状态有文字 + `aria-current="step"`；错误摘要 `role="alert"` 链接到字段；提交按钮 loading 时 `aria-busy`/禁用避免重复点击；Modal/Drawer 焦点陷阱/Esc/焦点返回；成功/失败结果使用 `role="status"`/`aria-live`；键盘可完成全部流程；focus-visible。
- **标注要求**：全程 DEMO/示例（字段、选项、摘要、确认文案、结果反馈）；不定义真实审批/发布/结算等业务规则或名称；真实流程与权限待证据确认。

### C. UI/UX 设计原则（问题 → 设计原则 → 预期效果）

> 以下“预期效果”均为设计目标与验证方向，**不声称已验证业务收益或真实 SRM 效果**；需后续通过可用性/QA 实测验证。

| # | 问题 | 设计原则 | 预期效果（设计目标，待验证） |
|---|---|---|---|
| 1 | 页面信息密度过高 | 渐进披露 + 留白优先：默认只显示核心信息，次要字段/高级选项折叠或放入详情；保持 4px 间距体系与清晰卡片分组；每屏/每区块聚焦一个主任务，避免多主按钮与装饰堆叠 | 降低首屏认知负荷，用户更快定位关键数据与下一步操作 |
| 2 | 菜单层级复杂 | 保持信息架构扁平可控（建议 ≤3 级），按用户心智分组（真实分组待采集），用清晰分组标题/图标/当前态/面包屑；Sidebar 可折叠、移动端抽屉化，搜索/快捷入口辅助直达；不新增未验证菜单 | 缩短寻找入口路径，降低迷航；当前仅规范视觉与交互容器，不定义真实菜单结构 |
| 3 | 搜索条件布局混乱 | 筛选区组件化：label 在控件上方、相关控件分组、主操作“查询”唯一、重置次位；高级筛选折叠并显示已选条件 Chips；移动端折叠为单列/抽屉；结果计数与 No-result 重置联动 | 用户能预测筛选行为、快速识别当前生效条件并一键恢复 |
| 4 | 表格可读性差 | 明确表头层级与分隔；文本左对齐、数字右对齐 + 等宽数字、操作列右对齐；统一行高/内边距与状态标签；长文本可控截断/换行；窄屏容器内滚动；合理分页与排序指示 | 提升横向比较与扫读效率，减少误读列与错行 |
| 5 | 操作按钮不统一 | 建立统一 Button 体系（primary/secondary/ghost/danger/disabled + sm/md/lg + loading/icon 规则）；每区域最多一个主按钮；动作标签用明确动词（示例/占位语义）；所有按钮保持 hover/active/focus-visible/disabled 一致；危险操作独立确认 | 用户可预期主要/次要/危险操作位置与后果，降低误操作概率 |
| 6 | 表单字段过多缺少分组 | 按任务分组（卡片/步骤）、2 列→1 列、必填标记/帮助文案/错误与成功状态统一；错误摘要 + 定位首个错误字段 + 保留已填内容；渐进披露非必要字段；统一底部操作区与 Tab 顺序 | 降低填写负担与出错率；错误更易定位和恢复 |
| 7 | 弹窗操作体验差 | 按复杂度选容器（短确认/短表单 Modal；侧向长表单/复杂详情 Drawer；长流程独立页）；统一焦点陷阱/返回/Esc/遮罩关闭/滚动锁/尺寸与层级；标题与说明简短明确、动作主次清晰；禁止嵌套弹窗；不滥用弹窗 | 降低上下文丢失与误关闭，操作路径更可预期 |
| 8 | 页面缺乏明确视觉层级 | 建立“页面标题 → 区块标题 → 卡片标题 → 字段/正文 → 辅助信息”的排版/间距/对比层级；主操作唯一且醒目；玻璃与装饰克制，留白优先；同页卡片统一圆角/阴影/内边距 | 视线自然按层级扫描，重要信息与主操作第一时间被识别 |
| 9 | 状态信息不够醒目 | 状态标签统一“文字 + 语义色 + 圆点/图标”，不单靠颜色；页面级状态用 Notice，瞬时反馈用 Toast，列表内用状态列/空态/无结果/错误重试；状态变化通过 `aria-live`/`role="status"` 通知（按需）；状态词表待真实证据 | 用户快速识别当前状态与下一步，减少“为什么没数据/没反应”的困惑 |
| 10 | 移动端适配不足 | 断点优先：≥1280 多列、≤1080 两列/抽屉侧栏、≤760 单列；表格容器内滚动、图表 SVG 自适应、浮层 100vw/≤520px 不溢出；触控目标足够大、保留 focus-visible、不依赖 hover；禁止页面级横向溢出 | 小屏可完整完成关键任务，无横向滚动/遮挡/截断困扰 |

**补充通用原则（精炼）**：一致性（组件/间距/文案结构复用）、可见性（当前状态/位置/选择清晰可见）、反馈（操作后即时、恰当的 Toast/内联/加载反馈）、容错（防止误操作、可撤销/可返回、保留输入、错误可恢复）、渐进披露（复杂内容分层展开）、可访问性（语义、键盘、对比度、focus-visible、减少动效）、性能（无外部依赖、克制 blur/动效、离线轻量）。

### D. 后续逐页重构方法与真实功能映射方法（通用流程，不涉及真实页面内容）

#### D.1 逐页重构流程（顺序执行，不得跳步）
1. **Researcher 真实功能清单（含证据）**：在登录恢复后逐页只读采集，记录 URL/路由、截图、可见菜单/字段/按钮/状态/弹窗/跳转与实际观察；所有条目带证据来源，写入 `design/PAGE_INVENTORY_TEMPLATE.md` 及配套采集记录；无证据项保持 `UNVERIFIED`。
2. **PM 审核**：核对证据完整性/真实性/范围，确认哪些页面/功能/字段可进入设计实现，区分已证实与待确认；未采集前维持 BLOCKED_PREPARATION，不启动真实页面制作。
3. **需求映射矩阵**：逐页建立“旧功能 ↔ 新入口/新交互 ↔ 权限/状态/跳转”映射（见 D.2 模板），确保功能无遗漏、无擅自增删改业务含义；差异逐条注明理由与待确认项。
4. **选择页面模式**：按 B 节 7 类模式选择容器（工作台/列表/详情/新增编辑/统计/审批待办/复杂操作），必要时组合（如列表 + Drawer 详情），并在设计中引用对应通用组件与 hook。
5. **UI 设计（PROPOSED）**：基于 A 节视觉规范与现有 tokens/组件输出像素/交互规范，标注状态、响应式、无障碍与 DEMO/UNVERIFIED；真实字段须来自映射矩阵。
6. **Prototyper 实现**：复用既有 `prototype/styles`、`prototype/app.js` hooks 与数据模块；新增页面使用通用能力，不引入外部库/CDN/API；本地离线可运行。
7. **QA 逐项验收**：按映射矩阵与 A/B 节检查项逐条验收（功能/字段/权限/状态/跳转无遗漏，三视口无溢出、无 console/pageerror、无外部请求、键盘/aria/reduced-motion 正常），记录证据与缺陷。
8. **替换 DEMO/占位并标记 VERIFIED**：仅当真实采集证据齐备、映射获 PM 确认、实现与验收通过后，将对应部分从 DEMO/占位替换为真实内容，并在 `PAGE_INVENTORY_TEMPLATE.md` 标记 `VERIFIED`（附证据）；未达条件继续保留 UNVERIFIED/PROPOSED/DEMO。

#### D.2 单页映射模板（每页一份，字段必填；无证据填 `UNVERIFIED/TBD`）

> 页面级完整交付记录模板（原系统证据、功能清单、UX 问题、新页面设计方案、新旧功能对照、原型截图、交互测试、QA 验收、证据等级）见 [design/PAGE_INVENTORY_TEMPLATE.md](./PAGE_INVENTORY_TEMPLATE.md) §9“页面级交付模板（R3 / R5 逐页重构使用）”；仅在有真实证据并建立映射后按页填写，禁止提前填写虚构业务内容。

| 映射项 | 旧系统/旧原型记录（来源证据） | 新 UI 入口与交互（PROPOSED/实现后填写） | 差异说明（保留/优化/待确认） | 验证状态 |
|---|---|---|---|---|
| 菜单路径 / 入口 | 旧菜单一级/二级/三级与路径（TBD） | 新 Sidebar/快捷入口/面包屑对应位置 | 不减少功能入口；可优化层级与命名待确认 | UNVERIFIED |
| 路由 / URL / 跳转 | 旧路由/查询串/默认跳转（TBD） | 新视图/页面 key/返回路径 | 参数含义不得改变 | UNVERIFIED |
| 查询与筛选字段 | 字段 label/控件类型/选项/默认值（TBD） | 新筛选控件/布局/重置逻辑 | 字段不遗漏；选项语义不变 | UNVERIFIED |
| 表格列与展示格式 | 列名/顺序/格式/对齐/状态列（TBD） | 新表格列配置/对齐/截断/排序分页 | 数字/状态格式不改变含义 | UNVERIFIED |
| 详情字段与分组 | 详情字段/只读或可编辑/分组（TBD） | 新详情页或 Drawer 分组/字段 | 字段与只读规则以证据为准 | UNVERIFIED |
| 按钮与业务操作 | 全部按钮名称/位置/主次/可用条件（TBD） | 新 Button 语义/位置/确认与反馈 | 操作必须全覆盖；可优化交互；不能改变业务含义 | UNVERIFIED |
| 弹窗 / 二次确认 | 旧弹窗内容/触发/关闭方式（TBD） | 新 Modal/Drawer/Dropdown 选择与文案 | 风险操作确认不得弱化 | UNVERIFIED |
| 权限与可见性 | 角色/可见或禁用规则（若采集到） | 新入口显示/禁用策略（仅占位，待证据） | 不声称真实权限、不做无依据推测 | UNVERIFIED |
| 状态 / 文案 / 提示 | 状态名称/语义/颜色或图标/空态/错误（TBD） | 新 Tag/Notice/Toast/Empty/Loading/Error 文案 | 状态含义不得改变；文字清晰可见 | UNVERIFIED |
| 跳转与返回 | 操作后去向/返回方式（TBD） | 新路由/视图切换/返回焦点 | 不丢失上下文与用户输入 | UNVERIFIED |

- 规则：**功能不得遗漏**；交互布局与控件可优化，但**不得改变业务含义、权限、状态、流程**；差异需写明理由并交 PM/owner 确认；每个字段/状态/按钮必须有证据来源；无证据项保持 `UNVERIFIED/TBD`。

#### D.3 复用现有组件、Hooks 与数据模块
- **样式**：优先复用 `prototype/styles/tokens.css`（仅既有 BASELINE 品牌色 + PROPOSED `--glass-*`/`--skeleton-*`/`--chart-*`/`--space-*`/`--radius-*`/`--shadow-*`/`--focus-ring*`/`--z-*`/`--layout-*`）、`foundation.css`、`dashboard.css`、`patterns.css`、`app.css`；页面专属样式放独立 `prototype/styles/pages/<page-key>.css`（仅按需，不复制基础组件样式、不改品牌 token）。
- **脚本与 Hooks**：复用 `prototype/app.js` 既有 `data-view`、`data-nav`、`data-action`、`data-demo-action`、`data-component-*`、`data-widget`、`data-form`、`data-error-for`、`data-success-for`、`data-demo` 与 `is-*` 状态类；继续使用 `.drawer`/`data-drawer-target` 机制支持多抽屉；不重复造 Modal/Drawer/Dropdown/Toast/表单校验/列表模式。
- **数据模块**：`prototype/data/dashboard-demo.js`（`window.SRM_DEMO_DATA`）与 `prototype/data/component-demo.js`（`window.SRM_COMPONENT_DEMO_DATA`）继续作为 DEMO 演示数据来源；真实页面数据接入时需新增经证实的数据契约与接口/字段映射，不在 DEMO 文件中塞入真实或臆测业务字段。
- **页面目录建议（后续，不要求现在创建）**：单入口当前维持 `prototype/index.html`；当真实多功能页面增多时，可按 `prototype/pages/<page-key>/index.html` 或 `prototype/pages/<page-key>.js` + `prototype/styles/pages/<page-key>.css` 组织，共享 tokens/foundation/patterns 与 `app.js` 通用模块；每个页面在映射矩阵中登记 page-key 与证据状态。未获 PM 批准前不新增真实业务页面/路由。

#### D.4 遗留与风险
- 真实系统仍 502/BLOCKED，所有真实业务规则/字段/流程/权限均未验证；本总览仅设计准备，不能当作真实 SRM 交付或验收结论。
- A/B 节新增的通用细则（如移动端输入字号 ≥16px、触控 44px、加载中按钮等）为 PROPOSED 建议，落地时需实测可读性/可用性并记录调整。
- 7 类页面模式需 Prototyper 以通用组件和纯 DEMO 数据先行验证；真实页面制作须待 D.1 第 1–2 步完成并获 PM 批准。
- 不修改任何既有品牌资产、10 个 BASELINE 品牌色、证据规则、Glass/Wave 1/Wave 2/BLOCKED 条款；后续修订以追加 PROPOSED 说明或独立章节进行。

## 真实功能映射矩阵（R3 索引）

- 真实系统 46 个叶子页面的逐页功能映射、全局总览、新 UI 信息架构建议、设计差异/待 owner 确认清单与未验证清单，见 [design/FUNCTION_MAPPING_MATRIX.md](./FUNCTION_MAPPING_MATRIX.md)（R3 · V2 增量更新，已并入 Researcher 第二轮只读补采证据：详情 20/20、新增/配置弹窗 35 页 + 1 配置抽屉、更多菜单 11/11、筛选下拉选项 36 页；新 UI 均为 PROPOSED，未验证项标 UNVERIFIED/TBD）。
- 该矩阵是本文件 B 节页面模式与页面级交付（`design/PAGE_INVENTORY_TEMPLATE.md` §9）的真实证据输入；在 owner 确认 §1.4 待确认项之前，不因该矩阵修改本文件既有品牌/BASELINE/Glass/Wave 1/Wave 2/BLOCKED/设计准备条款。

## R4 · 全站 UI/UX 基线校准最终候选方案（OWNER CONFIRMED 2026-12-22 · 基线生效；原候选内容保留追溯）

> **状态**：OWNER CONFIRMED 2026-12-22。Owner 已正式确认 R4 最终基线并批准进入 R5（Batch 1：工作台 + 消息中心）。下方原“FINAL CANDIDATE”候选描述与 D-01~D-18 候选决策表**原样保留供追溯**；owner 明确决策与“其余 D 按 R4 候选方案执行”见下方“Owner 确认记录”，冲突时以 Owner 确认记录为准。
> **依据**：Researcher R2 V2 真实证据（`FUNCTION_INVENTORY.md`、`MENU_TREE.md`、115 张截图、`raw/v2/`、`raw-notes.md`、`STATUS.md`）+ R3 映射矩阵 `design/FUNCTION_MAPPING_MATRIX.md`（提交 `2ecbf91`）+ 本文件既有 BASELINE/PROPOSED 规范。未验证项保持 `UNVERIFIED`；本方案不声称已实现代码或已完成真实页面重构；不抄录真实业务数据值。

#### Owner 确认记录（2026-12-22）

Owner 在 R4→R5 gate 中正式确认 R4 最终基线并批准进入 R5（Batch 1 范围：`dashboard-index` + `message-index` + 必要 P0 通用组件与真实 46 页导航壳）。确认决策如下（其余 D 项按 R4 候选方案执行；UNVERIFIED 的业务行为/权限/提交反馈/编辑回填/文件上传不得编造或标 VERIFIED）：

| 编号 | Owner 明确决策（2026-12-22 确认） |
|---|---|
| **D-11** | 真实首页按采集到的真实结构重构（`/dashboard/index`：欢迎卡 + 11 快捷入口 + 最新公告 + 7 业务模块卡片 + 未读铃铛角标）；现有 Wave 2 KPI/趋势/分布/待办/活动等 DEMO 保留在**独立设计演示区**（`design-demo` 视图 / 设计系统演示入口），**不作为真实业务首页**。 |
| **D-12** | 使用真实系统 **46 个叶子页面**及对应菜单层级/路由替换旧原型 12 个占位菜单；**4 个规划中模块（合同管理、仓储执行、质量管理、财务协同）不创建业务页面或路由**（仅在首页模块卡片显示「规划中」）。 |
| **D-01** | 查询操作统一采用「查询」「重置」文案，不改变查询功能。 |
| **D-02** | 移除顶部多页签栏，使用 Sidebar 当前态、面包屑和返回导航。 |
| **D-14** | 保留已采集权限标识；其他角色权限未验证前，不臆测权限规则、不擅自隐藏入口。 |
| **D-18** | 新 UI 正确渲染「停用/启用」，修复新原型显示问题，不声称修复旧系统。 |
| **其余 D** | D-03~D-10、D-13、D-15~D-17 按 R4 候选方案执行；最终候选中的未验证项保持 `UNVERIFIED/TBD`；本地原型继续标注 DEMO 数据，不调用真实 API、不执行真实写入。 |

- 原候选表 D-01~D-18 保留候选描述与“待 owner 确认”表述（历史追溯）；本记录确认后，对应候选方案作为 R5 基线执行，但**新 UI 仍为 PROPOSED 设计交付（代码未实现）**，不代表真实业务规则已验证。

### 1. 候选方案状态与变化摘要

- **状态约定**：`FINAL CANDIDATE`（本章节，待 owner 确认）→ owner 确认前仍按 `PROPOSED` 执行；`VERIFIED` 仅用于真实证据（不用于新 UI 设计）；`UNVERIFIED` 保持未验证；`TBD` 待确认/待补采。
- **相对既有 PROPOSED 基线的变化摘要**：

| 类别 | 内容 |
|---|---|
| **保留** | 10 个 BASELINE 品牌色数值与原始 MING Logo 资产（170×24 不裁切/不重绘/不替换）；深海蓝 Sidebar；既有 BASELINE/PROPOSED 排版、间距、圆角/阴影、语义色、Glass tokens 与 fallback、状态/空态/加载/Error-Retry/表单错误摘要、list-pattern 筛选表格分页骨架、Drawer/Modal/Dropdown/Toast、可访问性与 reduced-motion 基础；设计基础独立视图 `data-view="foundation"`。 |
| **校准** | 信息架构校准为真实 **46 页 / 7 顶级分组 / 1 二级目录「日志管理」**；Sidebar 视觉子分组/折叠候选；筛选区布局与按钮文案统一候选；表格密度/对齐/ID 列/宽表/树形/空态/分页候选；详情容器按 20/20 证据校准（18 只读 Drawer + 2 只读弹窗 + 2 个多 Tab）；新增表单按 35 页证据给出容器选择规则；行内「更多」11/11 逐项保留；状态语义色候选映射；权限策略候选；首页按真实证据重构（D-11）。 |
| **新增** | R5 通用组件能力：TreeTable、WideTable、Multi-tab Drawer、Readonly Modal、Detail Descriptions、Wide Form Modal/Drawer、文件/内嵌表格行编辑辅助、Searchable Select（长列表）、三层面包屑、Header 消息铃铛角标、首页 Welcome 卡/模块状态卡/公告卡/快捷入口（真实版）、Pagination 变体、Status Tag 语义映射、D-18 模板文本显示缺陷的新 UI 正常渲染预期。 |
| **退役** | 旧原型 12 个占位菜单（首页概览、我的待办、供应商管理、采购需求、寻源项目、采购订单、合同管理、交付协同、质量管理、对账结算、组织与权限、基础数据）在 R5 替换为真实 46 页菜单；Wave 2 `#view-dashboard` 的 DEMO 内容（KPI/趋势/分布/待办/活动/提醒）不作为真实首页（移出业务导航，仅可保留在设计系统演示区或退役，D-11）；4 个规划中模块不进入导航/路由/页面；真实业务页面不沿用旧原型叙事/DEMO 内容。 |

### 2. 真实信息架构与导航基线（D-02 / D-03 / D-11 / D-12 / D-13）

#### 2.1 真实 46 页 IA（与 `MENU_TREE.md` 完全一致，不增删入口）
- **顶级分组（7）**：工作台、消息中心、系统管理、基础档案、供应商管理、采购需求、战略寻源；**二级目录（1）**：系统管理 › 日志管理；**叶子页面（46）**。
- **规划中 4 模块（合同管理、仓储执行、质量管理、财务协同）不进入 Sidebar、不创建路由/页面**，仅在首页「业务模块」卡片以「规划中」状态展示（见 §2.6）。
- **分组与页面（路由 · 权限标识，完整对照 `MENU_TREE.md`）**：
  - **工作台（1）**：首页（`/dashboard/index` · 权限空）
  - **消息中心（1）**：我的消息（`/message/index` · 权限空）
  - **系统管理（12）**：用户管理（`/system/user` · `system:user:list`）、角色管理（`/system/role` · `system:role:list`）、菜单管理（`/system/menu` · `system:menu:list`）、部门管理（`/system/dept` · `system:dept:list`）、岗位管理（`/system/post` · `system:post:list`）、字典管理（`/system/dict` · `system:dict:list`）、参数设置（`/system/config` · `system:config:list`）、通知公告（`/system/notice` · `system:notice:list`）、操作日志（`/system/log/operlog` · `system:operlog:list`）、登录日志（`/system/log/loginlog` · `system:logininfor:list`）、文件管理（`/system/file` · `system:file:list`）、编码规则（`/system/coderule` · `system:coderule:list`）
  - **基础档案（12）**：公司管理（`/base/company` · `base:company:list`）、工厂管理（`/base/factory` · `base:factory:list`）、仓库档案（`/base/warehouse` · `base:warehouse:list`）、物料档案（`/base/material` · `base:material:list`）、采购品类（`/base/category` · `base:category:list`）、采购组（`/base/group` · `base:group:list`）、计量单位（`/base/unit` · `base:unit:list`）、税率管理（`/base/tax-rate` · `base:taxRate:list`）、付款条件（`/base/payment-term` · `base:paymentTerm:list`）、交货条件（`/base/delivery-term` · `base:deliveryTerm:list`）、项目档案（`/base/project` · `base:project:list`）、价格库（`/base/price` · `base:price:list`）
  - **供应商管理（10）**：供应商档案（`/supplier/profile` · `sup:supplier:list`）、供应商联系人（`/supplier/contact` · `sup:contact:list`）、供应商资质（`/supplier/qualification` · `sup:qualification:list`）、准入申请（`/supplier/admission` · `sup:admission:list`）、合作关系（`/supplier/cooperation` · `sup:cooperation:list`）、分类分级（`/supplier/classify` · `sup:classify:list`）、绩效评价（`/supplier/evaluation` · `sup:evaluation:list`）、风险管理（`/supplier/risk` · `sup:risk:list`）、退出管理（`/supplier/exit` · `sup:exit:list`）、门户变更审核（`/supplier/portalChange` · `sup:portal-change:list`）
  - **采购需求（3）**：需求申请（`/procurement/req` · `prc:req:list`）、需求分配（`/procurement/pool` · `prc:req:pool`）、采购订单（`/procurement/po` · `prc:po:list`）
  - **战略寻源（7）**：寻源项目（`/sourcing/project` · `src:project:list`）、采购组织（`/sourcing/org` · `src:org:list`）、寻源执行（`/sourcing/execution` · `src:project:query`）、寻源审批待办（`/sourcing/task/todo` · `src:project:query`）、寻源审批已办（`/sourcing/task/done` · `src:project:query`）、评审规则配置（`/sourcing/rule` · `src:rule:list`）、寻源方式配置（`/sourcing/method` · `src:method:list`）
- Page Key 沿用 R3 矩阵（由路由 kebab-case 生成，如 `system-log-operlog`、`supplier-portal-change`、`sourcing-task-todo`）；路由/权限与 `MENU_TREE.md` 完全一致，46 页无遗漏。

#### 2.2 旧原型占位菜单退役与设计基础视图处置（D-12）
- R5 真实页面阶段：旧原型 12 个占位菜单（首页概览/我的待办/供应商管理/采购需求/寻源项目/采购订单/合同管理/交付协同/质量管理/对账结算/组织与权限/基础数据）全部退役，由 §2.1 真实 46 页菜单替换；不保留「交付协同/对账结算/组织与权限/基础数据/我的待办/合同管理/质量管理」等不存在的页面或冲突命名。
- 现有设计基础展示页（`data-view="foundation"`，设计基础/组件规范）保留为**设计系统独立视图**（不占业务 Sidebar 入口；可通过独立「设计系统」分组或开发入口访问），不与真实业务页面混淆；Wave 2 `#view-dashboard` 处置见 §2.6。
- R5 增量实现期间：已实现的真实页使用真实视图/页面；尚未实现的真实菜单项以明确标注「尚未重构（UNVERIFIED）」的真实名称/路由/面包屑占位呈现，不冒充已完成页面，不复用旧原型 DEMO 数据/叙事。

#### 2.3 Sidebar 分组/折叠候选（D-03，待 owner 确认）
- 保留 7 个顶级分组及 46 个入口的名称与数量；支持手风琴/可折叠分组、当前页高亮（`is-active` + `aria-current="page"`）、键盘可达、移动端抽屉（280px 离屏，关闭按钮/遮罩/焦点陷阱）；折叠态保持 76px 图标轨道（沿用既有规范，品牌 Logo 折叠态用文本占位不裁切）。
- 视觉子分组**候选建议**（不增删入口、不改页面名称，仅分组标题）：
  - 系统管理：`用户与权限`（用户管理、角色管理、菜单管理、部门管理、岗位管理）／`系统配置`（字典管理、参数设置、通知公告、文件管理、编码规则）／`日志管理`（操作日志、登录日志，保留二级目录）。
  - 基础档案：`组织与仓储`（公司管理、工厂管理、仓库档案）／`物料与品类`（物料档案、采购品类、采购组、计量单位）／`规则与档案`（税率管理、付款条件、交货条件、项目档案、价格库）。
  - 战略寻源：`寻源项目`／`执行与审批`（寻源执行、寻源审批待办、寻源审批已办）／`寻源配置`（采购组织、评审规则配置、寻源方式配置）。
  - 以上仅为视觉分组候选；若 owner 希望保持平铺分组，R5 可按原 7 分组直接平铺，不影响入口。

#### 2.4 日志管理二级目录与面包屑（D-13）
- 候选建议：保留「系统管理 › 日志管理」二级目录；Header 面包屑为三级「系统管理 / 日志管理 / 操作日志」与「系统管理 / 日志管理 / 登录日志」；路由保持 `/system/log/operlog`、`/system/log/loginlog`（不改为 `/log/*`，旧系统直接 `/log/operlog` 为 404）。

#### 2.5 顶部多页签栏候选（D-02，待 owner 确认）
- **候选建议：R5 移除顶部多页签栏**（不实现旧系统的已打开页面标签栏），以「Sidebar 分组当前态 + Header 面包屑 + 页面级返回/浏览器返回 + 抽屉保留上下文」承载导航。
- 理由：真实系统 46 页且模块层级较深；新 UI 以列表 + Drawer 为主、移动端占比高；多页签会引入额外状态管理与移动端适配成本。响应式行为：无多页签时 Header 仅保留菜单按钮 + 面包屑 + 消息铃铛/帮助/用户占位（按既有 Header 规范压缩）。
- 如 owner 希望保留多页签：候选备选为桌面端可选「最近访问」下拉或精简页签条（仅保留 1–2 个最近页面 + 关闭），需另行确认与设计，不默认启用。

#### 2.6 首页工作台候选（D-11 / D-15，待 owner 确认）
- 真实首页（`/dashboard/index`）按证据结构实现（R5）：
  1. **欢迎卡**：按时间变化的问候语 + 部门 + 上次登录时间（只读；真实数据接入前以占位/DEMO 标识，不编造）。
  2. **快捷入口（11 个，全部保留）**：供应商档案、采购需求、寻源项目、用户管理、角色管理、部门管理、菜单管理、字典管理、参数设置、通知公告、文件管理。候选路由映射（同名菜单对应；旧系统点击目标未验证，R5 联调时确认）：供应商档案→`/supplier/profile`；采购需求→`/procurement/req`；寻源项目→`/sourcing/project`；用户管理→`/system/user`；角色管理→`/system/role`；部门管理→`/system/dept`；菜单管理→`/system/menu`；字典管理→`/system/dict`；参数设置→`/system/config`；通知公告→`/system/notice`；文件管理→`/system/file`。
  3. **最新公告**：公告卡片（类型标签「通知/公告」+ 标题 + 日期），可见条数与详情/查看全部入口行为待补采（UNVERIFIED）；数据来自通知公告模块。
  4. **业务模块卡片（7）**：已上线 3 个——供应商管理（10 个功能页）、采购需求（3 个功能页）、战略寻源（7 个功能页），卡片可进入对应模块（点击行为待验证）；规划中 4 个——合同管理（领域设计已完成）、仓储执行（待排期）、质量管理（待排期）、财务协同（待排期），仅显示「规划中」状态、**不可导航/不创建路由**（建议禁用点击并标注状态，待 owner 确认）。
  5. **Header 消息铃铛 + 未读角标**（观察值 12 为数据示例，不写死；接入消息数据前以占位表示）。
- 现有 Wave 2 `#view-dashboard`（KPI/趋势/分布/待办/活动/提醒，DATA=`window.SRM_DEMO_DATA`）**不是真实首页证据**；候选处置：将其移出真实业务工作台导航，仅作为**设计系统演示区**（`foundation` 视图内的 DEMO 组件演示）保留或退役，不得在真实首页展示 DEMO 指标/待办/活动；真实首页在 R5 按本证据结构实现。

### 3. 全局视觉系统校准（对照真实页面密度/复杂度）

#### 3.1 保留项
- 10 个 BASELINE 品牌色数值不变（`Brand Navy #142D49`、`Navy Hover #203E61`、`Primary #2878ED`、`Page Background #F4F6FA`、`Surface #FFFFFF`、`Text #24344A`、`Muted #8491A3`、`Border #E9EDF3`、`Success #159B72`、`Warning #E99A39`）；原始 MING Logo 170×24 不裁切/不重绘/不替换；深海军蓝 Sidebar（不透明）；既有 Glass tokens/fallback、排版、间距 4px 步进、圆角/阴影、焦点环、reduced-motion 规范沿用（如需变更另标候选校准）。

#### 3.2 表格（真实：44 列表页 / 132 筛选字段 / 410 列 / 16 列宽表 / 树形表 / 240 行菜单 / 12 页 0 行 / 8 页无分页器）
- **密度（候选）**：默认舒适密度（表头 11px 14px、单元格 12px 14px、行高约 44–48px）；仅 16 列宽表与 240 行菜单可启用紧凑密度（单元格 8px 12px、字号 ≥12px），不全局压缩；默认无重斑马纹，1px 行分隔 + 轻 hover（`#FAFCFF`）。
- **对齐（候选，D-07）**：文本左对齐；数值/金额/数量列右对齐 + 等宽数字（`--font-numeric`）；状态列左对齐（Tag）；操作列右对齐并固定末尾；**ID 列保留**（候选：弱化为 muted 等宽显示，不删除列；是否展示由 owner 确认）。
- **宽表（寻源方式配置 16 列）**：仅在 `.table-scroll` 容器内横向滚动（`role="region"` + `aria-label` + `tabindex="0"`），禁止页面级横向溢出；候选增强：表头/操作列 sticky（固定列）与滚动阴影提示，待 QA/owner 确认。
- **树形表（菜单管理 240 行；部门管理 10 行；采购品类 8 行）**：保留树形缩进与展开/收起；采购品类保留「展开全部/收起全部」；菜单管理 240 行（目录/菜单/按钮节点 + 权限标识列）候选：默认仅展开至一级/二级、提供可选快速搜索/折叠（D-08 待 owner 确认）、表头 sticky / 必要时虚拟滚动；不改变树数据与权限标识列；不新增分页（8 页无分页器保持无分页）。
- **0 行空态（D-09）**：12 个 0 行页面保留旧原文案（10 页「暂无数据」、价格库「暂无价格」+「新增价格」、寻源审批待办「当前没有分配给我或可认领的审批任务」），统一为空态组件视觉；不得替换为示例假数据；筛选无结果用 `.no-result`。
- **分页（D-08）**：有分页页面保留总数、`10条/页`、页码、上一页/下一页、前往页（`aria-current="page"`、`aria-label`）；8 页无分页器保持无分页；Loading/Skeleton、Error/Retry 复用既有组件；旧系统未采集列排序交互，R5 **不默认新增列排序**（后续可选增强待 owner 确认）。

#### 3.3 筛选区（真实：132 字段；32 页「搜索」/7 页「查询」；36 页下拉选项；5 页无筛选）
- **布局（D-01）**：筛选卡片 `.pattern-filter-grid`，label 在控件上方；输入 `.input`、下拉 `.select`、日期按证据；桌面 3/2 列、≤760px 单列；5 个无筛选页面保持无筛选表单（菜单/部门/岗位/寻源审批待办/已办）；门户变更审核仅「查询」无「重置」——候选保留单按钮或统一补齐（待 owner 确认）。
- **按钮文案（D-01 候选）**：筛选主按钮统一「查询」（`.btn-primary`），次按钮「重置」（`.btn-secondary`）；查询语义不变；旧「搜索/查询」文案差异仅视觉统一，待 owner 确认。
- **选项（D-17）**：36 页下拉选项按 V2 §3c 原样保留（不改名/不新增/不删减选项）；供应商 91 项、价格库物料 41 项使用**可搜索 Select**候选（支持输入筛选；长列表以数据源加载，不写死、不抄录名称）；需求申请「变更状态」下拉 0 项（空）候选：保留字段但禁用并提示「暂无可选项」，待 owner 确认；字典管理/参数设置/文件管理/编码规则为纯文本输入，不改为下拉。
- 可选增强（候选，待确认）：高级筛选折叠、已选条件 Chips、移动端筛选抽屉/面板；旧系统未见这些交互，默认不强制。

#### 3.4 详情（真实：20/20 已采集——18 只读 Drawer + 2 只读弹窗；多 Tab：供应商档案 7、需求分配 3）
- 默认只读右侧 Drawer：宽 420px（≤760px 100vw）、圆角/玻璃沿用 `.drawer`；头部固定（标题 + 关闭按钮 `aria-label`）、body 滚动、Esc/遮罩关闭、焦点陷阱与返回。
- 宽详情候选（D-06）：多 Tab 详情（供应商档案 7 Tab、需求分配 3 Tab）使用宽 Drawer（候选 560–640px）并采用 `role="tablist"`/`role="tab"`/`aria-selected` + 左右方向键切 Tab；操作日志详情字段较多（模块/业务类型/方法/请求方式/操作人/IP/URL/状态/时间/请求参数/返回结果/错误信息）用宽 Drawer 或宽 Modal（候选 560–640px，长文本换行/滚动）；寻源项目/寻源审批已办等字段较多的详情用 480–560px Drawer；参数设置「参数值」为短只读文本 → 只读 Modal（候选 420px）。
- 字段分组使用通用 Detail Descriptions（`.detail-list/.detail-row/.detail-label/.detail-text` 提升为通用）；只读详情不显示编辑按钮；供应商档案 Tab 内旧系统可见「新增银行账户」「新增开票信息」按钮（未点击，弹窗 UNVERIFIED）——候选：改为只读（不展示写入按钮）或保留但禁用，待 owner 确认。

#### 3.5 表单（真实：35 页新增/配置弹窗 + 1 配置抽屉；字段 3–16 个；5 个弹窗含内嵌表格）
- **容器候选规则（D-16，待 owner 确认）**：
  - **短表单**（字段 ≤5 且无内嵌表格）→ Modal ≤520px（例：字典管理 3、参数设置 4、通知公告 4、退出管理 4、交货条件 5、岗位管理 5、采购组织 5、准入申请 5）。
  - **中等表单**（6–10 字段或 1 个内嵌表格）→ 宽 Modal（候选 720–880px）或 Drawer（候选 560–640px）（例：采购品类 6、税率管理 6、角色管理 6、绩效评价 6+5 列表格、风险管理 6、项目档案 7、合作关系 7、部门管理 7、采购订单 7+9 列表格、工厂管理 8、评审规则 8+6 列表格、编码规则 8、采购组 9、计量单位 9、仓库档案 9、付款条件 9+「添加阶段」、供应商资质 9+upload、菜单管理 9、公司管理 10、分类分级 10、供应商联系人 10）。
  - **长表单/多组**（>10 字段或多表格）→ 宽 Drawer（候选 640–760px）或独立页（例：用户管理 11、物料档案 12、寻源项目 12+8 列表格、价格库 13、供应商档案 16）。需求申请「新增采购需求」（5 字段 + 12 列需求明细表）→ 宽 Drawer 或独立页，不使用窄 Modal。绩效评价「评价维度配置」→ 配置抽屉（Drawer 560–640px，含内嵌小表与行内编辑按钮）。
- **内容与校验（沿用既有规范）**：字段 label 在上、必填 `*`（`.required-mark` + `required`/`aria-required`）、控件按证据（input/select/number/radio/textarea/date/switch/upload/other）、分组按证据保留；底部按钮保留「取消/确定（保存/创建）」及行编辑按钮（添加明细、增加明细、添加阶段、上传附件、选择需求、增加维度、移除/删除）；表单顶部错误摘要 `.form-error-summary` + `role="alert"`、聚焦首个错误字段；Modal/Drawer 焦点陷阱/Esc/遮罩/滚动锁沿用；提交校验/成功失败反馈/编辑回填仍 UNVERIFIED，不定义未采集字段、不执行真实写入。

#### 3.6 行内操作 / 更多（D-04 / D-18）
- 11/11「更多」菜单项已采集：基础档案 10 页（采购品类、公司管理、交货条件、工厂管理、采购组、付款条件、项目档案、税率管理、计量单位、仓库档案）：`停用/启用（按行状态）`、`删除`；需求申请：`变更`、`关闭`、`取消`。R5 逐项保留，不新增/删减菜单项；删除、停用/启用、变更、关闭、取消等写入或破坏性操作需 Modal 二次确认 + 示例反馈（不执行真实写入）。
- **D-18**：5 页（计量单位、项目档案、税率管理、付款条件、交货条件）旧系统「停用/启用」显示为未解析模板文本 `{ row.status === '0' ? '停用' : '启用' }`；新 UI 必须按行状态正常渲染「停用」或「启用」（文字 + 语义色/图标），保留启用/停用语义与确认流程；不声称已在旧系统修复。

#### 3.7 状态语义色候选映射（D-10，待 owner 确认）

> 规则：文字 + 圆点 + 语义色同时表达，颜色不单独承载语义；未知/未列出的状态使用中性 `tag-neutral`；不新增未观察状态；以下为对证据状态词表的候选归类（可调整），不是已批准业务规则。

| 语义色 | 候选状态词（来自已采集词表/证据） |
|---|---|
| `tag-success`（成功/正常） | 正常、启用、有效、成功、通过、已通过、已准入、已完成、已认领、正常合作 |
| `tag-info`（进行中/信息） | 准入中、审批中、已发布、已确认、部分发货、报价中、评审中、已部分定标、寻源中、处理中、未读、已提交 |
| `tag-warning`（待处理/注意） | 待处理、待审核、待寻源、中风险、即将到期、暂停合作 |
| `tag-danger`（风险/异常） | 失败、已驳回、不通过、已过期、已退出、已取消、终止、暂停、高风险 |
| `tag-neutral`（中性/占位） | 草稿、未提交、未准入、未分配、未定标、停用、已关闭、已读、手工录入、目录、菜单、按钮、是、否 |

- 注：上表为候选归类；如「未准入 / 已关闭 / 已读 / 目录·菜单·按钮」等可归中性；owner 确认后固化为映射表。状态词表完整清单见 `design/FUNCTION_MAPPING_MATRIX.md` §1.2。

#### 3.8 权限（D-14）
- 保留 44 页权限标识作为元数据/映射键（首页、我的消息为空）；当前观察仅管理员账号；其他角色权限差异 UNVERIFIED。候选策略：在角色证据缺失前**不隐藏任何入口、不声称真实权限控制**；按钮级权限清单（菜单管理 240 节点中的按钮节点）未逐条采集，标 `TBD`；R5 可在 DOM 上预留 `data-permission` 元数据挂点（不改变 UI 行为），待权限证据后启用。

#### 3.9 消息 / 通知 / 首页 / 空态
- 我的消息：保留筛选（消息类型/阅读状态，V2 选项已采集）、表格 5 列、未读/已读 Tag（未读候选 `tag-info`，已读 `tag-neutral`）、全部已读（写入，确认+反馈待验证）、分页共 45 条；消息详情/点击行为 UNVERIFIED（待补采）。
- 铃铛/未读角标：Header 消息铃铛 + 未读数字（角标数值来自消息数据，当前 DEMO 占位，不写死 12）；点击进入我的消息（跳转待验证）。
- 首页公告卡片：类型 Tag（通知/公告）+ 标题 + 日期；查看全部/详情 UNVERIFIED。
- 12 个 0 行空态保留旧文案（D-09）；8 页无分页保持无分页（D-08 可选辅助搜索/折叠，待 owner 确认）。

#### 3.10 Glassmorphism / 性能 / 响应式 / 无障碍
- 真实页面数据密集：**不将高 blur 用于表格、表头、大面积内容或列表行**；仅 Header、浮层（Modal/Drawer/Dropdown/Toast）、重点 KPI/模块卡等使用既有 PROPOSED glass tokens；Sidebar 保持不透明深海军蓝；维持 `-webkit-backdrop-filter` 与 `@supports not` 回退、对比度底线、`prefers-reduced-motion`。
- 响应式：1440/1024/390 基准；≥1280 多列、≤1080 Sidebar 变抽屉/两列折行、≤760 单列；表格容器内滚动；Modal/Drawer 不溢出（Drawer ≤760px 100vw）；触控目标与 focus-visible 保持。
- 无障碍：Tab 顺序与 DOM 一致、Modal/Drawer 焦点陷阱与返回、`aria-*`（dialog/tablist/menu/alert/status/current/sort）、表格/图表文字替代、颜色不单独承载状态、对比度、reduced-motion；与既有规范一致。

### 4. 通用组件缺口与优先级（R5 实现清单，不写代码）

| 通用组件/能力 | 对应真实证据/页面 | 现有基础（prototype 只读参考） | R4 建议 | 优先级 |
|---|---|---|---|---|
| Sidebar 分组折叠 + 三层面包屑（二级目录） | 全部 46 页；日志管理二级目录 | `.sidebar`/`.breadcrumb`（2 级） | 需增强（支持 3 级面包屑、二级目录、视觉子分组/折叠） | P0 |
| Header 消息铃铛 + 未读角标 | 全站 Header；首页观察到未读 12 | Header icon 占位 | 需增强（角标数字来自消息数据；不写死） | P0 |
| 首页 Welcome 卡 | 首页（问候语 + 部门 + 上次登录时间） | 无（Wave 2 DEMO KPI 卡不可直接复用为真实首页） | 需新增 | P0 |
| 快捷入口网格（11 个真实入口） | 首页 11 快捷入口 | Wave 2 `.quick-grid` 样式可参考 | 需增强/按真实入口与路由重做 | P0 |
| 业务模块状态卡片（3 已上线 + 4 规划中） | 首页 7 卡片 | 无 | 需新增（规划中不可导航） | P0 |
| 公告卡片（类型 Tag + 标题 + 日期） | 首页最新公告（2 条可见） | `.notice`/`.tag` 可复用 | 需新增（轻量列表卡） | P1 |
| 列表模式（筛选/表格/分页/错误重试/表单摘要） | 39 筛选页、44 列表页 | `patterns.css`（list-pattern、form-error-summary、state-error） | 现有可复用 | P0 |
| WideTable（16 列宽表） | 寻源方式配置（16 列） | `.table-scroll/.data-table` | 需增强（容器滚动 + 表头/操作列 sticky 候选） | P0 |
| TreeTable（树形层级/展开收起） | 菜单管理（240 行）、部门管理、采购品类 | 无 | 需新增（缩进/展开收起/aria-expanded；可选搜索/折叠） | P0 |
| Multi-tab Drawer（7 Tab/3 Tab） | 供应商档案、需求分配 | `.drawer` | 需增强（Tab 组件 `role=tablist/tab`、键盘左右切换） | P0 |
| Readonly Modal（只读短文本/参数值） | 参数设置「参数值」 | `.modal` | 需增强/新增只读内容模式 | P0 |
| Detail Descriptions（分组字段） | 20/20 详情页 | `dashboard.css` 的 `.detail-list/.detail-row` | 需提升为通用组件样式 | P0 |
| Wide Form Modal/Drawer（分组、必填、内嵌表格） | 35 页新增弹窗 + 1 配置抽屉 | `.modal/.drawer`、`.form-demo`、`.form-error-summary` | 需增强（宽容器规则 D-16、内嵌表格行编辑、upload 控件占位） | P0 |
| Searchable Select（长列表） | 供应商 91 项、价格库物料 41 项 | `.select` | 需新增（可输入筛选/虚拟滚动候选；选项来自数据源，不写死） | P1 |
| Status Tag 语义映射 | 27 页标签与状态词表 | `.tag-*` | 需增强（按 D-10 候选映射固化，文字+圆点） | P0 |
| More Actions Dropdown + 危险操作确认 | 11 页「更多」菜单（D-04/D-18） | `.dropdown` + `.modal` | 需增强（逐项保留菜单；停用/启用正常渲染；确认+示例反馈） | P0 |
| Pagination 变体（有分页/无分页/总数/每页条数/跳页） | 44 列表页；8 页无分页器 | `.pagination/.page-btn` | 需增强（保留 10 条/页、前往页、aria-current；无分页页不强制分页） | P0 |
| Empty 原文案容器 / No-result | 12 个 0 行页面；筛选无结果 | `.empty-state`/`.no-result` | 现有可复用（按原文案展示） | P0 |
| Loading / Skeleton / Error-Retry | 全站列表与详情 | `.skeleton-table`/`.state-error` | 现有可复用 | P0 |
| Form Error Summary | 35 页新增表单 | `patterns.css` `form-error-summary` | 现有可复用 | P0 |
| Tabs 通用组件（`role=tablist`） | 2 个多 Tab 详情 | 无 | 需新增 | P0 |
| 内嵌表格行编辑辅助（添加明细/增加维度/添加阶段/移除/选择需求） | 采购订单、寻源项目、评审规则、绩效评价、付款条件、需求申请 | 无 | 需新增（按真实字段结构，不新增字段） | P1 |
| 附件 Upload 控件 | 供应商资质「资质附件」upload | 无（结构 UNVERIFIED） | 后续按需（结构待验证，先占位） | P2 |
| 权限挂点（data-permission 元数据） | 44 页权限标识 | 无 | 后续按需（仅元数据，不隐藏入口/不声称权限） | P2 |

- **R5 实施顺序建议**：① 先补齐 P0 通用组件（在现有原型基础中扩展，不新增业务页；保持 DEMO 数据与 `data-*` hooks 稳定，不引入外部库/CDN/API）；② 按模块逐页实现并 QA：先 **工作台/消息中心**（2 页）→ **系统管理（12）+ 基础档案（12）**（含 TreeTable、WideTable 属寻源、树形/0 行/无分页页）→ **供应商管理（10）+ 采购需求（3）+ 战略寻源（7）**（含 Multi-tab Drawer、35 页新增表单等）；③ 每页按 `design/PAGE_INVENTORY_TEMPLATE.md` §9 页面级交付模板记录（证据引用、映射、截图、交互测试、QA 验收、证据等级），并对照 R3 矩阵 §3 与本章节验收；未实现真实页面以明确「尚未重构（UNVERIFIED）」占位，不用旧原型 DEMO 冒充。

### 5. D-01 ~ D-18 R4 候选决策表（全部为 FINAL CANDIDATE，待 owner 最终确认）

| 编号 | 拟优化项 | R4 候选决策/建议 | 依据（真实证据/约束） | 是否仍需 owner 最终确认 | 对 R5 的影响 |
|---|---|---|---|---|---|
| D-01 | 筛选区布局与查询按钮文案统一 | 建议：筛选卡片统一布局；主按钮统一「查询」、次按钮「重置」；5 页无筛选保持无筛选；门户变更审核仅「查询」可保留单按钮或按 owner 意见补齐 | 32 页「搜索」/7 页「查询」/5 页无筛选；门户变更审核仅查询；数字为 V1/V2 证据统计 | 是（最终候选） | 影响全部列表页筛选区模板与测试用例 |
| D-02 | 顶部多页签栏去留 | 建议：R5 移除多页签栏，采用 Sidebar 当前态 + 面包屑 + 返回；理由：46 页、移动端、状态管理成本 | raw-notes §4：旧系统有可关闭多页签栏；新 UI 既有 Sidebar+面包屑 | 是（最终候选） | 影响全局 Shell/Header 与页面切换 |
| D-03 | Sidebar 折叠/视觉子分组 | 建议：保留 7 顶级分组与 46 入口、不改名称；可折叠；系统管理/基础档案/战略寻源采用 §2.3 视觉子分组候选（或保持平铺） | MENU_TREE 54 条；不增删入口约束 | 是（最终候选） | 影响全局导航结构与菜单测试 |
| D-04 | 行内操作收纳与「更多」菜单逐项保留 | 建议：保留原有主行内操作；「更多」菜单项按 V2 §3b 逐项保留：基础档案 10 页「停用/启用（按行状态）、删除」；需求申请「变更、关闭、取消」；是否收纳由现有布局决定，不新增菜单项 | V2 §3b 11/11 菜单项已采集 | 是（最终候选） | 影响 11 页操作列/更多菜单与确认交互 |
| D-05 | 写入/破坏性操作二次确认与反馈 | 建议：删除/停用/启用/清空/终止/暂停/释放/分配/重置密码/试取号/执行/进入执行/上传/退出申请/分类分级调整/维度配置/登记风险/变更/关闭/取消/全部已读等需确认 Modal/Drawer + 示例反馈；不执行真实写入 | 只读约束 0 次写入执行；写入流程/结果 UNVERIFIED | 是（最终候选） | 影响全部写操作入口的交互与提示；R5 仅静态演示 |
| D-06 | 详情容器（Drawer/Modal/宽详情/多 Tab） | 建议：默认只读 Drawer 420px（≤760px 100vw）；多 Tab 详情（供应商档案 7 Tab、需求分配 3 Tab）用宽 Drawer 560–640px + tablist；操作日志详情用宽 Drawer 或宽 Modal；参数设置参数值用只读 Modal 420px；寻源项目/审批已办等用 480–560px Drawer | V2 §2 20/20 详情已采集（18 Drawer + 2 dialog；2 个多 Tab） | 是（最终候选） | 影响 20 个详情页面实现与焦点/滚动测试 |
| D-07 | 表格视觉/对齐/ID 列 | 建议：数字/金额/数量列右对齐等宽数字；文本左对齐；操作列右对齐固定末尾；ID 列保留（muted 弱化），不删列；不默认新增列排序 | 44 列表页 410 列；数值列清单；旧系统未采集列排序 | 是（最终候选） | 影响 44 页列表表格样式与宽表显示 |
| D-08 | 树形/无分页页面与 240 行菜单管理 | 建议：菜单管理/部门管理/采购品类保持树形与无分页；采购品类保留展开全部/收起全部；菜单管理 240 行候选增加可选快速搜索/折叠与 sticky 表头（不改数据结构、不删权限标识列）；8 页无分页器保持无分页 | 菜单 240 行（目录/菜单/按钮）；部门/采购品类树形；8 页无分页器 | 是（最终候选） | 影响 system-menu/system-dept/base-category 等树形页 |
| D-09 | 0 行页面空态文案 | 建议：保留旧原文案（暂无数据 ×10、价格库「暂无价格」+「新增价格」、寻源审批待办「当前没有分配给我或可认领的审批任务」），统一空态组件视觉；筛选无结果用 No-result | 12 个 0 行页面证据 | 是（最终候选） | 影响 12 页空态展示与文案测试 |
| D-10 | 状态标签语义色映射 | 建议：采用 §3.7 候选映射（success/info/warning/danger/neutral）；未知状态用 neutral；文字+圆点+颜色不单独承载语义；不新增未观察状态 | 真实状态/枚举词表（V1+V2 §3c） | 是（最终候选） | 影响全部 Tag/状态列/筛选项视觉 |
| D-11 | 首页工作台重构与 Wave 2 DEMO 处置 | 建议：R5 首页按真实证据结构实现（欢迎卡 + 11 快捷入口 + 最新公告 + 7 模块卡片 + 未读角标）；现有 Wave 2 `#view-dashboard` DEMO（KPI/趋势/分布/待办/活动/提醒）移出真实业务导航，仅可保留在设计系统演示区或退役；规划中 4 卡片不可导航 | 首页 V2 证据；现有 Wave 2 为 PROPOSED DEMO，无真实首页证据支撑其 KPI/趋势 | 是（最终候选，高优先级） | 影响首页重构、Wave 2 页面去留与导航 |
| D-12 | 旧原型 12 占位菜单退役、真实 46 页替换 | 建议：R5 真实页面阶段退役旧 12 占位菜单，使用 §2.1 真实 46 页菜单；设计基础视图保留为设计系统独立视图；未实现真实页面使用明确「尚未重构（UNVERIFIED）」占位，不沿用旧原型 DEMO 叙事 | MENU_TREE 46 叶子 vs 旧原型 12 占位 | 是（最终候选，高优先级/R5 前置） | 影响全局导航与所有真实页面落地 |
| D-13 | 日志管理二级目录/三级面包屑 | 建议：保留「系统管理 › 日志管理」二级目录；三级面包屑「系统管理 / 日志管理 / 操作日志」或「系统管理 / 日志管理 / 登录日志」；保留路由 `/system/log/*` | MENU_TREE 目录 path=log；路由证据 | 是（最终候选） | 影响 Sidebar/Breadcrumb 组件与日志两页 |
| D-14 | 权限显隐策略 | 建议：保留 44 页权限标识为元数据/映射键；其他角色未验证前不隐藏入口、不声称真实权限；按钮级权限 TBD；可在 DOM 预留 data-permission 挂点 | 仅管理员可见全部；其他角色 UNVERIFIED；菜单管理 240 节点含按钮级权限 | 是（最终候选） | 影响导航/按钮显隐与后续权限测试 |
| D-15 | 首页快捷入口映射与规划中卡片行为 | 建议：11 个快捷入口全部保留并按 §2.6 候选映射到真实路由（实际旧跳转未验证，待联调确认）；规划中 4 卡片仅显示「规划中」，不可导航（禁用点击/提示）；已上线 3 卡片可进入对应模块（点击待验证） | 首页证据 11 入口 + 7 卡片（3 已上线/4 规划中） | 是（最终候选） | 影响首页快捷入口/模块卡片与跳转测试 |
| D-16 | 新增表单容器规则 | 建议：短表单（≤5 字段且无内嵌表格）Modal ≤520px；中等（6–10 字段或 1 表）宽 Modal 720–880px 或 Drawer 560–640px；长表单/多表（>10 字段或 2+ 表）宽 Drawer 640–760px 或独立页；新增采购需求（5 字段 + 12 列明细）用宽 Drawer/独立页；绩效评价维度配置用 Drawer；提交/编辑回填仍 UNVERIFIED | V2 §3 35 页新增弹窗 + 1 配置抽屉（字段 3–16 个；5 个含内嵌表格） | 是（最终候选） | 影响 35 页新增表单实现与容器/滚动测试 |
| D-17 | 筛选控件类型/选项统一 | 建议：按 V2 §3c 将 36 页下拉统一为 `.select` 并原样保留选项文本；供应商 91 项/物料 41 项用可搜索 Select（数据源加载，不写死/不抄录）；文本/日期按证据；需求申请「变更状态」0 项候选保留字段禁用并提示「暂无可选项」 | V2 §3c 36 页选项文本；需求申请变更状态 0 项；4 页纯文本筛选 | 是（最终候选） | 影响筛选区控件与选项展示/测试 |
| D-18 | 旧系统「更多」模板文本显示缺陷 | 建议：新 UI 按行状态正常渲染「停用」或「启用」并保留启用/停用语义；旧系统缺陷仅记录、不声称已修复；二次确认/文案待确认 | V2 §3b 5 页（计量单位、项目档案、税率管理、付款条件、交货条件）实际显示未解析模板文本 | 是（最终候选） | 影响 5 页「更多」菜单渲染与确认交互 |

- 注：以上 D-01~D-18 全部为 **R4 候选建议**，仍需 owner 最终确认；确认前 R5 不得视为已批准而实施；D-11/D-12 为高优先级前置项。

### 6. 边界与验证
- 本节仅设计文档更新：全部新 UI 仍 `PROPOSED`/`FINAL CANDIDATE`（待 owner 确认），未实现代码、未启动 R5 真实页面实现；不修改 `prototype/**`、README、根 `index.html`、`assets/**`、`design/PAGE_INVENTORY_TEMPLATE.md` 及 Researcher 目录。
- 不抄录真实供应商/公司/部门/工厂/人员/账号/金额/单号等敏感值（长列表只记数量与数据源）；无凭据/Cookie/Token；不虚构未验证字段/流程；不声称真实业务规则已验证。
- `design/FUNCTION_MAPPING_MATRIX.md` 仅做最小状态指针更新（不重写 46 页映射与 D 表）；`git diff --check` 需通过；不 commit/push；不调用 Figma/MCP。

### R5 Batch 1 设计交付索引（2026-12-22）

- 页面级交付记录（按 `design/PAGE_INVENTORY_TEMPLATE.md` §9；Designer 填写 §9.0–§9.5，Prototyper 填 §9.6/§9.7，QA 填 §9.8/§9.9）：
  - [design/pages/dashboard-index.md](./pages/dashboard-index.md) — 工作台 / 首页（`dashboard-index`；真实首页 + 导航 Shell + Batch 1 P0 组件契约/数据 schema）
  - [design/pages/message-index.md](./pages/message-index.md) — 消息中心 / 我的消息（`message-index`；筛选/表格/未读已读/全部已读确认/分页/数据 schema）
- Batch 1 设计受 R4 §2.1（真实 46 页 IA）、§2.6（首页）、§4（P0 组件）与上方 Owner 确认记录约束；统一查询/重置（D-01）、移除多页签（D-02）、保留权限标识不隐藏（D-14）、停用/启用正常渲染（D-18）。
- 其余 44 个真实页面在 R5 中仅保留真实 IA 的「尚未重构（UNVERIFIED）」占位设计说明，不提前实现真实页面；Wave 2 `#view-dashboard` DEMO 仅保留在独立设计演示区（`data-view="design-demo"`），不进入业务导航。
- R5 Batch 2.1（逐页交付第一页）：[design/pages/system-user.md](./pages/system-user.md) — 系统管理 / 用户管理（`system-user`；部门树面板截图证据处理、8 列表格、宽 Modal 新增表单 11 字段、编辑/重置密码/删除安全占位、`window.SRM_R5_BATCH2_DEMO` 数据契约）。

### R5 Batch 2A 页面索引（2026-12-23）

- 系统管理 / 基础档案标准列表批（8 页，Designer 只填 §9.0–§9.5，§9.6–§9.9 待 Prototyper/QA）：[system-role.md](./pages/system-role.md)（角色管理；菜单权限复选树、无条数下拉）、[system-post.md](./pages/system-post.md)（岗位管理；无筛选/无分页、6 列无 ID）、[system-dict.md](./pages/system-dict.md)（字典管理；字典类型链接占位）、[system-config.md](./pages/system-config.md)（参数设置；只读「参数值」dialog）、[system-notice.md](./pages/system-notice.md)（通知公告；类型/状态标签与发布/关闭映射说明）、[system-coderule.md](./pages/system-coderule.md)（编码规则；9 列宽表、试取号安全占位）、[base-company.md](./pages/base-company.md)（公司管理；11 列 + 详情 Drawer + 更多停用/删除）、[base-group.md](./pages/base-group.md)（采购组；4 字段筛选 + 10 列 + 详情 Drawer + 更多停用/删除）。共享引擎建议（PROPOSED，Prototyper lead 维护；独立 `data-r5a-*` 命名空间）：`prototype/pages/r5-list-engine.js` + `prototype/styles/r5-batch2a.css`，各页独立 `prototype/pages/<pageKey>.js` 与 `prototype/data/r5-batch2a/<pageKey>-demo.js`，并行实现无共享文件冲突；共享确认弹窗 `#r5a-confirm-modal` 引擎自有。

### R5 Batch 2B 页面索引（2026-12-23）

- 组织树 + 基础档案主数据第二批（8 页，Designer 只填 §9.0–§9.5，§9.6–§9.9 待 Prototyper/QA）：[system-dept.md](./pages/system-dept.md)（部门管理；无筛选/无分页树形表 + 新增子部门预选）、[base-factory.md](./pages/base-factory.md)（工厂管理；10 列 + 详情 Drawer + 更多停用/删除）、[base-warehouse.md](./pages/base-warehouse.md)（仓库档案；12 列 + 5 字段筛选 + 详情 Drawer + 更多）、[base-material.md](./pages/base-material.md)（物料档案；14 列 + 6 字段筛选 + 行内停用/删除 + 5 分组详情 + 12 字段宽 Drawer）、[base-unit.md](./pages/base-unit.md)（计量单位；换算关系/条件校验 + 更多停用/启用 D-18 正常渲染）、[base-taxRate.md](./pages/base-taxRate.md)（税率管理；按业务日期解析面板只读占位 + 更多 D-18）、[base-paymentTerm.md](./pages/base-paymentTerm.md)（付款条件；动态付款阶段行 + 合计校验）、[base-deliveryTerm.md](./pages/base-deliveryTerm.md)（交货条件；顶部说明详情 + 列顺序更新时间在前；原列表截图为 404 证据缺口）。Page Key 以仓库/矩阵 canonical kebab-case 为准（`base-tax-rate` / `base-payment-term` / `base-delivery-term`），记录文件名保留任务命名（`base-taxRate.md` 等）。复用 Batch 2A 共享引擎 `prototype/pages/r5-list-engine.js` + `data-r5a-*`（最小扩展：2B 数据命名空间、树形表、详情分组、动态阶段行、date 字段、页头解析面板、行内 toggleStatus、顶部 notice）；每页独立 `prototype/pages/<pageKey>.js` 与 `prototype/data/r5-batch2b/<pageKey>-demo.js`，共享文件由 Prototyper lead 统一维护。

### R5 Batch 3 页面索引（2026-12-23）

- 树形/日志/文件/宽表特殊批（7 页，Designer 只填 §9.0–§9.5，§9.6–§9.9 待 Prototyper/QA）：[system-menu.md](./pages/system-menu.md)（菜单管理；无筛选/无分页 9 列树表、240 行证据 + 候选快速定位、操作列 1440 裁切修复）、[system-file.md](./pages/system-file.md)（文件管理；1 条记录、上传/打开只读占位、删除确认）、[system-log-operlog.md](./pages/system-log-operlog.md)（操作日志；三级面包屑、10 列、只读详情 dialog 12 字段、清空安全占位）、[system-log-loginlog.md](./pages/system-log-loginlog.md)（登录日志；三级面包屑、9 列无操作列、清空安全占位）、[base-category.md](./pages/base-category.md)（采购品类；左分类树面板 + 右树表、展开/收起全部、无分页、更多停用/启用+删除）、[base-project.md](./pages/base-project.md)（项目档案；9 列 + 详情 Drawer + 更多 D-18 修复 + 日期先后校验）、[base-price.md](./pages/base-price.md)（价格库；7 字段筛选 + 15 列宽表、默认 0 行空态「暂无价格」+ DEMO 示例行切换、13 字段宽 Drawer）。复用 `r5-list-engine.js` + `data-r5a-*`（最小扩展：`storeKey:'r5-batch3'`、树模式筛选/左面板/快速定位、icon 列、只读详情 dialog、bulkActions 清空、通用 note 动作与 primaryAction、定制空态 + DEMO 切换、`type:'switch'`、`openCreate` 行内动作）；每页独立 `prototype/pages/<pageKey>.js` 与 `prototype/data/r5-batch3/<pageKey>-demo.js`，共享文件由 Prototyper lead 统一维护。

### R5 Batch 4A 页面索引（2026-12-23）

- 供应商管理第一批（5 页，Designer 只填 §9.0–§9.5，§9.6–§9.9 待 Prototyper/QA）：[supplier-profile.md](./pages/supplier-profile.md)（供应商档案；宽详情 Drawer 7 Tab、16 字段宽 Drawer 新增、三组状态 Tag、10 列）、[supplier-contact.md](./pages/supplier-contact.md)（供应商联系人；默认 0 行空态「暂无数据」+ DEMO 示例行切换、9 列、10 字段弹窗）、[supplier-qualification.md](./pages/supplier-qualification.md)（供应商资质；默认空态 + DEMO 切换、11 列、5 行内动作、9 字段弹窗含附件只读上传占位）、[supplier-admission.md](./pages/supplier-admission.md)（准入申请；8 列、详情 Drawer 13 字段 + 审批历史时间线、5 字段短 Modal、5 态审批 Tag）、[supplier-cooperation.md](./pages/supplier-cooperation.md)（合作关系；9 列、行内 5 动作含暂停/终止确认 + 本地 DEMO 状态变化、来源准入单只读链接、7 字段弹窗）。复用 `r5-list-engine.js` + `data-r5a-*`（Batch 4A 新增/合并扩展：`storeKey:'r5-batch4'`、多 Tab 详情 Drawer + blocks、时间线、默认空态 + DEMO 切换、`type:'upload'` 只读占位、`noteLink` 列/详情字段、状态写入类确认动作、`detailTagMaps`、带 tone 数值列）；每页独立 `prototype/pages/<pageKey>.js` 与 `prototype/data/r5-batch4/<pageKey>-demo.js`，共享文件由 Prototyper lead 统一维护。

### R5 Batch 4B 页面索引（2026-12-24）

- 供应商管理第二批（5 页，Designer 只填 §9.0–§9.5，§9.6–§9.9 待 Prototyper/QA）：[supplier-classify.md](./pages/supplier-classify.md)（分类分级；7 列流水无操作列、分类分级调整 10 字段含三组「当前 X」只读对照、默认空态 + DEMO 示例行）、[supplier-evaluation.md](./pages/supplier-evaluation.md)（绩效评价；10 列、新增评价 6 字段 + 5 列评分表与加权总分联动、评价维度配置抽屉 7 字段 + 6 列维度表、默认空态 + DEMO 示例行）、[supplier-risk.md](./pages/supplier-risk.md)（风险管理；8 列、风险等级/处理状态 Tag 层级、风险描述 2 行截断、登记风险 6 字段、操作列 `—` 占位）、[supplier-exit.md](./pages/supplier-exit.md)（退出管理；9 列、审批状态 5 态、退出申请 4 字段短 Modal、无审批按钮、操作列 `—` 占位）、[supplier-portal-change.md](./pages/supplier-portal-change.md)（门户变更审核；扁平只读审核布局、**仅「查询」无重置无新增**、9 列全显、无分页器、供应商ID 精确匹配、操作列 `—` 占位）。复用 `r5-list-engine.js` + `data-r5a-*`（Batch 4B 新增/合并扩展：`storeKey:'r5-batch4b'`、只读字段 `type:'readonly'`、内嵌评分表 `type:'scoreTable'`、配置抽屉 `configDrawer`、空操作占位 `emptyActionText:'—'`、`clamp2`/`before`/`after` 列、扁平布局 `layout:'flat'` + `filter.onlyQuery`、空态无主操作）；每页独立 `prototype/pages/<pageKey>.js` 与 `prototype/data/r5-batch4b/<pageKey>-demo.js`，共享文件由 Prototyper lead 统一维护。

### R5 Batch 5A 页面索引（2026-12-24）

- 采购需求 + 战略寻源第一批（5 页，Designer 只填 §9.0–§9.5，§9.6–§9.9 待 Prototyper/QA）：[procurement-req.md](./pages/procurement-req.md)（需求申请；12 列宽表、日期范围筛选 + 变更状态 0 项禁用、详情宽 Drawer 17 字段 + 10 列需求明细 + 审批历史、新增 5 字段 + 12 列可编辑明细子表与预算合计、更多 变更/关闭/取消 三确认）、[procurement-pool.md](./pages/procurement-pool.md)（需求分配；规则提示条、15 列宽表、3 Tab 详情 Drawer、分配/释放只读提示、刷新本地重载）、[procurement-po.md](./pages/procurement-po.md)（采购订单；扁平布局 + 默认 0 行空态 + 无分页器、4 字段筛选与 查询/重置/新增订单、新增 7 字段 + 9 列明细子表）、[sourcing-project.md](./pages/sourcing-project.md)（寻源项目；13 列宽表、详情 Drawer 4 区块含数量汇总 4 指标与需求关联 8 列、新建 12 字段 + 8 列可分配需求子表、执行只读提示）、[sourcing-org.md](./pages/sourcing-org.md)（采购组织；默认 0 行空态 + 无前往页分页、7 列、新增 5 字段短 Modal、Error 态与空态互斥 + 重试）。复用 `r5-list-engine.js` + `data-r5a-*`（Batch 5A 新增/合并扩展：`storeKey:'r5-batch5'`、日期范围筛选 `daterange`、禁用空选项 select、多区块详情 `metrics` 块、可编辑明细子表 `lineItems`、扁平分页按钮组、页头多动作/刷新本地重载、错误/空态互斥）；每页独立 `prototype/pages/<pageKey>.js` 与 `prototype/data/r5-batch5/<pageKey>-demo.js`，共享文件由 Prototyper lead 统一维护。

### R5 Batch 5B 页面索引（2026-12-24 · R5 最后一批设计）

- 战略寻源第二批（5 页，Designer 只填 §9.0–§9.5，§9.6–§9.9 待 Prototyper/QA）：[sourcing-execution.md](./pages/sourcing-execution.md)（寻源执行；6 列全显、寻源方式/项目状态 Tag、进入执行只读提示不跳转、分页无前往页）、[sourcing-task-todo.md](./pages/sourcing-task-todo.md)（寻源审批待办；无筛选表单、唯一动作刷新、默认 0 行空态原文「当前没有分配给我或可认领的审批任务」+ DEMO 示例行、操作列 `—`）、[sourcing-task-done.md](./pages/sourcing-task-done.md)（寻源审批已办；无筛选、6 行数据态、详情 Drawer 10 字段 + 审批历史只读表 5 列 + 空态/底部说明原文、操作列 详情 + 只读「已办结」）、[sourcing-rule.md](./pages/sourcing-rule.md)（评审规则配置；扁平布局 + 默认空态 + 无分页、新增 8 字段 + 6 列维度子表与权重合计 N/100）、[sourcing-method.md](./pages/sourcing-method.md)（寻源方式配置；扁平 16 列超宽表、9 布尔徽标 + 数值右对齐、规则提示条原文、编辑只读提示 + 停用/启用确认、无新增/无分页）。复用 `r5-list-engine.js` + `data-r5a-*`（Batch 5B 新增/合并扩展：`storeKey:'r5-batch5b'`、分页 `hideJump`/条数位置、操作列只读尾随文本 `actionsNote`、`boolTag` 布尔列、无筛选页 + 自定义空态原文 + 页头刷新、`lineItems` 权重合计 `totalMode:'sum'`/target）；每页独立 `prototype/pages/<pageKey>.js` 与 `prototype/data/r5-batch5b/<pageKey>-demo.js`，共享文件由 Prototyper lead 统一维护。
