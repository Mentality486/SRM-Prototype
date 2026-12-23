# 页面级交付记录 · `base-warehouse`（基础档案 / 仓库档案）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 2B（组织树 + 基础档案主数据第二批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-23；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `base-warehouse` / 仓库档案（原页 H1 为「仓库管理」） |
| 所属模块 / 原菜单 | 基础档案 / 基础档案 > 仓库档案（MENU_TREE 排序 3） |
| 原路由 / 组件 / 权限标识 | `/base/warehouse` · `base/warehouse/index` · `base:warehouse:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「基础档案 > 仓库档案」→ `data-view="base-warehouse"` / `#view-base-warehouse` / `data-page-key="base-warehouse"`；导航 leaf id `base-warehouse` 的 `data-view-target` 由 `real-placeholder` 映射为 `base-warehouse`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（页头 + 5 字段筛选 + 12 列 + 10条/页分页）+ 只读详情 Drawer（B3）+ 行内「更多」菜单（停用/删除，B7）+ B4 新增表单（宽 Modal 800px，D-16 9 字段中等表单） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-23） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统页头/5 字段筛选/12 列/行操作/更多菜单项/详情 Drawer 字段/新增弹窗 9 字段与选项 `VERIFIED`（详情行标注 PARTIAL）；查询/详情滚动/编辑/停用/删除/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-23（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 基础档案表·仓库档案行、§2 详情「仓库详情」、§3 新增仓库、§3b 更多菜单、§3c 仓库类型/所属工厂/状态选项；`raw/pages/base-warehouse-ex.txt`、`raw/det-base-warehouse.txt`、`raw/v2/add-base-warehouse.txt`、`raw/v2/more-base-warehouse.txt`、`raw/v2/opts-base-warehouse.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/base-warehouse.png`（列表，3 行；1440 下仅见 ID/仓库编码/仓库名称/所属工厂/所属公司/仓库类型 + 固定操作列）、`detail-base-warehouse.png`（详情 Drawer）、`add-base-warehouse.png`（新增弹窗）、`more-base-warehouse.png`（更多菜单）；截图含真实工厂/公司/仓库/地址/人员/电话，本记录与原型不抄录（`VERIFIED`） |
| 列表页观察 | 页头 H1「仓库管理」（菜单/面包屑为「仓库档案」）+ 副标题「仓库主数据：编码、名称、所属工厂、类型与联系信息」+ 右上「+ 新增仓库」主按钮；面包屑「基础档案>仓库档案」；筛选两行：仓库编码[input ph=仓库编码]、仓库名称[input ph=仓库名称]、仓库类型[select ph=全部；选项 原材料库/半成品库/成品库/不良品库]；第二行 所属工厂[select ph=全部；2 项真实工厂名，不抄录]、状态[select ph=全部；正常/停用] + 「搜索」「重置」；表格 **12 列**（清单 cols 共 12 项）：ID、仓库编码、仓库名称、所属工厂、所属公司、仓库类型、仓库地址、管理员、联系电话、状态、创建时间、操作；**1440 截图仅见前 6 列 + 右侧固定操作列，仓库地址/管理员/联系电话/状态/创建时间 5 列未显示**；仓库类型列为 Tag（原材料库蓝、成品库绿）；首屏 3 行；操作列「详情」「编辑」+「更多▾」；分页「共 3 条 10条/页 1 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 详情 Drawer「仓库详情」 | 右侧抽屉，标题「仓库详情」+ 关闭 X；只读键值表 14 项：仓库编码、仓库名称、所属工厂、所属公司、仓库类型、仓库地址、管理员、联系电话、状态（Tag 正常）、备注、创建者、创建时间、更新者、更新时间；底部说明「本页仅管理仓库档案本身：后端未提供库存、物料、收货数量等接口，本页不展示相关数字。」；无底部按钮（`VERIFIED` 字段/结构；行标注 PARTIAL） |
| 新增仓库弹窗（仅打开后取消）及更多菜单 | 弹窗「新增仓库」：仓库编码[input ph=留空则按编码规则自动生成]、`*仓库名称`[input ph=请输入仓库名称]、所属工厂[select ph=选择所属工厂；帮助「所属工厂非必填；只可选择启用工厂，已停用工厂/停用公司下的工厂不可新选。」]、仓库类型[select ph=请选择；选项 原材料库/半成品库/成品库/不良品库]、仓库地址[input ph=请输入仓库地址]、管理员[input ph=请输入管理员]、联系电话[input ph=请输入联系电话]、状态[radio 正常(默认)/停用]、备注[textarea 0/500]；底部「取消」「确定」；2 列布局；「更多」菜单项「停用」「删除」（仅打开查看未点击）（`VERIFIED` 结构/帮助文本） |
| 证据差异与限制 | 页面名：H1「仓库管理」/ 菜单与面包屑「仓库档案」（新 UI 保留 H1「仓库管理」、Sidebar/面包屑「仓库档案」）；**任务文本「列 11」与证据不一致，按清单 cols 共 12 列（含所属公司）保留 12 列**；筛选主按钮截图为「搜索」（按 D-01 统一「查询」）；所属工厂 2 项真实名称不抄录 → DEMO 中性选项；仓库类型 4 项原样保留；`raw` filters 末项 `"[]"` 为残留；编辑/停用/删除/查询/分页/提交结果未采集（`UNVERIFIED`）；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 基础档案 > 仓库档案；`/base/warehouse`；`base:warehouse:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 页头/面包屑 | H1「仓库管理」+ 副标题 + 主按钮「+ 新增仓库」；面包屑「基础档案>仓库档案」 | 页面加载 | `base-warehouse.png` | `VERIFIED` |
| `F-03` | 筛选：仓库编码 | 文本输入，ph=仓库编码 | 筛选卡 | `base-warehouse-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：仓库名称 | 文本输入，ph=仓库名称 | 筛选卡 | `base-warehouse-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：仓库类型 | 下拉 ph=全部；选项 原材料库/半成品库/成品库/不良品库 | 筛选卡 | `opts-base-warehouse.txt` | `VERIFIED` 选项 |
| `F-06` | 筛选：所属工厂 | 下拉 ph=全部；2 项真实工厂名（不抄录） | 筛选卡 | `opts-base-warehouse.txt`；`base-warehouse.png` | `VERIFIED` 形态 / 文本不抄录 |
| `F-07` | 筛选：状态 | 下拉 ph=全部；选项 正常/停用 | 筛选卡 | `opts-base-warehouse.txt` | `VERIFIED` 选项 |
| `F-08` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `base-warehouse.png`；`FUNCTION_INVENTORY.md` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-09` | 新增仓库入口 + 弹窗 | 页头「+ 新增仓库」；弹窗 9 字段（1 必填；所属工厂/仓库类型 select + 帮助；状态 radio；备注 0/500）+ 取消/确定；仅打开/取消 | 页头 | `add-base-warehouse.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-10` | 表格列 | 12 列：ID、仓库编码、仓库名称、所属工厂、所属公司、仓库类型、仓库地址、管理员、联系电话、状态、创建时间、操作 | 主内容区 | `base-warehouse-ex.txt` | `VERIFIED` |
| `F-11` | 仓库类型标签 | 仓库类型列 Tag（原材料库蓝、成品库绿；半成品库/不良品库 未观察） | 仓库类型列 | `base-warehouse.png` | `VERIFIED`（观察 2 项） |
| `F-12` | 状态标签 | 状态列 Tag「正常」（详情亦见） | 状态列 | `detail-base-warehouse.png`；§1 行记录 | `VERIFIED`（已观察） |
| `F-13` | 详情入口 + Drawer | 行内「详情」→ 右侧 Drawer「仓库详情」14 字段 + 底部说明，无按钮 | 操作列 | `detail-base-warehouse.png`；§2 | `VERIFIED` 结构（行标注 PARTIAL） |
| `F-14` | 行内编辑 | 行内「编辑」（未点击；表单/回填未采集） | 操作列 | `FUNCTION_INVENTORY.md`；`base-warehouse.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-15` | 更多菜单 | 行内「更多▾」→ 菜单项「停用」「删除」（仅打开查看未点击） | 操作列 | `more-base-warehouse.png`；§3b | `VERIFIED` 菜单项 / 流程 `UNVERIFIED` |
| `F-16` | 分页 | 共 3 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | `base-warehouse.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-17` | 权限/可见性 | `base:warehouse:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-18` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-19` | 全局 Shell | 顶部多页签「仓库档案」；手风琴侧栏 | 全局框架 | `base-warehouse.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 12 列表格在 1440 下仅见前 6 列 + 右侧固定操作列，**仓库地址/管理员/联系电话/状态/创建时间 5 列不可见**且无可见横向滚动提示；所属公司列被截断 | 高 | `base-warehouse.png`（可见列 vs DOM 12 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 12 列全部可达，390 下仅容器滚动 |
| `UX-02` | 筛选区布局 | 5 个筛选字段分两行（第一行 3 字段；第二行所属工厂/状态 + 搜索/重置），字段/按钮对齐不齐、扫描路径割裂 | 中 | `base-warehouse.png` | 响应式筛选网格：1440 单行 5 字段 + 查询/重置（或 3+2 对齐网格）；1024 两列；390 单列；按钮统一右对齐 |
| `UX-03` | 操作列/更多菜单 | 「详情」「编辑」「更多▾」两行排布撑高行高；更多菜单「停用」「删除」同级无语义区分 | 中 | `base-warehouse.png`；`more-base-warehouse.png` | 操作列单行紧凑；删除 danger + 分隔线；停用↔启用按行状态渲染（D-18 语义，PROPOSED） |
| `UX-04` | 新增弹窗 | 9 字段 2 列单区无分组；所属工厂帮助文本挤在字段下方；仓库类型仅见「请选择」占位；无错误摘要证据 | 低 | `add-base-warehouse.png` | 宽 Modal 800px + 3 分组 + label 在上 + 帮助文本整行；仓库类型显示已采集 4 项选项；错误摘要 |
| `UX-05` | 页面命名/筛选 | H1「仓库管理」与菜单/面包屑「仓库档案」不一致；筛选主按钮「搜索」与 D-01「查询」不一致；所属工厂 2 项真实名称 | 低 | `base-warehouse.png` | 保留 H1「仓库管理」与菜单/面包屑「仓库档案」（按证据）；统一「查询」「重置」；所属工厂 DEMO 示例工厂 A/B（不抄真实名） |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A 共享引擎（`prototype/pages/r5-list-engine.js`、`data-r5a-*`），所需最小扩展见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="base-warehouse" id="view-base-warehouse" data-page-key="base-warehouse" data-demo-view="true" hidden>`；面包屑「基础档案 / 仓库档案」；`data-perm="base:warehouse:list"` 只作元数据（D-14）。
- `.page-head`（保留原页头结构）：Eyebrow `BASE · WAREHOUSES`、H1「仓库管理」、说明「仓库主数据：编码、名称、所属工厂、类型与联系信息（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧主操作「新增仓库」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（5 字段 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）；行内「详情」→ 详情 Drawer；「更多」→ 菜单（停用/删除）。无独立按钮条。
### 9.4.2 筛选与表格（12 列宽表 + 更多）
- 筛选：`[name="warehouseCode"]` input（ph=仓库编码）、`[name="warehouseName"]` input（ph=仓库名称）、`[name="warehouseType"]` select（全部/原材料库/半成品库/成品库/不良品库，§3c 原样）、`[name="factoryId"]` select（全部 + `示例工厂 A/B` DEMO 中性选项，不抄真实工厂名）、`[name="status"]` select（全部/正常/停用，§3c 原样）；查询/重置回第 1 页；Enter 提交。
- 12 列全保留、顺序不变：ID（muted 等宽）、仓库编码（mono 定宽）、仓库名称（主文本弹性截断）、所属工厂（弹性截断）、所属公司（弹性截断 + `title`）、仓库类型（分类 Tag：原材料库 `.tag-info` / 半成品库 `.tag-info` / 成品库 `.tag-success` / 不良品库 `.tag-warning`；仅原材料库蓝、成品库绿有观察，其余为候选色待确认）、仓库地址（弹性截断）、管理员、联系电话（等宽，DEMO `138****0001…` 掩码）、状态（`.tag-success 正常` / `.tag-neutral 停用`）、创建时间（等宽）、操作（`.is-actions` 右对齐，sticky right 候选，单行紧凑）。
- 行操作：`详情`（`detail`）、`编辑`（`edit`）、`更多`（`more`）；更多菜单 `#r5a-more-menu`：① `停用`/`启用`（D-18 语义，PROPOSED；原仅观察「停用」）；② `删除`（danger + 分隔线）；Esc/外点关闭并返回触发按钮。
- DEMO：12 条中性记录（`DEMO_WH_01…12`、`示例仓库 01…12`、所属工厂 示例工厂 A/B、所属公司 示例公司 A、仓库类型 原材料库×5/半成品库×3/成品库×2/不良品库×2、`示例仓库地址 01…12`、`示例管理员 01…12`、`138****0001…`、状态 正常×10/停用×2、创建时间示例、备注「示例备注（DEMO）」）；10 条/页 → 2 页（原页 3 条，DEMO 扩充仅用于演示分页与 12 列滚动）；分页「共 N 条（DEMO）」+ `10条/页` + 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 详情 Drawer（只读，B3）
- `#warehouse-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="warehouse-drawer-title"][hidden]`，右侧滑出，宽 `min(480px,100vw)`（窄屏全宽），body 内滚动；触发 `[data-r5a-row-action="detail"]`。
- 标题「仓库详情」+ 关闭 X；只读键值表 14 项（顺序对齐 §2）：仓库编码、仓库名称、所属工厂、所属公司、仓库类型（Tag）、仓库地址、管理员、联系电话、状态（Tag）、备注、创建者、创建时间、更新者、更新时间；底部 `.notice` 保留原说明「本页仅管理仓库档案本身：后端未提供库存、物料、收货数量等接口，本页不展示相关数字。」；**无底部按钮、无编辑控件、无虚构库存统计**；Esc/遮罩/X 关闭并焦点返回「详情」；滚动锁。
### 9.4.4 新增仓库弹窗（宽 Modal 800px，D-16 9 字段）与安全占位
- `#warehouse-modal.modal.wide-modal`（800px，2 列 → 窄屏 1 列，body 内滚动）；表单 `#warehouse-form[data-r5a-form="base-warehouse"]`，3 组：**基本信息**：仓库编码（input，ph=留空则按编码规则自动生成；帮助「留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。」）、`*仓库名称`（input，ph=请输入仓库名称）、所属工厂（select，ph=选择所属工厂；选项 示例工厂 A/B；帮助整行「所属工厂非必填；只可选择启用工厂，已停用工厂/停用公司下的工厂不可新选。」）、仓库类型（select，ph=请选择；选项 原材料库/半成品库/成品库/不良品库）；**地址与联系**：仓库地址（input，ph=请输入仓库地址）、管理员（input，ph=请输入管理员）、联系电话（input，ph=请输入联系电话）；**状态与备注**：状态 radio（正常[默认]/停用）、备注（textarea，maxlength=500，右下 `0 / 500` 计数）。
- 校验与提交：1 项必填（仓库名称）；编码自动生成/唯一性、所属工厂「仅启用工厂可选」规则来自界面帮助文本（`VERIFIED` 文本），前端仅做必填 + 通用长度示例（真实后端校验 `UNVERIFIED`）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#warehouse-note-modal` 只读提示「编辑仓库（未采集）」，按钮「知道了」，焦点返回；不复用新增弹窗冒充编辑。
- **更多·停用/启用**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「停用仓库（演示）」/「启用仓库（演示）」，描述含「真实启停规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存切换状态 + Toast「示例反馈：已更新本地 DEMO 状态（不执行真实操作）」。**更多·删除**：确认标题「删除仓库（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」。
### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch2b/base-warehouse-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH2B_DEMO['base-warehouse']）
window.SRM_R5_BATCH2B_DEMO = window.SRM_R5_BATCH2B_DEMO || {};
window.SRM_R5_BATCH2B_DEMO['base-warehouse'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { types: [{ value: '', label: '全部' }, { value: 'raw', label: '原材料库' }, { value: 'semi', label: '半成品库' }, { value: 'finished', label: '成品库' }, { value: 'defect', label: '不良品库' }], factories: [{ value: '', label: '全部' }, { value: 'f1', label: '示例工厂 A' }, { value: 'f2', label: '示例工厂 B' }], status: [{ value: '', label: '全部' }, { value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  rows: [ { id: 1, warehouseCode: 'DEMO_WH_01', warehouseName: '示例仓库 01', factoryId: 'f1', factoryLabel: '示例工厂 A', companyLabel: '示例公司 A', warehouseType: 'raw', warehouseTypeLabel: '原材料库', address: '示例仓库地址 01', admin: '示例管理员 01', phone: '138****0001', status: '0', createdAt: '2026-12-20 09:00:00（示例）', remark: '示例备注（DEMO）', creator: '示例创建者', updater: '-', updatedAt: '-', demo: true } /* …02–12；正常×10/停用×2 */ ],
  form: { factoryOptions: [{ value: 'f1', label: '示例工厂 A' }, { value: 'f2', label: '示例工厂 B' }], typeOptions: [{ value: 'raw', label: '原材料库' }, { value: 'semi', label: '半成品库' }, { value: 'finished', label: '成品库' }, { value: 'defect', label: '不良品库' }], statusOptions: [{ value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  detail: { kind: 'drawer', drawerId: 'warehouse-drawer', title: '仓库详情', notice: '本页仅管理仓库档案本身：后端未提供库存、物料、收货数量等接口，本页不展示相关数字。' },
  moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }]
});
```
### 9.4.6 共享引擎复用与最小扩展（供 Prototyper lead）
- **分工**：复用 `prototype/pages/r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射；每页 worker 只写 `prototype/pages/base-warehouse.js` 与 `prototype/data/r5-batch2b/base-warehouse-demo.js`。
- **最小引擎扩展**：仅需 `getData` 兼容 `window.SRM_R5_BATCH2B_DEMO`（先查 2B 再查 2A，配置 `storeKey:'r5-batch2b'`；不改 2A 数据/行为）。其余沿用现有能力：5 字段筛选（`fields` 支持 2 行布局或引擎响应式网格自动换行）、12 列表格、`pagination:{pageSize:10, pageSizes:[10]}`、`rowActions:['detail','edit','more']`、`moreMenu`（`toggleStatus` 已按行状态渲染 停用/启用）、`detail` Drawer（fields 14 + notice）、`create.groups`（3 组 9 字段）、`notes.edit`；仓库类型分类标签用既有 `tagMaps`。**无需新 hook/新字段类型**。
- **本页 hooks**：根 `[data-r5a-page="base-warehouse"]`；筛选 `form[data-r5a-filter="base-warehouse"]`（`name="warehouseCode"|"warehouseName"|"warehouseType"|"factoryId"|"status"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count="base-warehouse"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="base-warehouse"]`/`[data-r5a-tbody="base-warehouse"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="base-warehouse"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size="base-warehouse"]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"|"edit"|"more"][data-row-id]`；更多 `#r5a-more-menu[data-r5a-more-menu="base-warehouse"]` 项 `[data-r5a-more-action="toggleStatus"|"delete"]`；详情 `#warehouse-drawer[data-r5a-drawer="base-warehouse"]`；新增 `[data-r5a-action="open-create"]` → `#warehouse-modal`/`#warehouse-form`（字段 `#warehouse-f-warehouseCode|warehouseName|factoryId|warehouseType|address|admin|phone|status|remark`）；提示 `#warehouse-note-modal`；确认 `#r5a-confirm-modal`。配置：`pageKey:'base-warehouse', prefix:'warehouse', breadcrumb:['基础档案','仓库档案'], perm:'base:warehouse:list', filter, columns[12], tagMaps:{typeMap}, statusMap, pagination:{pageSize:10, pageSizes:[10]}, rowActions:['detail','edit','more'], moreMenu:[{key:'toggleStatus'},{key:'delete',tone:'danger'}], create:{modalId:'warehouse-modal', width:800, fields[9]}, detail:{drawerId:'warehouse-drawer', fields[14]}, noteDialogs:['edit'], demoDataKey:'base-warehouse'`。
### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 12 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选）；1024×900 筛选两列 + 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、Drawer 全宽、弹窗全宽、更多菜单边缘内收、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、分类/状态 Tag 文字+颜色、更多菜单 `role="menu"`/`menuitem` + 键盘 + Esc + 焦点返回、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗/抽屉脚注「字段结构已采集（VERIFIED）；交互/提交行为未验证（UNVERIFIED）」；工厂/公司/仓库/地址/人员/电话全为中性 DEMO 值或掩码（不抄真实名称）。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：所属工厂/仓库类型/所属公司的完整真实选项（仓库类型 4 项与状态 2 项已采集；所属工厂 2 项不抄录）；半成品库/不良品库标签颜色；查询/分页/重置结果；详情 Drawer 真实数据完整性（行标注 PARTIAL）；编辑表单与回填；停用/启用/删除确认与结果；新增提交校验/成功失败反馈；编码生成/唯一性、所属工厂「仅启用可选」后端校验；其他角色权限；真实数据值。待 owner 确认（不阻塞）：12 列 sticky 操作列 + 容器滚动；仓库类型标签色；所属工厂 DEMO 选项；更多菜单停用↔启用按状态渲染；宽 Modal 800px。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 基础档案 > 仓库档案；`/base/warehouse`；`base:warehouse:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-base-warehouse`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | H1「仓库管理」+ 副标题 + 主按钮「+ 新增仓库」；面包屑 | 页头/标题 | `.page-head` H1「仓库管理」+ 说明 +「新增仓库」+ DEMO 徽标；面包屑「基础档案 / 仓库档案」 | 视图切换同步 | 保留原页头结构与两套名称（按证据） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：仓库编码 input（ph=仓库编码） | 关键字筛选 | `input[name="warehouseCode"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：仓库名称 input（ph=仓库名称） | 关键字筛选 | `input[name="warehouseName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：仓库类型下拉（全部；4 项） | 枚举筛选 | `select[name="warehouseType"]`（全部 + 原材料库/半成品库/成品库/不良品库） | 查询联动；重置回「全部」 | 保留选项原样（§3c） | 覆盖 | `VERIFIED` |
| `F-06` | 筛选：所属工厂下拉（全部；2 项真实工厂） | 枚举筛选 | `select[name="factoryId"]`（全部 + 示例工厂 A/B） | 查询联动；重置回「全部」 | 保留形态；真实选项不抄录、用 DEMO 占位 | 覆盖 | `VERIFIED` 形态 / 选项文本 `UNVERIFIED` |
| `F-07` | 筛选：状态下拉（全部；正常/停用） | 枚举筛选 | `select[name="status"]`（全部/正常/停用） | 查询联动；重置回「全部」 | 保留 + 显式「全部」 | 覆盖 | `VERIFIED` |
| `F-08` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01，UX-05） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-09` | 页头「+ 新增仓库」→ 9 字段弹窗（所属工厂/仓库类型 select + 帮助） | 创建仓库 | `#warehouse-modal`（800px，2 列 3 分组）；9 字段一一对应 | 必填校验 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段/控件/帮助语义；宽 Modal + 分组（UX-04） | 覆盖 9/9 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-10` | 表格 12 列 | 列表展示 | `.data-table[data-r5a-table="base-warehouse"]` 12 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；全部列可达 | 保留列/顺序（12 列，含所属公司）；修复 5 列不可见（UX-01） | 覆盖 12/12 | `VERIFIED` |
| `F-11` | 仓库类型 Tag（原材料库蓝/成品库绿） | 类型展示 | 分类 Tag：原材料库 `.tag-info` / 半成品库 `.tag-info` / 成品库 `.tag-success` / 不良品库 `.tag-warning` | 按 DEMO 渲染 | 保留观察到的 2 色；另 2 项为候选色（待确认） | 覆盖 | `VERIFIED`（观察 2 项） |
| `F-12` | 状态 Tag「正常」 | 状态展示 | `.tag-success 正常` / `.tag-neutral 停用` | 按 DEMO 渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-13` | 行内「详情」→ Drawer「仓库详情」14 字段 + 底部说明 | 只读详情 | `#warehouse-drawer`（右侧 Drawer，480px，只读 14 项 + 底部说明，无按钮） | 点击「详情」打开；Esc/遮罩/X 关闭并返回焦点 | 保留字段/说明；移动端全宽 | 覆盖 14/14 项 | `VERIFIED` 结构（行标注 PARTIAL） |
| `F-14` | 行内「编辑」 | 行编辑（未采集） | `.link-btn` 编辑 → `#warehouse-note-modal` 只读提示 | 仅提示「编辑表单/回填未采集（UNVERIFIED）」 | 保留入口 + 安全占位 | 覆盖（安全占位） | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-15` | 行内「更多▾」→ 停用、删除 | 更多菜单（未点击） | `[data-r5a-row-action="more"]` → `#r5a-more-menu`：停用/启用、删除（danger） | 停用↔启用/删除 → 确认 Modal + 本地 DEMO 状态切换/移除 + Toast | 保留菜单项 + 危险语义/分隔（UX-03，D-18 语义） | 覆盖 2/2 | `VERIFIED` 菜单项 / 流程 `UNVERIFIED` |
| `F-16` | 分页（共 3 条/10条/页/页码/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；筛选回页 1 | 保留含每页条数下拉（仅已采集选项） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-17` | 权限 `base:warehouse:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-18` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-19` | 顶部多页签「仓库档案」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-warehouse-1440x1000.png` | `#view-base-warehouse` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch2b/base-warehouse-390x844.png` | `#view-base-warehouse` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-warehouse-detail-drawer-1440x1000.png` | `#view-base-warehouse` 弹窗/抽屉/树/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-warehouse-more-menu-1440x1000.png` | `#view-base-warehouse` 弹窗/抽屉/树/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 2B 八页验收 **786/786 PASS**（每视口 262 项；1440×1000 / 1024×900 / 390×844 全通过）；同轮回归 **234/234 PASS**（每视口 78 项：Batch 2A 8 页引擎核心 + Batch 2.1 用户管理 + Batch 1 核心 + foundation/design-demo）。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗或 Drawer/校验/焦点/行操作/更多菜单/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 5 字段筛选（仓库类型 4 项原样、所属工厂 示例工厂 A/B）、12 列、10条/页下拉；仓库类型分类 Tag（原材料库 info / 成品库 success）；详情 Drawer 14 字段 + 库存/物料说明；更多菜单 停用/启用/删除；800px 新增 9 字段 3 组。三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：12 列可达、14 字段 Drawer、5 字段筛选、9 字段 Modal |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1 仓库管理（面包屑 仓库档案）/`data-perm="base:warehouse:list"`；5 筛选（仓库类型 4 项原样/所属工厂 DEMO/状态）；12 列全部可达（仓库地址/管理员/联系电话/状态/创建时间不丢失）；仓库类型 Tag；详情 Drawer 14 字段 + 底部“不含库存/物料/收货数量”说明无按钮；更多 2 项；800px 9 字段新增；10 条/页下拉；真实写入/编辑回填/提交结果/其他角色权限等未验证项保持 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；未验证行为未冒充真实；写入类操作仅只读提示/确认弹窗/本地 DEMO 安全占位；D-18 缺陷页新 UI 正常按行状态渲染「停用/启用」、无 `{ row.status` 模板文本 |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置（按页证据）；三视口实测行操作 Modal/Drawer 取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁；新增表单必填/自定义校验/错误摘要/首错聚焦/有效提交仅 Toast 不写表格；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位且与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表/表格仅在容器内滚动、sticky 操作列；弹窗/抽屉不溢出；Logo 170×24；本地 49 个 `file://` 资源（文档、CSS、JS、8 页数据模块、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 2B 设计；本页 §9.6 截图全部存在且为 DEMO 数据；28 张 r5-batch2b 截图均为 DEMO（无视觉变化未重拍，引用完整）；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实公司/部门/工厂/仓库/物料/人员/电话/金额/税率等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch 2A/2.1/1 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 165/165 通过（三视口）；首轮独立 QA 1370 项：1364 通过、2 页缺陷（taxRate/paymentTerm）；修复后独立复核 1370/1370 全通过 + 修复专项 48/48；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23；无凭据/外部请求/真实写入 |
| 缺陷与复验记录 | `QA-01 共享回归` | 本页无自身缺陷；共享引擎修复未影响本页 12 列/详情 Drawer/更多菜单/新增表单；三视口 165/165 通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/详情 Drawer/新增弹窗/更多菜单结构；交互 `UNVERIFIED`） | 见 §9.1；详情行标注 PARTIAL |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-23） | 本地静态原型完成：`prototype/pages/base-warehouse.js` + `prototype/data/r5-batch2b/base-warehouse-demo.js` + 共享 `r5-list-engine.js`（E1–E10 扩展）/ `r5-batch2b.css`；自测 786/786 PASS（见 §9.7）；独立 QA 首轮 1370 项（1364 通过/2 页缺陷）→ 修复后独立复核 1370/1370 通过（本页 165/165，修复专项 48/48），详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实写入/编辑回填/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
