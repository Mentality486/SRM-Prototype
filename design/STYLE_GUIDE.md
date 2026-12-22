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
- 原型内仅包含一个最小离线 demo 脚本（`data-demo-script`）用于本地预览；无网络请求、无本地存储、无凭据/Cookie/Token。Prototyper 可替换或扩展该脚本，但应保持上述 hook 稳定。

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
