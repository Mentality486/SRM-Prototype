# MING SRM · 原型技术架构与组件复用指南（PROPOSED）

> 定位：本地静态原型（`file://` 可直接打开，无构建、无模块打包、无外部依赖）的维护与后续真实页面接入指南。
> 边界：本文件是技术架构说明，不替代 `design/STYLE_GUIDE.md`（视觉与交互规范）或 `README.md`（项目入口说明）。当前真实系统仍为 **BLOCKED / UNVERIFIED**，原型内全部业务内容均为中性 DEMO/示例数据。

## 1. 文件职责地图

| 文件 | 行数（当前） | 职责 | 修改注意 |
|---|---:|---|---|
| `prototype/index.html` | ~2064 | 页面壳（Sidebar/Header/Main）、`[data-view]` 视图面板、组件展示区、Modal/Drawer/Drawer 详情/Toast 宿主、脚本与样式加载顺序 | 保持 `data-*` hooks、视图 `id`、浮层宿主位置稳定 |
| `prototype/app.js` | ~3561 | 单 IIFE，按注释分区的交互控制器：侧栏、视图切换、Modal、Drawer、Toast、Dropdown、表单校验、通用列表筛选/排序/分页、Dashboard 渲染、R5 首页/消息/用户管理、事件委托与初始化 | 现有 hooks/行为不可回退；新增真实页面优先新建独立页面脚本，不再膨胀本文件 |
| `prototype/styles/tokens.css` | 243 | BASELINE 品牌色 + PROPOSED 语义/玻璃/Wave 1/Wave 2 图表 tokens | 10 个 BASELINE 品牌色与既有 token 名不可改 |
| `prototype/styles/foundation.css` | ~2596 | 全局壳、排版、按钮、表单、Table/Pagination、Tag/Badge、Notice、Modal/Drawer/Toast、Loading/No-result、响应式、fallback | 视觉基线；不要为单个页面改全局规则 |
| `prototype/styles/app.css` | 89 | 交互/可访问性补充：侧栏关闭按钮、`is-scroll-locked`、Dropdown 选中/焦点、`.card.is-dropdown-open`、Toast 避让、隐藏反馈 | 仅放小型交互补充与必要覆盖 |
| `prototype/styles/dashboard.css` | ~687 | Wave 2 Dashboard 专用布局与组件（KPI、图表、分布、待办、活动、快捷入口、详情抽屉） | 仅服务 `#view-dashboard`；勿承载其他页面样式 |
| `prototype/styles/patterns.css` | ~224 | BLOCKED 通用模式：筛选网格、排序按钮、错误/重试、表单错误摘要、`.sr-only`、组件 hidden 规则 | 通用组件样式；新页面复用优先，不复制 |
| `prototype/data/dashboard-demo.js` | ~265 | IIFE 深冻结挂载 `window.SRM_DEMO_DATA`（Dashboard DEMO 数据） | 只读数据模块；无网络/存储/真实数据 |
| `prototype/data/component-demo.js` | 55 | IIFE 深冻结挂载 `window.SRM_COMPONENT_DEMO_DATA`（12 条中性列表 DEMO 记录） | 只读数据模块；无网络/存储/真实数据 |
| `prototype/data/navigation-real.js` | ~150 | R5 真实 46 页 IA：`window.SRM_NAVIGATION_REAL`（7 组 + 日志管理二级目录 + 46 叶子，路由/权限来自 MENU_TREE） | 只读结构元数据，非 DEMO；不做权限隐藏 |
| `prototype/data/r5-batch1-demo.js` | ~130 | R5 Batch 1 首页/消息 DEMO：`window.SRM_R5_BATCH1_DEMO`（11 快捷入口/2 公告/7 模块卡/23 条消息） | 只读 DEMO 内存数据；全部本地操作 |
| `prototype/data/r5-batch2-demo.js` | ~120 | R5 Batch 2.1 用户管理 DEMO：`window.SRM_R5_BATCH2_DEMO`（7 中性部门节点 + 12 用户 + 筛选选项 + 新增弹窗占位选项） | 只读 DEMO 内存数据；筛选/分页/删除仅内存副本 |
| `prototype/styles/r5.css` | ~560 | R5 真实首页/消息/用户管理/占位/设计演示入口的页面级布局 | 复用既有 tokens，不新增品牌色 |
| `prototype/pages/r5-list-engine.js` | ~5339 | R5 Batch 2A/2B/3/4A/4B/5A/5B 共享列表页引擎（`window.SRM_R5ListEngine.register/has/mount`）：2A 8 页 + 2B 8 页 + Batch 3 7 页 + Batch 4A 5 页 + Batch 4B 5 页 + Batch 5A 5 页 + Batch 5B 5 页 DOM 生成、筛选/分页/状态、表单校验、权限树、详情 Drawer（含 2B 分组 / 4A 多 Tab / 5A–5B 多 blocks）、更多菜单（2B 启停删除 + 5A 对象化确认/状态写入）、独立 `#r5a-confirm-modal`；2B/3/4A/4B 扩展沿用；Batch 5A 加法扩展 E1–E14（`storeKey:'r5-batch5'` 六级查找 + `SRM_R5_BATCH5_DEMO`、`daterange` 日期范围筛选、禁用空选项 select、可编辑 `lineItems` 子表（列类型 index/select/input/number/date/readonly formula/remove，增删重排、行校验、实时合计含 `totalFormula`）、`detail.blocks` 非 Tab 详情（fields/table innerScroll/timeline/metrics）、对象化 `moreMenu` 状态写入确认、通用 `notes.actions` DEMO 追加按钮、`headerActions` 多动作 + `demo-reload` 本地重载、扁平筛选 `filter.buttons`（query/reset/create）、`pageNotice`、`pagination.hideJump`、错误态 `demo-retry`、`numEmphasis` 列）；Batch 5B 加法扩展 E1–E10（`storeKey:'r5-batch5b'` 七级查找 + `SRM_R5_BATCH5B_DEMO`；无筛选页 + `headerActions` 刷新 `demo-reload` 可复位空态/自定义 Toast；自定义空态原文 + 主操作 + DEMO 切换；`actionsNote` 操作列只读尾随文本；`detail.blocks` fields/table/notice 底部；扁平 `filter.createIcon` + `inlineActions`；`lineItems` 维度版 `totalMode:'sum'`/`totalTarget`/`newRowDefaults` + `submitLabel`/`submitToast`；`boolTag` 列；可配置 `statusToggle`（含 `confirmDesc`）；分页 `pageSizePosition:'end'`/`emptyMeta:'total'`；`pageNoticePosition:'after-filter'`；详情 blocks 重开清空） | 共享引擎由 Prototyper lead 维护；`data-r5a-*` 命名空间，与 Batch 1/2.1 隔离；2B/3/4A/4B/5A/5B 扩展为加法式，不改 2A 行为 |
| `prototype/styles/r5-batch2a.css` | ~507 | Batch 2A 页面级样式（宽表 sticky 操作列、表单网格/权限树/详情抽屉/更多菜单/响应式） | 仅复用 tokens，不覆盖全局基础类 |
| `prototype/data/r5-batch2a/*.js` | 8 文件 | Batch 2A 每页独立冻结 DEMO 数据，统一挂载 `window.SRM_R5_BATCH2A_DEMO[pageKey]` | 不与其他批次数据混用；全部 `demo:true` 中性值 |
| `prototype/styles/r5-batch3.css` | ~382 | Batch 3 加法样式（图标列、批量危险按钮、树搜索、只读详情 dialog、表内空态、switch、左树面板/窄屏折叠、表格提示条、响应式） | 仅复用 tokens，不覆盖全局基础类 |
| `prototype/data/r5-batch3/*.js` | 7 文件 | Batch 3 每页独立冻结 DEMO 数据，挂载 `window.SRM_R5_BATCH3_DEMO[pageKey]`（canonical pageKey：`system-menu`/`system-file`/`system-log-operlog`/`system-log-loginlog`/`base-category`/`base-project`/`base-price`） | 与 2A/2B 数据分离；全部 `demo:true` 中性值 |
| `prototype/pages/<pageKey>.js`（Batch 3 7 文件） | 7 文件 | Batch 3 每页独立配置模块（菜单树、文件、两类日志、品类左树、项目、价格库；含 `storeKey:'r5-batch3'`、`startEmpty`、`leftPanel`、`bulkActions`、`detail.container:'dialog'` 等） | 页面级工作单元，不编辑共享文件 |
| `prototype/styles/r5-batch4.css` | ~356 | Batch 4A 加法样式（多 Tab 抽屉、详情块/子表、时间线、noteLink、numTone、只读上传占位、响应式） | 仅复用 tokens，不覆盖全局基础类 |
| `prototype/data/r5-batch4/*.js` | 5 文件 | Batch 4A 每页独立冻结 DEMO 数据，挂载 `window.SRM_R5_BATCH4_DEMO[pageKey]`（canonical pageKey：`supplier-profile`/`supplier-contact`/`supplier-qualification`/`supplier-admission`/`supplier-cooperation`） | 与 2A/2B/3 数据分离；全部 `demo:true` 中性值 |
| `prototype/pages/<pageKey>.js`（Batch 4A 5 文件） | 5 文件 | Batch 4A 每页独立配置模块（供应商档案 7-Tab 详情、联系人/资质默认空态、准入申请、合作关系；含 `storeKey:'r5-batch4'`、`detail.tabs`、`statusOp`、`noteLink`、`type:'upload'`） | 页面级工作单元，不编辑共享文件 |
| `prototype/styles/r5-batch4b.css` | ~289 | Batch 4B 加法样式（只读对照字段、评分表、配置抽屉、clamp2/diff 列、空操作占位、扁平布局、响应式） | 仅复用 tokens，不覆盖全局基础类 |
| `prototype/data/r5-batch4b/*.js` | 5 文件 | Batch 4B 每页独立冻结 DEMO 数据，挂载 `window.SRM_R5_BATCH4B_DEMO[pageKey]`（canonical pageKey：`supplier-classify`/`supplier-evaluation`/`supplier-risk`/`supplier-exit`/`supplier-portal-change`） | 与 2A/2B/3/4A 数据分离；全部 `demo:true` 中性值 |
| `prototype/pages/<pageKey>.js`（Batch 4B 5 文件） | 5 文件 | Batch 4B 每页独立配置模块（分类分级、绩效评价 + 维度配置、风险、退出、门户变更审核；含 `storeKey:'r5-batch4b'`、`scoreTable`、`configDrawer`、`layout:'flat'`、`create.sync`） | 页面级工作单元，不编辑共享文件 |
| `prototype/styles/r5-batch5.css` | ~295 | Batch 5A 加法样式（日期范围、禁用空选项、lineItems 可编辑子表、详情指标、页面提示条、扁平按钮组、响应式） | 仅复用 tokens，不覆盖全局基础类 |
| `prototype/data/r5-batch5/*.js` | 5 文件 | Batch 5A 每页独立冻结 DEMO 数据，挂载 `window.SRM_R5_BATCH5_DEMO[pageKey]`（canonical pageKey：`procurement-req`/`procurement-pool`/`procurement-po`/`sourcing-project`/`sourcing-org`） | 与 2A/2B/3/4A/4B 数据分离；全部 `demo:true` 中性值 |
| `prototype/pages/<pageKey>.js`（Batch 5A 5 文件） | 5 文件 | Batch 5A 每页独立配置模块（需求申请、需求分配、采购订单、寻源项目、采购组织；含 `storeKey:'r5-batch5'`、`lineItems`、`detail.blocks`/`tabs`、`moreMenu` 状态写入、`headerActions`、`layout:'flat'`） | 页面级工作单元，不编辑共享文件 |
| `prototype/styles/r5-batch5b.css` | ~108 | Batch 5B 加法样式（成功语义只读动作、操作列只读尾随文本、权重合计 ok/warn、内联扁平筛选、详情子表内滚动、响应式） | 仅复用 tokens，不覆盖全局基础类 |
| `prototype/data/r5-batch5b/*.js` | 5 文件 | Batch 5B 每页独立冻结 DEMO 数据，挂载 `window.SRM_R5_BATCH5B_DEMO[pageKey]`（canonical pageKey：`sourcing-execution`/`sourcing-task-todo`/`sourcing-task-done`/`sourcing-rule`/`sourcing-method`） | 与 2A/2B/3/4A/4B/5A 数据分离；全部 `demo:true` 中性值 |
| `prototype/pages/<pageKey>.js`（Batch 5B 5 文件） | 5 文件 | Batch 5B 每页独立配置模块（寻源执行、寻源审批待办、寻源审批已办、评审规则配置、寻源方式配置；含 `storeKey:'r5-batch5b'`、`filter:null` + `headerActions` 刷新、`startEmpty` 原文空态 + `demoRowsToggle`、`actionsNote`、`detail.blocks` fields/table/notice、`layout:'flat'` + `lineItems` 维度版 + 权重合计、`boolTag`、`statusToggle` 配置） | 页面级工作单元，不编辑共享文件 |
| `prototype/styles/r5-batch2b.css` | ~206 | Batch 2B 加法样式（树列/阶段行/解析面板/分组详情/标签不换行/创建提示/响应式） | 仅复用 tokens，不覆盖全局基础类 |
| `prototype/data/r5-batch2b/*.js` | 8 文件 | Batch 2B 每页独立冻结 DEMO 数据，挂载 `window.SRM_R5_BATCH2B_DEMO[pageKey]`（canonical pageKey：`system-dept`/`base-factory`/`base-warehouse`/`base-material`/`base-unit`/`base-tax-rate`/`base-payment-term`/`base-delivery-term`） | 与 2A 数据分离；全部 `demo:true` 中性值 |
| `prototype/pages/<pageKey>.js`（2B 8 文件） | 8 文件 | Batch 2B 每页独立配置模块（系统部门树、基础档案 7 页；含 `storeKey:'r5-batch2b'` 与各页 `customValidate`） | 页面级工作单元，不编辑共享文件 |
| `prototype/pages/<pageKey>.js` | 8 文件 | Batch 2A 每页独立配置模块（IIFE 调用 `SRM_R5ListEngine.register`），保留各页独特列/字段/交互 | 页面级并行工作单元，互不编辑共享文件 |
| `design/STYLE_GUIDE.md` | ~827（含 2026-12-22 设计准备追加） | 设计规范与模式映射（只读参考） | 本架构工作不修改；与视觉/交互规范冲突时以规范评审为准 |

### 1.1 资源加载顺序（`index.html`）

1. CSS：`tokens.css` → `foundation.css` → `app.css` → `dashboard.css` → `patterns.css` → `r5.css` → `r5-batch2a.css` → `r5-batch2b.css` → `r5-batch3.css` → `r5-batch4.css` → `r5-batch4b.css` → `r5-batch5.css` → `r5-batch5b.css`
2. JS（均 `defer`）：`data/dashboard-demo.js` → `data/component-demo.js` → `data/navigation-real.js` → `data/r5-batch1-demo.js` → `data/r5-batch2-demo.js` → `pages/r5-list-engine.js` → 8 × `data/r5-batch2a/<pageKey>-demo.js` → 8 × `pages/<pageKey>.js`（2A）→ 8 × `data/r5-batch2b/<pageKey>-demo.js` → 8 × `pages/<pageKey>.js`（2B，含 `base-group.js` 之后）→ 7 × `data/r5-batch3/<pageKey>-demo.js` → 7 × `pages/<pageKey>.js`（Batch 3：`system-menu`/`system-file`/`system-log-operlog`/`system-log-loginlog`/`base-category`/`base-project`/`base-price`）→ 5 × `data/r5-batch4/<pageKey>-demo.js` → 5 × `pages/<pageKey>.js`（Batch 4A：`supplier-profile`/`supplier-contact`/`supplier-qualification`/`supplier-admission`/`supplier-cooperation`）→ 5 × `data/r5-batch4b/<pageKey>-demo.js` → 5 × `pages/<pageKey>.js`（Batch 4B：`supplier-classify`/`supplier-evaluation`/`supplier-risk`/`supplier-exit`/`supplier-portal-change`）→ 5 × `data/r5-batch5/<pageKey>-demo.js` → 5 × `pages/<pageKey>.js`（Batch 5A：`procurement-req`/`procurement-pool`/`procurement-po`/`sourcing-project`/`sourcing-org`）→ 5 × `data/r5-batch5b/<pageKey>-demo.js` → 5 × `pages/<pageKey>.js`（Batch 5B：`sourcing-execution`/`sourcing-task-todo`/`sourcing-task-done`/`sourcing-rule`/`sourcing-method`）→ `app.js`
3. 约束：`app.js` 初始化时依赖两个数据脚本已挂载；新增页面数据脚本必须放在 `app.js` 之前。全部相对路径，`file://` 离线可用；不使用 ES modules、构建器或外部 CDN/字体。

