# 页面级交付记录 · `message-index`（消息中心 / 我的消息）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9（页面级交付模板）· 阶段：R5 Batch 1 · 记录人：Designer（2026-12-22）
> 状态：**QA_PASSED（§9.0–§9.9 已填写；独立 QA PASS 2026-12-23）**；新 UI 为本地静态 DEMO 原型，未标真实业务 VERIFIED。
> 边界：新 UI 设计为 **PROPOSED**（R4 基线已获 owner 确认 2026-12-22，但代码尚未实现）；原系统证据来自 Researcher R2/V2 只读采集；不抄录真实消息标题/账号/单号等业务数据值；不调用真实 API、不执行真实写入；本记录不修改 `prototype/**`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 | 说明 |
|---|---|---|
| Page Key / 页面 ID | `message-index` | 由路由 `/message/index` 生成（kebab-case），与 `FUNCTION_MAPPING_MATRIX.md` §3.2 一致 |
| 所属模块 | 消息中心 | `MENU_TREE.md` 顶级分组「消息中心」 |
| 原系统菜单路径 | 消息中心 > 我的消息 | `MENU_TREE.md`（排序 1） |
| 原系统路由 / URL | `/message/index`（组件 `message/index`） | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` §1 |
| 新 UI 入口 / 视图 | Sidebar「消息中心」>「我的消息」；建议新视图 `data-view="message-real"` / `id="view-message-real"` / `data-page-key="message-index"`；Header 消息铃铛/未读角标点击进入（待联调确认） | PROPOSED；视图命名由 Prototyper 按契约实现 |
| 页面模式 | B2 列表页模式（通用筛选/表格/分页；复用 `patterns.css` list-pattern 与既有 Tag/Modal/Toast/Empty/No-result/Loading） | 依据 `STYLE_GUIDE.md` B2/B7/BLOCKED §2/§6/§7/§9 |
| 负责人 / 记录人 | Designer（设计记录）；Prototyper（原型实现）；QA（独立验收 PASS） | — |
| 当前总体证据等级 | 原系统页面结构/筛选选项 `VERIFIED`（`FUNCTION_INVENTORY.md` §1、§3c；截图 `message.png`、`raw/v2/opts-message.txt`）；筛选触发/消息详情/全部已读确认行为 `UNVERIFIED`；新 UI 设计 `PROPOSED` | 两套证据等级分开标注 |
| 当前交付状态 | `QA_PASSED`（本地静态 DEMO 原型；独立 QA PASS 2026-12-23） | 原系统证据仍 `VERIFIED`，新 UI/DEMO 仍 `PROPOSED` |
| 最后更新 | 2026-12-22 | — |

## 9.1 原系统页面证据

| 证据项 | 记录 | 状态 |
|---|---|---|
| 测试环境 / 入口 URL（脱敏） | Researcher 隔离测试环境（`FUNCTION_INVENTORY.md` 头部；仅只读测试，凭据未记录） | `VERIFIED` |
| 真实访问路由 / URL | `/message/index` | `VERIFIED` |
| 采集日期与执行人 | 2026-12-22 UTC / Researcher（R2 首轮 + V2 复核；只读） | `VERIFIED` |
| 隔离浏览器 Profile | 「SRM Phase 0 Test」（`c25239d2-0a97-419c-a22f-b015298d4384`） | `VERIFIED` |
| 页面截图路径（本地/受控、已脱敏） | `screenshots/message.png`（Researcher 本地受控目录，未入仓库） | `VERIFIED` |
| 关键只读观察记录（页面结构/可见内容） | 标题「我的消息」；面包屑「消息中心 / 我的消息」；筛选：消息类型、阅读状态（下拉；placeholder「请选择」；V2 §3c 选项：消息类型 4 项 全部/系统消息/公告消息/待办事项；阅读状态 3 项 全部/未读/已读）；表格列 5 列：状态、标题、类型、发送人、时间；状态标签：未读 / 已读（截图：未读项显示红色小圆点 + 「未读」标签，已读项仅「已读」标签；类型列含「系统消息」「待办事项」标签；标题列呈蓝色链接样式；发送人列在可见行多为空）；可见操作：全部已读（未点击）；截图可见「未读 12」文字；分页「共 45 条」，截图可见页码 1–5、前往 1 页；未见「查询/重置」按钮（可能选择即筛，行为未验证）；顶部多页签栏可见「我的消息」标签 | `VERIFIED`（结构/选项文本）；具体消息标题/单号/内容不抄录 |
| 证据限制/未覆盖区域 | 筛选触发方式（选择即筛或需按钮）未验证；全部已读点击后的确认/结果未验证；消息详情/行点击未验证（未打开）；分页交互结果未验证；每页条数选择器未采集（截图未见）；Loading/Empty/Error 状态未观察；其他角色权限未验证；消息发送人空值原因未验证 | `UNVERIFIED` / 不抄录 |

- 规则执行：真实截图未入仓库；未将旧原型/DEMO 截图当作原系统证据；不含账号密码/Cookie/Token。

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统实际观察） | 触发/入口 | 证据引用 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单 / 路由 | 消息中心 > 我的消息；路由 `/message/index`；组件 `message/index`；权限标识为空；菜单排序 2 | Sidebar「消息中心 > 我的消息」 | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` §1 | `VERIFIED` |
| `F-02` | 页面标题 / 面包屑 | 标题「我的消息」；面包屑「消息中心 / 我的消息」 | 页面加载 | `FUNCTION_INVENTORY.md` §1；`message.png` | `VERIFIED` |
| `F-03` | 筛选：消息类型 | 下拉筛选；V2 §3c 选项：全部 / 系统消息 / 公告消息 / 待办事项（截图 placeholder「请选择」）；是否选择即筛未验证 | 筛选区 | `FUNCTION_INVENTORY.md` §1、§3c；`raw/v2/opts-message.txt` | `VERIFIED`（字段/选项文本）；触发行为 `UNVERIFIED` |
| `F-04` | 筛选：阅读状态 | 下拉筛选；V2 §3c 选项：全部 / 未读 / 已读（截图 placeholder「请选择」）；触发行为未验证 | 筛选区 | `FUNCTION_INVENTORY.md` §1、§3c；`raw/v2/opts-message.txt` | `VERIFIED`（字段/选项文本）；触发行为 `UNVERIFIED` |
| `F-05` | 查询 / 重置按钮 | 可见操作中未见「搜索/查询」「重置」按钮（截图筛选区无按钮；可能选择即筛 → `UNVERIFIED`） | — | `FUNCTION_INVENTORY.md` §1；`message.png` | `UNVERIFIED`（旧交互）；新 UI 依 owner D-01 增加「查询」「重置」 |
| `F-06` | 表格（5 列） | 列：状态、标题、类型、发送人、时间；截图可见 10 行，标题列呈蓝色链接样式；发送人列可见行多为空 | 主内容区 | `FUNCTION_INVENTORY.md` §1；`message.png` | `VERIFIED`（列结构）；行点击/详情 `UNVERIFIED` |
| `F-07` | 状态标签 | 状态列标签：未读 / 已读；截图：未读带红色小圆点 + 「未读」标签，已读仅「已读」标签 | 状态列 | `FUNCTION_INVENTORY.md` §1、§5；`message.png` | `VERIFIED`（观察） |
| `F-08` | 类型标签 | 类型列标签：截图可见「系统消息」「待办事项」；筛选项含公告消息（枚举 4 项）；标签颜色区分类型 | 类型列 | `FUNCTION_INVENTORY.md` §3c；`message.png` | `VERIFIED`（标签/枚举）；完整颜色规则未采集 |
| `F-09` | 批量操作：全部已读 | 可见操作「全部已读」（未点击，未验证确认/结果）；截图其旁显示「未读 12」文字 | 筛选区右侧按钮 | `FUNCTION_INVENTORY.md` §1；`message.png` | `VERIFIED`（按钮/未读文字存在）；确认与结果 `UNVERIFIED` |
| `F-10` | 分页 | 分页「共 45 条」；截图可见页码 1、2、3、4、5、下一页箭头（?）、前往 1 页；每页条数选择器未在截图/清单中观察到（UNVERIFIED） | 表格底部 | `FUNCTION_INVENTORY.md` §1；`message.png` | `VERIFIED`（总数/页码/前往页）；每页条数与交互 `UNVERIFIED` |
| `F-11` | 消息详情 / 行点击 | 标题呈蓝色链接样式，但未点击/未打开消息详情（UNVERIFIED）；是否存在详情页未验证 | 标题/行 | `message.png`；`FUNCTION_INVENTORY.md` §7 未验证清单 | `UNVERIFIED` |
| `F-12` | 顶栏联动（全局） | 顶栏消息铃铛/未读角标（首页观察到 12）；是否与消息列表联动未验证 | 顶栏 | `FUNCTION_INVENTORY.md` §1；`raw-notes.md` §4 | `PARTIAL`（存在性 VERIFIED；联动 UNVERIFIED） |
| `F-13` | 权限 / 可见性 | 权限标识为空；当前管理员账号可见；其他角色权限差异未验证 | 菜单/页面 | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` §6 | `VERIFIED`（空权限/管理员可见）；其他角色 `UNVERIFIED` |
| `F-14` | 状态 / 加载 / 空态 / 错误 | 未观察 Loading/Empty/Error/No-result 状态（无证据） | — | `FUNCTION_INVENTORY.md` §7 | `UNVERIFIED`（设计补充见 §9.4） |
| `F-15` | 全局 Shell / 多页签 | 顶部多页签栏可见「我的消息」标签；侧边栏为手风琴式；顶部有面包屑 | 全局框架 | `raw-notes.md` §4；`message.png` | `VERIFIED`（观察）；新 UI 依 owner D-02 移除多页签 |

## 9.3 原页面 UX 问题

> 仅记录有真实截图/观察依据的问题与设计机会；不把“与旧系统不同”本身当问题；无证据处标“设计机会”。

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/观察） | 严重度 | 证据引用 | 设计影响/对应原则 |
|---|---|---|---|---|---|
| `UX-01` | 状态列 | 状态列将「红色圆点」与「未读/已读标签」上下堆叠为两行，列窄且行高被拉高，信息略重复（观察自截图） | 低 | `screenshots/message.png` | 新 UI 状态列用单行 `.tag`（圆点+文字）统一行高；文字+圆点+语义色，不单靠颜色 |
| `UX-02` | 筛选区 | 仅两个下拉（placeholder 请选择），无「查询」「重置」按钮，用户不清楚筛选何时生效（选择即筛或自动触发未验证；观察自截图） | 中 | `screenshots/message.png`；`FUNCTION_INVENTORY.md` §1 | 依 owner D-01 统一增加「查询」「重置」按钮与 label 在上；显式触发、结果计数 `aria-live`（交互为 PROPOSED） |
| `UX-03` | 全部已读 | 「全部已读」紧邻「未读 12」文字，位于筛选行，样式与普通操作相同，未见确认提示（点击后确认/结果未验证；观察自截图） | 中 | `screenshots/message.png`；`FUNCTION_INVENTORY.md` §1 | 新 UI 保留「全部已读」按钮 + 打开确认 Modal（说明仅本地 DEMO，不写入真实数据）+ 确认后 Toast；旧确认行为保留 `UNVERIFIED`；无未读时禁用 |
| `UX-04` | 标题列 | 标题呈蓝色链接样式，但消息详情/行点击是否存在/可点击未验证（观察自截图，不作缺陷判定；设计机会） | 低（设计机会） | `screenshots/message.png`；`FUNCTION_INVENTORY.md` §7 | Batch 1 不实现未验证的行点击/详情；标题按普通文本展示（不作为链接）；待补采确认后再设计详情 |
| `UX-05` | 分页 | 分页仅显示总数、页码、前往页（截图未见每页条数选择器）；与部分列表页的 10 条/页样式不一致（每页条数未采集 → `UNVERIFIED`） | 低 | `screenshots/message.png`；`FUNCTION_INVENTORY.md` §1 | 复用通用 `.pagination`：保留总数/页码/上一页/下一页/前往页；DEMO 数据默认 10 条/页（标注为候选，待旧交互补采后确认） |
| `UX-06` | 发送人列 | 截图可见行「发送人」列多为空，但列仍占宽度（空值原因未验证） | 低（观察） | `screenshots/message.png` | 保留 5 列结构；空值以 `—` 占位或保留空白（DEMO 数据提供占位发送人）；不改列定义 |
| `UX-07` | 顶栏 / 导航 | 顶部多页签栏（可见「我的消息」标签）与侧栏/面包屑并存（观察自截图/raw-notes §4） | 中 | `message.png`；`raw-notes.md` §4 | 依 owner D-02 移除顶部多页签栏；Sidebar 当前态 + 面包屑 + 返回 |
| `UX-08` | 状态覆盖 | 未观察 Loading/Empty/Error/No-result 状态与筛选无结果表现（观察未覆盖，设计机会） | 低（设计机会） | `FUNCTION_INVENTORY.md` §7 | 设计补充：复用既有 Loading/Skeleton、Empty、No-result、Error/Retry 组件；DEMO 示例数据 |

## 9.4 新页面设计方案（PROPOSED，待确认）

> 设计状态：**PROPOSED（设计交付）**；R4 基线已获 owner 确认（2026-12-22）；本地静态原型已实现，§9.6/§9.7 已由 Prototyper 填写，§9.8/§9.9 已由独立 QA 完成（PASS，2026-12-23）。

| 项目 | 内容 | 状态/说明 |
|---|---|---|
| 设计状态 | `PROPOSED`（代码未实现） | R4 基线 owner 确认 2026-12-22；R5 Batch 1 设计交付 |
| 采用的页面模式 | `STYLE_GUIDE.md` B2 列表页模式（筛选卡 + 工具栏 + 表格 + 分页；复用 `patterns.css` list-pattern、Tag、Modal、Toast、Empty/No-result、Loading/Skeleton、Error/Retry） | 与 R4/BLOCKED 模式一致 |
| 信息架构与区段顺序 | ① 页面标题区：面包屑「消息中心 / 我的消息」+ H1「我的消息」+ `DEMO 演示数据` 徽标 + 示例日期；② 筛选卡片：消息类型（select）、阅读状态（select）+「查询」`btn-primary` +「重置」`btn-secondary`；右侧/工具栏：「全部已读」`btn-secondary` +「未读 N（DEMO）」计数；③ 结果工具栏：结果计数 `[data-r5-count]`（`aria-live="polite"`）；④ 表格卡片：`.table-scroll > .data-table` 5 列（状态、标题、类型、发送人、时间），行数据由 DEMO 记录渲染；⑤ 分页：`.pagination`（共 N 条（DEMO）、10 条/页、页码、上一页/下一页、前往页）；⑥ 空态/No-result/Loading/Error 占位 | 页面无新增/编辑按钮；无消息详情行点击（未验证） |
| 复用的通用组件/Tokens | 既有：`.page-head`、`.card`、`.pattern-filter`/`.pattern-filter-grid`、`.field/.input/.select/.select-caret`、`.btn`（primary/secondary/ghost）、`.table-scroll/.data-table`、`.tag`（success/info/warning/neutral/danger + `.tag-dot`）、`.pagination/.page-btn`、`.empty-state`/`.no-result`、`.skeleton-table`、`.state-error`、`#toast`、`.modal`（确认弹窗）；新增/增强 P0：Header 铃铛角标（见 `dashboard-index.md` §9.4.2）、通用确认 Modal `#confirm-modal` | 不修改 BASELINE 品牌色/Logo/既有 tokens；状态标签语义映射按 R4 D-10 候选执行（未读 `tag-info`、已读 `tag-neutral`；类型标签候选：系统消息 `tag-info`、公告消息 `tag-info`、待办事项 `tag-warning`） |
| 交互与流程设计 | ① 「查询」：读取消息类型 + 阅读状态筛选本地 DEMO 数组，回到第 1 页并重渲染表格/计数/分页；Enter 提交。② 「重置」：清空筛选回「全部」并重渲染，页码回 1。③ 「全部已读」：打开 `#confirm-modal` 确认（`role="alertdialog"`；取消/确认），确认后仅将本地内存 DEMO 记录全部置为已读 → 重渲染列表/未读计数/Header 角标 → 关闭 → Toast「示例：已将全部 DEMO 消息标记为已读（不写入真实数据）」；无未读时按钮禁用。④ 分页：上一页/页码/下一页/前往页仅作用于本地 DEMO 数据。**所有操作不调用 API、不写 localStorage、不执行真实写入**；旧系统「全部已读」确认/结果与筛选触发方式未验证（`UNVERIFIED`）。 | 改造均为 PROPOSED 交互规范；业务语义不变（查询/重置/全部已读/分页） |
| 响应式方案（1440/1024/390） | ≥1280：筛选卡 2 列 + 操作区右侧/同排；表格卡片满宽；≤1080：Sidebar 变抽屉；筛选 2 列，工具栏与分页可换行；≤760：筛选单列（消息类型/阅读状态/按钮纵向）、工具栏换行、表格仅在 `.table-scroll` 容器内横向滚动、分页/前往页换行、Modal 12px 边距、Toast 底部；无页面级横向溢出 | 三视口 1440×1000 / 1024×900 / 390×844 验收 |
| 无障碍/状态/空态/错误态 | `<form>` 提交查询；两个 `<label for>` 关联 select；按钮 type/语义正确；结果计数 `aria-live="polite"`；表格 `<caption class="sr-only">` + `.table-scroll[role="region"][aria-label][tabindex="0"]`；状态/类型 `.tag` 文字 + 圆点（圆点 `aria-hidden`）；「全部已读」确认 Modal 复用 `app.js` 焦点陷阱/Esc/遮罩关闭/焦点返回；未读角标 `aria-label` 含 DEMO 数量；Loading `.skeleton-table`、Empty `.empty-state`（无数据）、No-result `.no-result`（筛选无匹配 + 重置筛选按钮）、Error `.state-error` + 重试示例（不调用 API）；`prefers-reduced-motion` 生效；颜色不单独承载状态 | 与既有规范一致；DEMO 标注贯穿标题/计数/标签/数据 |
| 与旧页面差异摘要 | 1) 状态列由上下两行改为单行 Tag（UX-01）；2) 增加显式「查询」「重置」按钮与 label 在上（D-01/UX-02）；3) 「全部已读」增加确认 Modal + Toast + 无未读禁用（UX-03，旧确认行为 UNVERIFIED）；4) 未验证的消息详情行点击不实现，标题按普通文本（UX-04）；5) 分页统一复用组件 + DEMO 10 条/页（旧每页条数 UNVERIFIED，UX-05）；6) 空值发送人占位「—」（UX-06）；7) 移除顶部多页签（D-02/UX-07）；8) 补齐 Loading/Empty/No-result/Error 设计（UX-08） | 均为 PROPOSED 优化；原功能（筛选两项、5 列、未读/已读、全部已读、分页）全部保留，不改业务含义 |
| 待 owner 确认事项 | ① 「全部已读」确认弹窗文案与二次确认交互（旧行为未验证，本设计为安全默认）；② 标题列是否在未验证详情前保持普通文本（候选：是）；③ 候选默认 10 条/页（旧每页条数未采集，待补采确认）；④ 状态/类型标签语义色按 R4 D-10 候选映射确认 | 不阻塞 Batch 1 设计；实现前/中确认 |
| 未验证项（不得编造） | 旧筛选触发方式；旧「全部已读」确认与结果；消息详情/行点击；每页条数；分页交互结果；Loading/Empty/Error 旧表现；其他角色权限；发送人空值含义；真实消息标题/单号/内容/发送人/时间等不抄录（DEMO 占位） | 保持 `UNVERIFIED/TBD`；DEMO 占位明确标注 DEMO |

