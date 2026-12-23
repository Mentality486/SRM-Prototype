# 页面级交付记录 · `system-menu`（系统管理 / 菜单管理）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 3（树形/日志/文件/宽表特殊批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `system-menu` / 菜单管理 |
| 所属模块 / 原菜单 | 系统管理 / 系统管理 > 菜单管理（MENU_TREE 排序 3） |
| 原路由 / 组件 / 权限标识 | `/system/menu` · `system/menu/index` · `system:menu:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「系统管理 > 菜单管理」→ `data-view="system-menu"` / `#view-system-menu` / `data-page-key="system-menu"`；导航 leaf id `system-menu` 的 `data-view-target` 由 `real-placeholder` 映射为 `system-menu`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | **树形列表页**（无筛选表单、无分页器，证据 240 行；9 列树表，目录/菜单/按钮 3 级；行内 新增/编辑/删除）+ B4 新增菜单表单（宽 Modal 800px，D-16 9 字段中等表单）；无详情/无更多 |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统无筛选/无分页、**240 行**、9 列、类型标签（目录/菜单/按钮）、行操作（新增/编辑/删除）、新增菜单弹窗 9 字段/控件/选项 `VERIFIED`；操作列在 1440 截图被裁切（可见性缺陷）；树展开收起交互、240 行是否全量 DOM、按钮类型字段联动、编辑/删除/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 系统管理表·菜单管理行、§3 新增菜单；`raw/pages/system-menu-ex.txt`、`raw/v2/add-system-menu.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/system-menu.png`（列表：首屏约 14 行可见，DOM 提取 rows=240；**1440 下 9 列中第 9 列「操作」完全超出右边缘不可见**，状态列后仅见列边缘）；`screenshots/add-system-menu.png`（新增菜单弹窗）；截图含真实菜单树/权限标识，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「菜单管理」；面包屑「系统管理>菜单管理」；**无筛选表单/无搜索重置按钮/无分页器**；「+ 新增」位于表格上方按钮条；表格 9 列：菜单名称、图标、排序、类型、权限标识、路由地址、组件路径、状态、操作；首屏约 14 行可见（提取 rows=240，页面纵向滚动）；菜单名称列为树形（caret ∨ + 缩进，截图可见 目录 → 菜单 → 按钮 三级）；图标列为图标字形；类型列 Tag：目录（蓝描边）/ 菜单（绿描边）/ 按钮（灰描边）；权限标识列等宽文本（目录为空，菜单/按钮有值）；路由地址/组件路径等宽文本（按钮为空）；状态列 Tag「正常」；**操作列在 1440 不可见**（点击行为/按钮形态未观察）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 新增菜单弹窗（仅打开后取消） | 标题「新增菜单」，约 640px 2 列：上级菜单[select，值 `0`（顶级），首行整行]；菜单类型[radio 目录(默认)/菜单/按钮]；`*显示排序`[number 步进器，截图默认 1]；`*菜单名称`[input ph=菜单名称]；`*路由地址`[input ph=如 system]；菜单图标[select ph=请选择]；是否缓存[radio 缓存(默认)/不缓存]；显示状态[radio 显示(默认)/隐藏]；菜单状态[radio 正常(默认)/停用]；底部「取消」「确定」；**无「权限标识」字段**（9 字段，与 §3 一致）（`VERIFIED` 字段/必填/控件/选项/按钮；提交结果 `UNVERIFIED`） |
| 证据差异与限制 | **操作列 1440 裁切**（截图可见 8 列 + 状态列，第 9 列操作不可见；清单 allbtns 仅 新增/编辑/删除）；**240 行是否一次性渲染全量 DOM 未核实**（`rows=240` 来自提取；截图首屏约 14 行）；行内是「+ 新增」还是「新增」文案、是否新增子菜单预填上级未采集（`UNVERIFIED`）；菜单类型=按钮时表单是否切换/隐藏字段未采集（`UNVERIFIED`，不臆造）；编辑表单/回填、删除确认/结果、树展开收起、查询（无筛选）、提交校验/结果、Loading/Empty/Error 未采集；不抄录真实菜单树全量/权限标识 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 系统管理 > 菜单管理；`/system/menu`；`system:menu:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「菜单管理」；面包屑「系统管理>菜单管理」 | 页面加载 | `system-menu.png` | `VERIFIED` |
| `F-03` | 无筛选/无查询表单 | 页面无筛选字段、无「搜索/重置」按钮、无独立筛选卡 | — | `system-menu-ex.txt`；`system-menu.png` | `VERIFIED`（无筛选；保持不硬加） |
| `F-04` | 新增入口 | 表格上方「+ 新增」按钮条 | 页面 | `system-menu.png`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-05` | 新增菜单弹窗 | 9 字段（3 必填；菜单类型/是否缓存/显示状态/菜单状态 4 组 radio；上级菜单/菜单图标 select；无权限标识字段）+ 取消/确定；仅打开/取消 | 「+ 新增」 | `add-system-menu.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-06` | 表格列 | 9 列：菜单名称、图标、排序、类型、权限标识、路由地址、组件路径、状态、操作 | 主内容区 | `system-menu-ex.txt`；`system-menu.png` | `VERIFIED` 列清单 / 操作列 1440 不可见 |
| `F-07` | 树形层级/展开收起 | 菜单名称列树形缩进 + caret（∨）；目录 → 菜单 → 按钮 3 级；交互未点击 | 菜单名称列 | `system-menu.png` | 结构 `VERIFIED`（截图）/ 交互 `UNVERIFIED` |
| `F-08` | 类型标签 | 类型列 Tag：目录（蓝）/ 菜单（绿）/ 按钮（灰） | 类型列 | `system-menu.png`；§1 行记录（标签：目录/菜单/按钮） | `VERIFIED`（已观察） |
| `F-09` | 图标列 | 图标列显示图标字形（目录/菜单有图标，按钮为空） | 图标列 | `system-menu.png` | `VERIFIED`（已观察） |
| `F-10` | 权限标识/路由/组件路径列 | 权限标识：菜单/按钮有值、目录为空；路由地址/组件路径：按钮为空；均为等宽文本 | 表格列 | `system-menu.png` | `VERIFIED`（已观察形态） |
| `F-11` | 状态标签 | 状态列 Tag「正常」（已观察） | 状态列 | `system-menu.png` | `VERIFIED`（已观察） |
| `F-12` | 行内操作 | 行内 新增/编辑/删除（清单 allbtns；截图操作列不可见，按钮形态/顺序未观察） | 操作列 | `FUNCTION_INVENTORY.md`；`system-menu.png` | 按钮清单 `VERIFIED` / 形态与流程 `UNVERIFIED` |
| `F-13` | 无分页器（240 行） | 无分页器/每页条数/前往页；240 行树表 | — | `system-menu-ex.txt`；`system-menu.png` | `VERIFIED`（无分页；240 行） |
| `F-14` | 详情 | 无详情入口/未采集详情视图 | — | `FUNCTION_INVENTORY.md`；`system-menu-ex.txt` | 无证据（不添加） |
| `F-15` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-16` | 权限/可见性 | `system:menu:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-17` | 全局 Shell | 顶部多页签「菜单管理」；手风琴侧栏 | 全局框架 | `system-menu.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表/操作列 | 9 列表格在 1440 下第 9 列「操作」完全超出右边缘不可见，状态列后仅见列边缘，无可见横向滚动提示；行内 新增/编辑/删除入口不可达 | 高 | `system-menu.png`（可见列 vs DOM 9 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 9 列全部可达，390 下仅容器滚动 |
| `UX-02` | 240 行无筛选/无分页 | 首屏约 14 行可见、共 240 行（列表约 17 屏），无筛选表单/无分页器/无搜索；定位具体菜单需长距离滚动与逐级折叠 | 高（设计机会） | `system-menu.png`；`system-menu-ex.txt`（rows=240） | 保持无筛选表单/无分页（证据不硬加）；工具栏增加「展开全部/收起全部」+ **候选「快速定位」输入（DEMO-ONLY，按菜单名称/权限标识过滤并保留祖先链路，待 owner 确认，可配置关闭）**；不改变原数据/权限结构；分段/虚拟滚动仅记录为可选建议，本轮不实现 |
| `UX-03` | 树形层级 | 3 级树（目录→菜单→按钮）中按钮节点数量多（权限按钮成组），仅靠缩进与 caret 表达层级，扫描/定位困难 | 中 | `system-menu.png` | 树列固定缩进 20px/层 + caret 按钮 + `aria-level`/`aria-expanded`；图标列固定宽居中；默认展开 |
| `UX-04` | 新增菜单弹窗 | 9 字段 2 列无分组（4 组 radio 与 select/input 混排），上级菜单仅显示 0 无「顶级」语义说明；必填 3 项仅红星，无错误摘要证据；按钮类型是否切换字段未采集 | 低 | `add-system-menu.png` | 宽 Modal 800px + 3 分组 + label 在上；上级菜单显式「顶级（0）」+ 树形路径；不因类型擅自隐藏字段（差异 UNVERIFIED） |
| `UX-05` | 状态覆盖 | 未观察 Loading/Empty/Error（240 行加载表现设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.state-error`（无筛选表单；No-result 仅候选快速定位无匹配时出现） |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（`prototype/pages/r5-list-engine.js`、`data-r5a-*`、`storeKey:'r5-batch3'`），所需最小扩展见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="system-menu" id="view-system-menu" data-page-key="system-menu" data-demo-view="true" hidden>`；面包屑「系统管理 / 菜单管理」；`data-perm="system:menu:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `SYSTEM · MENUS`、H1「菜单管理」、说明「菜单、目录与按钮权限树（本地静态原型，全部为 DEMO 演示数据；原页 240 行，DEMO 仅 12 个中性节点）」、`DEMO 演示数据` 徽标；右侧主操作「新增菜单」（`data-r5a-action="open-create"`）。
- 顺序：**无筛选表单** → 表格卡（工具行：计数「共 12 个节点（DEMO）」`aria-live`；右侧「展开全部/收起全部」+ 候选「快速定位」输入，见下）→ **无分页器**（保持证据）。无详情抽屉、无更多菜单。
### 9.4.2 树形表格（9 列）与辅助定位
- 列（顺序不变）：菜单名称（树列：缩进 `depth × 20px` + 有子节点时 caret 按钮 + 名称文本）、图标（新列类型 `icon`：按 `icon` 键渲染既有 sprite 图标，`aria-hidden`，无值显示 `-`）、排序（数字居中）、类型（分类 Tag：目录 `.tag-info` / 菜单 `.tag-success` / 按钮 `.tag-neutral`）、权限标识（等宽 mono 截断 + `title`，空 `-`）、路由地址（等宽 mono）、组件路径（等宽 mono 截断，空 `-`）、状态（`.tag-success 正常` / `.tag-neutral 停用`）、操作（`.is-actions` 右对齐，sticky right 候选，单行紧凑：`+ 新增` info 蓝 / `编辑` / `删除` danger）。
- 树交互：`tr[data-row-id][data-parent-id][aria-level]`；caret `button[data-r5a-row-toggle="<id>"][aria-expanded]`；默认全部展开；折叠隐藏后代行；键盘可达；工具行 `[data-r5a-row-expand-all="expand|collapse"]`。
- **无筛选表单**（`filter:null`，不渲染 `form[data-r5a-filter]`）；**候选快速定位（DEMO-ONLY，待 owner 确认）**：工具行输入 `#menu-tree-search[data-r5a-tree-search="system-menu"]`（label「快速定位（候选，DEMO）」，ph=菜单名称 / 权限标识），输入时按名称/权限标识过滤节点并**保留祖先链路**（父节点上下文可见），无匹配 → No-result（含清空按钮）；清空恢复全部；不得写入/不得改变树结构/权限数据。240 行真实规模：仅记录分段/虚拟滚动为可选建议，本轮不实现（DEMO 12 节点）。
- DEMO：12 个中性节点 3 级（示例工作台[目录] → 示例首页[菜单] → 示例查询/示例新增[按钮]；示例管理[目录] → 示例页面 A[菜单] → 示例查询/示例修改/示例删除[按钮]、示例页面 B[菜单]；示例配置[目录] → 示例配置页[菜单，停用]），目录 3 / 菜单 4 / 按钮 5，状态 正常×11/停用×1；编码/路由/权限标识均为 `demo` 前缀中性串，图标取既有 sprite id（`i-grid`/`i-file-text`/`i-database`，按钮为空）；单页渲染全部节点、无分页器。
- 行内：`+ 新增`（`addChild`，打开 `#menu-modal` 预选上级菜单 + 顶部预选提示，规则同 system-dept）、`编辑`（`#menu-note-modal` 只读提示）、`删除`（`#r5a-confirm-modal` + 本地 DEMO 移除节点及子树 + Toast）；无详情 Drawer。
### 9.4.3 新增菜单弹窗（宽 Modal 800px，D-16 9 字段）
- `#menu-modal.modal.wide-modal[role="dialog"][aria-modal="true"][aria-labelledby="menu-modal-title"][hidden]`，宽 `min(800px,100%)`，2 列（窄屏 1 列）→ 3 分组：**归属与类型**：上级菜单（select 整行，options 由树派生 + 首项「顶级（0）」，默认 `0`）、菜单类型（radio 目录[默认]/菜单/按钮）；**基本信息**：`*显示排序`（number，min=0，step=1，默认 1）、`*菜单名称`（input，ph=菜单名称）、`*路由地址`（input，ph=如 system）、菜单图标（select，ph=请选择；DEMO 图标选项 i-grid/i-file-text/i-database/i-users/i-bell/i-wallet，真实图标清单未采集 `UNVERIFIED`）；**显示与状态**：是否缓存（radio 缓存[默认]/不缓存）、显示状态（radio 显示[默认]/隐藏）、菜单状态（radio 正常[默认]/停用）。
- **严格 9 字段，无「权限标识」字段**（与 §3 证据一致；列表权限标识列仅展示）。菜单类型=按钮时是否隐藏/切换字段未采集（`UNVERIFIED`），不擅自改动字段；校验 3 项必填（显示排序/菜单名称/路由地址）；路由地址格式/唯一性未采集；`.form-error-summary` + `[data-error-for]` + 首错聚焦；取消 + 确定；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
### 9.4.4 编辑 / 删除 / 无详情
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#menu-note-modal` 只读提示「编辑菜单（未采集）」，按钮「知道了」，焦点返回；不复用新增弹窗冒充编辑。
- **删除**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「删除菜单（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 移除该节点及子树 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」。无详情 Drawer（证据无）。
### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch3/system-menu-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH3_DEMO['system-menu']）
window.SRM_R5_BATCH3_DEMO = window.SRM_R5_BATCH3_DEMO || {};
window.SRM_R5_BATCH3_DEMO['system-menu'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: null,
  rows: [ { id: 1, parentId: null, menuName: '示例工作台', icon: 'i-grid', order: 1, menuType: 'dir', typeLabel: '目录', perm: '', route: 'demo-workbench', component: '', status: '0', demo: true },
    { id: 2, parentId: 1, menuName: '示例首页', icon: 'i-file-text', order: 1, menuType: 'menu', typeLabel: '菜单', perm: 'demo:home:list', route: 'index', component: 'demo/workbench/index', status: '0', demo: true } /* …12 节点（3 级；含 1 个停用） */ ],
  form: { statusOptions: [{ value: '0', label: '正常' }, { value: '1', label: '停用' }], iconOptions: [{ value: 'i-grid', label: '网格（示例）' } /* …既有 sprite id */ ] },
  detail: null, moreMenu: null
});
```
### 9.4.6 共享引擎复用与最小扩展（供 Prototyper lead）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（8→7 个 canonical pageKey：`system-menu`、`system-file`、`system-log-operlog`、`system-log-loginlog`、`base-category`、`base-project`、`base-price`）；每页 worker 只写 `prototype/pages/system-menu.js` 与 `prototype/data/r5-batch3/system-menu-demo.js`。
- **最小引擎扩展**：`①` `getData` 支持 `storeKey:'r5-batch3'`（先查 `window.SRM_R5_BATCH3_DEMO` 再回退 2B/2A）；`②` 列类型 `icon`（按 `row[col.key]` 既有 sprite id 渲染 `<svg><use href="#id">`，`aria-hidden="true"`，无值 `-`）；`③` 树模式增强 `tree.search:true`：工具栏渲染 `[data-r5a-tree-search]` 输入（不是筛选表单，不渲染 `form[data-r5a-filter]`），按 `tree.searchKeys:['menuName','perm']` 过滤并保留祖先链路、无匹配进入 No-result 并提供清空。其余沿用现有能力：`table.mode:'tree'`、`filter:null`、`pagination:null`、行内展开/收起全部（工具栏已有）、`rowActions:[{key:'addChild',label:'+ 新增',tone:'info'},'edit','delete']`、`create.prefill`（上级菜单预选）、`create.groups` 9 字段、`notes.edit`、`#r5a-confirm-modal`。
- **本页 hooks**：根 `[data-r5a-page="system-menu"]`；**无** `[data-r5a-filter]`、**无** `[data-r5a-pagination]` 节点；计数 `[data-r5a-count="system-menu"]`（countUnit `个节点`）；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="system-menu"]`/`[data-r5a-tbody="system-menu"]`/`tr[data-row-id]`；树 caret `[data-r5a-row-toggle]`、`[data-r5a-row-expand-all="expand|collapse"]`；候选快速定位 `#menu-tree-search[data-r5a-tree-search="system-menu"]`；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="addChild"|"edit"|"delete"][data-row-id]`；新增 `[data-r5a-action="open-create"]` → `#menu-modal`/`#menu-form`（字段 `#menu-f-parentId|menuType|orderNum|menuName|route|icon|keepAlive|visible|status`）；提示 `#menu-note-modal`；确认 `#r5a-confirm-modal`。配置：`pageKey:'system-menu', prefix:'menu', breadcrumb:['系统管理','菜单管理'], perm:'system:menu:list', filter:null, table:{mode:'tree', parentKey:'parentId', orderKey:'order', indent:20, search:true, searchKeys:['menuName','perm']}, columns[9], rowActions:[{key:'addChild',label:'+ 新增',tone:'info'},'edit','delete'], moreMenu:null, create:{modalId:'menu-modal', width:800, fields[9], prefill:{...}}, detail:null, noteDialogs:['edit'], demoDataKey:'system-menu'`。
### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 9 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，`tableMinWidth` ~1080）；1024×900 容器横向滚动；390×844 表格仅 `.table-scroll` 容器横向滚动、弹窗全宽、分页无（无分页器）、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、树列 `aria-level`/`aria-expanded` + caret 键盘可达、图标列 `aria-hidden`（名称列承载语义）、类型/状态 Tag 文字+颜色、Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 候选快速定位标「候选，DEMO」+ 弹窗脚注「字段结构已采集（VERIFIED）；提交行为未验证（UNVERIFIED）」；菜单节点/权限标识/路由全为 `demo` 前缀中性串，不抄录真实全量树。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：行内操作真实文案/顺序（操作列不可见）；240 行是否全量 DOM 渲染与页面滚动/加载表现；树展开收起交互；菜单类型=按钮时表单字段差异/联动；菜单图标真实选项清单；上级菜单选项来源与排序；路由地址格式/唯一性、名称唯一性、权限标识生成规则；编辑表单与回填；删除确认/结果（是否级联子节点）；提交校验/结果；其他角色权限；真实菜单树数据。待 owner 确认（不阻塞）：候选快速定位输入是否保留（默认显示但标候选，可配置关闭）；树形表采用引擎 `tree` 模式 + `search` 扩展；宽 Modal 800px 与 3 分组；DEMO 12 节点（不照搬 240 行）；是否后续引入分段/虚拟滚动（本轮不实现）。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 系统管理 > 菜单管理；`/system/menu`；`system:menu:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-system-menu`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「菜单管理」；面包屑「系统管理>菜单管理」 | 标题/面包屑 | `.page-head` H1 + 面包屑 + DEMO 徽标 | 视图切换同步 | 保留 + 层级优化 | 覆盖 | `VERIFIED` |
| `F-03` | 无筛选/无查询表单 | 无筛选 | 不渲染筛选卡/筛选表单（`filter:null`）；仅候选快速定位（非表单，标候选） | 无查询/重置控件 | 保留「无筛选」原样，不硬加筛选表单 | 覆盖（无遗漏） | `VERIFIED` |
| `F-04` | 「+ 新增」按钮条 | 打开新增弹窗 | 页头 `.btn-primary`「新增菜单」 | 打开 `#menu-modal`（上级菜单默认 顶级 0） | 优化：入口并入页头 | 覆盖 | `VERIFIED` |
| `F-05` | 新增菜单弹窗 9 字段/取消/确定 | 创建菜单 | `#menu-modal`（800px，2 列 3 分组）；9 字段一一对应、无权限标识字段 | 3 必填 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段语义；宽 Modal + 分组（UX-04） | 覆盖 9/9 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-06` | 表格 9 列 | 列表展示 | `.data-table[data-r5a-table="system-menu"]` 9 列 + 容器滚动 + 操作列 sticky | 12 个 DEMO 节点渲染；9 列可达 | 保留列/顺序；修复操作列不可见（UX-01） | 覆盖 9/9 | `VERIFIED` 列清单 |
| `F-07` | 菜单名称列树形缩进 + caret | 层级展示/展开收起 | 树列：缩进 20px/层 + `[data-r5a-row-toggle]` + 工具栏展开/收起全部 | 默认全展开；折叠隐藏后代行 | 保留；补齐键盘/语义（UX-03） | 覆盖（交互 PROPOSED） | 结构 `VERIFIED` / 交互 `UNVERIFIED` |
| `F-08` | 类型 Tag 目录/菜单/按钮 | 类型展示 | 分类 Tag：目录 `.tag-info` / 菜单 `.tag-success` / 按钮 `.tag-neutral` | 按 DEMO 渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-09` | 图标列 | 图标展示 | 列类型 `icon`（既有 sprite 图标，`aria-hidden`，空 `-`） | 按 DEMO 图标 id 渲染 | 保留图标列 | 覆盖 | `VERIFIED`（已观察） |
| `F-10` | 权限标识/路由地址/组件路径列 | 权限与路由信息展示 | 3 个等宽列（截断 + `title`，空 `-`） | 按 DEMO 渲染 | 保留列/形态 | 覆盖 | `VERIFIED` |
| `F-11` | 状态 Tag「正常」 | 状态展示 | `.tag-success 正常` / `.tag-neutral 停用` | 按 DEMO 渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-12` | 行内 新增/编辑/删除 | 行操作 | `[data-r5a-row-action="addChild" / "edit" / "delete"]`：`+ 新增`（预选上级）/ 编辑（只读提示）/ 删除（确认 + 本地 DEMO 移除含子树） | 新增子菜单预选上级 + 提示；编辑/删除安全占位 | 保留全部动作（形态按同类页，原操作列不可见） | 覆盖 3/3 | 按钮清单 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-13` | 无分页器（240 行） | — | 不渲染分页（`pagination:null`）；工具行计数 + 候选快速定位 | 12 节点单页展示 | 保留「无分页」原样；240 行真实规模仅记录（不实现虚拟滚动） | 覆盖（无遗漏） | `VERIFIED` |
| `F-14` | 无详情入口/未采集 | — | 不添加详情 Drawer | — | 不编造未采集视图 | 无遗漏 | 无证据（不添加） |
| `F-15` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-16` | 权限 `system:menu:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-17` | 顶部多页签「菜单管理」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch3/system-menu-1440x1000.png` | `#view-system-menu` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch3/system-menu-390x844.png` | `#view-system-menu` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch3/system-menu-quick-locate-1440x1000.png` | `#view-system-menu` 弹窗/抽屉/面板/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch3/system-menu-add-modal-1440x1000.png` | `#view-system-menu` 弹窗/抽屉/面板/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 3 七页验收 **556/556 PASS**（1440×1000 184 项、1024×900 186 项、390×844 186 项；窄屏多 2 项左树折叠入口断言）；同轮回归 **303/303 PASS**（每视口 101 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + 消息页确认 + foundation/design-demo + 剩余真实占位）。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗或 Drawer/校验/焦点/行操作/更多菜单/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 无筛选表单/无分页器 DOM；9 列树表（菜单名称树列/图标/排序/类型 Tag 目录·菜单·按钮/权限标识/路由地址/组件路径/状态/操作，操作列 sticky 且 1440 可达）；12 个 DEL 3 级节点、5 个 caret、图标列 7 图标 + 5 个 `-`；候选「快速定位」按名称/权限标识过滤并保留祖先链路（`demo:pageA` → 示例管理/示例页面 A/查询/修改/删除 5 节点）、无匹配 No-result + 重置清空；行内 `+ 新增` 预选上级菜单 + 提示、新增菜单 800px 9 字段 3 组 3 必填（无权限标识字段）；编辑只读提示；删除确认 + 本地级联移除子树（12→8）。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：DOM 无筛选/分页、9 列可达、候选快速定位保留祖先、9 字段 800px、无权限标识字段 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1/`data-perm="system:menu:list"`；无 `form[data-r5a-filter]`、无分页器 DOM；9 列树表（菜单名称树列/图标/排序/类型 Tag 目录·菜单·按钮/权限标识/路由地址/组件路径/状态/操作），操作列 sticky 且 1440 内可达；12 个 DEMO 3 级节点（目录/菜单/按钮）、缩进 20px/级、caret `aria-expanded`/`aria-level`、展开收起；行内 `+ 新增`（预填上级菜单 + 提示）/编辑（只读提示）/删除（确认 + 本地级联移除），无详情/无更多；800px 新增菜单 Modal 9 字段 3 组（上级菜单含「顶级（0）」、菜单类型 radio、`*显示排序` 默认 1、`*菜单名称`、`*路由地址`、菜单图标 select、是否缓存/显示状态/菜单状态 radio，无权限标识字段）；候选「快速定位」按名称/权限标识过滤并保留祖先链、无匹配 No-result、清空恢复 12 节点，标 DEMO-ONLY 且不改变数据；Loading/Empty/Error+Retry 示例正常 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；类型 Tag 与状态 Tag 文案 + 语义色不单靠颜色；有效提交仅关闭 + 示例 Toast、不写表格；编辑/删除安全占位；未验证项保持 `UNVERIFIED`，未冒充真实 |
| 交互与可访问性 | `PASS` | 树节点键盘可达、caret 展开/收起、`aria-expanded`/`aria-level`；新增弹窗焦点陷阱/Esc/遮罩关闭/焦点返回/滚动锁；必填校验/错误摘要/首错聚焦；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位，与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表仅在容器内滚动、操作列 sticky；弹窗/抽屉不溢出；Logo 170×24；本地 64 个 `file://` 资源（含 Batch 3 页面/数据/样式），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 3 设计；本页 §9.6 截图 `r5-batch3/system-menu-*.png` 全部存在且为 DEMO 数据；本轮修复无视觉变化，未重拍 28 张 r5-batch3 截图；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实菜单/人员/电话/邮箱等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 78/78 通过（三视口）；Batch 3 首轮独立 QA 709 项：700 通过 / 9 失败（2 项缺陷：system-file 行内标签、base-price 重进空态），修复后独立复验 709/709 通过 + 专项修复探针 36/36（含翻页/经菜单重进/再切换）；回归 Batch 2A 1236/1242、2B 1364/1370、2.1 286/292（18 项失败均为脚本过期统计基线：资源数 64、剩余真实占位 20；页面级断言全通过）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 本页首轮与复验均通过；无未关闭缺陷 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/新增弹窗结构；操作列 1440 裁切；交互 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/system-menu.js` + `prototype/data/r5-batch3/system-menu-demo.js` + 共享 `r5-list-engine.js`（E1–E9 扩展）/ `r5-batch3.css`；自测 556/556 PASS（见 §9.7）；独立 QA 首轮 709 项（700 通过/9 失败，2 项缺陷）→ 修复后独立复验 709/709 通过（本页 78/78）、专项修复探针 36/36，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；树展开交互、240 行是否全量 DOM、按钮类型字段联动、编辑/删除/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
