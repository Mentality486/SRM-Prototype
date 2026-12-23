# 页面级交付记录 · `supplier-qualification`（供应商管理 / 供应商资质）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 4A（供应商管理第一批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `supplier-qualification` / 供应商资质 |
| 所属模块 / 原菜单 | 供应商管理 / 供应商管理 > 供应商资质（MENU_TREE 排序 3） |
| 原路由 / 组件 / 权限标识 | `/supplier/qualification` · `supplier/qualification/index` · `sup:qualification:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「供应商管理 > 供应商资质」→ `data-view="supplier-qualification"` / `#view-supplier-qualification` / `data-page-key="supplier-qualification"`；导航 leaf id `supplier-qualification` 的 `data-view-target` 由 `real-placeholder` 映射为 `supplier-qualification`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（5 字段筛选 + **11 列** + `10条/页` 分页；**默认 0 行空态「暂无数据」**）+ 行内 5 动作（截图观察：详情/附件/编辑/审核/删除，安全占位）+ B4 新增资质表单（宽 Modal 800px，D-16 9 字段含「资质附件」只读上传占位） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-24）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统 5 字段筛选（资质类型 5/资质状态 3/审核状态 3 已采集）、按钮 搜索/重置/新增资质、11 列、新增资质弹窗 9 字段与「上传附件」按钮 `VERIFIED`；**清单/raw 记首屏 0 行 + 空态「暂无数据」，但截图显示 3 行（共 3 条）与行内 5 动作 → 数据态来自截图观察、交互未验证**；查询/分页/提交/审核/上传/删除结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 供应商管理表·供应商资质行、§3 新增资质、§3c 资质类型/资质状态/审核状态选项；`raw/pages/supplier-qualification-ex.txt`、`raw/v2/add-supplier-qualification.txt`、`raw/v2/opts-supplier-qualification.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/supplier-qualification.png`（列表：**3 行**、共 3 条；1440 下可见 供应商/资质名称/资质类型/资质编号/发证机构（截断）+ 固定操作列）、`add-supplier-qualification.png`（新增资质弹窗）；截图含真实供应商/资质数据，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「供应商资质」；面包屑「供应商管理>供应商资质」；筛选两行：供应商[select ph=全部供应商]、资质名称[input ph=资质名称]、资质类型[select ph=全部；选项 营业执照/ISO9001/生产许可/代理授权/其他资质]；第二行 资质状态[select ph=全部；选项 有效/已过期/即将到期]、审核状态[select ph=全部；选项 待审核/通过/不通过] + 「搜索」「重置」；「+ 新增资质」独立按钮条；表格 **11 列（无 ID）**：供应商、资质名称、资质类型、资质编号、发证机构、发证日期、到期日期、剩余天数、资质状态、审核状态、操作；**1440 截图仅见前 5 列（发证机构截断）+ 固定操作列，发证日期/到期日期/剩余天数/资质状态/审核状态 5 列不可见**；**截图中 3 行数据（共 3 条）**，资质类型列为 Tag：营业执照（蓝）/ ISO9001（绿）/ 生产许可（橙）；行内 **5 动作：详情、附件、编辑、审核（橙）、删除（红）**（单行并排）；分页「共 3 条 10条/页 1 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 截图观察） |
| 新增资质弹窗（仅打开后取消） | 标题「新增资质」，约 720px 2 列：`*供应商`[select 整行，ph=选择供应商]、`*资质名称`[input ph=如 ISO9001 质量体系认证]、`*资质类型`[select ph=选择类型；5 项]、资质编号[input ph=请输入资质编号]、发证机构[input ph=请输入发证机构]、发证日期[date ph=选择发证日期]、`*到期日期`[date ph=选择到期日期]、**资质附件[upload]：字段行内「上传附件」按钮**、备注[textarea 0/500 整行]；底部「取消」「确定」（§3 btns：上传附件、取消、确定）；**4 项必填**（`*供应商`、`*资质名称`、`*资质类型`、`*到期日期`）（`VERIFIED` 字段/必填/控件/按钮；提交与上传 `UNVERIFIED`） |
| 证据差异与限制 | **行数矛盾**：`raw/pages/supplier-qualification-ex.txt` 与清单记 `rows=0`/空态「暂无数据」/「共 0 条」，§7 也列为 0 数据页；但 `supplier-qualification.png` 实际呈现 3 行（共 3 条）与 5 个行内动作——本记录按「清单/raw = 0 行空态，截图 = 数据态与行内动作观察」双口径记录，数据态交互仍 `UNVERIFIED`；操作列 5 动作（含「审核」橙色）仅截图观察，点击行为/审核弹窗/通过驳回流程未采集；新增资质弹窗未点击「上传附件」（系统文件选择/上传结构未采集）；资质附件列在列表中无独立列（仅在新增表单与供应商详情 Tab5）；到期日期早于发证日期的校验规则未采集（**不编造**）；剩余天数格式/颜色未采集（DEMO 为示例）；供应商 91 项真实名称不抄录；筛选主按钮「搜索」→ 按 D-01 统一「查询」；`raw` filters 末项 `"[]"` 为残留（按 5 个有效筛选）；查询/分页/提交/删除/审核/上传结果、Loading/No-result/Error、其他角色权限未采集；不抄录真实数据 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 供应商管理 > 供应商资质；`/supplier/qualification`；`sup:qualification:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「供应商资质」；面包屑「供应商管理>供应商资质」 | 页面加载 | `supplier-qualification.png` | `VERIFIED` |
| `F-03` | 筛选：供应商 | 下拉 ph=全部供应商（91 项真实供应商名，不抄录） | 筛选卡 | `opts-supplier-qualification.txt`；截图 | `VERIFIED` 形态 / 选项不抄录 |
| `F-04` | 筛选：资质名称 | 文本输入，ph=资质名称 | 筛选卡 | `supplier-qualification-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：资质类型 / 资质状态 / 审核状态 | 资质类型[select 5 项：营业执照/ISO9001/生产许可/代理授权/其他资质]；资质状态[select 3 项：有效/已过期/即将到期]；审核状态[select 3 项：待审核/通过/不通过] | 筛选卡 | `opts-supplier-qualification.txt` | `VERIFIED` 选项 |
| `F-06` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | 截图 | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-07` | 新增资质入口 + 弹窗 | 「+ 新增资质」按钮条；弹窗 9 字段（4 必填；资质类型 select；发证日期/到期日期 date；**资质附件 upload 按钮「上传附件」**；备注 0/500）+ 取消/确定；仅打开/取消 | 按钮条 | `add-supplier-qualification.png`；§3 | `VERIFIED` 结构 / 提交与上传 `UNVERIFIED` |
| `F-08` | 表格列 | 11 列（无 ID）：供应商、资质名称、资质类型、资质编号、发证机构、发证日期、到期日期、剩余天数、资质状态、审核状态、操作 | 主内容区 | `supplier-qualification-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-09` | 资质类型标签 | 资质类型 Tag：营业执照（蓝）/ ISO9001（绿）/ 生产许可（橙）；代理授权/其他资质配色未观察 | 资质类型列 | 截图 | `VERIFIED`（观察 3 项） |
| `F-10` | 资质状态/审核状态标签 | 资质状态（有效/已过期/即将到期）、审核状态（待审核/通过/不通过）——列在 1440 不可见，配色未观察（按 D-10 候选用色） | 状态列 | 清单列 + §3c 选项文本；截图不可见 | 词表 `VERIFIED` / 列配色 `UNVERIFIED` |
| `F-11` | 剩余天数 | 剩余天数列（1440 不可见；格式/计算/颜色未采集；DEMO 示例数值） | 剩余天数列 | 清单列；截图不可见 | 列 `VERIFIED` / 格式与风险样式 `UNVERIFIED` |
| `F-12` | 行内操作（截图观察） | 行内「详情」「附件」（蓝）「编辑」（蓝）「审核」（橙）「删除」（红）；仅截图观察未点击 | 操作列 | 截图；`FUNCTION_INVENTORY.md` 仅列新增/搜索/重置 | 按钮 `VERIFIED`（截图）/ 流程 `UNVERIFIED` |
| `F-13` | 空态「暂无数据」 | 清单/raw 记 0 行时表体居中「暂无数据」，分页 共 0 条 | 表格区域 | `supplier-qualification-ex.txt`；§7 | `VERIFIED`（清单/raw） |
| `F-14` | 分页 | 10条/页（下拉）、上一页/下一页、前往页（截图 共 3 条 1 页；清单/raw 共 0 条 1 页） | 表格底部 | 截图；`supplier-qualification-ex.txt` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限/可见性 | `sup:qualification:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 状态/空态/错误 | 已观察空态（清单）与数据态（截图）；未观察 Loading/No-result/Error | — | §7 | 空态/数据态 `VERIFIED` 观察 / 其余 `UNVERIFIED` |
| `F-17` | 全局 Shell | 顶部多页签「供应商资质」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 11 列表格在 1440 下仅见前 5 列（发证机构截断）+ 固定操作列，**发证日期/到期日期/剩余天数/资质状态/审核状态 5 列不可见**且无可见横向滚动提示；到期与审核等关键合规信息默认不可见 | 高 | 截图（可见列 vs DOM 11 列）；清单列 | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 11 列全部可达，390 下仅容器滚动 |
| `UX-02` | 行内 5 动作 | 「详情/附件/编辑/审核/删除」5 个彩色文本链接单行并排（蓝/蓝/蓝/橙/红），动作密度高、破坏性与审批动作紧邻普通动作，仅靠颜色区分；无「更多」收纳 | 中 | 截图 | 保留 5 动作与顺序；`审核` warning 橙、`删除` danger 红、其余 link 蓝；文字+颜色双通道；窄屏可换行；审核/附件/详情/编辑均为只读占位，删除二次确认 |
| `UX-03` | 证据口径矛盾 | 清单/raw 记首屏 0 行（空态「暂无数据」），§7 列为 0 数据页；截图却显示 3 行（共 3 条）与 5 个行内动作——两份证据不一致，易导致实现与验收标准不一 | 中（证据） | `supplier-qualification-ex.txt`；截图；§7 | 设计中**默认 0 行空态**（对齐清单/raw/§7）并**保留表头 11 列**；提供 DEMO-ONLY 示例行切换（12 条中性行）以演示数据态/11 列/5 动作；文档与页面脚注说明口径差异，交 owner/QA 确认 |
| `UX-04` | 新增资质弹窗 | 9 字段 2 列无分组；「上传附件」按钮嵌在字段行内、无附件状态/格式提示；无错误摘要证据；到期日期与发证日期先后无提示 | 低 | `add-supplier-qualification.png` | 宽 Modal 800px + 3 分组 + label 在上；「资质附件」为只读上传占位（不创建 file input、不上传）；错误摘要 + 首错聚焦；日期先后规则未采集不擅自校验（标 UNVERIFIED） |
| `UX-05` | 页面分区/筛选 | 无页面标题区；5 个筛选字段分两行 + 搜索/重置落第二行；「+ 新增资质」独立按钮条分离；主按钮「搜索」与 D-01 不一致 | 低 | 截图 | `.page-head` H1「供应商资质」+ 说明 + DEMO 徽标 + 主操作「新增资质」；响应式筛选网格；统一「查询」「重置」 |
| `UX-06` | 空态 | 空态为表体居中纯文字「暂无数据」，无图标/说明/行动引导（新增资质按钮在表格外） | 低 | `supplier-qualification-ex.txt`；§7 | 结构化空态：图标 +「暂无数据」原文 + 说明 + 主按钮「新增资质」（与供应商联系人一致） |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（若 Batch 3 E1–E9 已落地则并复用），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="supplier-qualification" id="view-supplier-qualification" data-page-key="supplier-qualification" data-demo-view="true" hidden>`；面包屑「供应商管理 / 供应商资质」；`data-perm="sup:qualification:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `SUPPLIER · QUALIFICATIONS`、H1「供应商资质」、说明「供应商资质证照、有效期与审核状态（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）」、`DEMO 演示数据` 徽标；右侧主操作「新增资质」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（5 字段 + 查询/重置）→ 表格卡（工具行计数「共 0 条（DEMO）」`aria-live` + 右侧 DEMO-ONLY 切换按钮「查看示例行（DEMO）」/「返回空态（DEMO）」`[data-r5a-action="toggle-demo-rows"]`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）。无详情 Drawer、无更多菜单。
### 9.4.2 筛选、11 列表格与默认空态
- 筛选 5 字段（顺序对齐截图）：`[name="supplierId"]` select（label「供应商」，首项「全部供应商」+ DEMO `示例供应商 01–03`，真实 91 项未采集 `UNVERIFIED`）、`[name="qualificationName"]` input（ph=资质名称）、`[name="qualificationType"]` select（全部 + 5 项原样：营业执照/ISO9001/生产许可/代理授权/其他资质）、`[name="qualificationStatus"]` select（全部 + 3 项原样：有效/已过期/即将到期）、`[name="auditStatus"]` select（全部 + 3 项原样：待审核/通过/不通过）；查询/重置回第 1 页；Enter 提交。
- 11 列全保留、顺序不变（无 ID）：供应商（主文本弹性截断）、资质名称（主文本）、资质类型（分类 Tag：营业执照 `.tag-info` / ISO9001 `.tag-success` / 生产许可 `.tag-warning`（截图观察 3 色）；代理授权 `.tag-info`、其他资质 `.tag-neutral` 为候选）、资质编号（等宽 mono 截断）、发证机构（弹性截断 + `title`）、发证日期（等宽，空 `-`）、到期日期（等宽）、剩余天数（等宽右对齐；DEMO 示例数值 `365`/`45`/`-15`；展示层 tone：>30 默认、1–30 warning、≤0 danger——**仅为 DEMO 视觉示例，不编造预警规则**，单元格 `title` 说明）、资质状态（有效 `.tag-success` / 即将到期 `.tag-warning` / 已过期 `.tag-danger`）、审核状态（待审核 `.tag-warning` / 通过 `.tag-success` / 不通过 `.tag-danger`）、操作（`.is-actions` 右对齐，sticky right 候选，5 动作：`详情`/`附件`/`编辑`/`审核`(warning)/`删除`(danger)）。
- **默认 0 行空态**（对齐清单/raw/§7）：`startEmpty:true`；表头 11 列保留可见，表体区结构化空态：图标 + `H3`「暂无数据」+ 说明「暂无资质记录，可点击下方按钮新增资质（DEMO 演示）」+ 主按钮「新增资质」；计数「共 0 条（DEMO）」；分页「共 0 条（DEMO）」+ `10条/页` + 页码 1（上/下页禁用）+ 前往页。
- **DEMO 切换（候选，待 owner 确认）**：`[data-r5a-action="toggle-demo-rows"]` 在空态与 12 条中性示例行间切换（`示例供应商 01–04`、`示例资质 01…12`、类型覆盖 5 项、编号 `DEMO-Q-01…12`、发证机构 `示例发证机构`、发证日期 `2025-06-01`、到期日期 `2027-06-01`/`2026-01-15`/`2025-12-31`、剩余天数 `365`/`45`/`-15`、资质状态 有效×7/即将到期×3/已过期×2、审核状态 通过×8/待审核×3/不通过×1；2 页），仅本地状态、不写入；默认始终为空态。
- 行内 5 动作（按截图观察，仅示例行显示；交互未验证 → 安全占位）：`详情` → `#qualification-detail-note-modal` 只读提示「资质详情（未采集）」；`附件` → `#qualification-attachment-note-modal` 只读提示（附件查看/上传未采集，不打开文件/不创建 file input）；`编辑` → `#qualification-note-modal` 只读提示；`审核`（warning）→ `#qualification-audit-note-modal` 只读提示「审核资质（未采集）」（审核弹窗/通过/驳回流程未采集，不改变审核状态）；`删除`（danger）→ `#r5a-confirm-modal` + 本地 DEMO 移除 + Toast。**不添加未观察的更多/批量审核等入口。**
- 状态：Loading 骨架 / Empty（定制「暂无数据」）/ No-result（筛选无匹配，含重置）/ Error+重试示例。
### 9.4.3 新增资质弹窗（宽 Modal 800px，D-16 9 字段，含附件只读占位）
- `#qualification-modal.modal.wide-modal[role="dialog"][aria-modal="true"][aria-labelledby="qualification-modal-title"][hidden]`，宽 `min(800px,100%)`，2 列（窄屏 1 列），body 内滚动；表单 `#qualification-form[data-r5a-form="supplier-qualification"]`，3 组：**归属与名称**：`*供应商`（select 整行，ph=选择供应商；DEMO 示例供应商 01–03；帮助「真实供应商 91 项未采集（UNVERIFIED）。」）、`*资质名称`（input，ph=如 ISO9001 质量体系认证）、`*资质类型`（select，ph=选择类型；5 项原样）、资质编号（input，ph=请输入资质编号）；**发证与有效期**：发证机构（input，ph=请输入发证机构）、发证日期（type=date）、`*到期日期`（type=date）；**附件与备注**：资质附件（`type:'upload'` 只读占位：字段行内按钮「上传附件」`[data-r5a-action="upload-attachment"]` + 状态文本「未选择附件（DEMO 占位）」；点击 → `#qualification-upload-note-modal` 只读提示「上传附件（未采集）」——**不创建 `<input type="file">`、不打开系统文件选择、不上传**）、备注（textarea 整行，maxlength=500，`0 / 500` 计数）。
- 校验与提交：4 项必填（供应商/资质名称/资质类型/到期日期）；发证日期与到期日期先后规则未采集（**不擅自校验**，标 `UNVERIFIED`）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
### 9.4.4 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch4/supplier-qualification-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH4_DEMO['supplier-qualification']）
window.SRM_R5_BATCH4_DEMO = window.SRM_R5_BATCH4_DEMO || {};
window.SRM_R5_BATCH4_DEMO['supplier-qualification'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { qualificationTypes: [ /* 5 项原样：营业执照/ISO9001/生产许可/代理授权/其他资质 */ ], qualificationStatus: [{ value: '', label: '全部' }, { value: 'valid', label: '有效' }, { value: 'expired', label: '已过期' }, { value: 'expiring', label: '即将到期' }], auditStatus: [{ value: '', label: '全部' }, { value: 'pending', label: '待审核' }, { value: 'approved', label: '通过' }, { value: 'rejected', label: '不通过' }], suppliers: [{ value: '', label: '全部供应商' }, { value: 's1', label: '示例供应商 01' } /* …s2–s3 */ ] },
  rows: [ { id: 1, supplierLabel: '示例供应商 01', qualificationName: '示例资质 01', qualificationType: 'iso9001', qualificationTypeLabel: 'ISO9001', qualNo: 'DEMO-Q-01', issuer: '示例发证机构', issueDate: '2025-06-01', expireDate: '2027-06-01', remainDays: 365, remainTone: 'ok', qualificationStatus: 'valid', qualificationStatusLabel: '有效', auditStatus: 'approved', auditStatusLabel: '通过', attachmentLabel: '查看附件', remark: '示例备注（DEMO）', demo: true } /* …12 条；默认不显示，仅 DEMO 切换时展示 */ ],
  form: { typeOptions: [ /* 5 项 */ ], qualificationStatusOptions: [ /* 3 项 */ ], auditStatusOptions: [ /* 3 项 */ ] },
  detail: null, moreMenu: null
});
```
### 9.4.5 共享引擎复用与最小扩展（供 Prototyper lead；优先级 P0→P2）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（5 个 canonical pageKey）；每页 worker 只写 `prototype/pages/supplier-qualification.js` 与 `prototype/data/r5-batch4/supplier-qualification-demo.js`。**不修改 Batch 3 文件/代码**。
- **扩展点**：`E1` `getData` 支持 `storeKey:'r5-batch4'`（优先 `window.SRM_R5_BATCH4_DEMO`）。`E2`（P0）**默认空态 + 定制空态 + DEMO 示例行切换**（与 `supplier-contact`/`base-price` 共用一次实现）：`startEmpty:true` + `emptyState:{inTable:true, icon, title:'暂无数据', desc, actionLabel:'新增资质', action:'open-create'}` + `demoRowsToggle:true`。`E3`（P0）**表单字段 `type:'upload'` 只读占位**：渲染 `button[data-r5a-action="upload-attachment"]`「上传附件」+ 状态文本 `[data-r5a-upload-status]`（默认「未选择附件（DEMO 占位）」），点击仅打开 `config.notes.upload` 只读弹窗；**不创建 `input[type=file]`、不触发文件选择、不上传**。`E4`（P1）**通用只读提示行内动作**：`config.notes[action]` + `rowActions` 对象 `[{key:'detail',...},{key:'attachment',...},{key:'edit'},{key:'audit',label:'审核',tone:'warning'},{key:'delete',tone:'danger'}]`（`detail`/`attachment`/`edit`/`audit` 均走 `openNote`；`delete` 走确认 + 本地移除）。`E5`（P1）**带 tone 的数值列** `columns:[{key:'remainDays', type:'numTone', toneKey:'remainTone'}]`（`ok`/`warn`/`danger` 仅文字色 + `title`，不新增状态词）。`E6`（P2）`tagMaps` 多组（`typeMap`、`qualStatusMap`、`auditMap`）。
- **本页 hooks**：根 `[data-r5a-page="supplier-qualification"]`；筛选 `form[data-r5a-filter="supplier-qualification"]`（`name="supplierId"|"qualificationName"|"qualificationType"|"qualificationStatus"|"auditStatus"`）；计数 `[data-r5a-count]`；DEMO 切换 `[data-r5a-action="toggle-demo-rows"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="supplier-qualification"]`/`[data-r5a-tbody="supplier-qualification"]`/`tr[data-row-id]`；空态 `[data-r5a-state="empty"]`（「暂无数据」+ `[data-r5a-action="open-create"]`）；分页 `nav[data-r5a-pagination="supplier-qualification"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"|"attachment"|"edit"|"audit"|"delete"][data-row-id]`（仅示例行）；新增 `[data-r5a-action="open-create"]` → `#qualification-modal`/`#qualification-form`（字段 `#qualification-f-supplierId|qualificationName|qualificationType|qualNo|issuer|issueDate|expireDate|attachment|remark`；附件按钮 `[data-r5a-action="upload-attachment"]`）；提示 `#qualification-detail-note-modal`/`#qualification-attachment-note-modal`/`#qualification-note-modal`/`#qualification-audit-note-modal`/`#qualification-upload-note-modal`；确认 `#r5a-confirm-modal`；无 detail drawer/more。配置：`pageKey:'supplier-qualification', prefix:'qualification', storeKey:'r5-batch4', breadcrumb:['供应商管理','供应商资质'], perm:'sup:qualification:list', filter, columns[11], tagMaps:{typeMap, qualStatusMap, auditMap}, pagination:{pageSize:10, pageSizes:[10]}, startEmpty:true, emptyState:{inTable:true, title:'暂无数据', actionLabel:'新增资质', action:'open-create'}, demoRowsToggle:true, rowActions:[{key:'detail'},{key:'attachment'},{key:'edit'},{key:'audit',label:'审核',tone:'warning'},{key:'delete',tone:'danger'}], moreMenu:null, create:{modalId:'qualification-modal', width:800, fields[9]}, detail:null, noteDialogs:['detail','attachment','edit','audit','upload'], demoDataKey:'supplier-qualification'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 11 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，`tableMinWidth` ~1300）；1024×900 筛选两列 + 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、5 个行内动作可换行、空态块自适应、弹窗全宽、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、空态 `role="status"`、Tag 文字+颜色、剩余天数 tone 仅辅助文字色且 `title` 说明「DEMO 示例，不代表预警规则」、附件按钮可键盘聚焦、Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「共 0 条（DEMO）」/「共 12 条（DEMO）」+ 切换按钮标「DEMO」+ 示例行区域注明「行内 5 动作为截图观察 + DEMO 安全占位（交互未采集 UNVERIFIED）」+ 弹窗脚注「字段结构已采集（VERIFIED）；上传/提交行为未验证（UNVERIFIED）」；供应商/资质名称/编号/机构全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：清单 0 行 vs 截图 3 行的真实数据口径；行内 5 动作点击行为/详情与审核弹窗/通过驳回流程/附件查看；上传附件交互（系统文件选择/上传结构）；到期日期早于发证日期校验规则；剩余天数计算/格式/颜色；资质类型（代理授权/其他资质）与状态 Tag 配色；供应商 91 项真实选项；查询/分页/提交/删除结果；Loading/No-result/Error 旧表现；其他角色权限；真实资质数据。待 owner 确认（不阻塞）：默认 0 行空态 + DEMO 示例行切换（12 条）；行内 5 动作保留 + 审核/附件/详情/编辑只读占位；宽 Modal 800px 与 3 分组；附件上传只读占位（无 file input）；剩余天数三档 tone 为 DEMO 展示示例；11 列 sticky 操作列 + 容器滚动。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 供应商管理 > 供应商资质；`/supplier/qualification`；`sup:qualification:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-supplier-qualification`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「供应商资质」；面包屑「供应商管理>供应商资质」 | 标题/面包屑 | `.page-head` H1 + 面包屑 + DEMO 徽标 | 视图切换同步 | 保留 + 补页头（UX-05） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：供应商下拉（全部供应商；91 项真实） | 枚举筛选 | `select[name="supplierId"]`（全部供应商 + 示例供应商 01–03） | 查询联动；重置回「全部供应商」 | 保留形态；真实选项不抄录、DEMO 占位 | 覆盖 | `VERIFIED` 形态 / 选项 `UNVERIFIED` |
| `F-04` | 筛选：资质名称 input（ph=资质名称） | 关键字筛选 | `input[name="qualificationName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：资质类型/资质状态/审核状态下拉（5/3/3 项） | 枚举筛选 | 3 个 select（全部 + 原样选项） | 查询联动；重置回「全部」 | 保留选项原样（§3c） | 覆盖 | `VERIFIED` |
| `F-06` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-07` | 「+ 新增资质」→ 9 字段弹窗（含资质附件 upload） | 创建资质 | `#qualification-modal`（800px，2 列 3 分组）；9 字段一一对应 | 4 必填 + 错误摘要；附件按钮仅只读提示（无 file input）；确定仅示例 Toast | 保留字段/必填/控件；宽 Modal + 分组 + 附件安全占位（UX-04） | 覆盖 9/9 字段 | `VERIFIED` 结构 / 提交与上传 `UNVERIFIED` |
| `F-08` | 表格 11 列（无 ID） | 列表展示 | `.data-table[data-r5a-table="supplier-qualification"]` 11 列 + 容器滚动 + 操作列 sticky | 空态保留表头；示例行 12 条可切换展示 | 保留列/顺序；修复 5 列不可见（UX-01） | 覆盖 11/11 | `VERIFIED` 列清单 |
| `F-09` | 资质类型 Tag（营业执照蓝/ISO9001绿/生产许可橙） | 类型展示 | 分类 Tag：营业执照 `.tag-info` / ISO9001 `.tag-success` / 生产许可 `.tag-warning`；代理授权/其他资质候选色 | 按 DEMO 渲染 | 保留观察 3 色；另 2 项候选 | 覆盖 | `VERIFIED`（观察 3 项） |
| `F-10` | 资质状态 / 审核状态（有效/已过期/即将到期；待审核/通过/不通过） | 状态展示 | 资质状态：有效 success / 即将到期 warning / 已过期 danger；审核状态：待审核 warning / 通过 success / 不通过 danger | 按 DEMO 渲染 | 仅用证据内状态词；D-10 配色候选（原列不可见） | 覆盖 | 词表 `VERIFIED` / 配色 `UNVERIFIED` |
| `F-11` | 剩余天数列 | 到期提示 | 等宽右对齐 + tone（ok/warn/danger，DEMO 展示示例）+ `title` | 按 DEMO 渲染 | 保留列；不编造预警规则（UX-03/待确认） | 覆盖 | 列 `VERIFIED` / 格式 `UNVERIFIED` |
| `F-12` | 行内 详情/附件/编辑/审核/删除（截图观察） | 行操作（未点击） | `detail`/`attachment`/`edit`/`audit`（warning）/`delete`（danger）：4 个只读提示 + 删除确认 + 本地移除 | 仅示例行显示；安全占位 | 保留 5 动作与顺序；文字+颜色（UX-02） | 覆盖 5/5 | 按钮 `VERIFIED`（截图）/ 流程 `UNVERIFIED` |
| `F-13` | 空态「暂无数据」（清单/raw） | 空态引导 | `emptyState`（图标 +「暂无数据」+ 说明 + 主按钮「新增资质」） | 点击按钮打开 `#qualification-modal` | 保留原文案 + 结构化空态（UX-06）；口径矛盾已记录（UX-03） | 覆盖 | `VERIFIED`（清单/raw） |
| `F-14` | 分页（10条/页/省略号/前往；截图 共 3 条；清单 共 0 条） | 分页 | `nav[data-r5a-pagination]`（空态 共 0 条；示例行 12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；切换回页 1 | 保留结构 | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限 `sup:qualification:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 已观察空态/数据态；未观察 Loading/No-result/Error | 状态 | 定制空态 + `.skeleton-table`/`.no-result`/`.state-error` | 只替换数据区 | 保留空态 + 设计补充 | 覆盖 | 观察 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-17` | 顶部多页签「供应商资质」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面 · 0 行空态） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-qualification-1440x1000.png` | `#view-supplier-qualification` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动 · 0 行空态） | 390×844 | `design/pages/screenshots/r5-batch4/supplier-qualification-390x844.png` | `#view-supplier-qualification` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · DEMO 示例行切换（12 条 2 页 / 11 列） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-qualification-demo-rows-1440x1000.png` | `#view-supplier-qualification` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 新增资质 Modal（9 字段 / 含附件只读占位） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-qualification-add-attachment-1440x1000.png` | `#view-supplier-qualification` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 上传附件只读提示（无 file input） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-qualification-upload-note-1440x1000.png` | `#view-supplier-qualification` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 4A 五页验收 **408/408 PASS**（每视口 136 项：1440×1000 / 1024×900 / 390×844；其中 supplier-profile 41、supplier-contact 21、supplier-qualification 25、supplier-admission 19、supplier-cooperation 30）；同轮回归 **336/336 PASS**（每视口 112 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + 消息页确认（含 `#confirm-modal` 隔离）+ Batch 1 首页/消息 + foundation/design-demo + 剩余真实占位（supplier-classify）+ Batch 3 7 页（含 base-price 空态重进重置、system-file「打开」标签））；Batch 3 原 556 项套件重跑 **556/556 PASS**（184/186/186）。三视口无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选/列可达/状态 Tag/行操作/详情 Drawer 或 Tab/弹窗或 Drawer 校验/确认/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅本地 DEMO 或只读安全占位；三视口无溢出 | 5 字段筛选（供应商 / 资质名称 / 资质类型 5 项原样 / 资质状态 3 项 / 审核状态 3 项）；**默认 0 行空态**：11 列表头保留 + 表内「暂无数据」+ 说明 +「新增资质」+ 共 0 条 + 第 1/1 页禁用；DEMO 切换 12 条示例行 2 页（第 1 页 10 行），11 列全部可达；资质类型 Tag 5 项（营业执照 info / ISO9001 success / 生产许可 warning / 代理授权 / 其他资质）、资质状态仅 有效/即将到期/已过期、审核状态仅 待审核/通过/不通过；剩余天数 `numTone` 365（ok）/45（warn）/-15（danger）仅文字色 + title 说明 DEMO 示例；行内 5 动作 详情/附件/编辑/审核(warning)/删除(danger)：前 4 个均为只读提示（审核不改变审核状态、附件/上传不打开文件）、删除确认 + 本地移除（12→11）；新增资质 Modal 800px 9 字段 3 组 4 必填（供应商/资质名称/资质类型/到期日期）、资质附件为只读上传占位（`[data-r5a-action="upload-attachment"]` +「未选择附件（DEMO 占位）」，点击仅 `#qualification-upload-note-modal`，DOM 无 `input[type=file]`）；离开重进恢复空态。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：无 input[type=file]、审核不改变状态、11 列全可达、状态词仅证据内、剩余天数 numTone、重进恢复空态 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1/`data-perm="sup:qualification:list"`/`.page-head`；5 字段筛选（供应商 全部+3 示例、资质名称、资质类型 5 项、资质状态 3 项、审核状态 3 项）+ 查询/重置/Enter/No-result＋重置；11 列（无 ID）全部可达（容器滚动 + 操作列 sticky）；**默认 0 行空态**：11 列表头保留 + 图标 +「暂无数据」+ 说明 +「新增资质」+ 共 0 条 + 第 1/1 页禁用；工具栏「查看示例行（DEMO）/返回空态（DEMO）」本地切换 12 条示例行（2 页）；状态词仅证据内（有效/即将到期/已过期；待审核/通过/不通过）；剩余天数 `numTone` 仅文字色 + `title`（365 ok / 45 warn / -15 danger），不新增状态词；行内 5 动作 详情/附件/编辑/审核(warning)/删除(danger)：前 4 个为只读提示（审核不改变审核状态、附件不打开/不上传、DOM 无 `input[type=file]`），删除确认 + 本地移除 12→11；新增资质 800px 宽 Modal 9 字段 3 分组 4 必填（供应商/资质名称/资质类型/到期日期；发证日期/到期日期 date；附件 `type=upload` 只读占位：按钮「上传附件」+「未选择附件（DEMO 占位）」+ 点击只读提示「上传附件（未采集）」，DOM 无 `input[type=file]`；备注 0/500）；空提交错误摘要/4 项 `aria-invalid`/首错聚焦、有效提交仅关闭 + Toast 不写表格、取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁正常；离开重进恢复 0 行空态；空态「新增资质」打开同一 Modal |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文案与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；状态词仅使用证据内词汇，剩余天数颜色仅作辅助且带 `title`；写入类仅只读提示/确认/本地 DEMO；未验证项保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result、分页/页码/`aria-current`；空态↔示例行切换；Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁；上传占位按钮键盘可聚焦、点击只读提示且不创建文件选择框；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位，与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 focus-visible 环、计数 `aria-live`、表格 `caption`、状态不单靠颜色（Tag 文本）、`prefers-reduced-motion` 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；11 列宽表仅在容器内滚动、操作列 sticky；800px Modal 在桌面按设定宽度、在 390 为 366px 居中且无溢出；Logo 170×24；本地 75 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 4A 设计；本页 §9.6 引用的 5 张 `r5-batch4/supplier-qualification-*.png` 全部存在且为 DEMO 数据；24 张 r5-batch4 截图均为 DEMO，本轮无视觉变更未重拍；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实供应商/资质编号/机构/人员/电话/邮箱；附件为只读占位，无真实文件选择/上传/下载；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B/3 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/字体/库；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 108/108 通过（主套件 102 + 专项补充 6，三视口）；Batch 4A 五页独立验收合计 768/768 通过（1440×1000 257、1024×900 256、390×844 255），0 失败；同轮回归 105/105 通过（Batch 2A 8 页、Batch 2B 8 页、Batch 3 7 页、Batch 2.1 用户页、消息确认、foundation/design-demo、剩余真实占位）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 首轮与复验均 0 缺陷；无未关闭问题 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表列/筛选/新增弹窗；清单 0 行 vs 截图 3 行口径差异已记录） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/supplier-qualification.js` + `prototype/data/r5-batch4/supplier-qualification-demo.js` + 共享 `r5-list-engine.js`（Batch 4A E1–E9 扩展）/ `r5-batch4.css`；自测 408/408 PASS（见 §9.7）；独立 QA 768/768 通过（本页 108/108），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（数据态来自截图）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；0 行 vs 3 行真实口径、行内 5 动作真实行为/详情/审核流程/附件查看、上传交互、日期先后规则、剩余天数计算/格式/颜色、类型与状态配色、供应商 91 项真实选项、查询/分页/提交/删除结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