### 9.4.1 页面 hooks 摘要（message-index，建议实现用）

- 视图：`<section class="view" data-view="message-real" id="view-message-real" data-page-key="message-index" data-demo-view="true" hidden>`；Sidebar 菜单项 `data-nav data-nav-id="message-index" data-page-key="message-index" data-nav-group="消息中心" data-route="/message/index" data-perm="" data-view-target="message-real"`。
- 筛选表单：`<form class="filter-form pattern-filter" data-r5-filter="messages" novalidate>`；字段 `select#message-filter-type[name="messageType"]`、`select#message-filter-state[name="readState"]`（选项由 `SRM_R5_BATCH1_DEMO.messages.filters` 渲染）；「查询」`<button type="submit" class="btn btn-primary" data-r5-action="query-messages">查询</button>`；「重置」`<button type="reset" class="btn btn-secondary" data-r5-action="reset-messages">重置</button>`。
- 工具栏：`<button class="btn btn-secondary" data-r5-action="mark-all-read" data-action="open-modal" data-modal-target="confirm-modal">全部已读</button>`；未读计数 `[data-r5-unread-text]`（文本如「未读 N（DEMO）」）；结果计数 `[data-r5-count]`（`aria-live="polite"`，文本如「共 N 条（DEMO）」）。
- 表格：`.table-scroll[role="region"][tabindex="0"][aria-label="消息列表（DEMO 演示数据）"] > table.data-table[data-r5-table="messages"]`；`tbody` 由脚本按筛选 + 分页渲染；行字段 `data-message-id`；状态列 `.tag` 带 `.tag-dot`；无行内操作、无行点击 handler。
- 分页：`<nav class="pagination" data-r5-pagination="messages" aria-label="消息分页（DEMO）">`；按钮 `data-r5-page="prev|next|{n}"`；当前页 `aria-current="page"`；每页条数文本固定显示 `10条/页`（DEMO 候选）或 select（如 owner 要求）；前往页输入 + 按钮 `data-r5-action="jump-page"`（可选，按截图保留前往页）。
- 确认弹窗：`#confirm-modal.modal[role="alertdialog"][aria-modal="true"][aria-labelledby="confirm-modal-title"][aria-describedby="confirm-modal-desc"][hidden]`（与 `dashboard-index.md` §9.4.2 共用）；标题 `[data-confirm-title]`「将所有消息标记为已读？」；描述 `[data-confirm-desc]`「将把全部 DEMO 消息标记为已读，仅本地演示，不写入真实数据。」；确认 `data-r5-action="confirm-mark-all-read"`；取消 `data-action="close-modal"`；确认后关闭 Modal + Toast `#toast`「示例：已将全部 DEMO 消息标记为已读（不写入真实数据）」。
- 空态/No-result/Loading/Error：`[data-r5-empty]`（无任何 DEMO 记录）、`.empty-state.no-result`（筛选无匹配 + `data-r5-action="reset-messages"` 重置筛选）、`.skeleton-table`（加载演示）、`.state-error` + 重试示例（不调用 API）。
- 状态/联动：Header 铃铛 `[data-unread-count]` 与页面未读计数均取 `SRM_R5_BATCH1_DEMO.messages.records` 未读数量动态渲染；「全部已读」确认后同时刷新。

