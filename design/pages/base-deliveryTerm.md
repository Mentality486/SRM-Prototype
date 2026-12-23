# 页面级交付记录 · `base-delivery-term`（基础档案 / 交货条件；记录文件名按任务为 `base-deliveryTerm.md`）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 2B（组织树 + 基础档案主数据第二批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-23；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `base-delivery-term` / 交货条件（原页 H1 为「交货条件管理」；任务与记录文件名用 `base-deliveryTerm`，仓库导航/矩阵既有 Page Key 为 `base-delivery-term`；新 UI 视图/模块/数据键统一用 canonical `base-delivery-term`） |
| 所属模块 / 原菜单 | 基础档案 / 基础档案 > 交货条件（MENU_TREE 排序 10） |
| 原路由 / 组件 / 权限标识 | `/base/delivery-term` · `base/deliveryTerm/index` · `base:deliveryTerm:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「基础档案 > 交货条件」→ `data-view="base-delivery-term"` / `#view-base-delivery-term` / `data-page-key="base-delivery-term"`；导航 leaf id `base-delivery-term` 的 `data-view-target` 由 `real-placeholder` 映射为 `base-delivery-term`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（页头 + 3 字段筛选 + 8 列 + 10条/页分页）+ 只读详情 Drawer（B3，**顶部说明 + 9 字段**）+ 行内「更多」菜单（**停用/启用按行状态渲染，修复 D-18 模板缺陷** + 删除）+ B4 新增表单（短 Modal 520px，D-16 5 字段短表单，含字数计数） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-23） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 列表字段/筛选/列/按钮/分页来自 `FUNCTION_INVENTORY.md` 行 + raw（`VERIFIED`），**列表页截图 `base-deliveryTerm.png` 为 404 页面（证据缺口）**；详情 Drawer 顶部说明 + 字段、新增弹窗 5 字段与计数、更多菜单模板文本缺陷 `VERIFIED`；查询/详情/编辑/停用启用/删除/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-23（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 基础档案表·交货条件行、§2 详情「交货条件详情」、§3 新增交货条件、§3b 更多菜单、§3c 状态选项；`raw/pages/base-deliveryTerm-ex.txt`、`raw/v2/detail-base-deliveryTerm.txt`、`raw/v2/add-base-deliveryTerm.txt`、`raw/v2/more-base-deliveryTerm.txt`、`raw/v2/opts-base-deliveryTerm.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | **`screenshots/base-deliveryTerm.png` 实际为 404 页面（「404 抱歉,您访问的页面不存在」+「返回首页」按钮）——列表页截图证据缺口**；`add-base-deliveryTerm.png`（新增弹窗，背景可见列表页 H1「交货条件管理」、筛选卡与 3 行表格轮廓，部分被弹窗遮挡）、`detail-base-deliveryTerm.png`（详情 Drawer）、`more-base-deliveryTerm.png`（更多菜单：模板文本缺陷）；截图含真实条件编码/名称/说明，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察（清单 + raw；截图缺失） | 标题/面包屑「交货条件」/「基础档案>交货条件」；H1「交货条件管理」（见 add 截图背景）；筛选：条件编码[input ph=条件编码]、条件名称[input ph=条件名称]、状态[select ph=全部；选项 正常/停用] + 「搜索」「重置」；「+ 新增交货条件」主按钮（见 add 截图背景右上）；表格 **8 列**：ID、条件编码、条件名称、交货说明、状态、**更新时间、创建时间**（更新在前、创建在后）、操作；首屏 3 行（清单）；分页「共 3 条 10条/页 1 前往 页」；状态 Tag「正常」；行内「详情」「编辑」「更多」；列表页各列实际可见性/布局因截图 404 未能核对（`UNVERIFIED`）；顶部多页签 + 手风琴侧栏（清单阶段确认）（清单/raw `VERIFIED` 字段；页面布局 `UNVERIFIED`） |
| 详情 Drawer「交货条件详情」 | 右侧抽屉，标题「交货条件详情」+ 关闭 X；**顶部说明**「后端未提供下游引用统计接口，本页不展示被引用次数；后端也未提供交货周期/交货地点/运输方式等字段。」；只读键值表 9 项：条件编码、条件名称、交货说明、状态（Tag 正常）、备注、创建者、创建时间、更新者、更新时间；无底部按钮（`VERIFIED` 字段/结构） |
| 新增交货条件弹窗（仅打开后取消）及更多菜单 | 弹窗「新增交货条件」，2 列（约 640px）：条件编码[input ph=留空则按编码规则 BDT 自动生成，计数 0 / 32]、`*条件名称`[input ph=请输入条件名称，计数 0 / 100]、状态[radio 正常(默认)/停用]、交货说明[textarea 整行，ph=如: 供应商送货至指定仓库，计数 0 / 500]、备注[textarea 整行，计数 0 / 500]；底部「取消」「确定」；「更多」菜单首项为**未解析模板文本** `{ row.status === '0' ? '停用' : '启用' }` +「删除」（旧系统缺陷，仅打开查看）（`VERIFIED` 结构/计数/缺陷观察） |
| 证据差异与限制 | **列表页截图 404**：列表布局/列可见性/列宽/折叠等无法直接观察，不据此编造 UX 缺陷；列表结构以 `FUNCTION_INVENTORY.md` 行 + raw + add 截图背景为准；H1「交货条件管理」与菜单「交货条件」两套名称；副标题存在但被弹窗遮挡不可完整读取 → 新 UI 用中性说明（`UNVERIFIED`）；**D-18 旧缺陷**：更多首项模板文本（仅记录，新 UI 按行状态正常渲染 停用/启用，不声称修复旧系统）；筛选主按钮「搜索」→ 按 D-01 统一「查询」；编辑/停用启用/删除/查询/分页/提交结果未采集（`UNVERIFIED`）；不抄录真实数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 基础档案 > 交货条件；`/base/delivery-term`；`base:deliveryTerm:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 标题/面包屑 | 标题/面包屑「交货条件」/「基础档案>交货条件」；H1「交货条件管理」（add 截图背景）；副标题被遮挡未采集 | 页面加载 | `base-deliveryTerm-ex.txt`；`add-base-deliveryTerm.png` | 标题/面包屑 `VERIFIED`；副标题 `UNVERIFIED` |
| `F-03` | 筛选：条件编码 | 文本输入，ph=条件编码 | 筛选卡 | `base-deliveryTerm-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：条件名称 | 文本输入，ph=条件名称 | 筛选卡 | `base-deliveryTerm-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：状态 | 下拉 ph=全部；选项 正常/停用 | 筛选卡 | `opts-base-deliveryTerm.txt` | `VERIFIED` 选项 |
| `F-06` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `FUNCTION_INVENTORY.md`；`base-deliveryTerm-ex.txt` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-07` | 新增交货条件入口 + 弹窗 | 「+ 新增交货条件」；弹窗 5 字段（1 必填；条件编码自动生成 BDT；状态 radio；交货说明/备注 textarea 带计数 0/500；条件编码 0/32、名称 0/100）+ 取消/确定；仅打开/取消 | 页头 | `add-base-deliveryTerm.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格列 | 8 列：ID、条件编码、条件名称、交货说明、状态、更新时间、创建时间、操作 | 主内容区 | `base-deliveryTerm-ex.txt` | `VERIFIED`（列清单；布局 `UNVERIFIED`） |
| `F-09` | 状态标签 | 状态列 Tag「正常」（详情亦见） | 状态列 | `detail-base-deliveryTerm.png`；§1 行记录 | `VERIFIED`（已观察） |
| `F-10` | 详情入口 + Drawer | 行内「详情」→ 右侧 Drawer「交货条件详情」顶部说明 + 9 字段，无按钮 | 操作列 | `detail-base-deliveryTerm.png`；§2 | `VERIFIED` 结构 |
| `F-11` | 行内编辑 | 行内「编辑」（未点击；表单/回填未采集） | 操作列 | `FUNCTION_INVENTORY.md`；`base-deliveryTerm-ex.txt` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-12` | 更多菜单（停用/启用 + 删除） | 行内「更多▾」→ 首项为未解析模板文本（旧缺陷 D-18）+「删除」；真实渲染/点击未采集 | 操作列 | `more-base-deliveryTerm.png`；§3b | `VERIFIED` 缺陷观察 / 流程 `UNVERIFIED` |
| `F-13` | 分页 | 共 3 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | `FUNCTION_INVENTORY.md`；`base-deliveryTerm-ex.txt` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-14` | 权限/可见性 | `base:deliveryTerm:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-15` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-16` | 全局 Shell | 顶部多页签「交货条件」；手风琴侧栏 | 全局框架 | `base-deliveryTerm-ex.txt`；`add-base-deliveryTerm.png` 背景 | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 更多菜单（D-18） | 更多菜单首项显示未解析模板文本 `{ row.status === '0' ? '停用' : '启用' }`，用户无法阅读 | 高 | `more-base-deliveryTerm.png`；§3b | 新 UI 按行状态正常渲染「停用/启用」（D-18）：正常行「停用」、停用行「启用」；旧系统缺陷仅记录，不声称修复旧系统 |
| `UX-02` | 列表页截图缺失（证据限制） | `base-deliveryTerm.png` 为 404 页面，列表布局/列可见性/列遮挡无法核对；不据此编造具体布局缺陷 | —（证据缺口） | `base-deliveryTerm.png`（404） | 按清单 8 列设计宽表容器滚动 + 可聚焦 + 阴影提示与 sticky 操作列候选（与同类基础档案页一致）；Prototyper 实现后补充真实截图复核；记录 `UNVERIFIED` |
| `UX-03` | 新增弹窗 | 5 字段 2 列窄弹窗：字数计数器（0 / 32、0 / 100、0 / 500）紧贴输入框右侧，信息拥挤；交货说明/备注无分组、无错误摘要证据 | 低 | `add-base-deliveryTerm.png` | 按 D-16 短表单用 Modal 520px 单列 + 2 分组（基本信息/说明与备注）+ label 在上 + 计数器置于字段右下；错误摘要 + 首错聚焦（容器宽度收窄为待确认差异） |
| `UX-04` | 详情 Drawer | 顶部说明为长段文字（引用统计/未提供字段）紧贴标题下，字段区无分组；「备注」与「更新时间」等字段位于长说明之后 | 低 | `detail-base-deliveryTerm.png` | 保留顶部说明原文（`.notice` 置顶，最小引擎扩展 noticePosition:'top'）；9 字段等宽键值表，移动端全宽 |
| `UX-05` | 列顺序 | 8 列中「更新时间」位于「创建时间」之前（与其他基础档案页「创建时间在前」不同），易误读 | 低 | `base-deliveryTerm-ex.txt` | 保留证据列顺序（更新时间先、创建时间后）；两列等宽时间格式 + 列名清晰 |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A 共享引擎（`prototype/pages/r5-list-engine.js`、`data-r5a-*`），所需最小扩展见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="base-delivery-term" id="view-base-delivery-term" data-page-key="base-delivery-term" data-demo-view="true" hidden>`；面包屑「基础档案 / 交货条件」；`data-perm="base:deliveryTerm:list"` 只作元数据（D-14）。
- `.page-head`（保留原页头结构）：Eyebrow `BASE · DELIVERY TERMS`、H1「交货条件管理」、说明「交货条件编码、名称与交货说明维护（本地静态原型，全部为 DEMO 演示数据；原页面副标题被遮挡未采集）。」、`DEMO 演示数据` 徽标；右侧主操作「新增交货条件」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（3 字段 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（`10条/页` 下拉，仅已采集 10 条/页选项）；行内「详情」→ 详情 Drawer；「更多」→ 菜单（停用/启用 + 删除）。无独立按钮条。
### 9.4.2 筛选与表格（8 列 + 更多，D-18 正常渲染）
- 筛选：`[name="termCode"]` input（ph=条件编码）、`[name="termName"]` input（ph=条件名称）、`[name="status"]` select（全部/正常/停用，§3c 原样）；查询/重置回第 1 页；Enter 提交。
- 8 列全保留、**列顺序严格按证据（更新时间在创建时间之前）**：ID（muted 等宽）、条件编码（mono 定宽）、条件名称（主文本弹性截断）、交货说明（弹性截断 + `title`）、状态（`.tag-success 正常` / `.tag-neutral 停用`）、更新时间（等宽）、创建时间（等宽）、操作（`.is-actions` 右对齐，sticky right 候选，单行紧凑）。
- 行操作：`详情`（`detail`）、`编辑`（`edit`）、`更多`（`more`）；更多菜单 `#r5a-more-menu`：① **`停用`（正常行）/`启用`（停用行）**——按行状态渲染，修复旧系统模板文本缺陷（D-18）；② `删除`（danger + 分隔线）；Esc/外点关闭并返回触发按钮。
- DEMO：12 条中性记录（`DEMO_DT_01…12`、`示例交货条件 01…12`、`示例交货说明 01…12`、状态 正常×10/停用×2、更新时间示例、创建时间示例、备注「示例备注（DEMO）」、创建者「示例创建者」、更新者 `-`）；10 条/页 → 2 页（原页 3 条，DEMO 扩充仅用于演示分页）；分页「共 N 条（DEMO）」+ `10条/页` + 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。
### 9.4.3 详情 Drawer（只读，顶部说明 + 9 字段，B3）
- `#deliveryterm-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="deliveryterm-drawer-title"][hidden]`，右侧滑出，宽 `min(480px,100vw)`，body 内滚动；触发 `[data-r5a-row-action="detail"]`。
- 标题「交货条件详情」+ 关闭 X；**顶部 `.notice`（先于字段区，顺序对齐 §2）**：「后端未提供下游引用统计接口，本页不展示被引用次数；后端也未提供交货周期/交货地点/运输方式等字段。」；只读键值表 9 项：条件编码、条件名称、交货说明、状态（Tag）、备注、创建者、创建时间、更新者、更新时间；**无底部按钮、无编辑控件、无虚构引用统计/交期字段**；Esc/遮罩/X 关闭并焦点返回「详情」；滚动锁。
### 9.4.4 新增交货条件弹窗（短 Modal 520px，D-16 5 字段）与安全占位
- `#deliveryterm-modal.modal`（`min(520px,100%)` 单列；原弹窗约 640px，按 D-16 短表单收窄为待确认差异），body 内滚动；表单 `#deliveryterm-form[data-r5a-form="base-delivery-term"]`，2 组：**基本信息**：条件编码（input，ph=留空则按编码规则 BDT 自动生成；maxlength=32，右下计数 `0 / 32`；帮助「留空将按编码规则 BDT 自动生成（真实规则未采集，UNVERIFIED）。」）、`*条件名称`（input，ph=请输入条件名称；maxlength=100，计数 `0 / 100`）、状态（radio 正常[默认]/停用）；**说明与备注**：交货说明（textarea，rows=3，ph=如: 供应商送货至指定仓库，maxlength=500，计数 `0 / 500`）、备注（textarea，rows=3，maxlength=500，计数 `0 / 500`）。
- 校验与提交：1 项必填（条件名称）；长度上限来自界面计数器（32/100/500，`VERIFIED` 文本），前端以 `maxlength` + 必填演示（真实后端校验 `UNVERIFIED`）；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#deliveryterm-note-modal` 只读提示「编辑交货条件（未采集）」，按钮「知道了」，焦点返回；不复用新增弹窗冒充编辑。
- **更多·停用/启用**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「停用交货条件（演示）」/「启用交货条件（演示）」，描述含「真实启停规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存切换状态 + Toast「示例反馈：已更新本地 DEMO 状态（不执行真实操作）」。**更多·删除**：确认标题「删除交货条件（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」。
### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch2b/base-delivery-term-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH2B_DEMO['base-delivery-term']）
window.SRM_R5_BATCH2B_DEMO = window.SRM_R5_BATCH2B_DEMO || {};
window.SRM_R5_BATCH2B_DEMO['base-delivery-term'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { status: [{ value: '', label: '全部' }, { value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  rows: [ { id: 1, termCode: 'DEMO_DT_01', termName: '示例交货条件 01', deliveryDesc: '示例交货说明 01', status: '0', updatedAt: '2026-12-21 10:00:00（示例）', createdAt: '2026-12-20 09:00:00（示例）', remark: '示例备注（DEMO）', creator: '示例创建者', updater: '-', demo: true } /* …02–12；正常×10/停用×2 */ ],
  form: { statusOptions: [{ value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  detail: { kind: 'drawer', drawerId: 'deliveryterm-drawer', title: '交货条件详情', noticePosition: 'top', notice: '后端未提供下游引用统计接口，本页不展示被引用次数；后端也未提供交货周期/交货地点/运输方式等字段。' },
  moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }]
});
```
### 9.4.6 共享引擎复用与最小扩展（供 Prototyper lead）
- **分工**：复用 `prototype/pages/r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射；每页 worker 只写 `prototype/pages/base-delivery-term.js` 与 `prototype/data/r5-batch2b/base-delivery-term-demo.js`。
- **最小引擎扩展**：`①` `getData` 兼容 `window.SRM_R5_BATCH2B_DEMO`（`storeKey:'r5-batch2b'`）；`②` `detail.noticePosition:'top'|'bottom'`（默认 `bottom`；本页设 `top`，在字段网格之前渲染既有 `.notice`，复用现有 DOM 结构与样式）；其余沿用现有能力：3 字段筛选、8 列、`pagination:{pageSize:10, pageSizes:[10]}`、`rowActions:['detail','edit','more']`、`moreMenu.toggleStatus`（已按行状态渲染 停用/启用，满足 D-18）、`detail` fields 9 + notice、`create` 5 字段（input/textarea/radio + `maxlength`/`counter`，Modal 520）、`notes.edit`。**无需新 hook/新字段类型。**
- **本页 hooks**：根 `[data-r5a-page="base-delivery-term"]`；筛选 `form[data-r5a-filter="base-delivery-term"]`（`name="termCode"|"termName"|"status"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count="base-delivery-term"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="base-delivery-term"]`/`[data-r5a-tbody="base-delivery-term"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="base-delivery-term"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size="base-delivery-term"]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"|"edit"|"more"][data-row-id]`；更多 `#r5a-more-menu[data-r5a-more-menu="base-delivery-term"]` 项 `[data-r5a-more-action="toggleStatus"|"delete"]`；详情 `#deliveryterm-drawer[data-r5a-drawer="base-delivery-term"]`（顶部 `[data-r5a-detail-notice]`）；新增 `[data-r5a-action="open-create"]` → `#deliveryterm-modal`/`#deliveryterm-form`（字段 `#deliveryterm-f-termCode|termName|status|deliveryDesc|remark`）；提示 `#deliveryterm-note-modal`；确认 `#r5a-confirm-modal`。配置：`pageKey:'base-delivery-term', prefix:'deliveryterm', breadcrumb:['基础档案','交货条件'], perm:'base:deliveryTerm:list', filter, columns[8], statusMap, pagination:{pageSize:10, pageSizes:[10]}, rowActions:['detail','edit','more'], moreMenu:[{key:'toggleStatus'},{key:'delete',tone:'danger'}], create:{modalId:'deliveryterm-modal', width:520, fields[5]}, detail:{drawerId:'deliveryterm-drawer', fields[9], noticePosition:'top'}, noteDialogs:['edit'], demoDataKey:'base-delivery-term'`。
### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 8 列全部可达（容器滚动 + 阴影提示）；1024×900 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、Drawer 全宽、弹窗全宽、更多菜单边缘内收、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+颜色、文本域计数与 `aria-describedby` 关联、更多菜单 `role="menu"`/`menuitem` + 键盘 + Esc + 焦点返回、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗/抽屉脚注「字段结构已采集（VERIFIED）；列表页截图 404（证据缺口），交互/提交行为未验证（UNVERIFIED）」；条件编码/名称/说明全为中性 DEMO 值。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：列表页真实布局/列可见性/列宽（截图 404，未核对）；副标题完整文案；查询/分页/重置结果；详情 Drawer 真实数据完整性；编辑表单与回填；停用/启用/删除确认与结果；新增提交校验/成功失败反馈；条件编码 BDT 自动生成/唯一性、名称/长度上限后端校验；其他角色权限；真实数据值。待 owner 确认（不阻塞）：新增弹窗由原约 640px 收窄至 520px（D-16 短表单）；8 列 sticky 操作列 + 容器滚动；更新时间先于创建时间的列顺序按证据保留；详情顶部说明（noticePosition:'top'）；DEMO 12 条分页。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 基础档案 > 交货条件；`/base/delivery-term`；`base:deliveryTerm:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-base-delivery-term`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | 标题/面包屑「交货条件」；H1「交货条件管理」；副标题未采集 | 标题/面包屑 | `.page-head` H1「交货条件管理」+ 中性说明 +「新增交货条件」+ DEMO 徽标；面包屑「基础档案 / 交货条件」 | 视图切换同步 | 保留标题/面包屑与 H1 两套名称；副标题用中性说明（原文案 UNVERIFIED） | 覆盖 | 标题 `VERIFIED` / 副标题 `UNVERIFIED` |
| `F-03` | 筛选：条件编码 input（ph=条件编码） | 关键字筛选 | `input[name="termCode"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：条件名称 input（ph=条件名称） | 关键字筛选 | `input[name="termName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：状态下拉（全部；正常/停用） | 枚举筛选 | `select[name="status"]`（全部/正常/停用） | 查询联动；重置回「全部」 | 保留 + 显式「全部」 | 覆盖 | `VERIFIED` |
| `F-06` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-07` | 「+ 新增交货条件」→ 5 字段弹窗（编码 BDT/名称/状态/交货说明/备注 + 计数） | 创建交货条件 | `#deliveryterm-modal`（520px 单列，2 分组）；5 字段一一对应，计数 32/100/500 | 1 必填 + 长度上限 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段/计数语义；短 Modal（UX-03，宽度差异待确认） | 覆盖 5/5 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-08` | 表格 8 列（更新时间在创建时间前） | 列表展示 | `.data-table[data-r5a-table="base-delivery-term"]` 8 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；8 列可达 | 保留列/顺序（更新时间先于创建时间，UX-05） | 覆盖 8/8 | `VERIFIED` 列清单 / 布局 `UNVERIFIED` |
| `F-09` | 状态 Tag「正常」 | 状态展示 | `.tag-success 正常` / `.tag-neutral 停用` | 按 DEMO 渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-10` | 行内「详情」→ Drawer「交货条件详情」顶部说明 + 9 字段 | 只读详情 | `#deliveryterm-drawer`（右侧 Drawer，480px，顶部说明 + 只读 9 项，无按钮） | 点击「详情」打开；Esc/遮罩/X 关闭并返回焦点 | 保留顶部说明/字段顺序（noticePosition:'top'，UX-04） | 覆盖 9/9 项 | `VERIFIED` 结构 |
| `F-11` | 行内「编辑」 | 行编辑（未采集） | `.link-btn` 编辑 → `#deliveryterm-note-modal` 只读提示 | 仅提示「编辑表单/回填未采集（UNVERIFIED）」 | 保留入口 + 安全占位 | 覆盖（安全占位） | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-12` | 行内「更多▾」→ 停用/启用（旧模板文本）+ 删除 | 启停/删除（未点击；旧 D-18 缺陷） | `[data-r5a-row-action="more"]` → `#r5a-more-menu`：首项按行状态显示「停用」/「启用」、删除（danger） | 停用↔启用/删除 → 确认 Modal + 本地 DEMO 状态切换/移除 + Toast | **修复 D-18 模板文本**（新 UI 正常渲染 停用/启用）；保留菜单项 + danger 分隔（UX-01） | 覆盖 2/2 | 缺陷 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-13` | 分页（共 3 条/10条/页/页码/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；筛选回页 1 | 保留含每页条数下拉（仅已采集选项） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-14` | 权限 `base:deliveryTerm:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-15` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-16` | 顶部多页签「交货条件」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-delivery-term-1440x1000.png` | `#view-base-delivery-term` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch2b/base-delivery-term-390x844.png` | `#view-base-delivery-term` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2b/base-delivery-term-top-note-drawer-1440x1000.png` | `#view-base-delivery-term` 弹窗/抽屉/树/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 2B 八页验收 **786/786 PASS**（每视口 262 项；1440×1000 / 1024×900 / 390×844 全通过）；同轮回归 **234/234 PASS**（每视口 78 项：Batch 2A 8 页引擎核心 + Batch 2.1 用户管理 + Batch 1 核心 + foundation/design-demo）。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗或 Drawer/校验/焦点/行操作/更多菜单/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 3 字段筛选、8 列（更新时间在创建时间之前）；更多菜单停用/启用按行状态渲染；详情 Drawer 顶部说明（先于字段）+ 9 字段无按钮；520px 短 Modal 5 字段 2 组，4 个计数器 0/32、0/100、0/500×2 实时更新。三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：更新时间先于创建时间、顶部说明 Drawer、5 字段 520px、计数器 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | canonical `base-delivery-term` 导航/面包屑/H1/`data-perm="base:deliveryTerm:list"`；3 筛选；8 列且更新时间列在创建时间列前；更多停用/启用正常无模板文本；详情 Drawer 顶部说明（后端未提供下游引用统计/交货周期/交货地点/运输方式）+ 9 字段；520px 5 字段新增（编码留空 BDT/计数 0/32、*条件名称/0/100、状态 radio、交货说明/0/500、备注/0/500）；10 条/页下拉；真实写入/编辑回填/提交结果/其他角色权限等未验证项保持 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；未验证行为未冒充真实；写入类操作仅只读提示/确认弹窗/本地 DEMO 安全占位；D-18 缺陷页新 UI 正常按行状态渲染「停用/启用」、无 `{ row.status` 模板文本 |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置（按页证据）；三视口实测行操作 Modal/Drawer 取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁；新增表单必填/自定义校验/错误摘要/首错聚焦/有效提交仅 Toast 不写表格；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位且与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表/表格仅在容器内滚动、sticky 操作列；弹窗/抽屉不溢出；Logo 170×24；本地 49 个 `file://` 资源（文档、CSS、JS、8 页数据模块、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 2B 设计；本页 §9.6 截图全部存在且为 DEMO 数据；28 张 r5-batch2b 截图均为 DEMO（无视觉变化未重拍，引用完整）；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实公司/部门/工厂/仓库/物料/人员/电话/金额/税率等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch 2A/2.1/1 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 166/166 通过（三视口）；首轮独立 QA 1370 项：1364 通过、2 页缺陷（taxRate/paymentTerm）；修复后独立复核 1370/1370 全通过 + 修复专项 48/48；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23；无凭据/外部请求/真实写入 |
| 缺陷与复验记录 | `QA-01 共享回归` | 本页无自身缺陷；共享引擎修复未影响本页 8 列顺序/顶部说明 Drawer/更多菜单/新增表单；三视口 166/166 通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（清单/详情 Drawer/新增弹窗/更多菜单缺陷观察）；**列表页截图 404（证据缺口）**；交互 `UNVERIFIED` | 见 §9.1；D-18 旧缺陷仅记录 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-23） | 本地静态原型完成：`prototype/pages/base-deliveryTerm.js` + `prototype/data/r5-batch2b/base-deliveryTerm-demo.js` + 共享 `r5-list-engine.js`（E1–E10 扩展）/ `r5-batch2b.css`；自测 786/786 PASS（见 §9.7）；独立 QA 首轮 1370 项（1364 通过/2 页缺陷）→ 修复后独立复核 1370/1370 通过（本页 166/166，修复专项 48/48），详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`（列表布局 `UNVERIFIED`，截图 404 证据缺口）；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实写入/编辑回填/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
