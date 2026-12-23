# 页面级交付记录 · `base-company`（基础档案 / 公司管理）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 2A（标准列表/配置页批量设计）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-23；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要
| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `base-company` / 公司管理 |
| 所属模块 / 原菜单 | 基础档案 / 基础档案 > 公司管理 |
| 原路由 / 组件 / 权限标识 | `/base/company` · `base/company/index` · `base:company:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「基础档案 > 公司管理」→ `data-view="base-company"` / `#view-base-company` / `data-page-key="base-company"`；导航项 `data-view-target` 由 `real-placeholder` 映射为 `base-company`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | B2 标准列表页（页头 + 筛选 + 11 列宽表 + 10条/页分页）+ 只读详情 Drawer（B3）+ 行内「更多」菜单（停用/删除，B7）+ B4 新增表单（宽 Modal 820px，D-16 10 字段中等表单） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-23） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统页头/筛选/11 列/行操作/更多菜单项/详情 Drawer 字段/新增弹窗 10 字段与帮助文本 `VERIFIED`（详情行标注 PARTIAL）；查询/详情滚动、编辑/停用/删除/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-23（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新） |

## 9.1 原系统页面证据
| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 基础档案表·公司管理行、§2 详情「公司详情」、§3 新增公司、§3b 更多菜单、§3c 状态选项；`raw/pages/base-company-ex.txt`、`raw/det-base-company.txt`、`raw/v2/add-base-company.txt`、`raw/v2/more-base-company.txt`、`raw/v2/opts-base-company.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/base-company.png`（列表，1 行）、`detail-base-company.png`（详情 Drawer）、`add-base-company.png`（新增弹窗）、`more-base-company.png`（更多菜单）；截图含真实公司名称/编码/信用代码/地址/联系人/电话，本记录与原型不抄录（`VERIFIED`） |
| 列表页观察 | 页头 H1「公司管理」+ 副标题「公司主数据：编码、全称、业务角色（供应商/客户/两者）与联系信息」+ 右上「+ 新增公司」主按钮；筛选：公司编码[input ph=公司编码]、公司全称[input ph=公司全称]、状态[select ph=全部；选项 正常/停用]；主按钮截图文案「查询」（清单记为「搜索」，见差异）、「重置」；表格 11 列：ID、公司编码、公司全称、业务角色、公司简称、信用代码、联系人、联系电话、状态、创建时间、操作；**1440 截图仅见 ID/公司编码/公司全称/业务角色/公司简称/信用代码（截断）与右侧操作列，联系人/联系电话/状态/创建时间 4 列未显示**；首屏 1 行；业务角色 Tag「供应商」（蓝）；操作列「详情」「编辑」+「更多▾」（两行排布）；分页「共 1 条 10条/页 1 前往 页」（含每页条数下拉）；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 详情 Drawer「公司详情」 | 右侧抽屉（约 480px 宽），标题「公司详情」+ 关闭 X；只读键值表 14 项：公司编码、公司全称、业务角色（Tag）、公司简称、统一社会信用代码、注册地址、联系人、联系电话、状态（Tag 正常）、备注、创建者、创建时间、更新者、更新时间；底部说明「关联工厂：后端未提供按公司统计关联工厂数量的接口，本页不展示统计数字（可在工厂管理中按所属公司筛选核对）。」；无底部按钮（`VERIFIED` 字段/结构；行标注 PARTIAL） |
| 新增公司弹窗（仅打开后取消）及更多菜单 | 弹窗「新增公司」，2 列（约 640px 宽）：公司编码[input ph=留空则按编码规则自动生成]、`*公司全称`[input ph=请输入公司全称]、业务角色[select，截图选中「供应商」，下方帮助「业务角色是该公司的往来身份，不是企业法律形态（集团总部/有限公司/分公司）。」]、公司简称[input ph=请输入公司简称]、统一社会信用代码[input ph=18 位统一社会信用代码]、注册地址[input ph=请输入注册地址]、联系人[input ph=请输入联系人]、联系电话[input ph=请输入联系电话]、状态[radio 正常(默认)/停用]、备注[textarea 0/500]；底部「取消」「确定」。「更多」菜单项仅「停用」「删除」（仅打开查看未点击）（`VERIFIED` 结构/选项文本） |
| 证据差异与限制 | 主按钮文案：截图「查询」vs 清单「搜索」（新 UI 按 D-01 统一「查询」）；筛选状态下拉 placeholder 为「全部」（含「全部」）；`raw` filters 末项 `"[]"` 为残留；详情行标注 PARTIAL（无关联工厂统计接口、备注/更新者等空值），字段结构以 §2 VERIFIED 为准；业务角色完整选项未逐一打开（弹窗见「供应商」、副标题文本见「供应商/客户/两者」），选项列表标 `UNVERIFIED`；编辑表单/停用/删除/查询/分页/提交结果未采集（`UNVERIFIED`）；不抄录真实数据值 |

## 9.2 原页面功能清单
| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 基础档案 > 公司管理；`/base/company`；`base:company:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 页头/面包屑 | H1「公司管理」+ 副标题（业务角色说明）+ 主按钮「+ 新增公司」；面包屑「基础档案>公司管理」 | 页面加载 | `base-company.png` | `VERIFIED` |
| `F-03` | 筛选：公司编码 | 文本输入，ph=公司编码 | 筛选卡 | `base-company-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：公司全称 | 文本输入，ph=公司全称 | 筛选卡 | `base-company-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：状态 | 下拉 ph=全部；选项 正常/停用 | 筛选卡 | `opts-base-company.txt`；`base-company.png` | `VERIFIED` 选项 |
| `F-06` | 查询/重置 | 「查询」（截图）/「重置」按钮 | 筛选卡 | `base-company.png`；`FUNCTION_INVENTORY.md` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-07` | 新增公司入口 | 页头右上「+ 新增公司」主按钮 | 页头 | `base-company.png` | `VERIFIED` |
| `F-08` | 新增公司弹窗 | 10 字段（1 必填；业务角色 select + 帮助文本；状态 radio；备注 0/500）+ 取消/确定；仅打开/取消 | 「+ 新增公司」 | `add-base-company.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-09` | 表格列 | 11 列：ID、公司编码、公司全称、业务角色、公司简称、信用代码、联系人、联系电话、状态、创建时间、操作 | 主内容区 | `base-company-ex.txt` | `VERIFIED` |
| `F-10` | 业务角色标签 | 业务角色列 Tag（示例观察「供应商」，蓝） | 业务角色列 | `base-company.png`；`detail-base-company.png` | `VERIFIED`（已观察「供应商」） |
| `F-11` | 状态标签 | 状态列 Tag「正常」（详情亦见） | 状态列 | `detail-base-company.png` | `VERIFIED`（已观察） |
| `F-12` | 详情入口 + Drawer | 行内「详情」→ 右侧 Drawer「公司详情」14 字段 + 底部关联工厂说明，无按钮 | 操作列 | `detail-base-company.png`；§2 | `VERIFIED` 结构（行标注 PARTIAL） |
| `F-13` | 行内编辑 | 行内「编辑」（未点击；表单/回填未采集） | 操作列 | `FUNCTION_INVENTORY.md`；`base-company.png` | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-14` | 更多菜单 | 行内「更多▾」→ 下拉菜单项「停用」「删除」（仅打开查看未点击） | 操作列 | `more-base-company.png`；§3b | `VERIFIED` 菜单项 / 流程 `UNVERIFIED` |
| `F-15` | 分页 | 共 1 条、10条/页（下拉）、1 页、上一页/下一页、前往页 | 表格底部 | `base-company.png` | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-16` | 权限/可见性 | `base:company:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-17` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error | — | §7 | `UNVERIFIED`（设计补充） |
| `F-18` | 全局 Shell | 顶部多页签「公司管理」；手风琴侧栏 | 全局框架 | `base-company.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题
| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 11 列表格在 1440 下仅见前 6 列（信用代码截断）+ 右侧固定操作列，**联系人/联系电话/状态/创建时间 4 列完全不可见**且无可见横向滚动提示 | 高 | `base-company.png`（截图可见列 vs DOM 11 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right 紧凑单行；保证 11 列全部可达，390 下仅容器滚动 |
| `UX-02` | 操作列 | 「详情」「编辑」+「更多▾」排成两行，撑高行高；更多菜单覆盖分页区域 | 中 | `base-company.png`；`more-base-company.png` | 操作列单行紧凑（窄屏可换行）；更多菜单用现有 `.dropdown` 组件并避免遮挡分页（自动翻转/边缘内收） |
| `UX-03` | 新增弹窗 | 窄标签列导致「统一社会信用代码」换行成两行；业务角色帮助文字挤在窄列内折成多行；标签右对齐无分组 | 中 | `add-base-company.png` | 宽 Modal 820px + 4 分组 + label 在上；统一社会信用代码/业务角色帮助文本整行显示；错误摘要 |
| `UX-04` | 筛选按钮 | 主按钮截图文案「查询」与清单「搜索」不一致（同系统他页「搜索」居多） | 低 | `base-company.png`；`FUNCTION_INVENTORY.md` | 依 D-01 统一「查询」「重置」；状态下拉保留显式「全部」 |
| `UX-05` | 更多菜单 | 「停用」与「删除」两项同级、无危险语义区分；真实点击流程未采集 | 中 | `more-base-company.png` | 删除项 danger 样式 + 分隔线；停用/启用按行状态正常渲染（D-18 语义，PROPOSED）；两者均二次确认 + 本地 DEMO 演示，不真实写入 |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；共享列表页引擎与页面模块契约见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="base-company" id="view-base-company" data-page-key="base-company" data-demo-view="true" hidden>`；面包屑「基础档案 / 公司管理」；`data-perm="base:company:list"` 只作元数据（D-14）。
- `.page-head`（保留原页头结构）：Eyebrow `BASE · COMPANIES`、H1「公司管理」、说明「公司主数据：编码、全称、业务角色（供应商/客户/两者）与联系信息（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧主操作「新增公司」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（公司编码/公司全称/状态 + 查询/重置）→ 表格卡（工具行计数「共 N 条（DEMO）」`aria-live`）→ 分页（含 `10条/页` 下拉，仅已采集 10 条/页选项）；行内「详情」→ 详情 Drawer；「更多」→ 菜单（停用/删除）。无独立按钮条。