## 2. 组件复用清单

复用级别：**直接复用** = 现有类/结构可直接使用；**需少量包装** = 复用样式/hooks，需按页面补少量标记或 JS；**仅演示** = 仅供设计基础展示，不直接当作真实业务能力。

| 组件 | 现有文件 / 类 / Hooks | 复用级别 | STYLE_GUIDE 对应 |
|---|---|---|---|
| Sidebar | `index.html` `#sidebar`、`.sidebar`、`.nav-item[data-nav]`、`[data-nav-id]`、`[data-nav-group]`、`[data-view-target]`；`app.js` `toggleSidebar` / `openMobileDrawer` / `closeSidebar` / `syncSidebarA11y` | 直接复用 | §1、§10 |
| Header | `#app-header`、`.app-header`、`.header-left/right`、`.breadcrumb`、`[data-breadcrumb-parent/current]` | 直接复用（面包屑文本由 `updateBreadcrumb` 更新） | §1、§10 |
| Breadcrumb | `.breadcrumb` + `data-breadcrumb-parent` / `data-breadcrumb-current`；`app.js` `updateBreadcrumb` | 直接复用 | §1 |
| Page Head | `.page-head` / `.page-head-copy` / `.eyebrow` / `h1` / `.page-lede` / `.page-actions` | 直接复用 | §1、§2 |
| Card | `.card`、`.card-head`、`.dashboard-card`、`.kpi-card`、`.spec-grid` | 直接复用（注意单层玻璃，勿嵌套高 blur） | §1、§5 |
| Button | `.btn` + `.btn-primary/secondary/ghost/danger/disabled`、`.btn-sm/lg`、`.icon-btn`、`.link-btn`；`data-action="show-toast"` 等 | 直接复用 | §1、§7 |
| Input | `.field`、`.input`、`.field-hint`、`.field-error`、`.field-success`、`.required-mark`、`.is-error/.is-success` | 直接复用 | §4 |
| Select | `.select-shell`、`.select`、`.select-caret`、原生 `<select>` | 直接复用 | §4、§6 |
| Textarea | `.textarea`、`.input.textarea` | 直接复用 | §4 |
| Tag / Badge | `.tag` + `.tag-success/warning/info/neutral/danger` + `.tag-dot`；`.badge` + `.badge-baseline/proposed/unverified` + `.badge-demo`（dashboard.css） | 直接复用（状态必须有文字，不仅靠颜色） | §2、§9 |
| Notice / Alert | `.notice` + `.notice-info/warning/danger` + `.notice-body`；Dashboard banner / 错误说明 | 直接复用 | §1、§9 |
| Toast | `#toast`、`[data-state]` / `.is-visible`、`data-action="show-toast"` + `data-toast-message`；`app.js` `showToast` / `hideToast` | 直接复用（单条、2.4s、`pointer-events:none`） | §8、§9 |
| Modal | `#demo-modal`、`.modal` / `.modal-backdrop` / `.modal-dialog` / `.modal-head/body/foot`；`data-action="open-modal"` + `data-modal-target`、`data-action="close-modal"` | 直接复用（短表单/确认；焦点陷阱与滚动锁已内置） | §4、§8 |
| Drawer | `#demo-drawer`、`#demo-detail-drawer`、`.drawer` / `.drawer-panel` / `.drawer-head/body/foot`；`data-action="open-drawer"` + `data-drawer-target`、`data-action="close-drawer"`；`app.js` `openDrawer` / `closeDrawer` | 直接复用（通用详情/侧向表单；可新增 `.drawer` id 复用） | §3、§8 |
| Dropdown | `#demo-dropdown`、`[data-dropdown]`、`[data-action="toggle-dropdown"]`、`[data-dropdown-menu]`、`[data-dropdown-item]`、`[data-dropdown-label]`；`app.js` Dropdown 区 | 直接复用（注意 `.table-scroll` 裁剪问题，见 §4 风险） | §7、§8 |
| Table | `.table-scroll[role="region"][tabindex="0"]`、`.data-table`、`th[scope="col"]`、`.cell-primary`、`.cell-numeric`、`.is-actions` | 直接复用（窄屏仅容器横向滚动） | §2、§7 |
| Filter | `.filter-grid` / `.filter-actions`（placeholder 示例）；`patterns.css` `.pattern-filter` / `.pattern-filter-grid` + `form[data-component-filter-form]` + `app.js` `applyComponentFilter` / `resetComponentFilterState` | 直接复用 / 需少量包装（新页面可复用结构，筛选字段须按真实证据替换） | §6 |
| Pagination | `.pagination`、`.page-btn`、`.is-current`、`aria-current="page"`；`app.js` `renderComponentPagination` / `handleComponentPage`（真实本地分页示例） | 直接复用（静态 Table 卡片仍保留旧占位示例） | §7 |
| Form validation | `form[data-form="demo-validation"]`、`.field.is-error/.is-success`、`[data-error-for]` / `[data-success-for]`、`[data-form-submit]` / `[data-form-reset]`；`app.js` `evaluateDemoField` / `validateDemoForm` / `renderDemoFormErrorSummary` | 需少量包装（规则与文案目前为通用示例；真实字段须等采集证据） | §4 |
| Loading / Skeleton | `.skeleton-table[data-demo="loading"]`、`.skeleton-row`、`.skeleton`、`.loading-inline[data-demo="loading-inline"]`、`.spinner`；`prefers-reduced-motion` 已降级 | 直接复用（静态示例；通用状态切换 API 尚未抽象） | §9 |
| Empty | `.empty-state` + `.empty-icon` + 标题/说明/次要按钮 | 直接复用 | §9 |
| No-result | `.empty-state.no-result[data-demo="no-result"]`（静态示例）；`[data-component-no-result]`（列表模式动态状态）；`[data-demo-action="reset-no-result"]` / `[data-component-action="reset-filter-empty"]` | 直接复用 / 需少量包装 | §6、§9 |
| Error / Retry | `[data-component-error]` / `.state-error.notice.notice-danger[role="alert"]`、`[data-component-retry-result]` / `.state-retry-result[role="status"]`、`[data-component-action="retry-demo"]` / `reset-error-demo` | 直接复用（静态 Toast + 恢复占位，无真实请求） | §9 |
| Charts / Dashboard | `#view-dashboard[data-view="dashboard"]`、`data-widget="kpis|trend|breakdown|todos|quick-actions|activities|notice"`、`window.SRM_DEMO_DATA`、`data-kpi-id`、`data-trend-summary`、`data-demo-action="new-demo|open-todo|quick-action|view-all-todos|load-more-activities"`；`app.js` Dashboard 渲染区 | 仅演示（DEMO 页面结构；真实指标口径待采集） | §5 |

