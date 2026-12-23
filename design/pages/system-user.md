# 页面级交付记录 · `system-user`（系统管理 / 用户管理）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9（页面级交付模板）· 阶段：R5 Batch 2.1（逐页交付第一页）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-23；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。
> 边界：新 UI 为 **PROPOSED 设计交付**（R4 基线已获 owner 确认 2026-12-22，本页已于 2026-12-23 由 Prototyper 实现为本地静态原型，未提交）；原系统证据来自 Researcher R2/V2 只读采集；不抄录真实账号/姓名/部门/手机号等敏感值；不调用真实 API、不执行真实写入；本记录不修改 `prototype/**`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 | 说明 |
|---|---|---|
| Page Key / 页面 ID | `system-user` | 由路由 `/system/user` 生成（kebab-case），与 `FUNCTION_MAPPING_MATRIX.md` §3.3 用户管理映射一致 |
| 所属模块 | 系统管理 | `MENU_TREE.md` 顶级分组「系统管理」（排序 3） |
| 原系统菜单路径 | 系统管理 > 用户管理 | `MENU_TREE.md`（排序 1） |
| 原系统路由 / URL | `/system/user`（组件 `system/user/index`） | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` 系统管理表 |
| 新 UI 入口 / 视图 | Sidebar「系统管理」>「用户管理」；新视图 `data-view="system-user"` / `id="view-system-user"` / `data-page-key="system-user"`；导航项 `data-view-target` 由 `real-placeholder` 改为 `system-user`（Prototyper 实现） | PROPOSED；Batch 1 已建立真实 46 页导航壳，本页为首个脱离占位的真实业务页 |
| 权限标识 | `system:user:list`（保留为元数据 `data-perm`；不隐藏入口，owner D-14） | `MENU_TREE.md` |
| 页面模式 | B2 列表页模式 + 左侧部门树面板（截图证据）+ B4 新增表单（宽 Modal，D-16 中等表单规则） | 依据 `STYLE_GUIDE.md` B2/B4、R4 §3.2/§3.3/§3.5 |
| 负责人 / 记录人 | Designer（设计记录）；Prototyper（本地原型已实现，2026-12-23）；QA（独立验收 PASS，2026-12-23） | — |
| 当前总体证据等级 | 原系统结构（筛选/列/按钮/分页/新增弹窗字段/状态选项）`VERIFIED`；部门树面板=截图可见（存在性 VERIFIED，交互 UNVERIFIED）；编辑/重置密码/删除真实流程、提交结果、其他角色权限 `UNVERIFIED`；新 UI 设计 `PROPOSED` | 两套证据等级分开标注 |
| 当前交付状态 | `QA_PASSED`（Designer 完成 §9.0–§9.5；Prototyper 完成 §9.6/§9.7 本地静态原型；独立 QA PASS，2026-12-23） | 新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`；交付状态取值见模板 §9.0 |
| 最后更新 | 2026-12-23（Designer 设计 + Prototyper 实现记录） | — |

## 9.1 原系统页面证据

| 证据项 | 记录 | 状态 |
|---|---|---|
| 测试环境 / 入口 URL（脱敏） | Researcher 隔离测试环境（`FUNCTION_INVENTORY.md` 头部；仅只读测试，凭据未记录） | `VERIFIED` |
| 真实访问路由 / URL | `/system/user` | `VERIFIED` |
| 采集日期与执行人 | 2026-12-22 UTC / Researcher（R2 首轮 + V2 复核；只读） | `VERIFIED` |
| 隔离浏览器 Profile | 「SRM Phase 0 Test」（`c25239d2-0a97-419c-a22f-b015298d4384`） | `VERIFIED` |
| 页面截图路径（本地/受控、不入库） | `screenshots/system-user.png`（列表页）、`screenshots/add-system-user.png`（新增用户弹窗）；截图含真实账号/部门/手机号等敏感值，仅 Researcher 本地受控保存，本记录与原型一律不抄录 | `VERIFIED` |
| 清单/原始提取 | `FUNCTION_INVENTORY.md` 系统管理表·用户管理行、§3（新增用户弹窗）、§3c（状态选项）；`raw/pages/system-user-ex.txt`、`raw/v2/add-system-user.txt`、`raw/v2/opts-system-user.txt` | `VERIFIED` |
| 关键只读观察记录（页面结构/可见内容） | 标题「用户管理」；面包屑「系统管理>用户管理」；筛选：账号（input，ph=登录账号）、姓名（input，ph=姓名）、状态（下拉，截图 placeholder「请选择」；§3c 选项 正常/停用）；按钮：搜索、重置（筛选卡）、新增（表格卡上方）、行内 编辑/重置密码/删除；表格 DOM 列 8 列：ID、账号、姓名、部门、手机号、状态、创建时间、操作；首屏行数=2；分页「共 2 条 10条/页 1 前往 页」；**截图另见左侧「部门」树面板**：标题「部门」+「+」图标，树形层级（集团 → 部门 → 组/仓 等，节点带红色删除图标），该面板未出现在 `FUNCTION_INVENTORY.md` 该行与 `raw/pages/system-user-ex.txt` 提取中，属截图直接可见的真实 UI 组成部分；新增用户弹窗（§3，打开后取消）：标题「新增用户」，11 字段（*登录账号、*姓名、*初始密码、所属部门 select、手机号、邮箱、性别 select、状态 radio 正常/停用、角色 select、岗位 select、备注 textarea），底部 取消/确定，截图为 2 列布局（角色/岗位/备注占整行，标签右对齐，必填红星） | `VERIFIED`（结构/字段/选项文本）；真实数据值不抄录 |
| 证据差异说明 | ① 截图 1440 宽度下表格可见列仅 ID/账号/姓名/部门/手机号/操作，手机号列被截断、「状态/创建时间」列未见于截图（DOM 提取为 8 列）——按 **DOM 证据保留 8 列**，截图差异记录为列宽/横向滚动问题（见 §9.3 UX-03）。② `raw/pages/system-user-ex.txt` 的 filters 数组含一个空项 `"[]"`（提取器残留），按 3 个有效筛选字段处理。③ 部门树面板仅有截图证据，无清单/提取记录，交互（点击过滤/增删）完全未验证 | `VERIFIED`（差异记录）/ 部门树交互 `UNVERIFIED` |
| 证据限制/未覆盖区域 | 行内「编辑」表单未打开（结构/回填 UNVERIFIED）；「重置密码」「删除」确认与结果未验证；新增弹窗「确定」提交校验/成功失败反馈未验证；状态筛选/查询按钮点击结果未验证；分页交互结果未验证；部门树节点点击是否过滤用户、增/删图标行为未验证；Loading/Empty/Error 状态未观察；其他角色权限未验证；真实账号/姓名/部门/手机号/创建时间不抄录 | `UNVERIFIED` / 不抄录 |

- 规则执行：真实截图未入仓库；未将旧原型/DEMO 截图当作原系统证据；不含账号密码/Cookie/Token。

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统实际观察） | 触发/入口 | 证据引用 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单 / 路由 | 系统管理 > 用户管理；路由 `/system/user`；组件 `system/user/index`；权限标识 `system:user:list` | Sidebar 菜单 | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 页面标题 / 面包屑 | 标题「用户管理」；面包屑「系统管理>用户管理」 | 页面加载 | `FUNCTION_INVENTORY.md`；`system-user.png` | `VERIFIED` |
| `F-03` | 筛选：账号 | 文本输入，placeholder「登录账号」 | 筛选卡 | `FUNCTION_INVENTORY.md`；`raw/pages/system-user-ex.txt` | `VERIFIED`（字段）；查询结果 `UNVERIFIED` |
| `F-04` | 筛选：姓名 | 文本输入，placeholder「姓名」 | 筛选卡 | 同上 | `VERIFIED`（字段）；查询结果 `UNVERIFIED` |
| `F-05` | 筛选：状态 | 下拉（截图 placeholder「请选择」）；选项 正常/停用（§3c 已采集） | 筛选卡 | `raw/v2/opts-system-user.txt`；`system-user.png` | `VERIFIED`（字段/选项）；触发方式 `UNVERIFIED` |
| `F-06` | 查询 / 重置 | 筛选卡内「搜索」（主按钮）与「重置」按钮 | 筛选卡 | `FUNCTION_INVENTORY.md`；`system-user.png` | `VERIFIED`（按钮存在）；交互结果 `UNVERIFIED` |
| `F-07` | 新增入口 | 表格卡上方「新增」主按钮；打开「新增用户」弹窗 | 页面 | `FUNCTION_INVENTORY.md`；`system-user.png` | `VERIFIED` |
| `F-08` | 新增用户弹窗 | 标题「新增用户」；11 字段：*登录账号[input]、*姓名[input]、*初始密码[input]、所属部门[select]、手机号[input]、邮箱[input]、性别[select]、状态[radio 正常/停用]、角色[select]、岗位[select]、备注[textarea]；底部 取消/确定；截图为 2 列布局（角色/岗位/备注整行）；已打开读取后取消，提交未验证 | 「新增」按钮 | `FUNCTION_INVENTORY.md` §3；`raw/v2/add-system-user.txt`；`add-system-user.png` | `VERIFIED`（字段/必填/控件/按钮；仅打开/取消）；提交结果 `UNVERIFIED` |
| `F-09` | 表格列 | 8 列：ID、账号、姓名、部门、手机号、状态、创建时间、操作（DOM 证据；截图 1440 下状态/创建时间列被截断未见） | 主内容区 | `raw/pages/system-user-ex.txt`；`system-user.png` | `VERIFIED`（列清单） |
| `F-10` | 状态标签 | 状态列标签（示例观察：正常） | 状态列 | `FUNCTION_INVENTORY.md`；`system-user.png` | `VERIFIED`（已观察） |
| `F-11` | 行内操作 | 每行 编辑（蓝色文本链接）、重置密码（橙色文本链接）、删除（红色文本链接）；均未点击 | 操作列 | `FUNCTION_INVENTORY.md`；`system-user.png` | `VERIFIED`（按钮存在）；表单/确认/结果 `UNVERIFIED` |
| `F-12` | 分页 | 共 2 条、10条/页（select）、页码 1、上一页/下一页、前往页 | 表格底部 | `FUNCTION_INVENTORY.md`；`system-user.png` | `VERIFIED`（结构）；交互结果 `UNVERIFIED` |
| `F-13` | 部门树面板 | 页面左侧「部门」面板：标题 +「+」图标；树形层级（集团 → 部门 → 组/仓，节点带红色删除图标）；FUNCTION_INVENTORY 行与 raw 提取均未记录该面板，属截图直接可见的真实 UI 组成；节点点击是否过滤用户、增/删行为均未验证 | 页面左侧 | `screenshots/system-user.png`（截图观察） | 存在性 `VERIFIED`（截图）；交互 `UNVERIFIED` |
| `F-14` | 权限 / 可见性 | 权限标识 `system:user:list`；当前管理员账号可见全部；其他角色未验证 | 菜单/页面/按钮 | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` §6 | `VERIFIED`（标识/管理员可见）；其他角色 `UNVERIFIED` |
| `F-15` | 状态 / 加载 / 空态 / 错误 | 未观察 Loading/Empty/Error/No-result 状态（无证据） | — | `FUNCTION_INVENTORY.md` §7 | `UNVERIFIED`（设计补充见 §9.4） |
| `F-16` | 全局 Shell / 多页签 | 顶部多页签栏可见「用户管理」标签；侧栏手风琴展开（系统管理组展开，用户管理高亮） | 全局框架 | `system-user.png`；`raw-notes.md` §4 | `VERIFIED`（观察）；新 UI 依 owner D-02 移除多页签 |

## 9.3 原页面 UX 问题

> 仅记录有真实截图/提取依据的观察与设计机会；不把“与旧系统不同”本身当问题；无证据处标“设计机会”。

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/观察） | 严重度 | 证据引用 | 设计影响/对应原则 |
|---|---|---|---|---|---|
| `UX-01` | 表格列宽 | 1440 宽度下表格列被挤压：手机号列内容截断、状态/创建时间列在截图中不可见，未见明确横向滚动提示；列信息完整性受损 | 高 | `system-user.png`（截图可见列 vs DOM 8 列） | 新 UI 表格必须保证 8 列完整可达：容器 `.table-scroll` 横向滚动 + 滚动可达性提示（阴影/可聚焦 region）；数值/短列定宽、长文本列弹性 |
| `UX-02` | 部门树面板 | 树面板与右侧内容各自成卡，面板下方大面积空白；节点直接暴露红色删除图标，误点风险高且未见确认（点击行为未验证）；无搜索/折叠辅助 | 中 | `system-user.png` | 新 UI 保留部门树入口（截图证据）；删除类图标改为次级入口/确认流（静态演示）；候选增加节点搜索/折叠（PROPOSED，待 owner 确认，不改变数据） |
| `UX-03` | 筛选区 | 筛选按钮文案「搜索」（与其他页「查询」不一致）；筛选卡与新增/表格卡分离，操作动线断裂；状态筛选 placeholder「请选择」无“全部”语义提示 | 中 | `system-user.png`；`FUNCTION_INVENTORY.md`（32 页搜索 vs 7 页查询） | 依 owner D-01 统一「查询」「重置」；筛选卡与表格卡同列布局、间距统一；状态选项含「全部」 |
| `UX-04` | 行内操作 | 编辑/重置密码/删除三个彩色文本链接并排，语义主要靠颜色（蓝/橙/红），无图标/分组；破坏性操作与普通操作视觉权重接近 | 中 | `system-user.png` | 新 UI 保留全部动作与文案；重置密码/删除使用 danger 语义 + 二次确认 Modal；编辑为普通 link；文字+颜色双通道 |
| `UX-05` | 新增弹窗 | 11 字段无分组标题、标签右对齐双列，角色/岗位/备注整行；必填仅红星；长表单无错误摘要/滚动策略证据 | 低 | `add-system-user.png`；`raw/v2/add-system-user.txt` | 新 UI 按 D-16 用宽 Modal（~760px）+ 字段分组（账号信息/联系与组织/权限与补充）+ 错误摘要复用 + body 滚动 |
| `UX-06` | 页面层级 | 页面标题区弱（无 H1 区，直接筛选卡），面包屑下紧跟内容，视觉层级平 | 低 | `system-user.png` | 新 UI 使用统一 `.page-head`（H1 + 说明 + DEMO 徽标 + 主操作），层级清晰 |
| `UX-07` | 状态覆盖 | 未观察 Loading/Empty/Error/No-result 与查询无结果表现（观察未覆盖，设计机会） | 低（设计机会） | `FUNCTION_INVENTORY.md` §7 | 设计补充：复用骨架/Empty/No-result/Error-Retry 组件；DEMO 数据演示 |
| `UX-08` | 全局 Shell | 顶部多页签与面包屑/侧栏并存（同 Batch 1 观察） | 中 | `system-user.png`；`raw-notes.md` §4 | 依 owner D-02 移除顶部多页签；Sidebar 当前态 + 面包屑 |

## 9.4 新页面设计方案（PROPOSED，待实现）

> 设计状态：**PROPOSED（设计交付）**；R4 基线已获 owner 确认；实现由 Prototyper 完成后填 §9.6/§9.7，QA 填 §9.8/§9.9。全部数据为 DEMO；无 API/localStorage/真实写入。

### 9.4.1 页面布局与信息架构

- **视图**：`<section class="view" data-view="system-user" id="view-system-user" data-page-key="system-user" data-demo-view="true" hidden>`；导航项（`navigation-real.js` 中 `system-user`）`data-view-target` 改为 `system-user`；面包屑「系统管理 / 用户管理」；`data-perm="system:user:list"` 保留为元数据（不隐藏入口，D-14）。
- **页面标题区** `.page-head`：Eyebrow `SYSTEM · USERS`（或同风格）、H1「用户管理」、说明「系统账号与组织归属管理（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标 + 示例日期；右侧主操作「新增用户」（`.btn-primary`，`data-r5-action="open-user-modal"`）。
- **主体布局**：`.user-page-grid`（CSS Grid）——左侧 **部门树面板**（候选宽 240–280px）+ 右侧 **筛选/表格列**：
  - **≥1080px**：左右并排；部门树面板独立 `.card`，内部滚动，与表格卡同高上限。
  - **≤1080px**：部门树折叠为筛选区上方入口按钮「部门」（打开 `.drawer` 部门树抽屉，复用现有 Drawer 机制），或直接堆叠在筛选卡上方（Prototyper 择一，推荐抽屉）。
  - **≤760px**：单列；部门树默认收起为顶部按钮/抽屉；筛选单列；表格容器内横向滚动。
- **右侧内容顺序**：① 筛选卡（账号/姓名/状态 + 查询/重置）；② 工具行（结果计数 `[data-r5-count]`「共 N 条（DEMO）」`aria-live="polite"`；「新增用户」次位按钮——主按钮已在页头，工具行保留同名次按钮或不重复，Prototyper 按视觉密度定，推荐仅页头主按钮 + 工具行不重复）；③ 表格卡（8 列）；④ 分页（`.table-footer`）。
- **部门树面板（截图证据驱动，必须包含）**：
  - 标题「部门」+ 右侧「+」图标按钮（`aria-label="新增部门（演示）"`）。
  - DEMO 树（中性名称，**不抄录真实部门名**）：`示例集团` → `示例部门 A`（`示例组 A1`、`示例组 A2`）、`示例部门 B`、`示例部门 C`、`示例部门 D`；结构层级与截图一致（集团→部门→组/仓 两级深度即可）。
  - 语义：`<ul role="tree">` + `role="treeitem"` + `aria-expanded`/`aria-selected`；节点为可聚焦按钮；键盘 ↑↓ 移动、←→ 折叠/展开、Enter 选择（PROPOSED）。
  - **交互（候选，PROPOSED；真实行为 UNVERIFIED）**：点击部门节点 → 按该节点（含子节点）过滤右侧 DEMO 用户表并更新计数；再次点击/选择「全部」恢复。面板顶部标注「部门树交互未采集（UNVERIFIED），此处为本地演示」。
  - 节点删除图标与「+」：保留为视觉入口（对齐截图），但默认 `aria-disabled="true"` 或点击仅 Toast「静态演示：部门增删未采集（UNVERIFIED），不执行真实操作」；**不得真实增删**。

### 9.4.2 表格设计（8 列，DOM 证据优先）

- 结构：`.table-scroll[role="region"][tabindex="0"][aria-label="用户列表（DEMO 演示数据，可横向滚动）"] > table.data-table[data-r5-table="system-user"]`，`<caption class="sr-only">用户列表（DEMO 演示数据）</caption>`。
- 列（保留全部 8 列与顺序）：ID（等宽右对齐弱化 muted）、账号（主文本 `.cell-primary`）、姓名、部门、手机号（等宽 `--font-numeric`，占位形如 `138****0001`）、状态（`.tag`）、创建时间（等宽，示例日期）、操作（`.is-actions` 右对齐）。
- 列宽策略（修复 UX-01）：短列（ID/状态/操作）定宽不换行，长文本列（姓名/部门/账号）弹性 + 截断 + `title`；总宽超出容器时**仅表格容器横向滚动**，滚动区可键盘聚焦（tabindex=0）并有边缘阴影提示（候选）。
- 状态标签（D-10 候选）：正常 → `.tag-success`、停用 → `.tag-neutral`（文字 + 圆点，不单靠颜色）。
- 行操作（保留全部入口）：`编辑`（`.link-btn`）、`重置密码`（`.link-btn` + danger 文字色候选或 `.link-btn--danger`）、`删除`（danger 色）；每个按钮带 `data-r5-action="edit-user|reset-password|delete-user"` 与 `data-user-id`；点击行为见 §9.4.4（安全占位，不执行真实写入）。
- DEMO 数据：12 条中性记录（`demo_user_01…demo_user_12`、`示例用户 01…12`、部门取部门树中性节点、手机号 `138****00XX` 式占位、状态 正常×9/停用×3、创建时间 示例日期），`demo:true`；10 条/页 → 2 页，可演示分页。
- 分页：复用 `.pagination/.page-btn`（`data-r5-pagination="system-user"`；上一页/下一页 `aria-label`、当前页 `aria-current="page"`、`共 N 条（DEMO）`、`10条/页` 文本、前往页表单复用 Batch 1 `[data-r5-jump-*]` 模式）；筛选/树选择变化时回第 1 页。
- 状态：Loading `.skeleton-table`（首帧或切换演示）、Empty `.empty-state`（无数据 DEMO 场景）、No-result `.no-result`（筛选/树过滤无匹配 + 重置按钮）、Error `.state-error` + 重试示例（不调 API）。

### 9.4.3 新增用户弹窗（宽 Modal，D-16 中等表单规则）

- 容器：`#user-modal.modal.wide-modal[data-open="false"][role="dialog"][aria-modal="true"][aria-labelledby="user-modal-title"][hidden]`；宽 **760px**（`width:min(760px,100%)`；≤760px 全宽 padding 12px）；`.modal-body` 内部滚动；焦点陷阱/Esc/遮罩/焦点返回复用 `app.js` openModal/closeModal。
- 触发：页头「新增用户」`data-r5-action="open-user-modal"`（`aria-haspopup="dialog"`、`aria-controls="user-modal"`、`aria-expanded` 同步）。
- 表单：`form#user-form[data-user-form="create"]` novalidate；**2 列字段网格 + 分组标题**（窄屏单列）：
  - 组 1 账号信息：`*登录账号`（input，ph=登录账号）、`*姓名`（input，ph=姓名）、`*初始密码`（input type=password，ph=初始密码）、`状态`（radio：正常[默认]/停用，与截图一致）。
  - 组 2 联系与组织：`所属部门`（select，选项=部门树中性节点 + 请选择）、`手机号`（input，ph=手机号）、`邮箱`（input type=email，ph=邮箱）、`性别`（select，截图默认「男」；其余选项未采集 → DEMO 占位 男/女/保密 并标 UNVERIFIED）。
  - 组 3 权限与补充（整行）：`角色`（select，ph=选择角色；真实选项未采集 → 中性 DEMO 选项 示例角色 A/B，标 UNVERIFIED）、`岗位`（select，ph=选择岗位；同上 示例岗位 A/B）、`备注`（textarea）。
  - 字段顺序/必填/控件类型与 §3 证据一一对应；必填红星 `.required-mark` + `required`/`aria-required="true"`；label 在上（新 UI 统一规范，替代旧右对齐）。
- 校验（复用现有机制）：blur/提交校验必填；邮箱/手机号格式为通用示例规则（非业务规则，标注演示）；错误 `.field.is-error` + `[data-error-for]`（role=alert）；顶部 `.form-error-summary`（`data-form-error-summary`）列出错误并聚焦首个；成功字段可复用 `.is-success`。
- 底部：`.modal-foot` 取消（`data-action="close-modal"`）+ 确定（`type=submit`，`.btn-primary`）；提交仅本地校验 + 关闭 + Toast「示例反馈：静态演示，不提交真实数据」（沿用 app.js 全局 form 阻止）；**真实提交校验/成功失败反馈 UNVERIFIED**；弹窗顶部或脚注标注「字段结构已采集（VERIFIED）；提交行为未验证（UNVERIFIED）」。
- 未采集的 select 选项（性别/角色/岗位/所属部门真实值）一律中性 DEMO 占位并标 UNVERIFIED，不臆造真实选项。

### 9.4.4 编辑 / 重置密码 / 删除（安全占位交互）

- **编辑**：保留按钮；真实编辑表单结构/回填未采集（UNVERIFIED）。点击 → 打开 `#user-note-modal`（只读提示 Modal，复用 `.modal` + 短文本）：标题「编辑用户（未采集）」、说明「旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。」、按钮「知道了」（关闭，焦点返回触发行按钮）。**不复用新增弹窗冒充编辑表单**。
- **重置密码**：保留按钮（danger 语义）。点击 → 复用/扩展 `#confirm-modal`（`role="alertdialog"`）：标题「重置密码（演示）」、描述「将把该示例用户的密码重置为初始密码。真实重置规则与结果未采集（UNVERIFIED）；确认仅产生本地演示反馈，不执行真实操作。」、取消（默认焦点）/确认；确认后仅 Toast「示例反馈：重置密码为静态演示（不执行真实操作）」，不改变数据。
- **删除**：保留按钮（danger）。点击 → `#confirm-modal` 确认：标题「删除用户（演示）」、描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅从**本地 DEMO 内存数组**移除该行 + 重渲染 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」（与 Batch 1「全部已读」本地演示同级先例）；取消不改变。
- 三个动作均不写 localStorage、不调 API；确认文案必须显式包含「演示/未采集（UNVERIFIED）」字样。

### 9.4.5 数据文件建议与 Schema（供 Prototyper 实现）

- 新文件 `prototype/data/r5-batch2-demo.js`（在 `app.js` 之前加载；IIFE 冻结挂载；与 Batch 1 `r5-batch1-demo.js`、Wave 2 `dashboard-demo.js` 分离；不修改现有数据文件）→ `window.SRM_R5_BATCH2_DEMO`：

```js
window.SRM_R5_BATCH2_DEMO = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23', note: '仅用于本地静态原型演示，不代表真实 SRM 数据或业务规则' },
  systemUser: {
    pageSize: 10,
    filters: {
      status: [ { value: '', label: '全部' }, { value: '0', label: '正常' }, { value: '1', label: '停用' } ] // 选项文本来自 §3c（VERIFIED）
    },
    departments: [ // 中性 DEMO 树（结构对齐截图层级；名称不抄录真实部门）
      { id: 'd-root', label: '示例集团', parent: null, children: ['d-a','d-b','d-c','d-d'], demo: true },
      { id: 'd-a', label: '示例部门 A', parent: 'd-root', children: ['d-a1','d-a2'], demo: true },
      { id: 'd-a1', label: '示例组 A1', parent: 'd-a', children: [], demo: true },
      { id: 'd-a2', label: '示例组 A2', parent: 'd-a', children: [], demo: true },
      { id: 'd-b', label: '示例部门 B', parent: 'd-root', children: [], demo: true },
      { id: 'd-c', label: '示例部门 C', parent: 'd-root', children: [], demo: true },
      { id: 'd-d', label: '示例部门 D', parent: 'd-root', children: [], demo: true }
    ],
    users: [ // 12 条中性 DEMO：id/account/name/deptId/deptLabel/phone/status/statusLabel/createdAt/demo
      { id: 1, account: 'demo_user_01', name: '示例用户 01', deptId: 'd-root', deptLabel: '示例集团', phone: '138****0001', status: '0', statusLabel: '正常', createdAt: '2026-12-20（示例）', demo: true }
      /* … demo_user_02…12；deptId 分布于树节点；status 正常×9/停用×3 */
    ],
    userForm: {
      genderOptions: [ { value: 'm', label: '男' }, { value: 'f', label: '女（DEMO 占位）' }, { value: 'x', label: '保密（DEMO 占位）' } ], // 真实选项 UNVERIFIED
      roleOptions: [ { value: 'r1', label: '示例角色 A（DEMO）' }, { value: 'r2', label: '示例角色 B（DEMO）' } ],   // 真实选项 UNVERIFIED
      postOptions: [ { value: 'p1', label: '示例岗位 A（DEMO）' }, { value: 'p2', label: '示例岗位 B（DEMO）' } ]     // 真实选项 UNVERIFIED
    }
  }
});
```

