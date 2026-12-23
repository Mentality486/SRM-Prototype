# 页面级交付记录 · `base-price`（基础档案 / 价格库）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 3（树形/日志/文件/宽表特殊批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `base-price` / 价格库 |
| 所属模块 / 原菜单 | 基础档案 / 基础档案 > 价格库（MENU_TREE 排序 12） |
| 原路由 / 组件 / 权限标识 | `/base/price` · `base/price/index` · `base:price:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「基础档案 > 价格库」→ `data-view="base-price"` / `#view-base-price` / `data-page-key="base-price"`；导航 leaf id `base-price` 的 `data-view-target` 由 `real-placeholder` 映射为 `base-price`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（页头 + **7 字段筛选** + **15 列宽表** + `10条/页` 分页，**默认 0 行空态「暂无价格」+「新增价格」**）+ 行内「新增价格」+ B4 新增价格长表单（**宽 Drawer 720px**，D-16 >10 字段规则，13 字段）；**无更多/无详情/无编辑/无删除证据** |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统页头/副标题/7 字段筛选、按钮 搜索/重置/新增价格、15 列、0 行空态「暂无价格」+「新增价格」、分页 共 0 条 `VERIFIED`；物料 41 项/供应商 91 项真实选项（不抄录，DEMO 占位）、新增价格弹窗 13 字段/必填/控件/帮助 `VERIFIED`（仅打开/取消）；查询/提交/空态按钮真实行为、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 基础档案表·价格库行、§3 新增价格、§3c 筛选下拉选项；`raw/pages/base-price-ex.txt`、`raw/v2/add-base-price.txt`、`raw/v2/opts-base-price.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/base-price.png`（列表：0 行空态「暂无价格」+「新增价格」按钮；1440 下表头仅见 ID/物料编码/物料名称/规格型号/报价单位/参考单价（半截）+ 操作，其余列不可见）、`screenshots/add-base-price.png`（新增价格弹窗，约 720px，含 switch「不含税/含税」与日期输入）；截图含真实筛选项数量与表头，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 页头 H1「价格库」+ 副标题「价格档案：按物料与供应商维度维护基准价、币种与生效区间，价格库其余功能照常可用。」+ 右上「+ 新增价格」主按钮；面包屑「基础档案>价格库」；筛选 **7 字段**（3 行）：物料[select ph=全部]、采购品类[select ph=全部]、规格型号[input ph=模糊查询]；供应商[select ph=全部]、价格来源[select ph=全部]、币种[select ph=全部]、状态[select ph=全部]；第三行「搜索」「重置」；表格 **15 列**：ID、物料编码、物料名称、规格型号、报价单位、参考单价、币种、税率、生效日期、失效日期、价格来源、供应商、状态、创建时间、操作；**首屏 0 行**；表头下方为居中空态：图标 +「暂无价格」+ 主按钮「新增价格」；表头 1440 仅见前 6 列（参考单价被裁切）+ 右侧固定操作列；分页「共 0 条 10条/页 1 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 新增价格弹窗（仅打开后取消） | 标题「新增价格」，约 720px 2 列：`*物料`[select ph=选择物料]、采购品类[select，帮助「默认继承物料品类」/ph=默认继承物料品类]、规格型号[input ph=同物料多规格分别定价时填写]、供应商[select，帮助「空=通用参考价」/ph=空=通用参考价]、报价单位[select，帮助「默认继承物料单位」/ph=默认继承物料单位]、`*价格来源`[select，默认「参考价(手工录入)」]、`*参考单价`[number 步进器]、币种[select，默认「CNY 人民币」]、税率[select ph=选择税率]、是否含税[switch 不含税/含税]、`*生效日期`[date ph=选择日期]、失效日期[date ph=可空=长期有效]、备注[textarea 0/500]；底部「取消」「确定」；**4 项必填**（*物料、*价格来源、*参考单价、*生效日期）（`VERIFIED` 字段/必填/控件/默认值文本/按钮；提交结果 `UNVERIFIED`） |
| 证据差异与限制 | 筛选**无下方行内操作记录**（清单 allbtns 仅 新增价格/搜索/重置；行内：新增价格）→ 不添加详情/编辑/删除/更多；**真实选项**：物料 41 项（含真实物料编码/名称，不抄录）、供应商 91 项（供应商名称列表，不抄录）、采购品类 8 项（原材料/电子元器件/生产设备/设备资产/五金结构件/服务/包装材料/工程）、价格来源 4 项（参考价(手工录入)/询价价格/历史成交价/协议价格）、币种 3 项（CNY 人民币/USD 美元/EUR 欧元）、状态 2 项（正常/停用）；报价单位/税率选项未采集；**空态按钮「新增价格」与行内「新增价格」的真实点击行为未采集**（`UNVERIFIED`，按打开新增价格处理为推测）；行内「新增价格」是否预填物料未采集；0 行时表头 15 列仍渲染（截图可见）；`raw` filters 末项 `"[]"` 为残留；不抄录真实价格/供应商/物料数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 基础档案 > 价格库；`/base/price`；`base:price:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 页头/面包屑 | H1「价格库」+ 副标题 + 主按钮「+ 新增价格」；面包屑「基础档案>价格库」 | 页面加载 | `base-price.png` | `VERIFIED` |
| `F-03` | 筛选：7 字段 | 物料[select]、采购品类[select]、规格型号[input ph=模糊查询]、供应商[select]、价格来源[select]、币种[select]、状态[select]；ph 均为「全部」；选项：品类 8 / 价格来源 4 / 币种 3 / 状态 2 已采集，物料 41 / 供应商 91 真实列表不抄录 | 筛选卡 | `base-price-ex.txt`；`opts-base-price.txt` | `VERIFIED` 字段/已采集选项；真实长列表不抄录 |
| `F-04` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `base-price.png` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-05` | 新增价格入口 | 页头「+ 新增价格」主按钮 | 页头 | `base-price.png` | `VERIFIED` |
| `F-06` | 新增价格弹窗 | 13 字段（4 必填；物料/品类/供应商/报价单位/价格来源/币种/税率 select；参考单价 number；是否含税 switch；生效/失效日期 date；备注 0/500）+ 取消/确定；仅打开/取消 | 页头「+ 新增价格」 | `add-base-price.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-07` | 表格列 | 15 列：ID、物料编码、物料名称、规格型号、报价单位、参考单价、币种、税率、生效日期、失效日期、价格来源、供应商、状态、创建时间、操作 | 主内容区 | `base-price-ex.txt`；`base-price.png` | `VERIFIED` 列清单 |
| `F-08` | 空态「暂无价格」+「新增价格」 | 0 行时表头下方展示空态：图标 +「暂无价格」+ 主按钮「新增价格」 | 表格区域 | `base-price.png`；`base-price-ex.txt`（empty：暂无价格 新增价格） | `VERIFIED`（文案/按钮）/ 点击行为 `UNVERIFIED` |
| `F-09` | 行内「新增价格」 | 清单记录行内操作仅「新增价格」（0 行时无行可操作） | 操作列 | `FUNCTION_INVENTORY.md`（行内：新增价格） | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-10` | 分页 | 共 0 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | `base-price.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-11` | 权限/可见性 | `base:price:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-12` | 状态/空态/错误 | 已观察空态（暂无价格）；未观察 Loading/No-result/Error | — | `base-price.png`；§7 | 空态 `VERIFIED` / 其余 `UNVERIFIED`（设计补充） |
| `F-13` | 全局 Shell | 顶部多页签「价格库」；手风琴侧栏 | 全局框架 | `base-price.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 15 列表格在 1440 下仅见前 6 列（参考单价被裁切）+ 右侧固定操作列，**币种/税率/生效日期/失效日期/价格来源/供应商/状态/创建时间 9 列不可见**且无可见横向滚动提示 | 高 | `base-price.png`（可见列 vs DOM 15 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 15 列全部可达（空态与示例行均保持表头 15 列），390 下仅容器滚动 |
| `UX-02` | 筛选区布局 | 7 个筛选字段分 3 行（4 + 3 + 「搜索/重置」单独一行居左），字段/按钮对齐不齐、扫描路径割裂；下拉 ph 均为「全部」无字段语义区分 | 中 | `base-price.png` | 响应式筛选网格：1440 四列网格（7 字段自动排 4+3）+ 查询/重置与最后一行右对齐；1024 两列；390 单列；label 在上 |
| `UX-03` | 空态与入口 | 空态「暂无价格」+「新增价格」位于 15 列表头之下；页头与空态两处「新增价格」入口重复；空态/行内按钮真实行为未采集 | 低 | `base-price.png` | 保留两处入口（证据）与原文案「暂无价格」；空态在表头下方居中；两处均打开同一新增价格表单（PROPOSED，行为 UNVERIFIED） |
| `UX-04` | 新增价格弹窗 | 13 字段 2 列无分组（select/number/switch/date/textarea 混排）；含 3 处继承/默认帮助（默认继承物料品类/单位、空=通用参考价）但无联动证据；无错误摘要证据 | 中 | `add-base-price.png` | 按 D-16 >10 字段长表单用**宽 Drawer 720px** + 4 分组 + label 在上 + 帮助整行；错误摘要 + 首错聚焦；继承/联动仅作 DEMO 占位（标 UNVERIFIED） |
| `UX-05` | 长选项下拉 | 物料 41 项、供应商 91 项以普通 select 呈现，无搜索/虚拟化证据 | 低 | `opts-base-price.txt` | DEMO 仅用少量中性选项（示例物料 01–04 / 示例供应商 A–C）并注明真实长列表未采集（UNVERIFIED）；可搜索 Select 留待后续（候选，本轮不实现） |
| `UX-06` | 状态覆盖 | 未观察 Loading/No-result/Error（空态已观察） | 低 | §7 | 复用 `.skeleton-table`/`.no-result`/`.state-error`；空态按证据定制文案 |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（`prototype/pages/r5-list-engine.js`、`data-r5a-*`、`storeKey:'r5-batch3'`），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="base-price" id="view-base-price" data-page-key="base-price" data-demo-view="true" hidden>`；面包屑「基础档案 / 价格库」；`data-perm="base:price:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `BASE · PRICES`、H1「价格库」、说明「价格档案：按物料与供应商维度维护基准价、币种与生效区间（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）」、`DEMO 演示数据` 徽标；右侧主操作「新增价格」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（7 字段 + 查询/重置）→ 表格卡（工具行计数「共 0 条（DEMO）」`aria-live` + 右侧 DEMO-ONLY 切换按钮「查看示例行（DEMO）」/「返回空态（DEMO）」`[data-r5a-action="toggle-demo-rows"]`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）。无详情、无编辑、无删除、无更多。
### 9.4.2 筛选、15 列空态表格与 DEMO 切换
- 筛选 7 字段（顺序对齐截图）：`[name="materialId"]` select（label「物料」，首项「全部」+ DEMO `示例物料 01–04`，真实 41 项未采集 `UNVERIFIED`）、`[name="categoryId"]` select（全部 + 8 项原样：原材料/电子元器件/生产设备/设备资产/五金结构件/服务/包装材料/工程）、`[name="specModel"]` input（ph=模糊查询）、`[name="supplierId"]` select（全部 + DEMO `示例供应商 A–C`，真实 91 项未采集 `UNVERIFIED`）、`[name="priceSource"]` select（全部 + 4 项原样）、`[name="currency"]` select（全部 + 3 项原样：CNY 人民币/USD 美元/EUR 欧元）、`[name="status"]` select（全部/正常/停用）；查询/重置回第 1 页；Enter 提交。
- 15 列全保留、顺序不变：ID（muted 等宽）、物料编码（mono 定宽）、物料名称（主文本弹性截断 + `title`）、规格型号（截断）、报价单位（文本）、参考单价（等宽右对齐，如 `12.50`）、币种（文本，如 `CNY 人民币`）、税率（文本，如 `6.00%`）、生效日期（等宽，空格 `-`）、失效日期（等宽，`长期有效` 或日期）、价格来源（文本）、供应商（截断，`通用参考价` 或名称）、状态（`.tag-success 正常` / `.tag-neutral 停用`）、创建时间（等宽）、操作（`.is-actions` 右对齐，sticky right 候选，`新增价格` `.link-btn` info 蓝）。
- **默认 0 行空态**（对齐截图/清单）：`startEmpty:true`，初始 `state.mode='empty'`；**保留表头 15 列可见**，表头下方居中空态块（图标 + H3「暂无价格」+ 主按钮「新增价格」`[data-r5a-action="open-create"]`）；计数「共 0 条（DEMO）」；分页仍渲染「共 0 条（DEMO）」+ `10条/页` + 页码 1（上一页/下一页禁用）+ 前往页（表单禁用或提示无更多页）；筛选查询在 0 行时保持空态（不伪造数据）。
- **DEMO 切换（候选，待 owner 确认）**：工具行 `[data-r5a-action="toggle-demo-rows"]` 在「空态（0 行，对齐证据）」与「示例行（12 条中性 DEMO，2 页）」（`示例物料 / 示例供应商 / 12.50 / 6.00% / 示例备注`式字段，正常×10/停用×2）间切换，仅本地内存状态、不写入；用于展示 15 列宽表与行内「新增价格」能力；按钮/计数/空态/分页同步更新，默认始终为空态。
- 状态：Loading 骨架 / Empty（定制「暂无价格」）/ No-result（筛选无匹配，含重置）/ Error+重试示例。
### 9.4.3 行内「新增价格」与新增价格表单（宽 Drawer 720px，D-16 13 字段）
- 行内：`[data-r5a-row-action="openCreate"]`「新增价格」（仅示例行可见/可点）→ 打开 `#price-modal`（宽 Drawer，不预填；是否预填物料未采集 `UNVERIFIED`）；**无详情/编辑/删除/更多**。
- `#price-modal.drawer.r5a-create-drawer[role="dialog"][aria-modal="true"][aria-labelledby="price-modal-title"][hidden]`，右侧宽 Drawer `min(720px,100vw)`，body 内滚动；表单 `#price-form[data-r5a-form="base-price"]`，2 列（窄屏 1 列）+ 4 组：**标的与归属**：`*物料`（select，ph=选择物料；DEMO 示例物料 01–04；帮助「真实物料列表 41 项未采集（UNVERIFIED）」）、采购品类（select，ph=默认继承物料品类；8 项原样；帮助「默认继承物料品类（真实联动未采集，UNVERIFIED）。」）、规格型号（input，ph=同物料多规格分别定价时填写）、供应商（select，ph=空=通用参考价；DEMO 示例供应商 A–C；帮助「空=通用参考价；真实供应商列表 91 项未采集（UNVERIFIED）。」）；**报价**：报价单位（select，ph=默认继承物料单位；DEMO 个（pcs）/台/套（set）/千克（kg）/米（m）；帮助「默认继承物料单位（真实联动未采集）。」）、`*价格来源`（select，4 项原样，默认 参考价(手工录入)）、`*参考单价`（number，min=0，step=0.01；金额小数位规则未采集）、币种（select，3 项原样，默认 CNY 人民币）、税率（select，ph=选择税率；DEMO 示例税率 6.00%/9.00%/13.00%；真实税率列表未采集）、是否含税（**switch** `不含税 / 含税`，默认 不含税（候选））；**有效期**：`*生效日期`（type=date）、失效日期（type=date，ph=可空=长期有效；帮助「可空=长期有效；与生效日期先后规则未采集（UNVERIFIED）。」）；**备注**：备注（textarea，maxlength=500，`0 / 500` 计数）。
- 校验与提交：4 项必填（物料/价格来源/参考单价/生效日期）；参考单价 `>= 0` 数值为通用示例（真实精度/区间规则 `UNVERIFIED`）；失效日期与生效日期先后规则未采集（不擅自校验，标注）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。两处「新增价格」入口（页头/空态）与行内均打开同一 `#price-modal`。
### 9.4.4 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch3/base-price-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH3_DEMO['base-price']）
window.SRM_R5_BATCH3_DEMO = window.SRM_R5_BATCH3_DEMO || {};
window.SRM_R5_BATCH3_DEMO['base-price'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { categories: [ /* 8 项原样：原材料/电子元器件/生产设备/设备资产/五金结构件/服务/包装材料/工程 */ ], priceSources: [ /* 4 项原样：参考价(手工录入)/询价价格/历史成交价/协议价格 */ ], currencies: [ /* 3 项原样：CNY 人民币/USD 美元/EUR 欧元 */ ], status: [{ value: '', label: '全部' }, { value: '0', label: '正常' }, { value: '1', label: '停用' }], materials: [{ value: '', label: '全部' }, { value: 'm1', label: '示例物料 01' } /* …m2–m4 */ ], suppliers: [{ value: '', label: '全部' }, { value: 's1', label: '示例供应商 A' } /* …s2–s3 */ ] },
  rows: [ { id: 1, materialCode: 'DEMO_MAT_01', materialName: '示例物料 01', specModel: '规格型号示例 01', quoteUnit: '个（pcs）', refPrice: '12.50', currency: 'CNY 人民币', taxRateLabel: '6.00%', effectiveDate: '2026-01-01', expireDate: '长期有效', priceSource: '参考价(手工录入)', supplier: '示例供应商 A', status: '0', createdAt: '2026-12-20 09:00:00（示例）', remark: '示例备注（DEMO）', demo: true } /* …12 条；默认不显示，仅 DEMO 切换时展示 */ ],
  form: { priceSourceOptions: [ /* 4 项 */ ], currencyOptions: [ /* 3 项 */ ], taxRateOptions: [{ value: '6', label: '6.00%' } /* …9.00%/13.00% 示例 */ ], statusOptions: [{ value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  detail: null, moreMenu: null
});
```
### 9.4.5 共享引擎复用与最小扩展（供 Prototyper lead）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（7 个 canonical pageKey）；每页 worker 只写 `prototype/pages/base-price.js` 与 `prototype/data/r5-batch3/base-price-demo.js`。
- **最小引擎扩展**：`①` `getData` 支持 `storeKey:'r5-batch3'`；`②` **可定制空态 + 默认空态 + DEMO 切换**：`startEmpty:true`（初始 `state.mode='empty'`，计数「共 0 条（DEMO）」、分页仍显示、表头保留可见）+ `emptyState:{inTable:true, icon:'i-file', title:'暂无价格', actionLabel:'新增价格', action:'open-create'}`（在 `.table-scroll` 内表头下方渲染空态块，不隐藏表头）；`demoRowsToggle:true` → 工具行 `[data-r5a-action="toggle-demo-rows"]` 按钮在空态与示例行（`rows` 12 条）间切换，仅本地状态；`③` **表单字段类型 `switch`** `{type:'switch', labels:{off:'不含税', on:'含税'}, value:false}`（渲染 role="switch" 复选控件，表单值取布尔/字符串，沿用既有 tokens 样式）；`④` 行内动作 `openCreate`：`rowActions:[{key:'openCreate', label:'新增价格', tone:'info'}]` → 打开同一 `create` 容器（不预填；`addChild` 预填逻辑不触发）；`⑤` `create.container:'drawer'` 已支持（720px + 4 分组 13 字段）；7 字段筛选网格由引擎现有响应式筛选网格承载；15 列 + `tableMinWidth:1600` + 操作列 sticky 沿用现有模式。
- **本页 hooks**：根 `[data-r5a-page="base-price"]`；筛选 `form[data-r5a-filter="base-price"]`（`name="materialId"|"categoryId"|"specModel"|"supplierId"|"priceSource"|"currency"|"status"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count="base-price"]`；DEMO 切换 `[data-r5a-action="toggle-demo-rows"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="base-price"]`/`[data-r5a-tbody="base-price"]`/`tr[data-row-id]`；空态 `[data-r5a-state="empty"]`（含「暂无价格」+ `[data-r5a-action="open-create"]`）；分页 `nav[data-r5a-pagination="base-price"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size="base-price"]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="openCreate"][data-row-id]`（仅示例行）；新增 `[data-r5a-action="open-create"]` → `#price-modal`（Drawer 壳）/`#price-form`（字段 `#price-f-materialId|categoryId|specModel|supplierId|quoteUnit|priceSource|refPrice|currency|taxRate|taxIncluded|effectiveDate|expireDate|remark`）；确认 `#r5a-confirm-modal`（本页无删除，仅引擎通用）；**无 detail/more/drawer-detail**。配置：`pageKey:'base-price', prefix:'price', storeKey:'r5-batch3', breadcrumb:['基础档案','价格库'], perm:'base:price:list', filter, columns[15], statusMap, pagination:{pageSize:10, pageSizes:[10]}, startEmpty:true, emptyState:{inTable:true, title:'暂无价格', actionLabel:'新增价格', action:'open-create'}, demoRowsToggle:true, rowActions:[{key:'openCreate', label:'新增价格', tone:'info'}], moreMenu:null, create:{container:'drawer', modalId:'price-modal', width:720, fields[13]}, detail:null, demoDataKey:'base-price'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 15 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选）；1024×900 筛选两列 + 容器横向滚动；390×844 筛选单列、表头/示例行仅在 `.table-scroll` 容器横向滚动、空态块自适应、创建 Drawer 全宽、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、空态 `role="status"`、Tag 文字+颜色、switch `role="switch"` + `aria-checked` + 可读 label、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「共 0 条（DEMO）」/「共 12 条（DEMO）」+ 切换按钮标「DEMO」+ 表单脚注「字段结构已采集（VERIFIED）；继承/联动与提交行为未验证（UNVERIFIED）」；物料/供应商/价格/税率全为中性 DEMO 值（不抄真实 41 物料/91 供应商）。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：物料 41 项/供应商 91 项真实选项（不抄录）；报价单位/税率真实选项与「默认继承物料品类/单位」联动；空态按钮与行内「新增价格」真实行为及是否预填物料；参考单价精度/区间、失效日期与生效日期先后、编码等校验规则；查询/分页/提交结果；Loading/No-result/Error 旧表现；其他角色权限；真实价格数据。待 owner 确认（不阻塞）：**默认 0 行空态 + DEMO 切换示例行（12 条）**；宽 Drawer 720px 与 4 分组；15 列 sticky 操作列 + 容器滚动；`type:'switch'` 与 `startEmpty/emptyState/demoRowsToggle/openCreate` 引擎扩展；DEMO 12 条分页。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 基础档案 > 价格库；`/base/price`；`base:price:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-base-price`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | H1「价格库」+ 副标题 + 主按钮「+ 新增价格」；面包屑 | 页头/标题 | `.page-head` H1 + 说明 +「新增价格」+ DEMO 徽标；面包屑「基础档案 / 价格库」 | 视图切换同步 | 保留原页头结构 + DEMO 标注 | 覆盖 | `VERIFIED` |
| `F-03` | 筛选 7 字段（物料/采购品类/规格型号/供应商/价格来源/币种/状态） | 多条件筛选 | 7 个控件：`materialId`/`categoryId`/`specModel`/`supplierId`/`priceSource`/`currency`/`status`（各含「全部」；已采集选项原样；物料/供应商 DEMO 少量选项） | 查询本地过滤；重置回「全部」；0 行时保持空态 | 保留下拉/输入形态与已采集选项；长列表不抄录、DEMO 占位（UX-05） | 覆盖 7/7 | `VERIFIED` 字段/已采集选项 |
| `F-04` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-05` | 页头「+ 新增价格」 | 打开新增表单 | 页头 `.btn-primary`「新增价格」→ `#price-modal` | 打开宽 Drawer 新增价格 | 保留原页头入口 | 覆盖 | `VERIFIED` |
| `F-06` | 新增价格弹窗 13 字段（4 必填；含 switch/date/继承帮助）/取消/确定 | 创建价格 | `#price-modal`（宽 Drawer 720px，2 列 4 分组）；13 字段一一对应 | 4 必填 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段/必填/控件/帮助语义；按 D-16 长表单改宽 Drawer + 分组（UX-04） | 覆盖 13/13 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-07` | 表格 15 列 | 列表展示 | `.data-table[data-r5a-table="base-price"]` 15 列 + 容器滚动 + 操作列 sticky | 空态保持表头 15 列；示例行 12 条可切换展示 | 保留列/顺序；修复 9 列不可见（UX-01） | 覆盖 15/15 | `VERIFIED` 列清单 |
| `F-08` | 空态「暂无价格」+「新增价格」 | 空态引导 | `emptyState`（表头下方居中：图标 +「暂无价格」+ 主按钮「新增价格」） | 点击按钮打开 `#price-modal`；按钮真实行为 UNVERIFIED | 保留原文案/按钮（两处入口，UX-03） | 覆盖 | `VERIFIED` 文案 / 行为 `UNVERIFIED` |
| `F-09` | 行内「新增价格」 | 行内新增（未采集） | `[data-r5a-row-action="openCreate"]`「新增价格」→ `#price-modal` | 打开同一新增价格表单（不预填） | 保留入口 + 安全占位；不添加未采集的 详情/编辑/删除/更多 | 覆盖 | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-10` | 分页（共 0 条/10条/页/1 页/前往） | 分页 | `nav[data-r5a-pagination]`（空态 共 0 条 + 页码 1 禁用；示例行 12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；切换/筛选回页 1 | 保留含每页条数下拉与 0 条分页展示 | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-11` | 权限 `base:price:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-12` | 已观察空态；未观察 Loading/No-result/Error | 状态 | 定制空态 + `.skeleton-table`/`.no-result`/`.state-error` | 只替换数据区 | 保留空态 + 设计补充 | 覆盖 | 空态 `VERIFIED` / 其余 `UNVERIFIED` |
| `F-13` | 顶部多页签「价格库」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch3/base-price-1440x1000.png` | `#view-base-price` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch3/base-price-390x844.png` | `#view-base-price` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch3/base-price-demo-rows-1440x1000.png` | `#view-base-price` 弹窗/抽屉/面板/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch3/base-price-add-drawer-1440x1000.png` | `#view-base-price` 弹窗/抽屉/面板/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 3 七页验收 **556/556 PASS**（1440×1000 184 项、1024×900 186 项、390×844 186 项；窄屏多 2 项左树折叠入口断言）；同轮回归 **303/303 PASS**（每视口 101 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + 消息页确认 + foundation/design-demo + 剩余真实占位）。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。
> QA 阻断修复（2026-12-24）：进入/重新进入 `base-price` 时在 `mount()` 重置该页 `demoRowsOn=false`、`page=1`、`mode='empty'`（仅对配置 `demoRowsToggle` 的页面生效，不影响 2A/2B），同步空态/计数/分页/页码/按钮文案；新增专项复测 **72/72 PASS**（三视口各 24 项：首次 0 行空态 15 表头「暂无价格」+「新增价格」+ 共 0 条/第 1/1 页禁用、切换 12 行 2 页、翻到第 2 页后离开再进入恢复 0 行空态、第二次经其他页重进仍为空态、切换后表单 13 字段/4 组/4 必填/3 项必填错误、空态入口打开同一 Drawer），并同轮重跑 Batch 3 **556/556 PASS**、回归 **303/303 PASS**；本轮无视觉变化，未重拍截图。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗或 Drawer/校验/焦点/行操作/更多菜单/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 7 字段筛选（物料 4/品类 8/供应商 3 中性 DEMO + 价格来源 4/币种 3/状态原样）、15 列宽表（容器滚动 + sticky 操作列）；**默认 0 行空态**（表头 15 列保留 + 表内居中「暂无价格」+「新增价格」按钮，计数「共 0 条（DEMO）」，分页第 1/1 页禁用）；筛选查询在 0 行时保持空态；工具栏「查看示例行（DEMO）/返回空态（DEMO）」本地切换 12 条 2 页，行内仅「新增价格」openCreate；页头/空态/行内三入口打开同一 `#price-modal`（Drawer 720px、13 字段 4 组 4 必填、是否含税 `role=switch` 不含税↔含税、税率/币种/来源/单位选项原样）。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：默认空态 15 表头、DEMO 切换、15 列 sticky 操作列、13 字段 Drawer、switch、4 必填 |
| `T-02` | QA 阻断修复复测：离开 SPA 后重进 base-price 恢复默认空态；DEMO 切换/表单/校验 | 1440/1024/390 | 重进为 0 行空态（15 表头/暂无价格/共 0 条/第 1/1 页禁用/按钮 查看示例行）；切换仍 12 行 2 页；表单校验不变 | 三视口各 24/24 PASS（首次与两次重进均 0 行空态、切换 12 行 2 页、翻页后重进回第 1 页空态、Drawer 13 字段 4 组 4 必填、空提交 3 项必填错误并聚焦、空态入口同一 Drawer） | `PASS` | Playwright + Edge / 2026-12-24 | QA 阻断缺陷 2 修复验证 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | H1「价格库」+副标题/`data-perm="base:price:list"`；7 筛选（物料/采购品类/规格型号/供应商/价格来源/币种/状态；品类 8/来源 4/币种 3/状态 2 项原样，物料/供应商为中性 DEMO 选项标 `UNVERIFIED`）+ 查询/重置/Enter/No-result；15 列宽表全部可达（容器滚动 + sticky 操作列）；**默认 0 行空态**：表头 15 列可见 + 居中「暂无价格」+「新增价格」按钮、计数「共 0 条（DEMO）」、分页「第 1/1 页 · 10 条/页（DEMO）」且上下页禁用；工具栏「查看示例行（DEMO）/返回空态（DEMO）」本地切换 12 条中性示例（10 条/页、2 页），默认始终空态（重新进入仍空态）；行内仅「新增价格」（无详情/编辑/删除/更多）；页头/空态/行内三入口打开同一 `#price-modal` 720px Drawer 13 字段 4 组 4 必填（`*物料` select、采购品类、规格型号、供应商 select、报价单位 select、`*价格来源`、`*参考单价` number、币种、税率、是否含税 switch 不含税/含税 `role=switch`/`aria-checked`、`*生效日期`、失效日期、备注 0/500）；空值/必填/错误摘要/首错聚焦/取消/Esc/遮罩/焦点返回/有效提交仅 Toast 不写入 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；示例行切换仅本地、不写数据；提交仅 Toast、不写表格；未验证项保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result；空态↔示例行切换、分页/页码/`aria-current`；新增 Drawer 焦点陷阱/Esc/遮罩关闭/焦点返回/滚动锁；必填与 switch `role=switch`/`aria-checked`；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位，与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；15 列宽表仅在容器内滚动、操作列 sticky；Drawer 不溢出；Logo 170×24；本地 64 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 3 设计；本页 §9.6 截图 `r5-batch3/base-price-*.png` 全部存在且为 DEMO 数据；本轮修复无视觉变化，未重拍 28 张 r5-batch3 截图；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/真实物料/供应商/价格/人员/电话/邮箱等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 87/87 通过（三视口）；Batch 3 首轮 709 项：700 通过 / 9 失败（本页 3 项失败归为缺陷 2），修复后独立复验 709/709 通过 + 专项修复探针 36/36（含翻第 2 页离开重进、经 system-menu 重进、重进后再切换）；回归 Batch 2A 1236/1242、2B 1364/1370、2.1 286/292（18 项失败均为脚本过期统计基线：资源数 64、剩余真实占位 20；页面级断言全通过）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `QA-B3-02 已修复并复验通过` | 首轮：经 SPA 导航离开后重新进入 `base-price` 仍保留示例行、未恢复默认 0 行空态。修复：`prototype/pages/r5-list-engine.js` 的 `mount()` 对配置 `demoRowsToggle` 的页面重置 `demoRowsOn=false`、`page=1`、`mode=empty`（仅对该类页面生效，不影响 2A/2B）。复验：首次进入、翻第 2 页后离开重进、经 system-menu 重进、重进后再切换/返回空态均正确；本页 87/87 + 专项探针通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/空态/新增弹窗结构；查询/提交/空态按钮行为 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/base-price.js` + `prototype/data/r5-batch3/base-price-demo.js` + 共享 `r5-list-engine.js`（E1–E9 扩展）/ `r5-batch3.css`；自测 556/556 PASS（见 §9.7）；QA 阻断缺陷修复 2026-12-24（重进页面重置 `demoRowsOn` 恢复 0 行空态）；独立 QA 首轮 709 项（700 通过/9 失败，2 项缺陷）→ 修复后独立复验 709/709 通过（本页 87/87）、专项修复探针 36/36，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；物料/供应商真实选项、查询/提交/空态按钮真实行为、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