## 3. 页面框架扩展性

### 3.1 当前机制

- 视图容器：`.content-frame` 内每个 `[data-view]` 是一个视图面板（当前 `foundation`、退役的 `placeholder`、`dashboard-real`、`message-real`、`system-user`、8 个 Batch 2A 视图（`system-role`/`system-post`/`system-dict`/`system-config`/`system-notice`/`system-coderule`/`base-company`/`base-group`）、8 个 Batch 2B 视图（`system-dept`/`base-factory`/`base-warehouse`/`base-material`/`base-unit`/`base-tax-rate`/`base-payment-term`/`base-delivery-term`）、7 个 Batch 3 视图（`system-menu`/`system-file`/`system-log-operlog`/`system-log-loginlog`/`base-category`/`base-project`/`base-price`）、5 个 Batch 4A 视图（`supplier-profile`/`supplier-contact`/`supplier-qualification`/`supplier-admission`/`supplier-cooperation`）、5 个 Batch 4B 视图（`supplier-classify`/`supplier-evaluation`/`supplier-risk`/`supplier-exit`/`supplier-portal-change`）、5 个 Batch 5A 视图（`procurement-req`/`procurement-pool`/`procurement-po`/`sourcing-project`/`sourcing-org`）、5 个 Batch 5B 视图（`sourcing-execution`/`sourcing-task-todo`/`sourcing-task-done`/`sourcing-rule`/`sourcing-method`）、`real-placeholder`、`design-demo`）；`setView(viewName)` 统一切换 `hidden` + `is-active`。
- 导航：`[data-nav]` + `data-nav-id` + `data-nav-group` + `data-view-target`；`handleNavClick` → `handleSetView(target, nav)` → `setActiveNav` + `updateBreadcrumb` + `setView`；移动端点击后关闭侧栏。
- 视图路由现状：`handleSetView` 已支持 `dashboard-real`、`message-real`、`system-user`、8 个 Batch 2A 视图（`system-role`/`system-post`/`system-dict`/`system-config`/`system-notice`/`system-coderule`/`base-company`/`base-group`）、8 个 Batch 2B 视图（`system-dept`/`base-factory`/`base-warehouse`/`base-material`/`base-unit`/`base-tax-rate`/`base-payment-term`/`base-delivery-term`）、7 个 Batch 3 视图（`system-menu`/`system-file`/`system-log-operlog`/`system-log-loginlog`/`base-category`/`base-project`/`base-price`）、5 个 Batch 4A 视图（`supplier-profile`/`supplier-contact`/`supplier-qualification`/`supplier-admission`/`supplier-cooperation`）、5 个 Batch 4B 视图（`supplier-classify`/`supplier-evaluation`/`supplier-risk`/`supplier-exit`/`supplier-portal-change`）、5 个 Batch 5A 视图（`procurement-req`/`procurement-pool`/`procurement-po`/`sourcing-project`/`sourcing-org`）、5 个 Batch 5B 视图（`sourcing-execution`/`sourcing-task-todo`/`sourcing-task-done`/`sourcing-rule`/`sourcing-method`）、`real-placeholder`、`design-demo`、`foundation`；旧 `dashboard`/`placeholder` 仅作兼容别名。`r5AddMenuItem` 按 `pageKey` 把首页/消息/用户管理映射到对应真实视图，且当 `window.SRM_R5ListEngine.has(pageKey)` 为真时映射到同名 `data-view`，46 个真实导航页均已有对应视图（不再有导航项落入 `real-placeholder`）；`app.js` 暴露 `window.SRM_R5UI` 供 Batch 2A/2B/3/4A/4B/5A/5B 引擎复用既有 Modal/Drawer/Toast/滚动锁（`openModal(id, trigger, options)` 新增可选 `{ keepDrawer: true }`，仅供 Batch 4A 详情 Drawer 内的只读提示保留父 Drawer；默认行为不变）；`handleSetView` 在引擎配置 `breadcrumb` 长度 >2 时拼接二级路径（支持 `系统管理 / 日志管理 / 操作日志` 三级面包屑）；`real-placeholder` 视图保留（展示真实名称/路由/权限 + UNVERIFIED 标识）作为后续未实现页面的兜底。
- 初始默认视图：`dashboard-real`（R5 真实首页结构 + DEMO 数据）；设计系统入口可进入 `foundation` 与 `design-demo`；旧 `placeholder` 视图退役但保留为不可达历史代码。
- 静态资源顺序：见 §1.1；`file://` 直接打开可用，无模块/构建依赖。

