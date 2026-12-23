# 页面级交付记录 · `system-post`（系统管理 / 岗位管理）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 2A（标准列表/配置页批量设计）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-23；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `system-post` / 岗位管理 |
| 所属模块 / 原菜单 | 系统管理 / 系统管理 > 岗位管理 |
| 原路由 / 组件 / 权限标识 | `/system/post` · `system/post/index` · `system:post:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「系统管理 > 岗位管理」→ `data-view="system-post"` / `#view-system-post` / `data-page-key="system-post"`；导航项 `data-view-target` 由 `real-placeholder` 映射为 `system-post`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | 精简列表页 **无筛选表单、无分页器**（证据驱动，不硬加）+ B4 新增表单（短 Modal 520px，D-16 5 字段短表单）；无详情/无更多 |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-23） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统列表结构（无筛选/无分页）、6 列、行操作、新增弹窗字段/控件/选项 `VERIFIED`；编辑/删除/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-23（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 系统管理表·岗位管理行、§3 新增岗位；`raw/pages/system-post-ex.txt`、`raw/v2/add-system-post.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/system-post.png`（列表，5 行）、`screenshots/add-system-post.png`（新增弹窗）；截图含真实岗位名称/编码/排序/备注，本记录与原型不抄录（`VERIFIED`） |
| 列表页观察 | 标题「岗位管理」；面包屑「系统管理>岗位管理」；**无筛选区/无查询表单/无搜索重置按钮**；「+ 新增」按钮位于表格上方（截图与表格同处卡片区域）；**无分页器**；表格 6 列：岗位编码、岗位名称、排序、状态、备注、操作（**无 ID 列**）；首屏 5 行；状态 Tag「正常」（绿色描边）；行内「编辑」（蓝）「删除」（红）；顶部多页签「岗位管理」+ 手风琴侧栏（`VERIFIED` 结构） |
| 新增岗位弹窗（仅打开后取消） | 标题「新增岗位」；5 字段：`*岗位名称`[input ph=请输入岗位名称]、`*岗位编码`[input ph=请输入岗位编码]、`*显示顺序`[number 步进器，截图默认 6]、状态[radio 正常(默认)/停用]、备注[textarea]；底部「取消」「确定」；窄单列、标签右对齐（`VERIFIED` 字段/必填/控件/按钮；提交结果 `UNVERIFIED`） |
| 证据差异与限制 | `raw/pages/system-post-ex.txt` 的 filters、btns 均为空数组、pager 为空串，与截图一致（确认无筛选/无分页）；编辑表单、删除确认/结果、新增提交、Loading/Empty/Error 均未采集（`UNVERIFIED`）；不抄录真实岗位名称/编码/备注；「显示顺序」列表列名为「排序」、弹窗字段名为「显示顺序」（同一概念，按证据分别保留文案） |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 系统管理 > 岗位管理；`/system/post`；`system:post:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「岗位管理」；面包屑「系统管理>岗位管理」 | 页面加载 | `system-post.png` | `VERIFIED` |
| `F-03` | 无筛选/无查询表单 | 页面无筛选字段、无「搜索/重置」按钮（证据为空） | — | `system-post-ex.txt`；`system-post.png` | `VERIFIED`（无筛选；不硬加） |
| `F-04` | 新增入口 | 「+ 新增」按钮（表格上方） | 页面 | `FUNCTION_INVENTORY.md`；`system-post.png` | `VERIFIED` |
| `F-05` | 新增岗位弹窗 | 5 字段（3 必填）+ 取消/确定；仅打开/取消 | 「新增」 | `add-system-post.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-06` | 表格列 | 6 列：岗位编码、岗位名称、排序、状态、备注、操作（无 ID） | 主内容区 | `system-post-ex.txt`；`system-post.png` | `VERIFIED` |
| `F-07` | 状态标签 | 状态列 Tag「正常」 | 状态列 | `system-post.png` | `VERIFIED`（已观察） |
| `F-08` | 行内操作 | 编辑、删除（均未点击） | 操作列 | `FUNCTION_INVENTORY.md`；`system-post.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-09` | 无分页器 | 截图与提取均无分页器/条数统计控件 | — | `system-post-ex.txt`；`system-post.png` | `VERIFIED`（无分页；不硬加） |
| `F-10` | 权限/可见性 | `system:post:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-11` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-12` | 全局 Shell | 顶部多页签「岗位管理」；手风琴侧栏 | 全局框架 | `system-post.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 页面层级 | 无页面标题区与说明，面包屑下直接是「+ 新增」与表格；页面语义与主操作层级弱 | 低 | `system-post.png` | `.page-head`（H1「岗位管理」+ 说明 + DEMO 徽标 + 主操作「新增岗位」），表格卡独立；不新增筛选/分页 |
| `UX-02` | 行内操作 | 编辑（蓝）/删除（红）为纯文本链接，无分隔/图标，破坏性操作权重与普通操作接近 | 中 | `system-post.png` | 保留动作与文案；删除 danger 语义 + 二次确认；文字+颜色双通道 |
| `UX-03` | 新增弹窗 | 5 字段窄单列、标签右对齐，无分组与错误摘要证据；显示顺序用步进器默认值 6 无说明 | 低 | `add-system-post.png` | 短 Modal 520px、label 在上、必填 + 错误摘要；显示顺序默认 1（DEMO 中性，真实默认/生成规则 `UNVERIFIED`） |
| `UX-04` | 检索可用性（设计机会） | 页面无筛选、无分页器；真实数据仅 5 行时可用，数据量增长后的检索/分页表现未观察（`UNVERIFIED`） | 低（设计机会） | `system-post.png`；§7 | 按 owner 要求保持无筛选/无分页布局，不硬加；表头提供计数说明；不虚构搜索/分页 |
| `UX-05` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error | 低（设计机会） | §7 | 复用 `.skeleton-table`/`.empty-state`/`.state-error`（无筛选故无 No-result 场景，Empty 覆盖） |

## 9.4 新页面设计方案（PROPOSED，待实现）

> 全部数据为 DEMO；无 API/localStorage/真实写入；共享列表页引擎与页面模块契约见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="system-post" id="view-system-post" data-page-key="system-post" data-demo-view="true" hidden>`；面包屑「系统管理 / 岗位管理」；`data-perm="system:post:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `SYSTEM · POSTS`、H1「岗位管理」、说明「岗位编码与显示顺序配置（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧主操作「新增岗位」（`data-r5a-action="open-create"`）。
- 主体顺序：**无筛选卡** → 表格卡（工具行：计数「共 N 条（DEMO）」`aria-live`，不重复新增按钮；表格 6 列）→ **无分页器**（对齐截图与提取的「无筛选/无分页」，不硬加）。无详情抽屉、无更多菜单。

### 9.4.2 表格与 DEMO
- 6 列全保留、顺序不变（无 ID 列）：岗位编码（等宽 mono 不换行）、岗位名称（主文本）、排序（数字居中/右对齐）、状态（`.tag` 文字+圆点）、备注（弹性截断 + `title`）、操作（`.is-actions` 右对齐）；状态语义（D-10）：正常 `.tag-success` / 停用 `.tag-neutral`；行操作仅 `编辑`（`.link-btn`）与 `删除`（`.link-btn--danger`）。
- DEMO：10 条中性记录（编码 `DEMO_POST_01…10`、名称 `示例岗位 01…10`、排序 1–10、正常×8/停用×2、备注「示例备注（DEMO）」）；**全部在单页内渲染，不显示分页器**（原页 5 条，DEMO 扩充仅用于演示行渲染与状态标签，标 DEMO）；空态 / Loading / Error 只替换表格数据区。

### 9.4.3 新增岗位弹窗（短 Modal 520px，D-16）
- `#post-modal.modal[role="dialog"][aria-modal="true"][aria-labelledby="post-modal-title"][hidden]`，宽 `min(520px,100%)`（≤760px 全宽 padding 12px），body 内滚动；触发 `data-r5a-action="open-create"`。
- 表单 `#post-form[data-r5a-form="system-post"]`，单列：`*岗位名称`（input，ph=请输入岗位名称）、`*岗位编码`（input，ph=请输入岗位编码）、`*显示顺序`（number，min=0，step=1，DEMO 默认 1）、状态 radio（正常[默认]/停用）、备注（textarea）；字段与顺序一一对应 §3 证据，label 在上。
- 校验与提交：3 项必填；格式/唯一性/默认值规则未采集（`UNVERIFIED`），仅必填 + 通用长度上限示例；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；底部取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。

### 9.4.4 编辑 / 删除（安全占位）
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#post-note-modal` 只读提示「编辑岗位（未采集）」，按钮「知道了」，焦点返回触发按钮；不复用新增弹窗冒充编辑。
- **删除**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「删除岗位（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅从本地 DEMO 内存移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」；取消/Esc/遮罩不改数据。

### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch2a/system-post-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH2A_DEMO['system-post']）
window.SRM_R5_BATCH2A_DEMO = window.SRM_R5_BATCH2A_DEMO || {};
window.SRM_R5_BATCH2A_DEMO['system-post'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: null, // 无筛选表单（证据）
  rows: [ { id: 1, postCode: 'DEMO_POST_01', postName: '示例岗位 01', sort: 1, status: '0', remark: '', demo: true } /* …02–10；正常×8/停用×2 */ ],
  form: { statusOptions: [{ value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  detail: null, moreMenu: null
});
```

### 9.4.6 共享引擎与页面模块契约
- **分工（并行无冲突）**：（采用独立 `r5a` 命名空间，避免与 Batch 1 全局 `[data-r5-*]` 选择器及 system-user 的 `data-r5-user-*` 冲突）Prototyper lead 维护 `prototype/pages/r5-list-engine.js`（`window.SRM_R5ListEngine.register(config)/has/mount`，生成 DOM + 事件委托 + 筛选/分页/状态/表单校验/确认/抽屉/更多菜单）、`prototype/styles/r5-batch2a.css`、`prototype/index.html`（8 个空视图容器 + 脚本标签）与 `prototype/app.js`（8 个 pageKey 导航目标映射 + 通用路由分支；现有 `system-user` 逻辑不动）。每页 worker 只写自己的 `prototype/pages/system-post.js` 与 `prototype/data/r5-batch2a/system-post-demo.js`。
- **本页契约**：根 `[data-r5a-page="system-post"]`；**无** `[data-r5a-filter]`、**无** `[data-r5a-pagination]`/`[data-r5a-jump-form]`/`[data-r5a-page-size]` 节点（引擎按 `filter:null`、`pagination:null` 不渲染）；计数 `[data-r5a-count="system-post"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="system-post"]`/`[data-r5a-tbody="system-post"]`/`tr[data-row-id]`；状态 `[data-r5a-state="loading|empty|error"]`（无 no-result）；行操作 `[data-r5a-row-action="edit"|"delete"][data-row-id]`；新增 `[data-r5a-action="open-create"]` → `#post-modal`/`#post-form`（字段 `#post-f-postName|postCode|sort|status|remark`）；提示 `#post-note-modal`；确认 `#r5a-confirm-modal`（引擎自有，不复用消息页 `#confirm-modal`，关闭复位）；无 drawer/more。配置：`pageKey, prefix:'post', breadcrumb:['系统管理','岗位管理'], perm:'system:post:list', filter:null, columns[6], statusMap, pagination:null, rowActions:['edit','delete'], moreMenu:null, create:{modalId:'post-modal', width:520, fields[5]}, detail:null, noteDialogs:['edit'], demoDataKey:'system-post'`。

### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 6 列全显；1024×900 列宽收紧、备注截断；390×844 表格仅 `.table-scroll` 容器横向滚动、弹窗全宽、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+圆点、Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗脚注「字段结构已采集（VERIFIED）；提交行为未验证（UNVERIFIED）」；不出现真实数据。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。

### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：编辑表单与回填；删除确认/结果；新增提交校验/成功失败反馈；岗位编码/名称唯一性与显示顺序生成规则；未观察到筛选/分页是否为功能缺失或仅当前数据量（按证据保持无筛选/无分页）；其他角色权限；真实数据值。待 owner 确认（不阻塞）：无筛选/无分页布局确认；DEMO 条数（10 条）与短 Modal 520px。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 系统管理 > 岗位管理；`/system/post`；`system:post:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-system-post`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「岗位管理」；面包屑「系统管理>岗位管理」 | 标题/面包屑 | `.page-head` H1 + 面包屑 + DEMO 徽标 | 视图切换同步 | 保留 + 层级优化（UX-01） | 覆盖 | `VERIFIED` |
| `F-03` | 无筛选/无查询表单 | 无筛选 | 不渲染筛选卡（`filter:null`） | 无查询/重置控件 | 保留「无筛选」原样，不硬加 | 覆盖（无遗漏） | `VERIFIED` |
| `F-04` | 「+ 新增」按钮 | 打开新增弹窗 | 页头 `.btn-primary`「新增岗位」 | 打开 `#post-modal` | 优化：入口并入页头 | 覆盖 | `VERIFIED` |
| `F-05` | 新增岗位弹窗 5 字段/取消/确定 | 创建岗位 | `#post-modal`（520px 单列）；5 字段一一对应 | 必填校验 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段语义；短 Modal（D-16） | 覆盖 5/5 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-06` | 表格 6 列（无 ID） | 列表展示 | `.data-table[data-r5a-table="system-post"]` 6 列（无 ID 列） | 10 条 DEMO 渲染 | 保留 `岗位编码` 为首列、不加 ID 列 | 覆盖 6/6 | `VERIFIED` |
| `F-07` | 状态 Tag「正常」 | 状态展示 | `.tag-success 正常` / `.tag-neutral 停用` | 按 DEMO 状态渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-08` | 行内 编辑/删除 | 行操作（写入类） | `.link-btn` 编辑；`.link-btn--danger` 删除 | 编辑→只读提示 Modal；删除→确认 Modal + 本地 DEMO 移除；不真实写入 | 保留动作 + 确认/说明（UX-02） | 覆盖 2/2 | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-09` | 无分页器 | — | 不渲染分页（`pagination:null`），仅工具行计数 | 全部 DEMO 行单页展示 | 保留「无分页」原样，不硬加 | 覆盖（无遗漏） | `VERIFIED` |
| `F-10` | 权限 `system:post:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-11` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED；无 No-result 场景） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-12` | 顶部多页签「岗位管理」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch2a/system-post-1440x1000.png` | `#view-system-post` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch2a/system-post-390x844.png` | `#view-system-post` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 2A 八页验收 **885/885 PASS**（每视口 295 项；1440×1000 / 1024×900 / 390×844 全通过；含 QA 修复后新增的必填行为断言）；同轮 Batch 1 回归 **195/195 PASS**、Batch 2.1 用户管理回归 **163/163 PASS**。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗/校验/焦点/行操作/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 6 列（无 ID）；**无筛选卡、无分页器 DOM**；520px 单列新增 5 字段；10 条 DEMO 单页；编辑只读提示/删除独立确认本地移除；必填 3 项（岗位名称/岗位编码/显示顺序）均带 `.required-mark` + `aria-required`，空显示顺序阻断提交并首错聚焦，数字 0 视为有效值；三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：DOM 无筛选/分页节点、6 列无 ID、5 字段 520px Modal、无详情/更多 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1/`data-perm="system:post:list"`；**无筛选表单、无分页器 DOM 节点**；6 列且无 ID（岗位编码/岗位名称/排序/状态/备注/操作）；10 条单页；520px 单列短 Modal 5 字段/3 必填（*显示顺序校验已修复）；编辑只读提示、删除确认仅本地 DEMO 安全占位；无详情/无更多；真实写入/编辑回填/提交结果/其他角色权限等未验证项保持 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；未验证行为未冒充真实；写入类操作仅只读提示/确认弹窗/本地 DEMO 安全占位 |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置；三视口实测行操作 Modal 取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁；新增表单必填校验/错误摘要/首错聚焦/有效提交仅 Toast 不写表格；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位且与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表/表格仅在容器内滚动、sticky 操作列；弹窗/抽屉不溢出；Logo 170×24；本地 32 个 `file://` 资源（文档、CSS、JS、8 页数据模块、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 2A 设计；本页 §9.6 截图全部存在且为 DEMO 数据；25 张 r5-batch2a 截图均为 DEMO（重拍的 role 权限树弹窗已显示 `*`）；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实公司/部门/人员/电话/信用代码/账号等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 111/111 通过（三视口）；首轮独立 QA 1203 项：1188 通过、3 页必填缺陷（15 失败）；修复后独立复核 1242/1242 通过（本页 111 + 公共/隔离 63）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23；无凭据/外部请求/真实写入 |
| 缺陷与复验记录 | `QA-01 已修复并复验通过` | 本页缺陷：`sort` 显示顺序缺 `required:true`；已补 required 与共享表单校验，清空/空白阻断、错误摘要/首错聚焦、sort=0 可提交；三视口 111/111 通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/新增弹窗结构；交互 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-23） | 本地静态原型完成：`prototype/pages/system-post.js` + `prototype/data/r5-batch2a/system-post-demo.js` + 共享 `r5-list-engine.js` / `r5-batch2a.css`；自测 885/885 PASS（见 §9.7）；独立 QA 首轮 1203 项（1188 通过/3 页必填缺陷）→ 修复后独立复核 1242/1242 通过（本页 111/111），详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实写入/编辑回填/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
