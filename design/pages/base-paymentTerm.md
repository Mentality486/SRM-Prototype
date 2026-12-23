# 页面级交付记录 · `base-payment-term`（基础档案 / 付款条件；记录文件名按任务为 `base-paymentTerm.md`）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 2B（组织树 + 基础档案主数据第二批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-23；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `base-payment-term` / 付款条件（原页 H1 为「付款条件管理」；任务与记录文件名用 `base-paymentTerm`，仓库导航/矩阵既有 Page Key 为 `base-payment-term`；新 UI 视图/模块/数据键统一用 canonical `base-payment-term`） |
| 所属模块 / 原菜单 | 基础档案 / 基础档案 > 付款条件（MENU_TREE 排序 9） |
| 原路由 / 组件 / 权限标识 | `/base/payment-term` · `base/paymentTerm/index` · `base:paymentTerm:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「基础档案 > 付款条件」→ `data-view="base-payment-term"` / `#view-base-payment-term` / `data-page-key="base-payment-term"`；导航 leaf id `base-payment-term` 的 `data-view-target` 由 `real-placeholder` 映射为 `base-payment-term`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（页头 + 3 字段筛选 + **9 列** + 10条/页分页）+ 只读详情 Drawer（B3）+ 行内「更多」菜单（**停用/启用按行状态渲染，修复 D-18 模板缺陷** + 删除）+ B4 新增表单（宽 Modal 840px，D-16 9 字段中等表单 + **动态「付款阶段」行**） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-23） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统页头/副标题校验说明/3 字段筛选/9 列/行操作/更多菜单（模板文本缺陷）/详情 Drawer 字段/新增弹窗 9 字段与「添加阶段」按钮 `VERIFIED`；付款阶段行展开后的结构/交互、查询/详情/编辑/停用启用/删除/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-23（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 基础档案表·付款条件行、§2 详情「付款条件详情」、§3 新增付款条件、§3b 更多菜单、§3c 状态选项；`raw/pages/base-paymentTerm-ex.txt`、`raw/v2/detail-base-paymentTerm.txt`、`raw/v2/add-base-paymentTerm.txt`、`raw/v2/more-base-paymentTerm.txt`、`raw/v2/opts-base-paymentTerm.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/base-paymentTerm.png`（列表，3 行；1440 下仅见 ID/条件编码/条件名称/付款周期/付款比例/付款说明（截断）+ 固定操作列）、`detail-base-paymentTerm.png`（详情 Drawer，标签列换行）、`add-base-paymentTerm.png`（新增弹窗：可见「添加阶段」按钮与说明）、`more-base-paymentTerm.png`（更多菜单：首项显示未解析模板文本）；截图含真实付款条件编码/名称/说明，本记录与原型不抄录（`VERIFIED`） |
| 列表页观察 | 页头 H1「付款条件管理」（菜单/面包屑为「付款条件」）+ 副标题「维护付款条件及分阶段付款比例。后端真实校验：阶段比例合计=100、序号从1连续、比例0-100；编码留空自动生成且唯一，名称不唯一；阶段明细随主条件保存，无独立增删改接口；删除不检查下游引用，与采购订单/合同/应付账款当前无关联。」+ 右上「+ 新增付款条件」主按钮；面包屑「基础档案>付款条件」；筛选单行：条件编码[input ph=条件编码]、条件名称[input ph=条件名称]、状态[select ph=全部；选项 正常/停用] + 「搜索」「重置」；表格 **9 列**（清单 cols 共 9 项）：ID、条件编码、条件名称、付款周期、付款比例、付款说明、状态、创建时间、操作；**1440 截图仅见前 6 列（付款说明被截断）+ 右侧固定操作列，状态/创建时间 2 列未显示**；付款周期/付款比例多数行显示 `-`；首屏 3 行；操作列「详情」「编辑」「更多▾」；分页「共 3 条 10条/页 1 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 详情 Drawer「付款条件详情」 | 右侧抽屉（约 460px，标签列被挤压换行），标题「付款条件详情」+ 关闭 X；只读键值表 11 项：条件编码、条件名称、付款周期、付款比例、账期天数、付款阶段（值形如「单阶段模式（按上方付款比例/账期生效），未配置分阶段明细」）、付款说明、状态（Tag 正常）、备注、创建者、创建时间；**无底部说明文案（该页 raw/截图未采集到说明，不虚构）**；无底部按钮（`VERIFIED` 字段/结构） |
| 新增付款条件弹窗（仅打开后取消）及更多菜单 | 弹窗「新增付款条件」，2 列（约 640px）：条件编码[input ph=留空则按编码规则自动生成]、`*条件名称`[input ph=请输入条件名称]、付款说明[textarea ph=如: 对账后 30 天内付款]、付款周期[select/可输入，ph=选择或输入，如 月…（截断）]、付款比例(%)[number 步进器，无默认值]、账期天数[number 步进器，无默认值]、状态[radio 正常(默认)/停用]、**付款阶段[other]：「添加阶段」按钮 + 说明「不配置阶段时按上方单值比例/账期生效」**（阶段行未展开，行结构未采集）、备注[textarea 0/500]；底部「添加阶段」「取消」「确定」（`VERIFIED` 字段/控件/按钮/说明；阶段行结构 `UNVERIFIED`）。「更多」菜单首项为**未解析模板文本** `{ row.status === '0' ? '停用' : '启用' }` +「删除」（旧系统缺陷，仅打开查看）（`VERIFIED` 缺陷观察） |
| 证据差异与限制 | **任务文本「列 8」与清单 cols 共 9 项不一致，按证据保留 9 列**；页面名：H1「付款条件管理」/ 菜单面包屑「付款条件」；筛选主按钮「搜索」→ 按 D-01 统一「查询」；**D-18 旧缺陷**：更多首项模板文本（仅记录，新 UI 按行状态正常渲染 停用/启用，不声称修复旧系统）；付款周期为「选择或输入」组合控件，真实选项未采集 → 新 UI 用文本 input + 中性 DEMO 占位；付款阶段行（列/输入/删除）未采集 → 新 UI 按副标题校验规则设计静态 DEMO 行并标 `UNVERIFIED`；详情无底部说明；编辑/停用启用/删除/查询/分页/提交结果未采集；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 基础档案 > 付款条件；`/base/payment-term`；`base:paymentTerm:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 页头/面包屑 | H1「付款条件管理」+ 副标题（阶段校验/编码/删除规则说明）+ 主按钮「+ 新增付款条件」；面包屑「基础档案>付款条件」 | 页面加载 | `base-paymentTerm.png` | `VERIFIED` |
| `F-03` | 筛选：条件编码 | 文本输入，ph=条件编码 | 筛选卡 | `base-paymentTerm-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：条件名称 | 文本输入，ph=条件名称 | 筛选卡 | `base-paymentTerm-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：状态 | 下拉 ph=全部；选项 正常/停用 | 筛选卡 | `opts-base-paymentTerm.txt` | `VERIFIED` 选项 |
| `F-06` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `base-paymentTerm.png`；`FUNCTION_INVENTORY.md` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-07` | 新增付款条件入口 + 弹窗 | 页头「+ 新增付款条件」；弹窗 9 字段（1 必填；付款周期 select/可输入；付款比例/账期天数 number 步进器；状态 radio；付款阶段 other；备注 0/500）+ 按钮「添加阶段」「取消」「确定」；仅打开/取消 | 页头 | `add-base-paymentTerm.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 付款阶段（动态行） | 「添加阶段」按钮 + 说明「不配置阶段时按上方单值比例/账期生效」；阶段行未展开（列/控件/删除方式未采集） | 弹窗内 | `add-base-paymentTerm.png`；§3 | 按钮/说明 `VERIFIED` / 阶段行结构 `UNVERIFIED` |
| `F-09` | 表格列 | 9 列：ID、条件编码、条件名称、付款周期、付款比例、付款说明、状态、创建时间、操作 | 主内容区 | `base-paymentTerm-ex.txt` | `VERIFIED` |
| `F-10` | 状态标签 | 状态列 Tag「正常」（详情亦见） | 状态列 | `detail-base-paymentTerm.png`；§1 行记录 | `VERIFIED`（已观察） |
| `F-11` | 详情入口 + Drawer | 行内「详情」→ 右侧 Drawer「付款条件详情」11 字段（含「付款阶段」单阶段模式文案），无底部说明、无按钮 | 操作列 | `detail-base-paymentTerm.png`；§2 | `VERIFIED` 结构 |
| `F-12` | 行内编辑 | 行内「编辑」（未点击；表单/回填未采集） | 操作列 | `FUNCTION_INVENTORY.md`；`base-paymentTerm.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-13` | 更多菜单（停用/启用 + 删除） | 行内「更多▾」→ 首项为未解析模板文本（旧缺陷 D-18）+「删除」；真实渲染/点击未采集 | 操作列 | `more-base-paymentTerm.png`；§3b | `VERIFIED` 缺陷观察 / 流程 `UNVERIFIED` |
| `F-14` | 分页 | 共 3 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | `base-paymentTerm.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限/可见性 | `base:paymentTerm:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-17` | 全局 Shell | 顶部多页签「付款条件」；手风琴侧栏 | 全局框架 | `base-paymentTerm.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 9 列表格在 1440 下仅见前 6 列（付款说明被截断）+ 右侧固定操作列，**状态/创建时间 2 列不可见**且无可见横向滚动提示 | 高 | `base-paymentTerm.png`（可见列 vs DOM 9 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 9 列全部可达，390 下仅容器滚动 |
| `UX-02` | 更多菜单（D-18） | 更多菜单首项显示未解析模板文本 `{ row.status === '0' ? '停用' : '启用' }`，用户无法阅读 | 高 | `more-base-paymentTerm.png`；§3b | 新 UI 按行状态正常渲染「停用/启用」（D-18）：正常行「停用」、停用行「启用」；旧系统缺陷仅记录，不声称修复旧系统 |
| `UX-03` | 详情 Drawer | 抽屉较窄（约 460px），标签列被挤压致「条件编码」「付款比例」「创建时间」等竖向换行两行，阅读节奏差；详情无底部说明 | 中 | `detail-base-paymentTerm.png` | Drawer 宽 520px、标签列 `min-width` 且 `white-space:nowrap`，mobile 全宽；不虚构底部说明（证据无） |
| `UX-04` | 付款阶段 | 「添加阶段」仅一行按钮 + 说明，阶段行结构未采集；页面副标题强调阶段比例合计=100、序号连续、比例 0–100、无独立增删改接口，但表单内无合计/校验反馈 | 中 | `add-base-paymentTerm.png`；`base-paymentTerm.png` 副标题 | 设计静态 DEMO 阶段行（序号自动 + 比例(%) + 账期天数 + 删除）与实时合计显示；本地校验：比例合计=100、序号连续、比例 0–100（规则来自副标题文本，后端实现 UNVERIFIED）；阶段行结构标 UNVERIFIED |
| `UX-05` | 新增弹窗 | 9 字段 2 列无分组；付款周期为「选择或输入」组合控件、付款说明 textarea 与两个数值步进器混排；无错误摘要证据 | 低 | `add-base-paymentTerm.png` | 宽 Modal 840px + 分组 + label 在上；付款周期用文本 input（可输入，DEMO 建议值/占位）；付款阶段整行；错误摘要 + 首错聚焦 |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A 共享引擎（`prototype/pages/r5-list-engine.js`、`data-r5a-*`），所需最小扩展见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="base-payment-term" id="view-base-payment-term" data-page-key="base-payment-term" data-demo-view="true" hidden>`；面包屑「基础档案 / 付款条件」；`data-perm="base:paymentTerm:list"` 只作元数据（D-14）。
- `.page-head`（保留原页头结构）：Eyebrow `BASE · PAYMENT TERMS`、H1「付款条件管理」、说明「维护付款条件及分阶段付款比例；后端真实校验：阶段比例合计=100、序号从1连续、比例0-100；编码留空自动生成且唯一，名称不唯一；阶段明细随主条件保存，无独立增删改接口（本地静态原型，全部为 DEMO 演示数据）。」、`DEMO 演示数据` 徽标；右侧主操作「新增付款条件」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（3 字段 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）；行内「详情」→ 详情 Drawer；「更多」→ 菜单（停用/启用 + 删除）。无独立按钮条。
### 9.4.2 筛选与表格（9 列宽表 + 更多，D-18 正常渲染）
- 筛选：`[name="termCode"]` input（ph=条件编码）、`[name="termName"]` input（ph=条件名称）、`[name="status"]` select（全部/正常/停用，§3c 原样）；查询/重置回第 1 页；Enter 提交。
- 9 列全保留、顺序不变：ID（muted 等宽）、条件编码（mono 定宽）、条件名称（主文本弹性截断）、付款周期（文本，空 `-`）、付款比例（等宽右对齐，空 `-`）、付款说明（弹性截断 + `title`）、状态（`.tag-success 正常` / `.tag-neutral 停用`）、创建时间（等宽）、操作（`.is-actions` 右对齐，sticky right 候选，单行紧凑）。
- 行操作：`详情`（`detail`）、`编辑`（`edit`）、`更多`（`more`）；更多菜单 `#r5a-more-menu`：① **`停用`（正常行）/`启用`（停用行）**——按行状态渲染，修复旧系统模板文本缺陷（D-18）；② `删除`（danger + 分隔线）；Esc/外点关闭并返回触发按钮。
- DEMO：12 条中性记录（`DEMO_PT_01…12`、`示例付款条件 01…12`、付款周期 `月结`/`季结`/`预付`/`-`、付款比例 `100`/`30`/`-`、账期天数 `30`/`0`/`-`、付款说明 `示例付款说明 01…12`、付款阶段文案 `单阶段模式（按上方付款比例/账期生效），未配置分阶段明细`、状态 正常×10/停用×2、创建时间示例、备注「示例备注（DEMO）」、创建者「示例创建者」）；10 条/页 → 2 页（原页 3 条，DEMO 扩充仅用于演示分页与 9 列滚动）；分页「共 N 条（DEMO）」+ `10条/页` + 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 详情 Drawer（只读，B3）
- `#paymentterm-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="paymentterm-drawer-title"][hidden]`，右侧滑出，宽 `min(520px,100vw)`，body 内滚动；触发 `[data-r5a-row-action="detail"]`。
- 标题「付款条件详情」+ 关闭 X；只读键值表 11 项（顺序对齐 §2）：条件编码、条件名称、付款周期、付款比例、账期天数、付款阶段（值「单阶段模式（按上方付款比例/账期生效），未配置分阶段明细」）、付款说明、状态（Tag）、备注、创建者、创建时间；标签列 `min-width` + 不换行（修复 UX-03）；**无底部说明文案（证据无，不虚构）、无底部按钮、无编辑控件**；Esc/遮罩/X 关闭并焦点返回「详情」；滚动锁。
### 9.4.4 新增付款条件弹窗（宽 Modal 840px，D-16 9 字段 + 动态付款阶段）与安全占位
- `#paymentterm-modal.modal.wide-modal`（840px，2 列 → 窄屏 1 列，body 内滚动）；表单 `#paymentterm-form[data-r5a-form="base-payment-term"]`，4 组：**基本信息**：条件编码（input，ph=留空则按编码规则自动生成；帮助「留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。」）、`*条件名称`（input，ph=请输入条件名称）；**付款约定**：付款说明（textarea 整行，ph=如: 对账后 30 天内付款）、付款周期（input 文本，ph=选择或输入，如 月结30天（示例）；真实选项未采集 `UNVERIFIED`）、付款比例(%)（number，min=0，max=100，step=0.01）、账期天数（number，min=0，step=1）；**付款阶段**（整行，`field.type:'stages'`）：`[添加阶段]` 按钮（`data-r5a-action="add-stage"`）+ 说明「不配置阶段时按上方单值比例/账期生效」+ 阶段行容器 `#paymentterm-stages[data-r5a-stages]`；每行 `[data-r5a-stage-row]`：阶段序号（只读自动 1..n，`序号`）、付款比例(%)（number 0–100）、账期天数（number min 0）、删除按钮（`aria-label="删除阶段"`）；行尾显示「合计比例：N%（DEMO 校验需 = 100）」`aria-live`；删除行后序号自动连续重排；**不配置阶段时提交按单阶段模式**（不生成空行）；**状态与备注**：状态 radio（正常[默认]/停用）、备注（textarea，maxlength=500，`0 / 500` 计数）。
- 校验与提交（本地 DEMO，规则来自页面副标题/弹窗说明，`VERIFIED` 文本；后端实现 `UNVERIFIED`）：条件名称必填；付款比例 0–100、账期天数 ≥ 0（若填写）；存在阶段行时：各行比例 0–100、比例合计必须 = 100、序号自动连续（1..n）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；底部 取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）（「添加阶段」位于阶段分组内，不置底部）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#paymentterm-note-modal` 只读提示「编辑付款条件（未采集）」，按钮「知道了」，焦点返回；不复用新增弹窗冒充编辑。
- **更多·停用/启用**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「停用付款条件（演示）」/「启用付款条件（演示）」，描述含「真实启停规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存切换状态 + Toast「示例反馈：已更新本地 DEMO 状态（不执行真实操作）」。**更多·删除**：确认标题「删除付款条件（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）；原页面说明删除不检查下游引用」；确认后仅本地 DEMO 内存移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」。
### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch2b/base-payment-term-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH2B_DEMO['base-payment-term']）
window.SRM_R5_BATCH2B_DEMO = window.SRM_R5_BATCH2B_DEMO || {};
window.SRM_R5_BATCH2B_DEMO['base-payment-term'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { status: [{ value: '', label: '全部' }, { value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  rows: [ { id: 1, termCode: 'DEMO_PT_01', termName: '示例付款条件 01', payCycle: '月结', payRatio: '100', payDays: '30', payDesc: '示例付款说明 01', stageLabel: '单阶段模式（按上方付款比例/账期生效），未配置分阶段明细', status: '0', createdAt: '2026-12-20 09:00:00（示例）', remark: '示例备注（DEMO）', creator: '示例创建者', demo: true } /* …02–12；正常×10/停用×2 */ ],
  form: { statusOptions: [{ value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  detail: { kind: 'drawer', drawerId: 'paymentterm-drawer', title: '付款条件详情' }, // 无 bottom notice（证据无）
  moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }]
});
```
### 9.4.6 共享引擎复用与最小扩展（供 Prototyper lead）
- **分工**：复用 `prototype/pages/r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射；每页 worker 只写 `prototype/pages/base-payment-term.js` 与 `prototype/data/r5-batch2b/base-payment-term-demo.js`。
- **最小引擎扩展**：`①` `getData` 兼容 `window.SRM_R5_BATCH2B_DEMO`（`storeKey:'r5-batch2b'`）；`②` **`field.type:'stages'` 动态阶段行**（配置：`{name:'paymentStages', label:'付款阶段', type:'stages', addLabel:'添加阶段', help:'不配置阶段时按上方单值比例/账期生效', rowFields:[{key:'ratio',label:'付款比例(%)',type:'number',min:0,max:100,step:0.01},{key:'days',label:'账期天数',type:'number',min:0,step:1}], maxRows:6}`；引擎渲染 [添加阶段] 按钮 + 行容器 + 每行序号/输入/删除按钮 + 合计比例提示，删除后序号重排，`maxRows` 上限提示 DEMO；不提交任何真实数据）；`③` `create.customValidate(values)`（条件：阶段行存在时 比例合计=100、各行 0–100、序号连续；无阶段时需 0–100 单值校验；错误 `{field, message}` 合并进错误摘要）；`④` 详情 Drawer 宽度与标签列不换行由样式补充（`.r5a-drawer--wide` 或 `width:520`）。`moreMenu.toggleStatus` 已按行状态渲染 停用/启用（满足 D-18）；9 列/3 字段筛选/分页/`notes.edit` 沿用现有能力。
- **本页 hooks**：根 `[data-r5a-page="base-payment-term"]`；筛选 `form[data-r5a-filter="base-payment-term"]`（`name="termCode"|"termName"|"status"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count="base-payment-term"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="base-payment-term"]`/`[data-r5a-tbody="base-payment-term"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="base-payment-term"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size="base-payment-term"]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"|"edit"|"more"][data-row-id]`；更多 `#r5a-more-menu[data-r5a-more-menu="base-payment-term"]` 项 `[data-r5a-more-action="toggleStatus"|"delete"]`；详情 `#paymentterm-drawer[data-r5a-drawer="base-payment-term"]`；新增 `[data-r5a-action="open-create"]` → `#paymentterm-modal`/`#paymentterm-form`（字段 `#paymentterm-f-termCode|termName|payDesc|payCycle|payRatio|payDays|status|remark`；阶段 `#paymentterm-stages[data-r5a-stages]`、`[data-r5a-stage-row]`、添加 `[data-r5a-action="add-stage"]`、行内删除 `[data-r5a-action="remove-stage"]`、合计 `[data-r5a-stage-total]`）；提示 `#paymentterm-note-modal`；确认 `#r5a-confirm-modal`。配置：`pageKey:'base-payment-term', prefix:'paymentterm', breadcrumb:['基础档案','付款条件'], perm:'base:paymentTerm:list', filter, columns[9], statusMap, pagination:{pageSize:10, pageSizes:[10]}, rowActions:['detail','edit','more'], moreMenu:[{key:'toggleStatus'},{key:'delete',tone:'danger'}], create:{modalId:'paymentterm-modal', width:840, fields[9], stages:true, customValidate:'paymentterm'}, detail:{drawerId:'paymentterm-drawer', width:520, fields[11]}, noteDialogs:['edit'], demoDataKey:'base-payment-term'`。
### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 9 列全部可达（容器滚动 + 阴影提示）；1024×900 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、Drawer 全宽、弹窗全宽（阶段行在窄屏纵向堆叠）、更多菜单边缘内收、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+颜色、阶段行 `fieldset`/`legend` 或 `role="group"` + `aria-label="付款阶段第 N 行"`、添加/删除按钮 `aria-label`、合计 `aria-live`、更多菜单 `role="menu"`/`menuitem` + 键盘 + Esc + 焦点返回、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗/抽屉脚注「字段结构已采集（VERIFIED）；阶段行结构与交互未采集（UNVERIFIED），仅为本地演示」；付款条件编码/名称/说明/比例/账期全为中性 DEMO 值。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：付款阶段行真实结构/输入控件/删除与序号规则；付款周期真实选项与「选择或输入」控件行为；阶段比例合计/序号/比例范围校验后端实现；查询/分页/重置结果；编辑表单与回填；停用/启用/删除确认与结果（删除是否检查下游引用—页面说明为不检查）；新增提交校验/成功失败反馈；编码自动生成/唯一性、名称唯一性（页面说明名称不唯一）；其他角色权限；真实数据值。待 owner 确认（不阻塞）：付款阶段行采用静态 DEMO 行（序号自动 + 比例 + 账期天数 + 删除 + 合计提示）；宽 Modal 840px；详情 Drawer 520px 且无底部说明；9 列 sticky 操作列 + 容器滚动；DEMO 12 条分页。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 基础档案 > 付款条件；`/base/payment-term`；`base:paymentTerm:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-base-payment-term`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | H1「付款条件管理」+ 副标题（校验/编码/删除规则）+ 主按钮「+ 新增付款条件」；面包屑 | 页头/标题 | `.page-head` H1 + 说明 +「新增付款条件」+ DEMO 徽标；面包屑「基础档案 / 付款条件」 | 视图切换同步 | 保留原页头结构与两套名称（按证据） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：条件编码 input（ph=条件编码） | 关键字筛选 | `input[name="termCode"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：条件名称 input（ph=条件名称） | 关键字筛选 | `input[name="termName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：状态下拉（全部；正常/停用） | 枚举筛选 | `select[name="status"]`（全部/正常/停用） | 查询联动；重置回「全部」 | 保留 + 显式「全部」 | 覆盖 | `VERIFIED` |
| `F-06` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-07` | 页头「+ 新增付款条件」→ 9 字段弹窗（含付款阶段 other + 添加阶段） | 创建付款条件 | `#paymentterm-modal`（840px，2 列 4 分组）；9 字段一一对应 | 必填 + 数值/阶段校验 + 错误摘要；确定仅示例 Toast | 保留字段/控件/按钮语义；宽 Modal + 分组（UX-05） | 覆盖 9/9 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 付款阶段（「添加阶段」+ 单值模式说明） | 分阶段付款配置 | `field.type:'stages'`：`[添加阶段]` 按钮 + 阶段行（序号/比例/账期/删除）+ 合计提示 + 单阶段说明 | 添加本地 DEMO 行；删除重排序号；本地校验合计=100/比例 0–100；不真实提交 | 保留按钮/说明；阶段行结构按规则设计（标 UNVERIFIED，UX-04） | 覆盖（DEMO 演示） | 按钮/说明 `VERIFIED` / 行结构 `UNVERIFIED` |
| `F-09` | 表格 9 列 | 列表展示 | `.data-table[data-r5a-table="base-payment-term"]` 9 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；9 列可达 | 保留列/顺序（9 列）；修复状态/创建时间不可见（UX-01） | 覆盖 9/9 | `VERIFIED` |
| `F-10` | 状态 Tag「正常」 | 状态展示 | `.tag-success 正常` / `.tag-neutral 停用` | 按 DEMO 渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-11` | 行内「详情」→ Drawer「付款条件详情」11 字段（含付款阶段文案） | 只读详情 | `#paymentterm-drawer`（右侧 Drawer 520px，只读 11 项，无底部说明，无按钮） | 点击「详情」打开；Esc/遮罩/X 关闭并返回焦点 | 保留字段/阶段文案；加宽 Drawer 修复标签换行（UX-03）；不虚构说明 | 覆盖 11/11 项 | `VERIFIED` 结构 |
| `F-12` | 行内「编辑」 | 行编辑（未采集） | `.link-btn` 编辑 → `#paymentterm-note-modal` 只读提示 | 仅提示「编辑表单/回填未采集（UNVERIFIED）」 | 保留入口 + 安全占位 | 覆盖（安全占位） | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-13` | 行内「更多▾」→ 停用/启用（旧模板文本）+ 删除 | 启停/删除（未点击；旧 D-18 缺陷） | `[data-r5a-row-action="more"]` → `#r5a-more-menu`：首项按行状态显示「停用」/「启用」、删除（danger） | 停用↔启用/删除 → 确认 Modal + 本地 DEMO 状态切换/移除 + Toast | **修复 D-18 模板文本**（新 UI 正常渲染 停用/启用）；保留菜单项 + danger 分隔（UX-02） | 覆盖 2/2 | 缺陷 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-14` | 分页（共 3 条/10条/页/页码/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；筛选回页 1 | 保留含每页条数下拉（仅已采集选项） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限 `base:paymentTerm:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-17` | 顶部多页签「付款条件」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-payment-term-1440x1000.png` | `#view-base-payment-term` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch2b/base-payment-term-390x844.png` | `#view-base-payment-term` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-payment-term-stages-1440x1000.png` | `#view-base-payment-term` 弹窗/抽屉/树/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-payment-term-stage-validation-1440x1000.png` | `#view-base-payment-term` 弹窗/抽屉/树/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 2B 八页验收 **786/786 PASS**（每视口 262 项；1440×1000 / 1024×900 / 390×844 全通过）；同轮回归 **234/234 PASS**（每视口 78 项：Batch 2A 8 页引擎核心 + Batch 2.1 用户管理 + Batch 1 核心 + foundation/design-demo）。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。
> QA 修复后复验（2026-12-23）：两页三视口验收 **93/93 PASS**（每视口 31 项，含 number `max` 输出与越界阻断、阶段行 id 唯一/标签绑定/增删重排后唯一）；同轮公共引擎回归 **288/288 PASS**（每视口 96 项：Batch 2A 8 页、Batch 2B 8 页、Batch 2.1 用户页、消息页确认、foundation/design-demo、占位页）。修复点：number 字段输出 `max`；付款阶段行输入 id/label for 改为带作用域与行索引的唯一值（`r5a-stage-<pageKey>-<field>-<rowIdx>-<key>`），增删/重排后仍全局唯一且标签精确绑定对应行。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗或 Drawer/校验/焦点/行操作/更多菜单/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 3 字段筛选、9 列；更多菜单停用/启用按行状态渲染；详情 Drawer 11 字段 / 520px / 无底部说明 / 标签不换行；840px 新增 9 字段 4 组，含付款阶段动态行（[添加阶段]/删除/序号自动重排/合计比例 aria-live）与自定义校验（合计=100、各行 0~100、序号连续）。三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：阶段行动态增删/序号重排/合计=100 校验、9 列、11 字段 Drawer 520px |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | canonical `base-payment-term` 导航/面包屑/H1/`data-perm="base:paymentTerm:list"`；3 筛选；9 列全部可达；更多停用/启用正常无模板文本；详情 Drawer 11 字段（含付款阶段「单阶段模式…未配置分阶段明细」）+ 无底部说明 + 标签不换行；840px 9 字段新增：条件编码/*条件名称/付款说明/付款周期文本+DEMO 占位/付款比例 0–100/账期天数/状态/付款阶段动态行（添加/删除/序号 1..n 重排/合计比例 aria-live/单阶段说明）/备注 0/500；校验：有阶段行时比例合计=100、每行 0–100、序号连续；10 条/页下拉；真实写入/编辑回填/提交结果/其他角色权限等未验证项保持 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；未验证行为未冒充真实；写入类操作仅只读提示/确认弹窗/本地 DEMO 安全占位；D-18 缺陷页新 UI 正常按行状态渲染「停用/启用」、无 `{ row.status` 模板文本 |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置（按页证据）；三视口实测行操作 Modal/Drawer 取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁；新增表单必填/自定义校验/错误摘要/首错聚焦/有效提交仅 Toast 不写表格；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位且与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表/表格仅在容器内滚动、sticky 操作列；弹窗/抽屉不溢出；Logo 170×24；本地 49 个 `file://` 资源（文档、CSS、JS、8 页数据模块、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 2B 设计；本页 §9.6 截图全部存在且为 DEMO 数据；28 张 r5-batch2b 截图均为 DEMO（无视觉变化未重拍，引用完整）；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实公司/部门/工厂/仓库/物料/人员/电话/金额/税率等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch 2A/2.1/1 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 183/183 通过（三视口）；首轮独立 QA 1370 项：1364 通过、2 页缺陷（taxRate/paymentTerm）；修复后独立复核 1370/1370 全通过 + 修复专项 48/48；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23；无凭据/外部请求/真实写入 |
| 缺陷与复验记录 | `QA-01 已修复并复验通过` | 本页缺陷：`#paymentterm-f-payRatio` 缺原生 `max` + 付款阶段行动态 id 重复；共享引擎补 max 输出，实测 min=0/max=100/step=0.01；stage id 改为含 pageKey/fieldName/rowIdx/key 且 label 精确绑定；增删重排后 id 唯一、序号/合计 aria-live/100% 校验正常；三视口 183/183 通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/详情 Drawer/新增弹窗/更多菜单缺陷观察；阶段行结构 `UNVERIFIED`） | 见 §9.1；D-18 旧缺陷仅记录 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-23） | 本地静态原型完成：`prototype/pages/base-paymentTerm.js` + `prototype/data/r5-batch2b/base-paymentTerm-demo.js` + 共享 `r5-list-engine.js`（E1–E10 扩展）/ `r5-batch2b.css`；自测 786/786 PASS（见 §9.7）；独立 QA 首轮 1370 项（1364 通过/2 页缺陷）→ 修复后独立复核 1370/1370 通过（本页 183/183，修复专项 48/48），详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实写入/编辑回填/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