### 3.2 新增真实页面最小步骤（后续阶段，不在本轮执行）

1. **导航与视图**：在 `#sidebar` 增加或调整 `[data-nav]` 项（`data-nav-id`、`data-nav-group`、`data-view-target="<page-id>"`），并在 `.content-frame` 增加 `<div class="view" data-view="<page-id>" id="view-<page-id>" hidden>`；保留 `placeholder` 仅用于未核验菜单。
2. **视图路由**：优先在 `handleSetView` 增加显式 `target` 分支，或引入只读路由映射（`viewId -> { navId, parent, current }`）以替换硬编码；`setActiveNav` / `updateBreadcrumb` / `setView` 保持复用。
3. **数据边界**：新建 `prototype/data/<page>-demo.js`（IIFE、深冻结、单一 `window.SRM_<PAGE>_DATA`），放在 `app.js` 之前加载；无 `fetch`/存储/凭据；真实接入时替换该数据源即可。
4. **页面渲染与交互**：新建页面脚本（如 `prototype/pages/<page>.js`，仍为 IIFE + `defer`）或 `data-page-action` 委托，不要把页面逻辑继续堆进 `app.js`；复用现有 hooks（Modal/Drawer/Toast/Dropdown/表单/列表模式）。
5. **样式**：新增页面级 CSS（如 `prototype/styles/<page>.css`）并在 `patterns.css` 之后加载；只使用既有 tokens，避免覆盖全局 `.card`/`.table`/`.btn` 等基础类；视觉变化须经设计评审。
6. **边界与验证**：保持 Logo 170×24、10 个 BASELINE 品牌色、既有 3 个视图与 11 个占位菜单不回归；三视口（1440/1024/390）无横向溢出、无 console error/warning、无 pageerror、无外部请求；页面内容在 Researcher 采集证据前保持 DEMO/UNVERIFIED 标识。

