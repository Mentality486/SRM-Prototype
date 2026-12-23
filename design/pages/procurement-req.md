# 页面级交付记录 · `procurement-req`（采购需求 / 需求申请）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 5A（采购需求 + 战略寻源第一批）· 记录人：Designer（2026-12-24）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写）**；原型实现为本地静态 DEMO，新 UI 与交互仍为 `PROPOSED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `procurement-req` / 需求申请 |
| 所属模块 / 原菜单 | 采购需求 / 采购需求 > 需求申请（MENU_TREE 排序 1） |
| 原路由 / 组件 / 权限标识 | `/procurement/req` · `procurement/req/index` · `prc:req:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「采购需求 > 需求申请」→ `data-view="procurement-req"` / `#view-procurement-req` / `data-page-key="procurement-req"`；导航 leaf id `procurement-req` 的 `data-view-target` 由 `real-placeholder` 映射为 `procurement-req`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（页头 + 7 字段筛选含日期范围 + **12 列宽表** + `10条/页` 分页）+ 只读详情宽 Drawer（17 字段 + 需求明细 10 列表 + 审批历史时间线）+ 行内 详情/编辑/更多（**变更/关闭/取消** 三个写入类确认动作）+ 新增采购需求（宽 Drawer，5 字段 + **12 列可编辑需求明细子表** + 预算合计） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（PROTOTYPED，2026-12-24）；QA（独立验收，2026-12-24） / `QA_PASSED`（本地静态 DEMO，PASS；§9.8/§9.9 已填写） |
| 当前证据等级 | 原系统页头/7 字段筛选（需求类型 5/审批状态 5/业务状态 7 已采集；变更状态 0 项）/12 列/行内 详情·编辑·更多/更多菜单 3 项/详情结构（17 头部字段 + 10 列需求明细 + 审批历史空态）/新增弹窗 5 字段 + 12 列明细表结构 `VERIFIED`（详情行标注 PARTIAL）；数据态部分可见（截图 10 行）；查询/编辑/提交/变更/关闭/取消/分页交互、预算计算规则、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7 更新；QA 独立验收与 §9.0/§9.8/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 采购需求表·需求申请行、§2 详情「采购需求详情」、§3 新增采购需求、§3b 更多菜单（变更/关闭/取消）、§3c 筛选选项；`raw/pages/procurement-req-ex.txt`、`raw/add-req.txt`、`raw/v2/more-procurement-req.txt`、`raw/v2/opts-procurement-req.txt`、`raw/inventory_extra2_detail.md`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/procurement-req.png`（列表，10 行；1440 下可见 需求单号/需求标题/需求类型/需求部门/申请人/需求日期（裁切）+ 固定操作列）、`detail-procurement-req.png`（采购需求详情 Drawer，约 720px）、`dialog-add-procurement-req.png`（新增采购需求弹窗，约 1160px）、`more-procurement-req.png`（更多菜单）；截图含真实单号/标题/物料，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 页头 H1「采购需求」+ 副标题「采购需求的申请、审批、变更与关闭；数量分配与寻源关联由后端统一计算」+ 右上「+ 新增采购需求」主按钮；面包屑「采购需求>需求申请」；筛选三行：需求单号[input ph=需求单号]、需求标题[input ph=需求标题]、需求类型[select ph=全部；选项 常规/紧急/项目/备件/服务]；审批状态[select；未提交/审批中/已通过/已驳回/已撤回]、业务状态[select；草稿/待寻源/寻源中/已部分定标/已全部定标/已关闭/已取消]、变更状态[select；**选项 0 项/未采集**]；需求日期[日期范围：开始日期 - 结束日期] + 「查询」「重置」；表格 **12 列**：需求单号、需求标题、需求类型、需求部门、申请人、需求日期、期望到货、审批状态、业务状态、变更状态、创建时间、操作；**1440 截图可见 需求单号/需求标题/需求类型/需求部门/申请人/需求日期（裁切）+ 固定操作列，期望到货/审批状态/业务状态/变更状态/创建时间 5 列不可见**；首屏 10 行（共 41 条 5 页）；需求类型列 Tag「常规」（蓝）；需求部门/申请人截图中空白；需求日期为日期文本；行内「详情」「编辑」「更多▾」单行；分页「共 41 条 10条/页 1 2 3 4 5 前往 页」（含每页条数下拉）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 详情 Drawer「采购需求详情」 | 右侧抽屉（约 720px），标题「采购需求详情」+ 关闭 X，**无底部按钮**；头部 17 字段两列键值：需求单号、需求标题、需求类型（Tag）、需求日期、需求部门、申请人、审批状态（Tag 已通过）、业务状态（Tag 待寻源）、变更状态（`-`）、需求说明（整行）、当前节点、提交时间、审批意见（整行）、审批人、审批时间、创建者、创建时间；**「需求明细」表 10 列**：行号、物料编码、物料名称、规格、需求数量、单位、已分配、已定标、分配状态、定标状态（720px 抽屉内仅见前 6 列，后 4 列需容器横向滚动）；**「审批历史」**：空态图标 + 文案「暂无审批记录」（`raw/inventory_extra2_detail.md`；`VERIFIED` 结构/字段；行标注 PARTIAL） |
| 新增采购需求弹窗（仅打开/取消） | 标题「新增采购需求」，约 1160px（近全宽）：头部 5 字段：`*需求标题`[input ph=请输入需求标题]、`*需求类型`[select，默认 常规]、`*需求日期`[date，截图默认 2026-12-22]、期望到货[date ph=选择日期]、需求说明[textarea ph=选填]；**需求明细**区（右侧「预算合计: 0.00」+「+ 添加明细」按钮）**表 12 列**：序号、物料[select ph=选择物料]、规格[input ph=规格]、需求数量[input]、单位[select 单位]、工厂[select 工厂]、品类[select 品类]、期望到货[date 日期]、预算单价、预算金额、已分配、操作[删除]（截图 1160px 下可见 序号/物料/规格/需求数量/单位/工厂/品类/期望到货/操作 9 列，预算单价/预算金额/已分配 未显示；首行占位：选择物料/单位/工厂/品类/日期）；底部「取消」「确定」（`raw/add-req.txt`；`VERIFIED` 结构/按钮；预算合计/单价×数量计算规则与提交 `UNVERIFIED`） |
| 更多菜单（仅打开查看） | 行内「更多▾」→ 菜单项：**「变更」「关闭」「取消」**（顺序，未点击；三个写入动作的真实确认、条件与结果未采集）（`raw/v2/more-procurement-req.txt`） |
| 证据差异与限制 | 变更状态筛选选项 0 项（§3c），列表/详情变更状态均为 `-`（**词表未采集**，按 D-17 保留字段禁用并提示「暂无可选项」）；截图需求部门/申请人为空白；预算合计 0.00 与明细表 12 列中 3 列在弹窗内不可见（需容器滚动）；`raw` filters 末项 `"[]"` 为残留（按 7 个有效筛选含日期范围）；编辑表单/回填、新增提交校验与结果、变更/关闭/取消确认与结果、查询/分页交互、Loading/Empty/Error、其他角色权限未采集（`UNVERIFIED`）；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 采购需求 > 需求申请；`/procurement/req`；`prc:req:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 页头/面包屑 | H1「采购需求」+ 副标题 + 主按钮「+ 新增采购需求」；面包屑「采购需求>需求申请」 | 页面加载 | `procurement-req.png` | `VERIFIED` |
| `F-03` | 筛选：需求单号 / 需求标题 | 两个文本输入（ph=需求单号 / 需求标题） | 筛选卡 | `procurement-req-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：需求类型 / 审批状态 / 业务状态 | 需求类型（5 项：常规/紧急/项目/备件/服务）；审批状态（5 项：未提交/审批中/已通过/已驳回/已撤回）；业务状态（7 项：草稿/待寻源/寻源中/已部分定标/已全部定标/已关闭/已取消） | 筛选卡 | `opts-procurement-req.txt` | `VERIFIED` 选项 |
| `F-05` | 筛选：变更状态 | 下拉字段存在，但选项 **0 项**（未采集） | 筛选卡 | `opts-procurement-req.txt`（变更状态 (0)） | 字段 `VERIFIED` / 选项 0 项（D-17 禁用） |
| `F-06` | 筛选：需求日期 | 日期范围：开始日期 - 结束日期（两个 date 输入） | 筛选卡 | `procurement-req-ex.txt`；截图 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-07` | 查询/重置 | 「查询」「重置」按钮 | 筛选卡 | 截图 | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-08` | 新增采购需求入口 + 弹窗 | 「+ 新增采购需求」；弹窗 5 字段（3 必填：需求标题/需求类型/需求日期；需求类型默认 常规；期望到货 date；需求说明 textarea 选填）+ 需求明细表 + 取消/确定；仅打开/取消 | 页头 | `dialog-add-procurement-req.png`；`add-req.txt` | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-09` | 需求明细子表（新增弹窗） | 12 列：序号/物料/规格/需求数量/单位/工厂/品类/期望到货/预算单价/预算金额/已分配/操作；首行占位（选择物料/单位/工厂/品类/日期）；「预算合计: 0.00」+「+ 添加明细」；行内「删除」；截图中预算单价/预算金额/已分配 3 列未显示 | 弹窗内 | `dialog-add-procurement-req.png`；`add-req.txt` | 12 列清单 `VERIFIED` / 计算与交互 `UNVERIFIED` |
| `F-10` | 表格列 | 12 列：需求单号、需求标题、需求类型、需求部门、申请人、需求日期、期望到货、审批状态、业务状态、变更状态、创建时间、操作 | 主内容区 | `procurement-req-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-11` | 需求类型 Tag | 需求类型列 Tag（示例观察：常规 蓝） | 需求类型列 | 截图 | `VERIFIED`（已观察 常规） |
| `F-12` | 审批状态/业务状态/变更状态 | 审批状态（5 态）、业务状态（7 态）Tag（详情见 已通过 绿、待寻源 蓝）；变更状态为空 `-` | 表格列/详情 | 截图；`detail-procurement-req.png`；§3c | 词表 `VERIFIED` / 列表配色 `UNVERIFIED` |
| `F-13` | 详情入口 + Drawer | 行内「详情」→ Drawer「采购需求详情」17 字段 + 需求明细 10 列表 + 审批历史（空态「暂无审批记录」），无按钮 | 操作列 | `detail-procurement-req.png`；§2 | `VERIFIED` 结构（行标注 PARTIAL） |
| `F-14` | 行内编辑 | 行内「编辑」（未点击；表单/回填未采集） | 操作列 | 截图；`FUNCTION_INVENTORY.md` | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-15` | 更多菜单（变更/关闭/取消） | 行内「更多▾」→「变更」「关闭」「取消」（仅打开查看未点击；三个写入动作未验证） | 操作列 | `more-procurement-req.png`；`more-procurement-req.txt` | 菜单项 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-16` | 分页 | 共 41 条、10条/页（下拉）、5 页、上一页/下一页、前往页 | 表格底部 | 截图 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-17` | 权限/可见性 | `prc:req:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-18` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-19` | 全局 Shell | 顶部多页签「需求申请」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 12 列表格在 1440 下仅见前 6 列（需求日期被裁切）+ 固定操作列，**期望到货/审批状态/业务状态/变更状态/创建时间 5 列不可见**且无可见横向滚动提示；审批/业务状态（需求流转核心）默认不可见 | 高 | `procurement-req.png`（可见列 vs DOM 12 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 12 列全部可达，390 下仅容器滚动 |
| `UX-02` | 筛选区布局 | 7 个筛选字段分 3 行（前两行各 3 个下拉/输入，第三行日期范围 + 按钮）且「变更状态」下拉 0 选项仍可展开；字段对齐与扫描路径割裂 | 中 | 截图；`opts-procurement-req.txt` | 响应式筛选网格（1440 四列网格：前 6 字段 2 行 + 日期范围与查询/重置成行；1024 两列；390 单列）；**变更状态下拉按 D-17 保留字段但禁用并提示「暂无可选项」**；日期范围两 date 输入并列 + 分隔符 |
| `UX-03` | 状态色/多组 Tag | 需求类型、审批状态、业务状态三组状态同列出现，颜色语义多（类型蓝/审批绿/业务蓝），仅见部分配色且状态词多（5+7 态），易混淆 | 中 | 截图；`detail-procurement-req.png` | 三组 Tag 用 D-10 语义色（类型 分类 Tag：常规 info/紧急 warning/项目 info/备件 neutral/服务 neutral；审批：未提交 neutral/审批中 info/已通过 success/已驳回 danger/已撤回 neutral；业务：草稿 neutral/待寻源 info/寻源中 info/已部分定标 warning/已全部定标 success/已关闭 neutral/已取消 danger）；文字+圆点+颜色；列头区分 |
| `UX-04` | 详情 Drawer 子表 | 720px Drawer 内「需求明细」10 列表格仅见前 6 列，后 4 列（已分配/已定标/分配状态/定标状态）被挤出且无清晰滚动提示；审批历史空态仅图标+「暂无审批记录」 | 中 | `detail-procurement-req.png` | Drawer 宽 760px；需求明细表 `.table-scroll` 容器内横向滚动 + 可聚焦 + 阴影提示（10 列全保留）；审批历史用时间线块（空态「暂无审批记录」保留原文）；长文本（需求说明/审批意见）整行可换行 |
| `UX-05` | 新增采购需求弹窗 | 约 1160px 近全宽弹窗；12 列明细表在 1160px 下仍隐藏 预算单价/预算金额/已分配 3 列；「预算合计: 0.00」与明细关系、数量×单价计算规则未说明；行内 `删除` 与底部按钮同名易误读 | 中 | `dialog-add-procurement-req.png`；`add-req.txt` | 宽 Drawer 1120px（>10 字段/内嵌 12 列宽表，D-16 例外候选待 owner 确认）+ 表格容器横向滚动保证 12 列可达；分组（基本信息/需求明细）；预算合计右侧 `aria-live` + 行内「预算金额」只读计算（DEMO 公式：数量×预算单价，标 UNVERIFIED）；行内按钮改名为「移除」/保留「删除」并加 `aria-label="删除第 N 行"`；错误摘要 + 首错聚焦 |
| `UX-06` | 更多菜单 | 更多菜单含「变更」「关闭」「取消」三个写入/破坏动作，语义相近（关闭 vs 取消），无确认证据；点击结果未知 | 中 | `more-procurement-req.png`；§7 | 保留三项与顺序；各自独立确认 Modal（默认焦点「取消」）+ 区分文案，仅本地 DEMO 或 Toast，不真实写入（详见 §9.4.4） |
| `UX-07` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（含 Batch 3/4A/4B 已规划或落地的块/时间线/空态/确认等扩展），所需最小扩展见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="procurement-req" id="view-procurement-req" data-page-key="procurement-req" data-demo-view="true" hidden>`；面包屑「采购需求 / 需求申请」；`data-perm="prc:req:list"` 只作元数据（D-14）。
- `.page-head`（保留原页头结构）：Eyebrow `PROCUREMENT · REQUISITIONS`、H1「采购需求」、说明「采购需求的申请、审批、变更与关闭；数量分配与寻源关联由后端统一计算（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧主操作「新增采购需求」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（7 字段 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）；行内「详情」→ 详情 Drawer；「编辑」→ 只读提示；「更多」→ 菜单（变更/关闭/取消）。
### 9.4.2 筛选与表格（12 列宽表）
- 筛选 7 字段（顺序对齐截图）：`[name="reqNo"]` input（需求单号）、`[name="reqTitle"]` input（需求标题）、`[name="reqType"]` select（全部 + 5 项原样）、`[name="approvalStatus"]` select（全部 + 5 项原样）、`[name="bizStatus"]` select（全部 + 7 项原样）、`[name="changeStatus"]` select（**仅「全部」占位 + 禁用 + title「暂无可选项（选项 0 项/未采集）」**，按 D-17 保留字段）、`[name="reqDate"]` **dateRange**（`#req-f-date-from[name="reqDateFrom"]` 开始日期 + `#req-f-date-to[name="reqDateTo"]` 结束日期，分隔符 `-`）；查询/重置回第 1 页；Enter 提交。
- 12 列全保留、顺序不变：需求单号（等宽 mono 主文本，如 `DEMO_PR_0001`）、需求标题（弹性截断 + `title`）、需求类型（分类 Tag：常规 `.tag-info`（观察蓝）/ 紧急 `.tag-warning` / 项目 `.tag-info` / 备件 `.tag-neutral` / 服务 `.tag-neutral`）、需求部门（截断，空 `-`）、申请人（空 `-`）、需求日期（等宽 `YYYY-MM-DD`）、期望到货（等宽，空 `-`）、审批状态（未提交 neutral / 审批中 info / 已通过 success / 已驳回 danger / 已撤回 neutral）、业务状态（草稿 neutral / 待寻源 info（观察蓝）/ 寻源中 info / 已部分定标 warning / 已全部定标 success / 已关闭 neutral / 已取消 danger）、变更状态（文本，DEMO 显示 `-`；变更词表未采集）、创建时间（等宽）、操作（`.is-actions` 右对齐，sticky right 候选：`详情`/`编辑`/`更多 ▾` 单行）。
- 行操作：`详情`（`detail`）、`编辑`（`edit` → `#req-note-modal`）、`更多`（`more` → `#r5a-more-menu`：`变更` / `关闭` / `取消`，顺序同 §3b）。
- DEMO：12 条中性记录（`DEMO_PR_0001…12`、`示例需求 01…12`、需求类型 常规×6/紧急×2/项目×1/备件×1/服务×2、`示例部门 A/B`、`示例申请人 01…`、需求日期 `2026-12-17`、期望到货 `2026-12-25` 或 `-`、审批状态 已通过×7/审批中×3/未提交×1/已驳回×1、业务状态 待寻源×6/寻源中×3/已部分定标×1/已全部定标×1/草稿×1、变更状态 `-`、创建时间示例、需求说明「示例需求说明（DEMO）」、创建者「示例创建者」、明细行 1–2 行（`DEMO_MAT_01…`、`示例物料 01`、`规格示例 A`、需求数量 `100`/`50`、单位 `件`、已分配 `0`、已定标 `0`、分配状态 `未分配`、定标状态 `未定标`）、审批历史 0–2 节点）；10 条/页 → 2 页（原 41 条 5 页）；分页「共 N 条（DEMO）」+ `10条/页` + 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 详情 Drawer（宽 Drawer 760px，多区块）
- `#req-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="req-drawer-title"][hidden]`，右侧滑出，宽 `min(760px,100vw)`，body 内滚动；触发 `[data-r5a-row-action="detail"]`；标题「采购需求详情」+ 关闭 X；**仅 X + Esc/遮罩关闭，无底部按钮/无编辑控件**。
- **区块 1 · 头部信息（17 字段，2 列键值，顺序对齐 §2）**：需求单号（等宽）、需求标题、需求类型（Tag）、需求日期、需求部门、申请人、审批状态（Tag）、业务状态（Tag）、变更状态（`-`）、需求说明（整行可换行）、当前节点、提交时间、审批意见（整行可换行）、审批人、审批时间、创建者、创建时间；空值 `-`。
- **区块 2 · 需求明细（10 列表格）**：行号、物料编码（mono）、物料名称、规格、需求数量（右对齐）、单位、已分配（右对齐）、已定标（右对齐）、分配状态（Tag：未分配 info 等）、定标状态（Tag：未定标 neutral 等）；表格在 Drawer 内 `.table-scroll` 横向滚动（tabindex=0 + 阴影提示），保证 10 列可达；无行时「暂无数据」。
- **区块 3 · 审批历史（时间线）**：`ol[role="list"][data-r5a-timeline="approvalHistory"]`：每项 时间/节点/处理人/动作/意见（结构同 `supplier-admission` 时间线，复用同一渲染器）；空态图标 + 原文「暂无审批记录」。
### 9.4.4 新增采购需求（宽 Drawer 1120px）与 编辑 / 更多（变更 / 关闭 / 取消）
- `#req-modal.drawer.r5a-create-drawer[role="dialog"][aria-modal="true"][aria-labelledby="req-modal-title"][hidden]`，右侧宽 Drawer `min(1120px,100vw)`（近全屏；>10 元素/12 列内嵌宽表，D-16 例外候选待 owner 确认；备选：独立子页），body 内滚动；表单 `#req-form[data-r5a-form="procurement-req"]`，2 组：**基本信息**（3 列网格 → 窄屏 1 列）：`*需求标题`（input，ph=请输入需求标题）、`*需求类型`（select，默认 常规；5 项原样）、`*需求日期`（type=date，DEMO 默认当天示例日期 `2026-12-24`；原截图默认 2026-12-22）、期望到货（type=date，可空）、需求说明（textarea，ph=选填，maxlength=500? 未采集 → 不给 maxlength，仅通用示例；`0 / 300`? 不用计数：原为选填 textarea 无计数证据 → 不加计数）；**需求明细**（区头右侧「预算合计: 0.00（DEMO）」`[data-r5a-line-total]` `aria-live="polite"` + 「+ 添加明细」按钮；可编辑子表 `field.type:'lineItems'`，12 列）：序号（只读自动 1..n）、物料（select，ph=选择物料；DEMO 示例物料 01–04）、规格（input，ph=规格）、需求数量（number，min=0，step=1）、单位（select，ph=单位；DEMO 件/个/套/千克）、工厂（select，ph=工厂；DEMO 示例工厂 A/B）、品类（select，ph=品类；8 项原样）、期望到货（type=date）、预算单价（number，min=0，step=0.01）、预算金额（只读，自动 = 需求数量 × 预算单价，2 位小数；DEMO 公式候选，真实规则 `UNVERIFIED`）、已分配（只读 `0`，DEMO 占位）、操作（行内「删除」`.btn-link-danger`，`aria-label="删除第 N 行"`）。
- 子表交互：默认 1 行占位（选择物料/单位/工厂/品类/日期）；「+ 添加明细」新增一行（DEMO 上限 10 行提示）；删除行后序号重排；数量/单价变更即时重算该行预算金额与「预算合计」（DEMO 公式候选）；数量或单价为负/非数字 → 行内错误「应为不小于 0 的数字」；删除至 0 行允许（是否至少 1 行为真实规则 `UNVERIFIED`，不强制）；明细表外层 `.table-scroll` 横向滚动（12 列全可达）。
- 校验与提交：3 项必填（需求标题/需求类型/需求日期）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实需求」。
- **编辑**：`#req-note-modal` 只读提示「编辑采购需求（未采集）」，不复用新增表单冒充编辑。
- **更多 · 变更**：`#r5a-confirm-modal`（alertdialog，默认焦点「取消」）标题「发起需求变更（演示）」、描述「将按真实变更流程修改需求并重新提交审批；真实变更条件、审批与结果未采集（UNVERIFIED）；本原型仅保留入口演示，不修改数据。」→ 确认仅 Toast「示例反馈：变更流程为静态演示（不执行真实操作）」。
- **更多 · 关闭**：确认标题「关闭需求（演示）」、描述「将结束该需求并置为已关闭（真实关闭条件与结果未采集 UNVERIFIED）；确认后仅更新本地 DEMO 业务状态。」→ 确认后本地 DEMO 将业务状态置为「已关闭」+ Toast「示例反馈：已更新本地 DEMO 业务状态（不执行真实操作）」（已关闭/已取消行点击仅提示不变更）。
- **更多 · 取消**：确认标题「取消需求（演示）」、描述「将取消该需求并置为已取消（真实取消条件与结果未采集 UNVERIFIED）；确认后仅更新本地 DEMO 业务状态。」→ 确认后本地 DEMO 将业务状态置为「已取消」+ Toast；已取消行仅提示。
### 9.4.5 数据 Schema 与共享引擎扩展（供 Prototyper）
```js
// prototype/data/r5-batch5/procurement-req-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH5_DEMO['procurement-req']）
window.SRM_R5_BATCH5_DEMO = window.SRM_R5_BATCH5_DEMO || {};
window.SRM_R5_BATCH5_DEMO['procurement-req'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: { reqTypes: [ /* 5 项原样 */ ], approvalStatus: [ /* 5 项原样 */ ], bizStatus: [ /* 7 项原样 */ ], changeStatus: [] /* 0 项（D-17 禁用） */ },
  rows: [ { id: 1, reqNo: 'DEMO_PR_0001', reqTitle: '示例需求 01', reqType: 'normal', reqTypeLabel: '常规', deptLabel: '示例部门 A', applicant: '示例申请人 01', reqDate: '2026-12-17', expectedDate: '2026-12-25', approvalStatus: 'approved', approvalStatusLabel: '已通过', bizStatus: 'toSource', bizStatusLabel: '待寻源', changeStatusLabel: '-', createdAt: '2026-12-17 09:00:00（示例）', reqDesc: '示例需求说明（DEMO）', currentNode: '-', submitTime: '-', approvalOpinion: '-', approver: '示例审批人', approveTime: '-', creator: '示例创建者', lines: [ { lineNo: 1, materialCode: 'DEMO_MAT_01', materialName: '示例物料 01', spec: '规格示例 A', reqQty: 100, unitLabel: '件', allocated: 0, awarded: 0, allocStatusLabel: '未分配', awardStatusLabel: '未定标' } ], approvalHistory: [], demo: true } /* …12 条 */ ],
  form: { reqTypeOptions: [ /* 5 项 */ ], materials: [ /* 示例物料 01–04 */ ], units: [ /* 件/个/套/千克 */ ], factories: [ /* 示例工厂 A/B */ ], categories: [ /* 8 项原样 */ ] },
  detail: { kind: 'drawer', drawerId: 'req-drawer', title: '采购需求详情', width: 760, blocks: [ { kind: 'fields', fields: [ /* 17 项 */ ] }, { kind: 'table', title: '需求明细', columns: [ /* 10 列 */ ], rowsKey: 'lines', emptyText: '暂无数据' }, { kind: 'timeline', title: '审批历史', key: 'approvalHistory', emptyText: '暂无审批记录' } ] },
  moreMenu: [{ key: 'change', label: '变更', tone: 'warning' }, { key: 'close', label: '关闭', tone: 'danger' }, { key: 'cancel', label: '取消', tone: 'danger' }]
});
```
- **最小引擎扩展**（P0→P2；复用/合并 Batch 3–4B 已规划项）：`E1` `getData` 支持 `storeKey:'r5-batch5'`（优先 `window.SRM_R5_BATCH5_DEMO`，回退 4B/4A/2B/2A）。`E2`（P0）**日期范围筛选字段** `type:'daterange'`（两个 `<input type="date">` + 分隔符 `-`，`fromName`/`toName`，本地范围匹配；`data-r5a-field="<name>"` 含 `[data-r5a-date-from]`/`[data-r5a-date-to]`）。`E3`（P0）**禁用空选项 select**：`options:[]` + `disabled:true` + `emptyOptionLabel:'暂无可选项'`（D-17；变更状态）。`E4`（P0）**可编辑明细子表 `field.type:'lineItems'`**（可编辑表内核，复用 4B `scoreTable` 思路）：`{name:'lines', columns:[...], addLabel:'添加明细', totalLabel:'预算合计', totalKey:'budgetTotal', totalTemplate:'预算合计: {total}（DEMO）', addAction:'add-line', removeAction:'remove-line', autoIndex:true, formula:'qty*price', computedColumn:'budgetAmount', readonlyColumns:['allocated'], minRows:0, maxRows:10, refs:['materials','units','factories','categories']}` → 添加/删除行、序号重排、只读计算列、合计 `aria-live`、行校验。`E5`（P0）**详情多区块**（4A E2/E3）：`detail.blocks` 支持 `fields` / `table`（columns/rowsKey/emptyText/innerScroll）/ `timeline`；含 10 列子表内横向滚动。`E6`（P1）**更多菜单状态写入确认**：`moreMenu` 项对象 `{key,label,tone,confirm:{title,desc,okLabel},op?}`；`op:{kind:'status', field:'bizStatus', labelField:'bizStatusLabel', to:'closed'|'cancelled', label:'已关闭'|'已取消'}` → 确认后仅本地 DEMO 改状态 + Toast；无 `op`（变更）仅 Toast；已是目标状态仅提示（与 4A `statusOp` 合并实现）。`E7`（P1）`tagMaps` 三组（reqTypeMap / approvalMap / bizMap）+ `detailTagMaps`；`DataTable` 12 列 + `tableMinWidth` ~1500 + sticky 操作列。`E8`（P2）`create.container:'drawer'` + `width:1120`（4A/2B 已支持 container/width）。
- **本页 hooks**：根 `[data-r5a-page="procurement-req"]`；筛选 `form[data-r5a-filter="procurement-req"]`（`name="reqNo"|"reqTitle"|"reqType"|"approvalStatus"|"bizStatus"|"changeStatus"`；日期范围 `[data-r5a-date-from]`/`[data-r5a-date-to]`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="procurement-req"]`/`[data-r5a-tbody="procurement-req"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="procurement-req"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"|"edit"|"more"][data-row-id]`；更多 `#r5a-more-menu[data-r5a-more-menu="procurement-req"]` 项 `[data-r5a-more-action="change"|"close"|"cancel"]`；详情 `#req-drawer[data-r5a-drawer="procurement-req"]`（块 `[data-r5a-detail-block="fields|table|timeline"]`、时间线 `[data-r5a-timeline="approvalHistory"]`）；新增 `[data-r5a-action="open-create"]` → `#req-modal`（Drawer 1120）/`#req-form`（字段 `#req-f-reqTitle|reqType|reqDate|expectedDate|reqDesc`；明细 `[data-r5a-line-items="lines"]`、行 `[data-r5a-line-row]`、`[data-r5a-line-add]`、`[data-r5a-line-remove]`、`[data-r5a-line-total]`）；提示 `#req-note-modal`；确认 `#r5a-confirm-modal`。配置：`pageKey:'procurement-req', prefix:'req', storeKey:'r5-batch5', breadcrumb:['采购需求','需求申请'], perm:'prc:req:list', filter, columns[12], tagMaps:{reqTypeMap, approvalMap, bizMap}, pagination:{pageSize:10, pageSizes:[10]}, rowActions:['detail','edit','more'], moreMenu:[...], create:{container:'drawer', modalId:'req-modal', width:1120, fields[5], lineItems:true}, detail:{drawerId:'req-drawer', width:760, blocks[3]}, noteDialogs:['edit'], demoDataKey:'procurement-req'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 12 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，`tableMinWidth` ~1500）；1024×900 筛选两列 + 容器横向滚动；390×844 筛选单列（日期范围两输入上下/并列）、表格仅 `.table-scroll` 容器横向滚动、Drawer 全宽（需求明细表容器滚动）、新增 Drawer 全宽（明细表容器滚动）、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+颜色、日期范围两输入各有 label、禁用 select `disabled`/`aria-disabled` + title、可编辑明细表 `table` 语义 + 行输入 `aria-label`（如「第 N 行 需求数量」）+ 合计 `aria-live`、详情 Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、确认 `role="alertdialog"` 默认焦点取消、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗/抽屉脚注「结构/字段已采集（VERIFIED 文本）；数据态部分来自截图观察；提交/变更/关闭/取消/计算规则未验证（UNVERIFIED）」；单号/标题/人员/物料/金额全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：变更状态词表（0 项）；预算金额/预算合计计算公式与小数/取整规则；需求明细「至少 1 行」与数量/单价上下限、预算单价是否可空；新增提交校验/成功失败/跳转；编辑表单与回填；变更/关闭/取消的确认方式、条件与结果；查询/日期范围/分页交互；Loading/Empty/Error 旧表现；需求部门/申请人为空的原因；其他角色权限；真实数据值。待 owner 确认（不阻塞）：新增采购需求用宽 Drawer 1120px（D-16 例外）或独立子页；预算合计/预算金额 DEMO 计算公式与行内「删除」文案；更多「变更」仅 Toast、「关闭/取消」仅本地 DEMO 业务状态变化；变更状态筛选禁用（D-17）；12 列 sticky 操作列 + 容器滚动。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 采购需求 > 需求申请；`/procurement/req`；`prc:req:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-procurement-req`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | H1「采购需求」+ 副标题 + 主按钮「+ 新增采购需求」；面包屑 | 页头/标题 | `.page-head` H1 + 说明 +「新增采购需求」+ DEMO 徽标；面包屑「采购需求 / 需求申请」 | 视图切换同步 | 保留原页头结构 + DEMO 标注 | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：需求单号 / 需求标题 | 文本筛选 | `input[name="reqNo"]`、`input[name="reqTitle"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：需求类型(5)/审批状态(5)/业务状态(7) | 枚举筛选 | 3 个 select（全部 + 原样选项） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-05` | 筛选：变更状态（0 项） | 空选项字段 | `select[name="changeStatus"]` 禁用 + 「暂无可选项」 | 不可选；随重置保持 | 按 D-17 保留字段禁用并提示 | 覆盖（保留） | 字段 `VERIFIED` / 选项 0 项 |
| `F-06` | 筛选：需求日期（开始日期 - 结束日期） | 日期范围筛选 | `daterange`：`reqDateFrom` + `reqDateTo` | 本地按需求日期闭区间过滤；可只填一端（DEMO 约定） | 保留两输入 + 分隔符；对齐网格（UX-02） | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-07` | 「查询」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 保留（原页本就「查询」） | 覆盖 | `VERIFIED` |
| `F-08` | 「+ 新增采购需求」→ 弹窗 5 字段 | 创建需求 | `#req-modal`（宽 Drawer 1120px，2 组 5 字段）+ 明细子表 | 3 必填 + 错误摘要；确定仅示例 Toast | 保留字段/必填/默认；宽 Drawer + 分组（UX-05） | 覆盖 5/5 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-09` | 需求明细子表 12 列 + 预算合计 + 添加明细/删除 | 需求明细录入 | `type:'lineItems'` 12 列（物料/单位/工厂/品类 select；数量/单价 number；预算金额/已分配只读；删除）+ 添加/删除/重排 + 预算合计 | 计算联动（DEMO 公式）；行校验 ≥0；12 列容器滚动 | 保留 12 列/按钮/合计；补齐计算与可达性 | 覆盖 12/12 列 | 列清单 `VERIFIED` / 计算 `UNVERIFIED` |
| `F-10` | 表格 12 列 | 列表展示 | `.data-table[data-r5a-table="procurement-req"]` 12 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；12 列可达 | 保留列/顺序；修复 5 列不可见（UX-01） | 覆盖 12/12 | `VERIFIED` 列清单 |
| `F-11` | 需求类型 Tag（常规 蓝） | 类型展示 | 分类 Tag：常规 info / 紧急 warning / 项目 info / 备件 neutral / 服务 neutral | 按 DEMO 渲染 | 保留观察色；其余候选 | 覆盖 | `VERIFIED`（观察 常规） |
| `F-12` | 审批状态/业务状态/变更状态 | 状态展示 | 审批 5 态 Tag；业务 7 态 Tag；变更状态文本 `-` | 按 DEMO 渲染；文字+颜色 | 保留 5+7 词表；D-10 配色（列表配色观察部分） | 覆盖 | 词表 `VERIFIED` / 配色部分 `UNVERIFIED` |
| `F-13` | 行内「详情」→ 详情 Drawer 17 字段 + 需求明细 10 列 + 审批历史 | 只读详情 | `#req-drawer`（760px，3 区块：fields 17 + table 10 列 + timeline） | 点击「详情」打开；Esc/遮罩/X 关闭返回焦点；空审批历史「暂无审批记录」 | 保留字段/子表/时间线；子表容器滚动（UX-04） | 覆盖 17 字段 + 10 列 + 时间线 | `VERIFIED` 结构（行标注 PARTIAL） |
| `F-14` | 行内「编辑」 | 行编辑（未采集） | `.link-btn` 编辑 → `#req-note-modal` 只读提示 | 仅提示未采集，不写入 | 保留入口 + 安全占位 | 覆盖（安全占位） | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-15` | 行内「更多▾」→ 变更/关闭/取消 | 写入/状态动作（未点击） | `[data-r5a-row-action="more"]` → `#r5a-more-menu` 三项 → 各自 `#r5a-confirm-modal`（默认焦点取消） | 变更仅 Toast；关闭/取消仅本地 DEMO 业务状态变化 + Toast；不真实写入 | 保留三项/顺序 + 区分文案/确认（UX-06） | 覆盖 3/3 | 菜单项 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-16` | 分页（共 41 条/10条/页/5 页/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；筛选回页 1 | 保留含每页条数下拉与前往页 | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-17` | 权限 `prc:req:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-18` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-19` | 顶部多页签「需求申请」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch5/procurement-req-1440x1000.png` | `#view-procurement-req` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch5/procurement-req-390x844.png` | `#view-procurement-req` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 空态示例（state-empty） | 1440×1000 | `design/pages/screenshots/r5-batch5/procurement-req-empty-1440x1000.png` | `#view-procurement-req` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 详情 Drawer（17 字段 + 10 列需求明细 + 审批历史空态） | 1440×1000 | `design/pages/screenshots/r5-batch5/procurement-req-detail-1440x1000.png` | `#view-procurement-req` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 更多菜单（变更/关闭/取消） | 1440×1000 | `design/pages/screenshots/r5-batch5/procurement-req-more-menu-1440x1000.png` | `#view-procurement-req` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 新增采购需求 Drawer（1120px，5 字段 + 12 列明细子表） | 1440×1000 | `design/pages/screenshots/r5-batch5/procurement-req-add-drawer-1440x1000.png` | `#view-procurement-req` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 5A 五页验收 **357/357 PASS**（每视口 119 项：1440×1000 / 1024×900 / 390×844；其中 procurement-req 31、procurement-pool 22、procurement-po 23、sourcing-project 22、sourcing-org 21）；同轮回归 **210/210 PASS**（每视口 70 项：Batch 4B 5 页 + Batch 4A 5 页 + Batch 3 7 页 + Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + Batch 1 首页/消息（含 `#confirm-modal` 隔离）+ foundation/design-demo + 剩余真实占位（sourcing-method））。三视口无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选（含日期范围/禁用项）/列可达/行操作/明细子表/详情或 Tab/校验/确认/刷新/错误态/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅 Toast 或本地 DEMO 状态；三视口无溢出 | 7 字段筛选（需求单号/标题/类型 5/审批状态 5/业务状态 7 原样；**变更状态下拉 options:[] + disabled +「暂无可选项」** D-17；需求日期 `daterange` 两 date 输入 + 分隔符，闭区间过滤）；12 列全可达（容器滚动 + sticky 操作列）；12 条 DEMO 10/页 2 页；三组 Tag（需求类型 5 / 审批 5 / 业务 7）；行内 详情/编辑/更多（无更多折叠）；**更多菜单 变更(warning)/关闭(danger)/取消(danger)**：变更确认「发起需求变更（演示）」仅 Toast 不改数据；关闭/取消确认（focus 取消）后仅本地 DEMO bizStatus→已关闭/已取消 + Toast，已关闭/已取消行再点仅提示；编辑只读提示；**详情 Drawer 760px 3 区块**：17 字段（含三组 Tag、需求说明/审批意见整行）、需求明细 10 列（容器滚动，2 行）、审批历史空态「暂无审批记录」；**新增采购需求 Drawer 1120px**：5 字段（*需求标题/*需求类型 默认 常规/*需求日期 默认示例日期/期望到货/需求说明）+ **12 列 lineItems**（序号自动/物料·单位·工厂·品类 select/规格/数量/日期/预算单价/预算金额只读公式 qty*price/已分配只读 0/删除），默认 1 行、预算合计 `预算合计: 0.00（DEMO）` aria-live，改数量/单价实时重算（2×10.5→21.00），添加/删除行后序号重排至空态「暂无明细行（DEMO）」，负数报「应不小于 0」并聚焦，3 必填（默认值满足后空提交仅报 reqTitle），有效提交仅关闭 + Toast；筛选日期 12-18→6 条、类型 urgent→2、审批 pending→3、业务 toSource→6。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：变更状态禁用暂无可选项、dateRange 闭区间、12 列全可达、更多 3 项确认与本地状态、详情 17 字段/10 列/空历史、12 列子表实时合计/增删重排/行校验 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1「采购需求」/主按钮「新增采购需求」/`data-perm="prc:req:list"`/`.page-head`；7 字段筛选（需求单号/标题/类型 5/审批 5/业务 7/变更状态 0 项禁用「暂无可选项」/需求日期 daterange 双输入）+ 查询/重置/No-result；12 列全部可达（容器滚动 + sticky 操作列）、三组 Tag、12 条 DEMO 10/页 2 页；行内详情/编辑（只读提示）/更多（变更/关闭/取消，确认默认焦点取消；变更仅 Toast，关闭/取消仅本地 DEMO 状态）；详情 760px 3 区块 17 字段 + 10 列需求明细 + 审批历史空态「暂无审批记录」、无输入；新增 1120px Drawer 5 字段 + 12 列明细子表（3 必填、默认 1 行、添加/删除重排、预算金额/合计实时计算且标 DEMO/UNVERIFIED）；错误摘要/`aria-invalid`/首错聚焦、合法提交仅关闭 + Toast 不写列表，取消/Esc/遮罩/焦点返回正常 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 筛选、列、字段、枚举与 §9.1–§9.5 一致；`data-perm` 仅保留元数据、不隐藏入口（D-14）；变更状态按 D-17 保留但不加可选项；变更/关闭/取消区分并提供确认；未验证业务流程保持 `UNVERIFIED`，未冒充真实提交或审批 |
| 交互与可访问性 | `PASS` | D-01 查询/重置、Enter/No-result、分页/页码/`aria-current`；Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁；必填、行校验、错误摘要、首错聚焦；确认默认焦点「取消」且关闭复位；独立 `#r5a-confirm-modal` 与消息页 `#confirm-modal`、用户页互不串文案；键盘 focus-visible、计数/合计 `aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；12 列仅容器滚动、末列可达；1120px Drawer / 760px 详情 Drawer 在桌面按设定宽度、390 全宽，打开时无页面溢出；Logo 170×24；本地 97 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 基线与 R5 Batch 5A 设计；本页 §9.6 的 6 张 `r5-batch5/procurement-req-*.png` 均存在且为 DEMO；`r5-batch5` 共 26 张截图完整、无新增/覆盖；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实需求单号/标题/物料/供应商/人员/金额；全部为中性示例并标 DEMO；data 模块 IIFE 深度冻结、`demo:true`；无 fetch/XHR/WebSocket/localStorage/sessionStorage/Cookie/innerHTML/eval；无外部 URL/CDN/字体/库；合法提交与状态动作均不真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 141/141 通过（主套件 129 + 专项补充 12，三视口）；Batch 5A 五页独立验收 724/724 通过（浏览器 718 项：1440×1000 240、1024×900 239、390×844 239；静态审计 6/6），0 失败；同轮回归 135/135、确认模态隔离 15/15 通过（含 Batch 4B/4A/3/2A/2B/2.1、消息、design-demo 与剩余真实占位）；Python Playwright + Edge headless，2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 未发现功能、安全、可访问性或响应式缺陷；非阻断文案偏差：§9.4.3 约定合法提交 Toast 为「不提交真实需求」，实现使用公共引擎「静态演示，不提交真实数据」，安全语义一致，建议后续统一文案 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/详情结构/新增弹窗/更多菜单；数据态部分截图；交互 `UNVERIFIED`） | 见 §9.1；详情行标注 PARTIAL |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/procurement-req.js` + `prototype/data/r5-batch5/procurement-req-demo.js` + 共享 `r5-list-engine.js`（Batch 5A E1–E14 扩展）/ `r5-batch5.css`；自测 357/357 PASS（见 §9.7）；独立 QA 724/724 通过（本页 141/141），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（交互 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实查询/分页/审批/权限、变更/关闭/取消流程、预算公式与取整、数量上下限、编辑回填、提交结果及真实数据等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | — |
