# 页面级交付记录 · `base-material`（基础档案 / 物料档案）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 2B（组织树 + 基础档案主数据第二批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-23；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `base-material` / 物料档案 |
| 所属模块 / 原菜单 | 基础档案 / 基础档案 > 物料档案（MENU_TREE 排序 4） |
| 原路由 / 组件 / 权限标识 | `/base/material` · `base/material/index` · `base:material:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「基础档案 > 物料档案」→ `data-view="base-material"` / `#view-base-material` / `data-page-key="base-material"`；导航 leaf id `base-material` 的 `data-view-target` 由 `real-placeholder` 映射为 `base-material`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（6 字段筛选 + **14 列宽表** + 10条/页分页；原页无 H1 页头）+ 5 分组只读详情 Drawer（B3）+ **行内 4 动作**（详情/编辑/停用/删除，无「更多」）+ B4 新增物料长表单（**宽 Drawer 720px**，D-16 >10 字段长表单规则，12 字段） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-23） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统筛选 6 字段与已采集选项、14 列、行内 4 动作、详情 Drawer 5 分组字段、新增弹窗 12 字段与帮助/脚注 `VERIFIED`（详情行标注 PARTIAL）；查询/详情滚动/编辑/停用/删除/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-23（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 基础档案表·物料档案行、§2 详情「物料详情」、§3 新增物料、§3c 采购品类/计量单位/物料类型/状态选项；`raw/pages/base-material-ex.txt`、`raw/det-base-material.txt`、`raw/v2/add-base-material.txt`、`raw/v2/opts-base-material.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/base-material.png`（列表，10 行；**无 H1 页头**，筛选项下直接「+ 新增物料」按钮条 + 表格；1440 下仅见 ID/物料编码/物料名称/采购品类/规格/型号(截断) + 固定操作列）、`detail-base-material.png`（5 分组详情 Drawer）、`add-base-material.png`（新增弹窗）；截图含真实物料名称/规格/型号/品牌/价格/编码，本记录与原型不抄录（`VERIFIED`） |
| 列表页观察 | 标题「物料档案」；面包屑「基础档案>物料档案」；**无页面标题区**；筛选两行：物料编码[input ph=物料编码]、物料名称[input ph=物料名称]、采购品类[select ph=全部；8 项]、计量单位[select ph=全部；7 项]、物料类型[select ph=全部；5 项]、状态[select ph=全部；正常/停用] + 「搜索」「重置」；「+ 新增物料」独立按钮条；表格 **14 列**（清单 cols 共 14 项）：ID、物料编码、物料名称、采购品类、规格、型号、品牌、计量单位、参考单价、物料类型、ERP 物料编码、状态、创建时间、操作；**1440 截图仅见前 6 列（型号半截）+ 右侧固定操作列，品牌/计量单位/参考单价/物料类型/ERP 物料编码/状态/创建时间 7 列未显示**；首屏 10 行；**行内动作 4 个：详情（蓝）、编辑（蓝）、停用（橙）、删除（红），无「更多」**；分页「共 41 条 10条/页 1 2 3 4 5 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 详情 Drawer「物料详情」（5 分组） | 右侧抽屉（约 500px 宽，可滚动），标题「物料详情」+ 关闭 X；分组：**基本信息**（物料编码、物料名称、规格、型号、品牌、参考价格、备注）、**分类信息**（采购品类、分类路径、分类 ID）、**计量信息**（计量单位、计量单位 ID）、**状态信息**（状态 Tag、物料类型 Tag、来源类型、ERP 编码）、**审计信息**（创建者、创建时间、更新者、更新时间）；底部说明「参考价格为物料档案上的参考值，不是采购成交价；来源类型由后端返回（手工录入 / ERP 同步），后端无来源字典。后端物料档案没有库存、采购、在途/未交付、报价数据接口，也没有物料级辅助单位/换算系数/精度字段；本页不展示上述数据。辅助单位与换算关系在「计量单位」中维护。」；无底部按钮（`VERIFIED` 分组/字段；行标注 PARTIAL） |
| 新增物料弹窗（仅打开后取消） | 标题「新增物料」；12 字段：物料编码[input ph=留空则按编码规则自动生成]、`*物料名称`[input ph=请输入物料名称]、采购品类[select ph=选择采购品类]、`*计量单位`[select ph=选择计量单位]、规格[input ph=请输入规格]、型号[input ph=请输入型号]、品牌[input ph=请输入品牌]、参考价格[input ph=参考价（元），可留空；帮助「档案参考值，不是采购成交价；按字符串提交，最多 6 位小数（后端列 DECIMAL(18,6)）。」]、物料类型[select ph=选择物料类型]、ERP 物料编码[input ph=ERP 集成预留字段]、状态[radio 正常(默认)/停用]、备注[textarea 0/500；脚注「后端没有独立的「物料描述 / 辅助单位 / 换算系数 / 精度」字段：物料描述可记录在备注；辅助单位与换算关系在「计量单位」中维护，本页不伪造这些字段。」]；底部「取消」「确定」；2 列（约 640px）（`VERIFIED` 结构/帮助文本；提交 `UNVERIFIED`） |
| 证据差异与限制 | **任务文本「列 13」与证据不一致，按清单 cols 共 14 列保留 14 列**；§3c 计量单位标签写「(6)」但实际列出 7 项（个（pcs）/台/套（set）/千克（kg）/米（m）/箱（box）/次（srv）），按 7 项原样保留；采购品类 8 项、物料类型 5 项、状态 2 项原样；筛选主按钮「搜索」→ 按 D-01 统一「查询」；编辑表单/停用/删除/查询/分页/提交结果未采集（`UNVERIFIED`）；不抄录真实物料数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 基础档案 > 物料档案；`/base/material`；`base:material:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「物料档案」；面包屑「基础档案>物料档案」；**列表无 H1 页头/副标题** | 页面加载 | `base-material.png`；`base-material-ex.txt` | `VERIFIED`（无页头） |
| `F-03` | 筛选：文本 2 字段 | 物料编码[input ph=物料编码]、物料名称[input ph=物料名称] | 筛选卡 | `base-material-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：下拉 4 字段 | 采购品类（8 项：原材料/电子元器件/五金结构件/包装材料/设备资产/生产设备/服务/工程）、计量单位（7 项：个（pcs）/台/套（set）/千克（kg）/米（m）/箱（box）/次（srv））、物料类型（5 项：原材料/半成品/成品/设备/备件）、状态（2 项：正常/停用）；ph 均为「全部」 | 筛选卡 | `opts-base-material.txt`；`base-material.png` | `VERIFIED` 选项 |
| `F-05` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `base-material.png`；`FUNCTION_INVENTORY.md` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-06` | 新增物料入口 | 「+ 新增物料」独立按钮条 | 筛选卡下方 | `base-material.png` | `VERIFIED` |
| `F-07` | 新增物料弹窗 | 12 字段（2 必填；4 个 select；参考价格 input；状态 radio；备注 0/500）+ 帮助/脚注 + 取消/确定；仅打开/取消 | 「+ 新增物料」 | `add-base-material.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格列 | 14 列：ID、物料编码、物料名称、采购品类、规格、型号、品牌、计量单位、参考单价、物料类型、ERP 物料编码、状态、创建时间、操作 | 主内容区 | `base-material-ex.txt` | `VERIFIED` |
| `F-09` | 物料类型标签 | 物料类型列 Tag（详情中「原材料」为蓝描边；其余类型颜色未观察） | 物料类型列/详情 | `detail-base-material.png`；`FUNCTION_INVENTORY.md`（标签示例「原材料」） | `VERIFIED`（观察 1 项） |
| `F-10` | 状态标签 | 状态列 Tag「正常」（详情亦见） | 状态列 | `detail-base-material.png`；§1 行记录 | `VERIFIED`（已观察） |
| `F-11` | 详情入口 + Drawer | 行内「详情」→ 右侧 Drawer「物料详情」5 分组（20 字段）+ 底部说明，无按钮 | 操作列 | `detail-base-material.png`；§2 | `VERIFIED` 结构（行标注 PARTIAL） |
| `F-12` | 行内编辑 | 行内「编辑」（未点击；表单/回填未采集） | 操作列 | `FUNCTION_INVENTORY.md`；`base-material.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-13` | 行内停用 | 行内「停用」（橙色；与「更多」不同，直接行内动作；未点击，确认/结果未采集） | 操作列 | `FUNCTION_INVENTORY.md`；`base-material.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-14` | 行内删除 | 行内「删除」（红色；未点击，确认/结果未采集） | 操作列 | `FUNCTION_INVENTORY.md`；`base-material.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-15` | 分页 | 共 41 条、5 页、10条/页（下拉）、上一页/下一页、前往页 | 表格底部 | `base-material.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-16` | 权限/可见性 | `base:material:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-17` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-18` | 全局 Shell | 顶部多页签「物料档案」；手风琴侧栏 | 全局框架 | `base-material.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 14 列表格在 1440 下仅见前 6 列（型号半截）+ 右侧固定操作列，**品牌/计量单位/参考单价/物料类型/ERP 物料编码/状态/创建时间 7 列不可见**，无可见横向滚动提示 | 高 | `base-material.png`（可见列 vs DOM 14 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 14 列全部可达，390 下仅容器滚动 |
| `UX-02` | 页面层级/筛选区 | 列表无 H1 页头/副标题，面包屑下直接筛选卡；6 字段分两行、搜索/重置位于第二行右端与字段不对齐；下拉占位均为「全部」无字段语义区分 | 中 | `base-material.png` | `.page-head` H1「物料档案」+ 说明 + DEMO 徽标 + 主操作「新增物料」（设计补充）；响应式筛选网格 1440 6 字段（3+3 对齐）+ 查询/重置；label 在上 |
| `UX-03` | 行内 4 动作 | 「详情/编辑/停用/删除」四个彩色文本链接并排（蓝/蓝/橙/红），状态动作与破坏性动作紧邻普通动作，仅靠颜色区分 | 中 | `base-material.png` | 保留全部 4 动作与顺序；详情/编辑 link、停用/启用 warning 语义（带文字）、删除 danger + 二次确认；文字+颜色双通道；不新增「更多」 |
| `UX-04` | 新增物料弹窗 | 12 字段 2 列无分组；参考价格帮助与备注脚注为长段小字挤在字段下方；长表单无分组/错误摘要/滚动策略证据 | 中 | `add-base-material.png` | 按 D-16 >10 字段长表单规则用**宽 Drawer 720px** + 3 分组 + label 在上 + 帮助文本整行可读；错误摘要 + 首错聚焦；body 内滚动 |
| `UX-05` | 标签/数值 | 物料类型 Tag 仅见「原材料」蓝色，其余类型颜色未观察；参考单价可能为空；状态列在 1440 不可见 | 低 | `detail-base-material.png`；`base-material.png` | 物料类型用分类 Tag（原材料 info；其余中性候选）+ 文字；参考单价等宽右对齐、空值 `-`；状态 Tag 文字+圆点 |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A 共享引擎（`prototype/pages/r5-list-engine.js`、`data-r5a-*`），所需最小扩展见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="base-material" id="view-base-material" data-page-key="base-material" data-demo-view="true" hidden>`；面包屑「基础档案 / 物料档案」；`data-perm="base:material:list"` 只作元数据（D-14）。
- `.page-head`（原页无 H1，为设计补充）：Eyebrow `BASE · MATERIALS`、H1「物料档案」、说明「物料主数据：编码、名称、品类、规格与计量信息（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧主操作「新增物料」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（6 字段 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）；行内「详情」→ 5 分组详情 Drawer；「新增/编辑」→ 创建 Drawer（§9.4.4）；**无「更多」菜单**。
### 9.4.2 筛选与表格（14 列宽表 + 行内 4 动作）
- 筛选 6 字段（顺序对齐截图）：`[name="materialCode"]` input（ph=物料编码）、`[name="materialName"]` input（ph=物料名称）、`[name="categoryId"]` select（全部 + 8 项原样）、`[name="unitId"]` select（全部 + 7 项原样）、`[name="materialType"]` select（全部 + 5 项原样）、`[name="status"]` select（全部/正常/停用，§3c 原样）；查询/重置回第 1 页；Enter 提交。
- 14 列全保留、顺序不变：ID（muted 等宽）、物料编码（mono 定宽）、物料名称（主文本弹性截断 + `title`）、采购品类（截断）、规格（截断）、型号（截断）、品牌（截断，空 `-`）、计量单位（截断）、参考单价（等宽右对齐，DEMO 字符串 `12.50`/`-`，最多 6 位小数字符串约定）、物料类型（分类 Tag：原材料 `.tag-info` 已观察；半成品/成品/设备/备件为中性/候选色待确认）、ERP 物料编码（mono 截断，空 `-`）、状态（`.tag-success 正常` / `.tag-neutral 停用`）、创建时间（等宽）、操作（`.is-actions` 右对齐，sticky right 候选，4 动作单行紧凑）。
- 行内动作（顺序对齐截图，无「更多」）：`详情`（`.link-btn`，`detail`）、`编辑`（`.link-btn`，`edit`）、`停用`/`启用`（`.link-btn` + warning 语义，`toggleStatus`：正常行显示「停用」、停用行显示「启用」，按行状态渲染；原仅观察「停用」）、`删除`（`.link-btn--danger`，`delete`）。
- DEMO：12 条中性记录（`DEMO_MAT_01…12`、`示例物料 01…12`、采购品类覆盖 8 项中的若干项、规格 `规格示例 A/B`、型号 `型号示例 01…`、品牌 `示例品牌 01`/`-`、计量单位取已采集 7 项、参考单价 `12.50`/`0.85`/`-`、物料类型覆盖 5 项、ERP 编码 `ERP_DEMO_01`/`-`、状态 正常×10/停用×2、创建时间示例、备注「示例备注（DEMO）」、来源类型「手工录入」、分类路径「示例路径 / 示例品类」、分类 ID 1–8、创建者「示例创建者」、更新者/更新时间 `-`）；10 条/页 → 2 页（原页 41 条 5 页，DEMO 扩充仅用于演示分页与 14 列滚动）；分页「共 N 条（DEMO）」+ `10条/页` + 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 详情 Drawer（只读，5 分组，B3）
- `#material-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="material-drawer-title"][hidden]`，右侧滑出，宽 `min(500px,100vw)`（窄屏全宽），body 内滚动；触发 `[data-r5a-row-action="detail"]`。
- 标题「物料详情」+ 关闭 X；5 分组（组标题 + 只读键值表，顺序/字段对齐 §2）：**基本信息**（物料编码、物料名称、规格、型号、品牌、参考价格、备注）、**分类信息**（采购品类、分类路径、分类 ID）、**计量信息**（计量单位、计量单位 ID）、**状态信息**（状态 Tag、物料类型 Tag、来源类型、ERP 编码）、**审计信息**（创建者、创建时间、更新者、更新时间）；底部 `.notice` 保留原说明「参考价格为物料档案上的参考值，不是采购成交价；来源类型由后端返回（手工录入 / ERP 同步），后端无来源字典。后端物料档案没有库存、采购、在途/未交付、报价数据接口，也没有物料级辅助单位/换算系数/精度字段；本页不展示上述数据。辅助单位与换算关系在「计量单位」中维护。」；**无底部按钮、无编辑控件、无虚构库存/报价统计**；Esc/遮罩/X 关闭并焦点返回「详情」；滚动锁。
### 9.4.4 新增物料（宽 Drawer 720px，D-16 >10 字段长表单，12 字段）与编辑 / 停用 / 删除
- `#material-modal.drawer.r5a-create-drawer[role="dialog"][aria-modal="true"][aria-labelledby="material-modal-title"][hidden]`，右侧宽 Drawer `min(720px,100vw)`（窄屏全宽），body 内滚动；表单 `#material-form[data-r5a-form="base-material"]`，2 列（窄屏 1 列）+ 3 组：**基本信息**：物料编码（input，ph=留空则按编码规则自动生成；帮助「留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。」）、`*物料名称`（input，ph=请输入物料名称）、采购品类（select，ph=选择采购品类，8 项原样）、`*计量单位`（select，ph=选择计量单位，7 项原样）、物料类型（select，ph=选择物料类型，5 项原样）、品牌（input，ph=请输入品牌）；**规格与价格**：规格（input，ph=请输入规格）、型号（input，ph=请输入型号）、参考价格（input，ph=参考价（元），可留空；帮助「档案参考值，不是采购成交价；按字符串提交，最多 6 位小数（后端列 DECIMAL(18,6)）。」）、ERP 物料编码（input，ph=ERP 集成预留字段）；**状态与备注**：状态 radio（正常[默认]/停用）、备注（textarea，maxlength=500，右下 `0 / 500` 计数；帮助「后端没有独立的「物料描述 / 辅助单位 / 换算系数 / 精度」字段：物料描述可记录在备注；辅助单位与换算关系在「计量单位」中维护，本页不伪造这些字段。」）。
- 校验与提交：2 项必填（物料名称/计量单位）；参考价格 0–6 位小数字符串、编码自动生成/唯一性为界面帮助文本所述规则（`VERIFIED` 文本），前端仅做必填 + 通用格式示例（真实后端校验 `UNVERIFIED`）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#material-note-modal` 只读提示「编辑物料（未采集）」，按钮「知道了」，焦点返回；不复用新增表单冒充编辑。
- **停用/启用**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「停用物料（演示）」/「启用物料（演示）」，描述含「真实启停规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存切换状态 + Toast「示例反馈：已更新本地 DEMO 状态（不执行真实操作）」。**删除**：确认标题「删除物料（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」。
### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch2b/base-material-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH2B_DEMO['base-material']）
window.SRM_R5_BATCH2B_DEMO = window.SRM_R5_BATCH2B_DEMO || {};
window.SRM_R5_BATCH2B_DEMO['base-material'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { categories: [ { value: 'raw', label: '原材料' } /* …8 项 §3c 原样：电子元器件/五金结构件/包装材料/设备资产/生产设备/服务/工程 */ ], units: [ { value: 'pcs', label: '个（pcs）' } /* …7 项 §3c 原样 */ ], materialTypes: [ { value: 'raw', label: '原材料' } /* …5 项：半成品/成品/设备/备件 */ ], status: [{ value: '', label: '全部' }, { value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  rows: [ { id: 1, materialCode: 'DEMO_MAT_01', materialName: '示例物料 01', categoryId: 'raw', categoryLabel: '原材料', categoryPath: '示例路径 / 示例品类', spec: '规格示例 A', model: '型号示例 01', brand: '示例品牌 01', unitId: 'pcs', unitLabel: '个（pcs）', unitPk: 1, refPrice: '12.50', materialType: 'raw', materialTypeLabel: '原材料', erpCode: 'ERP_DEMO_01', status: '0', createdAt: '2026-12-20 09:00:00（示例）', remark: '示例备注（DEMO）', sourceType: '手工录入', creator: '示例创建者', updater: '-', updatedAt: '-', demo: true } /* …02–12；正常×10/停用×2 */ ],
  form: { categoryOptions: [ /* 8 项 */ ], unitOptions: [ { value: 'pcs', label: '个（pcs）' } /* …7 项 */ ], typeOptions: [ /* 5 项 */ ], statusOptions: [{ value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  detail: { kind: 'drawer', drawerId: 'material-drawer', title: '物料详情', groups: [ /* 基本信息 7 / 分类信息 3 / 计量信息 2 / 状态信息 4 / 审计信息 4 */ ], notice: '参考价格为物料档案上的参考值，不是采购成交价；来源类型由后端返回（手工录入 / ERP 同步），后端无来源字典。后端物料档案没有库存、采购、在途/未交付、报价数据接口，也没有物料级辅助单位/换算系数/精度字段；本页不展示上述数据。辅助单位与换算关系在「计量单位」中维护。' },
  moreMenu: null
});
```
### 9.4.6 共享引擎复用与最小扩展（供 Prototyper lead）
- **分工**：复用 `prototype/pages/r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射；每页 worker 只写 `prototype/pages/base-material.js` 与 `prototype/data/r5-batch2b/base-material-demo.js`。
- **最小引擎扩展**：`①` `getData` 兼容 `window.SRM_R5_BATCH2B_DEMO`（`storeKey:'r5-batch2b'`，先查 2B 再查 2A）；`②` `detail.groups`（数组 `[{title, fields:[...]}]`，Drawer 内按组渲染小标题 + 键值表；单组时等价现状）；`③` `rowActions` 支持对象/内联 `toggleStatus`：`rowActions:['detail','edit','{key:"toggleStatus",inline:true,tone:"warning"}','delete']`，按行状态渲染 `停用`/`启用` 文案并复用现有 `openToggleConfirm` 确认流（不弹更多菜单）；`④` `create.container:'drawer'`（同一 `create` 配置按宽 Drawer 壳渲染，id 不变 `#material-modal`，复用现有焦点陷阱/Esc/遮罩/滚动锁）。4 项均为加法式扩展，不改 2A 页面行为。
- **本页 hooks**：根 `[data-r5a-page="base-material"]`；筛选 `form[data-r5a-filter="base-material"]`（`name="materialCode"|"materialName"|"categoryId"|"unitId"|"materialType"|"status"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count="base-material"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="base-material"]`/`[data-r5a-tbody="base-material"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="base-material"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size="base-material"]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"|"edit"|"toggleStatus"|"delete"][data-row-id]`（**无 more 节点/无 more-menu**）；详情 `#material-drawer[data-r5a-drawer="base-material"]`（分组 `[data-r5a-detail-group="<key>"]`）；新增/编辑 `[data-r5a-action="open-create"]` → `#material-modal`（Drawer 壳）/`#material-form`（字段 `#material-f-materialCode|materialName|categoryId|unitId|materialType|brand|spec|model|refPrice|erpCode|status|remark`）；提示 `#material-note-modal`；确认 `#r5a-confirm-modal`。配置：`pageKey:'base-material', prefix:'material', breadcrumb:['基础档案','物料档案'], perm:'base:material:list', filter, columns[14], tagMaps:{typeMap}, statusMap, pagination:{pageSize:10, pageSizes:[10]}, rowActions:['detail','edit',{key:'toggleStatus',inline:true,tone:'warning'},'delete'], moreMenu:null, create:{container:'drawer', modalId:'material-modal', width:720, fields[12]}, detail:{drawerId:'material-drawer', groups[5], fields[20]}, noteDialogs:['edit'], demoDataKey:'base-material'`。
### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 14 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，4 动作单行不换行）；1024×900 筛选两列 + 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、Drawer/创建 Drawer 全宽、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、分类/状态 Tag 文字+颜色、行内 4 动作可键盘聚焦且有明确文字、Drawer/创建 Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗/抽屉脚注「字段结构已采集（VERIFIED）；交互/提交行为未验证（UNVERIFIED）」；物料名称/规格/型号/品牌/价格/编码全为中性 DEMO 值（价格字符串最多 2 位小数示例，不抄真实物料数据）。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：查询/分页/重置结果；详情 Drawer 真实滚动与数据完整性（行标注 PARTIAL）；编辑表单与回填；停用/启用/删除确认与结果；新增提交校验/成功失败反馈；参考价格小数/字符串规则后端实现、编码自动生成/唯一性；物料类型/状态标签全部颜色；其他角色权限；真实物料数据值。待 owner 确认（不阻塞）：创建表单采用**宽 Drawer 720px**（D-16 长表单）而非弹窗；14 列 sticky 操作列 + 容器滚动；行内「停用↔启用」按状态渲染（D-18 语义）；物料类型标签候选色；6 字段筛选 3+3 网格。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 基础档案 > 物料档案；`/base/material`；`base:material:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-base-material`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「物料档案」；面包屑「基础档案>物料档案」；无 H1 页头 | 标题/面包屑 | `.page-head` H1「物料档案」+ 说明 + DEMO 徽标 +「新增物料」；面包屑「基础档案 / 物料档案」 | 视图切换同步 | 保留标题/面包屑 + 新增页头（设计补充，UX-02） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：物料编码 / 物料名称 input | 关键字筛选 | `input[name="materialCode"]`、`input[name="materialName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：采购品类/计量单位/物料类型/状态下拉（8/7/5/2 项） | 枚举筛选 | 4 个 `select`：`categoryId`/`unitId`/`materialType`/`status`（各含「全部」+ 原样选项） | 查询联动；重置回「全部」 | 保留选项原样（§3c）；计量单位按 7 项（标签笔误） | 覆盖 | `VERIFIED` |
| `F-05` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-06` | 「+ 新增物料」独立按钮条 | 打开新增表单 | 页头 `.btn-primary`「新增物料」 | 打开 `#material-modal`（宽 Drawer） | 优化：入口并入页头（UX-02） | 覆盖 | `VERIFIED` |
| `F-07` | 新增物料弹窗 12 字段/帮助/脚注/取消/确定 | 创建物料 | `#material-modal`（宽 Drawer 720px，2 列 3 分组）；12 字段一一对应 | 必填校验 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段/控件/帮助语义；按 D-16 长表单改宽 Drawer（UX-04） | 覆盖 12/12 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格 14 列 | 列表展示 | `.data-table[data-r5a-table="base-material"]` 14 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；全部列可达 | 保留列/顺序（14 列）；修复 7 列不可见（UX-01） | 覆盖 14/14 | `VERIFIED` |
| `F-09` | 物料类型 Tag（原材料蓝） | 类型展示 | 分类 Tag：原材料 `.tag-info` / 其余中性候选 | 按 DEMO 渲染 | 保留观察到的「原材料」蓝；其余为候选色 | 覆盖 | `VERIFIED`（观察 1 项） |
| `F-10` | 状态 Tag「正常」 | 状态展示 | `.tag-success 正常` / `.tag-neutral 停用` | 按 DEMO 渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-11` | 行内「详情」→ Drawer「物料详情」5 分组 20 字段 + 底部说明 | 只读详情 | `#material-drawer`（右侧 Drawer，500px，5 分组 20 字段 + 底部说明，无按钮） | 点击「详情」打开；Esc/遮罩/X 关闭并返回焦点 | 保留 5 分组/字段/说明；移动端全宽 | 覆盖 5 组 20 项 | `VERIFIED` 结构（行标注 PARTIAL） |
| `F-12` | 行内「编辑」 | 行编辑（未采集） | `.link-btn` 编辑 → `#material-note-modal` 只读提示 | 仅提示「编辑表单/回填未采集（UNVERIFIED）」 | 保留入口 + 安全占位 | 覆盖（安全占位） | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-13` | 行内「停用」（橙色） | 启停动作（未点击） | `.link-btn--warning` 内联 `toggleStatus`：正常行「停用」/ 停用行「启用」 | 点击 → `#r5a-confirm-modal` 确认 → 仅本地 DEMO 切换状态 + Toast | 保留内联入口（不收入更多）+ 确认；按状态渲染（D-18 语义） | 覆盖 | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-14` | 行内「删除」 | 行删除（未采集） | `.link-btn--danger` 删除 → `#r5a-confirm-modal` | 确认后仅本地 DEMO 移除该行 + Toast | 保留动作 + danger 语义/确认（UX-03） | 覆盖（安全占位） | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-15` | 分页（共 41 条/5 页/10条/页/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；筛选回页 1 | 保留含每页条数下拉（仅已采集选项） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-16` | 权限 `base:material:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-17` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-18` | 顶部多页签「物料档案」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-material-1440x1000.png` | `#view-base-material` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch2b/base-material-390x844.png` | `#view-base-material` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-material-detail-drawer-1440x1000.png` | `#view-base-material` 弹窗/抽屉/树/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-material-create-drawer-1440x1000.png` | `#view-base-material` 弹窗/抽屉/树/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 2B 八页验收 **786/786 PASS**（每视口 262 项；1440×1000 / 1024×900 / 390×844 全通过）；同轮回归 **234/234 PASS**（每视口 78 项：Batch 2A 8 页引擎核心 + Batch 2.1 用户管理 + Batch 1 核心 + foundation/design-demo）。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗或 Drawer/校验/焦点/行操作/更多菜单/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 6 字段筛选（品类 8/单位 7/物料类型 5 项原样）、14 列；行内 4 动作 详情/编辑/停用(启用)/删除 无更多；详情 Drawer 5 分组 20 字段 + 底部说明；新增为 720px 宽 Drawer 壳（#material-modal）12 字段 3 组 2 必填；行内停用走独立确认。三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：14 列、4 行内动作、5 分组 20 字段、12 字段宽 Drawer |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1/`data-perm="base:material:list"`；6 筛选（编码/名称 + 采购品类 8/计量单位 7/物料类型 5/状态 2 选项原样）；14 列全部可达；行内 4 动作 详情/编辑/停用(启用)/删除，无「更多」节点；详情 Drawer 5 分组 20 字段 + 底部说明无按钮；新增宽 Drawer 720px `#material-modal` 12 字段（编码自动生成、*物料名称、采购品类、*计量单位、规格、型号、品牌、参考价格+帮助/脚注、物料类型、ERP 编码、状态 radio、备注）；10 条/页下拉；真实写入/编辑回填/提交结果/其他角色权限等未验证项保持 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；未验证行为未冒充真实；写入类操作仅只读提示/确认弹窗/本地 DEMO 安全占位；D-18 缺陷页新 UI 正常按行状态渲染「停用/启用」、无 `{ row.status` 模板文本 |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置（按页证据）；三视口实测行操作 Modal/Drawer 取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁；新增表单必填/自定义校验/错误摘要/首错聚焦/有效提交仅 Toast 不写表格；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位且与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表/表格仅在容器内滚动、sticky 操作列；弹窗/抽屉不溢出；Logo 170×24；本地 49 个 `file://` 资源（文档、CSS、JS、8 页数据模块、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 2B 设计；本页 §9.6 截图全部存在且为 DEMO 数据；28 张 r5-batch2b 截图均为 DEMO（无视觉变化未重拍，引用完整）；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实公司/部门/工厂/仓库/物料/人员/电话/金额/税率等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch 2A/2.1/1 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 159/159 通过（三视口）；首轮独立 QA 1370 项：1364 通过、2 页缺陷（taxRate/paymentTerm）；修复后独立复核 1370/1370 全通过 + 修复专项 48/48；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23；无凭据/外部请求/真实写入 |
| 缺陷与复验记录 | `QA-01 共享回归` | 本页无自身缺陷；共享引擎修复未影响本页 6 筛选/14 列/行内 4 动作/5 分组 Drawer；三视口 159/159 通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/5 分组详情/新增弹窗结构；交互 `UNVERIFIED`） | 见 §9.1；详情行标注 PARTIAL |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-23） | 本地静态原型完成：`prototype/pages/base-material.js` + `prototype/data/r5-batch2b/base-material-demo.js` + 共享 `r5-list-engine.js`（E1–E10 扩展）/ `r5-batch2b.css`；自测 786/786 PASS（见 §9.7）；独立 QA 首轮 1370 项（1364 通过/2 页缺陷）→ 修复后独立复核 1370/1370 通过（本页 159/159，修复专项 48/48），详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实写入/编辑回填/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