## 4. 当前架构评估（结论与风险）

### 4.1 组件复用结论

- 复用基础成熟：Button/Input/Select/Textarea/Tag/Badge/Notice/Toast/Modal/Drawer/Dropdown/Table/Pagination/Empty/No-result/Loading/Error/Retry/Form validation/Filter 均已有明确类名与 hooks，且由 `foundation.css`、`app.css`、`patterns.css`、`dashboard.css` 分层承载。
- `dashboard.css` 与 `patterns.css` 已按页面/模式拆分；`foundation.css` 保持公共基础与展示样张；`app.css` 仅保留交互/可访问性补丁（89 行），分层基本清晰。
- 需注意：`index.html` 中 `foundation` 展示区仍保留大量静态展示样张（组件演示内容），属于设计基础页，不应被当作真实页面模板直接复制。

### 4.2 框架扩展性结论

- 单页三视图 + 事件委托的架构对当前 DEMO 规模足够，`file://` 兼容且无构建依赖。
- 主要扩展风险：`handleSetView` 硬编码视图分支；`app.js` 单 IIFE 已约 2054 行，后续每加页面都改同一文件会提高耦合与回归成本；新增页面应使用独立脚本与数据模块，仅在 `handleSetView` 做最小路由接线。
- 新页面若使用新 `.drawer` / `.modal` / `[data-dropdown]` / `[data-action]` 结构，现有委托会自动接入；但新增 `data-page-action` 类自定义动作需自建委托或加入统一事件路由。

