# 页面级交付记录 · `sourcing-execution`（战略寻源 / 寻源执行）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 5B（战略寻源第二批 · R5 最后一批设计）· 记录人：Designer（2026-12-24）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写）**；原型实现为本地静态 DEMO，新 UI 与交互仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `sourcing-execution` / 寻源执行 |
| 所属模块 / 原菜单 | 战略寻源 / 战略寻源 > 寻源执行（MENU_TREE 排序 3） |
| 原路由 / 组件 / 权限标识 | `/sourcing/execution` · `sourcing/execution/index` · `src:project:query`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「战略寻源 > 寻源执行」→ `data-view="sourcing-execution"` / `#view-sourcing-execution` / `data-page-key="sourcing-execution"`；导航 leaf id `sourcing-execution` 的 `data-view-target` 由 `real-placeholder` 映射为 `sourcing-execution`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（**无 H1 页头观察**，新 UI 补最小页头；3 字段筛选 + 查询/重置 + **6 列** + `10条/页` 分页、**无前往页**按截图）+ 行内「进入执行」（只读提示，不跳转）；**无新增/无详情/无更多** |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-24）；Prototyper（PROTOTYPED，2026-12-24，未提交）；QA（独立验收，2026-12-24） / `QA_PASSED`（本地静态 DEMO，PASS；§9.8/§9.9 已填写） |
| 当前证据等级 | 原系统 3 字段筛选（项目状态 9 项已采集）、6 列、按钮 搜索/重置、行内 进入执行、分页 共 40 条（无前往页）、数据态截图 10 行 `VERIFIED`；**「进入执行」点击后的跳转目标/页面/行为未采集（`UNVERIFIED`）；报价截止列在截图中为空；查询/分页交互、其他角色权限 `UNVERIFIED`**；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7 更新；QA 独立验收与 §9.0/§9.8/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 战略寻源表·寻源执行行、§3c 项目状态选项；`raw/pages/sourcing-execution-ex.txt`、`raw/v2/opts-sourcing-execution.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/sourcing-execution.png`（列表，10 行；1440 下 6 列全部可见，无列裁切）；截图含真实项目编号/名称，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 标题「寻源执行」；面包屑「战略寻源>寻源执行」；**列表无 H1 页头**（面包屑下直接筛选卡）；筛选单行：项目编号[input ph=项目编号]、项目名称[input ph=项目名称]、项目状态[select ph=全部；选项 草稿/审批中/已发布/报价中/已截止/评审中/已定标/已关闭/已取消（9 项）] + 「搜索」「重置」；表格 **6 列**：项目编号、项目名称、寻源方式、项目状态、报价截止、操作（1440 全显）；寻源方式列**混排**：首行显示 Tag「公开询价」（蓝），其余行显示纯文本代码（如 `RFQ`）；项目状态列 Tag：已取消（红描边）/ 评审中（蓝描边）；**报价截止列在截图中全部为空白**；行内仅「进入执行」（**绿色**文本链接）；首屏 10 行（共 40 条 4 页）；分页「共 40 条 ‹ 1 2 3 4 › 10条/页」（**每页条数下拉在右侧；无「前往」页输入**）；无新增/无详情/无更多；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 进入执行 | 行内「进入执行」为绿色文本链接；清单 allbtns 仅 搜索/重置（行内：进入执行）——**点击后的目标页面/路由与行为未采集（`UNVERIFIED`）**；新 UI 仅保留入口与只读提示，不跳转、不离开当前页面 |
| 证据差异与限制 | 寻源方式列数据混排（Tag 与纯代码文本并存，数据形态）；报价截止列全部空白（数据缺失或未渲染，原因 `UNVERIFIED`）；「进入执行」颜色为绿色（与常见蓝色操作不同，如实记录）；分页无前往页、条数选择在右（按截图）；`raw/pages/sourcing-execution-ex.txt` 为加载中 0 行快照（`共 0 条 1 10条/页`），以清单 10 行/共 40 条及截图为准；`raw` filters 末项 `"[]"` 为残留（按 3 个有效筛选）；查询/分页交互、Loading/Empty/Error、其他角色权限未采集；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 战略寻源 > 寻源执行；`/sourcing/execution`；`src:project:query` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题「寻源执行」；面包屑「战略寻源>寻源执行」；列表无 H1 页头 | 页面加载 | 截图 | `VERIFIED` |
| `F-03` | 筛选：项目编号 | 文本输入，ph=项目编号 | 筛选卡 | `sourcing-execution-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：项目名称 | 文本输入，ph=项目名称 | 筛选卡 | `sourcing-execution-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：项目状态 | 下拉 ph=全部；选项 草稿/审批中/已发布/报价中/已截止/评审中/已定标/已关闭/已取消（9 项） | 筛选卡 | `opts-sourcing-execution.txt` | `VERIFIED` 选项 |
| `F-06` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | 截图 | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-07` | 表格列 | 6 列：项目编号、项目名称、寻源方式、项目状态、报价截止、操作（1440 全显） | 主内容区 | `sourcing-execution-ex.txt`；截图 | `VERIFIED` 列清单 |
| `F-08` | 寻源方式 | 寻源方式列（6 类：公开询价/定向询价/竞争性谈判/竞价采购/招标采购/单一来源；截图混排 Tag 与纯代码） | 寻源方式列 | 截图；§3c | 词表 `VERIFIED` / 数据态展示混排 |
| `F-09` | 项目状态标签 | 项目状态 Tag（9 态；截图见 已取消 红 / 评审中 蓝） | 项目状态列 | 截图；`opts-sourcing-execution.txt` | 词表 `VERIFIED` / 部分配色 `UNVERIFIED` |
| `F-10` | 报价截止列 | 报价截止日期列（截图全部空白） | 报价截止列 | 截图；`sourcing-execution-ex.txt` | 列 `VERIFIED` / 数据态 `UNVERIFIED` |
| `F-11` | 行内进入执行 | 行内「进入执行」（绿色文本链接；未点击；目标页面/行为未采集） | 操作列 | 截图；`FUNCTION_INVENTORY.md` | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-12` | 无新增/无详情/无更多 | 清单 allbtns 仅 搜索/重置（+ 行内 进入执行）；无新增/详情/更多证据 | — | `sourcing-execution-ex.txt`；截图 | `VERIFIED`（不添加） |
| `F-13` | 分页 | 共 40 条、4 页、上一页/下一页、`10条/页`（下拉在右侧）；**无前往页** | 表格底部 | 截图 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-14` | 权限/可见性 | `src:project:query`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-15` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-16` | 全局 Shell | 顶部多页签「寻源执行」；手风琴侧栏 | 全局框架 | 截图 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 页面层级 | 无 H1 页头/说明，面包屑下直接筛选卡；「进入执行」为何入口、进入什么页面无上下文说明，页面语义弱 | 中 | 截图 | `.page-head` H1「寻源执行」+ 说明「进入寻源项目执行界面：查看项目报价与评审进度（本地静态原型，全部为 DEMO 演示数据；进入执行行为未采集）」+ DEMO 徽标；无页头主按钮（无新增证据） |
| `UX-02` | 寻源方式列混排 | 寻源方式列部分行为 Tag（公开询价 蓝），部分行为纯文本代码（`RFQ`）——同类字段混排，视觉/语义不一致 | 中 | 截图 | 新 UI 统一按 6 项选项文本渲染为分类 Tag（公开询价 info / 定向询价 info / 竞争性谈判 warning / 竞价采购 warning / 招标采购 info / 单一来源 neutral；候选配色），不显示原始代码；DEMO 全用选项文本 |
| `UX-03` | 报价截止列空白 | 报价截止列在 10 行截图中全部为空白（数据缺失或未渲染），列存在但当前无信息；日期列格式未观察 | 低 | 截图 | 保留列（证据不删列）；空值统一 `-`；DEMO 部分行给中性日期（`2027-01-15`）以展示等宽日期格式，部分行 `-`；不编造业务日期规则 |
| `UX-04` | 操作色/分页 | 「进入执行」为绿色文本链接（与常见蓝色链接不同）；分页为「共 N 条 ‹ 页码 › 10条/页」无前往页、条数选择在右 | 低 | 截图 | 保留绿色入口语义（`.link-btn--success` 候选，待确认）并加 `aria-label="进入执行：<项目名称>"`；分页按截图 `hideJump:true`（无前往页）；DEMO 12 条→2 页；统一化候选待确认 |
| `UX-05` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（含 Batch 3–5A 已规划的标签/注释/分页变体等扩展），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="sourcing-execution" id="view-sourcing-execution" data-page-key="sourcing-execution" data-demo-view="true" hidden>`；面包屑「战略寻源 / 寻源执行」；`data-perm="src:project:query"` 只作元数据（D-14）。
- `.page-head`（原列表无 H1，为设计补充）：Eyebrow `SOURCING · EXECUTION`、H1「寻源执行」、说明「进入寻源项目执行界面：查看项目报价与评审进度（本地静态原型，全部为 DEMO 演示数据；「进入执行」真实跳转/页面未采集，不跳转）」、`DEMO 演示数据` 徽标；**无页头主按钮**（无新增证据）。
- 顺序：筛选卡（3 字段 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉仅 10 条/页选项；**无前往页**按截图）。无新增、无详情、无更多。
### 9.4.2 筛选与表格（6 列）
- 筛选 3 字段（顺序对齐截图）：`[name="projectNo"]` input（ph=项目编号）、`[name="projectName"]` input（ph=项目名称）、`[name="projectStatus"]` select（全部 + 9 项原样：草稿/审批中/已发布/报价中/已截止/评审中/已定标/已关闭/已取消）；查询/重置回第 1 页；Enter 提交。
- 6 列全保留、顺序不变：项目编号（等宽 mono 主文本，如 `DEMO_SP_0001`）、项目名称（弹性截断 + `title`）、寻源方式（分类 Tag，统一选项文本：公开询价 `.tag-info` / 定向询价 `.tag-info` / 竞争性谈判 `.tag-warning` / 竞价采购 `.tag-warning` / 招标采购 `.tag-info` / 单一来源 `.tag-neutral`）、项目状态（Tag：草稿 neutral / 审批中 info / 已发布 info / 报价中 info / 已截止 neutral / 评审中 info（观察蓝）/ 已定标 success / 已关闭 neutral / 已取消 danger（观察红））、报价截止（等宽，空 `-`）、操作（`.is-actions` 右对齐：`进入执行` 绿色操作链接 `.link-btn--success` 候选，`aria-label="进入执行：<项目名称>"`，单行）。
- 行操作：`进入执行`（`[data-r5a-row-action="enterExecute"]` → `#sourcing-exec-note-modal` 只读提示，`role="dialog"`，标题「进入寻源执行（未采集）」，正文「原页面「进入执行」用于进入该项目寻源执行界面；真实跳转目标、页面与操作未采集（UNVERIFIED）。本原型仅保留入口演示，不跳转、不离开当前页面。」按钮「知道了」，焦点返回触发按钮）；**不跳转、不修改数据**。
- DEMO：12 条中性记录（`DEMO_SP_0001…12`、`示例寻源项目 01…12`、寻源方式覆盖 6 项、项目状态 草稿×1/审批中×1/已发布×1/报价中×1/已截止×1/评审中×4/已定标×1/已关闭×1/已取消×1、报价截止 `2027-01-15`（部分行）/`-`）；10 条/页 → 2 页（原 40 条 4 页）；分页「共 N 条（DEMO）」+ 上一页/下一页 + 页码 + `10条/页`（位于右侧，`aria-current="page"`；无前往页）。
- 状态：Loading 骨架 / Empty（「暂无数据」）/ No-result（含重置）/ Error+重试示例。
### 9.4.3 数据 Schema 与共享引擎扩展（供 Prototyper）
```js
// prototype/data/r5-batch5b/sourcing-execution-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH5B_DEMO['sourcing-execution']）
window.SRM_R5_BATCH5B_DEMO = window.SRM_R5_BATCH5B_DEMO || {};
window.SRM_R5_BATCH5B_DEMO['sourcing-execution'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-24' },
  filters: { projectStatus: [ /* 9 项原样 */ ] },
  rows: [ { id: 1, projectNo: 'DEMO_SP_0001', projectName: '示例寻源项目 01', sourcingMode: 'open', sourcingModeLabel: '公开询价', projectStatus: 'review', projectStatusLabel: '评审中', quoteDeadline: '2027-01-15', demo: true } /* …12 条 */ ],
  form: {}, detail: null, moreMenu: null
});
```
- **最小引擎扩展**（P0→P2；与 Batch 5A 合并）：`E1` `getData` 支持 `storeKey:'r5-batch5b'`（优先 `window.SRM_R5_BATCH5B_DEMO`，回退 5A/4B/4A/2B/2A）。`E2`（P0）**通用只读提示动作** `config.notes[action]` + `rowActions` 对象 `[{key:'enterExecute', label:'进入执行', tone:'success'}]`（`tone:'success'` 渲染 `.link-btn--success` 绿色；与 5A `execute` 同模式）。`E3`（P1）**分页变体** `pagination:{pageSize:10, pageSizes:[10], hideJump:true, pageSizePosition:'end'}`（按截图：共 N 条 + 页码 + 条数下拉在右、无前往页；与 `sourcing-org` `hideJump` 合并）。`E4`（P1）`tagMaps` 多组（`modeMap`、`statusMap`）；6 列全部必显（`tableMinWidth` ~980）。其余沿用：3 字段筛选、无 primary 页头、`rowActions:['enterExecute']`、`moreMenu:null`、`create:null`、`detail:null`。
- **本页 hooks**：根 `[data-r5a-page="sourcing-execution"]`；筛选 `form[data-r5a-filter="sourcing-execution"]`（`name="projectNo"|"projectName"|"projectStatus"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="sourcing-execution"]`/`[data-r5a-tbody="sourcing-execution"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="sourcing-execution"]`（`[data-r5a-page]`、`[data-r5a-page-size]`；**无 `[data-r5a-jump-form]`/`[data-r5a-jump-input]`**）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="enterExecute"][data-row-id]`；提示 `#sourcing-exec-note-modal`；确认 `#r5a-confirm-modal`（本页无删除，仅共享）；**无 create/detail/more**。配置：`pageKey:'sourcing-execution', prefix:'execution', storeKey:'r5-batch5b', breadcrumb:['战略寻源','寻源执行'], perm:'src:project:query', filter, columns[6], tagMaps:{modeMap, statusMap}, pagination:{pageSize:10, pageSizes:[10], hideJump:true, pageSizePosition:'end'}, rowActions:[{key:'enterExecute', label:'进入执行', tone:'success'}], moreMenu:null, create:null, detail:null, noteDialogs:['enterExecute'], demoDataKey:'sourcing-execution'`。
### 9.4.4 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 6 列全显；1024×900 列宽收紧、项目名称截断；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、分页换行、无页面级横向溢出；无 Modal 关闭冲突（仅只读提示 Modal 全宽）。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+圆点+颜色、绿色「进入执行」为可聚焦按钮且有 `aria-label`（不单靠颜色：文字+颜色）、提示 Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 提示 Modal 注明「未采集（UNVERIFIED），不跳转」+ 页脚注说明寻源方式统一按选项文本 Tag 渲染、报价截止空值 `-`；项目编号/名称全为中性 DEMO。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.5 未验证 / 待确认（本页）
- `UNVERIFIED`：「进入执行」的跳转目标/路由/页面与权限校验；报价截止为空的原因与日期格式；寻源方式/项目状态配色（部分观察）；分页无前往页是否为定稿；查询/分页交互；Loading/Empty/Error 旧表现；其他角色权限；真实数据值。待 owner 确认（不阻塞）：补最小 `.page-head`；「进入执行」保留绿色语义（`.link-btn--success` 候选）；寻源方式统一 Tag；分页 `hideJump` + 条数在右；无新增/详情/更多。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 战略寻源 > 寻源执行；`/sourcing/execution`；`src:project:query` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-sourcing-execution`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题「寻源执行」；面包屑「战略寻源>寻源执行」；无 H1 | 标题/面包屑 | `.page-head` H1「寻源执行」+ 说明 + DEMO 徽标；面包屑「战略寻源 / 寻源执行」 | 视图切换同步 | 保留标题/面包屑 + 新增页头（设计补充，UX-01） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：项目编号 input（ph=项目编号） | 关键字筛选 | `input[name="projectNo"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：项目名称 input（ph=项目名称） | 关键字筛选 | `input[name="projectName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：项目状态下拉（9 项） | 枚举筛选 | `select[name="projectStatus"]`（全部 + 9 项原样） | 查询联动；重置回「全部」 | 保留选项原样 | 覆盖 | `VERIFIED` |
| `F-06` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-07` | 表格 6 列（1440 全显） | 列表展示 | `.data-table[data-r5a-table="sourcing-execution"]` 6 列 | 12 条 DEMO 渲染 | 保留列/顺序 | 覆盖 6/6 | `VERIFIED` 列清单 |
| `F-08` | 寻源方式（Tag/代码混排） | 类型展示 | 分类 Tag 6 类（统一选项文本） | 按 DEMO 渲染 | 统一混排为 Tag（UX-02） | 覆盖 | 词表 `VERIFIED` / 数据态混排 |
| `F-09` | 项目状态 Tag（9 态） | 状态展示 | D-10 Tag 9 态（观察 已取消红/评审中蓝） | 按 DEMO 渲染；文字+颜色 | 保留词表；配色候选 | 覆盖 | 词表 `VERIFIED` / 配色部分 `UNVERIFIED` |
| `F-10` | 报价截止列（截图为空） | 日期展示 | 等宽日期列（空 `-`） | 按 DEMO 渲染（部分行日期/部分 `-`） | 保留列 + 空值兜底（UX-03） | 覆盖 | 列 `VERIFIED` / 数据态 `UNVERIFIED` |
| `F-11` | 行内「进入执行」 | 进入寻源执行（未采集） | `[data-r5a-row-action="enterExecute"]`（绿色候选）→ `#sourcing-exec-note-modal` 只读提示 | 仅提示未采集，**不跳转/不离开页面** | 保留入口/颜色 + 安全占位（UX-04） | 覆盖（安全占位） | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-12` | 无新增/无详情/无更多 | — | 不渲染新增/详情/更多 | — | 保留原样，不添加未采集入口 | 覆盖（无遗漏） | `VERIFIED` |
| `F-13` | 分页（共 40 条/4 页/无前往页/条数在右） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 在右；无前往页） | 本地分页；筛选回页 1 | 保留 `hideJump` 结构 | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-14` | 权限 `src:project:query`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-15` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-16` | 顶部多页签「寻源执行」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 2026-12-24）

> 全部为本地静态原型（`file://`）截图，数据为中性 DEMO；受控路径 `design/pages/screenshots/r5-batch5b/`。

| 截图项 | 视口/状态 | 本地文件路径 | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认列表（12 条 DEMO，10 条/页 2 页；`10条/页` 在右、无前往页） | 1440×1000 | `design/pages/screenshots/r5-batch5b/sourcing-execution-1440x1000.png` | `#view-sourcing-execution` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认列表（移动端；筛选单列、表格仅容器滚动） | 390×844 | `design/pages/screenshots/r5-batch5b/sourcing-execution-390x844.png` | `#view-sourcing-execution` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 关键状态 · 进入执行只读提示 Modal（不跳转） | 1440×1000 | `design/pages/screenshots/r5-batch5b/sourcing-execution-enter-execute-1440x1000.png` | `#view-sourcing-execution` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 5B 五页验收 **761/761 PASS**（1440×1000：253 项；1024×900：254 项；390×844：254 项；含每视口无 console error/warning/pageerror 与无外部请求断言）；同轮回归 **415/415 PASS**（46 个真实页面 × 1440/390 通用冒烟 + 5A/4B/4A/3/2A/2B 定向交互 + system-user + 消息 `#confirm-modal` 隔离 + foundation/design-demo）。三视口无页面级横向溢出、Logo 170×24、无 localStorage/sessionStorage/Cookie 写入。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/筛选/列可达/行操作/空态与 DEMO 切换/弹窗或 Drawer/校验/刷新/三视口/无障碍/安全边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅 Toast 或本地 DEMO 状态；三视口无溢出 | 3 字段筛选（项目编号/项目名称/项目状态 9 项原样）+ 查询/重置/Enter（评审中→4 条）；**6 列全显**（1440 无容器滚动）；12 条 DEMO 10 条/页 2 页（寻源方式 6 项、项目状态 9 态、报价截止 `2027-01-15`/`-`）；行内仅「进入执行」`.link-btn--success` 绿色链接 + `aria-label="进入执行：示例寻源项目 01"` → `#sourcing-exec-note-modal` 只读提示（标题/正文原文，按钮「知道了」，Esc 关闭且焦点返回，不跳转、不改数据）；分页 `‹ 1 2 ›` + `10条/页` 下拉在右、无前往页（`hideJump:true`、无 jump 节点）；No-result + 重置；无新增/详情/更多、无页头主按钮。三视口无页面级溢出、表格仅容器滚动、无 console error/warning/pageerror、无外部请求 | `PASS` | Playwright + Edge / 2026-12-24 | 重点：6 列全显、进入执行绿色链接+aria-label、只读提示不跳转、无前往页且条数在右、无新增/详情/更多 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1「寻源执行」/无页头主按钮/`data-perm="src:project:query"`；3 字段筛选（项目编号/名称/状态 9 项原样）+ 查询/重置；6 列仅容器滚动、操作列可达；12 条 DEMO 10 条/页、2 页，条数下拉仅 10 条/页、无前往页；寻源方式统一 6 项文本 Tag、项目状态 9 态、报价截止空值 `-`；行内唯一「进入执行」绿色链接 + `aria-label`，点击 `#sourcing-exec-note-modal` 只读提示，不跳转、不离开页面；无新增/详情/更多 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列、筛选项、Tag 词表与 §9.1–§9.5 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；分页、无前往页、条数在右与证据一致；「进入执行」仅提示、不冒充真实跳转；未采集跳转目标/权限与真实交互保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | D-01 查询/重置/筛选/分页；提示 Modal 焦点陷阱/Esc/遮罩关闭/焦点返回/滚动锁；独立 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染；键盘 focus-visible、计数 `aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；6 列仅容器滚动；提示 Modal 不溢出；Logo 170×24；本地 108 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 基线与 R5 Batch 5B 设计；最小页头、筛选卡、表格与分页样式一致；本页 3 张 `r5-batch5b/sourcing-execution-*.png` 存在且为 DEMO；18 张批次截图完整，无新增/覆盖；设计基础/design-demo/foundation 冒烟正常 |
| 安全/DEMO 边界 | `PASS` | 无真实项目编号/名称/负责人/日期；全部为中性示例并标 DEMO；data 模块 IIFE 深度冻结、`demo:true`；无 fetch/XHR/WebSocket/localStorage/sessionStorage/Cookie/innerHTML/eval；无外部 URL/CDN/字体/库；不执行真实跳转或写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页 51/51（三视口各 17）；Batch 5B 五页独立验收 461/461（浏览器 453：1440×1000 153、1024×900 150、390×844 150；静态审计 8/8），0 失败；**46 个真实导航页三视口冒烟 138/138，逐页可打开、无 `real-placeholder` 命中、无缺页**；同轮回归 24/24（消息确认隔离、system-file「打开」、base-price 重进空态、5A/4A/4B 关键抽屉、design-demo/foundation）；Python Playwright + Edge headless，2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 未发现功能、安全、可访问性或响应式缺陷；无未关闭问题 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/筛选/列/分页结构；进入执行行为 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-24） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-24，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/sourcing-execution.js` + `prototype/data/r5-batch5b/sourcing-execution-demo.js` + 共享 `r5-list-engine.js`（Batch 5B E1–E10 扩展）/ `r5-batch5b.css`；自测 761/761 PASS（见 §9.7）；独立 QA 461/461 通过（本页 51/51），0 缺陷，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（交互 `UNVERIFIED`）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实进入执行跳转/页面与权限、真实查询/分页交互、旧 Loading/Empty/Error、其他角色权限与真实数据保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | — |
