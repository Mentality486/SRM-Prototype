# 页面级交付记录 · `base-category`（基础档案 / 采购品类）

> 模板：`design/PAGE_INVENTORY_TEMPLATE.md` §9 · 阶段：R5 Batch 3（树形/日志/文件/宽表特殊批）· 记录人：Designer（2026-12-23）
> 状态：**QA_PASSED（2026-12-24；§9.0–§9.9 已填写，独立 QA PASS）**；新 UI/本地静态 DEMO 原型仍为 `PROPOSED`，不代表真实业务 `VERIFIED`。

## 9.0 页面标识与状态摘要

| 字段 | 内容 |
|---|---|
| Page Key / 页面名 | `base-category` / 采购品类（原页 H1 为「采购品类管理」） |
| 所属模块 / 原菜单 | 基础档案 / 基础档案 > 采购品类（MENU_TREE 排序 5） |
| 原路由 / 组件 / 权限标识 | `/base/category` · `base/category/index` · `base:category:list`（保留为 `data-perm` 元数据，不隐藏入口 D-14） |
| 新 UI 入口 / 视图 | Sidebar「基础档案 > 采购品类」→ `data-view="base-category"` / `#view-base-category` / `data-page-key="base-category"`；导航 leaf id `base-category` 的 `data-view-target` 由 `real-placeholder` 映射为 `base-category`（Prototyper lead 统一接线，不改 `navigation-real.js`） |
| 页面模式 | **左侧分类树面板 + 右侧树形表格**（页头 + 3 字段筛选 + 7 列树表 + 展开全部/收起全部 + 无分页器）+ 只读详情 Drawer（B3）+ 行内 新增子分类/编辑/更多（**停用/启用按行状态正常渲染 + 删除**）+ B4 新增采购品类表单（宽 Modal 720px，D-16 6 字段中等表单） |
| 负责人 / 当前交付状态 | Designer（设计，2026-12-23）；Prototyper（PROTOTYPED，2026-12-23）；QA（独立验收 PASS，2026-12-24） / `QA_PASSED`（本地静态 DEMO 原型，未提交；新 UI/DEMO 仍 `PROPOSED`，不代表真实业务 `VERIFIED`；§9.0–§9.9 已填写，§9.8 独立 QA PASS） |
| 当前证据等级 | 原系统页头/3 字段筛选/7 列树表/行内 4 动作/展开·收起全部/详情 Drawer 12 字段+说明/新增弹窗 6 字段+父级帮助/更多菜单项 `VERIFIED`；**左侧分类树面板截图处于「正在加载…」空态（树内容/搜索/点击联动未采集）**；查询/展开收起/新增子分类/编辑/停用启用/删除/提交结果、其他角色权限 `UNVERIFIED`；新 UI `PROPOSED` |
| 最后更新 | 2026-12-24（Designer 设计；Prototyper 实现与 §9.6/§9.7/§9.9 更新；QA 独立验收并填写 §9.8/§9.9） |

## 9.1 原系统页面证据

| 证据项 | 记录 |
|---|---|
| 采集与来源 | Researcher 2026-12-22 UTC 隔离测试环境只读采集；`FUNCTION_INVENTORY.md` 基础档案表·采购品类行、§2 详情「采购品类详情（drawer）」、§3 新增采购品类、§3b 更多菜单、§3c 状态选项；`raw/pages/base-category-ex.txt`、`raw/v2/detail-base-category.txt`、`raw/v2/add-base-category.txt`、`raw/v2/more-base-category.txt`、`raw/v2/opts-base-category.txt`（`VERIFIED`） |
| 截图（本地受控，不入库） | `screenshots/base-category.png`（列表：左侧「分类树」面板处于**「正在加载...」空态**；右侧 8 行树表，仅见 品类名称/品类编码/父级品类 + 右侧操作列）、`detail-base-category.png`（详情 Drawer）、`add-base-category.png`（新增弹窗）、`more-base-category.png`（更多菜单）；截图含真实品类树/编码，本记录与原型不抄录（`VERIFIED` 观察） |
| 列表页观察 | 页头 H1「采购品类管理」（菜单/面包屑为「采购品类」）+ 副标题「品类树：左侧分类树 + 右侧扁平/树形列表，支持新增子级、编辑与启停」+ 右上「+ 新增采购品类」主按钮；面包屑「基础档案>采购品类」；筛选单行：品类编码[input ph=按编码分页筛选]、品类名称[input ph=品类名称]、状态[select ph=全部；选项 正常/停用] + 「搜索」「重置」；**两栏布局**：左侧「分类树」卡片（标题 + 「展开全部」「收起全部」链接；搜索输入[ph=搜索分类名称] + 「搜索」按钮；截图内容区为空态图标 +「正在加载...」）；右侧顶部提示条「点击左侧分类树节点或下方列表行，查看当前分类信息。」+ 表格 **7 列（无 ID 列）**：品类名称、品类编码、父级品类、排序、状态、创建时间、操作；**1440 截图仅见前 3 列 + 右侧固定操作列，排序/状态/创建时间 3 列未显示**；品类名称列为树形（caret ∨ + 缩进；截图可见 2 级）；父级品类根节点显示 `-`；首屏 8 行；操作列为「新增子分类」「详情」「编辑」+ 第二行「更多▾」；**无分页器**；顶部多页签 + 手风琴侧栏（`VERIFIED` 结构） |
| 详情 Drawer「采购品类详情」 | 右侧抽屉，标题「采购品类详情」+ 关闭 X；只读键值表 12 项：品类编码、品类名称、父级品类、层级（如「第 1 级」）、祖级路径（如 `0`）、排序、状态（Tag 正常）、备注、创建者、创建时间、更新者、更新时间；底部说明「「祖级路径」为后端 ancestors 原值：0 表示顶级，逗号分隔自根到父的品类 ID。」；无底部按钮（`VERIFIED` 字段/结构） |
| 新增采购品类弹窗（仅打开后取消）及更多菜单 | 弹窗「新增采购品类」，约 640px 2 列：品类编码[input ph=留空则按编码规则自动生成]、`*品类名称`[input ph=请输入品类名称]、父级品类[select ph=不选则为顶级品类；帮助「不可选择品类自身及其全部子品类（已自动排除）。」]、排序[number 步进器，无默认值]、状态[radio 正常(默认)/停用]、备注[textarea 0/500]；底部「取消」「确定」；「更多」菜单项「停用」「删除」（纯文本，**未见模板文本缺陷**；仅打开查看未点击）（`VERIFIED` 结构/帮助/菜单项） |
| 证据差异与限制 | `raw/pages/base-category-ex.txt` 记录 rows=0/「正在加载…」，与 `FUNCTION_INVENTORY.md` 最终记录（首屏 8 行、无分页、标签 正常）不一致，以最终记录为准（raw 为加载时刻快照）；**左侧分类树内容/搜索/节点点击联动未采集**（截图仅见加载空态）；右侧提示条「点击左侧分类树节点或下方列表行，查看当前分类信息。」所述联动行为 `UNVERIFIED`；行内「编辑」未点击、新增子分类是否预填父级未采集；停用行「启用」文案未在截图观察（更多菜单为纯文本「停用」「删除」，新 UI 按 D-18 语义对停用行显示「启用」为 PROPOSED）；`raw` filters 末项 `"[]"` 为残留；编辑/停用启用/删除/查询/展开收起/提交结果未采集；不抄录真实品类数据值 |

## 9.2 原页面功能清单

| 功能 ID | 类别 | 功能描述（原系统观察） | 触发/入口 | 证据 | 状态 |
|---|---|---|---|---|---|
| `F-01` | 菜单/路由/权限 | 基础档案 > 采购品类；`/base/category`；`base:category:list` | Sidebar | `MENU_TREE.md`；`FUNCTION_INVENTORY.md` | `VERIFIED` |
| `F-02` | 页头/面包屑 | H1「采购品类管理」+ 副标题 + 主按钮「+ 新增采购品类」；面包屑「基础档案>采购品类」 | 页面加载 | `base-category.png` | `VERIFIED` |
| `F-03` | 筛选：品类编码 | 文本输入，ph=按编码分页筛选 | 筛选卡 | `base-category-ex.txt` | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：品类名称 / 状态 | 品类名称[input ph=品类名称]；状态[select ph=全部；正常/停用] | 筛选卡 | `base-category-ex.txt`；`opts-base-category.txt` | `VERIFIED` 字段/选项 |
| `F-05` | 查询/重置 | 「搜索」「重置」按钮 | 筛选卡 | `base-category.png` | `VERIFIED` 按钮 / 结果 `UNVERIFIED` |
| `F-06` | 新增采购品类入口 + 弹窗 | 页头「+ 新增采购品类」；弹窗 6 字段（1 必填；父级品类 select + 排除自身子树帮助；排序 number；状态 radio；备注 0/500）+ 取消/确定；仅打开/取消 | 页头 | `add-base-category.png`；§3 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-07` | 左侧分类树面板 + 右侧提示条 | 左卡片「分类树」：展开全部/收起全部链接、搜索输入[ph=搜索分类名称]+搜索按钮、树区域（截图加载空态）；右提示条「点击左侧分类树节点或下方列表行，查看当前分类信息。」 | 页面左侧/表格上方 | `base-category.png` | 面板/文案 `VERIFIED`；树内容/交互 `UNVERIFIED` |
| `F-08` | 表格列 | 7 列（无 ID）：品类名称、品类编码、父级品类、排序、状态、创建时间、操作；品类名称树形缩进 + caret | 主内容区 | `base-category-ex.txt`；`base-category.png` | `VERIFIED` 列清单 |
| `F-09` | 展开全部/收起全部 | 左面板头部「展开全部」「收起全部」链接（清单 allbtns 亦含）；未点击 | 左面板 | `base-category.png`；`FUNCTION_INVENTORY.md` | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-10` | 状态标签 | 状态列 Tag「正常」（清单标签 正常；截图状态列被遮） | 状态列 | `FUNCTION_INVENTORY.md` 行记录 | `VERIFIED`（清单/详情） |
| `F-11` | 行内新增子分类 | 操作列「新增子分类」 | 操作列 | `base-category.png`；`FUNCTION_INVENTORY.md` | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-12` | 详情入口 + Drawer | 行内「详情」→ 右侧 Drawer「采购品类详情」12 字段 + 底部祖级路径说明，无按钮 | 操作列 | `detail-base-category.png`；§2 | `VERIFIED` 结构 |
| `F-13` | 行内编辑 | 操作列「编辑」（未点击；表单/回填未采集） | 操作列 | `base-category.png`；`FUNCTION_INVENTORY.md` | 入口 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-14` | 更多菜单（停用/启用 + 删除） | 操作列「更多▾」→ 菜单项「停用」「删除」（纯文本观察；未点击；停用行是否显示「启用」未观察） | 操作列 | `more-base-category.png`；§3b | `VERIFIED` 菜单项 / 流程 `UNVERIFIED` |
| `F-15` | 无分页器 | 截图与提取均无分页器/每页条数/前往页 | — | `base-category-ex.txt`；`base-category.png` | `VERIFIED`（无分页；保持不硬加） |
| `F-16` | 权限/可见性 | `base:category:list`；管理员可见；其他角色未验证 | 菜单/页面 | `FUNCTION_INVENTORY.md` §6 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-17` | 状态/空态/错误 | 未观察 Loading/Empty/No-result/Error（左树截图见加载空态） | — | §7 | `UNVERIFIED`（设计补充） |
| `F-18` | 全局 Shell | 顶部多页签「采购品类」；手风琴侧栏 | 全局框架 | `base-category.png` | `VERIFIED`（新 UI 按 D-02 移除多页签） |

## 9.3 原页面 UX 问题

| 问题 ID | 位置/组件 | 问题描述（基于真实截图/证据） | 严重度 | 证据 | 设计影响 |
|---|---|---|---|---|---|
| `UX-01` | 表格宽表 | 7 列表格（无 ID）在 1440 下仅见 品类名称/品类编码/父级品类 + 右侧固定操作列，**排序/状态/创建时间 3 列不可见**且无可见横向滚动提示 | 高 | `base-category.png`（可见列 vs DOM 7 列） | `.table-scroll` 容器横向滚动 + 可聚焦 region + 边缘阴影提示；操作列 sticky right；保证 7 列全部可达，390 下仅容器滚动 |
| `UX-02` | 操作列 | 操作列「新增子分类 详情 编辑」+ 第二行「更多▾」两行排布，行高约 68px（8 行占约 530px），列表密度低；4 个动作文案紧挨 | 中 | `base-category.png` | 保留 4 动作与文案；紧凑排布（桌面单行可换行，间距统一）；更多菜单删 danger + 分隔；文字+颜色双通道 |
| `UX-03` | 左侧分类树面板 | 截图左侧树停在「正在加载...」空态：树节点、搜索、展开全部/收起全部、与右侧列表联动均未采集；右侧仅一句提示承担联动说明 | 中 | `base-category.png` | 完整 DEMO 中性树（12 节点）+ 搜索输入（候选：过滤左树并保留祖先）+ 节点选中态 + 点击节点过滤右表子树（PROPOSED 候选，标 UNVERIFIED）；保留提示原文案；窄屏折叠为抽屉/上下布局 |
| `UX-04` | 新增弹窗 | 6 字段 2 列无分组；父级品类帮助为两行小字；排序 number 无默认值说明；无错误摘要证据 | 低 | `add-base-category.png` | 宽 Modal 720px + 3 分组 + label 在上 + 父级帮助整行；错误摘要 + 首错聚焦 |
| `UX-05` | 命名/文案 | H1「采购品类管理」与菜单/面包屑「采购品类」不一致；筛选「品类编码」placeholder 为「按编码分页筛选」，含「分页」但页面无分页器（文案与页面行为不一致） | 低 | `base-category.png`；`base-category-ex.txt` | 保留 H1 与菜单两套名称（按证据）；保留原 placeholder 文案并标注差异，不改语义；不硬加分页器 |
| `UX-06` | 状态覆盖 | 未观察 Loading/Empty/No-result/Error（设计机会） | 低 | §7 | 复用 `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` |

## 9.4 新页面设计方案（PROPOSED，待实现）
> 全部数据为 DEMO；无 API/localStorage/真实写入；复用 Batch 2A–2B 共享引擎（`prototype/pages/r5-list-engine.js`、`data-r5a-*`、`storeKey:'r5-batch3'`），所需最小扩展见 §9.4.6。

### 9.4.1 布局与信息架构
- 视图：`<section class="view" data-view="base-category" id="view-base-category" data-page-key="base-category" data-demo-view="true" hidden>`；面包屑「基础档案 / 采购品类」；`data-perm="base:category:list"` 只作元数据（D-14）。
- `.page-head`：Eyebrow `BASE · CATEGORIES`、H1「采购品类管理」、说明「品类树：左侧分类树 + 右侧扁平/树形列表，支持新增子级、编辑与启停（本地静态原型，全部为 DEMO 演示数据）」、`DEMO 演示数据` 徽标；右侧主操作「新增采购品类」（`data-r5a-action="open-create"`）。
- 顺序：筛选卡（品类编码/品类名称/状态 + 查询/重置）→ **两栏主体**：左侧「分类树」卡片（宽 240–280px）+ 右侧内容（提示条 `.notice`「点击左侧分类树节点或下方列表行，查看当前分类信息。」→ 表格卡（工具行计数「共 N 个节点（DEMO）」`aria-live` + 「展开全部/收起全部」）→ **无分页器**）。行内「详情」→ 详情 Drawer；「更多」→ 菜单（停用/启用 + 删除）。
- 响应式两栏：≥1080px 左右并排（左树独立 `.card` 内部滚动，与右卡同高上限）；≤1080px 左侧分类树折叠为筛选卡下方入口按钮「分类树」展开内联面板/抽屉（同 system-user 部门树处理先例）；≤760px 单列堆叠 + 表格容器内横向滚动。
### 9.4.2 左侧分类树面板（DEMO 候选交互）
- `[data-r5a-left-panel="base-category"]`：标题「分类树」+ 右链接「展开全部」「收起全部」（`[data-r5a-left-expand-all]`/`[data-r5a-left-collapse-all]`）；搜索行：`input[data-r5a-left-search="base-category"]`（ph=搜索分类名称）+ 「搜索」按钮；树容器 `role="tree"`，节点 `button[data-r5a-left-node="<id>"][role="treeitem"][aria-selected][aria-expanded]`（缩进 16px/层，有子节点时显示 caret），默认全部展开；节点点击 → 高亮选中（`aria-selected="true"`）并按该节点子树过滤右侧表格（再次点击/点击「全部」恢复）；搜索输入按名称过滤左树节点并保留祖先链路（输入即过滤 + 按钮触发均可）；无匹配显示左树内空态「未找到分类」。
- 联动与搜索均为 **PROPOSED 候选（真实行为 UNVERIFIED）**，面板内注明「左树交互未采集（UNVERIFIED），此处为本地演示」；不改变数据/权限结构。
- DEMO 左树与右表同源（由 `rows` 树派生），12 个中性节点。
### 9.4.3 筛选与树形表格（7 列，无 ID）
- 筛选：`[name="categoryCode"]` input（label「品类编码」，ph=按编码分页筛选）、`[name="categoryName"]` input（label「品类名称」，ph=品类名称）、`[name="status"]` select（全部/正常/停用，§3c 原样）；查询/重置回第 1 页并清除左树选中（重置时）；Enter 提交；筛选结果保留匹配节点的祖先链路（`tree.filter:true`）。
- 7 列全保留、顺序不变（无 ID）：品类名称（树列：缩进 20px/层 + caret + 名称）、品类编码（mono 定宽）、父级品类（根显示 `-`，子节点显示父级名称，截断 + `title`）、排序（数字居中）、状态（`.tag-success 正常` / `.tag-neutral 停用`）、创建时间（等宽）、操作（`.is-actions` 右对齐，sticky right 候选：`新增子分类` info 蓝 / `详情` / `编辑` / `更多 ▾`）。
- 行操作：`新增子分类`（`addChild`，打开 `#category-modal` 预选父级品类 + 顶部预选提示）、`详情`（`detail` → Drawer）、`编辑`（`edit` → `#category-note-modal` 只读提示）、`更多`（`more` → `#r5a-more-menu`：① `停用`（正常行）/`启用`（停用行，D-18 语义，PROPOSED）；② `删除` danger + 分隔线）；Esc/外点关闭并返回触发按钮。
- 展开全部/收起全部：工具行 `[data-r5a-row-expand-all="expand|collapse"]` 控制右侧树表（引擎已有）；左面板同名链接控制左树与右表（联动候选）。
- DEMO：12 个中性节点——`示例品类 A`（根，排序 1）→`示例子类 A1`（1）/`示例子类 A2`（2）；`示例品类 B`（根，排序 2）→`示例子类 B1`（1）/`示例子类 B2`（2）；`示例品类 C`（3）、`示例品类 D`（4）、`示例品类 E`（5，停用）、`示例品类 F`（6）→`示例子类 F1`（1）/`示例子类 F2`（2）；编码 `DEMO_CAT_01…12`，正常×11/停用×1；单页渲染 12 节点、无分页器（计数「共 12 个节点（DEMO）」）。
### 9.4.4 新增采购品类弹窗（宽 Modal 720px，D-16 6 字段）与详情 Drawer / 安全占位
- `#category-modal.modal.wide-modal`（720px，2 列 → 窄屏 1 列，body 内滚动）；表单 `#category-form[data-r5a-form="base-category"]`，3 组：**基本信息**：品类编码（input，ph=留空则按编码规则自动生成；帮助「留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。」）、`*品类名称`（input，ph=请输入品类名称）；**归属与排序**：父级品类（select，ph=不选则为顶级品类；option 首项「顶级（不选则为顶级）」value `0`；帮助整行「不可选择品类自身及其全部子品类（已自动排除）。」）、排序（number，min=0，step=1）；**状态与备注**：状态 radio（正常[默认]/停用）、备注（textarea，maxlength=500，`0 / 500` 计数）。
- 新增子分类：`addChild` 打开同一 `#category-modal` 预选父级品类 + 顶部预选提示；校验 1 项必填（品类名称）；编码自动生成/唯一性未采集；错误摘要 + 首错聚焦；取消/确定；有效提交仅关闭 + Toast「示例反馈：静态演示，不提交真实数据」。
- 详情 Drawer `#category-drawer.drawer`（480px）：标题「采购品类详情」+ X；12 字段（品类编码、品类名称、父级品类、层级、祖级路径、排序、状态 Tag、备注、创建者、创建时间、更新者、更新时间）+ 底部 `.notice`「「祖级路径」为后端 ancestors 原值：0 表示顶级，逗号分隔自根到父的品类 ID。」；无按钮/无编辑。
- 编辑 → `#category-note-modal` 只读提示「编辑采购品类（未采集）」；更多·停用/启用 → `#r5a-confirm-modal`（alertdialog，默认焦点取消）+ 本地 DEMO 状态切换 + Toast；更多·删除 → 确认 + 本地 DEMO 移除节点及子树 + Toast。
### 9.4.5 数据 Schema（供 Prototyper）
```js
// prototype/data/r5-batch3/base-category-demo.js（IIFE、冻结；挂 window.SRM_R5_BATCH3_DEMO['base-category']）
window.SRM_R5_BATCH3_DEMO = window.SRM_R5_BATCH3_DEMO || {};
window.SRM_R5_BATCH3_DEMO['base-category'] = Object.freeze({
  meta: { isDemo: true, label: 'DEMO 演示数据', asOf: '示例日期 2026-12-23' },
  filters: { status: [{ value: '', label: '全部' }, { value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  rows: [ { id: 1, parentId: null, categoryName: '示例品类 A', categoryCode: 'DEMO_CAT_01', parentLabel: '-', order: 1, levelLabel: '第 1 级', ancestors: '0', status: '0', createdAt: '2026-12-20 09:00:00（示例）', remark: '示例备注（DEMO）', creator: '示例创建者', updater: '-', updatedAt: '-', demo: true },
    { id: 2, parentId: 1, categoryName: '示例子类 A1', categoryCode: 'DEMO_CAT_02', parentLabel: '示例品类 A', order: 1, levelLabel: '第 2 级', ancestors: '1', status: '0', createdAt: '2026-12-20 09:00:00（示例）', remark: '示例备注（DEMO）', creator: '示例创建者', updater: '-', updatedAt: '-', demo: true } /* …12 节点 */ ],
  form: { statusOptions: [{ value: '0', label: '正常' }, { value: '1', label: '停用' }] },
  detail: { kind: 'drawer', drawerId: 'category-drawer', title: '采购品类详情', notice: '「祖级路径」为后端 ancestors 原值：0 表示顶级，逗号分隔自根到父的品类 ID。' },
  moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }]
});
```
### 9.4.6 共享引擎复用与最小扩展（供 Prototyper lead）
- **分工**：复用 `r5-list-engine.js` + `data-r5a-*`；lead 维护引擎/样式/`index.html`/`app.js` 路由映射（7 个 canonical pageKey）；每页 worker 只写 `prototype/pages/base-category.js` 与 `prototype/data/r5-batch3/base-category-demo.js`。
- **最小引擎扩展**：`①` `getData` 支持 `storeKey:'r5-batch3'`；`②` **树模式支持筛选** `tree.filter:true`：`renderPage` 的树渲染使用 `getFilteredRows(p)`（当前 `flattenTreeRows` 直接用 `p.state.rows`），命中节点保留其祖先链路，无匹配进入 No-result；`③` **左侧面板** `leftPanel:{id:'category-tree', title:'分类树', searchPlaceholder:'搜索分类名称', expandAllLabel:'展开全部', collapseAllLabel:'收起全部', fromTree:true, selectable:true, selectedKey:'leftNodeId'}`：渲染左卡（标题 + 展开/收起 + 搜索行 + `role=tree`）；节点点击写 `state.leftNodeId` 并叠加子树过滤（含祖先链路），再次点击/清除恢复；左树搜索仅过滤左树节点；`④` **表格上方提示条** `tableNotice:'点击左侧分类树节点或下方列表行，查看当前分类信息。'`（渲染为 `.notice.notice-info`）。其余沿用：树表 `table.mode:'tree'`、筛选 3 字段、`rowActions:[{key:'addChild',label:'新增子分类',tone:'info'},'detail','edit','more']`、`moreMenu`（toggleStatus 已按行状态渲染 停用/启用）、`detail` Drawer 12 字段 + notice、`create.prefill`（父级预选）+ `optionsFrom:'tree'` + 顶级 0、`notes.edit`、`#r5a-confirm-modal`。
- **本页 hooks**：根 `[data-r5a-page="base-category"]`；筛选 `form[data-r5a-filter="base-category"]`（`name="categoryCode"|"categoryName"|"status"`；`[data-r5a-action="query"|"reset"]`）；左面板 `[data-r5a-left-panel="base-category"]`、搜索 `[data-r5a-left-search="base-category"]`、展开/收起 `[data-r5a-left-expand-all]`/`[data-r5a-left-collapse-all]`、节点 `[data-r5a-left-node="<id>"]`；计数 `[data-r5a-count="base-category"]`（`个节点`）；表格 `[data-r5a-table-wrap]`/`[data-r5a-table="base-category"]`/`[data-r5a-tbody="base-category"]`/`tr[data-row-id]`、`[data-r5a-row-toggle]`、`[data-r5a-row-expand-all="expand|collapse"]`；**无** `[data-r5a-pagination]`；状态 `[data-r5a-state="loading|empty|no-result|error"]`；行操作 `[data-r5a-row-action="addChild"|"detail"|"edit"|"more"][data-row-id]`；更多 `#r5a-more-menu[data-r5a-more-menu="base-category"]` 项 `[data-r5a-more-action="toggleStatus"|"delete"]`；详情 `#category-drawer[data-r5a-drawer="base-category"]`；新增 `[data-r5a-action="open-create"]` → `#category-modal`/`#category-form`（字段 `#category-f-categoryCode|categoryName|parentId|orderNum|status|remark`）；提示 `#category-note-modal`；确认 `#r5a-confirm-modal`。配置：`pageKey:'base-category', prefix:'category', breadcrumb:['基础档案','采购品类'], perm:'base:category:list', filter, table:{mode:'tree', parentKey:'parentId', orderKey:'order', indent:20, filter:true}, leftPanel:{...}, tableNotice:'点击左侧分类树节点或下方列表行，查看当前分类信息。', columns[7], rowActions:[{key:'addChild',label:'新增子分类',tone:'info'},'detail','edit','more'], moreMenu:[{key:'toggleStatus'},{key:'delete',tone:'danger'}], pagination:null, create:{modalId:'category-modal', width:720, fields[6], prefill:{...}}, detail:{drawerId:'category-drawer', fields[12]}, noteDialogs:['edit'], demoDataKey:'base-category'`。
### 9.4.7 响应式 / 无障碍 / DEMO 标注 / 权限
- 响应式：≥1080 左 260px 树 + 右表并排（7 列容器滚动 + 阴影提示，操作列 sticky）；1024×900 左树折叠为「分类树」入口（内联展开/抽屉）+ 筛选两列 + 容器横向滚动；390×844 单列、筛选单列、左树入口折叠、表格仅 `.table-scroll` 容器横向滚动、Drawer/弹窗全宽、更多菜单边缘内收、无分页器、无页面级横向溢出。无障碍：label 关联、左树 `role=tree/treeitem` + `aria-selected`/`aria-expanded` + 键盘 ↑↓←→/Enter、右表 `caption`+region+`tabindex="0"` + 行 `aria-level`/`aria-expanded`、Tag 文字+颜色、更多菜单 `role="menu"`/`menuitem` + 键盘 + Esc + 焦点返回、Drawer/Modal 焦点陷阱/Esc/遮罩/焦点返回/滚动锁、计数 `aria-live`、`:focus-visible`、`prefers-reduced-motion`。
- DEMO 标注：徽标 + 计数「（DEMO）」+ 左面板注明「左树交互未采集（UNVERIFIED），此处为本地演示」+ 弹窗/抽屉脚注「字段结构已采集（VERIFIED）；交互/提交行为未验证（UNVERIFIED）」；品类名称/编码/路径全为中性 DEMO 值。权限：`data-perm` 保留、不隐藏入口（D-14）；按钮级权限 `TBD`。
### 9.4.8 未验证 / 待确认（本页）
- `UNVERIFIED`：左侧分类树真实内容/搜索/节点点击联动/选中态；右侧提示条所述「点击列表行查看当前分类信息」真实行为；展开全部/收起全部真实行为；新增子分类是否预填父级；编辑表单与回填；停用/启用/删除确认与结果（删除是否级联子树）；父级品类排除自身及子树的真实控件行为；查询/重置结果；编码自动生成/唯一性、名称唯一性；其他角色权限；真实品类数据。待 owner 确认（不阻塞）：左侧树面板 + 节点过滤/搜索为 DEMO 候选交互；宽 Modal 720px；树表 7 列 sticky 操作列 + 容器滚动；更多菜单停用↔启用按行状态渲染（原页仅观察 停用/删除 纯文本）；DEMO 12 节点。

