# 页面级交付记录 · `system-file`（系统管理 / 文件管理）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 3（树形/日志/文件/宽表特殊批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `system-file` / 文件管理 |
| 所属模块 / 原菜单 | 系统管理 / 系统管理 > 文件管理（MENU_TREE 排序 10） |
| 原路由 / 组件 / 权限标识 | `/system/file` · `system/file/index` · `system:file:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「系统管理 > 文件管理」→ `data-view="system-file"` / `#view-system-file` / `data-page-key="system-file"`；导航 leaf id `system-file` 的 `data-view-target` 由 `real-placeholder` 映射为 `system-file`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（页头 + 1 字段筛选 + 8 列 + 共 1 条分页、无每页条数选择）+「上传文件」入口（安全占位）+ 行内「打开」「删除」（打开安全占位、删除确认 + 本地 DEMO 移除）；无详情/无编辑/无更多 |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统筛选 文件名、按钮 搜索/重置/上传文件、8 列、行内 打开/删除、分页 共 1 条 `VERIFIED`；上传文件真实交互（系统文件选择/上传结果）、打开行为、删除确认/结果、查询/分页结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 系统管理表·文件管理行；`raw/pages/system-file-ex.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/system-file.png`（列表，1 行）；截图含文件记录（文件名列截图中为空），本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「文件管理」；面包屑「系统管理>文件管理」；筛选：文件名[input ph=文件名] + 「搜索」「重置」；「上传文件」蓝色主按钮（带上传图标）位于筛选卡下方独立按钮条；表格 8 列：ID、文件名、类型、大小、业务类型、存储、上传时间、操作；首屏 1 行；**文件名单元格在截图中为空白**；类型列文本 `xlsx`（无点号扩展名）；大小列文本 `14.4 KB`；业务类型列空白；存储列文本 `minio`；上传时间 `2026-12-15 16:05:43`（`YYYY-MM-DD HH:mm:ss`）；行内「打开」（蓝）「删除」（红）；分页「共 1 条 1 前往 页」（**无每页条数选择**）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 上传文件入口 | 点击后**未出现页面内弹窗**（未采集到弹窗结构/字段）；按同系统惯例为触发浏览器/系统文件选择后上传，属未验证行为（`UNVERIFIED`）——原页无「上传文件」弹窗记录；新 UI 仅保留入口与只读提示，不打开真实文件选择、不上传 |
| 证据差异与限制 | `raw/pages/system-file-ex.txt` filters 末项 `"[]"` 为残留，按 1 个有效筛选字段处理；无状态列/无标签；文件名列为空（原数据缺失或渲染截断，`UNVERIFIED`）；上传文件点击行为/弹窗/字段/上传结果、打开行为（新窗口/下载/预览）、删除确认/结果、查询/分页交互、Loading/Empty/Error、其他角色权限均未采集（`UNVERIFIED`）；不抄录真实文件记录 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 系统管理 > 文件管理；`/system/file`；`system:file:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「文件管理」；面包屑「系统管理>文件管理」 | 页面加载 | `system-file.png` | `VERIFIED` |
| `F-03` | 筛选：文件名 | 文本输入，ph=文件名 | 筛选卡 | `system-file-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `system-file.png`；`FUNCTION_INVENTORY.md` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-05` | 上传文件入口 | 「上传文件」按钮（独立按钮条）；点击后无页面内弹窗记录（系统文件选择/上传行为未采集） | 按钮条 | `system-file.png`；`FUNCTION_INVENTORY.md` | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-06` | 表格列 | 8 列：ID、文件名、类型、大小、业务类型、存储、上传时间、操作 | 主内容区 | `system-file-ex.txt`；`system-file.png` | `VERIFIED` |
| `F-07` | 文件名列 | 文件名展示（截图首行文件名为空白） | 文件名列 | `system-file.png` | 结构 `VERIFIED` / 空值原因 `UNVERIFIED` |
| `F-08` | 行内打开 | 行内「打开」（蓝；未点击；打开方式未采集） | 操作列 | `FUNCTION_INVENTORY.md`；`system-file.png` | 按钮 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-09` | 行内删除 | 行内「删除」（红；未点击；确认/结果未采集） | 操作列 | `FUNCTION_INVENTORY.md`；`system-file.png` | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-10` | 分页 | 共 1 条、1 页、上一页/下一页、前往页；无每页条数选择 | 表格底部 | `system-file.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-11` | 权限/可见性 | `system:file:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-12` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-13` | 全局 Shell | 顶部多页签「文件管理」；手风琴侧栏 | 全局框架 | `system-file.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 文件名列 | 列表唯一标识「文件名」在截图中为空白，用户无法识别文件；无空值占位/说明 | 中 | `system-file.png`（第 1 行文件名为空） | 新 UI 文件名为主要文本列：空值显示 `-` + `title`；DEMO 使用中性文件名；不编造真实文件名 |
| `UX-02` | 页面分区 | 筛选卡与「上传文件」独立按钮条分离；无页面标题区，面包屑下直接是筛选卡 | 中 | `system-file.png` | `.page-head`（H1+说明+DEMO 徽标+主操作「上传文件」）；筛选与表格同列卡片节奏，去掉独立按钮条 |
| `UX-03` | 行内操作 | 打开（蓝）/删除（红）纯文本链接无图标/分隔，删除无确认证据 | 中 | `system-file.png` | 保留动作与文案；删除 danger 语义 + 二次确认；文字+颜色双通道 |
| `UX-04` | 上传文件入口 | 上传入口无页面内弹窗结构记录（系统文件选择/上传未采集）；直接触发真实文件选择/上传存在不可控风险 | 中 | `FUNCTION_INVENTORY.md`；§7 | 保留入口（页头主按钮），点击仅打开只读提示「上传文件（未采集）」，**不打开真实文件选择、不上传** |
| `UX-05` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（`prototype/pages/r5-list-engine.js`、`data-r5a-*`、`storeKey:'r5-batch3'`），所需最小扩展见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="system-file" id="view-system-file" data-page-key="system-file" data-demo-view="true" hidden>`；面包屑「系统管理 / 文件管理」；`data-perm="system:file:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `SYSTEM · FILES`、H1「文件管理」、说明「文件记录查询、打开与删除（本地静态原型，全部为 DEMO 演示数据；上传/打开行为未采集）」、`DEMO 演示数据` 徽标；右侧主操作「上传文件」（`data-r5a-action="open-upload"`，`aria-haspopup="dialog"`）。
- 顺序：筛选卡（文件名 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（固定 10 条/页，**无每页条数下拉**）。无详情抽屉、无编辑、无更多。
### 9.4.2 筛选与表格（8 列）
- 筛选：`[name="fileName"]` input（label「文件名」，ph=文件名）；文本包含匹配（DEMO）；查询/重置回第 1 页；Enter 提交。
- 8 列全保留、顺序不变：ID（muted 等宽）、文件名（主文本弹性截断 + `title`，空值显示 `-`）、类型（文本，如 `xlsx`）、大小（等宽右对齐，如 `12.5 KB`）、业务类型（文本，空值 `-`）、存储（文本，如 `minio`）、上传时间（等宽 `YYYY-MM-DD HH:mm:ss`）、操作（`.is-actions` 右对齐，`打开` info 蓝 / `删除` danger）。
- 行操作：`打开`（`[data-r5a-row-action="open"]` → `#file-open-modal` 只读提示，见 §9.4.3）、`删除`（`[data-r5a-row-action="delete"]` → `#r5a-confirm-modal` + 本地 DEMO 移除）。
- DEMO：1 条中性记录（对齐原页 1 条）：`id:1`、`fileName:'示例文件 01.xlsx'`、`fileType:'xlsx'`、`fileSize:'12.5 KB'`、`bizType:'示例业务'`、`storage:'minio'`、`uploadedAt:'2026-12-20 16:05:43（示例）'`；分页「共 1 条（DEMO）」+ 1 页；筛选无匹配 → No-result（含重置）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 上传文件 / 打开 / 删除（安全占位）
- **上传文件**：点击页头「上传文件」→ `#file-upload-modal` 只读提示 Modal（`role="dialog"`，标题「上传文件（未采集）」，说明「旧系统上传文件点击后未出现页面内弹窗，系统文件选择/上传接口/字段/结果均未采集（UNVERIFIED）；本原型仅保留入口演示，不打开真实文件选择、不上传任何文件。」按钮「知道了」）；**不创建 `<input type="file">`、不触发系统文件选择、不发起请求**。
- **打开**：`#file-open-modal` 只读提示 Modal（标题「打开文件（未采集）」，说明「真实打开方式（新窗口/下载/预览）与文件地址未采集（UNVERIFIED）；本原型不打开真实文件、不请求地址。」按钮「知道了」，焦点返回触发按钮）。
- **删除**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「删除文件（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅从本地 DEMO 内存移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」；取消/Esc/遮罩不改数据。
### 9.4.4 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch3/system-file-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH3_DEMO['system-file']）
window.SRM_R5_BATCH3_DEMO = window.SRM_R5_BATCH3_DEMO || {};
window.SRM_R5_BATCH3_DEMO['system-file'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: null, // 单个文本筛选（fileName），无下拉选项
  rows: [ { id: 1, fileName: '示例文件 01.xlsx', fileType: 'xlsx', fileSize: '12.5 KB', bizType: '示例业务', storage: 'minio', uploadedAt: '2026-12-20 16:05:43（示例）', demo: true } ],
  form: {}, detail: null, moreMenu: null
});
```
### 9.4.5 共享引擎复用与最小扩展（供 Prototyper lead）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（7 个 canonical pageKey）；每页 worker 只写 `prototype/pages/system-file.js` 与 `prototype/data/r5-batch3/system-file-demo.js`。
- **最小引擎扩展**：`①` `getData` 支持 `storeKey:'r5-batch3'`（先查 `window.SRM_R5_BATCH3_DEMO` 再回退 2B/2A）；`②` **通用只读提示动作**：`handleRowAction` 在 `config.notes[action]` 存在时调用 `openNote(p, action, trigger)`（不再仅限 `testNumber/dictType/noticeTitle` 硬编码），用于 `open`；`③` **页头主操作只读提示**：`primaryAction:{key:'open-upload', label:'上传文件', note:'upload'}`（`config.notes.upload` 定义 `#file-upload-modal` 标题/说明；点击打开 note 而非 create，不渲染 `#...-form`/无提交）；其余沿用：1 字段筛选、8 列、`pagination:{pageSize:10, pageSizes:null}`、`rowActions:['open','delete']`、`moreMenu:null`、`notes`、`#r5a-confirm-modal`。
- **本页 hooks**：根 `[data-r5a-page="system-file"]`；筛选 `form[data-r5a-filter="system-file"]`（`name="fileName"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count="system-file"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="system-file"]`/`[data-r5a-tbody="system-file"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="system-file"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`；**无 page-size**）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；上传 `[data-r5a-action="open-upload"]` → `#file-upload-modal`；行操作 `[data-r5a-row-action="open"|"delete"][data-row-id]`；打开提示 `#file-open-modal`；确认 `#r5a-confirm-modal`；无 drawer/more/create-form。配置：`pageKey:'system-file', prefix:'file', breadcrumb:['系统管理','文件管理'], perm:'system:file:list', filter, columns[8], pagination:{pageSize:10, pageSizes:null}, rowActions:['open','delete'], moreMenu:null, create:null, primaryAction:{key:'open-upload', label:'上传文件', note:'upload'}, detail:null, notes:{upload:{id:'file-upload-modal',...}, open:{id:'file-open-modal',...}}, demoDataKey:'system-file'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 8 列全显；1024×900 列宽收紧、文件名截断；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、弹窗全宽、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、链接按钮可键盘聚焦、Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 提示弹窗注明「行为未采集（UNVERIFIED）」；文件名/业务类型/时间全为中性 DEMO 值。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：上传文件点击后的真实交互（系统文件选择/上传弹窗/字段/进度/结果）；打开行为（新窗口/下载/预览/地址）；删除确认与结果；文件名列为空的原因；查询/分页/重置结果；分页无每页条数选择是否为设计（按证据保留）；真实文件记录；其他角色权限。待 owner 确认（不阻塞）：上传为页头主按钮 + 只读提示；打开为只读提示；文件名空值兜底 `-`；DEMO 1 条记录。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 系统管理 > 文件管理；`/system/file`；`system:file:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-system-file`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「文件管理」；面包屑「系统管理>文件管理」 | 标题/面包屑 | `.page-head` H1 + 面包屑 + DEMO 徽标 | 视图切换同步 | 保留 + 层级优化（UX-02） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：文件名 input（ph=文件名） | 关键字筛选 | `input[name="fileName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-05` | 「上传文件」按钮（系统文件选择，无页面内弹窗） | 上传文件（未采集） | 页头 `.btn-primary`「上传文件」→ `#file-upload-modal` 只读提示 | 仅说明未采集；**不打开真实文件选择/不上传** | 保留入口 + 安全占位（UX-04） | 覆盖（安全占位） | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-06` | 表格 8 列 | 列表展示 | `.data-table[data-r5a-table="system-file"]` 8 列 | 1 条 DEMO 渲染 | 保留列/顺序 | 覆盖 8/8 | `VERIFIED` |
| `F-07` | 文件名列（截图空白） | 文件标识展示 | 主文本列，空值 `-` + `title` | 显示中性 DEMO 文件名 | 保留列；修复空值无兜底（UX-01） | 覆盖 | 结构 `VERIFIED` / 空值原因 `UNVERIFIED` |
| `F-08` | 行内「打开」 | 打开文件（未采集） | `[data-r5a-row-action="open"]` → `#file-open-modal` 只读提示 | 仅提示「打开方式/地址未采集（UNVERIFIED）」，不打开/不请求 | 保留入口 + 安全占位 | 覆盖（安全占位） | 按钮 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-09` | 行内「删除」 | 行删除（未采集） | `.link-btn--danger` → `#r5a-confirm-modal` | 确认后仅本地 DEMO 移除该行 + Toast | 保留动作 + danger/确认（UX-03） | 覆盖（安全占位） | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-10` | 分页（共 1 条/1 页/无条数选择/前往） | 分页 | `nav[data-r5a-pagination]`（1 条→1 页；无每页条数下拉） | 本地分页；筛选回页 1 | 保留结构（含无条数选择） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-11` | 权限 `system:file:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-12` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-13` | 顶部多页签「文件管理」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch3/system-file-1440x1000.png` | `#view-system-file` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch3/system-file-390x844.png` | `#view-system-file` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch3/system-file-upload-notice-1440x1000.png` | `#view-system-file` 弹窗/抽屉/面板/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch3/system-file-open-notice-1440x1000.png` | `#view-system-file` 弹窗/抽屉/面板/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 3 七页验收 **556/556 PASS**（1440×1000 184 项、1024×900 186 项、390×844 186 项；窄屏多 2 项左树折叠入口断言）；同轮回归 **303/303 PASS**（每视口 101 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + 消息页确认 + foundation/design-demo + 剩余真实占位）。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。
> QA 阻断修复（2026-12-24）：行内「打开」按钮标签由原始 key `open` 修正为「打开」（引擎 `ACTION_LABELS` 补 `open: '打开'`，仅改标签、不改点击行为）；新增专项复测 **72/72 PASS**（三视口各 24 项：行内按钮文本「打开」、点击仍打开 `#file-open-modal` 只读提示、DOM 无 `input[type=file]`、3B 页面无未映射英文动作标签、无溢出/日志/存储），并同轮重跑 Batch 3 **556/556 PASS**、回归 **303/303 PASS**；本轮无视觉变化，未重拍截图。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗或 Drawer/校验/焦点/行操作/更多菜单/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 1 字段筛选（文件名）、8 列、1 条 DEMO、1 页分页无每页条数、无操作列缺失（打开/删除）；页头「上传文件」打开 `#file-upload-modal` 只读提示（DOM 无 `input[type=file]`、不打开文件选择）、行内「打开」`#file-open-modal` 只读提示；删除确认 + 本地移除后计数「共 0 条示例（DEMO）」；文件名空值兜底 `-`。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：无 input[type=file]、上传/打开只读提示、8 列、单行分页、删除本地移除 |
| `T-02` | QA 阻断修复复测：行内「打开」标签、打开/上传只读提示、无 file input、3B 动作标签 | 1440/1024/390 | 行内按钮文本为「打开」；点击打开只读提示；DOM 无 `input[type=file]` | 三视口各 24/24 PASS（标签「打开/删除」、`#file-open-modal` 只读、无 `input[type=file]`、3B 无未映射英文动作标签、无溢出/console/pageerror/外部请求） | `PASS` | Playwright + Edge / 2026-12-24 | QA 阻断缺陷 1 修复验证 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1/`data-perm="system:file:list"`；1 字段筛选（文件名）+ 查询/重置/Enter/No-result；8 列全部可见/可达、操作列 sticky；1 条 DEMO、分页「共 1 条/第 1/1 页」、无每页条数下拉、上下页禁用；页头「上传文件」→ `#file-upload-modal` 只读提示（DOM 无 `input[type=file]`、不打开文件选择、不上传）；行内「打开」→ `#file-open-modal` 只读提示；删除确认（默认焦点「取消」）+ 仅本地 DEMO 移除至 0 行；空文件名兜底 `-`；无详情/编辑/更多；Loading/Empty/Error+Retry 示例正常 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选/按钮文本与 R2 V2 证据及 §9.4 一致；行内动作为「打开/删除」；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；写入/上传类操作仅只读提示或确认弹窗，无真实文件选择/上传/打开；未验证项保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置；上传/打开提示 Modal 与删除确认的焦点陷阱/Esc/遮罩关闭/焦点返回/滚动锁；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位，与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；表格仅容器内滚动、操作列 sticky；Modal 不溢出；Logo 170×24；本地 64 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 3 设计；本页 §9.6 截图 `r5-batch3/system-file-*.png` 全部存在且为 DEMO 数据；本轮修复仅改动作标签文案、无视觉布局变化，未重拍 28 张 r5-batch3 截图；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/真实文件/存储对象/人员/电话等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/API；无真实上传/下载/写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 84/84 通过（三视口）；Batch 3 首轮 709 项：700 通过 / 9 失败（本页 6 项失败归为缺陷 1），修复后独立复验 709/709 通过 + 专项修复探针 36/36（含行内「打开」标签、打开只读提示、无 `input[type=file]`、无外部请求）；回归 Batch 2A 1236/1242、2B 1364/1370、2.1 286/292（18 项失败均为脚本过期统计基线：资源数 64、剩余真实占位 20；页面级断言全通过）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `QA-B3-01 已修复并复验通过` | 首轮：行内按钮显示原始 key `open` 而非「打开」（`prototype/pages/r5-list-engine.js` `ACTION_LABELS` 缺 `open`）。修复：补 `open: '打开'`（仅改标签、不改点击行为）。复验：三视口按钮文本为「打开」、点击打开 `#file-open-modal` 只读提示、DOM 无 `input[type=file]`、无外部请求；本页 84/84 + 专项探针通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/按钮/分页结构；上传/打开/删除交互 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/system-file.js` + `prototype/data/r5-batch3/system-file-demo.js` + 共享 `r5-list-engine.js`（E1–E9 扩展）/ `r5-batch3.css`；自测 556/556 PASS（见 §9.7）；QA 阻断缺陷修复 2026-12-24（行内「打开」标签映射）；独立 QA 首轮 709 项（700 通过/9 失败，2 项缺陷）→ 修复后独立复验 709/709 通过（本页 84/84）、专项修复探针 36/36，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；上传真实交互（系统文件选择/上传结果）、打开行为、删除确认/结果、查询/分页结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
