# 页面级交付记录 · `base-unit`（基础档案 / 计量单位）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 2B（组织树 + 基础档案主数据第二批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-23；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `base-unit` / 计量单位（原页 H1 为「计量单位管理」） |
| 所属模块 / 原菜单 | 基础档案 / 基础档案 > 计量单位（MENU_TREE 排序 7） |
| 原路由 / 组件 / 权限标识 | `/base/unit` · `base/unit/index` · `base:unit:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「基础档案 > 计量单位」→ `data-view="base-unit"` / `#view-base-unit` / `data-page-key="base-unit"`；导航 leaf id `base-unit` 的 `data-view-target` 由 `real-placeholder` 映射为 `base-unit`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（页头 + 3 字段筛选 + 10 列 + 10条/页分页）+ 只读详情 Drawer（B3）+ 行内「更多」菜单（**停用/启用按行状态渲染，修复 D-18 模板缺陷** + 删除，B7）+ B4 新增表单（宽 Modal 800px，D-16 9 字段中等表单 + 条件校验） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-23） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统页头/3 字段筛选/10 列/行操作/更多菜单（模板文本缺陷）/详情 Drawer 字段/新增弹窗 9 字段与帮助文本 `VERIFIED`（详情行标注 PARTIAL）；单位类型完整选项、查询/详情滚动/编辑/停用启用/删除/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-23（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 基础档案表·计量单位行、§2 详情「计量单位详情」、§3 新增计量单位、§3b 更多菜单、§3c 状态选项；`raw/pages/base-unit-ex.txt`、`raw/det-base-unit.txt`、`raw/v2/add-base-unit.txt`、`raw/v2/more-base-unit.txt`、`raw/v2/opts-base-unit.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/base-unit.png`（列表，6 行；1440 下仅见 ID/单位编码/单位名称/单位符号/单位类型/基础单位 + 固定操作列）、`detail-base-unit.png`（详情 Drawer）、`add-base-unit.png`（新增弹窗）、`more-base-unit.png`（更多菜单）；截图含真实单位/换算数据，本记录与原型不抄录（`VERIFIED`） |
| 列表页观察 | 页头 H1「计量单位管理」（菜单/面包屑为「计量单位」）+ 副标题「计量单位档案与换算关系；编码留空自动生成且唯一，支持启用 / 停用。」+ 右上「+ 新增单位」主按钮；面包屑「基础档案>计量单位」；筛选单行：单位编码[input ph=单位编码]、单位名称[input ph=单位名称]、状态[select ph=全部；选项 正常/停用] + 「搜索」「重置」；表格 10 列：ID、单位编码、单位名称、单位符号、单位类型、基础单位、换算关系、状态、创建时间、操作；**1440 截图仅见前 6 列 + 右侧固定操作列，换算关系/状态/创建时间 3 列未显示**；基础单位列为文本「是/否」；单位类型列可见值 计数/重量/长度/时间（非 Tag）；操作列「详情」「编辑」「更多▾」单行排布；首屏 6 行；分页「共 6 条 10条/页 1 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 详情 Drawer「计量单位详情」 | 右侧抽屉，标题「计量单位详情」+ 关闭 X；只读键值表 13 项：单位编码、单位名称、单位符号、单位类型、是否基础单位、换算关系、精度、状态（Tag 正常）、备注、创建者、创建时间、更新者、更新时间；底部说明「换算关系表示 1 个辅助单位折合多少基本单位（1 辅助单位 = 换算率 × 基本单位）；未配置基本单位或换算率的历史辅助单位如实显示「未配置换算关系」。后端没有独立的「单位精度」字段，换算率列 DECIMAL(18,6) 最多 6 位小数；后端没有物料引用数量/库存使用数量统计接口，本页不展示相关统计数字。」；无底部按钮（`VERIFIED` 字段/结构；行标注 PARTIAL） |
| 新增计量单位弹窗（仅打开后取消）及更多菜单 | 弹窗「新增计量单位」，2 列（约 640px）：单位编码[input ph=留空则按编码规则自动生成]、`*单位名称`[input ph=请输入单位名称]、单位符号[input ph=如 pcs / kg]、`*单位类型`[select，截图选中「计数」]、是否基础单位[radio 是/否，截图默认选中「否」]、基本单位[select ph=选择所属类型的基本单位]、换算率[input ph=如 12（1 辅助单位 = 12 基本单位）]；整行帮助「换算方向固定为「1 辅助单位 = 换算率 × 基本单位」。辅助单位可选填基本单位；选定基本单位后换算率必填且必须大于 0。换算率按字符串提交，最多 6 位小数（后端列 DECIMAL(18,6)，整数部分最多 12 位）；后端没有独立的「单位精度」字段。尚未配置基准单位或换算率：保存后该单位不形成换算关系。」；状态[radio 正常(默认)/停用]、备注[textarea 0/500]；底部「取消」「确定」。「更多」菜单显示**未解析模板文本** `{ row.status === '0' ? '停用' : '启用' }` +「删除」（旧系统缺陷，仅打开查看）（`VERIFIED` 结构/缺陷观察） |
| 证据差异与限制 | 页面名：H1「计量单位管理」/ 菜单与面包屑「计量单位」（按证据分别保留）；筛选主按钮「搜索」→ 按 D-01 统一「查询」；**D-18 旧缺陷**：更多菜单首项显示源码模板文本（旧系统缺陷仅记录，新 UI 按行状态正常渲染 停用/启用，不声称修复旧系统）；单位类型完整 select 选项未采集（仅列表行观察 计数/重量/长度/时间 与弹窗选中「计数」）→ 选项标 `UNVERIFIED`；基本单位候选未采集 → DEMO 中性选项；`raw` filters 末项 `"[]"` 为残留；编辑/停用启用/删除/查询/分页/提交结果未采集（`UNVERIFIED`）；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 基础档案 > 计量单位；`/base/unit`；`base:unit:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 页头/面包屑 | H1「计量单位管理」+ 副标题 + 主按钮「+ 新增单位」；面包屑「基础档案>计量单位」 | 页面加载 | `base-unit.png` | `VERIFIED` |
| `F-03` | 筛选：单位编码 | 文本输入，ph=单位编码 | 筛选卡 | `base-unit-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：单位名称 | 文本输入，ph=单位名称 | 筛选卡 | `base-unit-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：状态 | 下拉 ph=全部；选项 正常/停用 | 筛选卡 | `opts-base-unit.txt` | `VERIFIED` 选项 |
| `F-06` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `base-unit.png`；`FUNCTION_INVENTORY.md` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-07` | 新增单位入口 + 弹窗 | 页头「+ 新增单位」；弹窗 9 字段（2 必填；单位类型 select；是否基础单位 radio 默认否；基本单位 select；换算率 input + 条件帮助；状态 radio；备注 0/500）+ 取消/确定；仅打开/取消 | 页头 | `add-base-unit.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格列 | 10 列：ID、单位编码、单位名称、单位符号、单位类型、基础单位、换算关系、状态、创建时间、操作 | 主内容区 | `base-unit-ex.txt` | `VERIFIED` |
| `F-09` | 基础单位/换算关系 | 「基础单位」列文本 是/否；「换算关系」列（1440 不可见）；详情显示 换算关系 与 精度 | 表格/详情 | `base-unit.png`；`detail-base-unit.png` | `VERIFIED` |
| `F-10` | 状态标签 | 状态列 Tag「正常」（详情亦见） | 状态列 | `detail-base-unit.png`；§1 行记录 | `VERIFIED`（已观察） |
| `F-11` | 详情入口 + Drawer | 行内「详情」→ 右侧 Drawer「计量单位详情」13 字段 + 底部说明，无按钮 | 操作列 | `detail-base-unit.png`；§2 | `VERIFIED` 结构（行标注 PARTIAL） |
| `F-12` | 行内编辑 | 行内「编辑」（未点击；表单/回填未采集） | 操作列 | `FUNCTION_INVENTORY.md`；`base-unit.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-13` | 更多菜单（停用/启用 + 删除） | 行内「更多▾」→ 首项显示未解析模板文本（旧缺陷 D-18）+「删除」；真实渲染/点击未采集 | 操作列 | `more-base-unit.png`；§3b | `VERIFIED` 缺陷观察 / 流程 `UNVERIFIED` |
| `F-14` | 分页 | 共 6 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | `base-unit.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限/可见性 | `base:unit:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-17` | 全局 Shell | 顶部多页签「计量单位」；手风琴侧栏 | 全局框架 | `base-unit.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 10 列表格在 1440 下仅见前 6 列 + 右侧固定操作列，**换算关系/状态/创建时间 3 列不可见**且无可见横向滚动提示；换算关系（核心业务信息）默认不可见 | 高 | `base-unit.png`（可见列 vs DOM 10 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 10 列全部可达，390 下仅容器滚动 |
| `UX-02` | 更多菜单（D-18） | 更多菜单首项显示未解析模板文本 `{ row.status === '0' ? '停用' : '启用' }`，用户无法阅读 | 高 | `more-base-unit.png`；§3b | 新 UI 按行状态正常渲染「停用/启用」（D-18）：正常行「停用」、停用行「启用」；旧系统缺陷仅记录，不声称修复旧系统 |
| `UX-03` | 详情抽屉字段 | 详情含「精度」字段，但底部说明指出后端没有独立「单位精度」字段（该值实为换算率小数规则/说明文本），字段命名易误导 | 中 | `detail-base-unit.png`；`raw/det-base-unit.txt` | 保留「精度」字段（证据 VERIFIED）+ 保留底部说明原文；不臆造独立精度字段 |
| `UX-04` | 新增弹窗 | 9 字段 2 列无分组；换算帮助为 4 行长段小字覆盖整行；「是否基础单位」「基本单位」「换算率」条件关系仅靠小字说明；无错误摘要证据 | 中 | `add-base-unit.png` | 宽 Modal 800px + 3 分组 + label 在上 + 帮助整行可读；条件校验（选定基本单位后换算率必填且 >0）本地演示 + 错误摘要 |
| `UX-05` | 命名/筛选 | H1「计量单位管理」与菜单/面包屑「计量单位」不一致；主按钮「搜索」与 D-01「查询」不一致；单位类型非 Tag 纯文本 | 低 | `base-unit.png` | 保留两套名称（按证据）；统一「查询」「重置」；单位类型保持纯文本（与截图一致） |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A 共享引擎（`prototype/pages/r5-list-engine.js`、`data-r5a-*`），所需最小扩展见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="base-unit" id="view-base-unit" data-page-key="base-unit" data-demo-view="true" hidden>`；面包屑「基础档案 / 计量单位」；`data-perm="base:unit:list"` 只作元数据（D-14）。
- `.page-head`（保留原页头结构）：Eyebrow `BASE · UNITS`、H1「计量单位管理」、说明「计量单位档案与换算关系；编码留空自动生成且唯一，支持启用 / 停用（本地静态原型，全部为 DEMO 演示数据）。」、`DEMO 演示数据` 徽标；右侧主操作「新增单位」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（3 字段 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）；行内「详情」→ 详情 Drawer；「更多」→ 菜单（停用/启用 + 删除）。无独立按钮条。
### 9.4.2 筛选与表格（10 列宽表 + 更多，D-18 正常渲染）
- 筛选：`[name="unitCode"]` input（ph=单位编码）、`[name="unitName"]` input（ph=单位名称）、`[name="status"]` select（全部/正常/停用，§3c 原样）；查询/重置回第 1 页；Enter 提交。
- 10 列全保留、顺序不变：ID（muted 等宽）、单位编码（mono 定宽）、单位名称（主文本）、单位符号（等宽 mono）、单位类型（纯文本，与截图一致，非 Tag）、基础单位（文本 是/否）、换算关系（等宽/文本，弹性截断 + `title`，基准单位显示「基准单位（同类型唯一）」，辅助单位显示 `1 u02 = 12 × u01` 形态，未配置显示「未配置换算关系」）、状态（`.tag-success 正常` / `.tag-neutral 停用`）、创建时间（等宽）、操作（`.is-actions` 右对齐，sticky right 候选，单行紧凑）。
- 行操作：`详情`（`detail`）、`编辑`（`edit`）、`更多`（`more`）；更多菜单 `#r5a-more-menu`：① **`停用`（正常行）/`启用`（停用行）**——按行状态渲染，修复旧系统模板文本缺陷（D-18；引擎现有 `toggleStatus` 已按状态渲染）；② `删除`（danger + 分隔线）；Esc/外点关闭并返回触发按钮。
- DEMO：12 条中性记录（`DEMO_UNIT_01…12`、`示例单位 01…12`、符号 `u01…u12`、单位类型 计数×5/重量×2/长度×2/时间×2/其他 1 示例、每种类型 1 个基础单位（基础单位 是×4/否×8）、辅助单位关联同类型基础单位且换算率 `12`/`1000`、状态 正常×10/停用×2、创建时间示例、备注「示例备注（DEMO）」）；10 条/页 → 2 页（原页 6 条，DEMO 扩充仅用于演示分页与 10 列滚动）；分页「共 N 条（DEMO）」+ `10条/页` + 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 详情 Drawer（只读，B3）
- `#unit-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="unit-drawer-title"][hidden]`，右侧滑出，宽 `min(480px,100vw)`，body 内滚动；触发 `[data-r5a-row-action="detail"]`。
- 标题「计量单位详情」+ 关闭 X；只读键值表 13 项（顺序对齐 §2）：单位编码、单位名称、单位符号、单位类型、是否基础单位、换算关系、精度、状态（Tag）、备注、创建者、创建时间、更新者、更新时间；底部 `.notice` 保留原说明「换算关系表示 1 个辅助单位折合多少基本单位（1 辅助单位 = 换算率 × 基本单位）；未配置基本单位或换算率的历史辅助单位如实显示「未配置换算关系」。后端没有独立的「单位精度」字段，换算率列 DECIMAL(18,6) 最多 6 位小数；后端没有物料引用数量/库存使用数量统计接口，本页不展示相关统计数字。」；**无底部按钮、无编辑控件、无虚构统计**；Esc/遮罩/X 关闭并焦点返回「详情」；滚动锁。
### 9.4.4 新增单位弹窗（宽 Modal 800px，D-16 9 字段）与安全占位
- `#unit-modal.modal.wide-modal`（800px，2 列 → 窄屏 1 列，body 内滚动）；表单 `#unit-form[data-r5a-form="base-unit"]`，3 组：**基本信息**：单位编码（input，ph=留空则按编码规则自动生成；帮助「留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。」）、`*单位名称`（input，ph=请输入单位名称）、单位符号（input，ph=如 pcs / kg）、`*单位类型`（select，选项 计数/重量/长度/时间（列表行观察，完整选项 `UNVERIFIED`），默认 计数）；**基础单位与换算**：是否基础单位（radio 是/否，默认 **否**（对齐截图））、基本单位（select，ph=选择所属类型的基本单位；DEMO 选项为同类型基础单位 示例单位 01/03/04/06，联动真实规则 `UNVERIFIED`）、换算率（input，ph=如 12（1 辅助单位 = 12 基本单位））；整行帮助「换算方向固定为「1 辅助单位 = 换算率 × 基本单位」。辅助单位可选填基本单位；选定基本单位后换算率必填且必须大于 0。换算率按字符串提交，最多 6 位小数（后端列 DECIMAL(18,6)，整数部分最多 12 位）；后端没有独立的「单位精度」字段。尚未配置基准单位或换算率：保存后该单位不形成换算关系。」；**状态与备注**：状态 radio（正常[默认]/停用）、备注（textarea，maxlength=500，`0 / 500` 计数）。
- 校验与提交：2 项必填（单位名称/单位类型）；**条件校验（本地 DEMO）**：选定基本单位后换算率必填且必须大于 0（规则来自界面帮助文本，`VERIFIED` 文本；后端实现 `UNVERIFIED`）；换算率最多 6 位小数字符串为通用格式示例；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#unit-note-modal` 只读提示「编辑计量单位（未采集）」，按钮「知道了」，焦点返回；不复用新增弹窗冒充编辑。
- **更多·停用/启用**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「停用计量单位（演示）」/「启用计量单位（演示）」，描述含「真实启停规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存切换状态 + Toast「示例反馈：已更新本地 DEMO 状态（不执行真实操作）」。**更多·删除**：确认标题「删除计量单位（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」。
### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch2b/base-unit-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH2B_DEMO['base-unit']）
window.SRM_R5_BATCH2B_DEMO = window.SRM_R5_BATCH2B_DEMO || {};
window.SRM_R5_BATCH2B_DEMO['base-unit'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { status: [{ value: '', label: '全部' }, { value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  rows: [ { id: 1, unitCode: 'DEMO_UNIT_01', unitName: '示例单位 01', symbol: 'u01', unitType: 'count', unitTypeLabel: '计数', isBase: '1', isBaseLabel: '是', baseRef: '-', conversionRate: '', conversionLabel: '基准单位（同类型唯一）', precisionLabel: '基本单位不配置换算率', status: '0', createdAt: '2026-12-20 09:00:00（示例）', remark: '示例备注（DEMO）', creator: '示例创建者', updater: '-', updatedAt: '-', demo: true } /* …02–12；基础单位 是×4/否×8、正常×10/停用×2 */ ],
  form: { typeOptions: [{ value: 'count', label: '计数' }, { value: 'weight', label: '重量' }, { value: 'length', label: '长度' }, { value: 'time', label: '时间' }], isBaseOptions: [{ value: '1', label: '是' }, { value: '0', label: '否' }], baseOptions: [ { value: 'u01', label: '示例单位 01' } /* …同类型基础单位 DEMO */ ], statusOptions: [{ value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  detail: { kind: 'drawer', drawerId: 'unit-drawer', title: '计量单位详情', notice: '换算关系表示 1 个辅助单位折合多少基本单位（1 辅助单位 = 换算率 × 基本单位）；未配置基本单位或换算率的历史辅助单位如实显示「未配置换算关系」。后端没有独立的「单位精度」字段，换算率列 DECIMAL(18,6) 最多 6 位小数；后端没有物料引用数量/库存使用数量统计接口，本页不展示相关统计数字。' },
  moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }]
});
```
### 9.4.6 共享引擎复用与最小扩展（供 Prototyper lead）
- **分工**：复用 `prototype/pages/r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射；每页 worker 只写 `prototype/pages/base-unit.js` 与 `prototype/data/r5-batch2b/base-unit-demo.js`。
- **最小引擎扩展**：`①` `getData` 兼容 `window.SRM_R5_BATCH2B_DEMO`（`storeKey:'r5-batch2b'`，先查 2B 再查 2A）；`②` `create.customValidate(values, form)`（可选页面纯函数，在引擎必填校验后追加返回 `[{field, message}]`，例如「选定基本单位后换算率必填且 > 0」，引擎合并进错误摘要与 `[data-r5a-error-for]`）。`moreMenu.toggleStatus` 已按行状态渲染 停用/启用（满足 D-18）；`detail` 13 字段 + notice、`create.groups` 3 组 9 字段、`notes.edit` 均沿用现有能力。
- **本页 hooks**：根 `[data-r5a-page="base-unit"]`；筛选 `form[data-r5a-filter="base-unit"]`（`name="unitCode"|"unitName"|"status"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count="base-unit"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="base-unit"]`/`[data-r5a-tbody="base-unit"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="base-unit"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size="base-unit"]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"|"edit"|"more"][data-row-id]`；更多 `#r5a-more-menu[data-r5a-more-menu="base-unit"]` 项 `[data-r5a-more-action="toggleStatus"|"delete"]`（首项按行状态显示 停用/启用）；详情 `#unit-drawer[data-r5a-drawer="base-unit"]`；新增 `[data-r5a-action="open-create"]` → `#unit-modal`/`#unit-form`（字段 `#unit-f-unitCode|unitName|symbol|unitType|isBase|baseRef|conversionRate|status|remark`）；提示 `#unit-note-modal`；确认 `#r5a-confirm-modal`。配置：`pageKey:'base-unit', prefix:'unit', breadcrumb:['基础档案','计量单位'], perm:'base:unit:list', filter, columns[10], statusMap, pagination:{pageSize:10, pageSizes:[10]}, rowActions:['detail','edit','more'], moreMenu:[{key:'toggleStatus'},{key:'delete',tone:'danger'}], create:{modalId:'unit-modal', width:800, fields[9], customValidate:'unit'}, detail:{drawerId:'unit-drawer', fields[13]}, noteDialogs:['edit'], demoDataKey:'base-unit'`。
### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 10 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选）；1024×900 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、Drawer 全宽、弹窗全宽、更多菜单边缘内收、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+颜色、radio 使用 `fieldset`/`legend`、更多菜单 `role="menu"`/`menuitem` + 键盘 + Esc + 焦点返回、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗/抽屉脚注「字段结构已采集（VERIFIED）；交互/提交行为未验证（UNVERIFIED）」；单位编码/名称/符号/换算率全为中性 DEMO 值。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：单位类型完整选项（仅列表行观察 计数/重量/长度/时间）；基本单位 select 候选与是否按类型联动过滤；查询/分页/重置结果；详情 Drawer 真实数据完整性（行标注 PARTIAL）；编辑表单与回填；停用/启用/删除确认与结果；新增提交校验/成功失败反馈；换算率字符串小数/整数位、编码自动生成/唯一性后端校验；其他角色权限；真实数据值。待 owner 确认（不阻塞）：10 列 sticky 操作列 + 容器滚动；换算关系/基准单位文案；是否基础单位=是 时是否禁用基本单位/换算率（证据未采集）；宽 Modal 800px；DEMO 12 条分页。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 基础档案 > 计量单位；`/base/unit`；`base:unit:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-base-unit`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | H1「计量单位管理」+ 副标题 + 主按钮「+ 新增单位」；面包屑 | 页头/标题 | `.page-head` H1「计量单位管理」+ 说明 +「新增单位」+ DEMO 徽标；面包屑「基础档案 / 计量单位」 | 视图切换同步 | 保留原页头结构与两套名称（按证据） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：单位编码 input（ph=单位编码） | 关键字筛选 | `input[name="unitCode"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：单位名称 input（ph=单位名称） | 关键字筛选 | `input[name="unitName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：状态下拉（全部；正常/停用） | 枚举筛选 | `select[name="status"]`（全部/正常/停用） | 查询联动；重置回「全部」 | 保留 + 显式「全部」 | 覆盖 | `VERIFIED` |
| `F-06` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01，UX-05） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-07` | 页头「+ 新增单位」→ 9 字段弹窗（类型/基础单位/换算率 + 帮助） | 创建单位 | `#unit-modal`（800px，2 列 3 分组）；9 字段一一对应 | 必填 + 条件校验（选定基本单位后换算率必填且 >0）+ 错误摘要；确定仅示例 Toast | 保留字段/控件/帮助语义；宽 Modal + 分组 + 条件校验（UX-04） | 覆盖 9/9 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格 10 列 | 列表展示 | `.data-table[data-r5a-table="base-unit"]` 10 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；全部列可达 | 保留列/顺序；修复 3 列不可见（UX-01） | 覆盖 10/10 | `VERIFIED` |
| `F-09` | 基础单位（是/否）/ 换算关系 / 精度 | 换算关系展示 | 基础单位纯文本；换算关系/精度等宽文本（基准单位/辅助单位/未配置三态） | 按 DEMO 渲染；详情含「精度」+ 底部说明 | 保留字段与三态文案；不臆造独立精度字段（UX-03） | 覆盖 | `VERIFIED` |
| `F-10` | 状态 Tag「正常」 | 状态展示 | `.tag-success 正常` / `.tag-neutral 停用` | 按 DEMO 渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-11` | 行内「详情」→ Drawer「计量单位详情」13 字段 + 底部说明 | 只读详情 | `#unit-drawer`（右侧 Drawer，480px，只读 13 项 + 底部说明，无按钮） | 点击「详情」打开；Esc/遮罩/X 关闭并返回焦点 | 保留字段/说明；移动端全宽 | 覆盖 13/13 项 | `VERIFIED` 结构（行标注 PARTIAL） |
| `F-12` | 行内「编辑」 | 行编辑（未采集） | `.link-btn` 编辑 → `#unit-note-modal` 只读提示 | 仅提示「编辑表单/回填未采集（UNVERIFIED）」 | 保留入口 + 安全占位 | 覆盖（安全占位） | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-13` | 行内「更多▾」→ 停用/启用（旧模板文本）+ 删除 | 启停/删除（未点击；旧 D-18 缺陷） | `[data-r5a-row-action="more"]` → `#r5a-more-menu`：首项按行状态显示「停用」/「启用」、删除（danger） | 停用↔启用/删除 → 确认 Modal + 本地 DEMO 状态切换/移除 + Toast | **修复 D-18 模板文本**（新 UI 正常渲染 停用/启用）；保留菜单项 + danger 分隔（UX-02） | 覆盖 2/2 | 缺陷 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-14` | 分页（共 6 条/10条/页/页码/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；筛选回页 1 | 保留含每页条数下拉（仅已采集选项） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限 `base:unit:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-17` | 顶部多页签「计量单位」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-unit-1440x1000.png` | `#view-base-unit` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch2b/base-unit-390x844.png` | `#view-base-unit` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-unit-conditional-validation-1440x1000.png` | `#view-base-unit` 弹窗/抽屉/树/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 2B 八页验收 **786/786 PASS**（每视口 262 项；1440×1000 / 1024×900 / 390×844 全通过）；同轮回归 **234/234 PASS**（每视口 78 项：Batch 2A 8 页引擎核心 + Batch 2.1 用户管理 + Batch 1 核心 + foundation/design-demo）。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗或 Drawer/校验/焦点/行操作/更多菜单/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 3 字段筛选、10 列；更多菜单停用/启用按行状态正常渲染（无模板源码文本）；详情 Drawer 13 字段 + 换算关系说明；800px 新增 9 字段 3 组；条件校验：选定基本单位后换算率必填且 >0（0 被阻断，12 通过）。三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：条件校验、更多按行状态渲染、13 字段 Drawer、10 列 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1 计量单位管理/`data-perm="base:unit:list"`；3 筛选；10 列全部可达；更多首项按行状态显示「停用/启用」、DOM 无 `{ row.status` 模板源码（D-18 修复）；详情 Drawer 13 字段含「精度」+底部说明；800px 9 字段新增（单位类型 select 4 项、是否基础单位 radio 默认否、基本单位 select、换算率 input+帮助、自定义校验：选定基本单位→换算率必填且>0）；10 条/页下拉；真实写入/编辑回填/提交结果/其他角色权限等未验证项保持 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；未验证行为未冒充真实；写入类操作仅只读提示/确认弹窗/本地 DEMO 安全占位；D-18 缺陷页新 UI 正常按行状态渲染「停用/启用」、无 `{ row.status` 模板文本 |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置（按页证据）；三视口实测行操作 Modal/Drawer 取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁；新增表单必填/自定义校验/错误摘要/首错聚焦/有效提交仅 Toast 不写表格；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位且与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表/表格仅在容器内滚动、sticky 操作列；弹窗/抽屉不溢出；Logo 170×24；本地 49 个 `file://` 资源（文档、CSS、JS、8 页数据模块、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 2B 设计；本页 §9.6 截图全部存在且为 DEMO 数据；28 张 r5-batch2b 截图均为 DEMO（无视觉变化未重拍，引用完整）；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实公司/部门/工厂/仓库/物料/人员/电话/金额/税率等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch 2A/2.1/1 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 171/171 通过（三视口）；首轮独立 QA 1370 项：1364 通过、2 页缺陷（taxRate/paymentTerm）；修复后独立复核 1370/1370 全通过 + 修复专项 48/48；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23；无凭据/外部请求/真实写入 |
| 缺陷与复验记录 | `QA-01 共享回归` | 本页无自身缺陷；共享引擎修复未影响本页 D-18 更多渲染/自定义校验/详情 Drawer；三视口 171/171 通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/详情 Drawer/新增弹窗/更多菜单缺陷观察；交互 `UNVERIFIED`） | 见 §9.1；D-18 旧缺陷仅记录；详情行标注 PARTIAL |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-23） | 本地静态原型完成：`prototype/pages/base-unit.js` + `prototype/data/r5-batch2b/base-unit-demo.js` + 共享 `r5-list-engine.js`（E1–E10 扩展）/ `r5-batch2b.css`；自测 786/786 PASS（见 §9.7）；独立 QA 首轮 1370 项（1364 通过/2 页缺陷）→ 修复后独立复核 1370/1370 通过（本页 171/171，修复专项 48/48），详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实写入/编辑回填/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