## 9.5 原功能与新 UI 对照表（R3 映射）

| 功能 ID | 原系统入口/菜单/路由 | 原功能/操作语义/权限/状态 | 新 UI 入口与组件 | 新交互说明 | 保留/优化/调整（理由） | 覆盖检查 | 证据等级 |
|---|---|---|---|---|---|---|---|
| `F-01` | 基础档案 > 采购品类；`/base/category`；`base:category:list` | 页面入口/路由/权限 | Sidebar 真实菜单项 → `#view-base-category`；`data-perm` 元数据 | 点击进入视图；保留路由与权限元数据 | 保留 | 覆盖 | `VERIFIED` 原 / `PROPOSED` 新 UI |
| `F-02` | H1「采购品类管理」+ 副标题 + 主按钮「+ 新增采购品类」；面包屑 | 页头/标题 | `.page-head` H1「采购品类管理」+ 说明 +「新增采购品类」+ DEMO 徽标；面包屑「基础档案 / 采购品类」 | 视图切换同步 | 保留原页头结构与两套名称（UX-05） | 覆盖 | `VERIFIED` |
| `F-03` | 筛选：品类编码 input（ph=按编码分页筛选） | 关键字筛选 | `input[name="categoryCode"]` | 查询本地过滤、回第 1 页、清左树选中 | 保留（含原 placeholder 文案并标注差异） | 覆盖 | `VERIFIED` 字段 / 结果 `UNVERIFIED` |
| `F-04` | 筛选：品类名称 input / 状态下拉（全部；正常/停用） | 关键字/枚举筛选 | `input[name="categoryName"]`、`select[name="status"]`（全部/正常/停用） | 查询联动；重置回「全部」 | 保留选项 + 显式「全部」 | 覆盖 | `VERIFIED` |
| `F-05` | 「搜索」「重置」 | 查询/重置 | `.btn-primary`「查询」+ `.btn-secondary`「重置」 | 本地筛选/重置 | 优化：文案统一「查询」（D-01） | 覆盖 | `VERIFIED` 按钮 / 旧结果 `UNVERIFIED` |
| `F-06` | 页头「+ 新增采购品类」→ 6 字段弹窗（父级帮助） | 创建品类 | `#category-modal`（720px，2 列 3 分组）；6 字段一一对应 | 1 必填 + 错误摘要；确定仅示例 Toast | 保留字段/控件/帮助语义；宽 Modal + 分组（UX-04） | 覆盖 6/6 字段 | `VERIFIED` 结构 / 提交 `UNVERIFIED` |
| `F-07` | 左侧「分类树」面板 + 右侧提示条 | 分类树浏览/联动（未采集） | `leftPanel`（分类树 + 搜索 + 展开/收起 + `role=tree`）+ `tableNotice` 原文案 | 节点点击高亮并过滤右表子树；左树搜索过滤节点（DEMO 候选） | 保留面板与提示文案；交互为 PROPOSED 候选（UX-03） | 覆盖（DEMO 候选） | 面板/文案 `VERIFIED` / 交互 `UNVERIFIED` |
| `F-08` | 表格 7 列（无 ID，品类名称树形） | 列表展示 | `.data-table[data-r5a-table="base-category"]` 7 列 + 容器滚动 + 操作列 sticky | 12 个 DEMO 节点渲染；7 列可达 | 保留列/顺序（无 ID）；修复 3 列不可见（UX-01） | 覆盖 7/7 | `VERIFIED` 列清单 |
| `F-09` | 「展开全部」「收起全部」 | 树展开/收起 | 左面板 `[data-r5a-left-expand-all]`/`[data-r5a-left-collapse-all]` + 工具行 `[data-r5a-row-expand-all]` | 控制左树与右表展开/收起 | 保留入口；行为 PROPOSED | 覆盖（PROPOSED） | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-10` | 状态 Tag「正常」 | 状态展示 | `.tag-success 正常` / `.tag-neutral 停用` | 按 DEMO 渲染 | 保留 + D-10 语义色 | 覆盖 | `VERIFIED` |
| `F-11` | 行内「新增子分类」 | 新增子级（未采集） | `[data-r5a-row-action="addChild"]`「新增子分类」→ `#category-modal` 预选父级 + 提示 | 预选父级品类；提交仅示例 Toast | 保留入口 + 预选候选（UNVERIFIED） | 覆盖（安全占位） | 入口 `VERIFIED` / 行为 `UNVERIFIED` |
| `F-12` | 行内「详情」→ Drawer「采购品类详情」12 字段 + 祖级路径说明 | 只读详情 | `#category-drawer`（480px，只读 12 项 + 底部说明，无按钮） | 点击「详情」打开；Esc/遮罩/X 关闭并返回焦点 | 保留字段/说明；移动端全宽 | 覆盖 12/12 项 | `VERIFIED` 结构 |
| `F-13` | 行内「编辑」 | 行编辑（未采集） | `.link-btn` 编辑 → `#category-note-modal` 只读提示 | 仅提示「编辑表单/回填未采集（UNVERIFIED）」 | 保留入口 + 安全占位 | 覆盖（安全占位） | 入口 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-14` | 行内「更多▾」→ 停用、删除 | 启停/删除（未点击） | `[data-r5a-row-action="more"]` → `#r5a-more-menu`：停用/启用（按行状态）、删除（danger） | 停用↔启用/删除 → 确认 Modal + 本地 DEMO 状态切换/移除 + Toast | 保留菜单项；停用行显示「启用」为 D-18 语义 PROPOSED | 覆盖 2/2 | 菜单项 `VERIFIED` / 流程 `UNVERIFIED` |
| `F-15` | 无分页器 | — | 不渲染分页（`pagination:null`），仅工具行计数 | 12 节点单页展示 | 保留「无分页」原样，不硬加 | 覆盖（无遗漏） | `VERIFIED` |
| `F-16` | 权限 `base:category:list`；管理员可见 | 权限/可见性 | `data-perm` 元数据；不隐藏入口 | 其他角色待验证（D-14） | 保留 | 覆盖 | `VERIFIED` 标识 / 其他 `UNVERIFIED` |
| `F-17` | 未观察 Loading/Empty/Error | 状态（设计机会） | `.skeleton-table`/`.empty-state`/`.no-result`/`.state-error` | 只替换数据区 | 设计补充（PROPOSED） | 覆盖（补充） | 旧 `UNVERIFIED` / 新 `PROPOSED` |
| `F-18` | 顶部多页签「采购品类」 | 全局 Shell | 移除多页签（D-02）；侧栏高亮 + 面包屑 | 导航切换视图 | 优化（D-02 已确认） | 覆盖 | `VERIFIED` 旧观察 / 新 `PROPOSED` |

