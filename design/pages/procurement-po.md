# 页面级交付记录 · `procurement-po`（采购需求 / 采购订单）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 5A（采购需求 + 战略寻源第一批）· 记录人：Designer（2026-12-24）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写）**；原型实现为本地静态 DEMO，新 UI 与交互仍为 `PROPOSED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `procurement-po` / 采购订单 |
| 所属模块 / 原菜单 | 采购需求 / 采购需求 > 采购订单（MENU_TREE 排序 3） |
| 原路由 / 组件 / 权限标识 | `/procurement/po` · `procurement/po/index` · `prc:po:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「采购需求 > 采购订单」→ `data-view="procurement-po"` / `#view-procurement-po` / `data-page-key="procurement-po"`；导航 leaf id `procurement-po` 的 `data-view-target` 由 `real-placeholder` 映射为 `procurement-po`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | **扁平只读列表 + 新增订单**（无卡片包裹、无 H1 页头、**无分页器**；4 字段筛选 + 扁平条内「查询/重置/新增订单」按钮 + **9 列** + 默认 0 行空态「暂无数据」+ 空态主操作「新增订单」）+ 新增采购订单（宽 Drawer 960px，D-16 含 1 内嵌 9 列表的例外候选：7 字段 + 9 列明细子表 + 增加明细/移除 + 合计候选）；**无详情/无编辑/无删除证据（不添加）** |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（PROTOTYPED，2026-12-24）；QA（独立验收，2026-12-24） / `QA_PASSED`（本地静态 DEMO，PASS；§9.8/§9.9 已填写） |
| 当前证据等级 | 原系统 4 字段筛选（业务状态 8/审批状态 5 已采集）、按钮 查询/重置/新增订单、9 列、**首屏 0 行**、空态「暂无数据」、无分页器、新增采购订单弹窗 7 字段 + 9 列明细表 + 移除/增加明细/取消/保存 `VERIFIED`（仅打开/取消）；**数据态与行内动作 0 行（§7 明示不可见）；保存/移除/增加明细交互与合计规则、查询交互、其他角色权限 `UNVERIFIED`**；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7 更新；QA 独立验收与 §9.0/§9.8/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 采购需求表·采购订单行、§3 新增采购订单、§3c 业务状态/审批状态选项；`raw/pages/procurement-po-ex.txt`、`raw/v2/add-procurement-po.txt`、`raw/v2/opts-procurement-po.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/procurement-po.png`（列表：**扁平布局**——无 H1/无白卡；筛选条平铺 + 表格平铺；0 行空态「暂无数据」；无分页器）、`add-procurement-po.png`（新增采购订单弹窗，约 960px：7 字段 + 9 列明细表 + 增加明细 + 取消/保存）；截图无数据行，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「采购订单」；面包屑「采购需求>采购订单」；**列表无 H1 页头、无卡片容器**（筛选条与表格直接位于页面背景，全宽）；筛选两行：订单号[input]、标题[input]、业务状态[select ph=全部；选项 草稿/审批中/已发布/已确认/部分发货/已完成/已关闭/已取消]、审批状态[select ph=全部；选项 未提交/审批中/已通过/已驳回/已撤回]；第二行扁平按钮「查询」（蓝主按钮）「重置」「新增订单」（蓝主按钮，位于筛选条内）；表格 **9 列**：订单号、订单标题、订单日期、业务状态、总金额、币种、供应商数、确认时间、操作（1440 下 9 列全部可见）；首屏 **0 行**；表体居中空态「暂无数据」；**无分页器**（`pager:""`，无共 N 条/每页条数/前往页）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 新增采购订单弹窗（仅打开后取消） | 标题「新增采购订单」，约 960px：7 字段：`*订单标题`[input]、`*订单日期`[date，截图默认 2026-12-22]、期望交付[date]、币种[input，默认 CNY]、付款条件[input]、交货条件[input]、备注[input（单行，非 textarea）]；**明细表 9 列**：供应商[select ph=请选择]、物料名称[input]、规格[input]、单位[input]、数量[number 步进器，默认 1.000]、未税单价[number 步进器，默认 0.0000]、税率[number 步进器，默认 0.13]、交期[date]、操作[移除（红）]；表下左侧「增加明细」按钮；底部「取消」「保存」；首行占位（请选择）（`raw/v2/add-procurement-po.txt`；`VERIFIED` 结构/默认值/按钮；保存/增加明细/移除行为与合计计算 `UNVERIFIED`） |
| 证据差异与限制 | 数据态不可见（0 行，§7 列 0 数据页）：数据行样式与行内操作（操作列按钮/详情/编辑/删除）`UNVERIFIED`，**无详情证据 → 不编造详情/编辑/删除**；无分页器（按证据不添加）；列表无 H1（沿用扁平布局 + 最小页头设计补充）；新增弹窗截图右侧「操作」列被裁切（仅见「移」字，`移除` 按钮按 §3 字段保留）；税额/总金额计算与「税率」取值（0.13 小数形态）规则未采集 → DEMO 候选；`raw` filters 末项 `"[]"` 为残留（按 4 个有效筛选）；查询交互、Loading/No-result/Error、其他角色权限未采集；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 采购需求 > 采购订单；`/procurement/po`；`prc:po:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「采购订单」；面包屑「采购需求>采购订单」；列表无 H1 页头 | 页面加载 | 截图 | `VERIFIED` |
| `F-03` | 筛选：订单号 / 标题 | 两个文本输入（订单号[input]、标题[input]） | 筛选条 | `procurement-po-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：业务状态 | 下拉 ph=全部；选项 草稿/审批中/已发布/已确认/部分发货/已完成/已关闭/已取消（8 项） | 筛选条 | `opts-procurement-po.txt` | `VERIFIED` 选项 |
| `F-05` | 筛选：审批状态 | 下拉 ph=全部；选项 未提交/审批中/已通过/已驳回/已撤回（5 项） | 筛选条 | `opts-procurement-po.txt` | `VERIFIED` 选项 |
| `F-06` | 扁平按钮组 | 「查询」「重置」「新增订单」三按钮位于筛选条第二行（新增订单为蓝色主按钮） | 筛选条 | 截图；`procurement-po-ex.txt` | `VERIFIED`（按钮/位置）/ 结果 `UNVERIFIED` |
| `F-07` | 表格列 | 9 列：订单号、订单标题、订单日期、业务状态、总金额、币种、供应商数、确认时间、操作（1440 全显） | 主内容区 | `procurement-po-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-08` | 空态「暂无数据」 | 0 行时表体居中显示「暂无数据」 | 表格区域 | 截图；`procurement-po-ex.txt` | `VERIFIED`（文案/位置） |
| `F-09` | 无分页器 | 截图与提取均无分页器/共 N 条/每页条数/前往页 | — | 截图；`procurement-po-ex.txt`（pager:""） | `VERIFIED`（无分页；保持不硬加） |
| `F-10` | 数据态 + 行内操作 | 操作列存在；数据态行样式与行内动作（详情/编辑/删除等）均未采集 | 操作列/表格区 | §7；清单 cols | `UNVERIFIED`（不编造） |
| `F-11` | 新增采购订单入口 + 弹窗 | 「新增订单」→ 弹窗标题「新增采购订单」；7 字段（2 必填：订单标题/订单日期；币种默认 CNY；备注为 input）+ 取消/保存；仅打开/取消 | 筛选条按钮 | `add-procurement-po.png`；§3 | `VERIFIED` 结构 / 保存 `UNVERIFIED` |
| `F-12` | 明细子表 | 9 列：供应商/物料名称/规格/单位/数量/未税单价/税率/交期/操作；默认 1 空行（请选择；数量 1.000、未税单价 0.0000、税率 0.13）；「增加明细」；行内「移除」；仅打开/取消 | 弹窗内 | `add-procurement-po.png`；`add-procurement-po.txt` | `VERIFIED` 结构/默认值 / 交互 `UNVERIFIED` |
| `F-13` | 权限/可见性 | `prc:po:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 状态/空态/错误 | 已观察空态；未观察 Loading/No-result/Error | — | 截图；§7 | 空态 `VERIFIED` / 其余 `UNVERIFIED`（设计补充） |
| `F-15` | 全局 Shell | 顶部多页签「采购订单」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 扁平布局/层级 | 本页无 H1 页头、无卡片容器：筛选条与表格直接铺在页面背景；「新增订单」主按钮夹在筛选条第二行（与「查询」同为蓝色主按钮，主次并列），页面与同模块其他页（白卡 + 页头 + 分页）视觉不一致 | 中 | 截图（对比 `procurement-req.png`） | **保留扁平布局**（无卡片包裹、全宽筛选条与表格、无分页器）；补最小 `.page-head`（H1「采购订单」+ 说明 + DEMO 徽标，无页头主按钮）；筛选条按钮组保留「查询」「重置」「新增订单」但明确层级：新增订单为 `.btn-primary`（独立置于按钮组末/右，与查询间加分隔间距），查询为主查询按钮、重置为次级（三按钮共存但不再双主色抢焦点） |
| `UX-02` | 空态无引导 | 空态仅为表体纯文字「暂无数据」，无说明与行动引导（新增订单在筛选条内，空态处无入口） | 中 | 截图 | 结构化空态：图标 +「暂无数据」原文 + 说明「暂无采购订单，可点击下方按钮新增订单（DEMO 演示）」+ 主按钮「新增订单」（与筛选条按钮打开同一弹窗）；保留原文案 |
| `UX-03` | 数据态缺失（证据限制） | 0 行数据态不可见（§7 列 0 数据页）：业务状态标签配色、总金额/币种/供应商数格式、操作列动作均未采集 | —（证据缺口） | §7；截图 | 默认保持 0 行空态（对齐证据）；提供 DEMO-ONLY 示例行切换展示 9 列（业务状态 Tag、金额右对齐、确认时间等）；操作列示例行仅 `—` 占位；不编造详情/编辑/删除按钮 |
| `UX-04` | 新增弹窗（宽表溢出） | 约 960px 弹窗内 9 列明细表右侧「操作」列被裁切（仅见「移」字）；数量/未税单价/税率用步进器且小数位默认值（1.000/0.0000/0.13）未说明精度；税率 0.13 小数形态与「13%」认知差异；无合计/错误摘要证据 | 中 | `add-procurement-po.png`；`add-procurement-po.txt` | 宽 Drawer 960px（D-16 含 1 内嵌表的例外候选待 owner 确认；备选 宽 Modal 880px + 子表容器横向滚动）+ 2 组（订单信息 / 明细）；9 列子表在弹窗宽度内完整可达（不裁切，窄屏容器滚动）；数量/未税单价/税率加列头说明与步进精度提示；**新增 DEMO 候选「未税合计」**（Σ 数量×未税单价，标注「DEMO 候选，UNVERIFIED」）；错误摘要 + 首错聚焦 |
| `UX-05` | 无分页器 | 0 行时无分页器；数据量增长后是否分页未采集 | 低 | 截图；`procurement-po-ex.txt` | 按证据不添加分页器；示例行开启时在轻量工具行显示「共 12 条（DEMO）」；不硬加「共 0 条/前往页」 |
| `UX-06` | 状态覆盖 | 未观察 Loading/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（含 Batch 3–4B 已规划的扁平布局/空态切换/可编辑子表/空操作占位等扩展），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="procurement-po" id="view-procurement-po" data-page-key="procurement-po" data-demo-view="true" hidden>`；面包屑「采购需求 / 采购订单」；`data-perm="prc:po:list"` 只作元数据（D-14）。
- **最小 `.page-head`**（原列表无 H1，为设计补充）：Eyebrow `PROCUREMENT · PURCHASE ORDERS`、H1「采购订单」、说明「采购订单查询与新建（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）」、`DEMO 演示数据` 徽标；**无页头主按钮**（新增订单在扁平筛选条内 + 空态主操作）。
- **扁平布局（保留原页独特形态）**：`layout:'flat'`——筛选条不包白卡、全宽直铺（2 行：行 1 四字段；行 2 按钮组「查询」「重置」「新增订单」）；其下为全宽表格（`.table-scroll` 容器负责横向滚动，无卡片包裹）；**无分页器**。
### 9.4.2 筛选、9 列表格与空态
- 筛选 4 字段（顺序对齐截图）：`[name="orderNo"]` input（label「订单号」）、`[name="orderTitle"]` input（label「标题」）、`[name="bizStatus"]` select（全部 + 8 项原样：草稿/审批中/已发布/已确认/部分发货/已完成/已关闭/已取消）、`[name="approvalStatus"]` select（全部 + 5 项原样：未提交/审批中/已通过/已驳回/已撤回）；扁平按钮组：`[data-r5a-action="query"]`「查询」（主查询）、`[data-r5a-action="reset"]`「重置」（次级）、`[data-r5a-action="open-create"]`「新增订单」（`.btn-primary`，位于按钮组最右，与查询间间距分隔）；查询/重置本地过滤回第 1 页；Enter 提交。
- 9 列全保留、顺序不变：订单号（等宽 mono 主文本，如 `DEMO_PO_0001`）、订单标题（弹性截断 + `title`）、订单日期（等宽 `YYYY-MM-DD`）、业务状态（Tag：草稿 neutral / 审批中 info / 已发布 info / 已确认 info / 部分发货 info / 已完成 success / 已关闭 neutral / 已取消 danger；候选配色，原数据态未观察）、总金额（等宽右对齐，如 `12,500.00`）、币种（文本，如 `CNY`）、供应商数（数字居中/右对齐）、确认时间（等宽，空 `-`）、操作（`.is-actions` 右对齐；**数据态行内动作未采集 → 示例行渲染 `—`** + `title="数据态操作未采集（UNVERIFIED）"`，不添加详情/编辑/删除）。
- **默认 0 行空态**（对齐截图/清单/§7）：`startEmpty:true`；表头 9 列保留可见；表体区结构化空态：图标 + `H3`「暂无数据」+ 说明「暂无采购订单，可点击下方按钮新增订单（DEMO 演示）」+ 主按钮「新增订单」（`[data-r5a-action="open-create"]`）；**无分页器/无计数页脚**（按证据不添加分页；示例行开启时在轻量工具行显示「共 12 条（DEMO）」`aria-live`）。
- **DEMO 切换（候选，待 owner 确认）**：轻量工具行 `[data-r5a-action="toggle-demo-rows"]`「查看示例行（DEMO）」/「返回空态（DEMO）」在空态与 12 条中性示例行间切换（`DEMO_PO_0001…12`、`示例订单 01…12`、订单日期 `2026-12-20`、业务状态 覆盖 8 态（草稿×2/审批中×2/已发布×1/已确认×1/部分发货×1/已完成×2/已关闭×1/已取消×2）、总金额 `12,500.00`/`3,280.00` 等、币种 `CNY`、供应商数 `1–3`、确认时间示例或 `-`；2 页? 无分页器 → 12 条单页展示并标 DEMO）；仅本地状态、不写入；默认始终为空态；示例行操作列仅 `—`。
- 状态：Loading 骨架 / Empty（定制「暂无数据」）/ No-result（筛选无匹配，含重置）/ Error+重试示例。
### 9.4.3 新增采购订单（宽 Drawer 960px，7 字段 + 9 列可编辑明细子表）
- `#po-modal.drawer.r5a-create-drawer[role="dialog"][aria-modal="true"][aria-labelledby="po-modal-title"][hidden]`，右侧宽 Drawer `min(960px,100vw)`（含 1 内嵌 9 列表，D-16 例外候选待 owner 确认；备选 宽 Modal 880px + 子表容器横向滚动），body 内滚动；表单 `#po-form[data-r5a-form="procurement-po"]`，2 组：**订单信息**（4 列网格 → 1024 两列 → 390 单列）：`*订单标题`（input）、`*订单日期`（type=date，DEMO 默认当天示例日期 `2026-12-24`；原截图默认 2026-12-22）、期望交付（type=date，可空）、币种（input，默认 `CNY`）、付款条件（input）、交货条件（input）、备注（input 单行，保留 input 类型）；**采购明细**：可编辑子表 `field.type:'lineItems'`，9 列：供应商（select，ph=请选择；DEMO 示例供应商 A/B/C）、物料名称（input）、规格（input）、单位（input）、数量（number，min=0，step=0.001，默认 `1.000`；帮助/列头提示「三位小数步进示例」）、未税单价（number，min=0，step=0.0001，默认 `0.0000`）、税率（number，min=0，max=1，step=0.01，默认 `0.13`；列头 `title`「小数形态示例：0.13 表示 13%（DEMO 约定）」）、交期（type=date）、操作（行内「移除」`.link-btn--danger`，`aria-label="移除第 N 行"`）；表下左侧「增加明细」按钮（`data-r5a-action="add-line"`）+ 右侧**「未税合计（DEMO）：0.00」**（`[data-r5a-line-total]` `aria-live`；**新增设计候选，原弹窗未采集合计字段，标 DEMO/UNVERIFIED**）；底部「取消」「保存」。
- 子表交互：默认 1 空行（供应商「请选择」，数量 1.000、未税单价 0.0000、税率 0.13）；「增加明细」新增一行（DEMO 上限 10 行提示）；「移除」删除该行（仅剩 1 行时允许移除至 0 行并显示「暂无明细行（DEMO）」，是否至少 1 行为真实规则 `UNVERIFIED`，不强制）；数量/单价变更实时重算未税合计（DEMO 公式：Σ(数量 × 未税单价)，四舍五入 2 位；**真实公式/税额/含税合计未采集，不展示税额与含税合计**）。
- 校验与提交：2 项必填（订单标题/订单日期）；数量/未税单价/税率范围（≥0；税率 0–1）为通用示例校验（真实规则 `UNVERIFIED`）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 保存（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不保存订单」。
### 9.4.4 数据 Schema 与共享引擎扩展（供 Prototyper）
```js
// prototype/data/r5-batch5/procurement-po-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH5_DEMO['procurement-po']）
window.SRM_R5_BATCH5_DEMO = window.SRM_R5_BATCH5_DEMO || {};
window.SRM_R5_BATCH5_DEMO['procurement-po'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: { bizStatus: [ /* 8 项原样 */ ], approvalStatus: [ /* 5 项原样 */ ] },
  rows: [ { id: 1, orderNo: 'DEMO_PO_0001', orderTitle: '示例订单 01', orderDate: '2026-12-20', bizStatus: 'draft', bizStatusLabel: '草稿', totalAmount: '12,500.00', currency: 'CNY', supplierCount: 1, confirmTime: '-', demo: true } /* …12 条；覆盖 8 态；默认不显示 */ ],
  form: { suppliers: [ /* 示例供应商 A/B/C */ ], lineDefaults: { quantity: '1.000', unitPrice: '0.0000', taxRate: '0.13' } },
  detail: null, moreMenu: null
});
```
- **最小引擎扩展**（P0→P2；与 Batch 4B portal-change 的扁平布局合并）：`E1` `getData` 支持 `storeKey:'r5-batch5'`。`E2`（P0）**扁平布局 `layout:'flat'` 扩展**：筛选条不包 `.card`、`page-head` 无主操作、`pagination:null`（无分页器）；**扁平按钮组** `filter.buttons:['query','reset','create']`（「查询」「重置」「新增订单」渲染在筛选条第二行，新增订单 `.btn-primary` 置末）；`emptyState:{inTable:true, title:'暂无数据', desc, actionLabel:'新增订单', action:'open-create'}`；`demoRowsToggle:true`（轻量工具行计数）。`E3`（P0）**空操作占位** `emptyActionText:'—'`（`rowActions:[]`）。`E4`（P0）**可编辑明细子表 `field.type:'lineItems'`（订单版）**：`{name:'lines', columns:[供应商 select/物料名称 input/规格 input/单位 input/数量 number(min:0,step:0.001,value:'1.000')/未税单价 number(min:0,step:0.0001,value:'0.0000')/税率 number(min:0,max:1,step:0.01,value:'0.13')/交期 date/操作 remove], addLabel:'增加明细', totalLabel:'未税合计（DEMO）', totalKey:'untaxedTotal', totalTemplate:'未税合计（DEMO）：{total}', formula:'qty*price', minRows:0, maxRows:10, emptyText:'暂无明细行（DEMO）'}`（与 `procurement-req` 的 `lineItems` 共用同一可编辑表内核，列配置不同）。`E5`（P1）`tagMaps`（bizStatusMap 8 态、approvalMap 5 态）；`create.container:'drawer'` + `width:960`；`filter.buttons` 内 `create` 与页头/空态 `open-create` 共用同一容器。
- **本页 hooks**：根 `[data-r5a-page="procurement-po"]`；筛选 `form[data-r5a-filter="procurement-po"]`（`name="orderNo"|"orderTitle"|"bizStatus"|"approvalStatus"`；按钮 `[data-r5a-action="query"]`/`[data-r5a-action="reset"]`/`[data-r5a-action="open-create"]`）；计数 `[data-r5a-count]`（仅示例行开启时有值）；DEMO 切换 `[data-r5a-action="toggle-demo-rows"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="procurement-po"]`/`[data-r5a-tbody="procurement-po"]`/`tr[data-row-id]`；空态 `[data-r5a-state="empty"]`（「暂无数据」+ `[data-r5a-action="open-create"]`）；**无 `[data-r5a-pagination]` 节点**；状态 `[data-r5a-state="loading|empty|no-result|error"]`；新增 `[data-r5a-action="open-create"]` → `#po-modal`（Drawer 960）/`#po-form`（字段 `#po-f-orderTitle|orderDate|expectedDate|currency|paymentTerm|deliveryTerm|remark`；明细 `[data-r5a-line-items="lines"]`、行 `[data-r5a-line-row]`、`[data-r5a-line-add]`、`[data-r5a-line-remove]`、`[data-r5a-line-total]`）；确认 `#r5a-confirm-modal`（本页无删除，仅共享）；**无 row-action 节点/无详情/无更多**。配置：`pageKey:'procurement-po', prefix:'po', storeKey:'r5-batch5', layout:'flat', breadcrumb:['采购需求','采购订单'], perm:'prc:po:list', filter:{fields[4], buttons:['query','reset','create']}, columns[9], tagMaps:{bizStatusMap, approvalMap}, pagination:null, startEmpty:true, emptyState:{inTable:true, title:'暂无数据', actionLabel:'新增订单', action:'open-create'}, demoRowsToggle:true, rowActions:[], emptyActionText:'—', moreMenu:null, create:{container:'drawer', modalId:'po-modal', width:960, fields[7], lineItems:true}, detail:null, demoDataKey:'procurement-po'`。
### 9.4.5 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 9 列全显（与截图一致）；1024×900 筛选条换行 + 9 列容器横向滚动（`tableMinWidth` ~1180）；390×844 筛选条单列堆叠、按钮组换行、表格仅 `.table-scroll` 容器横向滚动、空态自适应、新增 Drawer 全宽（明细 9 列容器横向滚动）、无分页器、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、空态 `role="status"`、Tag 文字+圆点+颜色、扁平筛选条 `role="search"`、可编辑明细表 `table` 语义 + 行输入 `aria-label`（如「第 N 行 数量」）+ 合计 `aria-live` + 移除按钮 `aria-label`、Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 「默认 0 行空态（对齐原页）」+ 切换按钮标「DEMO」+ 示例行开启时计数「共 12 条（DEMO）」+ 弹窗脚注「字段/明细列已采集（VERIFIED）；合计公式为 DEMO 候选、保存/交互未验证（UNVERIFIED）」；订单号/标题/金额/供应商全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.6 未验证 / 待确认（本页）
- `UNVERIFIED`：数据态表格行与操作列按钮（DEMO 仅 `—` 占位）；业务状态/审批状态 Tag 配色；总金额/币种/供应商数/确认时间格式；未税合计/税额/含税合计公式与税率取值（0.13 小数形态）；数量/未税单价/税率步进精度与校验；「增加明细」「移除」（是否至少保留 1 行）行为；保存校验/成功失败/跳转；查询交互；无分页器是否为定稿（按证据保留）；Loading/No-result/Error 旧表现；其他角色权限；真实数据值。待 owner 确认（不阻塞）：保留扁平布局 + 最小页头；新增采购订单用宽 Drawer 960px（D-16 例外）或宽 Modal 880 + 子表滚动；新增「未税合计（DEMO）」候选合计行；默认 0 行空态 + DEMO 示例行切换（12 条）；操作列 `—` 占位（无详情/编辑/删除）；无分页器。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 采购需求 > 采购订单；`/procurement/po`；`prc:po:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-procurement-po`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「采购订单」；面包屑「采购需求>采购订单」；无 H1 | 标题/面包屑 | `.page-head`（最小）H1「采购订单」+ 说明 + DEMO 徽标；面包屑「采购需求 / 采购订单」 | 视图切换同步 | 保留标题/面包屑 + 最小页头（设计补充，UX-01） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：订单号 / 标题 input | 文本筛选 | `input[name="orderNo"]`、`input[name="orderTitle"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：业务状态（8 项） | 枚举筛选 | `select[name="bizStatus"]`（全部 + 8 项原样） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-05` | 筛选：审批状态（5 项） | 枚举筛选 | `select[name="approvalStatus"]`（全部 + 5 项原样） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-06` | 扁平按钮组 查询/重置/新增订单 | 查询/重置/新建 | 扁平筛选条内 `[data-r5a-action="query" / "reset" / "open-create"]` | 查询/重置本地；新增订单打开 `#po-modal` | 保留三按钮与位置；新增订单层级明确（UX-01） | 覆盖 3/3 | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-07` | 表格 9 列（1440 全显） | 列表展示 | `.data-table[data-r5a-table="procurement-po"]` 9 列（全宽，无卡片包裹） | 空态保留表头；示例行 12 条可切换展示 | 保留列/顺序与全显 | 覆盖 9/9 | `VERIFIED` 列清单 |
| `F-08` | 空态「暂无数据」 | 空态引导 | `emptyState`（图标 +「暂无数据」+ 说明 + 主按钮「新增订单」） | 点击主按钮打开 `#po-modal` | 保留原文案 + 结构化空态（UX-02） | 覆盖 | `VERIFIED` 文案 / 行为 `UNVERIFIED` |
| `F-09` | 无分页器 | — | **不渲染分页器**（`pagination:null`）；示例行计数在轻量工具行 | 空态与示例行均无分页 | 保留「无分页」原样，不硬加（UX-05） | 覆盖（无遗漏） | `VERIFIED` |
| `F-10` | 数据态 + 操作列（未采集） | 数据行/行操作 | 示例行 + 操作列 `—` 占位 | 不添加详情/编辑/删除/更多 | 不编造未采集动作（UX-03） | 覆盖（占位） | `UNVERIFIED` |
| `F-11` | 「新增订单」→ 新增采购订单弹窗 7 字段 | 新建订单 | `#po-modal`（宽 Drawer 960px，2 组 7 字段）；字段/必填/默认/控件一一对应 | 2 必填 + 校验 + 错误摘要；保存仅示例 Toast | 保留字段/控件/默认；宽 Drawer + 分组（UX-04） | 覆盖 7/7 字段 | `VERIFIED` 结构 / 保存 `UNVERIFIED` |
| `F-12` | 明细子表 9 列 + 增加明细/移除 | 订单明细录入 | `type:'lineItems'` 9 列（供应商 select、物料名称/规格/单位 input、数量/未税单价/税率 number、交期 date、移除）+ 增加明细 + 未税合计（DEMO 候选） | 增删行；未税合计实时计算（DEMO 公式）；移除/增加仅本地演示 | 保留 9 列/按钮/默认值；补齐完整可达与合计候选 | 覆盖 9/9 列 | `VERIFIED` 结构 / 交互与公式 `UNVERIFIED` |
| `F-13` | 权限 `prc:po:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 已观察空态；未观察 Loading/No-result/Error | 状态 | 定制空态 + `.skeleton-table`/`.no-result`/`.state-error` | 只替换数据区 | 保留空态 + 设计补充 | 覆盖 | 空态 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-15` | 顶部多页签「采购订单」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面 · 0 行空态） | 1440×1000 | `design/pages/screenshots/r5-batch5/procurement-po-1440x1000.png` | `#view-procurement-po` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动 · 0 行空态） | 390×844 | `design/pages/screenshots/r5-batch5/procurement-po-390x844.png` | `#view-procurement-po` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · DEMO 示例行（12 条单页，无分页器） | 1440×1000 | `design/pages/screenshots/r5-batch5/procurement-po-sample-rows-1440x1000.png` | `#view-procurement-po` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 新增采购订单 Drawer（960px，7 字段 + 9 列明细子表） | 1440×1000 | `design/pages/screenshots/r5-batch5/procurement-po-add-drawer-1440x1000.png` | `#view-procurement-po` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 5A 五页验收 **357/357 PASS**（每视口 119 项：1440×1000 / 1024×900 / 390×844；其中 procurement-req 31、procurement-pool 22、procurement-po 23、sourcing-project 22、sourcing-org 21）；同轮回归 **210/210 PASS**（每视口 70 项：Batch 4B 5 页 + Batch 4A 5 页 + Batch 3 7 页 + Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + Batch 1 首页/消息（含 `#confirm-modal` 隔离）+ foundation/design-demo + 剩余真实占位（sourcing-method））。三视口无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选（含日期范围/禁用项）/列可达/行操作/明细子表/详情或 Tab/校验/确认/刷新/错误态/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅 Toast 或本地 DEMO 状态；三视口无溢出 | 扁平布局 `layout:'flat'`：无 `.card`、无 `[data-r5a-pagination]`/无 page-meta 页脚、最小页头无主操作；筛选 4 字段（订单号/标题/业务状态 8/审批状态 5 原样）+ **扁平按钮组三按钮 查询/重置/新增订单**（仅查询为查询提交，新增订单 `.btn-primary` 在末）；**默认 0 行空态**（9 表头保留 +「暂无数据」+ 说明 +「新增订单」CTA、共 0 条）；DEMO 切换 12 条单页全显（8 种业务状态，操作列仅 `—` 占位 title「数据态操作未采集（UNVERIFIED）」）；**新增采购订单 Drawer 960px**：7 字段（*订单标题/*订单日期 默认示例日期/期望交付/币种默认 CNY/付款条件/交货条件/单行 input 备注）+ **9 列 lineItems**（供应商 select/物料名称/规格/单位/数量 1.000/未税单价 0.0000/税率 0.13/交期/移除），默认 1 行，DEMO 候选「未税合计（DEMO）：0.00」实时 Σ qty×price（2×10→20.00），税率 >1 报错「不得大于 1」并聚焦，增加明细/移除/删至空「暂无明细行（DEMO）」，空提交仅报 orderTitle（日期默认满足），有效保存仅关闭 + Toast 不改列表；筛选 create 与空态 CTA 打开同一 Drawer；重进恢复空态。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：扁平无 card/无分页器/无 page-head 主操作、3 按钮组、默认空态 CTA、9 列全显、操作列 —、7 字段 + 9 列子表与未税合计（含缩窄后 9 列全显） |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/最小 `.page-head` H1「采购订单」/`data-perm="prc:po:list"`；扁平布局无卡片、无分页器节点；4 字段筛选（订单号/标题/业务状态 8/审批状态 5 原样）+ 第二行「查询/重置/新增订单」；9 列全显且容器滚动可达；默认 0 行空态（表头保留 +「暂无数据」+ 说明 +「新增订单」），DEMO 切换 12 条单页；操作列仅 `—` 占位；新增 960px Drawer 7 字段 + 9 列可编辑明细（默认 1 行、日期/CNY/数量/单价/税率默认值、增加/移除、未税合计实时计算且标 DEMO/UNVERIFIED）；必填/税率范围错误摘要与首错聚焦；合法保存仅关闭 + Toast，不写列表 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列、筛选、按钮顺序、扁平布局、空态 CTA 与 §9.1–§9.5 一致；`data-perm` 仅元数据、不隐藏入口（D-14）；业务状态 8 态、审批状态 5 态原样；操作列不编造未采集动作；保存与合计为 DEMO 安全占位并显式标 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | D-01 查询/重置、Enter/No-result；默认空态↔DEMO 12 行、重进恢复空态；Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁；必填与行校验、错误摘要、首错聚焦；确认类隔离无串文案；focus-visible、计数/合计 `aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；筛选条第二行按钮按设计换行，9 列仅在容器滚动；960px 新增 Drawer 在桌面按设定宽度、390 全宽，内部 9 列子表不撑破页面；Logo 170×24；本地 97 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 基线与 R5 Batch 5A 扁平布局设计；最小 H1 页头、筛选条、空态与 Drawer 样式一致；本页 4 张 `r5-batch5/procurement-po-*.png` 均存在且为 DEMO，26 张批次截图完整；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实订单号/供应商/物料/金额/人员；全部为中性示例并标 DEMO；data 模块 IIFE 深度冻结、`demo:true`；无 fetch/XHR/WebSocket/localStorage/sessionStorage/Cookie/innerHTML/eval；无外部 URL/CDN/字体/库；保存及合计不真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 93/93 通过（主套件 81 + 专项补充 12，三视口）；Batch 5A 五页独立验收 724/724 通过（浏览器 718 项：1440×1000 240、1024×900 239、390×844 239；静态审计 6/6），0 失败；同轮回归 135/135、确认模态隔离 15/15 通过（含 Batch 4B/4A/3/2A/2B/2.1、消息、design-demo 与剩余真实占位）；Python Playwright + Edge headless，2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 非阻断文档/文案偏差：§9.0 页面模式沿用“无 H1 页头”旧观察，§9.4.1 与实现为最小 `.page-head` + H1「采购订单」且无页头主操作；§9.4.3 示例 Toast 为「不保存订单」，实现使用公共引擎「静态演示，不提交真实数据」。两者均不影响功能与安全语义，建议后续统一措辞 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表空态/列/筛选/按钮/新增弹窗结构）；数据态与保存交互 `UNVERIFIED` | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/procurement-po.js` + `prototype/data/r5-batch5/procurement-po-demo.js` + 共享 `r5-list-engine.js`（Batch 5A E1–E14 扩展）/ `r5-batch5.css`；自测 357/357 PASS（见 §9.7）；独立 QA 724/724 通过（本页 93/93），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（数据态 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；未税合计/税额真实公式、数量/单价/税率精度与校验、明细规则、保存结果、真实查询/分页/权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | — |
