# 页面级交付记录 · `base-project`（基础档案 / 项目档案）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 3（树形/日志/文件/宽表特殊批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `base-project` / 项目档案（原页 H1 为「项目管理」） |
| 所属模块 / 原菜单 | 基础档案 / 基础档案 > 项目档案（MENU_TREE 排序 11） |
| 原路由 / 组件 / 权限标识 | `/base/project` · `base/project/index` · `base:project:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「基础档案 > 项目档案」→ `data-view="base-project"` / `#view-base-project` / `data-page-key="base-project"`；导航 leaf id `base-project` 的 `data-view-target` 由 `real-placeholder` 映射为 `base-project`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（页头 + 4 字段筛选 + 9 列 + 10条/页分页）+ 只读详情 Drawer（B3）+ 行内「更多」菜单（**停用/启用按行状态渲染，修复 D-18 模板缺陷** + 删除）+ B4 新增项目表单（宽 Modal 720px，D-16 7 字段中等表单 + 日期先后条件校验） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统页头/副标题（编码规则/日期校验/状态限定/无关联统计说明）/4 字段筛选/9 列/行操作/更多菜单模板文本缺陷/详情 Drawer 11 字段/新增弹窗 7 字段 `VERIFIED`；查询/详情/编辑/停用启用/删除/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 基础档案表·项目档案行、§2 详情「项目详情（drawer）」、§3 新增项目、§3b 更多菜单、§3c 状态选项；`raw/pages/base-project-ex.txt`、`raw/v2/detail-base-project.txt`、`raw/v2/add-base-project.txt`、`raw/v2/more-base-project.txt`、`raw/v2/opts-base-project.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/base-project.png`（列表，1 行；1440 下「结束日期」被裁切、状态/创建时间不可见）、`detail-base-project.png`（详情 Drawer）、`add-base-project.png`（新增弹窗）、`more-base-project.png`（更多菜单：首项显示未解析模板文本，底部可见横向滚动条）；截图含真实项目编码/名称/负责人，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 页头 H1「项目管理」（菜单/面包屑为「项目档案」）+ 副标题「维护项目档案（编码、名称、负责人、起止日期、状态）。编码可手填，留空时由后端编码规则自动生成（前缀 PJ + 4 位序号），编码唯一；名称必填但不要求唯一。开始日期不得晚于结束日期（后端校验）。状态仅 0 正常 / 1 停用。后端未提供项目关联统计、导出导入接口，本页不展示这些内容。」+ 右上「+ 新增项目」主按钮；面包屑「基础档案>项目档案」；筛选两行：项目编码[input ph=项目编码]、项目名称[input ph=项目名称]、项目负责人[input ph=项目负责人]；第二行 状态[select ph=全部；选项 正常/停用] + 「搜索」「重置」；表格 9 列：ID、项目编码、项目名称、项目负责人、开始日期、结束日期、状态、创建时间、操作；**1440 截图仅见 开始日期 完整、结束日期 半截 + 右侧固定操作列，状态/创建时间 2 列不可见**；首屏 1 行（raw 快照为加载中 0 行，以清单 1 行为准）；操作列「详情」「编辑」「更多▾」单行；分页「共 1 条 10条/页 1 前往 页」；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 详情 Drawer「项目详情」 | 右侧抽屉，标题「项目详情」+ 关闭 X；只读键值表 11 项：项目编码、项目名称、项目负责人、开始日期、结束日期、状态（Tag 正常）、备注、创建者、创建时间、更新者、更新时间；**无底部说明文案、无底部按钮**（`VERIFIED` 字段/结构） |
| 新增项目弹窗（仅打开后取消）及更多菜单 | 弹窗「新增项目」：项目编码[input ph=留空则按编码规则自动生成]、`*项目名称`[input ph=请输入项目名称]、项目负责人[input ph=请输入项目负责人]、开始日期[date]、结束日期[date]、状态[radio 正常(默认)/停用]、备注[textarea 0/500]；底部「取消」「确定」；2 列布局；「更多」菜单首项为**未解析模板文本** `{ row.status === '0' ? '停用' : '启用' }` +「删除」（旧系统缺陷，仅打开查看）（`VERIFIED` 结构/缺陷观察） |
| 证据差异与限制 | 页面名：H1「项目管理」/ 菜单面包屑「项目档案」；筛选主按钮「搜索」→ 按 D-01 统一「查询」；**D-18 旧缺陷**：更多首项模板文本（仅记录，新 UI 按行状态正常渲染 停用/启用，不声称修复旧系统）；`raw/pages/base-project-ex.txt` 为加载中 0 行快照，以清单 1 行为准；`raw` filters 末项 `"[]"` 为残留；编辑表单/回填、停用启用/删除确认与结果、查询/分页/提交结果、Loading/Empty/Error 未采集（`UNVERIFIED`）；不抄录真实项目数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 基础档案 > 项目档案；`/base/project`；`base:project:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 页头/面包屑 | H1「项目管理」+ 副标题（编码规则/日期校验/状态/无关联统计说明）+ 主按钮「+ 新增项目」；面包屑「基础档案>项目档案」 | 页面加载 | `base-project.png` | `VERIFIED` |
| `F-03` | 筛选：项目编码 | 文本输入，ph=项目编码 | 筛选卡 | `base-project-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：项目名称 | 文本输入，ph=项目名称 | 筛选卡 | `base-project-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：项目负责人 | 文本输入，ph=项目负责人 | 筛选卡 | `base-project-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-06` | 筛选：状态 | 下拉 ph=全部；选项 正常/停用 | 筛选卡 | `opts-base-project.txt` | `VERIFIED` 选项 |
| `F-07` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `base-project.png` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-08` | 新增项目入口 + 弹窗 | 页头「+ 新增项目」；弹窗 7 字段（1 必填；日期 date 2 个；状态 radio；备注 0/500）+ 取消/确定；仅打开/取消 | 页头 | `add-base-project.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-09` | 表格列 | 9 列：ID、项目编码、项目名称、项目负责人、开始日期、结束日期、状态、创建时间、操作 | 主内容区 | `base-project-ex.txt` | `VERIFIED` 列清单 |
| `F-10` | 状态标签 | 状态列 Tag「正常」（详情亦见） | 状态列 | `detail-base-project.png`；§1 行记录 | `VERIFIED`（已观察） |
| `F-11` | 详情入口 + Drawer | 行内「详情」→ 右侧 Drawer「项目详情」11 字段（无底部说明），无按钮 | 操作列 | `detail-base-project.png`；§2 | `VERIFIED` 结构 |
| `F-12` | 行内编辑 | 行内「编辑」（未点击；表单/回填未采集） | 操作列 | `FUNCTION_INVENTORY.md`；`base-project.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-13` | 更多菜单（停用/启用 + 删除） | 行内「更多▾」→ 首项为未解析模板文本（旧缺陷 D-18）+「删除」；真实渲染/点击未采集 | 操作列 | `more-base-project.png`；§3b | `VERIFIED` 缺陷观察 / 流程 `UNVERIFIED` |
| `F-14` | 分页 | 共 1 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | `base-project.png`；`FUNCTION_INVENTORY.md` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限/可见性 | `base:project:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-17` | 全局 Shell | 顶部多页签「项目档案」；手风琴侧栏 | 全局框架 | `base-project.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 9 列表格在 1440 下「结束日期」被右侧固定操作列裁切半截，**状态/创建时间 2 列不可见**且无可见横向滚动提示 | 高 | `base-project.png`（可见列 vs DOM 9 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 9 列全部可达，390 下仅容器滚动 |
| `UX-02` | 更多菜单（D-18） | 更多菜单首项显示未解析模板文本 `{ row.status === '0' ? '停用' : '启用' }`，用户无法阅读 | 高 | `more-base-project.png`；§3b | 新 UI 按行状态正常渲染「停用/启用」（D-18）：正常行「停用」、停用行「启用」；旧系统缺陷仅记录，不声称修复旧系统 |
| `UX-03` | 筛选区布局 | 4 个筛选字段分两行（第一行 3 字段；第二行仅状态 + 搜索/重置），字段/按钮对齐不齐、扫描路径割裂 | 中 | `base-project.png` | 响应式筛选网格：1440 单行 4 字段 + 查询/重置；1024 两列；390 单列；按钮统一右对齐 |
| `UX-04` | 新增弹窗 | 7 字段 2 列无分组；「开始日期不得晚于结束日期」仅在后端校验（副标题说明），表单无先后提示/错误摘要证据 | 低 | `add-base-project.png`；`base-project.png` 副标题 | 宽 Modal 720px + 3 分组 + label 在上；本地 DEMO 校验「开始日期不得晚于结束日期」（规则来自副标题，前端仅演示；后端校验 UNVERIFIED）+ 错误摘要 |
| `UX-05` | 命名/筛选 | H1「项目管理」与菜单/面包屑「项目档案」不一致；主按钮「搜索」与 D-01「查询」不一致 | 低 | `base-project.png` | 保留 H1「项目管理」与菜单/面包屑「项目档案」（按证据）；统一「查询」「重置」 |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（`prototype/pages/r5-list-engine.js`、`data-r5a-*`、`storeKey:'r5-batch3'`），所需最小扩展见 §9.4.5。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="base-project" id="view-base-project" data-page-key="base-project" data-demo-view="true" hidden>`；面包屑「基础档案 / 项目档案」；`data-perm="base:project:list"` 只作元数据（D-14）。
- `.page-head`（保留原页头结构）：Eyebrow `BASE · PROJECTS`、H1「项目管理」、说明「维护项目档案（编码、名称、负责人、起止日期、状态）；编码可手填，留空时由后端编码规则自动生成（前缀 PJ + 4 位序号），编码唯一；名称必填但不要求唯一；开始日期不得晚于结束日期；状态 正常/停用（本地静态原型，全部为 DEMO 演示数据）。」、`DEMO 演示数据` 徽标；右侧主操作「新增项目」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（4 字段 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）；行内「详情」→ 详情 Drawer；「更多」→ 菜单（停用/启用 + 删除）。无独立按钮条。
### 9.4.2 筛选与表格（9 列宽表 + 更多，D-18 正常渲染）
- 筛选：`[name="projectCode"]` input（ph=项目编码）、`[name="projectName"]` input（ph=项目名称）、`[name="owner"]` input（ph=项目负责人）、`[name="status"]` select（全部/正常/停用，§3c 原样）；查询/重置回第 1 页；Enter 提交。
- 9 列全保留、顺序不变：ID（muted 等宽）、项目编码（mono 定宽）、项目名称（主文本弹性截断 + `title`）、项目负责人（弹性截断）、开始日期（等宽，空 `-`）、结束日期（等宽，空 `-`）、状态（`.tag-success 正常` / `.tag-neutral 停用`）、创建时间（等宽）、操作（`.is-actions` 右对齐，sticky right 候选，单行紧凑）。
- 行操作：`详情`（`detail`）、`编辑`（`edit`）、`更多`（`more`）；更多菜单 `#r5a-more-menu`：① **`停用`（正常行）/`启用`（停用行）**——按行状态渲染，修复旧系统模板文本缺陷（D-18）；② `删除`（danger + 分隔线）；Esc/外点关闭并返回触发按钮。
- DEMO：12 条中性记录（`DEMO_PJ_01…12`、`示例项目 01…12`、`示例负责人 01…12`、开始日期 `2026-01-01`/`2026-03-01`/`-`、结束日期 `2026-12-31`/`-`、状态 正常×10/停用×2、创建时间示例、备注「示例备注（DEMO）」、创建者「示例创建者」、更新者 `-`、更新时间 `-`）；10 条/页 → 2 页（原页 1 条，DEMO 扩充仅用于演示分页与 9 列滚动）；分页「共 N 条（DEMO）」+ `10条/页` + 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 详情 Drawer（只读，B3）
- `#project-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="project-drawer-title"][hidden]`，右侧滑出，宽 `min(480px,100vw)`，body 内滚动；触发 `[data-r5a-row-action="detail"]`。
- 标题「项目详情」+ 关闭 X；只读键值表 11 项（顺序对齐 §2）：项目编码、项目名称、项目负责人、开始日期、结束日期、状态（Tag）、备注、创建者、创建时间、更新者、更新时间；**无底部说明文案（证据无，不虚构）、无底部按钮、无编辑控件**；Esc/遮罩/X 关闭并焦点返回「详情」；滚动锁。
### 9.4.4 新增项目弹窗（宽 Modal 720px，D-16 7 字段）与安全占位
- `#project-modal.modal.wide-modal`（720px，2 列 → 窄屏 1 列，body 内滚动）；表单 `#project-form[data-r5a-form="base-project"]`，3 组：**基本信息**：项目编码（input，ph=留空则按编码规则自动生成；帮助「可手填；留空由后端编码规则自动生成（前缀 PJ + 4 位序号）；编码唯一（真实规则/校验未采集，UNVERIFIED）。」）、`*项目名称`（input，ph=请输入项目名称；帮助「名称必填但不要求唯一。」）、项目负责人（input，ph=请输入项目负责人）；**起止日期**：开始日期（type=date）、结束日期（type=date；帮助「开始日期不得晚于结束日期（后端校验；本地仅演示）。」）；**状态与备注**：状态 radio（正常[默认]/停用）、备注（textarea，maxlength=500，`0 / 500` 计数）。
- 校验与提交：1 项必填（项目名称）；**本地条件校验**：开始/结束日期均填写时，开始日期不得晚于结束日期（规则来自页面副标题，`VERIFIED` 文本；后端实现 `UNVERIFIED`）；编码唯一性/自动生成规则未采集；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#project-note-modal` 只读提示「编辑项目（未采集）」，按钮「知道了」，焦点返回；不复用新增弹窗冒充编辑。
- **更多·停用/启用**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「停用项目（演示）」/「启用项目（演示）」，描述含「真实启停规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存切换状态 + Toast「示例反馈：已更新本地 DEMO 状态（不执行真实操作）」。**更多·删除**：确认标题「删除项目（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」。
### 9.4.5 数据 Schema 与引擎复用（供 Prototyper）
```js
// prototype/data/r5-batch3/base-project-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH3_DEMO['base-project']）
window.SRM_R5_BATCH3_DEMO = window.SRM_R5_BATCH3_DEMO || {};
window.SRM_R5_BATCH3_DEMO['base-project'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { status: [{ value: '', label: '全部' }, { value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  rows: [ { id: 1, projectCode: 'DEMO_PJ_01', projectName: '示例项目 01', owner: '示例负责人 01', startDate: '2026-01-01', endDate: '2026-12-31', status: '0', createdAt: '2026-12-20 09:00:00（示例）', remark: '示例备注（DEMO）', creator: '示例创建者', updater: '-', updatedAt: '-', demo: true } /* …02–12；正常×10/停用×2 */ ],
  form: { statusOptions: [{ value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  detail: { kind: 'drawer', drawerId: 'project-drawer', title: '项目详情' }, // 无 bottom notice（证据无）
  moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }]
});
```
- **最小引擎扩展**：仅 `getData` 支持 `storeKey:'r5-batch3'`（先查 `window.SRM_R5_BATCH3_DEMO` 再回退 2B/2A）。其余全部沿用现有能力：4 字段筛选、9 列、`pagination:{pageSize:10, pageSizes:[10]}`、`rowActions:['detail','edit','more']`、`moreMenu.toggleStatus`（已按行状态渲染 停用/启用，满足 D-18）、`detail` Drawer 11 字段无 notice、`create.groups` 3 组 7 字段 + `type:'date'` + `customValidate`（日期先后）、`notes.edit`。
- **本页 hooks**：根 `[data-r5a-page="base-project"]`；筛选 `form[data-r5a-filter="base-project"]`（`name="projectCode"|"projectName"|"owner"|"status"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count="base-project"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="base-project"]`/`[data-r5a-tbody="base-project"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="base-project"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size="base-project"]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"|"edit"|"more"][data-row-id]`；更多 `#r5a-more-menu[data-r5a-more-menu="base-project"]` 项 `[data-r5a-more-action="toggleStatus"|"delete"]`；详情 `#project-drawer[data-r5a-drawer="base-project"]`；新增 `[data-r5a-action="open-create"]` → `#project-modal`/`#project-form`（字段 `#project-f-projectCode|projectName|owner|startDate|endDate|status|remark`）；提示 `#project-note-modal`；确认 `#r5a-confirm-modal`。配置：`pageKey:'base-project', prefix:'project', storeKey:'r5-batch3', breadcrumb:['基础档案','项目档案'], perm:'base:project:list', filter, columns[9], statusMap, pagination:{pageSize:10, pageSizes:[10]}, rowActions:['detail','edit','more'], moreMenu:[{key:'toggleStatus'},{key:'delete',tone:'danger'}], create:{modalId:'project-modal', width:720, fields[7], customValidate:'project'}, detail:{drawerId:'project-drawer', fields[11]}, noteDialogs:['edit'], demoDataKey:'base-project'`。
### 9.4.6 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 9 列全部可达（容器滚动 + 阴影提示，操作列 sticky 候选）；1024×900 筛选两列 + 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、Drawer 全宽、弹窗全宽、更多菜单边缘内收、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+颜色、日期输入有可读 label、更多菜单 `role="menu"`/`menuitem` + 键盘 + Esc + 焦点返回、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗/抽屉脚注「字段结构已采集（VERIFIED）；交互/提交行为未验证（UNVERIFIED）」；项目编码/名称/负责人/日期全为中性 DEMO 值。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.7 未验证 / 待确认（本页）
- `UNVERIFIED`：开始日期不得晚于结束日期的后端校验实现；项目编码可手填/自动生成（PJ + 4 位序号）/唯一性后端校验；名称唯一性（页面说明不要求唯一）；查询/分页/重置结果；编辑表单与回填；停用/启用/删除确认与结果；新增提交校验/成功失败反馈；项目关联统计/导出导入（页面说明未提供，不展示、不添加）；其他角色权限；真实数据值。待 owner 确认（不阻塞）：宽 Modal 720px 与 3 分组；9 列 sticky 操作列 + 容器滚动；DEMO 12 条分页；详情无底部说明（按证据）。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 基础档案 > 项目档案；`/base/project`；`base:project:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-base-project`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | H1「项目管理」+ 副标题 + 主按钮「+ 新增项目」；面包屑 | 页头/标题 | `.page-head` H1「项目管理」+ 说明 +「新增项目」+ DEMO 徽标；面包屑「基础档案 / 项目档案」 | 视图切换同步 | 保留原页头结构与两套名称（UX-05） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：项目编码 input（ph=项目编码） | 关键字筛选 | `input[name="projectCode"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：项目名称 input（ph=项目名称） | 关键字筛选 | `input[name="projectName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：项目负责人 input（ph=项目负责人） | 关键字筛选 | `input[name="owner"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-06` | 筛选：状态下拉（全部；正常/停用） | 枚举筛选 | `select[name="status"]`（全部/正常/停用） | 查询联动；重置回「全部」 | 保留 + 显式「全部」 | 覆盖 | `VERIFIED` |
| `F-07` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01，UX-05） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-08` | 页头「+ 新增项目」→ 7 字段弹窗 | 创建项目 | `#project-modal`（720px，2 列 3 分组）；7 字段一一对应 | 1 必填 + 日期先后校验 + 错误摘要；确定仅示例 Toast | 保留字段/控件；宽 Modal + 分组 + 本地日期校验（UX-04） | 覆盖 7/7 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-09` | 表格 9 列 | 列表展示 | `.data-table[data-r5a-table="base-project"]` 9 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；9 列可达 | 保留列/顺序；修复结束日期裁切/2 列不可见（UX-01） | 覆盖 9/9 | `VERIFIED` 列清单 |
| `F-10` | 状态 Tag「正常」 | 状态展示 | `.tag-success 正常` / `.tag-neutral 停用` | 按 DEMO 渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-11` | 行内「详情」→ Drawer「项目详情」11 字段 | 只读详情 | `#project-drawer`（480px，只读 11 项，无底部说明，无按钮） | 点击「详情」打开；Esc/遮罩/X 关闭并返回焦点 | 保留字段；不虚构说明；移动端全宽 | 覆盖 11/11 项 | `VERIFIED` 结构 |
| `F-12` | 行内「编辑」 | 行编辑（未采集） | `.link-btn` 编辑 → `#project-note-modal` 只读提示 | 仅提示「编辑表单/回填未采集（UNVERIFIED）」 | 保留入口 + 安全占位 | 覆盖（安全占位） | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-13` | 行内「更多▾」→ 停用/启用（旧模板文本）+ 删除 | 启停/删除（未点击；旧 D-18 缺陷） | `[data-r5a-row-action="more"]` → `#r5a-more-menu`：首项按行状态显示「停用」/「启用」、删除（danger） | 停用↔启用/删除 → 确认 Modal + 本地 DEMO 状态切换/移除 + Toast | **修复 D-18 模板文本**（新 UI 正常渲染 停用/启用）；保留菜单项 + danger 分隔（UX-02） | 覆盖 2/2 | 缺陷 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-14` | 分页（共 1 条/10条/页/页码/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；筛选回页 1 | 保留含每页条数下拉（仅已采集选项） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-15` | 权限 `base:project:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-16` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-17` | 顶部多页签「项目档案」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch3/base-project-1440x1000.png` | `#view-base-project` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch3/base-project-390x844.png` | `#view-base-project` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch3/base-project-detail-drawer-1440x1000.png` | `#view-base-project` 弹窗/抽屉/面板/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch3/base-project-more-menu-1440x1000.png` | `#view-base-project` 弹窗/抽屉/面板/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 3 七页验收 **556/556 PASS**（1440×1000 184 项、1024×900 186 项、390×844 186 项；窄屏多 2 项左树折叠入口断言）；同轮回归 **303/303 PASS**（每视口 101 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + 消息页确认 + foundation/design-demo + 剩余真实占位）。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗或 Drawer/校验/焦点/行操作/更多菜单/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 4 字段筛选（项目编码/名称/负责人/状态）、9 列、10条/页下拉；更多菜单停用/启用按行状态渲染（D-18，无模板文本）+ 删除；详情 Drawer 11 字段且无底部说明；720px 新增 7 字段 3 组 1 必填 + 本地日期校验（开始>结束 → `endDate` 错误摘要 + 聚焦）；编辑只读提示。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：更多 D-18、详情 11 字段无说明、日期先后校验、7 字段 Modal 720px |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | H1「项目管理」/面包屑「项目档案」+副标题规则/`data-perm="base:project:list"`；4 筛选（项目编码/项目名称/项目负责人/状态 全部·正常·停用）+ 查询/重置/Enter/No-result；9 列全部可达（容器滚动 + sticky 操作列）；行内 详情/编辑/更多（停用↔启用按行状态正常渲染、DOM 无 `{ row.status` 模板文本/`undefined`，删除 danger）；详情 Drawer 11 字段、无底部说明、无按钮；新增项目 720px 7 字段 3 组（项目编码自动生成帮助、`*项目名称`、项目负责人、开始日期、结束日期、状态 radio、备注 0/500）；开始日期晚于结束日期时本地校验阻断 + 错误摘要 + 首错聚焦，不提交；10 条/页下拉（仅 10）；DEMO 12 条 2 页；Loading/Empty/Error+Retry 正常 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；D-18 更多菜单停用/启用按行状态渲染，无模板源码文本；状态 Tag 文案 + 语义色不单靠颜色；停用启用/删除仅本地 DEMO；未验证项保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result、分页/页码/前往页/`aria-current`；新增弹窗/详情 Drawer 焦点陷阱/Esc/遮罩关闭/焦点返回/滚动锁；必填与日期先后校验的错误摘要/首错聚焦；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位，与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；9 列宽表仅在容器内滚动、操作列 sticky；弹窗/抽屉不溢出；Logo 170×24；本地 64 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 3 设计；本页 §9.6 截图 `r5-batch3/base-project-*.png` 全部存在且为 DEMO 数据；本轮修复无视觉变化，未重拍 28 张 r5-batch3 截图；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/真实项目/人员/电话/邮箱等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 96/96 通过（三视口）；Batch 3 首轮独立 QA 709 项：700 通过 / 9 失败（2 项缺陷均不在本页），修复后独立复验 709/709 通过 + 专项修复探针 36/36；回归 Batch 2A 1236/1242、2B 1364/1370、2.1 286/292（18 项失败均为脚本过期统计基线：资源数 64、剩余真实占位 20；页面级断言全通过）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 本页首轮与复验均通过；无未关闭缺陷 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/详情 Drawer/新增弹窗/更多菜单缺陷观察；交互 `UNVERIFIED`） | 见 §9.1；D-18 旧缺陷仅记录 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/base-project.js` + `prototype/data/r5-batch3/base-project-demo.js` + 共享 `r5-list-engine.js`（E1–E9 扩展）/ `r5-batch3.css`；自测 556/556 PASS（见 §9.7）；独立 QA 首轮 709 项（700 通过/9 失败，2 项缺陷）→ 修复后独立复验 709/709 通过（本页 96/96）、专项修复探针 36/36，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；查询/详情/编辑/停用启用/删除/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
