# 页面级交付记录 · `dashboard-index`（工作台 / 首页）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9（页面级交付模板）· 阶段：R5 Batch 1 · 记录人：Designer（2026-12-22）
> 状态：**QA_PASSED（§9.0–§9.9 已填写；独立 QA PASS 2026-12-23）**；新 UI 为本地静态 DEMO 原型，未标真实业务 VERIFIED。
> 边界：新 UI 设计为 **PROPOSED**（R4 基线已获 owner 确认 2026-12-22，但代码尚未实现）；原系统证据来自 Researcher R2/V2 只读采集；不抄录真实业务数据值；不调用真实 API、不执行真实写入；本记录不修改 `prototype/**`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 | 说明 |
|---|---|---|
| Page Key / 页面 ID | `dashboard-index` | 由路由 `/dashboard/index` 生成（kebab-case），与 `FUNCTION_MAPPING_MATRIX.md` §3.1 一致 |
| 所属模块 | 工作台 | `MENU_TREE.md` 顶级分组「工作台」 |
| 原系统菜单路径 | 工作台 > 首页 | `MENU_TREE.md`（排序 1） |
| 原系统路由 / URL | `/dashboard/index`（组件 `dashboard/index`） | 登录成功后落地页（证据：`POST /api/auth/login` 200 → `/dashboard/index`） |
| 新 UI 入口 / 视图 | Sidebar「工作台」>「首页」；建议新视图 `data-view="dashboard-real"` / `id="view-dashboard-real"` / `data-page-key="dashboard-index"`；原 Wave 2 DEMO `#view-dashboard` 移至独立设计演示区 `data-view="design-demo"`（不作为真实首页） | PROPOSED；`data-view` 命名由 Prototyper 按契约实现，语义必须为“真实首页（DEMO 数据）” |
| 页面模式 | B1 工作台模式（按真实证据结构：欢迎卡 + 11 快捷入口 + 最新公告 + 7 业务模块卡片 + 未读角标） | 依据 `STYLE_GUIDE.md` R4 §2.6（owner D-11 确认） |
| 负责人 / 记录人 | Designer（设计记录）；Prototyper（原型实现）；QA（独立验收 PASS） | — |
| 当前总体证据等级 | 原系统页面结构 `VERIFIED`（`FUNCTION_INVENTORY.md` §1；截图 `00-dashboard.png`/`home.png`）；交互/跳转 `UNVERIFIED`；新 UI 设计 `PROPOSED` | 两套证据等级分开标注，不把新 UI 当 VERIFIED |
| 当前交付状态 | `QA_PASSED`（本地静态 DEMO 原型；独立 QA PASS 2026-12-23） | 原系统证据仍 `VERIFIED`，新 UI/DEMO 仍 `PROPOSED` |
| 最后更新 | 2026-12-22 | — |

## 9.1 原系统页面证据

| 证据项 | 记录 | 状态 |
|---|---|---|
| 测试环境 / 入口 URL（脱敏） | Researcher 隔离测试环境（`FUNCTION_INVENTORY.md` 头部；仅只读测试，凭据未记录） | `VERIFIED` |
| 真实访问路由 / URL | `/dashboard/index`（HTTP 200；登录成功落地） | `VERIFIED` |
| 采集日期与执行人 | 2026-12-22 UTC / Researcher（R2 首轮 + V2 复核；只读） | `VERIFIED` |
| 隔离浏览器 Profile | 「SRM Phase 0 Test」（`c25239d2-0a97-419c-a22f-b015298d4384`） | `VERIFIED` |
| 页面截图路径（本地/受控、已脱敏） | `screenshots/00-dashboard.png`、`screenshots/home.png`（Researcher 本地受控目录，未入仓库） | `VERIFIED` |
| 关键只读观察记录（页面结构/可见内容） | 标题「首页 - SRM 采购供应链管理系统」；面包屑「工作台 / 首页」；顶栏消息铃铛有未读角标（观察到 12）；欢迎卡（随时间变化的问候语 + 部门 + 上次登录时间）；快捷入口 11 个（供应商档案、采购需求、寻源项目、用户管理、角色管理、部门管理、菜单管理、字典管理、参数设置、通知公告、文件管理）；最新公告可见 2 条（类型标签 + 标题 + 日期）；业务模块卡片 7 张（供应商管理 已上线·10 个功能页、采购需求 已上线·3 个功能页、战略寻源 已上线·7 个功能页、合同管理 规划中·领域设计已完成、仓储执行 规划中·待排期、质量管理 规划中·待排期、财务协同 规划中·待排期）；页面级写操作按钮：无；侧边栏模块顺序 首页、我的消息、系统管理、基础档案、供应商管理、采购需求、战略寻源；顶部多页签栏可见「首页」标签 | `VERIFIED`（结构/可见文案）；具体动态数据值不抄录 |
| 证据限制/未覆盖区域 | 快捷入口实际跳转目标未验证；公告点击/查看全部未验证；业务模块卡片点击行为未验证；铃铛点击/消息跳转未验证；首页 Loading/Empty/Error 状态未观察；用户下拉/个人中心未验证；仅管理员账号（其他角色 UNVERIFIED）；具体欢迎语文案/部门/上次登录时间等真实值不抄录 | `UNVERIFIED` / 不抄录 |

- 规则执行：真实截图未入仓库；未将旧原型/DEMO 截图当作原系统证据；不含账号密码/Cookie/Token。

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统实际观察） | 触发/入口 | 证据引用 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单 / 路由 / 默认落地 | 工作台 > 首页；路由 `/dashboard/index`；登录成功后默认落地本页；权限标识为空 | 登录后落地 / Sidebar「工作台 > 首页」 | `FUNCTION_INVENTORY.md` §1；`MENU_TREE.md`；`raw-notes.md` | `VERIFIED` |
| `F-02` | 页面标题 / 面包屑 | 标题「首页 - SRM 采购供应链管理系统」；面包屑「工作台 / 首页」 | 页面加载 | `FUNCTION_INVENTORY.md` §1；`00-dashboard.png` | `VERIFIED` |
| `F-03` | 顶栏状态 / 未读角标 | 顶栏消息铃铛有未读角标（观察到 12，属动态数据示例）；点击跳转未验证 | 顶栏消息铃铛 | `FUNCTION_INVENTORY.md` §1 | `VERIFIED`（角标可见）；点击行为 `UNVERIFIED` |
| `F-04` | 欢迎卡 | 按时间变化的问候语 + 部门 + 上次登录时间；只读展示 | 页面顶部 | `FUNCTION_INVENTORY.md` §1；`00-dashboard.png` | `VERIFIED`（结构）；真实值不抄录 |
| `F-05` | 快捷入口（11 个） | 供应商档案、采购需求、寻源项目、用户管理、角色管理、部门管理、菜单管理、字典管理、参数设置、通知公告、文件管理；图标网格 | 首页「快捷入口」卡片 | `FUNCTION_INVENTORY.md` §1；`00-dashboard.png` | `VERIFIED`（入口与名称）；点击目标 `UNVERIFIED` |
| `F-06` | 最新公告 | 可见 2 条：类型标签（通知/公告）+ 标题 + 日期；查看全部/详情/点击行为未验证 | 首页「最新公告」卡片 | `FUNCTION_INVENTORY.md` §1；`00-dashboard.png` | `VERIFIED`（结构）；交互 `UNVERIFIED` |
| `F-07` | 业务模块卡片（7） | 已上线：供应商管理（10 个功能页）、采购需求（3 个功能页）、战略寻源（7 个功能页）；规划中：合同管理（领域设计已完成）、仓储执行（待排期）、质量管理（待排期）、财务协同（待排期） | 首页「业务模块」区 | `FUNCTION_INVENTORY.md` §1；`00-dashboard.png` | `VERIFIED`（卡片内容）；点击行为 `UNVERIFIED` |
| `F-08` | 页面级写操作 | **无**页面级写操作按钮（只读概览/入口页） | — | `FUNCTION_INVENTORY.md` §1 | `VERIFIED` |
| `F-09` | 全局 Shell / 多页签 | 顶部多页签栏：打开过的页面形成可关闭标签（可见「首页」标签）；侧边栏为手风琴式（同一时间只展开一个一级菜单）；模块顺序 工作台、消息中心、系统管理、基础档案、供应商管理、采购需求、战略寻源 | 全局页面框架 | `raw-notes.md` §4；`00-dashboard.png` | `VERIFIED`（观察）；新 UI 依 owner D-02 移除多页签 |
| `F-10` | 权限 / 可见性 | 首页权限标识为空；当前管理员账号可见；其他角色权限差异未验证 | 菜单/页面可见性 | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` §6 | `VERIFIED`（空权限/管理员可见）；其他角色 `UNVERIFIED` |
| `F-11` | 状态 / 加载 / 空态 / 错误 | 首页未观察 Loading/Empty/Error 状态（无证据） | — | `FUNCTION_INVENTORY.md` §7 未验证清单 | `UNVERIFIED`（设计补充见 §9.4） |

## 9.3 原页面 UX 问题

> 仅记录有真实截图/观察依据的问题与设计机会；不把“与旧系统不同”本身当问题；无证据处标“设计机会”。

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/观察） | 严重度 | 证据引用 | 设计影响/对应原则 |
|---|---|---|---|---|---|
| `UX-01` | 首页整体 | 欢迎卡、快捷入口、公告、业务模块均为白色圆角卡片，视觉权重接近；首屏缺少明确主焦点（观察自截图） | 中 | `screenshots/00-dashboard.png` | 新 UI 以 Welcome 卡为页首焦点，以字号/留白/分区层级区分 4 个区段（对应 STYLE_GUIDE R4 视觉校准） |
| `UX-02` | 快捷入口 | 11 个入口为等权浅灰方块网格，业务入口与系统管理入口混排，无分组或使用频次提示，需在 11 项中逐项辨认（观察自截图） | 中 | `screenshots/00-dashboard.png` | 保留 11 个入口全部可见；候选：按“业务 / 系统”轻分组或保持原顺序并优化图标/可扫读性（不删入口，待 owner 确认） |
| `UX-03` | 最新公告 | 右栏公告仅 2 条可见、卡片高度固定，与左侧快捷入口高度不匹配，留白较多（观察自截图） | 低 | `screenshots/00-dashboard.png` | 新 UI 使用紧凑公告列表卡 + 与快捷入口同排等高/自然高度；不新增未采集公告内容 |
| `UX-04` | 业务模块卡片 | “规划中”与“已上线”卡片外观相近，仅靠小标签区分，可能被误认为可进入（观察自截图；点击行为未验证） | 中 | `screenshots/00-dashboard.png` | 新 UI 规划中卡片使用 `aria-disabled="true"` + 不可导航 + 明确「规划中」状态与说明；不创建页面/路由 |
| `UX-05` | 顶栏 / 导航 | 顶部多页签栏与面包屑/侧边栏并存，增加视觉层与状态管理（观察自 raw-notes §4） | 中 | `raw-notes.md` §4；`00-dashboard.png` | 依 owner D-02 移除顶部多页签栏；以 Sidebar 当前态 + 面包屑 + 返回承载导航 |
| `UX-06` | 欢迎卡 | 问候语（含时段问候）、部门、上次登录时间排版层级较平（观察自截图） | 低 | `screenshots/00-dashboard.png` | 新 UI 用 typography 层级区分问候语（大）与部门/上次登录（次要元信息） |
| `UX-07` | 首页状态 | 首页无 Loading/Empty/Error 状态证据（观察未覆盖，不作为旧系统缺陷） | 低（设计机会） | `FUNCTION_INVENTORY.md` §7 | 设计补充：复用通用 Loading/Skeleton、Empty、Error/Retry 占位；标注 DEMO/占位，不伪造数据 |
| `UX-08` | 侧边栏 | 手风琴式侧栏在 7 个顶级分组、46 个叶子下需逐组展开才能找入口（观察自 raw-notes §4；属设计机会） | 低（设计机会） | `raw-notes.md` §4；`MENU_TREE.md` | 新 UI 可折叠分组 + 视觉子分组候选（R4 D-03 候选执行；不增删入口/不改名称）；当前页高亮 + 面包屑 |

## 9.4 新页面设计方案（PROPOSED，待确认）

> 设计状态：**PROPOSED（设计交付）**；R4 基线已获 owner 确认（2026-12-22）；本地静态原型已实现，§9.6/§9.7 已由 Prototyper 填写，§9.8/§9.9 已由独立 QA 完成（PASS，2026-12-23）。

| 项目 | 内容 | 状态/说明 |
|---|---|---|
| 设计状态 | `PROPOSED`（代码未实现） | R4 基线 owner 确认 2026-12-22；本页为 R5 Batch 1 设计交付 |
| 采用的页面模式 | `STYLE_GUIDE.md` B1 工作台模式（按真实证据结构重构；非 Wave 2 DEMO 仪表盘） | owner D-11 |
| 信息架构与区段顺序 | ① 页面标题区（面包屑「工作台 / 首页」+ H1「首页」+ `DEMO 演示数据` 徽标 + 示例日期）；② **Welcome 卡**（全宽）；③ 主体两栏：**快捷入口（11 个）** + **最新公告（2 条示例）**；④ **业务模块卡片（7 张：3 已上线 + 4 规划中）**；⑤ 状态占位（Loading/Empty/Error，按需）。页面**无写操作**。顺序与旧系统一致（欢迎卡 → 快捷入口 + 公告 → 业务模块） | 原型实现按此结构；不展示 Wave 2 KPI/趋势/分布/待办/活动/提醒 |
| 复用的通用组件/Tokens | 既有：`.page-head`、`.card`、`.tag`（含 `.tag-info`/`.tag-neutral`）、`.avatar`、`.badge`、`.notice`、`#app-header`、`#toast`；新增/增强 P0：Welcome 卡、快捷入口网格（复用 Wave 2 `.quick-grid` 视觉）、公告卡、业务模块状态卡、Header 铃铛角标、通用确认 Modal（见 §9.4.2） | 不修改 BASELINE 品牌色/Logo/既有 tokens；仅复用/扩展 |
| 交互与流程设计 | ① 11 个快捷入口点击 → 目标为对应真实页面 key/路由（`data-target-page-key`/`data-route`），未实现页面进入「尚未重构（UNVERIFIED）」真实占位；实际旧跳转目标未验证（`UNVERIFIED`）。② 业务模块卡片：3 个已上线卡片可点击进入对应模块默认真实页面占位（候选：供应商管理→`supplier-profile`、采购需求→`procurement-req`、战略寻源→`sourcing-project`；旧点击行为 `UNVERIFIED`）；4 个规划中卡片**不可导航**（`aria-disabled="true"`，仅显示「规划中」+ 说明）。③ 公告：仅展示类型/标题/日期；旧详情/查看全部未验证 → Batch 1 不做可点击详情（或仅保留静态展示，待 owner 确认）。④ 顶栏铃铛点击 → 我的消息视图（待 Prototyper 接入；跳转待联调确认）。⑤ 页面无写操作、无真实 API | 不改变业务含义/权限/状态；未验证交互一律不冒充 |
| 响应式方案（1440/1024/390） | ≥1280：Welcome 全宽；快捷入口 4 列（11 项，2 行+3 项）与公告并排（约 2/3 + 1/3）；模块卡片 4 列。1024：Sidebar 转抽屉；快捷入口 3 列、公告下移或并排；模块卡片 2 列。390：单列；快捷入口 2 列（标签可换行、触控 ≥44px 有效区域；≤340px 可降 1 列）；公告 1 列；模块卡片 1 列；无页面级横向溢出 | 三视口 1440×1000 / 1024×900 / 390×844 验收 |
| 无障碍/状态/空态/错误态 | 语义：`<main>`、区段标题 h2、快捷入口 `<ul role="list">` + 可聚焦按钮/链接、公告 `<ul role="list">`、模块卡片在线为可操作元素（button/a）且 `aria-label` 含模块名+状态；规划中卡片 `aria-disabled="true"` 不可聚焦/无链接；未读角标数字可读（`aria-label="消息，未读 N 条（DEMO）"`）；focus-visible 可见；Tab 顺序按 DOM；Loading 复用 `.skeleton-table`/卡片骨架（占位）、Empty 复用 `.empty-state`（示例空数据）、Error 复用 `.state-error` + 重试示例（不调用 API）；`prefers-reduced-motion` 生效；颜色不单独承载状态 | 与既有规范一致；DEMO 标识贯穿标题/卡片/数据 |
| 与旧页面差异摘要 | 1) 视觉：白卡层级 → 明确 Welcome 主焦点 + 分区层级（UX-01/06）；2) 快捷入口保留 11 项 + 可扫读优化候选（UX-02）；3) 公告紧凑化（UX-03）；4) 规划中卡片不可导航 + 明确状态（UX-04）；5) 移除顶部多页签（D-02/UX-05）；6) 增加 Loading/Empty/Error 设计规范（UX-07/设计机会）；7) Sidebar 可折叠 + 视觉子分组候选（D-03/UX-08） | 均为 PROPOSED 视觉/交互优化，保留全部真实入口与内容结构，不改业务含义 |
| 待 owner 确认事项 | ① 快捷入口是否按业务/系统轻分组（或保持原顺序网格）；② 已上线模块卡片点击目标（`UNVERIFIED`，候选默认页）；③ 公告是否可点击/查看全部（旧未验证，默认静态）；④ 规划中卡片禁用点击的视觉样式；⑤ Wave 2 DEMO 设计演示区入口放置位置（`foundation` 内按钮 vs 独立 `design-demo` 入口） | 不阻塞 Batch 1 设计；实现前/中确认 |
| 未验证项（不得编造） | 快捷入口实际旧跳转目标；公告详情/查看全部；模块卡片点击行为；铃铛/用户下拉/消息中心跳转；首页 Loading/Empty/Error；其他角色权限；真实欢迎语/部门/上次登录时间/未读数值不抄录（DEMO 占位） | 保持 `UNVERIFIED/TBD`；DEMO 占位须明确标注 DEMO |

### 9.4.1 导航与 Shell 设计契约（真实 46 页 IA · Batch 1 必需）

> 来源：`MENU_TREE.md`（54 条 = 7 顶级 + 1 二级目录「日志管理」+ 46 叶子；路由/组件/权限标识/顺序）；完整 46 页路由·权限对照见 `STYLE_GUIDE.md` R4 §2.1。**不得遗漏/改名/改路由/改权限；4 个规划中模块不建路由/页面。**

- **视图（建议命名，Prototyper 可等价调整但须保持语义与 `data-*` 契约）**：
  - `data-view="foundation"` / `#view-foundation`：保留为**设计系统独立视图**（不占业务菜单；可作为设计演示入口/链接到 `design-demo`）。
  - `data-view="dashboard-real"` / `#view-dashboard-real` / `data-page-key="dashboard-index"`：**真实首页（DEMO 数据）**，本记录 §9.4。
  - `data-view="message-real"` / `#view-message-real` / `data-page-key="message-index"`：**我的消息（DEMO 数据）**，见 `design/pages/message-index.md`。
  - `data-view="design-demo"` / `#view-design-demo`：把现有 Wave 2 DEMO `#view-dashboard`（KPI/趋势/分布/待办/活动/提醒）迁入此独立设计演示区，页面顶部明确「设计演示 · DEMO 数据，非真实业务首页」，**不进入真实 46 页导航**；仅从设计系统视图/入口打开。
  - `data-view="real-placeholder"` / `#view-real-placeholder`：其余 44 个真实页面的通用「尚未重构（UNVERIFIED）」占位视图：显示真实页面名（H1）、真实面包屑（含日志管理三级：`系统管理 / 日志管理 / 操作日志`）、路由与权限元数据提示、警示条「该真实页面尚未重构（UNVERIFIED）；仅展示真实菜单入口，不含真实业务内容或旧原型 DEMO 数据」；不带旧原型叙事/假数据。旧 `#view-placeholder`（旧原型占位）在 R5 退役或保留为不可达旧代码，不接入真实 46 页导航。
  - **顶部多页签栏不实现**（owner D-02）；仅 Sidebar 当前态 + Header 面包屑 + 页面返回。
