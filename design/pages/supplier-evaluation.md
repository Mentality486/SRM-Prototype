# 页面级交付记录 · `supplier-evaluation`（供应商管理 / 绩效评价）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 4B（供应商管理第二批）· 记录人：Designer（2026-12-24）
> 状态：**DESIGNED**（Designer 已填 §9.0–§9.5；§9.6/§9.7 待 Prototyper，§9.8/§9.9 待 QA/PM）。全部新 UI 为 **PROPOSED**，不代表真实业务 `VERIFIED`；原系统证据来自 Researcher 只读采集；不抄录真实供应商名称/人员/评分意见等业务数据值（DEMO 全中性）；不调用真实 API、不执行真实评分/配置/写入；本记录不修改 `prototype/**`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `supplier-evaluation` / 绩效评价 |
| 所属模块 / 原菜单 | 供应商管理 / 供应商管理 > 绩效评价（MENU_TREE 排序 7） |
| 原路由 / 组件 / 权限标识 | `/supplier/evaluation` · `supplier/evaluation/index` · `sup:evaluation:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「供应商管理 > 绩效评价」→ `data-view="supplier-evaluation"` / `#view-supplier-evaluation` / `data-page-key="supplier-evaluation"`；导航 leaf id `supplier-evaluation` 的 `data-view-target` 由 `real-placeholder` 映射为 `supplier-evaluation`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 只读列表页（3 字段筛选 + **10 列** + `10条/页` 分页；默认 0 行空态「暂无数据」）+ **双入口**（页头主操作「新增评价」+ 次操作「维度配置」）+ B4 新增绩效评价（宽 Modal 880px，D-16 含 1 内嵌评分表，6 字段 + 5 列评分表）+ **配置抽屉「评价维度配置」**（宽 Drawer 640px：7 字段表单 + 6 列维度表 + 新增维度/编辑/删除） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（待实现）；QA（待验收） / `DESIGNED`（§9.0–§9.5 完成；§9.6–§9.9 PENDING/TBD） |
| 当前证据等级 | 原系统 3 字段筛选（状态 2 项已采集）、10 列、按钮 新增评价/维度配置、空态「暂无数据」、分页 共 0 条、新增评价弹窗 6 字段 + 评分表列与 5 行默认维度（质量 25/交付 25/价格 20/服务 15/配合程度 15，得分 100.0，加权得分 25/25/20/15/15，加权总分 100 分）+ 评价意见/备注 `VERIFIED`；维度配置抽屉 7 字段 + 6 列 + 5 行默认维度 + 新增维度/编辑/删除 `VERIFIED`（仅打开/关闭）；**数据态表格行与行内动作为 0 行 + §7 明示未验证；评分公式/权重合计规则/抽屉内新增编辑删除行为/提交结果 `UNVERIFIED`**；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 供应商管理表·绩效评价行、§3 新增绩效评价、§3 补充「评价维度配置」抽屉、§3c 状态选项；`raw/pages/supplier-evaluation-ex.txt`、`raw/v2/add-supplier-evaluation.txt`、`raw/v2/drawer-supplier-evaluation-dimension.txt`、`raw/v2/opts-supplier-evaluation.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/supplier-evaluation.png`（列表：0 行空态「暂无数据」；1440 下可见 评价单号/供应商/评价周期/评价类型/总分/评价等（裁切）+ 固定操作列）、`add-supplier-evaluation.png`（新增绩效评价弹窗，约 840px，含 5 行评分表）、`drawer-supplier-evaluation-dimension.png`（评价维度配置抽屉，约 620px：表单 7 字段 + 新增维度 + 维度表 5 行）；截图含真实供应商选项/默认维度，本记录与原型不抄录真实供应商名（`VERIFIED` 观察） |
| 列表页观察 | 标题「绩效评价」；面包屑「供应商管理>绩效评价」；**列表无 H1 页头**；筛选单行：供应商[select ph=全部供应商；91 项真实供应商名，不抄录]、评价周期[input ph=如 2026Q1]、状态[select ph=全部；选项 草稿/已提交] + 「搜索」「重置」；按钮条：「+ 新增评价」（主）与「维度配置」（次，带齿轮图标）；表格 **10 列（无 ID）**：评价单号、供应商、评价周期、评价类型、总分、评价等级、评价人、评价时间、状态、操作；**1440 截图仅见 评价单号/供应商/评价周期/评价类型/总分 +「评价等」被裁切 + 固定操作列，评价人/评价时间/状态 3 列不可见**；首屏 **0 行**；表体居中空态「暂无数据」；分页「共 0 条 10条/页 1 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 新增绩效评价弹窗（仅打开后取消） | 标题「新增绩效评价」，约 840px 2 列：`*供应商`[select ph=选择供应商]、`*评价周期`[input ph=如 2026Q1]、评价类型[select，截图默认「季度评价」]、**加权总分[other，只读显示「100 分」蓝色文本]**；**评价维度子表（整行，5 列）**：评价维度 / 权重(%) / 得分(0-100) / 加权得分 / 维度评语；截图含 5 个默认维度行：`质量` 权重 25、`交付` 25、`价格` 20、`服务` 15、`配合程度` 15（权重为文本不可改）；每行「得分(0-100)」为 number 步进器（默认 `100.0`）、「加权得分」只读（25/25/20/15/15）、「维度评语」为 input（ph=可留空）；评价意见[textarea 0/1000]；备注[textarea 0/500]；底部「取消」「确定」（`VERIFIED` 字段/必填/控件/默认值/计数/按钮；提交与实时计算规则 `UNVERIFIED`） |
| 维度配置抽屉「评价维度配置」（仅打开/关闭） | 右侧抽屉（约 620px），标题「评价维度配置」+ 关闭 X，**无底部按钮**；上半部表单 7 字段：`*维度编码`[input ph=如 quality]、`*维度名称`[input ph=如 质量]、`*权重(%)`[number 步进器，默认 0.00]、满分[number 步进器，默认 100.00]、排序[number 步进器]、状态[radio 启用(默认)/停用]、备注[textarea 0/500]；下方「新增维度」主按钮（左对齐）；**维度表 6 列**：编码、名称、权重(%)、满分、状态、操作；截图 5 行：`quality` 质量 25 100 正常、`delivery` 交付 25 100 正常、`price` 价格 20 100 正常、`service` 服务 15 100 正常、`cooperation` 配合程度 15 100 正常（状态列 Tag「正常」）；每行操作「编辑」（蓝）「删除」（红）（`VERIFIED` 结构/字段/默认值/表格内容；新增/编辑/删除点击行为与状态词映射 `UNVERIFIED`） |
| 证据差异与限制 | 数据态列表行不可见（0 行，§7 明示）：行内操作（操作列按钮/详情/编辑/删除）`UNVERIFIED`，不编造；评价类型仅见「季度评价」默认值，其余选项未采集（`UNVERIFIED`）；评价等级词表未采集（DEMO 用示例等级，标 `UNVERIFIED`）；**加权得分/加权总分计算公式未采集**（截图 100.0 分→25/25/20/15/15 与权重对应，仅作 DEMO 计算示例，不宣称真实公式）；维度抽屉状态 radio「启用/停用」vs 表内 Tag「正常」文案不一致（映射 `UNVERIFIED`）；权重(%) 默认 0.00 与表内 25 等值提示表单新增时需填写；供应商 91 项真实名不抄录；筛选主按钮「搜索」→ 按 D-01 统一「查询」；`raw` filters 末项 `"[]"` 为残留（按 3 个有效筛选）；查询/分页/提交/抽屉操作结果、Loading/No-result/Error、其他角色权限未采集；不抄录真实数据 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 供应商管理 > 绩效评价；`/supplier/evaluation`；`sup:evaluation:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「绩效评价」；面包屑「供应商管理>绩效评价」；列表无 H1 页头 | 页面加载 | `supplier-evaluation.png` | `VERIFIED` |
| `F-03` | 筛选 3 字段 | 供应商[select 全部供应商；91 项真实名不抄录]、评价周期[input ph=如 2026Q1]、状态[select 全部；草稿/已提交] | 筛选卡 | `opts-supplier-evaluation.txt`；截图 | `VERIFIED` 字段/选项 / 结果 `UNVERIFIED` |
| `F-04` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | 截图 | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-05` | 双入口（新增评价 / 维度配置） | 「+ 新增评价」主按钮 + 「维度配置」次按钮（齿轮图标）位于按钮条 | 按钮条 | 截图 | `VERIFIED` |
| `F-06` | 新增绩效评价弹窗 | 6 字段：`*供应商`[select]、`*评价周期`[input ph=如 2026Q1]、评价类型[select 默认 季度评价]、加权总分[other 只读「100 分」]、评价意见[textarea 0/1000]、备注[textarea 0/500]；+ 评价维度子表；取消/确定；仅打开/取消 | 「+ 新增评价」 | `add-supplier-evaluation.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-07` | 评价维度评分子表 | 5 列：评价维度/权重(%)/得分(0-100)/加权得分/维度评语；默认 5 行（质量 25、交付 25、价格 20、服务 15、配合程度 15）；得分 number 步进器默认 100.0；加权得分只读 25/25/20/15/15；维度评语 input（可留空）；加权总分只读 100 分 | 弹窗内 | `add-supplier-evaluation.png` | 列/默认值 `VERIFIED` / 计算规则 `UNVERIFIED` |
| `F-08` | 表格列 | 10 列（无 ID）：评价单号、供应商、评价周期、评价类型、总分、评价等级、评价人、评价时间、状态、操作 | 主内容区 | `supplier-evaluation-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-09` | 状态/评价等级/总分展示 | 状态列（草稿/已提交 2 态，Tag 配色未观察）；评价等级词表未采集；总分（数值，如 100 分） | 表格列 | 清单；§3c 选项 | 词表 `VERIFIED` / 数据态展示 `UNVERIFIED` |
| `F-10` | 空态「暂无数据」 | 0 行时表体居中显示「暂无数据」，分页 共 0 条 | 表格区域 | 截图；`supplier-evaluation-ex.txt` | `VERIFIED`（文案/位置） |
| `F-11` | 行内操作（操作列） | 操作列存在；数据态行内动作未采集（0 行） | 操作列 | §7；清单 cols | 列 `VERIFIED` / 动作 `UNVERIFIED`（不编造） |
| `F-12` | 分页 | 共 0 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | 截图 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-13` | 维度配置抽屉 | 「维度配置」→ Drawer「评价维度配置」：7 字段表单（*维度编码/*维度名称/*权重(%)/满分/排序/状态 radio 启用·停用/备注 0/500；默认 权重 0.00、满分 100.00、状态 启用）+「新增维度」按钮 + 维度表 6 列（编码/名称/权重(%)/满分/状态/操作）+ 行内 编辑/删除；仅 X 关闭 | 「维度配置」 | `drawer-supplier-evaluation-dimension.png`；§3 补充 | `VERIFIED` 结构 / 操作行为 `UNVERIFIED` |
| `F-14` | 维度表数据 | 5 行默认维度：quality 质量 25 100 正常；delivery 交付 25 100 正常；price 价格 20 100 正常；service 服务 15 100 正常；cooperation 配合程度 15 100 正常 | 抽屉表 | `drawer-supplier-evaluation-dimension.png`；raw | `VERIFIED` |
| `F-15` | 权限/可见性 | `sup:evaluation:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 状态/空态/错误 | 已观察空态；未观察 Loading/No-result/Error | — | §7 | 空态 `VERIFIED` / 其余 `UNVERIFIED`（设计补充） |
| `F-17` | 全局 Shell | 顶部多页签「绩效评价」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 10 列表格在 1440 下「评价等级」被裁切（仅见「评价等」），**评价人/评价时间/状态 3 列不可见**且无可见横向滚动提示；状态与等级默认不可见 | 高 | 截图（可见列 vs DOM 10 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 10 列全部可达，390 下仅容器滚动 |
| `UX-02` | 双入口层级 | 「+ 新增评价」（主）与「维度配置」（次）并列在独立按钮条，无 H1 页头；空态时表体内无引导，用户看不到「维度配置」与新增的关系 | 中 | 截图 | `.page-head` H1「绩效评价」+ 说明 + DEMO 徽标，主操作「新增评价」+ 次操作「维度配置」（齿轮图标，`.btn-secondary`）；空态主按钮「新增评价」（主）并附「维度配置」次链接（打开同一抽屉）；入口层级：新增评价=写业务数据，维度配置=配置字典 |
| `UX-03` | 新增评价弹窗（评分表） | 内嵌 5 行评分表 + 2 个大 textarea 信息密度高；「加权总分 100 分」为蓝色只读文本，与表内「加权得分」的合计关系未说明；得分步进器与权重文本混排；无错误摘要证据 | 中 | `add-supplier-evaluation.png` | 宽 Modal 880px + 3 分组（基本信息 / 评价维度评分表 / 意见与备注）；评分表固定表头、得分 number（0–100，step 0.1 示例）、加权得分与总分实时联动（DEMO 公式候选并显式标注）、表底合计行；错误摘要 + 首错聚焦 |
| `UX-04` | 维度配置抽屉 | 编辑表单（7 字段）+「新增维度」按钮 + 维度表（5 行 × 6 列）上下堆叠在同一抽屉，表单与列表职责混杂、无分隔标题；仅 X 关闭；状态 radio「启用/停用」与表内 Tag「正常」文案不一致；权重合计无提示 | 中 | `drawer-supplier-evaluation-dimension.png` | 宽 Drawer 640px：区块 1「维度编辑（新增维度）」标题 + 表单 2 列 + 内联错误摘要 + 「新增维度」按钮；区块 2「维度列表」标题 + 权重合计「100%（DEMO）」+ 6 列表；保留仅 X + Esc/遮罩关闭；状态双文案注明 `UNVERIFIED` |
| `UX-05` | 无页头/筛选/空态 | 无 H1 页头；筛选 3 字段单行；主按钮「搜索」与 D-01 不一致；空态为表体纯文字「暂无数据」 | 低 | 截图 | 补 `.page-head`；统一「查询」「重置」；结构化空态（图标 +「暂无数据」原文 + 说明 + 主按钮「新增评价」） |
| `UX-06` | 状态覆盖 | 未观察 Loading/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（含 Batch 3/4A 空态/只读提示/抽屉等已规划或落地扩展），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="supplier-evaluation" id="view-supplier-evaluation" data-page-key="supplier-evaluation" data-demo-view="true" hidden>`；面包屑「供应商管理 / 绩效评价」；`data-perm="sup:evaluation:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `SUPPLIER · EVALUATIONS`、H1「绩效评价」、说明「供应商绩效评价与评价维度配置（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）」、`DEMO 演示数据` 徽标；右侧主操作「新增评价」（`data-r5a-action="open-create"`，`.btn-primary`）+ 次操作「维度配置」（`data-r5a-action="open-dimension"`，`.btn-secondary`，齿轮图标 `aria-hidden`）。
- 顺序：筛选卡（3 字段 + 查询/重置）→ 表格卡（工具行计数「共 0 条（DEMO）」`aria-live` + 右侧 DEMO-ONLY 切换按钮）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）。无详情、无更多。
### 9.4.2 筛选、10 列表格与空态
- 筛选：`[name="supplierId"]` select（label「供应商」，首项「全部供应商」+ DEMO `示例供应商 01–03`，真实 91 项未采集 `UNVERIFIED`）、`[name="evalPeriod"]` input（ph=如 2026Q1）、`[name="status"]` select（全部 + 2 项原样：草稿/已提交）；查询/重置回第 1 页；Enter 提交。
- 10 列全保留、顺序不变（无 ID）：评价单号（等宽 mono 主文本，如 `DEMO_EV_0001`）、供应商（弹性截断 + `title`）、评价周期（等宽，如 `2026Q1`）、评价类型（文本，如 季度评价）、总分（等宽右对齐，如 `92.50`）、评价等级（Tag/文本，DEMO 示例 `A`/`B`/`C`，真实等级词表 `UNVERIFIED`）、评价人、评价时间（等宽 `YYYY-MM-DD HH:mm:ss`）、状态（Tag：草稿 `.tag-neutral` / 已提交 `.tag-info`）、操作（`.is-actions` 右对齐，sticky right 候选；**数据态行内动作未采集 → 示例行单元格渲染 `—`** + `title="数据态操作未采集（UNVERIFIED）"`，不添加按钮）。
- **默认 0 行空态**（对齐截图/清单/§7）：`startEmpty:true`；表头 10 列保留可见，表体区结构化空态：图标 + `H3`「暂无数据」+ 说明「暂无绩效评价记录，可点击下方按钮新增评价或配置评价维度（DEMO 演示）」+ 主按钮「新增评价」（`[data-r5a-action="open-create"]`）+ 次链接「维度配置」（`[data-r5a-action="open-dimension"]`）；计数「共 0 条（DEMO）」；分页「共 0 条（DEMO）」+ `10条/页` + 页码 1（上/下页禁用）+ 前往页。
- **DEMO 切换（候选，待 owner 确认）**：在空态与 12 条中性示例行间切换（`DEMO_EV_0001…12`、`示例供应商 01–05`、`2026Q1`/`2026Q2`、评价类型 季度评价、总分 `88.50`/`92.00` 等、评价等级 A/B/C、`示例评价人`、评价时间示例、状态 草稿×4/已提交×8；2 页），仅本地状态、不写入；示例行操作列仅 `—` 占位。
- 状态：Loading 骨架 / Empty（定制「暂无数据」）/ No-result（筛选无匹配，含重置）/ Error+重试示例。
### 9.4.3 新增绩效评价弹窗（宽 Modal 880px，D-16 含 1 内嵌表，6 字段 + 评分表）
- `#evaluation-modal.modal.wide-modal[role="dialog"][aria-modal="true"][aria-labelledby="evaluation-modal-title"][hidden]`，宽 `min(880px,100%)`，2 列（窄屏 1 列），body 内滚动；表单 `#evaluation-form[data-r5a-form="supplier-evaluation"]`，3 组：**基本信息**：`*供应商`（select，ph=选择供应商；DEMO 示例供应商 01–03；帮助「真实供应商 91 项未采集（UNVERIFIED）。」）、`*评价周期`（input，ph=如 2026Q1；格式示例 `YYYYQn` 为通用示例，真实校验 `UNVERIFIED`）、评价类型（select，默认 季度评价；其余选项未采集 `UNVERIFIED`）、加权总分（**只读 `type:'readonly'`**，显示 `100 分`，随评分表实时更新；帮助「加权得分合计（DEMO 计算示例，真实公式未采集 UNVERIFIED）。」）；**评价维度（内嵌评分表，整行，`field.type:'scoreTable'`）**：列 评价维度 / 权重(%) / 得分(0-100) / 加权得分 / 维度评语；行来自 `form.dimensions`（质量 25、交付 25、价格 20、服务 15、配合程度 15，满分 100）；权重列为只读文本；得分列为 number 步进器（min 0，max 100，step 0.1，默认 `100.0`）；加权得分为只读计算值；维度评语为 input（ph=可留空）；表底合计行「合计：权重 100% · 加权得分 Σ = 100 分（DEMO）」；**意见与备注**：评价意见（textarea，rows=3，maxlength=1000，`0 / 1000` 计数）、备注（textarea，rows=2，maxlength=500，`0 / 500` 计数）。
- **本地联动计算（DEMO 公式候选，真实公式 `UNVERIFIED`）**：加权得分 = 权重(%) × 得分 / 100（四舍五入 2 位，初始 100.0 分 → 25/25/20/15/15）；加权总分 = Σ 加权得分（初始 `100 分`）；得分输入变化即时刷新该行加权得分与加权总分（`aria-live="polite"` 于总分）；得分超出 0–100 → 该字段错误「得分应为 0–100」；权重合计 ≠ 100 时仅在合计行提示（DEMO 校验示例，不阻塞提交）。
- 校验与提交：2 项必填（供应商/评价周期）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实评价」。
### 9.4.4 评价维度配置抽屉（宽 Drawer 640px）
- `#evaluation-dimension-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="evaluation-dimension-title"][hidden]`，右侧滑出，宽 `min(640px,100vw)`（窄屏全宽），body 内滚动；触发 `[data-r5a-action="open-dimension"]`；标题「评价维度配置」+ 关闭 X；**仅 X + Esc/遮罩关闭，无底部按钮**，焦点陷阱/返回、滚动锁。
- **区块 1 · 维度编辑（新增维度）**：`h3`「维度编辑（新增维度）」+ 表单 `#dimension-form[data-r5a-form="supplier-evaluation-dimension"]` 2 列：`*维度编码`（input，ph=如 quality）、`*维度名称`（input，ph=如 质量）、`*权重(%)`（number，min=0，max=100，step=0.01，默认 0.00）、满分（number，min=0，step=0.01，默认 100.00）、排序（number，min=0，step=1）、状态（radio 启用[默认]/停用）、备注（textarea 整行，maxlength=500，`0 / 500` 计数）；内联错误摘要 `role="alert"`；下方主按钮「新增维度」（`data-r5a-action="add-dimension"`）。行为（安全占位）：本地校验 3 必填（维度编码/维度名称/权重(%)）与权重 0–100 → 通过后仅 Toast「示例反馈：静态演示，不提交真实维度配置」，**不落表、不写存储**；真实新增行为 `UNVERIFIED`。
- **区块 2 · 维度列表**：`h3`「维度列表」+ 权重合计文本「权重合计：100%（DEMO）」`aria-live`；表 `[data-r5a-table="evaluation-dimensions"]` 6 列：编码（等宽 mono）、名称、权重(%)（右对齐）、满分（右对齐）、状态（Tag：正常 `.tag-success` / 停用 `.tag-neutral`；原表 Tag「正常」保留，radio 选项「启用/停用」映射注明 `UNVERIFIED`）、操作（`编辑` `.link-btn` / `删除` `.link-btn--danger`）。
- **DEMO 维度表**：5 行（`quality` 质量 25 100 正常；`delivery` 交付 25 100 正常；`price` 价格 20 100 正常；`service` 服务 15 100 正常；`cooperation` 配合程度 15 100 正常）。行操作（安全占位）：`编辑` → 将该行值回填到区块 1 表单（本地演示，真实回填 `UNVERIFIED`）+ Toast「示例反馈：已回填示例值（DEMO，不保存）」；`删除` → `#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「删除维度（演示）」→ 确认后仅本地 DEMO 移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」；全部删除后表内空态「暂无维度（DEMO）」。抽屉内变更仅本地内存、关闭后恢复初始（每次打开重置）。
### 9.4.5 数据 Schema 与共享引擎最小扩展（供 Prototyper）
```js
// prototype/data/r5-batch4b/supplier-evaluation-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH4B_DEMO['supplier-evaluation']）
window.SRM_R5_BATCH4B_DEMO = window.SRM_R5_BATCH4B_DEMO || {};
window.SRM_R5_BATCH4B_DEMO['supplier-evaluation'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: { status: [{ value: '', label: '全部' }, { value: 'draft', label: '草稿' }, { value: 'submitted', label: '已提交' }], suppliers: [{ value: '', label: '全部供应商' }, { value: 's1', label: '示例供应商 01' } /* …s2–s3 */ ] },
  rows: [ { id: 1, evalNo: 'DEMO_EV_0001', supplierLabel: '示例供应商 01', period: '2026Q1', evalTypeLabel: '季度评价', totalScore: '92.50', gradeLabel: 'A', evaluator: '示例评价人', evalTime: '2026-12-20 09:00:00（示例）', status: 'submitted', statusLabel: '已提交', demo: true } /* …12 条；草稿×4/已提交×8；默认不显示 */ ],
  form: { evalTypes: [{ value: 'quarter', label: '季度评价' }], dimensions: [ { code: 'quality', name: '质量', weight: 25, fullScore: 100 }, { code: 'delivery', name: '交付', weight: 25, fullScore: 100 }, { code: 'price', name: '价格', weight: 20, fullScore: 100 }, { code: 'service', name: '服务', weight: 15, fullScore: 100 }, { code: 'cooperation', name: '配合程度', weight: 15, fullScore: 100 } ] },
  dimensionForm: { statusOptions: [{ value: '1', label: '启用' }, { value: '0', label: '停用' }] },
  dimensionRows: [ { id: 1, code: 'quality', name: '质量', weight: 25, fullScore: 100, status: '0', statusLabel: '正常', demo: true } /* …5 行 */ ],
  detail: null, moreMenu: null
});
```
- **最小引擎扩展**（P0→P2；与 Batch 3/4A 同模式合并实现）：`E1` `getData` 支持 `storeKey:'r5-batch4b'`（优先 `window.SRM_R5_BATCH4B_DEMO`）。`E2`（P0）**默认空态 + 定制空态 + DEMO 切换**（`startEmpty`/`emptyState{title:'暂无数据', actionLabel:'新增评价', secondaryLink:{key:'open-dimension', label:'维度配置'}}`/`demoRowsToggle`）。`E3`（P0）**`type:'readonly'` 只读字段**（初始 `100 分` 由 `create.sync` 实时更新）。`E4`（P0）**`field.type:'scoreTable'` 内嵌评分表**：`{name:'scores', label:'评价维度', type:'scoreTable', dimensionsKey:'form.dimensions', columns:['评价维度','权重(%)','得分(0-100)','加权得分','维度评语'], score:{min:0,max:100,step:0.1,value:100}, formula:'weight*score/100', totalField:'weightedTotal', totalTemplate:'{total} 分', tableFoot:true}`；实时计算、行校验 0–100、合计行、`aria-live` 总分。`E5`（P0）**配置抽屉 `configDrawer`**：`{drawerId:'evaluation-dimension-drawer', width:640, title:'评价维度配置', form:{fields[7], submitLabel:'新增维度', submitAction:'add-dimension', validateToastOnly:true}, table:{columns[6], rowsKey:'dimensionRows', rowActions:[{key:'edit',label:'编辑'},{key:'delete',label:'删除'}], editBackfill:true, deleteLocal:true, emptyText:'暂无维度（DEMO）'}, closeOnlyX:true}` → 复用 `#r5a-confirm-modal` 删除确认；打开重置初始维度行；编辑回填 + Toast；新增仅校验 + Toast。`E6`（P1）`columns` 的 `actions` 空态占位 `emptyActionText:'—'`（`rowActions:[]` 时渲染 `—` + `title`；evaluation/risk/exit/portalChange 共用）。`E7`（P1）`tagMaps` 多组（evalStatusMap、gradeMap 候选）。
- **本页 hooks**：根 `[data-r5a-page="supplier-evaluation"]`；筛选 `form[data-r5a-filter="supplier-evaluation"]`（`name="supplierId"|"evalPeriod"|"status"`）；计数 `[data-r5a-count]`；DEMO 切换 `[data-r5a-action="toggle-demo-rows"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="supplier-evaluation"]`/`[data-r5a-tbody="supplier-evaluation"]`/`tr[data-row-id]`；空态 `[data-r5a-state="empty"]`（「暂无数据」+ `[data-r5a-action="open-create"]` + `[data-r5a-action="open-dimension"]`）；分页 `nav[data-r5a-pagination="supplier-evaluation"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；新增 `[data-r5a-action="open-create"]` → `#evaluation-modal`/`#evaluation-form`（字段 `#evaluation-f-supplierId|evalPeriod|evalType|weightedTotal|remark2`；评分表 `[data-r5a-score-table]` 行 `[data-r5a-score-row="<code>"]`、得分 `[data-r5a-score-input]`、加权得分 `[data-r5a-score-weighted]`、评语 `[data-r5a-score-comment]`、合计 `[data-r5a-score-foot]`）；维度配置 `[data-r5a-action="open-dimension"]` → `#evaluation-dimension-drawer`（表单 `#dimension-form` 字段 `#dimension-f-code|name|weight|fullScore|sort|status|remark`；`[data-r5a-action="add-dimension"]`；表 `[data-r5a-table="evaluation-dimensions"]` 行 `[data-r5a-dim-row]`、行操作 `[data-r5a-row-action="edit"|"delete"][data-row-id]`）；确认 `#r5a-confirm-modal`；无详情/无更多。配置：`pageKey:'supplier-evaluation', prefix:'evaluation', storeKey:'r5-batch4b', breadcrumb:['供应商管理','绩效评价'], perm:'sup:evaluation:list', filter, columns[10], rowActions:[], emptyActionText:'—', pagination:{pageSize:10, pageSizes:[10]}, startEmpty:true, emptyState:{...}, demoRowsToggle:true, moreMenu:null, create:{modalId:'evaluation-modal', width:880, fields[6], scoreTable:true, sync:'evaluation'}, detail:null, configDrawer:{...}, demoDataKey:'supplier-evaluation'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 10 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，`tableMinWidth` ~1280）；1024×900 容器横向滚动 + 新增弹窗近全宽；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、空态块自适应、新增弹窗全宽（评分表容器内横向滚动）、配置抽屉全宽、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、空态 `role="status"`、Tag 文字+颜色、评分表 `table` 语义 + caption + 得分输入 `aria-label="<维度> 得分"`、加权得分/总分 `aria-live="polite"`、radio `fieldset`/`legend`、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「共 0 条（DEMO）」/「共 12 条（DEMO）」+ 切换按钮标「DEMO」+ 弹窗/抽屉脚注「字段/默认维度结构已采集（VERIFIED）；计算公式、配置操作与提交行为未验证（UNVERIFIED），仅为本地演示」；供应商/单号/评价人全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：数据态列表行与操作列按钮（DEMO 仅 `—` 占位）；加权得分/加权总分/权重合计真实公式与取整规则；评价等级词表与配色；评价类型其余选项；维度配置抽屉新增维度/编辑回填/删除的真实行为；状态 radio 启用/停用 与表内 Tag 正常 的映射；供应商 91 项真实选项（不抄录）；评价周期格式/唯一性校验；查询/分页/提交结果；Loading/No-result/Error 旧表现；其他角色权限；真实数据值。待 owner 确认（不阻塞）：默认 0 行空态 + DEMO 示例行切换（12 条）；新增弹窗 880px + 内嵌评分表与 DEMO 计算公式；页头双入口层级（新增评价主 / 维度配置次）+ 空态次链接；维度配置抽屉 640px（新增维度仅校验 + Toast 不落表、编辑回填、删除本地移除、仅 X 关闭）；10 列 sticky 操作列 + 容器滚动。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 供应商管理 > 绩效评价；`/supplier/evaluation`；`sup:evaluation:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-supplier-evaluation`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「绩效评价」；面包屑「供应商管理>绩效评价」；无 H1 | 标题/面包屑 | `.page-head` H1 + 说明 + DEMO 徽标；面包屑「供应商管理 / 绩效评价」 | 视图切换同步 | 保留标题/面包屑 + 新增页头（UX-02/UX-05） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：供应商 select / 评价周期 input（ph=如 2026Q1）/ 状态 select（草稿/已提交） | 多条件筛选 | `select[name="supplierId"]`、`input[name="evalPeriod"]`、`select[name="status"]`（全部 + 原样选项） | 查询本地过滤；重置回「全部」 | 保留字段/选项原样；供应商真实选项不抄录 | 覆盖 3/3 | `VERIFIED` 字段/选项 / 结果 `UNVERIFIED` |
| `F-04` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-05` | 「+ 新增评价」+「维度配置」双入口 | 新增评价 / 打开维度配置 | 页头 `.btn-primary`「新增评价」+ `.btn-secondary`「维度配置」；空态主按钮 + 次链接 | 分别打开 `#evaluation-modal` / `#evaluation-dimension-drawer` | 保留两入口与图标；层级明确（UX-02） | 覆盖 2/2 | `VERIFIED` |
| `F-06` | 新增绩效评价弹窗 6 字段（含加权总分只读/评价意见 0/1000/备注 0/500） | 新增评价 | `#evaluation-modal`（880px，3 分组）；6 字段一一对应 | 2 必填 + 校验 + 错误摘要；确定仅示例 Toast | 保留字段/必填/控件/计数；宽 Modal + 分组（UX-03） | 覆盖 6/6 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-07` | 评价维度子表（5 列 × 5 默认行） | 评分录入 | `type:'scoreTable'`：5 列 + 5 行（质量/交付/价格/服务/配合程度，权重 25/25/20/15/15）+ 得分步进器 + 加权得分/总分只读实时计算 + 维度评语 + 合计行 | 得分 0–100；DEMO 公式实时联动；公式标 UNVERIFIED | 保留列/默认值/控件；补齐联动与校验（UX-03） | 覆盖 5 列 × 5 行 | 列/默认 `VERIFIED` / 公式 `UNVERIFIED` |
| `F-08` | 表格 10 列（无 ID） | 列表展示 | `.data-table[data-r5a-table="supplier-evaluation"]` 10 列 + 容器滚动 + 操作列 sticky | 空态保留表头；示例行 12 条可切换展示 | 保留列/顺序；修复评价等级裁切与 3 列不可见（UX-01） | 覆盖 10/10 | `VERIFIED` 列清单 |
| `F-09` | 状态（草稿/已提交）/ 评价等级 / 总分 / 评价类型 | 状态与结果展示 | 状态 Tag：草稿 `.tag-neutral` / 已提交 `.tag-info`；等级示例 A/B/C；总分等宽右对齐；类型文本 | 按 DEMO 渲染 | 保留 2 态词表；等级词表为 DEMO 示例（UNVERIFIED） | 覆盖 | 词表 `VERIFIED` / 数据态 `UNVERIFIED` |
| `F-10` | 操作列（数据态动作未采集） | 行操作 | `actions` 空态占位 `—`（`title` 未采集说明） | 示例行仅占位，无按钮 | 保留操作列；不编造详情/编辑/删除 | 覆盖（占位） | 列 `VERIFIED` / 动作 `UNVERIFIED` |
| `F-11` | 维度配置抽屉（7 字段表单 + 新增维度 + 维度表 6 列 + 编辑/删除） | 评价维度配置 | `#evaluation-dimension-drawer`（640px，区块 1 表单 + 新增维度；区块 2 维度列表 6 列 + 编辑/删除；仅 X 关闭） | 新增维度 校验+Toast 不落表；编辑回填+Toast；删除确认+本地移除 | 保留字段/列/按钮；补齐区块标题/合计/双文案说明（UX-04） | 覆盖 7 字段 + 6 列 | `VERIFIED` 结构 / 操作 `UNVERIFIED` |
| `F-12` | 维度表 5 行默认维度 | 默认维度展示 | 5 行（`quality` 质量 25 100 正常 … `cooperation` 配合程度 15 100 正常） | 打开重置初始行；本地演示操作不持久化 | 保留默认维度/权重/满分/状态 | 覆盖 5/5 行 | `VERIFIED` |
| `F-13` | 空态「暂无数据」+ 分页（共 0 条/10条/页/1 页/前往） | 空态/分页 | `emptyState`（图标 +「暂无数据」+ 说明 + 主按钮 + 次链接）+ `nav[data-r5a-pagination]`（空态 共 0 条 + 页码 1 禁用；示例行 12 条→2 页） | 空态主按钮打开新增；切换/筛选回页 1 | 保留原文案/分页结构 + 结构化空态 | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-14` | 权限 `sup:evaluation:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-15` | 已观察空态；未观察 Loading/No-result/Error | 状态 | 定制空态 + `.skeleton-table`/`.no-result`/`.state-error` | 只替换数据区 | 保留空态 + 设计补充 | 覆盖 | 空态 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-16` | 顶部多页签「绩效评价」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PENDING · Prototyper）

