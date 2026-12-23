# 页面级交付记录 · `supplier-profile`（供应商管理 / 供应商档案）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 4A（供应商管理第一批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `supplier-profile` / 供应商档案 |
| 所属模块 / 原菜单 | 供应商管理 / 供应商管理 > 供应商档案（MENU_TREE 排序 1） |
| 原路由 / 组件 / 权限标识 | `/supplier/profile` · `supplier/profile/index` · `sup:supplier:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「供应商管理 > 供应商档案」→ `data-view="supplier-profile"` / `#view-supplier-profile` / `data-page-key="supplier-profile"`；导航 leaf id `supplier-profile` 的 `data-view-target` 由 `real-placeholder` 映射为 `supplier-profile`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（5 字段筛选 + 10 列 + `10条/页` 分页）+ **宽详情 Drawer 7 Tab**（基础档案/联系人与组织/银行账户/开票信息/资质证照/合作关系与绩效/风险及操作记录）+ 行内 详情/编辑/停用/删除（无「更多」）+ B4 新增供应商长表单（**宽 Drawer 760px**，D-16 >10 字段规则，16 字段） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-24）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统 5 字段筛选、10 列、行内 详情/编辑/停用/删除、7 Tab 详情（Tab 名/字段/列/空态/按钮/提示，`raw/v2/detail-supplier-profile-tabs.txt`）、新增弹窗 16 字段/帮助/默认值 `VERIFIED`（文本）；**`detail-supplier-profile.png` 实际为列表截图（未显示 7-Tab 抽屉）→ 详情视觉布局 `UNVERIFIED`**；Tab 内「新增银行账户/新增开票信息」弹窗、各写入/查询/分页/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 供应商管理表·供应商档案行、§2 详情「供应商详情（drawer，7 个 Tab）」、§3 新增供应商、§3c 准入/合作/档案状态选项；`raw/pages/supplier-profile-ex.txt`、`raw/v2/detail-supplier-profile-tabs.txt`、`raw/v2/add-supplier-profile.txt`、`raw/v2/opts-supplier-profile.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/supplier-profile.png`（列表，10 行；1440 下仅见 供应商编码/供应商名称/统一社会信用代码/法定代表人/档案状态 + 固定操作列；**统一社会信用代码/法定代表人 单元格在截图中为空白**）、`add-supplier-profile.png`（新增弹窗，约 820px 2 列 16 字段）、`detail-supplier-profile.png`（**实际为供应商档案列表截图，未呈现 7-Tab 抽屉**——详情视觉证据缺口）；截图含真实供应商数据，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「供应商档案」；面包屑「供应商管理>供应商档案」；**列表无 H1 页头**；筛选两行：供应商编码[input ph=供应商编码]、供应商名称[input ph=供应商名称]、准入状态[select ph=全部；选项 未准入/准入中/已准入/已驳回]；第二行 合作状态[select ph=全部；选项 正常/暂停合作/已退出]、档案状态[select ph=全部；选项 启用/停用] + 「搜索」「重置」；「+ 新增供应商」独立按钮条；表格 10 列：供应商编码、供应商名称、统一社会信用代码、法定代表人、档案状态、准入状态、合作状态、供应商来源、创建时间、操作（**无 ID 列**）；**1440 截图仅见前 5 列 + 固定操作列，准入状态/合作状态/供应商来源/创建时间 4 列未显示**；首屏 10 行；档案状态 Tag「正常」（绿描边）；行内「详情」「编辑」「停用」（蓝）「删除」（红）——**无「更多」**；分页「共 91 条 10条/页 1 2 3 4 5 6 … 10 前往 页」（含每页条数下拉）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构；标签观察：正常/未准入/正常合作/手工录入） |
| 详情 Drawer「供应商详情」（7 Tab，据 raw 原文） | 右侧抽屉，标题「供应商详情」+ 关闭 X，**无底部按钮**；Tab（顺序）：基础档案 / 联系人与组织 / 银行账户 / 开票信息 / 资质证照 / 合作关系与绩效 / 风险及操作记录。**基础档案** 28 项：供应商编码、供应商名称、供应商简称、统一社会信用代码、企业类型、法定代表人、注册资本(万元)、成立日期、企业规模、所属行业、企业官网、企业注册地址、实际经营地址、企业简介、供应商来源、档案状态、准入状态、合作状态、供应商分类、供应商等级、风险等级、重点供应商、战略供应商、ERP 编码、外部系统标识、备注、创建者、创建时间（清单口径 27 字段 + 创建者/创建时间）。**联系人与组织** 列：姓名/联系人类型/部门/职务/联系电话/邮箱/主要联系人/状态；空态「该供应商尚未登记联系人」。**银行账户**：按钮「新增银行账户」（未点击）；提示「银行账号为敏感数据：无「银行账户查看」权限时仅显示掩码。」；列：开户名称/开户银行/开户支行/银行账号/账户类型/币种/默认/操作；空态「暂无数据」。**开票信息**：按钮「新增开票信息」（未点击）；提示「开票信息与银行账户分开管理，此处仅用于发票开具。」；列：发票抬头/纳税人识别号/注册地址/注册电话/开户银行/发票类型/默认/操作；空态「暂无数据」。**资质证照** 列：资质名称/资质类型/资质编号/发证机构/发证日期/到期日期/剩余天数/资质状态/审核状态/附件；空态「该供应商尚未登记资质证照」。**合作关系与绩效**：合作关系表（采购品类/合作工厂/合作状态/生效日期/失效日期；空态「该供应商尚无合作关系记录」）+ 绩效评价表（评价单号/评价周期/评价类型/总分/等级/状态/评价时间；空态「该供应商尚无绩效评价记录」；子分页 共 0 条 5 前往 页）。**风险及操作记录**：风险记录表（风险类型/风险等级/风险描述/发现时间/处理状态/处理人/处理时间；空态「该供应商尚无风险记录」；子分页 共 0 条 5 前往 页）+ 准入审批轨迹（空态「该供应商尚无准入申请，因此没有审批轨迹」）（`VERIFIED` 文本结构） |
| 新增供应商弹窗（仅打开后取消） | 标题「新增供应商」，约 820px 2 列（长字段整行）：供应商编码[input ph=留空则按编码规则自动生成]、`*供应商名称`[input ph=请输入供应商名称]、供应商简称[input ph=请输入简称]、统一社会信用代码[input ph=18 位统一社会信用代码]、企业类型[select ph=选择企业类型]、法定代表人[input ph=请输入法定代表人]、注册资本(万元)[number 步进器]、成立日期[date ph=选择成立日期]、企业规模[select ph=选择企业规模]、所属行业[input ph=请输入所属行业]、企业官网[input ph=https://]、供应商来源[select，默认「手工录入」]、企业注册地址[input ph=请输入企业注册地址 整行]、实际经营地址[input ph=请输入实际经营地址 整行]、企业简介[textarea 0/1000 整行]、备注[textarea 0/500 整行]；底部「取消」「确定」（`VERIFIED` 16 字段/1 必填/控件/默认值/计数；提交 `UNVERIFIED`） |
| 证据差异与限制 | **`detail-supplier-profile.png` 未呈现抽屉（实为列表截图）**→ 7-Tab 视觉布局/键盘/滚动 `UNVERIFIED`，结构以 raw 文本为准；列表**统一社会信用代码/法定代表人列为空白**（数据缺失或渲染，原因 `UNVERIFIED`）；档案状态：筛选选项「启用/停用」vs 列表/详情 Tag「正常」文案不一致（映射 `UNVERIFIED`）；合作状态：筛选选项「正常」vs 列表/详情 Tag「正常合作」文案不一致（映射 `UNVERIFIED`）；`raw/pages/supplier-profile-ex.txt` 为加载中 0 行快照，以清单 10 行/共 91 条为准；`raw` filters 末项 `"[]"` 为残留（按 5 个有效筛选）；企业类型/企业规模/供应商来源真实选项未采集（DEMO 占位标 `UNVERIFIED`）；Tab 内「新增银行账户/新增开票信息」弹窗、操作列行为、编辑表单/回填、停用/删除确认与结果、查询/分页/提交校验与结果、其他角色权限未采集；不抄录真实供应商数据 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 供应商管理 > 供应商档案；`/supplier/profile`；`sup:supplier:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「供应商档案」；面包屑「供应商管理>供应商档案」；列表无 H1 页头 | 页面加载 | `supplier-profile.png` | `VERIFIED` |
| `F-03` | 筛选 5 字段 | 供应商编码[input ph=供应商编码]、供应商名称[input ph=供应商名称]、准入状态[select 未准入/准入中/已准入/已驳回]、合作状态[select 正常/暂停合作/已退出]、档案状态[select 启用/停用]（ph=全部） | 筛选卡 | `supplier-profile-ex.txt`；`opts-supplier-profile.txt` | `VERIFIED` 字段/选项 / 结果 `UNVERIFIED` |
| `F-04` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `supplier-profile.png` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-05` | 新增供应商入口 + 弹窗 | 「+ 新增供应商」按钮条；弹窗 16 字段（1 必填；企业类型/企业规模/供应商来源 select；注册资本 number；成立日期 date；企业简介 0/1000、备注 0/500）+ 取消/确定；仅打开/取消 | 按钮条 | `add-supplier-profile.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-06` | 表格列 | 10 列（无 ID）：供应商编码、供应商名称、统一社会信用代码、法定代表人、档案状态、准入状态、合作状态、供应商来源、创建时间、操作 | 主内容区 | `supplier-profile-ex.txt`；`supplier-profile.png` | `VERIFIED` 列清单 |
| `F-07` | 三组状态与来源标签 | 档案状态 Tag（示例正常）、准入状态 Tag（未准入/准入中/已准入/已驳回）、合作状态 Tag（正常合作/暂停合作/已退出）、供应商来源 Tag（手工录入） | 表格列 | `supplier-profile.png`；§1 行记录（正常/未准入/正常合作/手工录入） | `VERIFIED`（已观察部分） |
| `F-08` | 详情入口 + 7 Tab 宽 Drawer | 行内「详情」→ Drawer「供应商详情」7 Tab（基础档案/联系人与组织/银行账户/开票信息/资质证照/合作关系与绩效/风险及操作记录） | 操作列 | `raw/v2/detail-supplier-profile-tabs.txt`；§2 | 结构 `VERIFIED`（文本）/ 截图 `UNVERIFIED` |
| `F-09` | Tab1 基础档案 | 28 项只读字段（编码/名称/简称/信用代码/企业类型/法定代表人/注册资本/成立日期/企业规模/所属行业/官网/注册地址/经营地址/简介/来源/三状态/分类/等级/风险等级/重点/战略/ERP/外部标识/备注/创建者/创建时间） | Tab1 | `detail-supplier-profile-tabs.txt`；§2 | `VERIFIED` 字段 |
| `F-10` | Tab2-4 联系人与组织 / 银行账户 / 开票信息 | 联系人表 8 列 + 空态「该供应商尚未登记联系人」；银行账户「新增银行账户」按钮 + 掩码提示 + 表 8 列 + 空态「暂无数据」；开票信息「新增开票信息」按钮 + 分开管理提示 + 表 8 列 + 空态「暂无数据」 | Tab2-4 | `detail-supplier-profile-tabs.txt`；§2 | 结构 `VERIFIED` / 按钮弹窗 `UNVERIFIED` |
| `F-11` | Tab5 资质证照 | 表 10 列（资质名称/类型/编号/发证机构/发证日期/到期日期/剩余天数/资质状态/审核状态/附件）+ 空态「该供应商尚未登记资质证照」 | Tab5 | 同上 | `VERIFIED` 结构 |
| `F-12` | Tab6 合作关系与绩效 | 合作关系表 5 列（空态「该供应商尚无合作关系记录」）+ 绩效评价表 7 列（空态「该供应商尚无绩效评价记录」；子分页 5 条/页） | Tab6 | 同上 | `VERIFIED` 结构 |
| `F-13` | Tab7 风险及操作记录 | 风险记录表 7 列（空态「该供应商尚无风险记录」；子分页 5 条/页）+ 准入审批轨迹（空态「该供应商尚无准入申请，因此没有审批轨迹」） | Tab7 | 同上 | `VERIFIED` 结构 |
| `F-14` | 行内编辑 | 行内「编辑」（未点击；表单/回填未采集） | 操作列 | `supplier-profile.png`；`FUNCTION_INVENTORY.md` | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-15` | 行内停用 | 行内「停用」（蓝色；未点击；停用行是否显示「启用」未观察） | 操作列 | `supplier-profile.png`；`FUNCTION_INVENTORY.md` | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-16` | 行内删除 | 行内「删除」（红色；未点击；确认/结果未采集） | 操作列 | `supplier-profile.png`；`FUNCTION_INVENTORY.md` | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-17` | 分页 | 共 91 条、10条/页（下拉）、10 页（省略号页码）、上一页/下一页、前往页 | 表格底部 | `supplier-profile.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-18` | 权限/可见性 | `sup:supplier:list`；银行账户查看受「银行账户查看」权限影响（详见提示文本）；管理员可见；其他角色未验证 | 菜单/页面/Tab3 | `FUNCTION_INVENTORY.md` §6；`detail-supplier-profile-tabs.txt` | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-19` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error（raw 快照曾为 0 行「暂无数据」） | — | §7 | `UNVERIFIED`（设计补充） |
| `F-20` | 全局 Shell | 顶部多页签「供应商档案」；手风琴侧栏 | 全局框架 | `supplier-profile.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 10 列表格在 1440 下仅见前 5 列 + 固定操作列，**准入状态/合作状态/供应商来源/创建时间 4 列不可见**且无可见横向滚动提示；**统一社会信用代码/法定代表人列为空白**（关键识别信息缺失） | 高 | `supplier-profile.png`（可见列 vs DOM 10 列；空白列） | `.table-scroll` 容器横向滚动 + 可聚焦区域 + 边缘阴影提示；操作列 sticky right；空白值兜底显示 `-` + `title`；保证 10 列全部可达 |
| `UX-02` | 列表无页头/按钮条 | 列表无 H1 页头/说明，面包屑下直接是两行筛选卡；「+ 新增供应商」独立按钮条与筛选卡/表格卡三段分离；筛选 5 字段分两行且按钮落在第二行 | 中 | `supplier-profile.png` | `.page-head` H1「供应商档案」+ 说明 + DEMO 徽标 + 主操作「新增供应商」（设计补充）；响应式筛选网格（1440 单行 5 字段 + 查询/重置，1024 两列，390 单列） |
| `UX-03` | 行内 4 动作 | 「详情/编辑/停用/删除」四个纯文本链接并排（蓝/蓝/蓝/红），停用为状态动作却与普通链接同色，删除无确认证据 | 中 | `supplier-profile.png` | 保留 4 动作与顺序（无「更多」）；停用/启用按行状态渲染（D-18 语义）并加次位/警告语义与二次确认；删除 danger + 确认；文字+颜色双通道 |
| `UX-04` | 三组状态文案不一致 | 档案状态筛选「启用/停用」vs 列表 Tag「正常」；合作状态筛选「正常」vs 列表 Tag「正常合作」；准入状态 4 值与标签同词，用户对照筛选与列表易困惑 | 中 | `supplier-profile.png`；`opts-supplier-profile.txt`；§1 标签记录 | 保留两套已采集文案：筛选选项原样（启用/停用；正常/暂停合作/已退出），列表 Tag 用观察词（正常/正常合作）；DEMO 数据存 code + 双 label，页面脚注说明映射 `UNVERIFIED`；不臆造真实映射 |
| `UX-05` | 7 Tab 详情可发现性/密度 | 7 个 Tab + 基础档案 28 项长字段 + 多张子表，单抽屉承载大量信息；Tab 视觉布局未采集（截图缺失）；银行账号敏感掩码与开票信息分开管理仅靠提示文案 | 中 | `detail-supplier-profile-tabs.txt`；`detail-supplier-profile.png`（未呈现抽屉） | 宽 Drawer 960px + 顶部 Tab 导航（`role=tablist`，键盘 ←→/Home/End，窄屏横向滚动）+ 每 Tab 独立 `tabpanel`；保留 3 条提示原文（掩码/分开管理）与全部空态原文；子表计数「共 N 条（DEMO）」；仅 X + Esc/遮罩关闭，无底部按钮 |
| `UX-06` | 新增弹窗 | 16 字段约 820px 2 列无分组（地址/简介/备注整行，其余成对）；无错误摘要证据；企业类型/规模等 select 选项未采集 | 低 | `add-supplier-profile.png` | 按 D-16 >10 字段长表单用**宽 Drawer 760px** + 4 分组 + label 在上 + 帮助/计数；错误摘要 + 首错聚焦；未采集选项中性 DEMO 占位并标 UNVERIFIED |
| `UX-07` | 状态覆盖 | 未观察 Loading/No-result/Error（Empty 仅 raw 快照可见） | 低 | §7 | 复用 `.skeleton-table`/`.no-result`/`.state-error`/`.empty-state` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（若 Batch 3 规划的 E1–E9 已落地则并复用），所需最小扩展见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="supplier-profile" id="view-supplier-profile" data-page-key="supplier-profile" data-demo-view="true" hidden>`；面包屑「供应商管理 / 供应商档案」；`data-perm="sup:supplier:list"` 只作元数据（D-14）。
- `.page-head`（原列表无 H1，为设计补充）：Eyebrow `SUPPLIER · PROFILES`、H1「供应商档案」、说明「供应商主数据、企业与准入/合作状态（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧主操作「新增供应商」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（5 字段 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）；行内「详情」→ 7-Tab 宽 Drawer；「编辑」→ 只读提示；「停用/启用」→ 确认 + 本地 DEMO 切换；「删除」→ 确认 + 本地 DEMO 移除。无「更多」。
### 9.4.2 筛选与表格（10 列）
- 筛选 5 字段（顺序对齐截图）：`[name="supplierCode"]` input（ph=供应商编码）、`[name="supplierName"]` input（ph=供应商名称）、`[name="admissionStatus"]` select（全部 + 未准入/准入中/已准入/已驳回）、`[name="cooperationStatus"]` select（全部 + 正常/暂停合作/已退出）、`[name="archiveStatus"]` select（全部 + 启用/停用）；查询/重置回第 1 页；Enter 提交。
- 10 列全保留、顺序不变（无 ID）：供应商编码（mono 定宽）、供应商名称（主文本弹性截断 + `title`）、统一社会信用代码（等宽 mono，截断 + `title`，空值 `-`）、法定代表人（空值 `-`）、档案状态（`.tag-success 正常` / `.tag-neutral 停用`）、准入状态（Tag：未准入 `.tag-neutral` / 准入中 `.tag-info` / 已准入 `.tag-success` / 已驳回 `.tag-danger`）、合作状态（Tag：正常合作 `.tag-success` / 暂停合作 `.tag-warning` / 已退出 `.tag-danger`）、供应商来源（Tag/文本：手工录入 `.tag-neutral`）、创建时间（等宽）、操作（`.is-actions` 右对齐，sticky right 候选：`详情`/`编辑`/`停用(启用)`/`删除` 单行紧凑）。
- 行操作：`详情`（`detail`）、`编辑`（`edit` → `#supplier-note-modal` 只读提示）、`停用`（正常行）/`启用`（停用行，`toggleStatus` 内联：确认 Modal + 本地 DEMO 状态切换 + Toast；原仅观察「停用」）、`删除`（`delete` → 确认 Modal + 本地 DEMO 移除 + Toast）。
- DEMO：12 条中性记录（`DEMO_SUP_01…12`、`示例供应商 01…12`、`示例简称 01…`、信用代码 `91300000DEMO000001…12`、`示例法定代表人 01…`、档案状态 正常×10/停用×2、准入状态 已准入×6/准入中×3/未准入×2/已驳回×1、合作状态 正常合作×8/暂停合作×2/已退出×2、来源 手工录入、创建时间示例）；10 条/页 → 2 页（原 91 条 10 页）；分页「共 N 条（DEMO）」+ `10条/页` + 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 详情 Drawer（宽 Drawer 960px，7 Tab）
- `#supplier-drawer.drawer.r5a-drawer--tabs[role="dialog"][aria-modal="true"][aria-labelledby="supplier-drawer-title"][hidden]`，右侧滑出，桌面宽 `min(960px,100vw)`（窄屏全宽）；触发 `[data-r5a-row-action="detail"]`；标题「供应商详情」+ 关闭 X；**仅 X + Esc/遮罩关闭，滚动锁，焦点陷阱与焦点返回**；无底部按钮。
- **Tab 导航**：`div[role="tablist"][aria-label="供应商详情分组"]`，7 个 `button[role="tab"][id="supplier-tab-<key>"][aria-controls="supplier-panel-<key>"][aria-selected]`：基础档案(`base`) / 联系人与组织(`contacts`) / 银行账户(`bank`) / 开票信息(`invoice`) / 资质证照(`qualification`) / 合作关系与绩效(`coop`) / 风险及操作记录(`risk`)；键盘 ←→/Home/End 切换、Enter/Space 激活；**默认选中「基础档案」**；打开新行重置为第 1 Tab；窄屏 tablist 横向滚动不换行；面板 `div[role="tabpanel"][id="supplier-panel-<key>"][aria-labelledby="supplier-tab-<key>"]` 仅激活 Tab 可见。Tab 内容由引擎块列表渲染（`fields` / `table` / `timeline` / `actions` / `notice`）。
- **Tab1 基础档案**：28 项只读字段 2 列键值网格（长字段 企业简介/备注/地址整行）；严格按 §2 字段与顺序（编码、名称、简称、信用代码、企业类型、法定代表人、注册资本(万元)、成立日期、企业规模、所属行业、企业官网、企业注册地址、实际经营地址、企业简介、供应商来源、档案状态、准入状态、合作状态、供应商分类、供应商等级、风险等级、重点供应商、战略供应商、ERP 编码、外部系统标识、备注、创建者、创建时间）；状态字段用对应当前状态 Tag（档案/准入/合作）；未采集字段值显示 `-`；网页/邮箱类 DEMO 用 `https://example.invalid` 占位；空值统一 `-`。
- **Tab2 联系人与组织**：子表 8 列（姓名/联系人类型/部门/职务/联系电话/邮箱/主要联系人/状态）；DEMO 2 行（`示例联系人 01/02`、类型 商务/技术、电话 `138****0001/0002`、邮箱 `demo@example.invalid`、主要联系人 是/否 Tag、状态 正常）；空态（如该供应商无数据时）显示原文「该供应商尚未登记联系人」。
- **Tab3 银行账户**：顶部提示原文「银行账号为敏感数据：无「银行账户查看」权限时仅显示掩码。」（`.notice.notice-info`）；右上方按钮「新增银行账户」（`data-r5a-action="add-bank-account"` → `#bank-note-modal` 只读提示：真实弹窗/字段未采集，不新增）；子表 8 列（开户名称/开户银行/开户支行/银行账号/账户类型/币种/默认/操作）；DEMO 1 行：`示例公司 A`/`示例银行 A`/`示例支行 01`/`**** **** **** 0001`（**始终掩码**）/`基本户`/`CNY 人民币`/`是`/ 操作列 `—`（操作行为未采集）；空态「暂无数据」。
- **Tab4 开票信息**：提示原文「开票信息与银行账户分开管理，此处仅用于发票开具。」；按钮「新增开票信息」（`data-r5a-action="add-invoice"` → `#invoice-note-modal` 只读提示）；子表 8 列（发票抬头/纳税人识别号/注册地址/注册电话/开户银行/发票类型/默认/操作）；DEMO 1 行：`示例公司 A`/`91300000DEMO000001`/`示例注册地址`/`138****0001`/`示例银行 A`/`增值税专用发票`/`是`/ 操作 `—`；空态「暂无数据」。
- **Tab5 资质证照**：子表 10 列（资质名称/资质类型/资质编号/发证机构/发证日期/到期日期/剩余天数/资质状态/审核状态/附件）；DEMO 2 行（`示例资质 01` ISO9001 有效/通过；`示例资质 02` 营业执照 即将到期/待审核）；「附件」列为只读链接样式按钮 `[data-r5a-row-action="attachment"]` → `#attachment-note-modal` 只读提示（附件查看/上传未采集，不打开文件/不创建 file input）；空态原文「该供应商尚未登记资质证照」。
- **Tab6 合作关系与绩效**：子块 1「合作关系」表 5 列（采购品类/合作工厂/合作状态/生效日期/失效日期；空态「该供应商尚无合作关系记录」）；子块 2「绩效评价」表 7 列（评价单号/评价周期/评价类型/总分/等级/状态/评价时间；空态「该供应商尚无绩效评价记录」；子表计数「共 N 条（DEMO）」替代子分页，DEMO 各 1 行）。
- **Tab7 风险及操作记录**：子块 1「风险记录」表 7 列（风险类型/风险等级/风险描述/发现时间/处理状态/处理人/处理时间；空态「该供应商尚无风险记录」）；子块 2「准入审批轨迹」只读时间线（节点/时间/处理人/动作/意见；空态「该供应商尚无准入申请，因此没有审批轨迹」）；DEMO：风险 1 行（质量风险/低风险/示例风险描述（DEMO）…）+ 轨迹 2 节点（采购负责人审批→审批通过）。
- 空态演示：DEMO 数据中可让部分行（如 `示例供应商 12`）各 Tab 无子数据，以展示全部 6 条空态原文；不伪造真实数据。
### 9.4.4 新增供应商（宽 Drawer 760px，D-16 >10 字段长表单，16 字段）与编辑 / 停用 / 删除
- `#supplier-modal.drawer.r5a-create-drawer[role="dialog"][aria-modal="true"][aria-labelledby="supplier-modal-title"][hidden]`，右侧宽 Drawer `min(760px,100vw)`，body 内滚动；表单 `#supplier-form[data-r5a-form="supplier-profile"]`，2 列（窄屏 1 列）+ 4 组：**基础识别**：供应商编码（input，ph=留空则按编码规则自动生成；帮助「留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。」）、`*供应商名称`（input，ph=请输入供应商名称）、供应商简称（input，ph=请输入简称）、统一社会信用代码（input，ph=18 位统一社会信用代码；18 位格式为通用示例校验，真实校验规则 `UNVERIFIED`）、企业类型（select，ph=选择企业类型；DEMO 占位：有限责任公司/股份有限公司/合伙企业/个人独资企业，真实选项未采集 `UNVERIFIED`）、法定代表人（input，ph=请输入法定代表人）；**工商与规模**：注册资本(万元)（number，min=0，step=0.01）、成立日期（type=date）、企业规模（select，ph=选择企业规模；DEMO 占位：微型/小型/中型/大型，`UNVERIFIED`）、所属行业（input，ph=请输入所属行业）、企业官网（input，ph=https://）、供应商来源（select，默认 手工录入；其他选项未采集 `UNVERIFIED`）；**地址与简介**：企业注册地址（input 整行，ph=请输入企业注册地址）、实际经营地址（input 整行，ph=请输入实际经营地址）、企业简介（textarea 整行，rows=3，maxlength=1000，`0 / 1000` 计数）；**备注**：备注（textarea 整行，maxlength=500，`0 / 500` 计数）。
- 校验与提交：1 项必填（供应商名称）；信用代码 18 位/注册资本范围/官网 URL 格式为通用示例（真实规则 `UNVERIFIED`）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
- **编辑**：`#supplier-note-modal` 只读提示「编辑供应商（未采集）」；**停用/启用**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「停用供应商（演示）」/「启用供应商（演示）」，确认后仅本地 DEMO 状态切换 + Toast；**删除**：确认 + 本地 DEMO 移除 + Toast（均含「未采集（UNVERIFIED）」说明，不真实写入）。
### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch4/supplier-profile-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH4_DEMO['supplier-profile']）
window.SRM_R5_BATCH4_DEMO = window.SRM_R5_BATCH4_DEMO || {};
window.SRM_R5_BATCH4_DEMO['supplier-profile'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { admissionStatus: [{ value: '', label: '全部' }, { value: 'none', label: '未准入' }, { value: 'pending', label: '准入中' }, { value: 'admitted', label: '已准入' }, { value: 'rejected', label: '已驳回' }], cooperationStatus: [{ value: '', label: '全部' }, { value: 'normal', label: '正常' }, { value: 'paused', label: '暂停合作' }, { value: 'exited', label: '已退出' }], archiveStatus: [{ value: '', label: '全部' }, { value: '0', label: '启用' }, { value: '1', label: '停用' }] },
  rows: [ { id: 1, supplierCode: 'DEMO_SUP_01', supplierName: '示例供应商 01', shortName: '示例简称 01', creditCode: '91300000DEMO000001', legalPerson: '示例法定代表人 01', archiveStatus: '0', archiveLabel: '正常', admissionStatus: 'admitted', admissionLabel: '已准入', cooperationStatus: 'normal', cooperationLabel: '正常合作', sourceLabel: '手工录入', createdAt: '2026-12-20 09:00:00（示例）', detail: { /* base 28 字段值；contacts 2 条；bank 1 条；invoice 1 条；qualifications 2 条；cooperations 1 条；evaluations 1 条；risks 1 条；approvalHistory 2 节点 */ }, demo: true } /* …02–12（部分行子数据为空以演示空态原文） */ ],
  form: { enterpriseTypes: [ /* DEMO 占位：有限责任公司/股份有限公司/合伙企业/个人独资企业 */ ], enterpriseScales: [ /* DEMO 占位：微型/小型/中型/大型 */ ], sourceOptions: [{ value: 'manual', label: '手工录入' }] },
  moreMenu: null
});
```
### 9.4.6 共享引擎复用与最小扩展（供 Prototyper lead；优先级 P0→P2）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（5 个 canonical pageKey：`supplier-profile`、`supplier-contact`、`supplier-qualification`、`supplier-admission`、`supplier-cooperation`）；每页 worker 只写 `prototype/pages/supplier-profile.js` 与 `prototype/data/r5-batch4/supplier-profile-demo.js`。**不修改 Batch 3 文件/代码**。
- **扩展点**：`E1` `getData` 支持 `storeKey:'r5-batch4'`（优先 `window.SRM_R5_BATCH4_DEMO`，回退 2B/2A；若 Batch 3 E1 已落地则按同一模式追加）。`E2`（P0）**多 Tab 详情 Drawer** `detail:{container:'drawer', drawerId:'supplier-drawer', width:960, title:'供应商详情', tabs:[{key,label,blocks:[...]}]}`：`blocks` 支持 `{kind:'fields', fields:[...]}`、`{kind:'table', key, title, columns:[...], rowsKey?, emptyText, count:true}`、`{kind:'timeline', key, emptyText, items:[...]}`、`{kind:'actions', buttons:[{key,label,action}]}`、`{kind:'notice', text}`；渲染 `role=tablist/tab/tabpanel` + ←→/Home/End + 默认首个 Tab + 切换重置滚动。`E3`（P0）**时间线组件**（`kind:'timeline'`：`items:[{time,node,handler,action,opinion}]`，列表语义 + 空态文案；本页 Tab7 与 `supplier-admission` 审批历史共用）。`E4`（P1）**只读提示类行内/子表动作**：`config.notes[action]` 通用 `openNote`（复用 Batch 3 E2；用于 `attachment`、`add-bank-account`、`add-invoice`、`edit`）。`E5`（P1）**内联 toggleStatus**（2B 已支持 `rowActions` 对象 `{key:'toggleStatus', inline:true}`，本页「停用/启用」复用；截图停用为蓝色 → `tone:'info'` 可配）。`E6`（P1）**detail 标签映射** `detailTagMaps:{archiveMap, admissionMap, cooperationMap}`（详情字段 Tag 与列表 `tagMaps`/`statusMap` 分离，因列表/筛选/详情文案存在差异）。`E7`（P2）列类型 `noteLink`（只读链接样式单元格，`[data-r5a-row-action="<action>"][data-row-id]` → note 弹窗；供 `supplier-cooperation` 来源准入单）。`E8`（P2）`create.container:'drawer'`（2B 已支持）+ `fields.type:'upload'` 只读占位（见 `supplier-qualification`）。
- **本页 hooks**：根 `[data-r5a-page="supplier-profile"]`；筛选 `form[data-r5a-filter="supplier-profile"]`（`name="supplierCode"|"supplierName"|"admissionStatus"|"cooperationStatus"|"archiveStatus"`）；计数 `[data-r5a-count]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="supplier-profile"]`/`[data-r5a-tbody="supplier-profile"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="supplier-profile"]`（含 `[data-r5a-page-size]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"|"edit"|"toggleStatus"|"delete"][data-row-id]`；详情 `#supplier-drawer[data-r5a-drawer="supplier-profile"]`（Tab `[data-r5a-tab="base|contacts|bank|invoice|qualification|coop|risk"]`、面板 `[data-r5a-tabpanel]`、块 `[data-r5a-detail-block="fields|table|timeline|notice"]`、子表行 `[data-r5a-subrow]`、附件 `[data-r5a-row-action="attachment"]`、`[data-r5a-action="add-bank-account"|"add-invoice"]`）；新增 `[data-r5a-action="open-create"]` → `#supplier-modal`（Drawer 760）/`#supplier-form`（字段 `#supplier-f-supplierCode|supplierName|shortName|creditCode|enterpriseType|legalPerson|registeredCapital|establishDate|enterpriseScale|industry|website|source|registerAddress|businessAddress|intro|remark`）；提示 `#supplier-note-modal`/`#bank-note-modal`/`#invoice-note-modal`/`#attachment-note-modal`；确认 `#r5a-confirm-modal`。配置：`pageKey:'supplier-profile', prefix:'supplier', storeKey:'r5-batch4', breadcrumb:['供应商管理','供应商档案'], perm:'sup:supplier:list', filter, columns[10], tagMaps:{archiveMap, admissionMap, cooperationMap, sourceMap}, pagination:{pageSize:10, pageSizes:[10]}, rowActions:['detail','edit','toggleStatus','delete'], moreMenu:null, create:{container:'drawer', modalId:'supplier-modal', width:760, fields[16]}, detail:{drawerId:'supplier-drawer', width:960, tabs[7]}, noteDialogs:['edit'], demoDataKey:'supplier-profile'`。
### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 10 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，`tableMinWidth` ~1180）；1024×900 筛选两列 + Drawer 全屏覆盖（≥960 时 960px）；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、7-Tab Drawer 全宽（tablist 横向滚动、字段单列、子表容器横向滚动）、创建 Drawer 全宽、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+颜色、Tab `role=tablist/tab/tabpanel` + `aria-selected`/`aria-controls`/`aria-labelledby` + ←→/Home/End、Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、时间线 `role=list`、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ Drawer/弹窗脚注「字段/结构已采集（VERIFIED 文本）；7-Tab 视觉布局与交互/提交未验证（UNVERIFIED）」；供应商名称/信用代码/人员/电话/邮箱/账号全为中性 DEMO 或掩码（银行账号恒为 `**** **** **** 0001`）。权限：`data-perm` 保留、不隐藏入口（D-14）；「银行账户查看」权限仅以提示原文说明，真实权限控制 `TBD`/`UNVERIFIED`。
### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：7-Tab 真实视觉布局/切换/Tab 内滚动（截图未呈现）；「新增银行账户/新增开票信息」弹窗字段与行为、各 Tab 操作列行为、附件打开；企业类型/企业规模/供应商来源完整选项；信用代码 18 位/注册资本/官网校验、编码生成/唯一性；编辑表单与回填；停用/启用/删除确认与结果；查询/分页/提交结果；档案状态（启用/停用 vs 正常）与合作状态（正常 vs 正常合作）筛选↔标签映射；银行账户掩码权限真实实现；其他角色权限；真实供应商数据。待 owner 确认（不阻塞）：7-Tab 宽 Drawer 960px 与块列表方案；新增供应商用宽 Drawer 760px（D-16 长表单）；列表 Tag 与筛选选项两套文案并存；停用/启用按行状态渲染（D-18）；DEMO 12 条 + 部分空子数据演示空态。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 供应商管理 > 供应商档案；`/supplier/profile`；`sup:supplier:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-supplier-profile`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「供应商档案」；面包屑「供应商管理>供应商档案」；无 H1 | 标题/面包屑 | `.page-head` H1「供应商档案」+ 说明 + DEMO 徽标；面包屑「供应商管理 / 供应商档案」 | 视图切换同步 | 保留标题/面包屑 + 新增页头（设计补充，UX-02） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选 5 字段（编码/名称/准入状态/合作状态/档案状态） | 多条件筛选 | 2 input + 3 select（全部 + 原样选项） | 查询本地过滤、回第 1 页 | 保留字段/选项原样（两组文案差异见 UX-04） | 覆盖 5/5 | `VERIFIED` 字段/选项 / 结果 `UNVERIFIED` |
| `F-04` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-05` | 「+ 新增供应商」→ 16 字段弹窗 | 创建供应商 | `#supplier-modal`（宽 Drawer 760px，4 分组 16 字段） | 1 必填 + 通用格式校验 + 错误摘要；确定仅示例 Toast | 保留字段/必填/控件/默认/计数；按 D-16 长表单改宽 Drawer（UX-06） | 覆盖 16/16 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-06` | 表格 10 列（无 ID） | 列表展示 | `.data-table[data-r5a-table="supplier-profile"]` 10 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；10 列可达；空值 `-` | 保留列/顺序（无 ID）；修复 4 列不可见与空白列（UX-01） | 覆盖 10/10 | `VERIFIED` 列清单 |
| `F-07` | 档案/准入/合作/来源 标签 | 状态与来源展示 | `tagMaps`：档案 正常/停用；准入 未准入/准入中/已准入/已驳回；合作 正常合作/暂停合作/已退出；来源 手工录入 | 按 DEMO 渲染；文字+颜色 | 保留已观察文案 + D-10 语义色；文案差异注明（UX-04） | 覆盖 | `VERIFIED`（已观察部分） |
| `F-08` | 行内「详情」→ 7-Tab Drawer | 只读详情（7 Tab） | `#supplier-drawer`（960px，`role=tablist` 7 Tab + 块渲染，无底部按钮） | 点击「详情」打开默认基础档案；←→/Home/End 切 Tab；Esc/遮罩/X 关闭返回焦点 | 保留 7 Tab 顺序/内容；补齐键盘/aria（UX-05） | 覆盖 7/7 Tab | 结构 `VERIFIED`（文本）/ 截图 `UNVERIFIED` |
| `F-09` | Tab1 基础档案 28 字段 | 基础信息展示 | `fields` 块 2 列键值（长字段整行），28 项顺序对齐 | 按 DEMO 渲染；空值 `-` | 保留全部 28 项 | 覆盖 28/28 | `VERIFIED` 字段 |
| `F-10` | Tab2-4 联系人/银行/开票 | 子表 + 空态 + 按钮 + 提示 | 联系人表 8 列 + 空态原文；银行提示原文 +「新增银行账户」只读提示 + 表 8 列 + 掩码；开票提示原文 +「新增开票信息」只读提示 + 表 8 列 | 按钮仅只读提示；账号恒掩码；空态原文 | 保留列/空态/提示原文；按钮安全占位 | 覆盖 3/3 Tab | 结构 `VERIFIED` / 弹窗 `UNVERIFIED` |
| `F-11` | Tab5 资质证照（10 列含附件） | 子表 + 空态 | 表 10 列 + 附件只读链接提示 + 空态原文 | 附件不打开/不上传 | 保留 10 列 | 覆盖 10/10 | `VERIFIED` 结构 |
| `F-12` | Tab6 合作关系与绩效（2 表） | 子表 + 空态 | 合作关系表 5 列 + 绩效评价表 7 列 + 各空态原文 + 子表计数 | 只读展示 | 保留 2 表/列/空态；子分页以计数替代（DEMO） | 覆盖 2/2 子表 | `VERIFIED` 结构 |
| `F-13` | Tab7 风险记录 + 准入审批轨迹 | 子表 + 时间线 + 空态 | 风险表 7 列 + `timeline` 块 + 各空态原文 | 只读展示 | 保留 7 列/时间线/空态 | 覆盖 2/2 子块 | `VERIFIED` 结构 |
| `F-14` | 行内「编辑」 | 行编辑（未采集） | `.link-btn` 编辑 → `#supplier-note-modal` 只读提示 | 仅提示未采集，不写入 | 保留入口 + 安全占位 | 覆盖（安全占位） | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-15` | 行内「停用」 | 状态切换（未点击） | 内联 `toggleStatus`：正常行「停用」/停用行「启用」→ `#r5a-confirm-modal` + 本地 DEMO 切换 | 确认后仅本地 DEMO 状态变化 + Toast | 保留动作；按行状态渲染（D-18 语义） | 覆盖 | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-16` | 行内「删除」 | 行删除（未采集） | `.link-btn--danger` → `#r5a-confirm-modal` + 本地 DEMO 移除 | 确认后仅本地 DEMO 移除 + Toast | 保留动作 + danger/确认（UX-03） | 覆盖（安全占位） | 按钮 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-17` | 分页（共 91 条/10条/页/10 页/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；筛选回页 1 | 保留含每页条数下拉与省略号/前往页 | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-18` | 权限 `sup:supplier:list`；银行账户查看权限提示 | 权限/可见性 | `data-perm` 元数据；掩码提示原文 | 其他角色/权限待验证（D-14） | 保留；真实权限控制 `TBD` | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-19` | 未观察 Loading/No-result/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-20` | 顶部多页签「供应商档案」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-profile-1440x1000.png` | `#view-supplier-profile` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch4/supplier-profile-390x844.png` | `#view-supplier-profile` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 7-Tab 详情：基础档案 | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-profile-detail-base-1440x1000.png` | `#view-supplier-profile` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 7-Tab 详情：联系人与组织（子表） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-profile-detail-contacts-1440x1000.png` | `#view-supplier-profile` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 7-Tab 详情：空态演示（示例供应商 12） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-profile-detail-empty-1440x1000.png` | `#view-supplier-profile` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 新增供应商宽 Drawer（16 字段） | 1440×1000 | `design/pages/screenshots/r5-batch4/supplier-profile-add-supplier-1440x1000.png` | `#view-supplier-profile` 详情/弹窗见文件名 | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 4A 五页验收 **408/408 PASS**（每视口 136 项：1440×1000 / 1024×900 / 390×844；其中 supplier-profile 41、supplier-contact 21、supplier-qualification 25、supplier-admission 19、supplier-cooperation 30）；同轮回归 **336/336 PASS**（每视口 112 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + 消息页确认（含 `#confirm-modal` 隔离）+ Batch 1 首页/消息 + foundation/design-demo + 剩余真实占位（supplier-classify）+ Batch 3 7 页（含 base-price 空态重进重置、system-file「打开」标签））；Batch 3 原 556 项套件重跑 **556/556 PASS**（184/186/186）。三视口无页面级横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选/列可达/状态 Tag/行操作/详情 Drawer 或 Tab/弹窗或 Drawer 校验/确认/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅本地 DEMO 或只读安全占位；三视口无溢出 | 5 字段筛选（编码/名称/准入 4/合作 3/档案 2，选项与原样文案一致）；10 列（无 ID）全部可达（容器横向滚动 + 操作列 sticky）；12 条 DEMO 10 条/页 2 页（10 条/页下拉仅 10）；三组状态 Tag（档案 正常/停用、准入 未准入/准入中/已准入/已驳回、合作 正常合作/暂停合作/已退出）+ 来源 Tag（手工录入）；行内 4 动作 详情/编辑/停用(启用)/删除（无「更多」）；停用/启用按行状态渲染（D-18），确认后仅本地 DEMO 切换 + Toast；删除确认 + 本地移除（12→11）；编辑只读提示；**详情宽 Drawer 960px 7 Tab**（role=tablist/tab/aria-selected/aria-controls/aria-labelledby，默认基础档案，←→/Home/End + tabindex 管理，切换重置滚动）：基础档案 28 字段严格按 §2 顺序、联系人与组织 8 列 + 空态「该供应商尚未登记联系人」、银行账户提示原文 +「新增银行账户」只读提示 + 8 列 + 账号恒掩码 `**** **** **** 0001` + 空态「暂无数据」、开票信息提示原文 +「新增开票信息」只读提示 + 8 列 + 空态「暂无数据」、资质证照 10 列含附件只读链接（→ `#attachment-note-modal`）+ 空态「该供应商尚未登记资质证照」、合作关系 5 列 + 绩效评价 7 列 + 两条空态原文、风险记录 7 列 + 准入审批轨迹时间线（ol role=list、标记 aria-hidden、2 节点）+ 两条空态原文；Drawer 内无 input/textarea/select、无底部按钮，仅 X/Esc/遮罩（点 Drawer 内只读提示后 Drawer 仍保留，通过 app.js 可选 `keepDrawer` 参数实现）；示例供应商 12 全部 8 条空态原文可达；新增供应商 Drawer 760px 16 字段 4 组 1 必填（编码占位、信用代码帮助、企业简介 0/1000、备注 0/500 计数），空提交报 `supplierName` 并聚焦、有效提交仅关闭 + Toast 不新增 DEMO 行。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：7 Tab 键盘/aria、28 字段顺序、银行账号恒掩码、3 条提示/8 条空态原文、无底部按钮/无 file input、16 字段 Drawer 760、D-18 停用/启用、12 条 2 页 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1/`data-perm="sup:supplier:list"`/`.page-head`；5 字段筛选（供应商编码/供应商名称/准入状态 4 项/合作状态 3 项/档案状态 2 项）+ 查询/重置/Enter/No-result＋重置；10 列（无 ID）全部可达（容器滚动 + 操作列 sticky）、三组状态 Tag（档案 正常/停用；准入 未准入/准入中/已准入/已驳回；合作 正常合作/暂停合作/已退出）+ 来源 Tag 手工录入；12 条 DEMO、10 条/页 2 页、仅 10 条/页下拉、无「更多」；行内 详情/编辑/停用(启用)/删除（D-18：停用行显示「启用」、无模板源码泄漏；停用/启用确认 + 本地 DEMO 切换；编辑只读提示；删除确认 + 本地移除 12→11）；详情 960px 宽 Drawer 7 Tab（`role=tablist/tab/tabpanel`、`aria-selected`/`controls`/`labelledby`、←→/Home/End、默认基础档案、窄屏 tablist 横向滚动）；Tab1 基础档案 28 字段严格按序、Tab2 联系人 8 列、Tab3 银行账户 3 条提示/按钮/8 列/账号恒掩码 `**** **** **** 0001`、Tab4 开票信息提示/按钮/8 列、Tab5 资质证照 10 列含附件只读链接、Tab6 合作关系 5 列 + 绩效评价 7 列、Tab7 风险记录 7 列 + 准入审批轨迹时间线（`ol[role=list]` 2 节点）；示例供应商 12 展示全部 8 条空态原文；Drawer 无 input/textarea/select、无底部按钮，仅 X/Esc/遮罩；新增供应商 760px 宽 Drawer 16 字段 4 分组 1 必填（编码留空自动生成 placeholder、信用代码 18 位提示、企业简介 0/1000、备注 0/500、企业类型/规模/来源 select），空提交错误摘要/`aria-invalid`/首错聚焦、有效提交仅关闭 + Toast 不写表格、取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁正常 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文案与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；列表 Tag 与筛选两套已采集文案并存且在用例中核对；停用/启用按行状态（D-18）；写入类仅只读提示/确认/本地 DEMO；未验证项保持 `UNVERIFIED`，未冒充真实规则 |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置；7 Tab 键盘 ←→/Home/End 与 `aria-*`；Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁；Drawer 内只读提示（银行/开票/附件）通过 `openModal keepDrawer` 保持父 Drawer，关闭提示后焦点回到触发按钮，再 Esc 才关闭 Drawer；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位，与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 focus-visible 环、计数 `aria-live`、表格 `caption`、状态不单靠颜色（Tag 文本 + `aria-hidden` 圆点）、`prefers-reduced-motion` 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表仅在容器内滚动、操作列 sticky；960px 详情 Drawer / 760px 新增 Drawer 在桌面按设定宽度、在 390 全宽，打开时页面无溢出；Logo 170×24；本地 75 个 `file://` 资源（Batch 4A 新增 11：`r5-batch4.css` + 5 data + 5 page），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 4A 设计；本页 §9.6 引用的 6 张 `r5-batch4/supplier-profile-*.png` 全部存在且为 DEMO 数据；24 张 r5-batch4 截图均为 DEMO，本轮独立 QA 无视觉变更未重拍；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实供应商/信用代码/法人/人员/真实电话/邮箱/银行账号；电话掩码 `138****0001`、邮箱 `demo@example.invalid`、官网 `https://example.invalid/...`、银行账号恒为 `**** **** **** 0001`；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B/3 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/字体/库；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 189/189 通过（主套件 177 + 专项补充 12，三视口）；Batch 4A 五页独立验收合计 768/768 通过（1440×1000 257、1024×900 256、390×844 255），0 失败；同轮回归 105/105 通过（Batch 2A 8 页、Batch 2B 8 页、Batch 3 7 页含 system-file「打开」与 base-price 重进空态、Batch 2.1 用户页、消息确认、foundation/design-demo、剩余真实占位）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 首轮与复验均 0 缺陷；无未关闭问题（QA 自测脚本口径修正不计产品缺陷） |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/7 Tab 结构/新增弹窗 16 字段；详情截图未呈现抽屉） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/supplier-profile.js` + `prototype/data/r5-batch4/supplier-profile-demo.js` + 共享 `r5-list-engine.js`（Batch 4A E1–E9 扩展）/ `r5-batch4.css`；自测 408/408 PASS（见 §9.7）；独立 QA 768/768 通过（本页 189/189），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（文本）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；7-Tab 真实视觉布局/切换、新增银行账户/开票信息弹窗、附件打开、企业类型/规模/来源完整选项、信用代码/注册资本/官网真实校验、编码生成/唯一性、编辑回填、停用/启用/删除与提交结果、状态文案映射、银行掩码权限真实实现、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