### 9.4.2 筛选与表格（11 列宽表 + 更多）
- 筛选：`[name="companyCode"]` input（公司编码，ph=公司编码）、`[name="companyName"]` input（公司全称，ph=公司全称）、`[name="status"]` select（全部/正常/停用，§3c 原样）；查询/重置回第 1 页；Enter 提交。
- 11 列全保留、顺序不变：ID（muted 等宽，定宽）、公司编码（mono，定宽不换行）、公司全称（弹性截断 + `title`）、业务角色（分类 Tag：供应商 `.tag-info` / 客户 `.tag-neutral` / 两者 `.tag-warning`）、公司简称（弹性截断）、信用代码（等宽 mono，截断 + `title`）、联系人、联系电话（等宽，DEMO 为 `138****0001` 掩码占位）、状态（`.tag-success 正常` / `.tag-neutral 停用`）、创建时间（等宽）、操作（`.is-actions` 右对齐，sticky right 候选，单行紧凑）。
- 行操作：`详情`（`.link-btn`，`detail`）、`编辑`（`.link-btn`，`edit`）、`更多`（`.link-btn`/`.dropdown-toggle`，`more`，`aria-haspopup="menu"`/`aria-expanded`）。
- 更多菜单（仅本页与 base-group 有）：`#r5a-more-menu[role="menu"]`（引擎共享弹出层）；项：① `停用`（正常行）/`启用`（停用行）（D-18 语义，PROPOSED；原仅观察到「停用」）；② `删除`（danger，分隔线）。点击项 → 对应确认 Modal（见 §9.4.4）；Esc/外点关闭并返回触发按钮。
- DEMO：12 条中性记录（`DEMO_CO_01…12`、`示例公司 01…12`、业务角色 供应商×6/客户×3/两者×3、简称 `示例简称 01…12`、信用代码 `91300000DEMO000001…12`（18 位 DEMO 串）、联系人 `示例联系人 01…12`、电话 `138****0001…`、状态 正常×9/停用×3、创建时间示例、注册地址 `示例注册地址 01…12`、备注「示例备注（DEMO）」、创建者「示例创建者」、更新者 `-`）；10 条/页 → 2 页（原页 1 条，DEMO 扩充仅用于演示 11 列滚动、更多/详情与分页）；分页「共 N 条（DEMO）」+ `10条/页` + 页码/前往页（`aria-current="page"`）。
- 状态：Loading 骨架 / Empty / No-result（含重置）/ Error+重试示例。

### 9.4.3 详情 Drawer（只读，B3）
- `#company-drawer.drawer[role="dialog"][aria-modal="true"][aria-labelledby="company-drawer-title"][hidden]`，右侧滑出，宽 `min(480px,100vw)`（窄屏全宽），body 内滚动；触发 `[data-r5a-row-action="detail"]`。
- 标题「公司详情」+ 关闭 X（`aria-label="关闭"`）；只读键值表 14 项（顺序对齐 §2）：公司编码、公司全称、业务角色（Tag）、公司简称、统一社会信用代码、注册地址、联系人、联系电话、状态（Tag）、备注、创建者、创建时间、更新者、更新时间；底部 `.notice` 文本保留原说明「关联工厂：后端未提供按公司统计关联工厂数量的接口，本页不展示统计数字（可在工厂管理中按所属公司筛选核对）。」；**无底部按钮、无编辑控件、无虚构统计**；Esc/遮罩/X 关闭并焦点返回「详情」；滚动锁。

### 9.4.4 新增公司弹窗（宽 Modal 820px，D-16 10 字段）与安全占位
- `#company-modal.modal.wide-modal`（820px，2 列 → 窄屏 1 列，body 内滚动）；表单 `#company-form[data-r5a-form="base-company"]`，4 组：**基本信息**：公司编码（input，ph=留空则按编码规则自动生成）、`*公司全称`（input，ph=请输入公司全称）、业务角色（select，默认 供应商；选项 供应商/客户/两者，选项逐项状态 `UNVERIFIED`；帮助整行「业务角色是该公司的往来身份，不是企业法律形态（集团总部/有限公司/分公司）。」）、公司简称（input，ph=请输入公司简称）；**登记与地址**：统一社会信用代码（input，ph=18 位统一社会信用代码）、注册地址（input，ph=请输入注册地址）；**联系人信息**：联系人（input）、联系电话（input）；**状态与备注**：状态 radio（正常[默认]/停用）、备注（textarea，maxlength=500，右下 `0 / 500` 计数）。
- 校验与提交：1 项必填（公司全称）；信用代码 18 位等格式规则未采集（`UNVERIFIED`），仅必填 + 通用长度示例；`.form-error-summary`（`role="alert"`）+ `[data-error-for]` + 首错聚焦；取消（`data-action="close-modal"`）+ 确定（`.btn-primary`）；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
- **编辑**：真实编辑表单/回填未采集（`UNVERIFIED`）→ `#company-note-modal` 只读提示「编辑公司（未采集）」，按钮「知道了」，焦点返回；不复用新增弹窗冒充编辑。
- **更多·停用/启用**：`#r5a-confirm-modal`（`role="alertdialog"`，默认焦点「取消」）标题「停用公司（演示）」/「启用公司（演示）」，描述含「真实启停规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存切换状态 + Toast「示例反馈：已更新本地 DEMO 状态（不执行真实操作）」。**更多·删除**：确认标题「删除公司（演示）」，描述含「真实删除规则/权限未采集（UNVERIFIED）」；确认后仅本地 DEMO 内存移除该行 + Toast「示例反馈：已从本地 DEMO 数据移除（不执行真实删除）」。

### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch2a/base-company-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH2A_DEMO['base-company']）
window.SRM_R5_BATCH2A_DEMO = window.SRM_R5_BATCH2A_DEMO || {};
window.SRM_R5_BATCH2A_DEMO['base-company'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { status: [{ value: '', label: '全部' }, { value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  rows: [ { id: 1, companyCode: 'DEMO_CO_01', companyName: '示例公司 01', businessRole: 'supplier', businessRoleLabel: '供应商', shortName: '示例简称 01', creditCode: '91300000DEMO000001', address: '示例注册地址 01', contact: '示例联系人 01', phone: '138****0001', status: '0', createdAt: '2026-12-20 09:00:00（示例）', remark: '示例备注（DEMO）', creator: '示例创建者', updater: '-', demo: true } /* …02–12 */ ],
  form: { businessRoles: [{ value: 'supplier', label: '供应商' }, { value: 'customer', label: '客户' }, { value: 'both', label: '两者' }], statusOptions: [{ value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  detail: { kind: 'drawer', drawerId: 'company-drawer', title: '公司详情', notice: '关联工厂：后端未提供按公司统计关联工厂数量的接口，本页不展示统计数字（可在工厂管理中按所属公司筛选核对）。' },
  moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }]
});
```

### 9.4.6 共享引擎与页面模块契约
- **分工（并行无冲突）**：（采用独立 `r5a` 命名空间，避免与 Batch 1 全局 `[data-r5-*]` 选择器及 system-user 的 `data-r5-user-*` 冲突）Prototyper lead 维护 `prototype/pages/r5-list-engine.js`（`window.SRM_R5ListEngine.register(config)/has/mount`，生成 DOM + 事件委托 + 筛选/分页/状态/表单校验/详情 Drawer/更多菜单/确认）、`prototype/styles/r5-batch2a.css`、`prototype/index.html`（8 个空视图容器 + 脚本标签）与 `prototype/app.js`（8 个 pageKey 导航目标映射 + 通用路由分支；现有 `system-user` 逻辑不动）。每页 worker 只写自己的 `prototype/pages/base-company.js` 与 `prototype/data/r5-batch2a/base-company-demo.js`。
- **本页契约**：根 `[data-r5a-page="base-company"]`；筛选 `form[data-r5a-filter="base-company"]`（`name="companyCode"|"companyName"|"status"`；`[data-r5a-action="query"|"reset"]`）；计数 `[data-r5a-count="base-company"]`；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="base-company"]`/`[data-r5a-tbody="base-company"]`/`tr[data-row-id]`；分页 `nav[data-r5a-pagination="base-company"]`（`[data-r5a-page]`、`[data-r5a-jump-form]`/`[data-r5a-jump-input]`、`[data-r5a-page-size="base-company"]` 仅 10 选项）；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="detail"|"edit"|"more"][data-row-id]`；更多 `#r5a-more-menu[data-r5a-more-menu="base-company"]` 项 `[data-r5a-more-action="toggleStatus"|"delete"]`；详情 `#company-drawer[data-r5a-drawer="base-company"]`；新增 `[data-r5a-action="open-create"]` → `#company-modal`/`#company-form`（字段 `#company-f-companyCode|companyName|businessRole|shortName|creditCode|address|contact|phone|status|remark`）；提示 `#company-note-modal`；确认 `#r5a-confirm-modal`（引擎自有，关闭复位）。配置：`pageKey, prefix:'company', breadcrumb:['基础档案','公司管理'], perm:'base:company:list', filter, columns[11], statusMap, pagination:{pageSize:10, pageSizes:[10]}, rowActions:['detail','edit','more'], moreMenu:[{key:'toggleStatus'},{key:'delete',tone:'danger'}], create:{modalId:'company-modal', width:820, fields[10]}, detail:{drawerId:'company-drawer', fields[14]}, noteDialogs:['edit'], demoDataKey:'base-company'`。

### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：1440×1000 11 列 + 操作列可达（容器内滚动 + 阴影提示，操作列 sticky 候选；不得裁切列无提示）；1024×900 容器横向滚动；390×844 筛选单列、表格仅 `.table-scroll` 容器横向滚动、Drawer 全宽、弹窗全宽、更多菜单边缘内收、分页换行、无页面级横向溢出。无障碍：label 关联、表格 `caption`+region+`tabindex="0"`、Tag 文字+颜色、更多菜单 `role="menu"`/`menuitem` + 键盘 + Esc + 焦点返回、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、分页 `aria-current`、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 弹窗/抽屉脚注「字段结构已采集（VERIFIED）；交互/提交行为未验证（UNVERIFIED）」；公司名称/信用代码/地址/联系方式全为 DEMO 中性值或掩码。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。

### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：查询/分页/重置结果；详情 Drawer 真实滚动与数据完整性（PARTIAL）；编辑表单与回填；停用/启用/删除确认与结果；新增提交校验/成功失败反馈；业务角色完整选项与默认值；信用代码 18 位校验/唯一性、公司编码自动生成规则；每页条数其他选项；其他角色权限；真实数据值。待 owner 确认（不阻塞）：11 列宽表采用「sticky 操作列 + 容器滚动」；业务角色标签色（供应商/客户/两者）；更多菜单停用↔启用按状态渲染；820px 宽 Modal。

## 9.5 原功能与新 UI 对照表（R3 映射）
| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 基础档案 > 公司管理；`/base/company`；`base:company:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-base-company`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | H1 + 副标题 + 主按钮「+ 新增公司」；面包屑 | 页头/标题 | `.page-head` H1 + 说明 + 「新增公司」+ DEMO 徽标；面包屑「基础档案 / 公司管理」 | 视图切换同步 | 保留原页头结构 + DEMO 标注 | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：公司编码 input（ph=公司编码） | 关键字筛选 | `input[name="companyCode"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：公司全称 input（ph=公司全称） | 关键字筛选 | `input[name="companyName"]` | 查询本地过滤、回第 1 页 | 保留 | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-05` | 筛选：状态下拉（全部；正常/停用） | 枚举筛选 | `select[name="status"]`（全部/正常/停用） | 查询联动；重置回「全部」 | 保留 + 显式「全部」（D-01/D-17） | 覆盖 | `VERIFIED` |
| `F-06` | 「查询」（截图）/「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 保留/统一「查询」（D-01，UX-04） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-07` | 页头「+ 新增公司」 | 打开新增弹窗 | 页头 `.btn-primary`「新增公司」 | 打开 `#company-modal` | 保留原页头入口 | 覆盖 | `VERIFIED` |
| `F-08` | 新增公司弹窗 10 字段/帮助文本/取消/确定 | 创建公司 | `#company-modal`（820px，2 列 4 分组）；10 字段一一对应 | 必填校验 + 错误摘要 + 首错聚焦；确定仅示例 Toast | 保留字段/控件/帮助语义；宽 Modal + 分组（UX-03） | 覆盖 10/10 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-09` | 表格 11 列 | 列表展示 | `.data-table[data-r5a-table="base-company"]` 11 列 + 容器滚动 + 操作列 sticky | 12 条 DEMO 渲染；全部列可达 | 保留列/顺序；修复 4 列不可见（UX-01） | 覆盖 11/11 | `VERIFIED` |
| `F-10` | 业务角色 Tag「供应商」 | 角色标记 | 分类 Tag：供应商 `.tag-info` / 客户 `.tag-neutral` / 两者 `.tag-warning` | 按 DEMO 渲染 | 保留 + 多角色扩展（选项状态 UNVERIFIED） | 覆盖 | `VERIFIED`（已观察「供应商」） |
| `F-11` | 状态 Tag「正常」 | 状态展示 | `.tag-success 正常` / `.tag-neutral 停用` | 按 DEMO 渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-12` | 行内「详情」→ Drawer「公司详情」14 字段 + 关联工厂说明 | 只读详情 | `#company-drawer`（右侧 Drawer，480px，只读 14 项 + 底部说明，无按钮） | 点击「详情」打开；Esc/遮罩/X 关闭并返回焦点 | 保留字段/说明；Drawer 宽度与移动端全宽优化 | 覆盖 14/14 项 | `VERIFIED` 结构（行标注 PARTIAL） |
| `F-13` | 行内「编辑」 | 行编辑（未采集） | `.link-btn` 编辑 → `#company-note-modal` 只读提示 | 仅提示「编辑表单/回填未采集（UNVERIFIED）」，不真实写入 | 保留入口 + 安全占位 | 覆盖（安全占位） | `VERIFIED` 按钮 / 流程 `UNVERIFIED` |
| `F-14` | 行内「更多▾」→ 停用、删除 | 更多菜单（未点击） | `[data-r5a-row-action="more"]` → `#r5a-more-menu`：停用/启用、删除（danger） | 停用↔启用/删除 → 确认 Modal + 本地 DEMO 状态切换/移除 + Toast；不真实写入 | 保留菜单项 + 危险语义/分隔（UX-05，D-18 语义） | 覆盖 2/2 | `VERIFIED` 菜单项 / 流程 `UNVERIFIED` |
| `F-15` | 分页（共 1 条/10条/页/页码/前往） | 分页 | `nav[data-r5a-pagination]`（12 条→2 页；`10条/页` 下拉仅 10 项） | 本地分页；筛选回页 1 | 保留含每页条数下拉（仅已采集选项） | 覆盖 | `VERIFIED` 结构 / 交互 `UNVERIFIED` |
| `F-16` | 权限 `base:company:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-17` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-18` | 顶部多页签「公司管理」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch2a/base-company-1440x1000.png` | `#view-base-company` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch2a/base-company-390x844.png` | `#view-base-company` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2a/base-company-detail-drawer-1440x1000.png` | `#view-base-company` 弹窗/抽屉/菜单 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch2a/base-company-more-menu-1440x1000.png` | `#view-base-company` 弹窗/抽屉/菜单 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 2A 八页验收 **885/885 PASS**（每视口 295 项；1440×1000 / 1024×900 / 390×844 全通过；含 QA 修复后新增的必填行为断言）；同轮 Batch 1 回归 **195/195 PASS**、Batch 2.1 用户管理回归 **163/163 PASS**。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗/校验/焦点/行操作/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | H1「公司管理」+ 主操作「新增公司」；公司编码/公司全称/状态筛选；11 列宽表容器滚动 + sticky 操作列；详情 Drawer 14 字段 + 关联工厂说明、无底部按钮；更多菜单 停用↔启用（按行状态，D-18）/删除（danger 分隔），独立确认仅本地 DEMO 状态切换/移除；820px 新增 10 字段/4 分组 + 备注 0/500 计数；10 条/页下拉（仅 10）。；三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：11 列全可达、14 字段 Drawer 无按钮、更多停用/启用/删除、0/500、10条/页 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | 导航/面包屑/H1 公司管理/`data-perm="base:company:list"`；筛选公司编码/公司全称/状态（全部/正常/停用）；11 列全部可达（ID/公司编码/公司全称/业务角色/公司简称/信用代码/联系人/联系电话/状态/创建时间/操作）；详情 Drawer 14 字段+底部说明+无按钮；更多菜单 停用↔启用按行状态（D-18 正常渲染）、删除 danger；确认 Modal + 仅本地 DEMO 状态切换/移除；820px 新增 10 字段/4 分组、备注 0/500、业务角色帮助；10 条/页下拉仅 10；主按钮「查询」；真实写入/编辑回填/提交结果/其他角色权限等未验证项保持 `UNVERIFIED` |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；未验证行为未冒充真实；写入类操作仅只读提示/确认弹窗/本地 DEMO 安全占位 |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result 与重置；三视口实测行操作 Modal 取消/Esc/遮罩/焦点陷阱/焦点返回/滚动锁；新增表单必填校验/错误摘要/首错聚焦/有效提交仅 Toast 不写表格；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位且与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；宽表/表格仅在容器内滚动、sticky 操作列；弹窗/抽屉不溢出；Logo 170×24；本地 32 个 `file://` 资源（文档、CSS、JS、8 页数据模块、Logo），无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 2A 设计；本页 §9.6 截图全部存在且为 DEMO 数据；25 张 r5-batch2a 截图均为 DEMO（重拍的 role 权限树弹窗已显示 `*`）；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/Cookie/Token/真实公司/部门/人员/电话/信用代码/账号等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 168/168 通过（三视口）；首轮独立 QA 1203 项：1188 通过、3 页必填缺陷（15 失败）；修复后独立复核 1242/1242 通过（本页 168 + 公共/隔离 63）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-23；无凭据/外部请求/真实写入 |
| 缺陷与复验记录 | `QA-01 共享回归` | 本页无自身缺陷；共享引擎独立确认 Modal、更多菜单/详情 Drawer 与必填校验改动后本页回归 168/168 通过；三视口通过 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/详情 Drawer/新增弹窗/更多菜单结构；交互 `UNVERIFIED`） | 见 §9.1；详情行标注 PARTIAL |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-23） | 本地静态原型完成：`prototype/pages/base-company.js` + `prototype/data/r5-batch2a/base-company-demo.js` + 共享 `r5-list-engine.js` / `r5-batch2a.css`；自测 885/885 PASS（见 §9.7）；独立 QA 首轮 1203 项（1188 通过/3 页必填缺陷）→ 修复后独立复核 1242/1242 通过（本页 168/168），详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-23 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；真实写入/编辑回填/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