## 9.6 本地原型截图（PROTOTYPED · 本地静态原型）

| 截图项 | 视口/状态 | 本地文件路径（受控） | 对应新 UI 视图/入口 | 标注 | 备注 |
|---|---|---|---|---|---|
| 默认态（桌面） | 1440×1000 | `design/pages/screenshots/r5-batch3/base-category-1440x1000.png` | `#view-base-category` | `PROPOSED` / `DEMO` | 本地静态原型，仅 DEMO 数据 |
| 默认态（移动） | 390×844 | `design/pages/screenshots/r5-batch3/base-category-390x844.png` | `#view-base-category` | `PROPOSED` / `DEMO` | 单列/表格容器滚动，无页面级横向溢出 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch3/base-category-left-filter-1440x1000.png` | `#view-base-category` 弹窗/抽屉/面板/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch3/base-category-detail-drawer-1440x1000.png` | `#view-base-category` 弹窗/抽屉/面板/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |
| 关键状态 | 1440×1000 | `design/pages/screenshots/r5-batch3/base-category-more-menu-1440x1000.png` | `#view-base-category` 弹窗/抽屉/面板/校验 | `PROPOSED` / `DEMO` | 唯一交互演示，仅 DEMO 数据 |

## 9.7 交互测试结果（PROTOTYPED · 本地静态原型）

> 工具：Python Playwright + 系统 Edge（`channel="msedge"`，headless），以 `file://` 打开 `prototype/index.html`；测试脚本在仓库外临时目录，未入库。
> 结果：R5 Batch 3 七页验收 **556/556 PASS**（1440×1000 184 项、1024×900 186 项、390×844 186 项；窄屏多 2 项左树折叠入口断言）；同轮回归 **303/303 PASS**（每视口 101 项：Batch 2A 8 页 + Batch 2B 8 页 + Batch 2.1 用户管理 + 消息页确认 + foundation/design-demo + 剩余真实占位）。三视口无横向溢出、无 console error/warning、无 pageerror、无外部请求、无 localStorage/sessionStorage/Cookie 写入、Logo 170×24。

| 测试 ID | 场景/操作 | 视口 | 预期 | 实际 | 结果 | 工具/日期 | 备注 |
|---|---|---|---|---|---|---|---|
| `T-01` | 导航/表格/筛选/分页/重置/状态/新增弹窗或 Drawer/校验/焦点/行操作/更多菜单/唯一交互与响应边界 | 1440/1024/390 | 证据列与字段一致；本地 DEMO 交互有效；写入类仅安全占位；无障碍与三视口无溢出 | 两栏：左侧分类树卡（展开全部/收起全部 + 搜索 + role=tree 13 节点含「全部」）+ 右侧提示条 + 7 列树表（无 ID、无分页）；左节点点击过滤右表子树（示例品类 A → 3 节点并 aria-selected，再次点击恢复 12）；左树搜索按名称过滤保留祖先（子类 F → 示例品类 F + F1/F2）、无匹配「未找到分类」；≤1080 左树折叠为「分类树」入口可展开/收起；行内 4 动作 新增子分类（预选父级 + 提示）/详情/编辑/更多（停用·删除按行状态渲染）；详情 Drawer 12 字段 + 祖级路径说明；新增 720px 6 字段 3 组 1 必填；更多删除级联本地移除（12→9）。 三视口实测 `scrollWidth<=clientWidth`、表格仅容器滚动、Modal/Drawer 焦点陷阱/Esc/遮罩/焦点返回/滚动锁/确认默认焦点「取消」均通过；共享 `#r5a-confirm-modal` 与消息页 `#confirm-modal` 互不污染 | `PASS` | Playwright + Edge / 2026-12-23 | 重点：左树过滤/搜索/窄屏折叠入口、7 列无 ID 无分页、4 行内动作、详情 12 字段、级联删除 |