### 4.3 CSS 重复、覆盖与硬编码检查

- **跨文件重复**：未发现完全相同的 selector + declaration 复制（自动扫描 0 组）；同名选择器跨文件主要是**有意的覆盖层**：
  - `app.css` 覆盖 `foundation.css`：`.toast`（`pointer-events:none`、≥1081px 顶部避让）、`.dropdown-item:focus-visible`（补充 inset 焦点环）、`.sidebar-brand` / `.sidebar-backdrop`（≤1080px 移动布局/指针）、`.sidebar-close`（新增）、`body.is-scroll-locked`、`.card.is-dropdown-open`、`.field-error/.field-success[hidden]`。
  - `patterns.css` 新增 `.sr-only`、组件 `[hidden]` 规则、`.pattern-filter*`、`.sort-btn`、`.state-error`、`.form-error-summary`；`dashboard.css` 新增 `.badge-demo` 与 Dashboard 专用类。
- **重复块**：各文件内未发现完全重复的 rule block；同一选择器多次出现主要来自 `@media (max-width:1080/760px)` 响应式覆盖与 `@supports not` fallback，属于预期分层。
- **潜在冲突点（低风险，已确认当前无视觉冲突）**：CSS 依赖加载顺序（`tokens → foundation → app → dashboard → patterns`）；后续新增样式必须放在后面或限定作用域，避免覆盖公共类。`.table-scroll` 的 `overflow-x:auto` 会裁剪内部绝对定位 Dropdown（见 `design/STYLE_GUIDE.md` §7 已知提示，当前 Dropdown 示例在卡片内未放入 `.table-scroll`）。
- **硬编码颜色（中风险视觉债务，未改动）**：`foundation.css` 约 43 行、`dashboard.css` 3 行、`app.css` 3 行存在直接 `#hex`/`rgba()`（如 `#f7f9fc`、`#ffffff`、`rgba(20,45,73,...)`），未全部走 tokens；因属于既有视觉设计，改动有视觉回归风险，建议后续统一 token 化并做截图对比。
- **未使用/预留项（低风险，保留）**：`.btn-lg`、`.dropdown-divider` 为文档化可复用变体，当前 HTML 未使用；`--chart-2-soft`、`--chart-tooltip-background` 为预留图表 token（`--chart-2/3/4` 由 `app.js` 运行时通过 `var(--chart-*)` 使用，静态扫描未计入）；`--chart-2-soft` 等保留符合 tokens 契约，未删除。
- **未发现需要安全去重的明显重复规则**；本轮不做 CSS 重构，避免影响 485 项既有回归与视觉基线。

### 4.4 JS 耦合与一致性评估

- **职责分区**：`app.js` 内部按注释分为 Sidebar（约 108–208）、Modal（210–297）、Drawer（300–437）、Toast（439–458）、Dropdown（460–670）、Form validation（672–934）、Component list pattern（936–1236）、Dashboard renderer（1238–1770）、Views/nav（1772–1848）、Event wiring（1850–1993）、Init（1995–2054）。
- **耦合/重复观察**：
  - 所有模块共享顶层 `shell/sidebar/toast/mobileQuery`、`showToast`、`openModal/closeModal`、`openDrawer/closeDrawer`、`handleSetView`，这是当前单页原型的轻量优势，但也是单文件膨胀的原因。
  - DOM 构建 helper 有两套：Dashboard 使用 `dashEl` / `dashSvg` / `dashIcon`，组件列表使用直接 `document.createElement` + 少量重复文本节点代码；可在真实页面阶段提取公共 `el/text/icon` helper，本轮不改以免触碰已测行为。
  - `handleDemoAction` 同时处理组件示例（`reset-no-result`）、Dashboard（`new-demo/open-todo/quick-action/view-all-todos/load-more-activities`）；`handleComponentAction` 处理通用组件（`retry-demo/reset-error-demo/reset-filter-empty`）；建议后续按页面拆分到独立脚本或动作注册表。
  - `componentListState` 为单例对象，仅适合当前单个列表模式；多列表页面需按容器实例化状态。
- **交互一致性评估（已验证）**：
  - Modal/Drawer：均支持打开移除 `hidden` + 状态类/`data-open` + 焦点进入 + Tab 焦点陷阱 + Esc/遮罩/按钮关闭 + 焦点返回触发按钮 + 共享 `syncScrollLock`；`openModal` 关闭已开 Drawer，`openDrawer` 关闭已开 Modal/移动侧栏，`openMobileDrawer` 关闭已开 Drawer/Modal，互斥一致。
  - Dropdown：`aria-expanded`/`hidden`/`data-open` 同步、方向键/Home/End/Enter/Space/Esc/外部点击、选中态与焦点返回一致；点击外部关闭不抢焦点。
  - Toast：单节点 `#toast`、2.4s 自动隐藏、`pointer-events:none`、移动侧栏打开时隐藏以避免覆盖底部状态卡；Modal/Drawer 层级（Modal 50 / Drawer 45 / Toast 60）正常。
  - Esc 顺序统一：Modal → Drawer → Dropdown → 移动侧栏。
- **已记录但未修复的边界（不影响当前验收）**：
  - 移动侧栏打开时仅通过焦点进入 + `inert` 关闭态管理，没有像 Modal/Drawer 那样的 Tab 焦点陷阱，也未将 `app-frame` 设为 `inert`；设计规范 §10 期望“焦点陷阱”，建议后续补齐（中风险可访问性改进）。
  - 多个 Drawer 同时打开时 `getOpenDrawers()` 按 DOM 顺序取最后一个，而非打开顺序；正常 UI 的遮罩已阻止叠加，但程序化/未来多抽屉场景应增加抽屉互斥或打开栈（低风险）。
  - `openModal` 不主动关闭移动侧栏（正常点击路径被侧栏/遮罩阻挡；`openDrawer` 会关闭侧栏），建议后续统一为互斥策略（低风险）。
  - `.table-scroll` 容器 `tabindex="0"` 可聚焦但未定义显式 `:focus-visible` 样式（依赖浏览器默认），建议后续补焦点环（低风险）。
- **死代码**：`app.js` 91 个内部函数均有引用；无 `console`/`debugger`/`innerHTML` 代码调用；未发现需要删除的死函数。

### 4.5 DEMO 替换难易度与边界

- **已数据驱动**：Dashboard 全部内容（KPI/趋势/分布/待办/活动/快捷入口/提醒）由 `window.SRM_DEMO_DATA` 渲染；通用列表 12 条记录由 `window.SRM_COMPONENT_DEMO_DATA` 渲染；数据与 UI 已分离，且两处均使用 DOM API + `textContent`，无 `innerHTML`。
- **仍为静态 HTML 的内容**：`foundation` 组件展示区（色彩/排版/间距/按钮/输入/旧 Table 示例/Modal/Drawer 示例/Loading/No-result 静态样张）与 `placeholder` 占位视图（筛选区/列表区静态骨架）；这些是**设计基础展示与 UNVERIFIED 占位**，不是真实业务页面，不应直接替换成真实数据。
- **真实页面替换建议**：
  1. 保持 `foundation`/`placeholder` 不动，为新页面新增独立 `[data-view]`、`data-*.js`、页面脚本与页面 CSS（见 §3.2）。
  2. 将真实页面所需数据全部收敛到 `window.SRM_<PAGE>_DATA`（先 DEMO，采集后替换为真实数据适配层）；模板仅保留 `<noscript>` / 加载失败占位。
  3. 交互 hooks 复用现有 `data-action` / `data-modal-target` / `data-drawer-target` / `data-dropdown-*` / `data-toast-message`；页面专属动作使用独立命名空间（如 `data-page-action`）并在页面脚本注册，避免继续扩大 `handleDemoAction`。
  4. 页面替换验收前保持 `UNVERIFIED`/`DEMO` 标识；只有 Researcher 提供 URL/截图/观察证据后才可标记 `VERIFIED`，并同步更新 `design/PAGE_INVENTORY_TEMPLATE.md` 与导航映射（`design/STYLE_GUIDE.md` 由设计侧维护）。

## 5. 本轮已实施优化

- **代码/样式/HTML 改动：无**。本轮仅新增本文件 `prototype/ARCHITECTURE.md`。
- 原因：审计未发现可直接安全修复的明显 bug、未使用函数或跨文件重复规则；CSS 同名选择器均为有意覆盖层，未使用类/tokens 属于文档化预留；清理或重构会改变既有视觉/测试契约（当前 485 项回归依赖），风险高于收益。上述边界与建议均记录在 §4，供真实页面阶段按优先级处理。

## 6. 回归与验证方法（后续改动必跑）

1. 环境：Python Playwright + 系统 Edge `channel="msedge"`（headless），`file://` 打开 `prototype/index.html`；测试脚本/截图放系统临时目录，不提交仓库。
2. 视口：`1440×1000`、`1024×900`、`390×844`。
3. 既有回归基线：485 项（59 基础 + 96 Glassmorphism + 118 Wave 1 + 113 Wave 2 + 99 BLOCKED 通用组件），全部需通过；当前本地资源请求应为 10 个（`index.html`、5 个 CSS、3 个 JS、`../assets/ming-logo.svg`）。
4. 必查：无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求；Logo natural/rendered 170×24；Modal/Drawer/Dropdown/Toast/表单/列表/Error-Retry/Dashboard 交互无回退；11 个旧菜单仍为 placeholder。
5. 本轮无代码改动，仅做快速页面加载冒烟确认（详见任务报告）；QA 可按上述 485 项独立复验。
