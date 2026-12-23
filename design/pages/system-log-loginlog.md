# 页面级交付记录 · `system-log-loginlog`（系统管理 / 日志管理 / 登录日志）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 3（树形/日志/文件/宽表特殊批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `system-log-loginlog` / 登录日志 |
| 所属模块 / 原菜单 | 系统管理 / 系统管理 > 日志管理 > 登录日志（二级目录，D-13） |
| 原路由 / 组件 / 权限标识 | `/system/log/loginlog` · `system/loginlog/index` · `system:logininfor:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「系统管理 > 日志管理 > 登录日志」→ `data-view="system-log-loginlog"` / `#view-system-log-loginlog` / `data-page-key="system-log-loginlog"`；导航 leaf id `system-log-loginlog` 的 `data-view-target` 由 `real-placeholder` 映射为 `system-log-loginlog`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准只读列表页（2 字段筛选 + 危险批量动作「清空」+ **9 列** + 分页 共 1465 条/147 页、无每页条数选择）；**无操作列/无详情入口**（证据 9 列不含操作）；无新增/无编辑/无更多 |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统筛选 2 字段（账号/状态 成功·失败）、按钮 搜索/重置/清空、9 列、状态标签 成功/失败、消息列、分页 共 1465 条 `VERIFIED`；清空确认/结果、查询/分页交互、登录时间列被裁切（可见性缺陷）、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 系统管理表·登录日志行、§3c 状态选项；`raw/pages/system-loginlog-ex.txt`、`raw/v2/opts-system-loginlog.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/system-loginlog.png`（列表，10 行；**1440 下第 9 列「登录时间」完全超出右边缘不可见**，可见 8 列到「消息」为止）；截图含真实账号/IP/登录记录，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「登录日志」；面包屑「系统管理>日志管理>登录日志」（**三级**，D-13）；筛选卡单行：账号[input ph=登录账号]、状态[select ph=请选择；选项 成功/失败] + 「搜索」「重置」+ **「清空」危险按钮（红色描边 + 垃圾桶图标，筛选卡最右）**；表格 **9 列**：ID、账号、IP、登录地点、浏览器、操作系统、状态、消息、登录时间（**无「操作」列/无详情入口**）；首屏 10 行；登录地点列在截图中多为空白（部分为空）；浏览器列值 Edge / curl / Chrome；操作系统列值 Windows 10/11 / Unknown；状态列 Tag：成功（绿描边）；消息列「登录成功」；**登录时间列在 1440 不可见**；分页「共 1465 条 1 2 3 4 5 6 … 147 前往 页」（省略号页码，**无每页条数选择**）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 证据差异与限制 | 未采集到失败行状态 Tag 的颜色/文案（§3c 仅证实选项文本 成功/失败）；**登录时间列在 1440 被裁切不可见**；登录地点为空的原因未采集；**清空点击后的确认方式/规则/结果未采集（`UNVERIFIED`）**；无详情/无行内操作（清单 allbtns 仅 搜索/重置/清空）；查询/分页/重置交互、Loading/Empty/Error、其他角色权限未采集（`UNVERIFIED`）；不抄录真实账号/IP/登录记录 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 系统管理 > 日志管理 > 登录日志；`/system/log/loginlog`；`system:logininfor:list` | Sidebar（二级目录） | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/三级面包屑 | 标题「登录日志」；面包屑「系统管理>日志管理>登录日志」 | 页面加载 | `system-loginlog.png` | `VERIFIED` |
| `F-03` | 筛选：账号 | 文本输入，ph=登录账号 | 筛选卡 | `system-loginlog-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：状态 | 下拉 ph=请选择；选项 成功/失败 | 筛选卡 | `opts-system-loginlog.txt` | `VERIFIED` 选项 |
| `F-05` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `system-loginlog.png` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-06` | 清空（危险批量动作） | 筛选卡最右「清空」红色描边按钮 + 垃圾桶图标；点击后确认方式/规则/结果未采集 | 筛选卡 | `system-loginlog.png`；`FUNCTION_INVENTORY.md` | 入口 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-07` | 表格列 | 9 列：ID、账号、IP、登录地点、浏览器、操作系统、状态、消息、登录时间 | 主内容区 | `system-loginlog-ex.txt` | `VERIFIED` 列清单 / 登录时间列裁切 |
| `F-08` | 状态标签 | 状态列 Tag：成功（绿描边，已观察）；失败 Tag 颜色未观察（选项 成功/失败 已采集） | 状态列 | `system-loginlog.png`；§3c | 成功 `VERIFIED` / 失败颜色 `UNVERIFIED`（按 D-10 候选 danger） |
| `F-09` | 消息列 | 消息列文本（已观察「登录成功」） | 消息列 | `system-loginlog.png` | `VERIFIED`（已观察） |
| `F-10` | 无详情/无行内操作 | 9 列不含操作列；清单无详情/编辑/删除入口 | — | `system-loginlog-ex.txt`；`system-loginlog.png` | `VERIFIED`（无操作列；不添加） |
| `F-11` | 分页 | 共 1465 条、147 页（省略号页码）、上一页/下一页、前往页；无每页条数选择 | 表格底部 | `system-loginlog.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-12` | 权限/可见性 | `system:logininfor:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-13` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-14` | 全局 Shell | 顶部多页签「登录日志」；手风琴侧栏 | 全局框架 | `system-loginlog.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 9 列表格在 1440 下第 9 列「登录时间」完全超出右边缘不可见，无可见横向滚动提示；时间字段是登录日志核心检索信息却不可见 | 高 | `system-loginlog.png`（可见 8 列 vs DOM 9 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；保证 9 列全部可达（无操作列故无需 sticky 操作列），390 下仅容器滚动 |
| `UX-02` | 登录地点/消息列 | 登录地点列截图多为空白；消息列全部为「登录成功」；两列占用宽度但对区分记录信息量低 | 低 | `system-loginlog.png` | 保留两列（证据不删列）；空值显示 `-` + `title`；超长截断 + `title` |
| `UX-03` | 清空按钮 | 「清空」为危险批量操作，红色描边紧邻「搜索/重置」且无确认证据，易误触；真实清空规则/权限未知 | 中 | `system-loginlog.png`；§7 | 保留入口与图标/红色语义；点击 → `#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」，标题/说明含「演示 + 未采集 UNVERIFIED」）；确认仅 Toast 示例，不执行真实清空/不改数据 |
| `UX-04` | IP/浏览器/操作系统列 | IP 含 IPv4/IPv6 长串；浏览器/操作系统为自由文本（Edge/Chrome/curl、Windows 10/11/Unknown）；类型与标签缺失 | 低 | `system-loginlog.png` | IP 等宽不换行 + `title`；浏览器/操作系统弹性截断；状态 Tag 文字+颜色双通道（失败按 D-10 danger 候选） |
| `UX-05` | 大数据量分页 | 1465 条 / 147 页，页码省略号（1..6 …147）+ 前往页，无每页条数选择 | 低 | `system-loginlog.png` | 保留分页结构与省略号/前往页；DEMO 12 条→2 页；不加每页条数下拉（按证据） |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（`prototype/pages/r5-list-engine.js`、`data-r5a-*`、`storeKey:'r5-batch3'`），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="system-log-loginlog" id="view-system-log-loginlog" data-page-key="system-log-loginlog" data-demo-view="true" hidden>`；面包屑「系统管理 / 日志管理 / 登录日志」（三级，D-13）；`data-perm="system:logininfor:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `SYSTEM · LOGIN LOGS`、H1「登录日志」、说明「账号登录审计日志查询（本地静态原型，全部为 DEMO 演示数据；日志为追加型，不提供新增/编辑入口）」、`DEMO 演示数据` 徽标；无新建主按钮。
- 顺序：筛选卡（账号/状态 + 查询/重置 + 右侧「清空」危险按钮）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（固定 10 条/页，**无每页条数下拉**）。**无操作列/无详情/无编辑/无更多**。
### 9.4.2 筛选、清空与表格（9 列）
- 筛选：`[name="account"]` input（label「账号」，ph=登录账号）、`[name="status"]` select（全部/成功/失败；选项 §3c 原样，首项显式「全部」）；查询/重置回第 1 页；Enter 提交。
- **清空**（`bulkActions`，筛选卡最右）：`button.btn-danger-outline[data-r5a-action="clear-loginlog"]`（垃圾桶图标 `aria-hidden` + 文案「清空」）；点击 → `#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）：标题「清空登录日志（演示）」、描述「将清空全部登录日志。真实清空规则、权限与结果未采集（UNVERIFIED）；本原型仅保留入口演示，不执行真实清空、不修改本地 DEMO 数据。」、确认按钮 danger「确认清空（演示）」；确认后仅 Toast「示例反馈：清空为静态演示（不执行真实清空）」，**DEMO 数据行数不变**；取消/Esc/遮罩不改数据。
- 9 列全保留、顺序不变（**无操作列**）：ID（muted 等宽）、账号（mono）、IP（等宽 mono 不换行 + `title`，IPv4/IPv6）、登录地点（弹性截断 + `title`，空值 `-`）、浏览器（文本）、操作系统（文本）、状态（成功 `.tag-success` / 失败 `.tag-danger`；失败 Tag 颜色未观察，按 D-10 候选）、消息（弹性截断 + `title`）、登录时间（等宽 `YYYY-MM-DD HH:mm:ss`）。
- DEMO：12 条中性记录（`demo_user_01…12`；IP `192.0.2.10`/`192.0.2.11`/`2001:db8::10`（文档保留网段）；登录地点 `示例地点 01` 或 `-`；浏览器 Edge/Chrome/curl；操作系统 Windows 11/Windows 10/Unknown；状态 成功×9/失败×3；消息 `登录成功` / `示例消息：账号或密码错误（DEMO）`；登录时间示例）；10 条/页 → 2 页（原页 1465 条 147 页，DEMO 扩充仅用于演示分页与 9 列滚动）；分页「共 N 条（DEMO）」+ 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch3/system-log-loginlog-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH3_DEMO['system-log-loginlog']）
window.SRM_R5_BATCH3_DEMO = window.SRM_R5_BATCH3_DEMO || {};
window.SRM_R5_BATCH3_DEMO['system-log-loginlog'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { status: [{ value: '', label: '全部' }, { value: 'success', label: '成功' }, { value: 'fail', label: '失败' }] },
  rows: [ { id: 1, account: 'demo_user_01', ip: '192.0.2.10', location: '示例地点 01', browser: 'Edge', os: 'Windows 11', status: 'success', statusLabel: '成功', message: '登录成功', loginTime: '2026-12-21 09:00:00（示例）', demo: true } /* …02–12；成功×9/失败×3 */ ],
  form: {}, detail: null, moreMenu: null
});
```
### 9.4.4 共享引擎复用与最小扩展（供 Prototyper lead）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（7 个 canonical pageKey）；每页 worker 只写 `prototype/pages/system-log-loginlog.js` 与 `prototype/data/r5-batch3/system-log-loginlog-demo.js`。
- **最小引擎扩展**：`①` `getData` 支持 `storeKey:'r5-batch3'`（先查 `window.SRM_R5_BATCH3_DEMO` 再回退 2B/2A）；`②` 复用（与 system-log-operlog 同一扩展）**危险批量动作** `bulkActions:[{key:'clear', label:'清空', tone:'danger', icon:'i-trash', confirm:{...}, demoToast}]`（筛选卡右侧红色描边按钮 + `#r5a-confirm-modal` alertdialog，默认焦点取消，确认仅 Toast 不改数据）；其余沿用：2 字段筛选、9 列（**无 `actions` 列**即不渲染操作列）、`tagMaps`/`statusMap`、`pagination:{pageSize:10, pageSizes:null}`、`rowActions:[]`、`moreMenu:null`、`create:null`、`detail:null`。
- **本页 hooks**：根 `[data-r5a-page="system-log-loginlog"]`；筛选 `form[data-r5a-filter="system-log-loginlog"]`（`name="account"|"status"`；`[data-r5a-action="query"|"reset"]`）；清空 `[data-r5a-action="clear-loginlog"]`；计数 `[data-r5a-count="system-log-loginlog"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="system-log-loginlog"]`/`[data-r5a-tbody="system-log-loginlog"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="system-log-loginlog"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`，无 page-size）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；确认 `#r5a-confirm-modal`；**无 row-action 节点/无详情 dialog/无 drawer/more/create**。配置：`pageKey:'system-log-loginlog', prefix:'loginlog', breadcrumb:['系统管理','日志管理','登录日志'], perm:'system:logininfor:list', filter, columns[9], statusMap, tagMaps:null, pagination:{pageSize:10, pageSizes:null}, rowActions:[], moreMenu:null, create:null, detail:null, bulkActions:[{key:'clear',...}], demoDataKey:'system-log-loginlog'`。
### 9.4.5 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 9 列全部可达（容器滚动 + 阴影提示，`tableMinWidth` ~1120）；1024×900 容器横向滚动；390×844 筛选单列、清空按钮与查询/重置换行对齐、表格仅 `.table-scroll` 容器横向滚动、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+颜色、清空按钮 `aria-label="清空登录日志（演示）"`、确认弹窗 `role="alertdialog"` + 默认焦点取消、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 脚注「字段结构已采集（VERIFIED）；交互未验证（UNVERIFIED）」；账号/IP/地点/时间全为中性 DEMO（IP 用文档保留网段 `192.0.2.x`/`2001:db8::`，不使用真实账号）。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.6 未验证 / 待确认（本页）
- `UNVERIFIED`：清空确认方式/规则/权限/结果；失败状态 Tag 颜色；登录地点为空的原因；查询/分页/重置结果；Loading/Empty/No-result/Error 旧表现；分页省略号与「第 147 页」跳转；其他角色权限；真实登录日志数据。待 owner 确认（不阻塞）：清空为确认 + 仅 Toast（不改 DEMO 数据）；9 列无操作列（按证据，不添加详情）；失败 Tag 采用 D-10 danger 候选色；DEMO 12 条（2 页）；IP 使用文档保留网段。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 系统管理 > 日志管理 > 登录日志；`/system/log/loginlog`；`system:logininfor:list` | 页面入口/路由/权限 | Sidebar 二级目录真实菜单项 → `#view-system-log-loginlog`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留（D-13 二级目录） | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「登录日志」；面包屑「系统管理>日志管理>登录日志」 | 标题/三级面包屑 | `.page-head` H1 + 面包屑「系统管理 / 日志管理 / 登录日志」+ DEMO 徽标 | 视图切换同步 | 保留三级面包屑（D-13） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：账号 input（ph=登录账号） | 关键字筛选 | `input[name="account"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：状态下拉（成功/失败） | 枚举筛选 | `select[name="status"]`（全部/成功/失败） | 查询联动；重置回「全部」 | 保留选项 + 显式「全部」 | 覆盖 | `VERIFIED` |
| `F-05` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-06` | 「清空」（危险按钮 + 垃圾桶图标） | 清空日志（未采集，写入/破坏性） | `[data-r5a-action="clear-loginlog"]` → `#r5a-confirm-modal`（alertdialog，默认焦点取消） | 确认仅 Toast「清空为静态演示（不执行真实清空）」，数据不变 | 保留入口/图标/危险语义 + 二次确认安全占位（UX-03） | 覆盖（安全占位） | 入口 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-07` | 表格 9 列 | 列表展示 | `.data-table[data-r5a-table="system-log-loginlog"]` 9 列 + 容器滚动 | 12 条 DEMO 渲染；9 列可达 | 保留列/顺序；修复登录时间不可见（UX-01）；不添加操作列 | 覆盖 9/9 | `VERIFIED` 列清单 |
| `F-08` | 状态 Tag 成功（失败未观察） | 状态展示 | 成功 `.tag-success` / 失败 `.tag-danger` | 按 DEMO 渲染 | 保留成功绿；失败用 D-10 danger 候选 | 覆盖 | 成功 `VERIFIED` / 失败颜色 `UNVERIFIED` |
| `F-09` | 消息列「登录成功」 | 消息展示 | 文本列（截断 + `title`，空 `-`） | 按 DEMO 渲染 | 保留列 | 覆盖 | `VERIFIED` |
| `F-10` | 无详情/无行内操作 | — | 不渲染操作列/行操作/详情 Drawer | — | 保留「无操作列」原样，不添加未采集入口 | 覆盖（无遗漏） | `VERIFIED` |
| `F-11` | 分页（共 1465 条/147 页/省略号/无条数选择/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；无每页条数下拉） | 本地分页；筛选回页 1 | 保留结构（省略号/前往页；不加条数下拉，UX-05） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-12` | 权限 `system:logininfor:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-13` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-14` | 顶部多页签「登录日志」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 三级面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch3/system-log-loginlog-1440x1000.png` | `#view-system-log-loginlog` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch3/system-log-loginlog-390x844.png` | `#view-system-log-loginlog` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch3/system-log-loginlog-clear-confirm-1440x1000.png` | `#view-system-log-loginlog` 弹窗/抽屉/面板/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 3 七页验收 **556/556 PASS**（1440×1000 184 项、1024×900 186 项、390×844 186 项；窄屏多 2 项左树折叠入口断言）；同轮回归 **303/303 PASS**（每视口 101 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + 消息页确认 + foundation/design-demo + 剩余真实占位）。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗或 Drawer/校验/焦点/行操作/更多菜单/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 三级面包屑；2 字段筛选（账号/状态）+ 清空；9 列（含登录时间）**无操作列/无详情/无编辑/无更多**；状态 Tag 成功 success/失败 danger；12 条 2 页无每页条数；清空 → alertdialog 默认焦点取消 → 仅 Toast 不改数据；账号筛选 `demo_user_12` → 1 条。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：9 列无操作列、无详情、清空仅 Toast、状态 Tag |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 三级面包屑「系统管理 / 日志管理 / 登录日志」/H1/`data-perm="system:logininfor:list"`；筛选 账号/状态（全部/成功/失败）+ 查询/重置/Enter + 危险动作「清空」；9 列（ID/账号/IP/登录地点/浏览器/操作系统/状态/消息/登录时间）全部可达；**无操作列/无详情/无编辑/无更多/无新增**；状态 Tag（成功/失败）文案 + 语义色；分页 共 1465 条/147 页（DEMO 12 条、10 条/页、2 页）、无每页条数下拉；「清空」→ `#r5a-confirm-modal` 默认焦点「取消」→ 仅 Toast、DEMO 数据/行数不变；Loading/Empty/Error+Retry 正常 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；状态 Tag 文案 + 语义色不单靠颜色；清空仅确认 + Toast 不写数据；未验证项保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result、分页/页码/前往页/`aria-current`；清空确认默认焦点「取消」/关闭复位；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位，与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；9 列宽表仅在容器内滚动（登录时间列可达）；Logo 170×24；本地 64 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 3 设计；本页 §9.6 截图 `r5-batch3/system-log-loginlog-*.png` 全部存在且为 DEMO 数据；本轮修复无视觉变化，未重拍 28 张 r5-batch3 截图；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/真实账号/人员/电话/邮箱/真实 IP；日志 IP 仅用 `192.0.2.x` 文档示例段；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/API；无真实写入/清空 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 78/78 通过（三视口）；Batch 3 首轮独立 QA 709 项：700 通过 / 9 失败（2 项缺陷均不在本页），修复后独立复验 709/709 通过 + 专项修复探针 36/36；回归 Batch 2A 1236/1242、2B 1364/1370、2.1 286/292（18 项失败均为脚本过期统计基线：资源数 64、剩余真实占位 20；页面级断言全通过）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 本页首轮与复验均通过；无未关闭缺陷 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表结构/9 列/分页；交互 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/system-log-loginlog.js` + `prototype/data/r5-batch3/system-log-loginlog-demo.js` + 共享 `r5-list-engine.js`（E1–E9 扩展）/ `r5-batch3.css`；自测 556/556 PASS（见 §9.7）；独立 QA 首轮 709 项（700 通过/9 失败，2 项缺陷）→ 修复后独立复验 709/709 通过（本页 78/78）、专项修复探针 36/36，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；清空确认/结果、查询/分页交互、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