- 约定：筛选/分页/树过滤/删除演示仅操作内存副本；页面刷新恢复初始状态；`userForm` 中未采集选项必须带「DEMO 占位」字样；不引入真实账号/手机号/部门名。

### 9.4.6 Hooks 契约（完整建议，Prototyper 实现）

- 视图/导航：`data-view="system-user"`、`#view-system-user`、`data-page-key="system-user"`；`navigation-real.js` 的 `system-user` 项 `data-view-target="system-user"`；`app.js handleSetView` 增加 `system-user` 分支（面包屑「系统管理 / 用户管理」、高亮、`renderSystemUser()` 首渲染）。
- 部门树：`<div class="dept-tree-card card" data-user-dept-tree>`；节点 `role="treeitem"` + `data-dept-id="d-a"` + `aria-selected`/`aria-expanded`；根「全部」项 `data-dept-id=""`；「+」`<button class="icon-btn" data-r5-action="dept-add-demo" aria-label="新增部门（演示）">`；节点删除 `<button data-r5-action="dept-delete-demo" data-dept-id aria-label="删除部门（演示）">`（仅 Toast 静态演示）。
- 筛选：`<form class="pattern-filter" data-r5-filter="system-user" novalidate>`；`input#su-filter-account[name="account"]`、`input#su-filter-name[name="name"]`、`select#su-filter-status[name="status"]`（选项来自 `filters.status`）；`<button type="submit" data-r5-action="query-system-user">查询</button>`、`<button type="reset" data-r5-action="reset-system-user">重置</button>`；Enter 提交。
- 结果/表格：`[data-r5-count]`（`aria-live="polite"`）、`.table-scroll[data-r5-table-wrap]`、`table.data-table[data-r5-table="system-user"]`、`tbody[data-r5-tbody]`；行 `tr[data-user-id]`；状态 `.tag.tag-success/.tag-neutral`。
- 行操作：`button.link-btn[data-r5-action="edit-user"][data-user-id]`、`[data-r5-action="reset-password"]`、`[data-r5-action="delete-user"]`。
- 分页：`nav.pagination[data-r5-pagination="system-user"]`；`button[data-r5-page="prev|next|1|2"]`；前往页 `[data-r5-jump-form]`/`[data-r5-jump-input]`（复用 Batch 1）。
- 弹窗：`#user-modal`（新增，宽 760px，`data-user-modal`；触发 `data-r5-action="open-user-modal"`）；`#user-note-modal`（编辑未采集提示，只读）；`#confirm-modal`（复用 Batch 1 通用确认，`[data-confirm-title]/[data-confirm-desc]` 动态填充；确认按钮 `data-r5-action="confirm-reset-password" / "confirm-delete-user"`）；`#toast` 复用。
- 状态区：`[data-r5-loading]`（骨架）、`[data-r5-empty]`、`[data-r5-no-result]`（含重置）、`[data-r5-error]`（含重试示例）。
- 样式（class 建议，不写代码）：`.user-page-grid`（grid：`240px minmax(0,1fr)`；≤1080 单列/抽屉）、`.dept-tree-card`、`.dept-tree`（treeitem 缩进/选中态 `.is-selected`）、`.wide-modal .modal-dialog{width:min(760px,100%)}`、`.user-form-grid`（2 列→1 列）、`.link-btn--danger`；全部复用既有 tokens/glass，不新增品牌色。

### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限

- **响应式**：1440×1000（树 240–280px + 右侧；表格 8 列尽量全显，不足容器滚动）；1024×900（树收窄或转抽屉候选；表格容器滚动）；390×844（单列；部门树抽屉；筛选单列；表格仅容器横向滚动；弹窗全宽；分页/工具行换行；无页面级横向溢出）。
- **无障碍**：所有控件 label 关联；表格 caption + region + tabindex；树 `role=tree/treeitem/group` + aria-expanded/selected + 键盘；状态 Tag 文字+圆点；Modal/确认弹窗焦点陷阱、Esc、遮罩关闭、焦点返回触发元素（复用现有）；`aria-current="page"` 分页；`aria-live` 计数；`:focus-visible` 全保留；`prefers-reduced-motion` 生效；危险操作确认默认焦点在取消。
- **DEMO 标注**：标题区徽标 + 计数「共 N 条（DEMO）」+ 表格/树/弹窗脚注「DEMO 演示数据 / 未采集（UNVERIFIED）」；不出现真实值。
- **权限（D-14）**：`data-perm="system:user:list"` 保留为元数据；不因权限隐藏任何入口；按钮级权限 `TBD`；不声称真实权限控制。

### 9.4.8 未验证 / 待确认（本页）