- **Sidebar 菜单项（由 `window.SRM_NAVIGATION_REAL` 渲染，7 组 + 日志管理子目录 + 46 项）**：
  - 菜单项建议属性：`data-nav data-nav-id="{pageKey}" data-page-key="{pageKey}" data-nav-group="{顶级分组 label}" [data-nav-subgroup="日志管理"] data-route="{真实路由}" data-perm="{权限标识或空}" data-view-target="{dashboard-real | message-real | real-placeholder}" data-placeholder-title="{页面真实名称}"`。
  - 激活态：`.is-active` + `aria-current="page"`；点击 46 项任意一项时：若为 `dashboard-index` → `dashboard-real`；`message-index` → `message-real`；其余 44 项 → `real-placeholder`（并更新占位页的标题/面包屑/路由文本为真实页面名与路径）。
  - 日志管理二级目录：`系统管理` 下保留 `日志管理` 子分组（含 操作日志 `system-log-operlog`、登录日志 `system-log-loginlog`）；点击后面包屑三级「系统管理 / 日志管理 / 操作日志（或登录日志）」。
  - 视觉子分组（R4 D-03 候选按 owner“其余 D 按候选方案执行”）：系统管理/基础档案/战略寻源可采用 R4 §2.3 视觉子分组或平铺；不增删入口/不改名称。
  - Sidebar 折叠（桌面 240↔76px）/移动端抽屉 280px 沿用现有规范；Header 铃铛/帮助/用户占位保留；不产生额外权限隐藏逻辑。
- **权限**（owner D-14）：`data-perm` 仅作为元数据/映射键保留（44 页有值，首页/我的消息为空）；**其他角色权限未验证前不隐藏入口、不臆测、不声称真实权限控制**；按钮级权限清单 `TBD`。
- **面包屑**：首页「工作台 / 首页」；我的消息「消息中心 / 我的消息」；其他真实页面「顶级分组 /（如有二级目录：日志管理 /）页面真实名称」；`data-breadcrumb-parent`/`data-breadcrumb-current` 沿用现有 Header 结构（三级时可用 `data-breadcrumb-grandparent` 或拼接文本，Prototyper 定）。

### 9.4.2 Batch 1 必需 P0 通用组件（CSS / hook 建议，不写实现）

| 组件 | 建议类名/结构 | 建议 hook / 数据 | 说明 / 对应证据 |
|---|---|---|---|
| Welcome 卡 | `.card.welcome-card`（复用 `.card` 单层玻璃） | `data-widget="welcome"`；`[data-welcome-greeting]`（按时间：早上好/上午好/下午好/晚上好 + 占位角色「管理员（占位）」）；`[data-welcome-meta]`（示例部门、上次登录时间，均 DEMO） | 首页欢迎卡 F-04；真实值不抄录；DEMO 标注 |
| 快捷入口网格（11） | `.quick-entry-grid` + `.quick-entry`（可参考 Wave 2 `.quick-grid` 样式但内容真实入口） | `data-widget="quick-entries"`；每个入口 `data-quick-entry="{pageKey}"`、`data-target-page-key="{pageKey}"`、`data-route="{route}"`、`data-jump-verified="false"`；点击由 Prototyper 路由到真实视图/占位 | F-05；11 个入口全保留；未验证跳转标注 UNVERIFIED |
| 最新公告卡 | `.announcement-card`（`.card` 内列表），类型 `.tag` + 标题 + 日期 | `data-widget="announcements"`；`[data-announcement-id]`；数据来自 `SRM_R5_BATCH1_DEMO.home.announcements` | F-06；2 条中性 DEMO 公告；点击默认不实现（UNVERIFIED） |
| 业务模块卡片（7） | `.module-card-grid` + `.module-card`（`.is-online` / `.is-planned`），含模块名、状态 tag、功能页数/规划中说明 | `data-widget="module-cards"`；`data-module-card="{id}"`、`data-module-status="online" 或 "planned"`、`data-page-count`、`data-default-page-key`（online）；planned 卡片 `aria-disabled="true"` 不可聚焦/无链接 | F-07；3 已上线（10/3/7 页）+ 4 规划中（不可导航） |
| Header 消息铃铛 + 未读角标 | 复用现有 Header 铃铛按钮 + `.header-badge` 数字 | 铃铛 `data-action="go-messages"`（或 Prototyper 等价）→ 切到 `message-real`；角标 `[data-unread-count]`，数值由 `SRM_R5_BATCH1_DEMO.messages.records` 中未读记录数动态计算（**不写死 12**）；`aria-label` 包含「消息，未读 N 条（DEMO）」，颜色不单独表意（显示数字） | F-03 / 我的消息联动；无真实 API |
| 通用确认 Modal | `#confirm-modal.modal[role="alertdialog"][aria-modal="true"][aria-labelledby="confirm-modal-title"][aria-describedby="confirm-modal-desc"][hidden]`（复用 `.modal` 样式与 `app.js` openModal/closeModal 焦点陷阱） | 打开：`data-action="open-modal" data-modal-target="confirm-modal"`；内容 `[data-confirm-title]`/`[data-confirm-desc]`；取消 `data-action="close-modal"`；确认 `data-r5-action="confirm-mark-all-read"`（或 Prototyper 约定）；确认后关闭 + 本地 Demo 更新 + Toast | 我的消息「全部已读」确认；旧确认行为 UNVERIFIED（新 UI 安全默认） |
| 分页 / 空态 / No-result / Loading / Error | 复用 `.pagination/.page-btn`、`.empty-state`、`.no-result`、`.skeleton-table`、`.state-error`、`#toast` | Prototyper 复用既有 hooks/类（`[data-component-*]` 可按需扩展）；不新增业务 API | 与现有规范一致 |

### 9.4.3 数据文件建议与命名空间 Schema（供 Prototyper 实现）

> 两份数据文件放在 `prototype/data/`，均在 `app.js` 之前以 `defer` 加载（沿用 `prototype/ARCHITECTURE.md` §1.1 顺序）；IIFE + `Object.defineProperty(global, ...)` 冻结挂载；**无网络/存储/真实凭据**；与既有 `dashboard-demo.js`（Wave 2 DEMO）完全分离。

**（1）`prototype/data/navigation-real.js` → `window.SRM_NAVIGATION_REAL`（真实结构，来源 `MENU_TREE.md`，`VERIFIED` 结构、非 DEMO）**

```js
(function (global) {
  'use strict';
  var NAVIGATION_REAL = Object.freeze({
    source: { file: 'MENU_TREE.md', capturedAt: '2026-12-22', via: 'GET /api/system/menu/current（只读）', level: 'VERIFIED' },
    demo: false,
    groups: [
      { id: 'workbench', label: '工作台', order: 1, items: [
        { pageKey: 'dashboard-index', label: '首页', route: '/dashboard/index', component: 'dashboard/index', perm: '' }
      ]},
      { id: 'message', label: '消息中心', order: 2, items: [
        { pageKey: 'message-index', label: '我的消息', route: '/message/index', component: 'message/index', perm: '' }
      ]},
      { id: 'system', label: '系统管理', order: 3, items: [ /* 10 项：system-user…system-coderule（完整 46 项按 STYLE_GUIDE R4 §2.1 / MENU_TREE.md 填；不得改名/改路由/改权限） */ ],
        subGroups: [
          { id: 'log', label: '日志管理', path: 'log', order: 9, items: [
            { pageKey: 'system-log-operlog', label: '操作日志', route: '/system/log/operlog', component: 'system/operlog/index', perm: 'system:operlog:list' },
            { pageKey: 'system-log-loginlog', label: '登录日志', route: '/system/log/loginlog', component: 'system/loginlog/index', perm: 'system:logininfor:list' }
          ]}
        ]
      }
      /* 基础档案(12) / 供应商管理(10) / 采购需求(3) / 战略寻源(7)：同结构填 items，
         每项字段：{ pageKey, label, route, component, perm }；总计 46 叶子，与 MENU_TREE.md 完全一致 */
    ]
  });
  Object.defineProperty(global, 'SRM_NAVIGATION_REAL', { value: NAVIGATION_REAL, writable: false, configurable: false, enumerable: true });
})(window);
```

- 说明：`groups` 必须恰好 7 组、46 个叶子、0 删减；`日志管理` 为 `system.subGroups[0]`（非顶级）；4 个规划中模块**不得**写入 `groups`（不建路由/页面）。

**（2）`prototype/data/r5-batch1-demo.js` → `window.SRM_R5_BATCH1_DEMO`（Batch 1 DEMO 数据，冻结）**

```js
(function (global) {
  'use strict';
  var DEMO = Object.freeze({
    meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-22', note: '仅用于本地静态原型演示，不代表真实 SRM 数据或业务规则' },
    home: {
      welcome: { demo: true, greetingMode: 'time', roleLabel: '管理员（占位）', departmentLabel: '示例部门', lastLoginLabel: '上次登录：示例时间 2026-12-22 09:00' },
      quickEntries: [
        { id: 'supplier-profile', label: '供应商档案', targetPageKey: 'supplier-profile', route: '/supplier/profile', icon: 'i-building', jumpVerified: false, demo: true },
        /* 其余 10 项：采购需求→procurement-req、寻源项目→sourcing-project、用户管理→system-user、角色管理→system-role、部门管理→system-dept、菜单管理→system-menu、字典管理→system-dict、参数设置→system-config、通知公告→system-notice、文件管理→system-file（按 R4 §2.6 候选映射；实际旧跳转 UNVERIFIED） */
      ],
      announcements: [
        { id: 'ann-1', type: '通知', title: '示例公告 01（DEMO）', date: '2026-12-21（示例）', demo: true },
        { id: 'ann-2', type: '公告', title: '示例公告 02（DEMO）', date: '2026-12-11（示例）', demo: true }
      ],
      modules: [
        { id: 'supplier', label: '供应商管理', status: 'online', statusLabel: '已上线', pageCount: 10, note: '10 个功能页', defaultPageKey: 'supplier-profile', demo: true },
        { id: 'procurement', label: '采购需求', status: 'online', statusLabel: '已上线', pageCount: 3, note: '3 个功能页', defaultPageKey: 'procurement-req', demo: true },
        { id: 'sourcing', label: '战略寻源', status: 'online', statusLabel: '已上线', pageCount: 7, note: '7 个功能页', defaultPageKey: 'sourcing-project', demo: true },
        { id: 'contract', label: '合同管理', status: 'planned', statusLabel: '规划中', note: '领域设计已完成', demo: true },
        { id: 'warehouse', label: '仓储执行', status: 'planned', statusLabel: '规划中', note: '待排期', demo: true },
        { id: 'quality', label: '质量管理', status: 'planned', statusLabel: '规划中', note: '待排期', demo: true },
        { id: 'finance', label: '财务协同', status: 'planned', statusLabel: '规划中', note: '待排期', demo: true }
      ]
    },
    messages: {
      pageSize: 10,
      filters: {
        messageType: [ { value: '', label: '全部' }, { value: 'system', label: '系统消息' }, { value: 'announcement', label: '公告消息' }, { value: 'todo', label: '待办事项' } ],
        readState: [ { value: '', label: '全部' }, { value: 'unread', label: '未读' }, { value: 'read', label: '已读' } ]
      },
      records: [
        { id: 'MSG-DEMO-001', status: 'unread', statusLabel: '未读', title: '示例消息 01（DEMO）', type: 'system', typeLabel: '系统消息', sender: '演示用户 A', time: '示例时间 12-21 09:00', demo: true }
        /* 共 23 条中性示例记录（MSG-DEMO-001…023；未读/已读混合、类型覆盖 4 种），使 10 条/页分页可见 3 页；
           记录数与内容均为 DEMO，不复述旧系统真实 45 条或真实消息内容 */
      ]
    }
  });
  Object.defineProperty(global, 'SRM_R5_BATCH1_DEMO', { value: DEMO, writable: false, configurable: false, enumerable: true });
})(window);
```

- 约定：`SRM_R5_BATCH1_DEMO` 的 23 条消息为**中性 DEMO 记录**（不是真实数据；`meta.isDemo=true`）；未读角标 = `messages.records.filter(r => r.status === 'unread').length`（由数据动态计算，不写死 12）；`home` 与 `messages` 共用此命名空间；旧 `window.SRM_DEMO_DATA`（Wave 2 DEMO）保持独立，仅用于 `design-demo` 设计演示区。
- 变更规则：筛选/分页仅作用于本地内存 DEMO 数组；“全部已读”仅更新内存 + 重渲染 + Toast（不写 localStorage/不调 API/不真实写入）；刷新页面恢复初始 DEMO 状态。

### 9.4.4 页面 hooks 摘要（dashboard-index，建议实现用）

- 视图：`<section class="view" data-view="dashboard-real" id="view-dashboard-real" data-page-key="dashboard-index" data-demo-view="true" hidden>`。
- 数据挂载：`[data-widget="welcome"]`、`[data-widget="quick-entries"]`、`[data-widget="announcements"]`、`[data-widget="module-cards"]`；渲染数据来自 `window.SRM_R5_BATCH1_DEMO.home`；导航来自 `window.SRM_NAVIGATION_REAL`。
- 点击：快捷入口 `data-quick-entry` + `data-target-page-key` + `data-route`；在线模块卡片 `data-module-card` + `data-default-page-key`；Header 铃铛 `data-action="go-messages"` + `[data-unread-count]`。
- 无页面级写操作；无 API/fetch；无 localStorage；所有数据含 `demo: true` 并展示 `DEMO 演示数据` 标识。

### 9.4.5 未验证 / 待确认（本页）

- `UNVERIFIED`：快捷入口实际旧跳转目标；公告详情/查看全部；业务模块卡片点击行为；铃铛/用户下拉/消息中心跳转；首页 Loading/Empty/Error；其他角色权限；真实欢迎/部门/上次登录时间/未读数不抄录。
- 待 owner 确认：快捷入口视觉分组（业务/系统）或保持原顺序；在线模块卡片默认目标页 key（`supplier-profile`/`procurement-req`/`sourcing-project`）；公告是否可点击（默认静态）；规划中卡片禁用样式；Wave 2 DEMO 设计演示区入口位置。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（差异理由） | 功能覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 工作台 > 首页；`/dashboard/index`（权限空） | 登录后默认落地；路由/页面入口 | Sidebar「工作台」>「首页」；`data-view="dashboard-real"` `#view-dashboard-real`（Page Key `dashboard-index`） | 登录/点击进入真实首页视图；保留原路由语义 `/dashboard/index` 映射 | 保留（入口/路由不变；视觉重排） | 覆盖 | `VERIFIED`（原）；新 UI `PROPOSED` |
| `F-02` | 首页；标题「首页 - SRM 采购供应链管理系统」；面包屑「工作台 / 首页」 | 页面标题与面包屑 | `.page-head` H1「首页」+ Header 面包屑「工作台 / 首页」 | 视图切换同步更新面包屑与 Sidebar 当前态 | 保留（标题语义不变） | 覆盖 | `VERIFIED`（原） |
| `F-03` | 顶栏消息铃铛（未读角标，观察到 12） | 未读消息提示 | Header 铃铛 + `[data-unread-count]` 动态数字角标；`aria-label` 含 DEMO 未读数 | 数值由 `SRM_R5_BATCH1_DEMO.messages` 未读记录数计算（不写死 12）；点击 → 我的消息（待联调确认） | 保留 + 优化（动态数据/可访问名称）；点击行为待验证 | 覆盖（存在性）；点击 `UNVERIFIED` | `VERIFIED`（角标存在）；跳转 `UNVERIFIED` |
| `F-04` | 首页欢迎卡 | 问候语（随时间）+ 部门 + 上次登录时间 | `.welcome-card[data-widget="welcome"]`，问候语按时间 + 占位部门/上次登录（DEMO） | 只读展示；DEMO 标注；不展示真实个人数据 | 保留 + 优化（排版层级/标题焦点） | 覆盖 | `VERIFIED`（结构）；真实值不抄录 |
| `F-05` | 首页快捷入口（11 个） | 11 个入口：供应商档案、采购需求、寻源项目、用户管理、角色管理、部门管理、菜单管理、字典管理、参数设置、通知公告、文件管理 | `.quick-entry-grid[data-widget="quick-entries"]` + 11 个 `.quick-entry`（图标+标签） | 每个入口 `data-target-page-key`/`data-route`；点击进入对应真实页面占位/视图（实际旧跳转 UNVERIFIED）；不删入口 | 保留全部 11 项 + 视觉/可扫读优化（是否轻分组待确认） | 覆盖（11/11） | `VERIFIED`（入口/名称）；跳转 `UNVERIFIED` |
| `F-06` | 首页最新公告（2 条可见） | 类型标签 + 标题 + 日期 | `.announcement-card` 列表 `[data-widget="announcements"]`（2 条 DEMO 示例：类型 tag + 标题 + 日期） | 静态展示（旧详情/查看全部未验证，默认不实现点击）；DEMO 标题/日期 | 保留 + 优化（紧凑卡片，COMPACT） | 覆盖（2 条结构） | `VERIFIED`（结构）；交互 `UNVERIFIED` |
| `F-07` | 首页业务模块卡片（7） | 3 已上线：供应商管理 10 页 / 采购需求 3 页 / 战略寻源 7 页；4 规划中：合同管理（领域设计已完成）、仓储执行/质量管理/财务协同（待排期） | `.module-card-grid[data-widget="module-cards"]`：`.module-card.is-online`（可导航）与 `.module-card.is-planned`（`aria-disabled="true"` 不可导航） | 已上线卡点击进入对应模块默认真实页面占位（候选；旧行为 UNVERIFIED）；规划中卡仅展示「规划中」+ 说明，不建路由/页面 | 保留全部 7 卡 + 优化状态可见性/禁止误点；规划中不建页面 | 覆盖（7/7） | `VERIFIED`（卡片内容）；点击 `UNVERIFIED` |
| `F-08` | 首页无页面级写操作 | 无新增/编辑/删除等页面级按钮 | 不设页面级写操作；不新增未证实按钮 | 保持只读概览/入口 | 保留 | 覆盖（无遗漏） | `VERIFIED` |
| `F-09` | 全局 Shell：顶部多页签栏、手风琴 Sidebar、7 模块顺序 | 打开页面形成可关闭页签；同时间展开一个一级菜单；顺序 工作台/消息中心/系统管理/基础档案/供应商管理/采购需求/战略寻源 | 移除顶部多页签（owner D-02）；Sidebar 可折叠 7 组（真实 46 页）+ 日志管理二级目录 + 面包屑 + 返回；当前项 `.is-active`/`aria-current="page"` | 点击导航切换视图（首页→`dashboard-real`，消息→`message-real`，其余 44→`real-placeholder`）；日志页三级面包屑；无顶部页签 | 优化（按 owner D-02/D-03/D-12/D-13 与 R4 候选；保留 46 入口/7 组/顺序） | 覆盖（全局） | `VERIFIED`（旧观察）；新 UI `PROPOSED` |
| `F-10` | 首页权限标识为空；管理员可见；其他角色未验证 | 权限/可见性 | Sidebar 与首页入口保留；`data-perm=""` 作为元数据；不做隐藏/禁用；无权限声明 | 不因权限隐藏入口；其他角色待验证 | 保留（owner D-14） | 覆盖 | `VERIFIED`（空权限）；其他角色 `UNVERIFIED` |
| `F-11` | 首页未观察 Loading/Empty/Error | 原页面无状态证据（设计机会） | 复用 `.skeleton-table`/卡片骨架、`.empty-state`、`.state-error` + 重试示例（不调用 API）；DEMO 标识 | 按需展示占位状态；不伪造数据；不与真实数据混淆 | 设计补充（PROPOSED，非旧系统缺陷） | 覆盖（设计补充） | 旧 `UNVERIFIED`；新 UI `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注（DEMO/PROPOSED/VERIFIED） | 备注 |
|---|---|---|---|---|---|
| 默认态 | 1440×1000 | `screenshots/r5-batch1/dashboard-1440x1000.png` | `#view-dashboard-real` | `PROPOSED` / `DEMO` | 本地静态原型截图，仅 DEMO 数据 |
| 桌面/移动 | 1024×900 / 390×844 | `screenshots/r5-batch1/dashboard-1024x900.png`、`screenshots/r5-batch1/dashboard-390x844.png` | `#view-dashboard-real` | `PROPOSED` / `DEMO` | 快捷入口/模块卡片响应式，无页面级横向溢出 |
| 设计演示区 / 真实占位 | 1440×1000 | 未单独截图（交互测试已验证，见 §9.7） | `#view-design-demo` / `#view-real-placeholder` | `PROPOSED` / `DEMO` | Wave 2 DEMO 已移出真实首页；44 页显示 UNVERIFIED 占位 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果（PASS/FAIL） | 测试工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 默认落地、46 页导航、系统管理菜单排序、日志三级面包屑、设计基础/设计演示入口 | 1440/1024/390 | 默认 `dashboard-real`；46 菜单/7 组；首页/消息/44 占位正确；系统管理按 order 合并 items/subGroups（日志管理位于通知公告与文件管理之间） | 默认首页、46 菜单、路由/权限元数据、日志三级面包屑及系统管理顺序（用户管理→…→通知公告→日志管理→操作日志→登录日志→文件管理→编码规则）均验证通过；R5 验收 195/195 | `PASS` | Playwright + Edge / 2026-12-23 | 无旧 12 菜单，无多页签；导航排序修复后已重拍交付截图；2026-12-23 侧栏「真实采集：46 页已采集（R2 V2）」文案更新后重拍 dashboard 3 张截图 |
| `T-02` | 首页结构：11 快捷入口、2 公告、7 模块卡（3 在线/4 规划中）、铃铛角标 | 1440/1024/390 | 结构完整、规划中不可导航、角标=未读 DEMO 数 | 11/2/7 均正确；未读角标 16；快捷入口/在线模块进入真实占位并 Toast | `PASS` | Playwright + Edge / 2026-12-22 | 公告静态；跳转均 UNVERIFIED |
| `T-03` | 响应式/边界：三视口无横向溢出、无 console/pageerror、无外部请求、Logo 170×24 | 1440/1024/390 | 全通过 | 三视口均通过；本地 13 个资源请求；无外部请求 | `PASS` | Playwright + Edge / 2026-12-22 | 页面级溢出为 0；本地 14 个资源请求（Batch 2 新增 `r5-batch2-demo.js`） |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（逐项对照 §9.2/§9.5） | `PASS` | 按 R2/R3 证据实现真实首页结构：欢迎卡、11 个快捷入口（真实名称与候选映射）、2 条 DEMO 公告、7 张业务模块卡片（3 在线/4 规划中）；不展示 Wave 2 KPI/趋势/分布/待办/活动/提醒；46 页真实导航（首页/我的消息/44 真实占位）与 R4 IA / MENU_TREE 一致；真实业务数据值与旧快捷入口跳转仍 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 权限标识仅作元数据、不隐藏入口（D-14）；4 个规划中模块不进入导航/不可导航；旧 12 占位菜单不进入业务导航；44 个其余真实页保持“尚未重构（UNVERIFIED）”真实占位，不沿用旧原型 DEMO 叙事；顶部无多页签（D-02）；无真实写入 |
| 交互与可访问性 | `PASS` | 默认 `dashboard-real`；46 个导航逐项点击正确更新视图/H1/面包屑/active/aria-current（日志页三级面包屑）；快捷入口与 3 个在线模块卡进入对应真实占位并提示 UNVERIFIED；4 个规划中卡片 `aria-disabled` 不可导航；键盘 Tab/focus-visible、Modal 焦点陷阱/Esc/遮罩/焦点返回、reduced-motion 实测通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；Logo 170×24；默认 `dashboard-real`；本地 13 个 `file://` 资源（文档、6 CSS、5 JS、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 1 与既有 tokens/组件实现；`dashboard-1440x1000.png` / `dashboard-1024x900.png` / `dashboard-390x844.png` 已按修复后的菜单顺序重拍且为 DEMO 数据；设计基础 foundation 与 design-demo 独立可访问且标识清晰 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实敏感业务数据值；无外部请求/真实写入；`navigation-real.js` 与 `r5-batch1-demo.js` 为 IIFE 冻结，DEMO 数据全部 `demo:true` 中性；Wave 2 DEMO 隔离在 design-demo 并带“设计演示 · DEMO 数据，非真实业务首页”标识；无 localStorage/sessionStorage 写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 独立 QA 首轮 247 项（246 通过、1 阻断：系统管理菜单排序，根因 `prototype/app.js:1942-1945`）；Prototyper 修复后独立复核 worker 127/127 通过；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23 |
| 缺陷与复验记录 | `QA-01 已修复并复验通过` | 系统管理菜单曾把“文件管理/编码规则”渲染在“日志管理”之前；修复为 `prototype/app.js` 的 `r5SortedGroupEntries`/`r5RenderNavigation` 按 `order` 合并 `items`/`subGroups`；三视口实测 DOM 顺序：用户管理→角色管理→菜单管理→部门管理→岗位管理→字典管理→参数设置→通知公告→日志管理(操作日志→登录日志)→文件管理→编码规则；复核 127/127 PASS |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED` | `FUNCTION_INVENTORY.md` §1（首页/工作台）R2/V2 采集；截图 `00-dashboard.png`/`home.png` |
| 原页面功能清单 | `VERIFIED`（结构/观察）；交互项 `UNVERIFIED` | 见 §9.2 |
| 新 UI 设计方案 | `PROPOSED`（设计交付） | R4 基线 owner 确认 2026-12-22；R5 Batch 1 已按设计实现为本地静态原型 |
| 原型实现 | `PROTOTYPED`（静态本地原型，DEMO 数据） | `prototype/data/navigation-real.js`、`prototype/data/r5-batch1-demo.js`、`app.js` R5 模块与 `styles/r5.css`；QA 验收 PASS |
| QA 验收 | `QA_PASSED`（PASS，2026-12-23） | 首轮独立 247 项（246 通过/1 阻断）+ 修复后独立复核 127/127 通过；详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 页面当真实业务 `VERIFIED`；真实业务数据、权限与旧跳转等未验证项保持 `UNVERIFIED` |
| PM 审核 / 日期 | `TBD` | 待 PM 审核（QA 侧已独立 PASS，待 PM 本地提交） |
| Owner 确认 / 日期（涉及设计基线/差异时） | R4 基线：2026-12-22 已确认；本页设计交付：`TBD` | R5 实现与验收前由 PM/QA 推进 |

> 完成门槛：§9.1–§9.8 完成且 QA 独立 PASS、原功能无未经批准遗漏、设计差异获确认后，才可在页面记录中标记为 `QA_PASSED/DONE`；本页原系统证据已 VERIFIED，但新 UI 在设计交付阶段保持 `PROPOSED/DESIGNED`，DEMO 数据不等同真实业务数据。