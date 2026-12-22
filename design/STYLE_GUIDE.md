# MING SRM 统一 UI 设计规范

## 品牌资产
- 使用用户本轮直接上传的原始 `logo(1).webp`，尺寸 170 × 24 px，RGBA 透明背景。
- 不从截图裁切、不重绘、不替换字样或颜色；`assets/ming-logo.svg` 仅作为容器内嵌原始 WebP 字节，保持原图像素内容。
- 桌面侧栏按 170 × 24 原比例展示；窄屏侧栏使用等比例缩放，不裁切、不拉伸。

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

- **Sidebar**：深海军蓝（`#142D49` → `#10263C` 纵向渐变）；顶部放置原始 `../assets/ming-logo.svg`，固定 170×24px 原比例、不裁切/不重绘/不拉伸；分组导航使用旧原型 12 个页面名称作为 BASELINE 菜单占位，组标题标注 `BASELINE`，并明确全部为 UNVERIFIED。底部显示真实采集状态 `BLOCKED` 与 `UNVERIFIED` 说明。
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
| `--glass-background` | `rgba(255, 255, 255, 0.72)` | 轻量半透明表面（Ghost hover、Modal 底部操作区、Header 状态胶囊） |
| `--glass-background-strong` | `rgba(255, 255, 255, 0.86)` | 主要玻璃表面（Header、卡片、Modal 弹窗、Dropdown 菜单、次要按钮） |
| `--glass-border` | `rgba(211, 221, 234, 0.68)` | 低透明度冷灰边框（Header/卡片/弹窗/下拉/Modal 底栏） |
| `--glass-blur` | `12px` | 默认局部模糊（Modal 弹窗、Toast） |
| `--glass-blur-card` | `10px` | 内容卡片 / 依据条 / Dropdown 菜单模糊（范围 8–14px） |
| `--glass-blur-header` | `16px` | 吸顶 Header 模糊（范围 12–18px） |
| `--glass-overlay-blur` | `7px` | Modal 遮罩模糊（范围 6–8px，勿过度） |
| `--glass-shadow` | `0 1px 2px rgba(20,45,73,.05), 0 12px 32px rgba(20,45,73,.09)` | 玻璃表面柔和投影（薄荷/海军蓝基调） |
| `--glass-highlight` | `rgba(255, 255, 255, 0.78)` | 表面顶部 1px 内高光（inset） |
| `--glass-overlay-background` | `rgba(16, 38, 60, 0.38)` | Modal 半透明遮罩 |
| `--glass-toast-background` | `rgba(23, 57, 87, 0.86)` | Toast 深海军蓝玻璃底（保持白字高对比） |
| `--glass-field-background` | `rgba(255, 255, 255, 0.84)` | Input / Select 轻玻璃底 |
| `--glass-field-border` | `rgba(190, 204, 221, 0.82)` | Input / Select 边框 |
| `--glass-ambient-primary` / `--glass-ambient-navy` / `--glass-ambient-success` | `rgba(40,120,237,.10)` / `rgba(20,45,73,.07)` / `rgba(21,155,114,.05)` | 页面背景固定环境光晕，让玻璃材质可感知，不影响阅读 |
| `--glass-fallback-background` / `--glass-fallback-background-strong` | `rgba(255,255,255,.96)` / `rgba(255,255,255,.985)` | 不支持 backdrop-filter 时的近实色降级 |
| `--glass-sidebar-glow` / `--glass-sidebar-edge` | `rgba(40,120,237,.14)` / `rgba(255,255,255,.08)` | Sidebar 顶部微弱品牌光与边缘高光 |
| `--z-dropdown` | `15` | Dropdown 菜单层级（低于 Header 20） |

### 2. 适用范围与限制

- **Header**：`--glass-background-strong` + `--glass-blur-header`（16px）+ 低透明度边框 + 柔和阴影，保持 sticky 吸顶；内容滚过时呈现背景模糊与层次。
- **内容卡片 / 依据条（`.card` / `.provenance`）**：`--glass-background-strong`、`--glass-border`、`--glass-shadow`、`--glass-highlight` + `--glass-blur-card`（10px）；保证卡片内正文、表格与标签可读。
- **页面环境**：`.app-shell::before` 使用固定定位的低透明度品牌色径向渐变（Primary / Navy / Success），不阻挡交互、不参与滚动内容；主内容区与 `body` 不使用大面积高强度 blur。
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
- 外观：触发器复用 `btn btn-secondary dropdown-trigger`；菜单 `.dropdown-menu` 使用 `--glass-background-strong`、`--glass-border`、`--glass-shadow`、`--glass-highlight` 与 `--glass-blur-card`（10px），圆角 8px，最大宽度受视口约束，窄屏不溢出。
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
- **轻量毛玻璃复用**：只使用现有 PROPOSED glass tokens——`--glass-background-strong`、`--glass-border`、`--glass-shadow`、`--glass-highlight`、`--glass-blur-card`（10px，Dropdown/卡片）、`--glass-blur`（12px，Modal/Toast）、`--glass-blur-drawer`（13px，Drawer）、`--glass-overlay-background` + `--glass-overlay-blur`（7px，遮罩）、`--glass-fallback-*`（不支持 backdrop-filter 时近实色降级）；保留 `-webkit-backdrop-filter`。不叠加多层高 blur，不新增未登记颜色。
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