### 9.4.2 数据 Schema 与命名空间（引用 `dashboard-index.md` §9.4.3）

- 消息页使用 `window.SRM_R5_BATCH1_DEMO.messages`（与首页共用同一冻结命名空间，定义见 `design/pages/dashboard-index.md` §9.4.3）：
  - `pageSize: 10`
  - `filters.messageType[]`：`[{ value:'', label:'全部' }, { value:'system', label:'系统消息' }, { value:'announcement', label:'公告消息' }, { value:'todo', label:'待办事项' }]`（V2 §3c 真实选项）
  - `filters.readState[]`：`[{ value:'', label:'全部' }, { value:'unread', label:'未读' }, { value:'read', label:'已读' }]`（V2 §3c 真实选项）
  - `records[]`：23 条中性 DEMO 记录（`MSG-DEMO-001…023`，字段 `id/status/statusLabel/title/type/typeLabel/sender/time/demo`；未读/已读混合、覆盖 4 种消息类型；**非真实数据，不复述旧系统真实 45 条/真实标题/单号**）
- 规则：数据只读/冻结；筛选、分页、“全部已读”只操作内存副本（不写 localStorage/不 fetch/不调用真实 API）；每次重新加载页面恢复初始 DEMO 状态；空值 `sender` 显示 `—` 或占位「演示用户 X」。
- 如需拆分数据：可另建 `prototype/data/r5-batch1-demo.js` 同时导出 `home` 与 `messages`（见 dashboard §9.4.3），无需新增其它数据文件。

### 9.4.3 未验证 / 待确认（本页）

- `UNVERIFIED`：旧筛选触发方式（选择即筛/查询按钮）；旧「全部已读」确认与结果；消息详情/行点击；每页条数选择器（截图未见）；分页交互结果；Loading/Empty/Error 旧表现；其他角色权限；发送人空值原因；真实消息内容/时间/账号不抄录。
- 待 owner 确认：「全部已读」确认弹窗文案与二次确认；标题列在未验证详情前保持普通文本；候选默认 10 条/页（旧未采集）；状态/类型标签语义色按 R4 D-10 候选映射确认。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（差异理由） | 功能覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 消息中心 > 我的消息；`/message/index`（权限空） | 页面入口/路由 | Sidebar「消息中心」>「我的消息」；`data-view="message-real"` `#view-message-real`（Page Key `message-index`） | 点击进入真实消息视图；保留 `/message/index` 路由映射 | 保留（入口/路由不变） | 覆盖 | `VERIFIED`（原）；新 UI `PROPOSED` |
| `F-02` | 我的消息；标题「我的消息」；面包屑「消息中心 / 我的消息」 | 标题/面包屑 | `.page-head` H1「我的消息」+ Header 面包屑「消息中心 / 我的消息」+ DEMO 徽标/示例日期 | 视图切换同步面包屑与 Sidebar 当前态 | 保留 | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：消息类型（下拉） | 选项：全部 / 系统消息 / 公告消息 / 待办事项 | 筛选卡 `.pattern-filter-grid`；`select#message-filter-type[name="messageType"]`（label 在上，选项原样） | 点击「查询」或 Enter 应用筛选，回第 1 页；选项不改名/不增删；`aria-live` 结果计数 | 保留字段/选项；交互由选择即筛候选改为显式查询（D-01，旧行为 UNVERIFIED） | 覆盖 | `VERIFIED`（字段/选项）；触发 `UNVERIFIED` |
| `F-04` | 筛选：阅读状态（下拉） | 选项：全部 / 未读 / 已读 | 筛选卡；`select#message-filter-state[name="readState"]` | 与消息类型同提交；「重置」恢复全部/全部 | 保留字段/选项 + 显式查询/重置（D-01） | 覆盖 | `VERIFIED`（字段/选项）；触发 `UNVERIFIED` |
| `F-05` | 旧筛选无查询/重置按钮（未验证触发方式） | 查询/筛选执行 | 筛选卡主按钮 `.btn-primary`「查询」+ 次按钮 `.btn-secondary`「重置」 | 查询 → 本地筛选/分页/重渲染；重置 → 清空筛选回第 1 页；不调用 API | 优化（owner D-01：统一「查询」「重置」文案，不改变查询功能）；旧触发方式 UNVERIFIED | 覆盖（新增显式控件） | 旧 `UNVERIFIED`；新 UI `PROPOSED` |
| `F-06` | 表格 5 列：状态、标题、类型、发送人、时间 | 列表展示 | `.table-scroll > .data-table[data-r5-table="messages"]` 5 列；DEMO 记录渲染；发送人空值 `—`；标题普通文本（不实现未验证详情点击） | 行数据由 DEMO 记录生成；表格容器横向滚动；无行操作/行点击 | 保留列与顺序；状态列单行 Tag（UX-01）；不实现未验证的消息详情（UX-04） | 覆盖（5 列） | `VERIFIED`（列结构）；行点击 `UNVERIFIED` |
| `F-07` | 状态列：未读 / 已读标签（未读带红点） | 未读/已读状态 | 单行 `.tag` + `.tag-dot` + 文字：未读（`tag-info` 候选）、已读（`tag-neutral` 候选） | 文字 + 圆点 + 语义色（不单靠颜色）；映射按 R4 D-10 候选执行待 owner 确认 | 保留语义/文案；视觉优化（单行 Tag，UX-01） | 覆盖 | `VERIFIED`（文案/观察） |
| `F-08` | 类型列：系统消息/待办事项等 | 消息类型标签（枚举 4 项） | `.tag`：系统消息/公告消息/待办事项（候选 `tag-info`/`tag-info`/`tag-warning`） | 类型标签按 DEMO 记录 `typeLabel` 显示；不改枚举 | 保留类型枚举/标签；语义色映射待 owner 确认 | 覆盖 | `VERIFIED`（枚举/标签观察） |
| `F-09` | 可见操作：全部已读（未点击；旁有「未读 12」文字） | 批量把消息置为已读（写入类；确认与结果 UNVERIFIED） | 工具栏「全部已读」按钮（`data-r5-action="mark-all-read"`）+ 未读计数（`[data-r5-unread-text]`，动态 DEMO 数）+ 通用确认 Modal `#confirm-modal` | 点击打开确认 Modal；确认后仅本地 DEMO 全部置已读、刷新列表/未读计数/Header 角标 + Toast；取消不改变；无未读时禁用；不调用 API/不真实写入 | 保留操作语义/文案；新增确认弹窗 + 动态未读计数 + 无未读禁用（PROPOSED 安全默认；旧确认行为 UNVERIFIED） | 覆盖 | `VERIFIED`（按钮存在）；确认/结果 `UNVERIFIED` |
| `F-10` | 分页：共 45 条；页码 1–5、前往页（每页条数未见） | 分页展示/翻页 | `.pagination`（`data-r5-pagination="messages"`）：总数（DEMO 23 条，非真实 45）、10 条/页（候选）、页码、上一页/下一页、前往页 | 上一页/页码/下一页/前往页仅对本地 DEMO 数据分页；当前页 `aria-current="page"`、箭头 `aria-label`；筛选/重置后回第 1 页 | 保留分页结构/总数/前往页；DEMO 总条数按示例数据生成（不复述真实 45 条）；每页条数候选 10 条/页（旧未采集） | 覆盖 | `VERIFIED`（总数/分页结构）；每页条数/交互 `UNVERIFIED` |
| `F-11` | 标题链接样式；消息详情未打开 | 消息详情/行点击（是否存在未验证） | Batch 1 **不实现**行点击/消息详情；标题为普通文本，不做链接样式/无 `cursor:pointer`/无 handler | 保持静态文本；待 Researcher/PM 补采验证后另行设计详情 Drawer/页面 | 待确认（不实现未验证交互；避免误导） | 覆盖（明确未实现项） | `UNVERIFIED` |
| `F-12` | 顶栏消息铃铛/未读角标（全局） | 顶栏未读提示（与消息列表联动未验证） | Header 铃铛 `data-action="go-messages"` + `[data-unread-count]` 动态数字；点击进入 `message-real` | 角标 = DEMO 记录未读数（`全部已读`/筛选后不改变未读总数，仅全部已读操作改变）；`aria-label` 含「消息，未读 N 条（DEMO）」 | 保留并联动（DEMO 数据）；实际旧联动/跳转待验证 | 覆盖（入口/角标） | `PARTIAL`（存在性 VERIFIED；联动 `UNVERIFIED`） |
| `F-13` | 权限标识为空；管理员可见；其他角色未验证 | 权限/可见性 | Sidebar 入口与页面保留；`data-perm=""` 元数据；不做隐藏/禁用；无权限声明 | 不隐藏入口；其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED`（空权限）；其他角色 `UNVERIFIED` |
| `F-14` | 未观察 Loading/Empty/Error/No-result | 状态展示（设计机会） | `.skeleton-table`（加载）、`.empty-state`（无 DEMO 数据）、`.empty-state.no-result`（筛选无匹配 + 重置筛选）、`.state-error` + 重试示例（不调用 API） | 按需切换；不伪造数据；不调用真实 API；DEMO 标识 | 设计补充（PROPOSED，非旧系统缺陷） | 覆盖（设计补充） | 旧 `UNVERIFIED`；新 UI `PROPOSED` |
| `F-15` | 顶部多页签栏（可见「我的消息」标签）；手风琴侧栏 | 全局 Shell/多页签 | 依 owner D-02 移除顶部多页签；Sidebar 当前态 + 面包屑 + 返回；侧栏 46 页真实 IA（见 `dashboard-index.md` §9.4.1） | 点击「我的消息」导航高亮 + 面包屑「消息中心 / 我的消息」；无顶部页签 | 优化（D-02 已确认移除多页签） | 覆盖 | `VERIFIED`（旧观察）；新 UI `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注（DEMO/PROPOSED/VERIFIED） | 备注 |
|---|---|---|---|---|---|
| 默认态 | 1440×1000 | `screenshots/r5-batch1/message-1440x1000.png` | `#view-message-real` | `PROPOSED` / `DEMO` | 23 条中性 DEMO 消息，10 条/页 |
| 桌面/移动 | 1024×900 / 390×844 | `screenshots/r5-batch1/message-1024x900.png`、`screenshots/r5-batch1/message-390x844.png` | `#view-message-real` | `PROPOSED` / `DEMO` | 表格仅容器内横向滚动，页面无横向溢出 |
| 确认 Modal / No-result | 1440×1000 | `screenshots/r5-batch1/message-confirm-modal-1440x1000.png`、`screenshots/r5-batch1/message-no-result-1440x1000.png` | `#confirm-modal` / `[data-r5-no-result]` | `PROPOSED` / `DEMO` | 仅本地状态与静态 Toast；Loading/Error 交互测试验证见 §9.7 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果（PASS/FAIL） | 测试工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 筛选：消息类型/阅读状态 + 查询 + 重置；结果计数与分页刷新；无匹配 No-result + 重置 | 1440/1024/390 | 筛选结果/计数正确；查询/重置文案（D-01）；No-result 可恢复 | 查询/重置/No-result/Loading/Error/Retry 已验证，筛选回第 1 页 | `PASS` | Playwright + Edge / 2026-12-22 | 无 API/真实写入 |
| `T-02` | 全部已读：点击 → 确认 Modal → 确认/取消；未读计数与 Header 角标更新；无未读禁用；Esc/遮罩/焦点返回 | 1440/1024/390 | 仅本地 DEMO 状态更新 + Toast；无 API/真实写入；焦点陷阱/返回正确 | 确认后未读 16→0、Header 角标同步、按钮禁用、Toast 显示；确认弹窗默认焦点在「取消」（`data-autofocus`），Tab 焦点陷阱/Esc/遮罩/焦点返回正常；用户页重置密码确认经取消/Esc/遮罩关闭后，再打开「全部已读」仍显示正确文案与 `confirm-mark-all-read`（共享弹窗关闭即复位，2026-12-23 回归） | `PASS` | Playwright + Edge / 2026-12-23 | 取消路径与共享确认回归已覆盖 |
| `T-03` | 分页：页码/上一页/下一页/前往页；每页 10 条 DEMO；表格窄屏容器滚动；响应式 1440/1024/390 | 1440/1024/390 | 分页正确、无页面级横向溢出、无 console/pageerror、无外部请求 | 23 条/3 页、页码/上一页/下一页/前往页均正确；390 表格容器滚动；三视口无溢出/无 console 错误 | `PASS` | Playwright + Edge / 2026-12-22 | 本地 14 个资源请求（Batch 2 新增 `r5-batch2-demo.js`） |

