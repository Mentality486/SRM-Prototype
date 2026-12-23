# 页面级交付记录 · `base-tax-rate`（基础档案 / 税率管理；记录文件名按任务为 `base-taxRate.md`）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 2B（组织树 + 基础档案主数据第二批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-23；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `base-tax-rate` / 税率管理（任务与记录文件名用 `base-taxRate`，仓库导航/矩阵既有 Page Key 为 `base-tax-rate`；新 UI 视图/模块/数据键统一用 canonical `base-tax-rate`，避免与 `navigation-real.js` 脱节） |
| 所属模块 / 原菜单 | 基础档案 / 基础档案 > 税率管理（MENU_TREE 排序 8） |
| 原路由 / 组件 / 权限标识 | `/base/tax-rate` · `base/taxRate/index` · `base:taxRate:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「基础档案 > 税率管理」→ `data-view="base-tax-rate"` / `#view-base-tax-rate` / `data-page-key="base-tax-rate"`；导航 leaf id `base-tax-rate` 的 `data-view-target` 由 `real-placeholder` 映射为 `base-tax-rate`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（页头 + **「按业务日期解析适用税率」面板** + 2 字段筛选 + 8 列 + 10条/页分页）+ 只读详情 Drawer（B3）+ 行内「更多」菜单（**停用/启用按行状态渲染，修复 D-18 模板缺陷** + 删除）+ B4 新增表单（宽 Modal 760px，D-16 6 字段中等表单 + 数值/日期条件校验） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-23） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统页头/副标题/解析面板文案/2 字段筛选/8 列/行操作/更多菜单（模板文本缺陷）/详情 Drawer 字段/新增弹窗 6 字段与帮助文本 `VERIFIED`；解析实际结果/交互、查询/详情/编辑/停用启用/删除/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-23（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 基础档案表·税率管理行、§2 详情「税率详情」、§3 新增税率、§3b 更多菜单、§3c 状态选项；`raw/pages/base-taxRate-ex.txt`、`raw/v2/detail-base-taxRate.txt`、`raw/v2/add-base-taxRate.txt`、`raw/v2/more-base-taxRate.txt`、`raw/v2/opts-base-taxRate.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/base-taxRate.png`（列表，3 行；1440 下「创建时间」列被右侧固定操作列遮挡仅露局部）、`detail-base-taxRate.png`（详情 Drawer）、`add-base-taxRate.png`（新增弹窗）、`more-base-taxRate.png`（更多菜单：首项显示未解析模板文本，底部可见横向滚动条）；截图含真实税率名称/值/日期，本记录与原型不抄录（`VERIFIED`） |
| 列表页观察 | 页头 H1「税率管理」+ 副标题「维护企业适用税率及有效区间，供价格库引用与按业务日期解析。当前版本无税率编码、无按日期筛选，税率值按小数保存（0.13 表示 13%）。」+ 右上「+ 新增税率」主按钮；面包屑「基础档案>税率管理」；**「按业务日期解析适用税率」面板**：标题 + 日期输入[ph=按业务日期查适用税率] + 主按钮「解析」 + 规则说明「解析规则：后端按「已启用 + 生效日期≤业务日期 + 未失效」匹配唯一税率；若该日期没有匹配记录，请先在列表中新增一条覆盖该日期的有效税率。不得用前端硬编码模拟解析结果。」；筛选单行：税率名称[input ph=税率名称（模糊）]、状态[select ph=全部；选项 正常/停用] + 「搜索」「重置」；表格 8 列：ID、税率名称、税率值、生效日期、失效日期、状态、创建时间、操作；税率值列为百分比文本（如 `6.00%`）；生效日期/失效日期显示日期或「长期/长期有效」「未配置」；首屏 3 行；操作列「详情」「编辑」「更多▾」；分页「共 3 条 10条/页 1 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 详情 Drawer「税率详情」 | 右侧抽屉，标题「税率详情」+ 关闭 X；只读键值表 10 项：税率名称、税率值（百分比文本）、生效日期、失效日期、状态（Tag 正常）、备注、创建者、创建时间、更新者、更新时间；底部关联说明「关联说明：价格库（base_price.tax_rate_id）已真实引用税率档案；询价/比价/订单按业务日期解析税率服务已实现但业务模块尚未调用；采购需求/订单当前未引用税率档案。本页不展示任何虚构的引用统计。」；无底部按钮（`VERIFIED` 字段/结构） |
| 新增税率弹窗（仅打开后取消）及更多菜单 | 弹窗「新增税率」：`*税率名称`[input ph=如 13%增值税；帮助「必填，全系统唯一，最多 50 字符」]、`*税率值`[number；帮助「小数形式，0~1，最多 6 位小数；13% 请填 0.13」]、`*生效日期`[date；帮助「必填；未配置生效日期的税率无法被按日期解析命中」]、失效日期[date；帮助「可空表示长期有效；不能早于生效日期」]、状态[radio 正常(默认)/停用；帮助「仅「正常」状态的税率参与按日期解析」]、备注[textarea 0/500]；底部「取消」「确定」；「更多」菜单首项为**未解析模板文本** `{ row.status === '0' ? '停用' : '启用' }` +「删除」（旧系统缺陷，仅打开查看）（`VERIFIED` 结构/帮助文本/缺陷观察） |
| 证据差异与限制 | 页面副标题说明「当前版本无税率编码、无按日期筛选」→ 不增加税率编码列/按日期筛选，仅保留解析面板的业务日期输入；**D-18 旧缺陷**：更多首项模板文本（仅记录，新 UI 按行状态正常渲染 停用/启用，不声称修复旧系统）；解析按钮点击后的真实行为/结果/错误反馈未采集（`UNVERIFIED`，且界面明确「不得用前端硬编码模拟解析结果」→ 新 UI 不计算/不显示任何解析结果）；`raw` filters 末项 `"[]"` 为残留；编辑/停用启用/删除/查询/分页/提交结果未采集；不抄录真实税率名称与业务数值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 基础档案 > 税率管理；`/base/tax-rate`；`base:taxRate:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 页头/面包屑 | H1「税率管理」+ 副标题（有效区间/小数保存说明）+ 主按钮「+ 新增税率」；面包屑「基础档案>税率管理」 | 页面加载 | `base-taxRate.png` | `VERIFIED` |
| `F-03` | 解析面板 | 「按业务日期解析适用税率」：日期输入[ph=按业务日期查适用税率] + 「解析」按钮 + 解析规则说明（后端匹配规则、不得前端硬编码模拟） | 页头下方独立卡片 | `base-taxRate.png` | `VERIFIED`（面板/文案） |
| `F-04` | 解析行为 | 「解析」点击后的请求、结果展示/无匹配提示/错误反馈均未采集 | 「解析」按钮 | `FUNCTION_INVENTORY.md` allbtns；§7 | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-05` | 筛选：税率名称 | 文本输入（模糊），ph=税率名称（模糊） | 筛选卡 | `base-taxRate-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-06` | 筛选：状态 | 下拉 ph=全部；选项 正常/停用 | 筛选卡 | `opts-base-taxRate.txt` | `VERIFIED` 选项 |
| `F-07` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `base-taxRate.png`；`FUNCTION_INVENTORY.md` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-08` | 新增税率入口 + 弹窗 | 页头「+ 新增税率」；弹窗 6 字段（3 必填；税率值 0~1 小数；生效/失效日期 date；状态 radio；备注 0/500）+ 帮助文本 + 取消/确定；仅打开/取消 | 页头 | `add-base-taxRate.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-09` | 表格列 | 8 列：ID、税率名称、税率值、生效日期、失效日期、状态、创建时间、操作 | 主内容区 | `base-taxRate-ex.txt` | `VERIFIED` |
| `F-10` | 状态标签 | 状态列 Tag「正常」（详情亦见） | 状态列 | `base-taxRate.png`；`detail-base-taxRate.png` | `VERIFIED`（已观察） |
| `F-11` | 详情入口 + Drawer | 行内「详情」→ 右侧 Drawer「税率详情」10 字段 + 底部关联说明，无按钮 | 操作列 | `detail-base-taxRate.png`；§2 | `VERIFIED` 结构 |
| `F-12` | 行内编辑 | 行内「编辑」（未点击；表单/回填未采集） | 操作列 | `FUNCTION_INVENTORY.md`；`base-taxRate.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-13` | 更多菜单（停用/启用 + 删除） | 行内「更多▾」→ 首项为未解析模板文本（旧缺陷 D-18）+「删除」；真实渲染/点击未采集 | 操作列 | `more-base-taxRate.png`；§3b | `VERIFIED` 缺陷观察 / 流程 `UNVERIFIED` |
| `F-14` | 分页 | 共 3 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | `base-taxRate.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限/可见性 | `base:taxRate:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error（解析面板无匹配态亦未观察） | — | §7 | `UNVERIFIED`（设计补充） |
| `F-17` | 全局 Shell | 顶部多页签「税率管理」；手风琴侧栏 | 全局框架 | `base-taxRate.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格列遮挡 | 8 列表格在 1440 下「创建时间」列被右侧固定操作列遮挡仅露局部（`20...`），无明确横向滚动提示（需横向滚动才能完整查看）；底部滚动条在更多菜单截图中可见 | 中 | `base-taxRate.png`；`more-base-taxRate.png` | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 8 列全部可达，390 下仅容器滚动 |
| `UX-02` | 更多菜单（D-18） | 更多菜单首项显示未解析模板文本 `{ row.status === '0' ? '停用' : '启用' }`，用户无法阅读 | 高 | `more-base-taxRate.png`；§3b | 新 UI 按行状态正常渲染「停用/启用」（D-18）：正常行「停用」、停用行「启用」；旧系统缺陷仅记录，不声称修复旧系统 |
| `UX-03` | 解析面板 | 解析面板含日期输入 + 「解析」按钮 + 3 行长段规则说明，与筛选卡/表格卡三层卡片堆叠；解析按钮点击结果/无匹配提示未采集，且界面明示不得前端硬编码模拟 | 中 | `base-taxRate.png` | 保留独立解析面板卡片与全部文案；「解析」仅做本地只读提示（不计算/不显示任何税率结果），无日期时给出本地提示；解析规则原文保留 |
| `UX-04` | 税率值单位不一致 | 列表/详情以百分比展示（`6.00%`），表单录入为 0~1 小数（0.13 表示 13%），页面副标题/帮助文本需重复解释，易误填 | 中 | `base-taxRate.png`；`add-base-taxRate.png`；`detail-base-taxRate.png` | 列表/详情保持百分比展示（证据）；表单帮助明确「0~1 小数，13% 请填 0.13」，本地校验 0~1 且最多 6 位小数（规则来自帮助文本，后端实现 UNVERIFIED） |
| `UX-05` | 新增弹窗 | 6 字段 2 列无分组；4 段帮助小字分列在字段下方（名称/税率值/生效日期/失效日期/状态）；无错误摘要证据 | 低 | `add-base-taxRate.png` | 宽 Modal 760px + 3 分组 + label 在上 + 帮助整行可读；错误摘要 + 首错聚焦 |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A 共享引擎（`prototype/pages/r5-list-engine.js`、`data-r5a-*`），所需最小扩展见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="base-tax-rate" id="view-base-tax-rate" data-page-key="base-tax-rate" data-demo-view="true" hidden>`；面包屑「基础档案 / 税率管理」；`data-perm="base:taxRate:list"` 只作元数据（D-14）。
- `.page-head`（保留原页头结构）：Eyebrow `BASE · TAX RATES`、H1「税率管理」、说明「维护企业适用税率及有效区间，供价格库引用与按业务日期解析（本地静态原型，全部为 DEMO 演示数据）。」、`DEMO 演示数据` 徽标；右侧主操作「新增税率」（`data-r5a-action="open-create"`）。
- 顺序：**解析面板**（独立 `.card`，见 §9.4.2）→ 筛选卡（2 字段 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）；行内「详情」→ 详情 Drawer；「更多」→ 菜单（停用/启用 + 删除）。无独立按钮条、无税率编码列、无按日期筛选（副标题说明）。
### 9.4.2 解析面板与筛选/表格（8 列）
- **解析面板**（页面级，非行内动作）：`[data-r5a-top-panel="tax-parse"]`，标题「按业务日期解析适用税率」；`input[type="date"]#taxrate-parse-date[name="businessDate"]`（label「业务日期」，aria-label/placeholder 对齐「按业务日期查适用税率」）+ 主按钮「解析」（`[data-r5a-action="parse-tax"]`，`aria-haspopup="dialog"`）；规则说明原文保留「解析规则：后端按「已启用 + 生效日期≤业务日期 + 未失效」匹配唯一税率；若该日期没有匹配记录，请先在列表中新增一条覆盖该日期的有效税率。不得用前端硬编码模拟解析结果。」；**点击「解析」**：未选日期 → 本地提示「请先选择业务日期（DEMO）」；已选日期 → 打开只读 dialog `#taxrate-parse-modal`（标题「解析适用税率（未采集）」），说明「后端解析服务的行为与返回结果未采集（UNVERIFIED）。按原页面规则不得在前端硬编码模拟解析结果，本原型不计算、不展示任何税率结果。」按钮「知道了」，焦点返回；**不发起请求、不显示任何解析结果/命中税率**。
- 筛选：`[name="taxName"]` input（label「税率名称」，ph=税率名称（模糊））、`[name="status"]` select（全部/正常/停用，§3c 原样）；查询/重置回第 1 页；Enter 提交。
- 8 列全保留、顺序不变：ID（muted 等宽）、税率名称（主文本）、税率值（等宽右对齐，百分比文本如 `6.00%`）、生效日期（等宽，`YYYY-MM-DD` 或「未配置」）、失效日期（等宽，`YYYY-MM-DD` 或「长期有效」）、状态（`.tag-success 正常` / `.tag-neutral 停用`）、创建时间（等宽）、操作（`.is-actions` 右对齐，sticky right 候选，单行紧凑）。
- 行操作：`详情`（`detail`）、`编辑`（`edit`）、`更多`（`more`）；更多菜单 `#r5a-more-menu`：① **`停用`（正常行）/`启用`（停用行）**——按行状态渲染，修复旧系统模板文本缺陷（D-18）；② `删除`（danger + 分隔线）；Esc/外点关闭并返回触发按钮。
- DEMO：12 条中性记录（`示例税率 01…12`、税率值 `0.06`–`0.13` 等并附展示文本 `6.00%` 等、生效日期 `2026-01-01`×8/`2025-07-01`×2/未配置×2、失效日期 `长期有效`×8/`2026-12-31`×4、状态 正常×10/停用×2、创建时间示例、备注「示例备注（DEMO）」）；10 条/页 → 2 页（原页 3 条，DEMO 扩充仅用于演示分页与 8 列滚动）；分页「共 N 条（DEMO）」+ `10条/页` + 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 详情 Drawer（只读，B3）
- `#taxrate-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="taxrate-drawer-title"][hidden]`，右侧滑出，宽 `min(480px,100vw)`，body 内滚动；触发 `[data-r5a-row-action="detail"]`。
- 标题「税率详情」+ 关闭 X；只读键值表 10 项（顺序对齐 §2）：税率名称、税率值（百分比文本）、生效日期、失效日期、状态（Tag）、备注、创建者、创建时间、更新者、更新时间；底部 `.notice` 保留原说明「关联说明：价格库（base_price.tax_rate_id）已真实引用税率档案；询价/比价/订单按业务日期解析税率服务已实现但业务模块尚未调用；采购需求/订单当前未引用税率档案。本页不展示任何虚构的引用统计。」；**无底部按钮、无编辑控件、无虚构引用统计**；Esc/遮罩/X 关闭并焦点返回「详情」；滚动锁。
### 9.4.4 新增税率弹窗（宽 Modal 760px，D-16 6 字段）与安全占位
- `#taxrate-modal.modal.wide-modal`（760px，2 列 → 窄屏 1 列，body 内滚动）；表单 `#taxrate-form[data-r5a-form="base-tax-rate"]`，3 组：**基本信息**：`*税率名称`（input，ph=如 13%增值税；帮助「必填，全系统唯一，最多 50 字符」）、`*税率值`（number，min=0，max=1，step=0.000001；帮助「小数形式，0~1，最多 6 位小数；13% 请填 0.13」）；**有效期间**：`*生效日期`（type=date；帮助「必填；未配置生效日期的税率无法被按日期解析命中」）、失效日期（type=date；帮助「可空表示长期有效；不能早于生效日期」）；**状态与备注**：状态 radio（正常[默认]/停用；帮助「仅「正常」状态的税率参与按日期解析」）、备注（textarea，maxlength=500，`0 / 500` 计数）。
- 校验与提交：3 项必填（税率名称/税率值/生效日期）；**本地条件校验**：税率值 0~1 且最多 6 位小数；失效日期非空时不得早于生效日期（规则来自界面帮助文本，`VERIFIED` 文本；后端实现 `UNVERIFIED`）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#taxrate-note-modal` 只读提示「编辑税率（未采集）」，按钮「知道了」，焦点返回；不复用新增弹窗冒充编辑。
- **更多·停用/启用**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「停用税率（演示）」/「启用税率（演示）」，描述含「真实启停规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存切换状态 + Toast「示例反馈：已更新本地 DEMO 状态（不执行真实操作）」。**更多·删除**：确认标题「删除税率（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」。
### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch2b/base-tax-rate-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH2B_DEMO['base-tax-rate']）
window.SRM_R5_BATCH2B_DEMO = window.SRM_R5_BATCH2B_DEMO || {};
window.SRM_R5_BATCH2B_DEMO['base-tax-rate'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { status: [{ value: '', label: '全部' }, { value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  rows: [ { id: 1, taxName: '示例税率 01', taxValue: '0.06', taxValueLabel: '6.00%', effectiveDate: '2026-01-01', effectiveLabel: '2026-01-01', expireDate: '', expireLabel: '长期有效', status: '0', createdAt: '2026-12-20 09:00:00（示例）', remark: '示例备注（DEMO）', creator: '示例创建者', updater: '-', updatedAt: '-', demo: true } /* …02–12；正常×10/停用×2 */ ],
  form: { statusOptions: [{ value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  detail: { kind: 'drawer', drawerId: 'taxrate-drawer', title: '税率详情', notice: '关联说明：价格库（base_price.tax_rate_id）已真实引用税率档案；询价/比价/订单按业务日期解析税率服务已实现但业务模块尚未调用；采购需求/订单当前未引用税率档案。本页不展示任何虚构的引用统计。' },
  moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }]
});
```
### 9.4.6 共享引擎复用与最小扩展（供 Prototyper lead）
- **分工**：复用 `prototype/pages/r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射；每页 worker 只写 `prototype/pages/base-tax-rate.js` 与 `prototype/data/r5-batch2b/base-tax-rate-demo.js`。
- **最小引擎扩展**：`①` `getData` 兼容 `window.SRM_R5_BATCH2B_DEMO`（`storeKey:'r5-batch2b'`，先查 2B 再查 2A）；`②` `type:'date'` 表单字段（`<input type="date">`，沿用既有 `f.value`/`required`/`help`/`aria-describedby`）；`③` `config.topPanel`（页头下、筛选卡上渲染一个 `.card` 面板：`{ kind:'parse', id:'taxrate-parse', title, dateLabel, placeholder, buttonLabel:'解析', help, note:{modalId:'taxrate-parse-modal', title, desc} }`，点击按钮仅打开既有只读 note 弹窗，不计算/不请求）；`④` `create.customValidate(values)`（可选纯函数：税率值 0~1/最多 6 位小数、失效日期 ≥ 生效日期），错误合并进摘要与 `[data-r5a-error-for]`。`moreMenu.toggleStatus` 已按行状态渲染 停用/启用（满足 D-18）；`detail` 10 字段 + notice 沿用现有能力。
- **本页 hooks**：根 `[data-r5a-page="base-tax-rate"]`；解析面板 `[data-r5a-top-panel="taxrate-parse"]`、日期 `#taxrate-parse-date`、按钮 `[data-r5a-action="parse-tax"]`、只读提示 `#taxrate-parse-modal`；筛选 `form[data-r5a-filter="base-tax-rate"]`（`name="taxName"|"status"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count="base-tax-rate"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="base-tax-rate"]`/`[data-r5a-tbody="base-tax-rate"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="base-tax-rate"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size="base-tax-rate"]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"|"edit"|"more"][data-row-id]`；更多 `#r5a-more-menu[data-r5a-more-menu="base-tax-rate"]` 项 `[data-r5a-more-action="toggleStatus"|"delete"]`（首项按行状态显示 停用/启用）；详情 `#taxrate-drawer[data-r5a-drawer="base-tax-rate"]`；新增 `[data-r5a-action="open-create"]` → `#taxrate-modal`/`#taxrate-form`（字段 `#taxrate-f-taxName|taxValue|effectiveDate|expireDate|status|remark`）；提示 `#taxrate-note-modal`；确认 `#r5a-confirm-modal`。配置：`pageKey:'base-tax-rate', prefix:'taxrate', breadcrumb:['基础档案','税率管理'], perm:'base:taxRate:list', topPanel:{kind:'parse', id:'taxrate-parse', modalId:'taxrate-parse-modal'}, filter, columns[8], statusMap, pagination:{pageSize:10, pageSizes:[10]}, rowActions:['detail','edit','more'], moreMenu:[{key:'toggleStatus'},{key:'delete',tone:'danger'}], create:{modalId:'taxrate-modal', width:760, fields[6], customValidate:'taxrate'}, detail:{drawerId:'taxrate-drawer', fields[10]}, noteDialogs:['edit'], demoDataKey:'base-tax-rate'`。
### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 8 列全部可达（容器滚动 + 阴影提示）；1024×900 解析面板/筛选卡自适应，容器横向滚动；390×844 解析面板单列（日期 + 解析按钮换行）、筛选单列、表格仅 `.table-scroll` 容器横向滚动、Drawer 全宽、弹窗全宽、更多菜单边缘内收、分页换行、无页面级横向溢出。无障碍：label 关联、日期/按钮有可读标签、表格 `caption`+region+`tabindex="0"`、Tag 文字+颜色、更多菜单 `role="menu"`/`menuitem` + 键盘 + Esc + 焦点返回、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗/抽屉脚注「字段结构已采集（VERIFIED）；交互/提交行为未验证（UNVERIFIED）」；解析面板内注明「解析行为未采集（UNVERIFIED），不模拟结果」；税率名称/数值/日期全为中性 DEMO 值。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：解析按钮真实行为/请求参数/结果/无匹配提示/错误反馈；日期格式与生效/失效边界判定（后端）；查询/分页/重置结果；编辑表单与回填；停用/启用/删除确认与结果；新增提交校验/成功失败反馈；税率值 0~1 与最多 6 位小数、名称唯一性/50 字符、失效日期 ≥ 生效日期后端校验；其他角色权限；真实税率数据值。待 owner 确认（不阻塞）：解析面板文案原文与「只读提示不计算结果」占位；宽 Modal 760px 与 3 分组；8 列 sticky 操作列 + 容器滚动；DEMO 12 条分页与「未配置生效日期/长期有效」示例行。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 基础档案 > 税率管理；`/base/tax-rate`；`base:taxRate:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-base-tax-rate`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | H1「税率管理」+ 副标题 + 主按钮「+ 新增税率」；面包屑 | 页头/标题 | `.page-head` H1 + 说明 +「新增税率」+ DEMO 徽标；面包屑「基础档案 / 税率管理」 | 视图切换同步 | 保留原页头结构 + DEMO 标注 | 覆盖 | `VERIFIED` |
| `F-03` | 解析面板（日期输入 + 解析按钮 + 解析规则） | 按业务日期解析适用税率 | `[data-r5a-top-panel="taxrate-parse"]`：date 输入 +「解析」按钮 + 规则原文 | 日期空→本地提示；已选→只读提示（不计算/不显示结果） | 保留面板/文案；安全占位（UX-03） | 覆盖（安全占位） | `VERIFIED` 面板 / 行为 `UNVERIFIED` |
| `F-04` | 「解析」按钮点击行为 | 解析请求/结果（未采集） | `#taxrate-parse-modal` 只读说明 | 仅显示「行为未采集（UNVERIFIED），不模拟结果」 | 保留入口 + 不编造解析结果 | 覆盖（安全占位） | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-05` | 筛选：税率名称 input（模糊） | 关键字筛选 | `input[name="taxName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-06` | 筛选：状态下拉（全部；正常/停用） | 枚举筛选 | `select[name="status"]`（全部/正常/停用） | 查询联动；重置回「全部」 | 保留 + 显式「全部」 | 覆盖 | `VERIFIED` |
| `F-07` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-08` | 页头「+ 新增税率」→ 6 字段弹窗（税率值 number/日期 date/帮助） | 创建税率 | `#taxrate-modal`（760px，2 列 3 分组）；6 字段一一对应 | 3 必填 + 数值/日期条件校验 + 错误摘要；确定仅示例 Toast | 保留字段/控件/帮助语义；宽 Modal + 分组（UX-05） | 覆盖 6/6 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-09` | 表格 8 列 | 列表展示 | `.data-table[data-r5a-table="base-tax-rate"]` 8 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；8 列可达 | 保留列/顺序；修复创建时间遮挡（UX-01） | 覆盖 8/8 | `VERIFIED` |
| `F-10` | 状态 Tag「正常」 | 状态展示 | `.tag-success 正常` / `.tag-neutral 停用` | 按 DEMO 渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-11` | 行内「详情」→ Drawer「税率详情」10 字段 + 关联说明 | 只读详情 | `#taxrate-drawer`（右侧 Drawer，480px，只读 10 项 + 底部说明，无按钮） | 点击「详情」打开；Esc/遮罩/X 关闭并返回焦点 | 保留字段/说明；移动端全宽 | 覆盖 10/10 项 | `VERIFIED` 结构 |
| `F-12` | 行内「编辑」 | 行编辑（未采集） | `.link-btn` 编辑 → `#taxrate-note-modal` 只读提示 | 仅提示「编辑表单/回填未采集（UNVERIFIED）」 | 保留入口 + 安全占位 | 覆盖（安全占位） | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-13` | 行内「更多▾」→ 停用/启用（旧模板文本）+ 删除 | 启停/删除（未点击；旧 D-18 缺陷） | `[data-r5a-row-action="more"]` → `#r5a-more-menu`：首项按行状态显示「停用」/「启用」、删除（danger） | 停用↔启用/删除 → 确认 Modal + 本地 DEMO 状态切换/移除 + Toast | **修复 D-18 模板文本**（新 UI 正常渲染 停用/启用）；保留菜单项 + danger 分隔（UX-02） | 覆盖 2/2 | 缺陷 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-14` | 分页（共 3 条/10条/页/页码/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；筛选回页 1 | 保留含每页条数下拉（仅已采集选项） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限 `base:taxRate:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-17` | 顶部多页签「税率管理」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-tax-rate-1440x1000.png` | `#view-base-tax-rate` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch2b/base-tax-rate-390x844.png` | `#view-base-tax-rate` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-tax-rate-parse-modal-1440x1000.png` | `#view-base-tax-rate` 弹窗/抽屉/树/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 2B 八页验收 **786/786 PASS**（每视口 262 项；1440×1000 / 1024×900 / 390×844 全通过）；同轮回归 **234/234 PASS**（每视口 78 项：Batch 2A 8 页引擎核心 + Batch 2.1 用户管理 + Batch 1 核心 + foundation/design-demo）。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。
> QA 修复后复验（2026-12-23）：两页三视口验收 **93/93 PASS**（每视口 31 项，含 number `max` 输出与越界阻断、阶段行 id 唯一/标签绑定/增删重排后唯一）；同轮公共引擎回归 **288/288 PASS**（每视口 96 项：Batch 2A 8 页、Batch 2B 8 页、Batch 2.1 用户页、消息页确认、foundation/design-demo、占位页）。修复点：number 字段输出 `max`；付款阶段行输入 id/label for 改为带作用域与行索引的唯一值（`r5a-stage-<pageKey>-<field>-<rowIdx>-<key>`），增删/重排后仍全局唯一且标签精确绑定对应行。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗或 Drawer/校验/焦点/行操作/更多菜单/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 页面级「按业务日期解析适用税率」面板（日期 + 解析 + 规则原文；空日期仅本地提示；已选日期打开只读 #taxrate-parse-modal，不计算不展示任何结果）；2 字段筛选、8 列；更多菜单按行状态渲染 停用/启用；详情 Drawer 10 字段 + 关联说明；760px 新增 6 字段 3 组，自定义校验 0~1 / 最多 6 位小数 / 失效日期≥生效日期。三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：解析只读不计算结果、更多无模板文本、8 列、6 字段数值/日期校验 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | canonical `base-tax-rate` 导航/面包屑/H1/`data-perm="base:taxRate:list"`；顶部解析面板（日期 input + 解析 + 规则原文；空日期本地提示；有日期仅只读 `#taxrate-parse-modal`，不计算/不显示任何税率结果 DOM）；2 筛选（税率名称模糊/状态）；8 列全部可达；更多停用/启用按行状态、无模板文本；详情 Drawer 10 字段 + 关联说明；760px 6 字段新增（3 必填、税率值 0~1/最多 6 位小数、失效日期≥生效日期）；10 条/页下拉；真实写入/编辑回填/提交结果/其他角色权限等未验证项保持 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；未验证行为未冒充真实；写入类操作仅只读提示/确认弹窗/本地 DEMO 安全占位；D-18 缺陷页新 UI 正常按行状态渲染「停用/启用」、无 `{ row.status` 模板文本 |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置（按页证据）；三视口实测行操作 Modal/Drawer 取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁；新增表单必填/自定义校验/错误摘要/首错聚焦/有效提交仅 Toast 不写表格；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位且与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表/表格仅在容器内滚动、sticky 操作列；弹窗/抽屉不溢出；Logo 170×24；本地 49 个 `file://` 资源（文档、CSS、JS、8 页数据模块、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 2B 设计；本页 §9.6 截图全部存在且为 DEMO 数据；28 张 r5-batch2b 截图均为 DEMO（无视觉变化未重拍，引用完整）；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实公司/部门/工厂/仓库/物料/人员/电话/金额/税率等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch 2A/2.1/1 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 181/181 通过（三视口）；首轮独立 QA 1370 项：1364 通过、2 页缺陷（taxRate/paymentTerm）；修复后独立复核 1370/1370 全通过 + 修复专项 48/48；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23；无凭据/外部请求/真实写入 |
| 缺陷与复验记录 | `QA-01 已修复并复验通过` | 本页缺陷：`#taxrate-f-taxValue` 缺原生 `max`；共享引擎补 `if (f.max !== undefined) input.max = String(f.max);`，实测 min=0/max=1/step=0.000001；原生 rangeOverflow/自定义校验/错误摘要/首错聚焦正常；三视口 181/181 通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/解析面板/详情 Drawer/新增弹窗/更多菜单缺陷观察；交互 `UNVERIFIED`） | 见 §9.1；D-18 旧缺陷仅记录 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-23） | 本地静态原型完成：`prototype/pages/base-taxRate.js` + `prototype/data/r5-batch2b/base-taxRate-demo.js` + 共享 `r5-list-engine.js`（E1–E10 扩展）/ `r5-batch2b.css`；自测 786/786 PASS（见 §9.7）；独立 QA 首轮 1370 项（1364 通过/2 页缺陷）→ 修复后独立复核 1370/1370 通过（本页 181/181，修复专项 48/48），详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实写入/编辑回填/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