## 9.8 QA 验收结果（独立 · PASS）

| 验收项 | 结果 | 证据/说明 |
|---|---|---|
| 原系统功能覆盖（对照 §9.2/§9.5） | `PASS` | H1「采购品类管理」/面包屑/`data-perm="base:category:list"`；两栏左分类树卡（标题、展开全部/收起全部、搜索输入+搜索按钮、12 节点中性树+全部）+ 提示条原文案；7 列树表（无 ID：品类名称树列/品类编码/父级品类/排序/状态/创建时间/操作）全部可达（容器滚动 + sticky 操作列）；无分页器；行内 4 动作：新增子分类（预选父级）/详情/编辑/更多（停用↔启用按行状态正常渲染、无模板文本 + 删除）；详情 Drawer 12 字段 + 祖级路径说明、无按钮；新增 720px 6 字段（父级帮助、含顶级）；左树节点点击过滤右表子树并保留祖先链、**全部** 恢复 12 行；左树搜索（DEMO 候选交互，标 `UNVERIFIED`）；≤1080 左树折叠为入口、可展开/关闭并焦点返回；删除确认 + 本地 DEMO 级联移除；Loading/Empty/Error+Retry 正常 |
| 操作语义/权限/状态/流程一致性 | `PASS` | 列/筛选项/字段/选项文本与 R2 V2 证据及 §9.4 一致；`data-perm` 仅作元数据保留、不隐藏入口（D-14）；状态 Tag 文案 + 语义色不单靠颜色；删除/停用启用仅本地 DEMO；未验证项保持 `UNVERIFIED` |
| 交互与可访问性 | `PASS` | 筛选/查询/重置/Enter/No-result；树 caret `aria-expanded`、行内 4 动作；新增弹窗/详情 Drawer 焦点陷阱/Esc/遮罩关闭/焦点返回/滚动锁；必填校验/错误摘要/首错聚焦；独立 `#r5a-confirm-modal` 默认焦点「取消」/关闭复位，与消息页 `#confirm-modal`、用户页互不串文案/动作；键盘 Tab/focus-visible、`aria-live`、表格 `caption`、状态不单靠颜色、reduced-motion 通过；无 console error/warning/pageerror |
| 响应式（1440/1024/390） | `PASS` | 三视口无页面级横向溢出；7 列树表仅在容器内滚动、操作列 sticky；左树 ≤1080 折叠为入口/可展开关闭；弹窗/抽屉不溢出；Logo 170×24；本地 64 个 `file://` 资源，无外部请求 |
| 视觉一致性与设计规范 | `PASS` | 对照 STYLE_GUIDE R4 已确认基线 + R5 Batch 3 设计；本页 §9.6 截图 `r5-batch3/base-category-*.png` 全部存在且为 DEMO 数据；本轮修复无视觉变化，未重拍 28 张 r5-batch3 截图；设计基础/design-demo/foundation 正常 |
| 安全/DEMO 边界 | `PASS` | 无凭据/真实品类/人员/电话/邮箱等真实值；本页 data 模块为 IIFE 深度冻结、全部 `demo:true` 中性、与 Batch1/2.1/2A/2B 分离；无 fetch/XHR/WebSocket/localStorage/sessionStorage/document.cookie/innerHTML/eval；无外部 URL/CDN/API；无真实写入 |
| 独立 QA 结论（PASS/FAIL） | `PASS` | 本页独立断言 103/103 通过（三视口）；Batch 3 首轮独立 QA 709 项：700 通过 / 9 失败（2 项缺陷均不在本页），修复后独立复验 709/709 通过 + 专项修复探针 36/36；回归 Batch 2A 1236/1242、2B 1364/1370、2.1 286/292（18 项失败均为脚本过期统计基线：资源数 64、剩余真实占位 20；页面级断言全通过）；工具 Python Playwright + Microsoft Edge headless（`channel=msedge`，`file://`）；日期 2026-12-24 |
| 缺陷与复验记录 | `无阻断缺陷` | 本页首轮与复验均通过；无未关闭缺陷 |

## 9.9 当前证据等级与签核

| 项目 | 当前状态 | 说明 |
|---|---|---|
| 原系统页面证据 | `VERIFIED`（列表/详情 Drawer/新增弹窗/更多菜单结构；左树交互 `UNVERIFIED`） | 见 §9.1 |
| 新 UI 设计方案 | `PROPOSED`（`DESIGNED`，2026-12-23） | §9.4 |
| 原型实现 / QA 验收 | `PROTOTYPED`（本地静态 DEMO，2026-12-23，未提交） / `QA_PASSED`（PASS，2026-12-24） | 本地静态原型完成：`prototype/pages/base-category.js` + `prototype/data/r5-batch3/base-category-demo.js` + 共享 `r5-list-engine.js`（E1–E9 扩展）/ `r5-batch3.css`；自测 556/556 PASS（见 §9.7）；独立 QA 首轮 709 项（700 通过/9 失败，2 项缺陷）→ 修复后独立复验 709/709 通过（本页 103/103）、专项修复探针 36/36，详见 §9.8 |
| QA 签署 / 日期 | SRM QA & Release / 2026-12-24 | 独立 QA 验收结论 `PASS`（Playwright + Edge headless，只读验收；详见 §9.8） |
| 总体证据等级 | 原系统结构 `VERIFIED`；新 UI 实现/交互 `PROPOSED`（本地静态 DEMO，独立 QA PASS） | 不得把新 UI/DEMO 标为真实业务 `VERIFIED`；左树内容/搜索/点击联动为 DEMO 候选交互（标 `UNVERIFIED`），查询/展开收起/新增子分类/停用启用/删除/提交结果、其他角色权限等未验证项保持 `UNVERIFIED` |
| PM 审核 / Owner 确认 | `TBD` / `TBD`（R4 基线 2026-12-22 已确认；本页差异待确认） | PM 审核 `TBD`（QA 已独立 PASS，待 PM 本地提交；不越权代签） |