> 2026-12-23 回归：Batch 1 套件 **195/195 PASS**（三视口；含共享确认弹窗默认焦点改为「取消」后的断言更新）；`message-confirm-modal-1440x1000.png` 已重拍以反映「取消」默认焦点与更新后的侧栏文案。

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（逐项对照 §9.2/§9.5） | `PASS` | 筛选（消息类型 4 选项/阅读状态 3 选项）、查询/重置（D-01）、5 列表格（状态/标题/类型/发送人/时间）、未读/已读标签、空发送人 `—`、分页（10/页，共 23 条 DEMO，3 页，上一页/下一页/页码/前往页）、筛选无结果与重置均实现并实测通过；消息详情/行点击（F-11）明确**未实现**并保持 `UNVERIFIED`，未创建未经证实的链接/详情入口；真实 API/写入未接入 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 筛选枚举与 R2/V2 证据一致，未新增/改名选项；未读/已读与消息类型标签保留文字+圆点+语义色（不单靠颜色）；全部已读仅更新本地内存 DEMO 状态并经确认 Modal 交互，不执行真实写入；“我的消息”权限标识为空、仅元数据不隐藏入口（D-14）；顶部无多页签（D-02）；46 页导航与旧 12 占位菜单处置一致 |
| 交互与可访问性 | `PASS` | 查询/重置/Enter；无结果 No-result 与重置恢复；`#confirm-modal` 全部已读确认：取消/Esc/遮罩/焦点陷阱/焦点返回/确认后本地 DEMO 更新、未读计数、Header 角标同步、Toast、无未读时禁用；无 localStorage/sessionStorage 写入；无行详情点击；键盘 Tab/focus-visible、reduced-motion 实测通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出，390 宽度下表格仅在 `.table-scroll` 容器内横向滚动；Logo 170×24；本地 13 个 `file://` 资源（文档、6 CSS、5 JS、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 1 与既有 tokens/组件实现；`message-1440x1000.png`、`message-1024x900.png`、`message-390x844.png`、`message-confirm-modal-1440x1000.png`、`message-no-result-1440x1000.png` 已更新且均为 DEMO 数据；设计基础 foundation 与 design-demo 独立可访问且标识清晰 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实敏感业务数据值；`r5-batch1-demo.js` 为 IIFE 冻结、全部 DEMO 消息 `demo:true` 且中性（无真实标题/账号/单号）；无外部请求/真实写入；无 localStorage/sessionStorage/cookie 写入；确认 Modal 与 Toast 仅本地静态演示 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 独立 QA 首轮 247 项（246 通过、1 阻断：系统管理菜单排序，影响共享导航，根因 `prototype/app.js:1942-1945`）；Prototyper 修复后独立复核 worker 127/127 通过；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23 |
| 缺陷与复验记录 | `QA-01 已修复并复验通过`（共享导航缺陷，本页无其他缺陷） | 系统管理菜单曾把“文件管理/编码规则”渲染在“日志管理”之前；修复为 `prototype/app.js` 的 `r5SortedGroupEntries`/`r5RenderNavigation` 按 `order` 合并 `items`/`subGroups`；三视口实测 DOM 顺序与 `MENU_TREE.md` 一致；复核 127/127 PASS（含消息筛选/分页/全部已读确认） |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED` | `FUNCTION_INVENTORY.md` §1、§3c（我的消息）；截图 `message.png`、`raw/v2/opts-message.txt` |
| 原页面功能清单 | `VERIFIED`（结构/选项）；交互项 `UNVERIFIED` | 见 §9.2 |
| 新 UI 设计方案 | `PROPOSED`（设计交付） | R4 基线 owner 确认 2026-12-22；R5 Batch 1 已按设计实现为本地静态原型 |
| 原型实现 | `PROTOTYPED`（静态本地原型，DEMO 数据） | `prototype/data/r5-batch1-demo.js`、`app.js` R5 消息模块与 `styles/r5.css`；QA 验收 PASS |
| QA 验收 | `QA_PASSED`（PASS，2026-12-23） | 首轮独立 247 项（246 通过/1 阻断）+ 修复后独立复核 127/127 通过；详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 页面当真实业务 `VERIFIED`；消息详情/旧系统交互/真实权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / 日期 | `TBD` | 待 PM 审核（QA 侧已独立 PASS，待 PM 本地提交） |
| Owner 确认 / 日期（涉及设计基线/差异时） | R4 基线：2026-12-22 已确认；本页设计交付：`TBD` | R5 实现与验收前由 PM/QA 推进 |

> 完成门槛：§9.1–§9.8 完成且 QA 独立 PASS、原功能无未经批准遗漏、设计差异获确认后，才可在页面记录中标记为 `QA_PASSED/DONE`；本页原系统证据已 VERIFIED，但新 UI 在设计交付阶段保持 `PROPOSED/DESIGNED`，DEMO 数据不等同真实业务数据。