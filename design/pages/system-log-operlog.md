# 页面级交付记录 · `system-log-operlog`（系统管理 / 日志管理 / 操作日志）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 3（树形/日志/文件/宽表特殊批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `system-log-operlog` / 操作日志 |
| 所属模块 / 原菜单 | 系统管理 / 系统管理 > 日志管理 > 操作日志（二级目录，D-13） |
| 原路由 / 组件 / 权限标识 | `/system/log/operlog` · `system/operlog/index` · `system:operlog:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「系统管理 > 日志管理 > 操作日志」→ `data-view="system-log-operlog"` / `#view-system-log-operlog` / `data-page-key="system-log-operlog"`；导航 leaf id `system-log-operlog` 的 `data-view-target` 由 `real-placeholder` 映射为 `system-log-operlog`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准只读列表页（3 字段筛选 + 危险批量动作「清空」+ 10 列 + 分页 共 1085 条/109 页、无每页条数选择）+ 行内「详情」→ 只读详情 dialog（12 字段，无编辑/无写入）；无新增/无编辑/无更多 |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统筛选 3 字段（模块/操作人/状态 成功·失败）、按钮 搜索/重置/清空、10 列、业务类型与状态标签、行内详情只读 dialog 12 字段、分页 共 1085 条 `VERIFIED`；清空确认/结果、详情 loading/长文本滚动、查询/分页交互、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 系统管理表·操作日志行、§2 详情「操作日志详情（dialog）」、§3c 状态选项；`raw/pages/system-operlog-ex.txt`、`raw/v2/detail-system-operlog.txt`、`raw/v2/opts-system-operlog.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/system-operlog.png`（列表，10 行；**1440 下「时间」列被裁切仅露 `2026-`，第 10 列「操作」完全超出右边缘不可见**）、`screenshots/detail-system-operlog.png`（操作日志详情 dialog，约 720px，只读两列键值 + 全行字段，无底部按钮仅 X）；截图含真实模块名/类名/URL/操作人/IP/参数，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「操作日志」；面包屑「系统管理>日志管理>操作日志」（**三级**，D-13）；筛选卡单行：模块[input ph=操作模块]、操作人[input ph=操作人]、状态[select ph=请选择；选项 成功/失败] + 「搜索」「重置」+ **「清空」危险按钮（红色描边 + 垃圾桶图标，位于筛选卡最右）**；表格 10 列：ID、操作模块、业务类型、请求方式、方法、操作人、IP、状态、时间、操作；首屏 10 行；业务类型 Tag：新增（绿）/ 修改（蓝）/ 删除（红）；请求方式文本 `POST`/`DELETE`；方法列为长类名字符串截断（无法在列表读全）；IP 文本（本机回环 IPv4 形态）；状态 Tag：失败（红描边）/ 成功（绿）；时间列被右边缘裁切不可读全；**操作列（详情入口）完全不可见**；分页「共 1085 条 1 2 3 4 5 6 … 109 前往 页」（省略号页码，**无每页条数选择**）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 只读详情 dialog「操作日志详情」 | 由行内「详情」打开：标题「操作日志详情」+ 关闭 X，**无底部按钮**；只读两列键值布局（部分字段整行）：模块、业务类型（Tag）、方法（整行，完整长类名）、请求方式、操作人、IP、URL（整行）、状态（Tag）、时间、请求参数（整行，JSON 文本）、返回结果（整行）、错误信息（整行）；无输入框/无编辑控件；`raw/v2/detail-system-operlog.txt` 证实 12 字段（`VERIFIED` 结构） |
| 证据差异与限制 | `raw/pages/system-operlog-ex.txt` 记录 rows=0/「暂无数据」/「共 0 条」，与 `FUNCTION_INVENTORY.md` 最终记录（10 行/共 1085 条/109 页/标签 新增·失败·修改·删除·成功）不一致，以最终记录为准（raw 为加载时刻快照）；raw filters 末项 `"[]"` 为残留，按 3 个有效筛选处理；`raw` btns 含 清空；**清空点击后的确认方式/规则/结果未采集（`UNVERIFIED`）**；详情 dialog 长文本是否滚动未采集；查询/分页交互、详情 loading、其他角色权限未采集；不抄录真实日志数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 系统管理 > 日志管理 > 操作日志；`/system/log/operlog`；`system:operlog:list` | Sidebar（二级目录） | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/三级面包屑 | 标题「操作日志」；面包屑「系统管理>日志管理>操作日志」 | 页面加载 | `system-operlog.png` | `VERIFIED` |
| `F-03` | 筛选：模块 | 文本输入，ph=操作模块 | 筛选卡 | `system-operlog-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：操作人 | 文本输入，ph=操作人 | 筛选卡 | `system-operlog-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：状态 | 下拉 ph=请选择；选项 成功/失败 | 筛选卡 | `opts-system-operlog.txt` | `VERIFIED` 选项 |
| `F-06` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `system-operlog.png` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-07` | 清空（危险批量动作） | 筛选卡最右「清空」红色描边按钮 + 垃圾桶图标；点击后确认方式/规则/结果未采集 | 筛选卡 | `system-operlog.png`；`FUNCTION_INVENTORY.md` | 入口 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-08` | 表格列 | 10 列：ID、操作模块、业务类型、请求方式、方法、操作人、IP、状态、时间、操作 | 主内容区 | `system-operlog-ex.txt` | `VERIFIED` 列清单 / 时间列裁切、操作列不可见 |
| `F-09` | 业务类型标签 | 业务类型列 Tag：新增（绿）/ 修改（蓝）/ 删除（红） | 业务类型列 | `system-operlog.png` | `VERIFIED`（已观察） |
| `F-10` | 状态标签 | 状态列 Tag：成功（绿）/ 失败（红） | 状态列 | `system-operlog.png` | `VERIFIED`（已观察） |
| `F-11` | 详情入口 + 只读 dialog | 行内「详情」→ dialog「操作日志详情」12 字段（两列/整行混排，只读，无编辑/无底部按钮） | 操作列（截图不可见） | `detail-system-operlog.png`；§2 | `VERIFIED` 结构 |
| `F-12` | 分页 | 共 1085 条、109 页（省略号页码）、上一页/下一页、前往页；无每页条数选择 | 表格底部 | `system-operlog.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-13` | 权限/可见性 | `system:operlog:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-15` | 全局 Shell | 顶部多页签「操作日志」；手风琴侧栏 | 全局框架 | `system-operlog.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表/操作列 | 10 列表格在 1440 下「时间」列被右边缘裁切（仅露 `2026-`），第 10 列「操作」（详情入口）完全不可见，无可见横向滚动提示 | 高 | `system-operlog.png`（可见列 vs DOM 10 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 10 列全部可达（含详情入口），390 下仅容器滚动 |
| `UX-02` | 方法列 | 方法列为长类名字符串，在列表中被截断（`com...`）且无 tooltip 证据，无法在列表读全 | 中 | `system-operlog.png` | 列表等宽截断 + `title`；详情 dialog 整行展示完整方法名（`word-break: break-all`） |
| `UX-03` | 清空按钮 | 「清空」为危险批量操作，红色描边紧邻「搜索/重置」且无确认证据，易误触；真实清空规则/权限未知 | 中 | `system-operlog.png`；§7 | 保留入口与图标/红色语义；点击 → `#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」，标题/说明含「演示 + 未采集 UNVERIFIED」）；确认仅 Toast 示例，不执行真实清空/不改数据 |
| `UX-04` | 标签颜色语义 | 业务类型（新增绿/修改蓝/删除红）与状态（成功绿/失败红）同行多色，红/绿同时承载不同语义，颜色相近易混 | 低 | `system-operlog.png` | 保留 Tag 文案与 D-10 语义色：文字+颜色双通道；列头/标签语义清晰（业务类型 vs 状态） |
| `UX-05` | 大数据量分页 | 1085 条 / 109 页，页码用省略号（1..6 …109）+ 前往页，无每页条数选择 | 低 | `system-operlog.png` | 保留分页结构与省略号/前往页（引擎已有）；DEMO 12 条→2 页；不新增每页条数下拉（按证据） |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（`prototype/pages/r5-list-engine.js`、`data-r5a-*`、`storeKey:'r5-batch3'`），所需最小扩展见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="system-log-operlog" id="view-system-log-operlog" data-page-key="system-log-operlog" data-demo-view="true" hidden>`；面包屑「系统管理 / 日志管理 / 操作日志」（三级，D-13）；`data-perm="system:operlog:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `SYSTEM · OPERATION LOGS`、H1「操作日志」、说明「操作审计日志查询与只读详情（本地静态原型，全部为 DEMO 演示数据；日志为追加型，不提供新增/编辑入口）」、`DEMO 演示数据` 徽标；无新建主按钮。
- 顺序：筛选卡（模块/操作人/状态 + 查询/重置 + 右侧「清空」危险按钮）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（固定 10 条/页，**无每页条数下拉**）。无新增/编辑/更多；「详情」→ 只读详情 dialog。
### 9.4.2 筛选、清空与表格（10 列）
- 筛选：`[name="moduleName"]` input（label「模块」，ph=操作模块）、`[name="operator"]` input（label「操作人」，ph=操作人）、`[name="status"]` select（全部/成功/失败；选项 §3c 原样，首项显式「全部」）；查询/重置回第 1 页；Enter 提交。
- **清空**（`bulkActions`，筛选卡最右）：`button.btn-danger-outline[data-r5a-action="clear-operlog"]`（垃圾桶图标 `aria-hidden` + 文案「清空」）；点击 → `#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）：标题「清空操作日志（演示）」、描述「将清空全部操作日志。真实清空规则、权限与结果未采集（UNVERIFIED）；本原型仅保留入口演示，不执行真实清空、不修改本地 DEMO 数据。」、确认按钮 danger「确认清空（演示）」；确认后仅 Toast「示例反馈：清空为静态演示（不执行真实清空）」，**DEMO 数据行数不变**；取消/Esc/遮罩不改数据。
- 10 列全保留、顺序不变：ID（muted 等宽）、操作模块（弹性截断 + `title`）、业务类型（Tag：新增 `.tag-success` / 修改 `.tag-info` / 删除 `.tag-danger`；未知值 neutral）、请求方式（等宽 mono）、方法（等宽 mono 截断 + `title`）、操作人、IP（等宽 mono）、状态（成功 `.tag-success` / 失败 `.tag-danger`）、时间（等宽 `YYYY-MM-DD HH:mm:ss`）、操作（`.is-actions` 右对齐，sticky right 候选，`详情` `.link-btn`）。
- DEMO：12 条中性记录（ID 1–12；`示例模块 01…12`；业务类型 新增×4/修改×4/删除×4；请求方式 POST×8/DELETE×4；方法 `demo.example.DemoController.action01…12`；操作人 `示例操作员 01…`；IP `192.0.2.10`/`192.0.2.11`（文档保留网段）；状态 成功×8/失败×4；时间示例；URL `/demo/resource/01…`；请求参数 `["demo",{"id":1}]`；返回结果 `{"code":0}（示例）` 或 `-`；错误信息 `-` 或 `示例错误：当前状态不允许该操作（DEMO）`）；10 条/页 → 2 页（原页 1085 条 109 页，DEMO 扩充仅用于演示分页与 10 列滚动）；分页「共 N 条（DEMO）」+ 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 只读详情 dialog「操作日志详情」
- `#operlog-detail-dialog.modal[role="dialog"][aria-modal="true"][aria-labelledby="operlog-detail-title"][hidden]`，宽 `min(760px,100%)`，body 内滚动；触发 `[data-r5a-row-action="detail"]`；标题「操作日志详情」+ 关闭 X；**无底部按钮、无输入框/无编辑控件**（对齐 §2 截图）。
- 12 字段只读键值布局（顺序对齐 §2）：模块；业务类型（Tag）；方法（整行，等宽 `word-break: break-all` 完整展示）；请求方式；操作人；IP；URL（整行，等宽）；状态（Tag）；时间；请求参数（整行，等宽 `pre-wrap`，max-height 约 140px 内滚动候选）；返回结果（整行，等宽）；错误信息（整行，等宽；失败行 danger 文字候选）；空值显示 `-`。Esc/遮罩/X 关闭并焦点返回「详情」；滚动锁。
### 9.4.4 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch3/system-log-operlog-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH3_DEMO['system-log-operlog']）
window.SRM_R5_BATCH3_DEMO = window.SRM_R5_BATCH3_DEMO || {};
window.SRM_R5_BATCH3_DEMO['system-log-operlog'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { status: [{ value: '', label: '全部' }, { value: 'success', label: '成功' }, { value: 'fail', label: '失败' }] },
  rows: [ { id: 1, moduleName: '示例模块 01', bizType: 'add', bizTypeLabel: '新增', httpMethod: 'POST', method: 'demo.example.DemoController.action01', operator: '示例操作员 01', ip: '192.0.2.10', status: 'success', statusLabel: '成功', time: '2026-12-21 15:09:33（示例）', url: '/demo/resource/01', requestParams: '["demo",{"id":1}]', responseResult: '{"code":0}（示例）', errorMessage: '-', demo: true } /* …02–12；成功×8/失败×4 */ ],
  form: {}, detail: { kind: 'dialog', dialogId: 'operlog-detail-dialog', title: '操作日志详情', width: 760, fields: [ /* 12 字段，方法/URL/请求参数/返回结果/错误信息 col:'full' */ ] },
  moreMenu: null
});
```
### 9.4.5 共享引擎复用与最小扩展（供 Prototyper lead）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（7 个 canonical pageKey）；每页 worker 只写 `prototype/pages/system-log-operlog.js` 与 `prototype/data/r5-batch3/system-log-operlog-demo.js`。
- **最小引擎扩展**：`①` `getData` 支持 `storeKey:'r5-batch3'`（先查 `window.SRM_R5_BATCH3_DEMO` 再回退 2B/2A）；`②` **只读详情 dialog 容器** `detail:{container:'dialog', dialogId, title, width, fields}`（当 `detail.container==='dialog'` 时不建 Drawer，改在 `#<dialogId>` 内渲染两列只读键值网格；字段支持 `col:'full'` 整行、`type:'status'`/`'tagMap'`、等宽文本；仅 X + Esc/遮罩关闭，无底部按钮、无表单）；`③` **危险批量动作** `bulkActions:[{key:'clear', label:'清空', tone:'danger', icon:'i-trash', confirm:{title, desc, okLabel}, demoToast}]`：在筛选卡右侧渲染 `button[data-r5a-action="clear-<pageKey>"]`（红色描边 + 图标），点击复用 `#r5a-confirm-modal`（`role="alertdialog"`，默认焦点取消），确认仅 Toast、**不改 DEMO 数据**。其余沿用：3 字段筛选、`tagMaps`（bizTypeMap）、`statusMap`、10 列、`pagination:{pageSize:10, pageSizes:null}`、`rowActions:['detail']`、`moreMenu:null`。
- **本页 hooks**：根 `[data-r5a-page="system-log-operlog"]`；筛选 `form[data-r5a-filter="system-log-operlog"]`（`name="moduleName"|"operator"|"status"`；`[data-r5a-action="query"|"reset"]`）；清空 `[data-r5a-action="clear-operlog"]`；计数 `[data-r5a-count="system-log-operlog"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="system-log-operlog"]`/`[data-r5a-tbody="system-log-operlog"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="system-log-operlog"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`，无 page-size）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"][data-row-id]`；详情 `#operlog-detail-dialog[data-r5a-dialog="system-log-operlog"]`；确认 `#r5a-confirm-modal`；无 create/drawer/more。配置：`pageKey:'system-log-operlog', prefix:'operlog', breadcrumb:['系统管理','日志管理','操作日志'], perm:'system:operlog:list', filter, columns[10], tagMaps:{bizTypeMap}, statusMap, pagination:{pageSize:10, pageSizes:null}, rowActions:['detail'], moreMenu:null, create:null, bulkActions:[{key:'clear',...}], detail:{container:'dialog', dialogId:'operlog-detail-dialog', width:760, fields[12]}, demoDataKey:'system-log-operlog'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 10 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选，`tableMinWidth` ~1180）；1024×900 筛选换行 + 容器横向滚动；390×844 筛选单列、清空按钮与查询/重置换行对齐、表格仅 `.table-scroll` 容器横向滚动、详情 dialog 全宽（长字符串 `break-all`）、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+颜色、清空按钮 `aria-label="清空操作日志（演示）"`、确认弹窗 `role="alertdialog"` + 默认焦点取消、详情 dialog 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 详情脚注「DESKTOP · DEMO / 只读；字段结构已采集（VERIFIED）」；模块/方法/URL/参数/账号/IP 全为中性 DEMO（IP 用 `192.0.2.x` 文档保留网段）。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：清空确认方式/规则/权限/结果；详情 dialog 长文本滚动表现；查询/分页/重置结果；Loading/Empty/No-result/Error 旧表现；分页省略号与「第 109 页」跳转；其他角色权限；真实日志数据。待 owner 确认（不阻塞）：清空为确认 + 仅 Toast（不改 DEMO 数据）；详情 dialog 760px + 整行长字段 + 请求参数内滚动；10 列 sticky 操作列 + 容器滚动；DEMO 12 条（2 页）。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 系统管理 > 日志管理 > 操作日志；`/system/log/operlog`；`system:operlog:list` | 页面入口/路由/权限 | Sidebar 二级目录真实菜单项 → `#view-system-log-operlog`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留（D-13 二级目录） | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「操作日志」；面包屑「系统管理>日志管理>操作日志」 | 标题/三级面包屑 | `.page-head` H1 + 面包屑「系统管理 / 日志管理 / 操作日志」+ DEMO 徽标 | 视图切换同步 | 保留三级面包屑（D-13） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：模块 input（ph=操作模块） | 关键字筛选 | `input[name="moduleName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：操作人 input（ph=操作人） | 关键字筛选 | `input[name="operator"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：状态下拉（成功/失败） | 枚举筛选 | `select[name="status"]`（全部/成功/失败） | 查询联动；重置回「全部」 | 保留选项 + 显式「全部」 | 覆盖 | `VERIFIED` |
| `F-06` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-07` | 「清空」（危险按钮 + 垃圾桶图标） | 清空日志（未采集，写入/破坏性） | `[data-r5a-action="clear-operlog"]` → `#r5a-confirm-modal`（alertdialog，默认焦点取消） | 确认仅 Toast「清空为静态演示（不执行真实清空）」，数据不变 | 保留入口/图标/危险语义 + 二次确认安全占位（UX-03） | 覆盖（安全占位） | 入口 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-08` | 表格 10 列 | 列表展示 | `.data-table[data-r5a-table="system-log-operlog"]` 10 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；10 列可达 | 保留列/顺序；修复时间裁切/操作列不可见（UX-01） | 覆盖 10/10 | `VERIFIED` 列清单 |
| `F-09` | 业务类型 Tag 新增/修改/删除 | 业务类型展示 | Tag：新增 `.tag-success` / 修改 `.tag-info` / 删除 `.tag-danger` | 按 DEMO 渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-10` | 状态 Tag 成功/失败 | 状态展示 | 成功 `.tag-success` / 失败 `.tag-danger` | 按 DEMO 渲染 | 保留 + D-10 语义色（UX-04） | 覆盖 | `VERIFIED` |
| `F-11` | 行内「详情」→ dialog「操作日志详情」12 字段只读 | 只读详情 | `#operlog-detail-dialog`（760px，两列 + 整行长字段，只读无按钮） | 点击「详情」打开；Esc/遮罩/X 关闭并返回焦点 | 保留 12 字段/只读/无底部按钮；长字段全文可见（UX-02） | 覆盖 12/12 字段 | `VERIFIED` 结构 |
| `F-12` | 分页（共 1085 条/109 页/省略号/无条数选择/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；无每页条数下拉） | 本地分页；筛选回页 1 | 保留结构（省略号/前往页；不加条数下拉，UX-05） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-13` | 权限 `system:operlog:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-14` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-15` | 顶部多页签「操作日志」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 三级面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch3/system-log-operlog-1440x1000.png` | `#view-system-log-operlog` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch3/system-log-operlog-390x844.png` | `#view-system-log-operlog` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch3/system-log-operlog-detail-dialog-1440x1000.png` | `#view-system-log-operlog` 弹窗/抽屉/面板/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch3/system-log-operlog-clear-confirm-1440x1000.png` | `#view-system-log-operlog` 弹窗/抽屉/面板/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 3 七页验收 **556/556 PASS**（1440×1000 184 项、1024×900 186 项、390×844 186 项；窄屏多 2 项左树折叠入口断言）；同轮回归 **303/303 PASS**（每视口 101 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + 消息页确认 + foundation/design-demo + 剩余真实占位）。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗或 Drawer/校验/焦点/行操作/更多菜单/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 三级面包屑（系统管理 / 日志管理 / 操作日志）；3 字段筛选 + 查询/重置 + 右侧危险「清空」；10 列（业务类型 Tag 新增 success/修改 info/删除 danger、状态 成功/失败、操作列 sticky）；12 条 2 页无每页条数；行内详情 → 只读 `#operlog-detail-dialog`（760px，12 字段、5 个整行字段、无输入/无底部按钮，X/Esc/遮罩关闭并焦点返回）；清空 → `#r5a-confirm-modal` alertdialog 默认焦点取消 + danger → 仅 Toast「清空为静态演示（不执行真实清空）」，12 条数据不变。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：详情 dialog 12 字段只读无按钮、清空仅 Toast 不改数据、业务类型 Tag、10 列可达 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 三级面包屑「系统管理 / 日志管理 / 操作日志」/H1/`data-perm="system:operlog:list"`；筛选 模块/操作人/状态（全部/成功/失败）+ 查询/重置/Enter + 危险动作「清空」；10 列全部可达（时间/操作列不丢失，容器滚动 + 操作列 sticky）；业务类型 Tag（新增绿/修改蓝/删除红）与状态 Tag（成功/失败）区分；分页 共 1085 条/109 页（DEMO 12 条、10 条/页、2 页）、无每页条数下拉；行内「详情」→ 只读 `#operlog-detail-dialog` 12 字段（长字段整行/请求参数可内滚、DOM 无 input/textarea/select、无底部按钮）、X/Esc/遮罩关闭 + 焦点返回；「清空」→ `#r5a-confirm-modal` alertdialog 默认焦点「取消」→ 仅 Toast、DEMO 行数/数据不变；无新增/编辑/更多；Loading/Empty/Error+Retry 正常 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/详情字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；业务类型与状态 Tag 文案 + 语义色不单靠颜色；清空仅确认 + Toast 不写数据；未验证项保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result、分页/页码/前往页/`aria-current`；详情 dialog 焦点陷阱/Esc/遮罩/焦点返回/滚动锁；清空确认默认焦点「取消」/关闭复位；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位，与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；10 列宽表仅在容器内滚动、操作列 sticky；详情 dialog 不溢出；Logo 170×24；本地 64 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 3 设计；本页 §9.6 截图 `r5-batch3/system-log-operlog-*.png` 全部存在且为 DEMO 数据；本轮修复无视觉变化，未重拍 28 张 r5-batch3 截图；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/真实操作人/模块/人员/电话/邮箱/真实 IP；日志 IP 仅用 `192.0.2.x` 文档示例段；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/API；无真实写入/清空 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 99/99 通过（三视口）；Batch 3 首轮独立 QA 709 项：700 通过 / 9 失败（2 项缺陷均不在本页），修复后独立复验 709/709 通过 + 专项修复探针 36/36；回归 Batch 2A 1236/1242、2B 1364/1370、2.1 286/292（18 项失败均为脚本过期统计基线：资源数 64、剩余真实占位 20；页面级断言全通过）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 本页首轮与复验均通过；无未关闭缺陷 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/详情 dialog 结构；清空/查询/分页交互 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/system-log-operlog.js` + `prototype/data/r5-batch3/system-log-operlog-demo.js` + 共享 `r5-list-engine.js`（E1–E9 扩展）/ `r5-batch3.css`；自测 556/556 PASS（见 §9.7）；独立 QA 首轮 709 项（700 通过/9 失败，2 项缺陷）→ 修复后独立复验 709/709 通过（本页 99/99）、专项修复探针 36/36，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；清空确认/结果、详情 loading/长文本滚动、查询/分页交互、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