| 截图项 | 视口/状态 | 本地文件路径（受控，建议） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| `PENDING` | 1440/1024/390 + 空态/示例行切换/新增弹窗（评分表）/维度抽屉/状态 | `design/pages/screenshots/r5-batch4b/supplier-evaluation-*.png` | `#view-supplier-evaluation`、`#evaluation-modal`、`#evaluation-dimension-drawer` | `PROPOSED` / `DEMO` | 待 Prototyper 实现后填写真实条目 |

## 9.7 交互测试结果（PENDING · Prototyper）

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 待填：默认空态、DEMO 切换示例行（操作列 `—`）、3 字段筛选/重置、10 列可达、新增弹窗 2 必填 + 评分表实时加权/校验 0–100、维度抽屉新增校验 + 编辑回填 + 删除确认 + 仅 X 关闭、三视口、无障碍 | 1440/1024/390 | TBD | TBD | `PENDING` | TBD | 重点：评分表联动公式与合计、维度抽屉打开重置、无真实写入/无 file input |

## 9.8 QA 验收结果（PENDING · QA）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5）/ 交互与可访问性 / 响应式 / 安全 DEMO 边界 / 独立 QA 结论 | `PENDING` | 待 QA；重点：**默认 0 行空态「暂无数据」+ 新增评价 + 维度配置**、示例行后 **10 列**全部可达、操作列仅 `—` 占位（无编造按钮）、新增 6 字段 + **5 列评分表默认 5 行**（权重 25/25/20/15/15；得分 0–100；加权得分/总分联动标 DEMO）、**维度配置抽屉**（7 字段 + 新增维度只校验不落表 + 6 列表 5 行 + 编辑回填/删除本地 + 仅 X 关闭）、状态仅 草稿/已提交、无真实供应商/评分数据 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表空态/列/筛选/新增弹窗/默认维度/抽屉结构）；数据态与计算规则 `UNVERIFIED` | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PENDING` / `PENDING` | 待 Prototyper / QA |
| 总体证据等级 | 原系统结构 `VERIFIED`（数据态 `UNVERIFIED`）；新 UI `PROPOSED` | 不得把新 UI/DEMO 标为真实业务 `VERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | — |
