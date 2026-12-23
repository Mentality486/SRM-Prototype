# 页面级交付记录 · `system-dept`（系统管理 / 部门管理）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 2B（组织树 + 基础档案主数据第二批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-23；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `system-dept` / 部门管理 |
| 所属模块 / 原菜单 | 系统管理 / 系统管理 > 部门管理（MENU_TREE 排序 4） |
| 原路由 / 组件 / 权限标识 | `/system/dept` · `system/dept/index` · `system:dept:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「系统管理 > 部门管理」→ `data-view="system-dept"` / `#view-system-dept` / `data-page-key="system-dept"`；导航 leaf id `system-dept` 的 `data-view-target` 由 `real-placeholder` 映射为 `system-dept`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | **树形列表页**（无筛选表单、无分页器、无详情证据；部门名称列树形缩进 + 展开/收起 + 行内「+ 新增」子部门）+ B4 新增部门/新增子部门表单（宽 Modal 720px，D-16 7 字段中等表单） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-23） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统树形列表结构、6 列、行操作、无筛选/无分页、新增部门弹窗 7 字段/控件/选项 `VERIFIED`；树展开收起交互、新增子部门预填/提交、编辑/删除结果、详情（未采集）、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-23（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 系统管理表·部门管理行、§3 新增部门；`raw/pages/system-dept-ex.txt`、`raw/v2/add-system-dept.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/system-dept.png`（树形列表，首屏 10 行）、`screenshots/add-system-dept.png`（新增部门弹窗）；截图含真实部门名称/负责人/电话，本记录与原型不抄录（`VERIFIED`） |
| 列表页观察 | 标题「部门管理」；面包屑「系统管理>部门管理」；**无筛选表单/无「搜索」「重置」按钮/无分页器**；「+ 新增部门」位于表格上方按钮条；表格 6 列：部门名称、排序、负责人、联系电话、状态、操作（**无 ID 列**）；首屏 10 行；部门名称列为树形：根节点带展开 caret（∨）→ 子节点缩进 → 叶子节点（部分节点无 caret）；部分行负责人/联系电话为空；状态 Tag「正常」（绿色描边）；行内「+ 新增」（蓝）「编辑」（蓝）「删除」（红）；**无「详情」入口**；顶部多页签「部门管理」+ 手风琴侧栏（`VERIFIED` 结构） |
| 新增部门弹窗（仅打开后取消） | 标题「新增部门」；7 字段：上级部门[select，截图显示值 `0`（顶级）]、`*部门名称`[input ph=请输入部门名称]、`*显示顺序`[number 步进器，截图默认 1]、负责人[input ph=负责人姓名]、联系电话[input ph=联系电话]、邮箱[input ph=邮箱]、状态[radio 正常(默认)/停用]；底部「取消」「确定」；单列（约 560px）、标签右对齐；**无备注字段**（`VERIFIED` 字段/必填/控件/按钮；提交结果 `UNVERIFIED`） |
| 证据差异与限制 | `raw/pages/system-dept-ex.txt` 的 filters、btns 为空数组、pager 为空串，与截图一致（确认无筛选/无分页）；**详情视图未采集**（无行内详情入口，不添加 Drawer）；行内「+ 新增」是否打开同一「新增部门」弹窗并预填上级部门未采集（`UNVERIFIED`，无独立「新增子部门」弹窗证据）；树节点点击展开/收起、编辑表单与回填、删除确认/结果、提交校验/结果、Loading/Empty/Error 均未采集（`UNVERIFIED`）；不抄录真实部门名称/负责人/电话/邮箱 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 系统管理 > 部门管理；`/system/dept`；`system:dept:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「部门管理」；面包屑「系统管理>部门管理」 | 页面加载 | `system-dept.png` | `VERIFIED` |
| `F-03` | 无筛选/无查询表单 | 页面无筛选字段、无「搜索/重置」按钮、无独立筛选卡 | — | `system-dept-ex.txt`；`system-dept.png` | `VERIFIED`（无筛选；保持不硬加） |
| `F-04` | 新增部门入口 | 表格上方「+ 新增部门」按钮条 | 页面 | `system-dept.png`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-05` | 新增部门弹窗 | 7 字段（2 必填；上级部门 select 值 0；状态 radio；无备注）+ 取消/确定；仅打开/取消 | 「+ 新增部门」 | `add-system-dept.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-06` | 表格列 | 6 列：部门名称、排序、负责人、联系电话、状态、操作（无 ID） | 主内容区 | `system-dept-ex.txt`；`system-dept.png` | `VERIFIED` |
| `F-07` | 树形层级/展开收起 | 部门名称列树形缩进；根/分支节点前有展开 caret（∨）；层级为 集团 → 部门 → 组/仓；交互未点击 | 部门名称列 | `system-dept.png` | 结构 `VERIFIED`（截图）/ 交互 `UNVERIFIED` |
| `F-08` | 行内「+ 新增」 | 行内蓝色「+ 新增」入口（按上下文为新增子部门；是否预填上级未采集） | 操作列 | `system-dept.png`；`FUNCTION_INVENTORY.md` | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-09` | 行内「编辑」 | 行内「编辑」（未点击；表单/回填未采集） | 操作列 | `FUNCTION_INVENTORY.md`；`system-dept.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-10` | 行内「删除」 | 行内「删除」（未点击；确认/结果未采集） | 操作列 | `FUNCTION_INVENTORY.md`；`system-dept.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-11` | 状态标签 | 状态列 Tag「正常」（已观察） | 状态列 | `system-dept.png` | `VERIFIED` |
| `F-12` | 无分页器 | 截图与提取均无分页器/每页条数/前往页 | — | `system-dept-ex.txt`；`system-dept.png` | `VERIFIED`（无分页；保持不硬加） |
| `F-13` | 详情 | 无详情入口/未采集详情视图 | — | `FUNCTION_INVENTORY.md`；`system-dept.png` | 无证据（不添加） |
| `F-14` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-15` | 权限/可见性 | `system:dept:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 全局 Shell | 顶部多页签「部门管理」；手风琴侧栏 | 全局框架 | `system-dept.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 树形层级 | 层级仅靠缩进与 caret 表达（∨/无），截图中深度达两层以上；无展开/收起全部辅助；每行均带「+ 新增」使操作列较拥挤 | 中 | `system-dept.png` | 保持树形缩进（20px/层）+ caret 按钮 + `aria-level`/`aria-expanded`；页内提供「展开全部/收起全部」候选（PROPOSED）；操作列紧凑单行 |
| `UX-02` | 行内操作 | 每行「+ 新增/编辑/删除」三项并排，删除与普通动作仅靠红/蓝区分；破坏性操作无确认证据 | 中 | `system-dept.png` | 保留全部动作与文案；「+ 新增」info 蓝、编辑普通 link、删除 danger + 二次确认 Modal；文字+颜色双通道 |
| `UX-03` | 页面层级 | 无页面标题区与说明，面包屑下直接是按钮条 + 表格；无筛选/无分页为证据事实（数据仅 10 行） | 低 | `system-dept.png` | `.page-head` H1「部门管理」+ 说明 + DEMO 徽标 + 主操作「新增部门」；不新增筛选/分页（保持证据） |
| `UX-04` | 新增弹窗 | 7 字段单列、标签右对齐；上级部门仅显 `0` 无语义说明（顶级含义靠猜测）；必填仅红星、无分组与错误摘要证据 | 低 | `add-system-dept.png` | 宽 Modal 720px + 3 分组 + label 在上；上级部门首项显式「顶级（0）」并展示部门树形路径；错误摘要 + 首错聚焦 |
| `UX-05` | 状态覆盖 | 未观察 Loading/Empty/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.state-error`（无筛选故无 No-result） |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A 共享引擎（`prototype/pages/r5-list-engine.js`、`data-r5a-*`），所需最小扩展见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="system-dept" id="view-system-dept" data-page-key="system-dept" data-demo-view="true" hidden>`；面包屑「系统管理 / 部门管理」；`data-perm="system:dept:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `SYSTEM · DEPARTMENTS`、H1「部门管理」、说明「部门树、显示顺序与负责人维护（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧主操作「新增部门」（`data-r5a-action="open-create"`）。
- 顺序：**无筛选卡** → 表格卡（工具行：计数「共 10 个节点（DEMO）」`aria-live`；次位按钮「展开全部/收起全部」候选）→ **无分页器**（对齐证据，不硬加）。无详情抽屉、无更多菜单。
### 9.4.2 树形表格（6 列，无 ID）
- 列（顺序不变）：部门名称（树列：缩进 `depth × 20px` + 有子节点时渲染 caret 按钮 + 名称文本；根 depth=0）、排序（数字居中/右对齐）、负责人（空值显示 `-`）、联系电话（等宽，DEMO 掩码 `138****0001`，空值 `-`）、状态（`.tag-success 正常` / `.tag-neutral 停用`）、操作（`.is-actions`：`+ 新增` info 蓝 / `编辑` / `删除` danger，单行紧凑）。
- 树交互：`tr[data-row-id][data-parent-id][aria-level]`；caret `button.r5a-row-toggle[data-r5a-row-toggle="<id>"][aria-expanded="true|false"]`（`aria-label="收起/展开子部门 <名称>"`）；默认全部展开（对齐截图首屏 10 行）；折叠时隐藏后代行（`hidden`）并更新 `aria-expanded`；键盘 Enter/Space 触发 caret；展开/收起全部按钮 `[data-r5a-row-expand-all]`（候选）。数据按父节点 `order` + 节点 `order` 深度优先排序；行高亮不新增。
- DEMO：10 个中性节点——`示例集团`（根，排序 0）→`示例部门 A`（1）→`示例组 A1`（1）/`示例组 A2`（2）；`示例部门 B`（2）→`示例组 B1`（1）；`示例部门 C`（3）、`示例部门 D`（4）、`示例部门 E`（5，停用）、`示例部门 F`（6）；部分节点负责人/电话为空（显示 `-`）。单页渲染全部 10 节点，不显示分页器；Empty/Loading/Error 只替换表格数据区。
### 9.4.3 新增部门 / 新增子部门弹窗（宽 Modal 720px，D-16 7 字段）
- `#dept-modal.modal.wide-modal[role="dialog"][aria-modal="true"][aria-labelledby="dept-modal-title"][hidden]`，宽 `min(720px,100%)`，2 列（窄屏 1 列）→ 3 分组：**归属信息**：上级部门（select，首项「顶级（0）」；其余选项由部门树生成（缩进前缀或「父 / 子」路径），默认 顶级 0；新增子部门时预选当前行）、`*部门名称`（input，ph=请输入部门名称）；**排序与联系**：`*显示顺序`（number，min=0，step=1，默认 1）、负责人（input，ph=负责人姓名）、联系电话（input，ph=联系电话）、邮箱（input，ph=邮箱）；**状态**：状态 radio（正常[默认]/停用）。**无备注字段**（严格 7 字段，与 §3 一致）。
- 新增子部门：行内 `[data-r5a-row-action="addChild"]` 打开同一 `#dept-modal`（标题保持「新增部门」），上级部门预选为该行 id，弹窗顶部 `.notice` 显示「已预选上级部门：<部门名称>（新增子部门；真实行为未采集 UNVERIFIED）」；取消/关闭后恢复默认（不串状态）。
- 校验与提交：2 项必填（部门名称/显示顺序）；邮箱/电话格式为通用示例规则（真实业务规则 `UNVERIFIED`）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
### 9.4.4 编辑 / 删除（安全占位）
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#dept-note-modal` 只读提示「编辑部门（未采集）」，按钮「知道了」，焦点返回触发按钮；不复用新增弹窗冒充编辑。
- **删除**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「删除部门（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅从本地 DEMO 内存移除该节点及子节点 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」；取消/Esc/遮罩不改数据。无详情 Drawer（证据无）。
### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch2b/system-dept-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH2B_DEMO['system-dept']）
window.SRM_R5_BATCH2B_DEMO = window.SRM_R5_BATCH2B_DEMO || {};
window.SRM_R5_BATCH2B_DEMO['system-dept'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: null, // 无筛选（证据）
  rows: [ { id: 1, parentId: null, deptName: '示例集团', order: 0, leader: '示例负责人', phone: '138****0001', email: 'demo@example.invalid', status: '0', demo: true },
    { id: 2, parentId: 1, deptName: '示例部门 A', order: 1, leader: '示例负责人 A', phone: '138****0002', email: 'demo@example.invalid', status: '0', demo: true } /* …10 节点；含叶子与 1 个停用节点 */ ],
  form: { statusOptions: [{ value: '0', label: '正常' }, { value: '1', label: '停用' }] }, // 上级部门选项由 rows 树派生（含 顶级 0）
  detail: null, moreMenu: null
});
```
### 9.4.6 共享引擎复用与最小扩展（供 Prototyper lead）
- **分工**：复用 `prototype/pages/r5-list-engine.js` + `data-r5a-*` 命名空间；lead 维护引擎/`prototype/styles/r5-batch2a.css`（如需 2B 样式可加 `r5-batch2b.css`，仅补树列/阶段行/解析面板少量类）/`index.html`/`app.js` 路由映射；每页 worker 只写 `prototype/pages/system-dept.js` 与 `prototype/data/r5-batch2b/system-dept-demo.js`。
- **最小引擎扩展**：`①` `getData` 兼容 `window.SRM_R5_BATCH2B_DEMO`（先查 2B 再查 2A，配置 `storeKey:'r5-batch2b'`；不动 2A 数据与行为）；`②` **树形表模式** `table.mode:'tree'`：按 `rows[].parentId`（根 `null`）深度优先扁平渲染，`tr[data-parent-id][aria-level]`，缩进 20px/层，有子节点时行首渲染 `button[data-r5a-row-toggle][aria-expanded]`，默认展开，折叠隐藏后代行；`③` 行操作对象化：`rowActions:[{key:'addChild',label:'+ 新增'},{key:'edit'},{key:'delete'}]`（`addChild` 触发 `open-create` 且预填 `parentId` 并显示预选提示）；`④` 无筛选/无分页由 `filter:null`、`pagination:null` 控制（引擎已支持）。若 lead 评估树形扩展影响面过大，可把 `system-dept.js` 做成独立模块，但必须保持下列 hooks 与 `#r5a-confirm-modal`/`#r5a-state` 约定。
- **本页 hooks**：根 `[data-r5a-page="system-dept"]`；**无** `[data-r5a-filter]`、**无** `[data-r5a-pagination]` 节点；计数 `[data-r5a-count="system-dept"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="system-dept"]`/`[data-r5a-tbody="system-dept"]`/`tr[data-row-id]`；状态 `[data-r5a-state="loading|empty|error"]`；树 caret `[data-r5a-row-toggle="<id>"]`、展开全部 `[data-r5a-row-expand-all]`；行操作 `[data-r5a-row-action="addChild"|"edit"|"delete"][data-row-id]`；新增 `[data-r5a-action="open-create"]` → `#dept-modal`/`#dept-form`（字段 `#dept-f-parentId|deptName|orderNum|leader|phone|email|status`）；提示 `#dept-note-modal`；确认 `#r5a-confirm-modal`。配置：`pageKey:'system-dept', prefix:'dept', breadcrumb:['系统管理','部门管理'], perm:'system:dept:list', filter:null, table:{mode:'tree', parentKey:'parentId', indent:20}, columns[6], statusMap, pagination:null, rowActions:[{key:'addChild',label:'+ 新增'},'edit','delete'], moreMenu:null, create:{modalId:'dept-modal', width:720, fields[7]}, detail:null, noteDialogs:['edit'], demoDataKey:'system-dept'`。
### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 6 列全显、深缩进不截断部门名称（名称列 `min-width` + 截断 + `title`）；1024×900 列宽收紧；390×844 表格仅 `.table-scroll` 容器横向滚动、弹窗全宽、深缩进行可横向查看、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、树列 `aria-level`/`aria-expanded` + caret 键盘可达、Tag 文字+圆点、Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗脚注「字段结构已采集（VERIFIED）；交互/提交行为未验证（UNVERIFIED）」；部门名称/负责人/电话/邮箱全为中性 DEMO 值或掩码。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：树节点点击展开/收起与键盘交互、是否有折叠记忆；行内「+ 新增」是否预填上级/是否独立子部门弹窗；上级部门选项来源与排序；编辑表单与回填；删除确认/结果（是否级联子部门）；提交校验/成功失败反馈；邮箱/电话格式与部门名称唯一性规则；详情视图（无证据）；其他角色权限；真实数据值。待 owner 确认（不阻塞）：树形表采用引擎扩展 vs 独立模块；展开全部/收起全部按钮；宽 Modal 720px 与 3 分组；删除父节点时本地 DEMO 是否连同子节点移除。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 系统管理 > 部门管理；`/system/dept`；`system:dept:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-system-dept`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「部门管理」；面包屑「系统管理>部门管理」 | 标题/面包屑 | `.page-head` H1 + 面包屑 + DEMO 徽标 | 视图切换同步 | 保留 + 层级优化（UX-03） | 覆盖 | `VERIFIED` |
| `F-03` | 无筛选/无查询表单 | 无筛选 | 不渲染筛选卡（`filter:null`） | 无查询/重置控件 | 保留「无筛选」原样，不硬加 | 覆盖（无遗漏） | `VERIFIED` |
| `F-04` | 「+ 新增部门」按钮条 | 打开新增弹窗 | 页头 `.btn-primary`「新增部门」 | 打开 `#dept-modal`（上级部门默认 顶级） | 优化：入口并入页头 | 覆盖 | `VERIFIED` |
| `F-05` | 新增部门弹窗 7 字段/取消/确定 | 创建部门 | `#dept-modal`（720px，2 列 3 分组）；7 字段一一对应、无备注 | 必填校验 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段语义；宽 Modal + 分组（UX-04） | 覆盖 7/7 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-06` | 表格 6 列（无 ID） | 列表展示 | `.data-table[data-r5a-table="system-dept"]` 6 列（无 ID 列） | 10 个 DEMO 节点渲染 | 保留 部门名称 首列、不加 ID 列 | 覆盖 6/6 | `VERIFIED` |
| `F-07` | 部门名称列树形缩进 + 展开 caret | 层级展示/展开收起 | 树列：`depth×20px` 缩进 + `[data-r5a-row-toggle]` caret + `aria-level`/`aria-expanded` | 默认全展开；点击/键盘收起展开后代行 | 保留缩进+caret；补齐键盘/语义（UX-01） | 覆盖（交互 PROPOSED） | 结构 `VERIFIED` / 交互 `UNVERIFIED` |
| `F-08` | 行内「+ 新增」 | 新增子部门（未采集） | `[data-r5a-row-action="addChild"]`「+ 新增」→ 同一 `#dept-modal` 预选上级部门 | 打开弹窗并显示预选上级提示；提交仅示例 Toast | 保留入口 + 安全占位（真实行为 UNVERIFIED） | 覆盖（安全占位） | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-09` | 行内「编辑」 | 行编辑（未采集） | `.link-btn` 编辑 → `#dept-note-modal` 只读提示 | 仅提示「编辑表单/回填未采集（UNVERIFIED）」 | 保留入口 + 安全占位 | 覆盖（安全占位） | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-10` | 行内「删除」 | 行删除（未采集） | `.link-btn--danger` 删除 → `#r5a-confirm-modal` | 确认后仅本地 DEMO 移除节点（含子节点）+ Toast | 保留动作 + 危险语义/确认（UX-02） | 覆盖（安全占位） | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-11` | 状态 Tag「正常」 | 状态展示 | `.tag-success 正常` / `.tag-neutral 停用` | 按 DEMO 状态渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-12` | 无分页器 | — | 不渲染分页（`pagination:null`），仅工具行计数 | 全部 10 节点单页展示 | 保留「无分页」原样，不硬加 | 覆盖（无遗漏） | `VERIFIED` |
| `F-13` | 无详情入口/未采集 | — | 不添加详情 Drawer | — | 不编造未采集视图 | 无遗漏 | 无证据（不添加） |
| `F-14` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED；无 No-result） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-15` | 权限 `system:dept:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 顶部多页签「部门管理」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch2b/system-dept-1440x1000.png` | `#view-system-dept` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch2b/system-dept-390x844.png` | `#view-system-dept` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2b/system-dept-add-child-1440x1000.png` | `#view-system-dept` 弹窗/抽屉/树/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 2B 八页验收 **786/786 PASS**（每视口 262 项；1440×1000 / 1024×900 / 390×844 全通过）；同轮回归 **234/234 PASS**（每视口 78 项：Batch 2A 8 页引擎核心 + Batch 2.1 用户管理 + Batch 1 核心 + foundation/design-demo）。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗或 Drawer/校验/焦点/行操作/更多菜单/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 无筛选卡/无分页器 DOM、6 列无 ID；10 个中性节点树（缩进 20px/层、aria-level、3 个 caret、默认全展开、折叠隐藏后代替换 8 行、收起全部/展开全部）；行内「+ 新增」预填上级并显示提示、7 字段 720px Modal（3 组、2 必填、无备注）；编辑只读提示；删除确认级联移除节点及后代（10→7）。三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：6 列无 ID、10 节点树、7 字段 Modal 720px、折叠隐藏后代行 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1/`data-perm="system:dept:list"`；**无筛选表单、无查询/重置、无分页器 DOM、无 ID 列**；6 列（部门名称树列/排序/负责人/联系电话/状态/操作）；10 节点树形深度优先、缩进 20px/层、caret `aria-expanded` 折叠隐藏后代、展开全部/收起全部；行内 + 新增/编辑/删除（无详情/无更多）；720px 新增部门 Modal 7 字段（上级部门 select 含「顶级（0）」、*部门名称、*显示顺序默认 1、负责人、联系电话、邮箱、状态 radio；无备注）；行内 + 新增预选上级与顶部提示；删除确认仅本地 DEMO 移除（含级联）；真实写入/编辑回填/提交结果/其他角色权限等未验证项保持 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；未验证行为未冒充真实；写入类操作仅只读提示/确认弹窗/本地 DEMO 安全占位；D-18 缺陷页新 UI 正常按行状态渲染「停用/启用」、无 `{ row.status` 模板文本 |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置（按页证据）；三视口实测行操作 Modal/Drawer 取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁；新增表单必填/自定义校验/错误摘要/首错聚焦/有效提交仅 Toast 不写表格；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位且与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表/表格仅在容器内滚动、sticky 操作列；弹窗/抽屉不溢出；Logo 170×24；本地 49 个 `file://` 资源（文档、CSS、JS、8 页数据模块、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 2B 设计；本页 §9.6 截图全部存在且为 DEMO 数据；28 张 r5-batch2b 截图均为 DEMO（无视觉变化未重拍，引用完整）；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实公司/部门/工厂/仓库/物料/人员/电话/金额/税率等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch 2A/2.1/1 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 114/114 通过（三视口）；首轮独立 QA 1370 项：1364 通过、2 页缺陷（taxRate/paymentTerm）；修复后独立复核 1370/1370 全通过 + 修复专项 48/48；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23；无凭据/外部请求/真实写入 |
| 缺陷与复验记录 | `QA-01 共享回归` | 本页无自身缺陷；共享引擎 number max 补全与 stage id 修正为加法扩展，未影响本页树形/表单；三视口 114/114 通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（树形列表/新增弹窗结构；交互 `UNVERIFIED`） | 见 §9.1；详情未采集 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-23） | 本地静态原型完成：`prototype/pages/system-dept.js` + `prototype/data/r5-batch2b/system-dept-demo.js` + 共享 `r5-list-engine.js`（E1–E10 扩展）/ `r5-batch2b.css`；自测 786/786 PASS（见 §9.7）；独立 QA 首轮 1370 项（1364 通过/2 页缺陷）→ 修复后独立复核 1370/1370 通过（本页 114/114，修复专项 48/48），详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实写入/编辑回填/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