- `UNVERIFIED`（不得编造）：部门树节点点击过滤行为、增删部门行为（截图存在，交互未采集）；编辑表单结构与回填；重置密码确认与结果；删除确认与结果；新增提交校验/成功失败反馈/跳转；状态筛选/查询/分页交互结果；Loading/Empty/Error 旧表现；性别/角色/岗位/所属部门真实选项；其他角色权限；真实账号/姓名/部门/手机号/时间值。
- 待 owner 确认（不阻塞实现）：≤1080 部门树采用抽屉（推荐）还是堆叠；工具行是否重复「新增用户」按钮；部门增删图标是禁用态还是点击 Toast（推荐 Toast+aria-disabled 混合，见 §9.4.1）；手机号列是否默认脱敏样式（`138****0001` 为 DEMO 占位默认）。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（差异理由） | 功能覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 系统管理 > 用户管理；`/system/user`；`system:user:list` | 页面入口/路由/权限 | Sidebar 真实菜单项（`data-nav-id="system-user"`，`data-view-target="system-user"`）；`#view-system-user` | 点击进入本页视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED`（原）；新 UI `PROPOSED` |
| `F-02` | 标题「用户管理」；面包屑「系统管理>用户管理」 | 标题/面包屑 | `.page-head` H1「用户管理」+ 面包屑「系统管理 / 用户管理」+ DEMO 徽标 | 视图切换同步面包屑/高亮 | 保留 + 层级优化（UX-06） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：账号（input，ph=登录账号） | 关键字筛选 | `input#su-filter-account[name="account"]`（label 在上） | 「查询」提交本地筛选；Enter 支持 | 保留字段/语义；文案统一 D-01 | 覆盖 | `VERIFIED`（字段）；结果 `UNVERIFIED` |
| `F-04` | 筛选：姓名（input，ph=姓名） | 关键字筛选 | `input#su-filter-name[name="name"]` | 同上 | 保留 | 覆盖 | `VERIFIED`（字段）；结果 `UNVERIFIED` |
| `F-05` | 筛选：状态（下拉；选项 正常/停用） | 枚举筛选 | `select#su-filter-status`（全部/正常/停用，选项原样 §3c） | 查询联动；重置回「全部」 | 保留选项原样 + 增加「全部」显式项（D-01/D-17 候选执行） | 覆盖 | `VERIFIED`（选项文本） |
| `F-06` | 「搜索」「重置」按钮 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」（`data-r5-action="query-system-user"/"reset-system-user"`） | 本地筛选/回页 1/更新计数 | 优化：文案统一「查询」（owner D-01；不改功能） | 覆盖 | `VERIFIED`（按钮）；旧结果 `UNVERIFIED` |
| `F-07` | 「新增」按钮 | 打开新增用户弹窗 | 页头 `.btn-primary`「新增用户」（`data-r5-action="open-user-modal"`） | 打开 `#user-modal` | 保留（文案更完整） | 覆盖 | `VERIFIED` |
| `F-08` | 新增用户弹窗（11 字段/必填/控件/取消/确定） | 创建用户表单 | `#user-modal.wide-modal`（760px，2 列分组：账号信息/联系与组织/权限与补充；字段/必填/控件与 §3 一一对应；未采集选项中性 DEMO 占位） | 本地校验 + 错误摘要 + 首个错误聚焦；确定仅示例 Toast；提交结果 UNVERIFIED | 保留全部字段语义；容器按 D-16 宽 Modal + 分组（UX-05 优化） | 覆盖（11/11 字段） | `VERIFIED`（结构；仅打开/取消）；提交 `UNVERIFIED` |
| `F-09` | 表格 8 列（DOM） | 列表展示 | `.data-table[data-r5-table="system-user"]` 8 列全保留；列宽策略 + 容器滚动 | 12 条 DEMO 记录渲染 | 保留列/顺序；修复截断可见性（UX-01） | 覆盖（8/8 列） | `VERIFIED` |
| `F-10` | 状态标签（正常等） | 状态展示 | `.tag.tag-success 正常 / .tag-neutral 停用`（文字+圆点） | 按 DEMO 数据渲染 | 保留；语义色 D-10 候选执行 | 覆盖 | `VERIFIED`（已观察） |
| `F-11` | 行内 编辑/重置密码/删除 | 行操作（写入类） | `.link-btn`×3（`data-r5-action="edit-user/reset-password/delete-user"` + `data-user-id`）；重置密码/删除 danger 语义 | 编辑→只读提示 Modal（未采集说明）；重置密码→确认 Modal + Toast；删除→确认 Modal + 本地 DEMO 移除；均不真实写入 | 保留全部动作；新增确认/说明（UX-04；真实流程 UNVERIFIED） | 覆盖（3/3） | `VERIFIED`（按钮）；流程 `UNVERIFIED` |
| `F-12` | 分页（共 2 条/10条/页/页码/前往页） | 分页 | `.pagination[data-r5-pagination="system-user"]`（DEMO 12 条 → 2 页；总数「共 N 条（DEMO）」；前往页复用 Batch 1 模式） | 本地分页；筛选/树变化回页 1 | 保留结构；DEMO 数据量便于演示 | 覆盖 | `VERIFIED`（结构）；旧交互 `UNVERIFIED` |
| `F-13` | 左侧部门树面板（标题「部门」+「+」+ 树节点带删除图标） | 组织维度浏览/候选过滤 | `.dept-tree-card`（`role=tree`；中性 DEMO 树；节点点击本地过滤用户候选；「+」/删除图标静态演示 Toast） | 交互为 PROPOSED 候选；面板内注明「真实交互未采集（UNVERIFIED）」 | 保留（截图证据必须处理）+ 安全化（删除图标不执行真实操作，UX-02） | 覆盖 | 存在性 `VERIFIED`（截图）；交互 `UNVERIFIED` |
| `F-14` | 权限 `system:user:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据保留；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED`（标识）；其他角色 `UNVERIFIED` |
| `F-15` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error`+重试示例 | 只替换数据区；不伪造数据 | 设计补充（PROPOSED） | 覆盖（设计补充） | 旧 `UNVERIFIED`；新 UI `PROPOSED` |
| `F-16` | 顶部多页签「用户管理」标签；手风琴侧栏 | 全局 Shell | 移除多页签（owner D-02）；Sidebar 当前态高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED`（旧观察）；新 UI `PROPOSED` |

## 9.6 本地原型截图（Prototyper 已填写 · 2026-12-23）

> 截图目录：`design/pages/screenshots/r5-batch2/`；全部为本地原型 **DEMO 演示数据**，不含真实账号/姓名/部门/手机号等敏感值。默认页为 `full_page` 截图，弹窗/状态截图为当前视口。

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注（DEMO/PROPOSED/VERIFIED） | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch2/system-user-1440x1000.png` | `#view-system-user` | `PROPOSED` / `DEMO` | 部门树 260px + 筛选/表格并排；8 列全显 |
| 默认态（平板） | 1024×900 | `design/pages/screenshots/r5-batch2/system-user-1024x900.png` | `#view-system-user` | `PROPOSED` / `DEMO` | 单列；部门树收为「部门筛选」内联面板入口 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch2/system-user-390x844.png` | `#view-system-user` | `PROPOSED` / `DEMO` | 单列；8 列表格仅在容器内横向滚动；无页面级横向溢出 |
| 部门面板展开 | 1024×900 | `design/pages/screenshots/r5-batch2/system-user-dept-open-1024x900.png` | `#user-dept-panel`（`toggle-dept-tree`） | `PROPOSED` / `DEMO` | 内联面板展开：全部 + 7 中性 DEMO 节点；`+`/删除仅静态 Toast |
| 新增用户弹窗 | 1440×1000 | `design/pages/screenshots/r5-batch2/system-user-user-modal-1440x1000.png` | `#user-modal`（760px 宽） | `PROPOSED` / `DEMO` | 11 字段 / 3 分组 / 3 必填；底部操作栏 sticky 可见 |
| 新增用户校验错误 | 1440×1000 | `design/pages/screenshots/r5-batch2/system-user-user-modal-errors-1440x1000.png` | `#user-modal` | `PROPOSED` / `DEMO` | 空必填提交：`role=alert` 摘要 + 字段错误 + 首错聚焦 |
| 编辑用户提示（未采集） | 1440×1000 | `design/pages/screenshots/r5-batch2/system-user-edit-note-1440x1000.png` | `#user-note-modal` | `PROPOSED` / `DEMO` | 只读提示，说明编辑表单/回填 `UNVERIFIED`，无编辑表单 |
| 重置密码确认 | 1440×1000 | `design/pages/screenshots/r5-batch2/system-user-reset-confirm-1440x1000.png` | `#confirm-modal` | `PROPOSED` / `DEMO` | `alertdialog`；确认仅 Toast 静态演示，不改数据 |
| 删除用户确认 | 1440×1000 | `design/pages/screenshots/r5-batch2/system-user-delete-confirm-1440x1000.png` | `#confirm-modal` | `PROPOSED` / `DEMO` | 危险语义按钮；确认仅从本地 DEMO 内存移除 |
| 筛选无结果（No-result） | 1440×1000 | `design/pages/screenshots/r5-batch2/system-user-no-result-1440x1000.png` | `[data-r5-user-no-result]` | `PROPOSED` / `DEMO` | 表格隐藏、计数 0、提供重置筛选 |
| 加载态示例 | 1440×1000 | `design/pages/screenshots/r5-batch2/system-user-loading-1440x1000.png` | `[data-r5-user-loading]` | `PROPOSED` / `DEMO` | 骨架屏仅替换数据区 |
| 错误态示例（重试） | 1440×1000 | `design/pages/screenshots/r5-batch2/system-user-error-1440x1000.png` | `[data-r5-user-error]` | `PROPOSED` / `DEMO` | 通用错误说明 + 重试示例（无真实请求） |

## 9.7 交互测试结果（Prototyper 自测 · 2026-12-23）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本与临时产物均在仓库外临时目录，未入库。
> 结果：本轮系统用户验收套件 **163/163 PASS**（1440 53 项 / 1024 55 项 / 390 55 项），同时 R5 Batch 1 回归套件 **195/195 PASS**（`system-user` 导航目标由 `real-placeholder` 改为 `system-user`、本地资源由 13 增至 14 后仍全绿）。三视口均无横向溢出、无 console error/warning、无 pageerror、仅本地 `file://` 资源。
> QA 修复后追加（2026-12-23）：共享 `#confirm-modal` 在任意关闭路径（取消/Esc/遮罩/确认）即重置默认内容，用户页 → 消息页「全部已读」不再串文案/动作；确认类弹窗默认焦点为「取消」（`data-autofocus`）；过期 BLOCKED 文案已更新。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果（PASS/FAIL） | 测试工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 筛选：账号/姓名/状态 + 查询 + 重置；计数与分页联动；无匹配 No-result | 1440/1024/390 | 本地筛选正确；「查询」「重置」文案（D-01）；No-result 可重置 | `demo_user_1` + 状态「正常」→ 仅 `demo_user_10/11`，计数「共 2 条示例（DEMO）」；姓名输入框 Enter 触发查询；无匹配 → 表格隐藏 + No-result（`role=status`）+「共 0 条示例」+「第 0/0 页」；重置清空三字段与部门、回第 1 页恢复 12 条 | `PASS` | Playwright + Edge / 2026-12-23 | 全程无外部请求、无 console 错误 |
| `T-02` | 部门树：节点点击过滤、键盘操作、增删图标静态演示（不写入）；≤1080 抽屉 | 1440/1024/390 | 过滤正确；UNVERIFIED 标注可见；无真实操作 | 「示例部门 A」点击 → 含子节点 4 条 + `aria-selected=true`；「全部」还原 12 条；折叠按钮同步 `aria-expanded=false`；键盘 ArrowDown/ArrowUp/Enter 移动并选中；`+`/删除仅 Toast「静态演示：部门增删未采集（UNVERIFIED），不执行真实操作」且树节点数保持 8（删除按钮 `aria-disabled=true`）；1440 并排显示，≤1080 由「部门筛选」按钮展开内联面板并可收起（焦点回到按钮） | `PASS` | Playwright + Edge / 2026-12-23 | 交互为 PROPOSED 候选，真实行为仍 `UNVERIFIED` |
| `T-03` | 新增用户弹窗：打开/必填校验/错误摘要/首错聚焦/取消/Esc/焦点返回/提交仅示例 Toast | 1440/390 | 11 字段与 §3 证据一致；无 API/真实写入 | 弹窗 `role=dialog`/`aria-modal`/`aria-labelledby`，桌面宽 760px、390 下自适应；3 分组、11 控件、必填 3 项、状态 radio 正常/停用、部门/性别/角色/岗位 select + 备注 textarea；空必填提交 → `role=alert` 摘要含 account/name/password 链接并聚焦登录账号；非法邮箱/手机号仅对应字段报错；有效提交关闭弹窗 + Toast「示例反馈：静态演示，不提交真实数据」且行数不变；Esc/取消/遮罩关闭均返回触发按钮并解除滚动锁；Tab 焦点始终留在弹窗内 | `PASS` | Playwright + Edge / 2026-12-23 | 无 localStorage/sessionStorage/Cookie 写入 |
| `T-04` | 行操作：编辑提示 Modal、重置密码确认、删除确认 + 本地移除；焦点返回 | 1440/1024/390 | 均带 UNVERIFIED/演示说明；不真实写入 | 编辑 → `#user-note-modal` 只读提示「编辑用户（未采集）」（非编辑表单）；重置密码 → `#confirm-modal`（`role=alertdialog`，确认按钮 `confirm-reset-password`）确认后仅 Toast、行数/数据不变、按钮恢复默认动作；删除 → danger 确认，取消保持 10 行，确认后本地 DEMO 移除（计数变「共 11 条示例（DEMO）」）并 Toast「不执行真实删除」；三者关闭后焦点均回到触发按钮；重置密码/删除确认默认焦点在「取消」（`data-autofocus`），重置密码确认经取消/Esc/遮罩关闭后回消息页「全部已读」显示正确文案与 `confirm-mark-all-read`、确认后未读 16→0（反向回用户页删除确认亦不串） | `PASS` | Playwright + Edge / 2026-12-23 | 真实流程 `UNVERIFIED`，仅安全演示 |
| `T-05` | 分页 + 响应式：10条/页 2 页、前往页；三视口无横向溢出、表格容器滚动 | 1440/1024/390 | 分页正确；`scrollWidth<=clientWidth`；无 console/pageerror/外部请求 | 下一页 → `demo_user_11/12`、「第 2/2 页 · 10 条/页（DEMO）」、`aria-current=2`、下一页禁用；页码/上一页/前往页输入均正确；三视口文档 `scrollWidth == clientWidth`（1440/1024/390 无页面级横向溢出），表格在 `.table-scroll` 容器内横向滚动（390 下 800px 表宽）；Logo 170×24；`prefers-reduced-motion` 下过渡时长≈0；无 console error/warning、无 pageerror、仅 14 个本地 `file://` 资源 | `PASS` | Playwright + Edge / 2026-12-23 | 含空态/加载/错误/重试示例切换与 `role` 校验 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（逐项对照 §9.2/§9.5） | `PASS` | F-01~F-16 逐项核对无遗漏：导航/面包屑/权限元数据、筛选 3 字段（账号/姓名/状态：全部/正常/停用）、8 列（ID/账号/姓名/部门/手机号/状态/创建时间/操作）、12 条中性 DEMO/10 条每页 2 页、状态 Tag、脱敏手机号、部门树（F-13 存在性来自截图；DEMO 7 节点本地过滤为候选交互，标 UNVERIFIED/DEMO）、行操作 编辑/重置密码/删除、新增用户 11 字段、Loading/Empty/No-result/Error+Retry；真实写入/编辑回填/提交结果/其他角色权限等仍 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 8 列/11 字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm="system:user:list"` 仅作元数据保留、不隐藏入口（D-14）；未验证行为未冒充真实；行操作仅只读提示/静态确认/本地 DEMO 移除，无真实写入；共享 `#confirm-modal` 用户页与消息页动作/文案互不污染 |
| 交互与可访问性 | `PASS` | 账号/姓名/状态组合筛选、查询/重置/Enter、无结果 No-result 与重置、回第 1 页、计数 `aria-live`；部门树点击过滤、折叠/展开、键盘操作、`+/-` 仅 Toast 且 `aria-disabled`、≤1080 内联可折叠面板与记录一致；行操作编辑/重置密码/删除三个 Modal 取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁正常，删除确认仅本地 DEMO 移除并更新计数；新增用户 `#user-modal` 11 字段、必填/aria、DEMO 下拉占位标 UNVERIFIED、760px 两列/窄屏单列、校验/错误摘要/首错聚焦、取消/Esc/遮罩/焦点返回、有效提交仅关闭+示例 Toast 且表格不变；确认弹窗默认焦点为“取消”；键盘 Tab/focus-visible、reduced-motion 通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；390 宽度下 8 列表格仅在 `.table-scroll` 容器内横向滚动；Modal/新增表单不溢出；Logo 170×24；本地 14 个 `file://` 资源（文档、6 CSS、5 JS、`r5-batch2-demo.js`、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + 本页 §9.4 与既有 tokens/组件实现；`design/pages/screenshots/r5-batch2/` 12 张截图均为 DEMO 数据且与引用一致；基础组件/foundation 与 Batch1 设计演示回归通过 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实账号、姓名、部门、手机号、时间等真实数据值；`r5-batch2-demo.js` 为 IIFE 且冻结、全部 `demo:true` 中性；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML；无外部 URL/CDN/字体/API；无真实写入；页面/DOM 文案为 46 页已采集、3 页已原型化、其余 UNVERIFIED，不夸大真实业务验证 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 独立 QA 首轮 292 项断言：286 通过、2 个缺陷（三视口均复现，共 6 项失败：QA-01 共享 confirm-modal 状态污染；QA-02 确认弹窗默认焦点）；Prototyper 修复后独立复核 409/409 通过（上轮 292 项回归 96/98/98 + 本轮修复专项 117 项 39×3）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23；无凭据/外部请求/真实写入 |
| 缺陷与复验记录 | `QA-01、QA-02 均已修复并复验通过` | QA-01：用户页重置密码确认取消/Esc/遮罩关闭后再打开消息页“全部已读”，共享 `#confirm-modal` 残留“重置密码（演示）”文案/`confirm-reset-password` 动作；修复为 `closeModal` 对 confirm-modal 调用 `r5SetConfirmContent("")` 复位并清空 `r5UserConfirm.mode/userId`、消息页 `mark-all-read` 打开前亦显式复位；三视口双向复验通过。QA-02：确认弹窗默认焦点原落 header 关闭“✕”而非“取消”；修复为取消按钮增加 `data-autofocus`、`openModal` 优先 `[data-autofocus]`；三视口用户重置密码/删除确认、消息全部已读确认默认焦点均为“取消”，Tab 陷阱/Esc/遮罩/焦点返回/滚动锁通过。同步修正侧栏/foundation/占位过期状态文案并经复核确认 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表结构/新增弹窗/状态选项；部门树存在性来自截图） | `FUNCTION_INVENTORY.md`、§3、§3c、`system-user.png`、`add-system-user.png`、`raw/v2/*` |
| 原页面功能清单 | `VERIFIED`（结构/字段）；交互项 `UNVERIFIED` | 见 §9.2 |
| 新 UI 设计方案 | `PROPOSED`（设计交付） | R4 基线 owner 确认 2026-12-22；本页已由 Prototyper 实现为本地静态原型 |
| 原型实现 | `PROTOTYPED`（本地静态原型完成，2026-12-23，未提交） | `prototype/data/r5-batch2-demo.js`（`window.SRM_R5_BATCH2_DEMO`，深冻结、全 DEMO）；`prototype/index.html` 新增 `#view-system-user`（`data-view/data-page-key="system-user"`）+ `#user-modal`/`#user-note-modal`；`prototype/app.js` 新增 system-user 渲染/筛选/分页/树/校验/确认分支；`prototype/styles/r5.css` 新增页面级布局与响应式；侧栏 `system-user` 项 `data-view-target` 由 `real-placeholder` 改为 `system-user`（渲染期映射，未改 `navigation-real.js`）。实现细节与 §9.4.6 建议的差异：系统用户表体使用 `tbody[data-r5-user-tbody]`（避免与消息页 `[data-r5-tbody]` 全局选择器冲突）；状态区 hooks 为 `[data-r5-user-loading/-error/-no-result/-empty]`；前往页为 `[data-r5-user-jump-form]/[data-r5-user-jump-input]`；≤1080 部门树采用「内联可折叠面板」（非覆盖式抽屉），待 owner 确认。自测 163/163 PASS（见 §9.7）；共享确认弹窗关闭复位 + 默认焦点「取消」，侧栏/foundation 采集状态文案更新为 46 页已采集（R2 V2）；QA 验收 PASS |
| QA 验收 | `QA_PASSED`（PASS，2026-12-23） | 首轮独立 292 项（286 通过/2 缺陷 ×3 视口共 6 失败）+ 修复后独立复核 409/409 通过（292 回归 + 117 修复专项）；详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 页面当真实业务 `VERIFIED`；真实写入/编辑回填/提交结果、部门树真实交互、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / 日期 | `TBD` | 待 PM 审核（QA 侧已独立 PASS，待 PM 本地提交） |
| Owner 确认 / 日期（涉及设计基线/差异时） | R4 基线：2026-12-22 已确认；本页设计交付：`TBD` | R5 实现与验收前由 PM/QA 推进 |

> 完成门槛：§9.1–§9.8 完成且 QA 独立 PASS、原功能无未经批准遗漏、设计差异获确认后，才可标记 `QA_PASSED/DONE`；本页原系统证据 VERIFIED，但新 UI 在设计交付阶段保持 `PROPOSED/DESIGNED`；DEMO 数据与未采集交互（部门树、编辑/重置密码/删除、提交结果）不得标为真实业务 `VERIFIED`。