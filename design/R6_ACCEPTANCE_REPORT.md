# MING SRM · R6 全站功能覆盖独立验收报告

> 验收日期：2026-12-24 · 验收 commit：`121fe62` · 分支：`redesign/ming-srm-ui` · QA：SRM QA & Release

## 1. 结论

**R6_PASSED**（全站运行时、功能覆盖、交互、安全、基线与 46 页 IA 全部通过；文档非阻断漂移见 §8）。

- 46/46 真实导航页在三视口均可打开，无缺页、无 `real-placeholder` 命中、无死链。
- 独立测试 **758/758 PASS，0 失败**；浏览器断言 744 项，仓库外静态审计 14 项。
- 未发现产品缺陷：无功能遗漏、错误列/选项、模板泄漏、焦点串扰、页面溢出、console 异常、外部请求、凭据泄漏、规划模块误建或证据等级错标。
- 本轮未修改 `prototype/**`、页面记录、规范、矩阵、README、模板或 assets；仅新增本报告；未 commit/push/amend。

## 2. 范围与依据

- 依据 `prototype/ARCHITECTURE.md`、`prototype/app.js`、`navigation-real.js`、`design/STYLE_GUIDE.md`（R4/R5）、`design/FUNCTION_MAPPING_MATRIX.md`、`design/PAGE_INVENTORY_TEMPLATE.md` §9 与 46 份 `design/pages/*.md` 的 §9.1–§9.5/§9.8/§9.9 独立复验。
- 覆盖 Batch 1（2 页）、Batch 2.1（1 页）、2A（8 页）、2B（8 页）、3（7 页）、4A（5 页）、4B（5 页）、5A（5 页）、5B（5 页）。
- 证据边界：原系统结构/文案只按已采证据 `VERIFIED`；新 UI 实现与交互均为本地静态 `PROPOSED`/DEMO，真实业务行为保持 `UNVERIFIED`。

## 3. 方法与环境

- Python Playwright + 系统 Microsoft Edge headless（`channel="msedge"`），`file://` 打开 `prototype/index.html`；三视口：1440×1000、1024×900、390×844。
- 每页逐项检查：视图可达、H1/面包屑、列数与关键列、筛选数、页头/行内动作集合、空态/DEMO/分页形态、`data-perm` 元数据、无多页签、无模板泄漏、宽表仅容器滚动、页面无横向溢出、表格 caption、`aria-live`、Tag 文本及基本交互。
- 跨批深测覆盖弹窗/抽屉焦点陷阱、Esc、遮罩、焦点返回、滚动锁、默认焦点取消、确认框复位、树/左树、7-Tab、评分表、维度抽屉、可编辑明细、Error 态、无筛选页、只读审批历史；并回归 `#r5a-confirm-modal` 与 `#confirm-modal` 隔离。
- 全轮监控 console error/warning、pageerror、外部请求、storage/cookie/fetch/XHR/WebSocket 调用；检查 `prefers-reduced-motion`、键盘 focus-visible。
- 测试脚本与临时结果均在仓库外，运行后清理；仓库内无测试产物。

## 4. 独立测试汇总

| 范围 | 项数 | 通过 | 失败 |
|---|---:|---:|---:|
| 46 页 × 3 视口：结构、关键列、交互入口、空态、无障碍（合计 591） | 591 | 591 | 0 |
| 全局壳：默认首屏、46 叶子、7 分组、日志嵌套、Logo、11 快捷入口 | 30 | 30 | 0 |
| 跨批深测（Batch 1/2.1/2A/2B/3/4A/4B/5A/5B + 确认隔离） | 108 | 108 | 0 |
| 浏览器公共安全/无异常/无请求/无存储写入/键盘/动效 | 15 | 15 | 0 |
| 仓库外静态审计（文档、矩阵、截图、data、源码、基线、语法） | 14 | 14 | 0 |
| **合计** | **758** | **758** | **0** |

按视口：1440×1000 250/250；1024×900 247/247；390×844 247/247；静态审计 14/14。

## 5. 46 页逐页结果

| # | 页名 | pageKey | 路由 | 视口 | 结构检查 | 交互抽查 | 结论 |
|---:|---|---|---|---|---|---|---|
| 1 | 首页 | `dashboard-index` | `/dashboard/index` | 3/3 | H1；11 快捷入口；无列表/筛选/分页 | 11 入口导航；默认首屏 | **PASS** |
| 2 | 我的消息 | `message-index` | `/message/index` | 3/3 | H1；5 列；自定义筛选区；无 r5a 分页 | 全部已读确认/取消焦点返回 | **PASS** |
| 3 | 用户管理 | `system-user` | `/system/user` | 3/3 | H1；8 列；无 r5a 筛选；本地分页 | 重置密码确认/模态隔离 | **PASS** |
| 4 | 角色管理 | `system-role` | `/system/role` | 3/3 | H1；7 列/2 筛选；新增+行 2 动作；分页 | D-01；新增+权限树/焦点陷阱/返回 | **PASS** |
| 5 | 菜单管理 | `system-menu` | `/system/menu` | 3/3 | H1；9 列；新增+行 3 动作；无分页 | 快速定位；新增 9 字段 | **PASS** |
| 6 | 部门管理 | `system-dept` | `/system/dept` | 3/3 | H1；6 列；新增+行 3 动作；无分页 | 树表结构 | **PASS** |
| 7 | 岗位管理 | `system-post` | `/system/post` | 3/3 | H1；6 列；新增+行 2 动作；无分页 | 列表结构 | **PASS** |
| 8 | 字典管理 | `system-dict` | `/system/dict` | 3/3 | H1；5 列/2 筛选；新增+行 3 动作；分页 | D-01 | **PASS** |
| 9 | 参数设置 | `system-config` | `/system/config` | 3/3 | H1；7 列/2 筛选；新增+行 3 动作；分页 | D-01 | **PASS** |
| 10 | 通知公告 | `system-notice` | `/system/notice` | 3/3 | H1；6 列/2 筛选；新增+行 3 动作；分页 | D-01 | **PASS** |
| 11 | 操作日志 | `system-log-operlog` | `/system/log/operlog` | 3/3 | H1；10 列/3 筛选；详情动作；分页 | D-01；只读详情入口 | **PASS** |
| 12 | 登录日志 | `system-log-loginlog` | `/system/log/loginlog` | 3/3 | H1；9 列/2 筛选；无行按钮；分页 | D-01 | **PASS** |
| 13 | 文件管理 | `system-file` | `/system/file` | 3/3 | H1；8 列/1 筛选；上传+行 2 动作；分页 | D-01 | **PASS** |
| 14 | 编码规则 | `system-coderule` | `/system/coderule` | 3/3 | H1；9 列/2 筛选；新增+行 3 动作；分页 | D-01 | **PASS** |
| 15 | 公司管理 | `base-company` | `/base/company` | 3/3 | H1；11 列/3 筛选；新增+行 3 动作；分页 | 详情 14 字段；Esc/焦点返回 | **PASS** |
| 16 | 工厂管理 | `base-factory` | `/base/factory` | 3/3 | H1；10 列/4 筛选；新增+行 3 动作；分页 | D-01 | **PASS** |
| 17 | 仓库档案 | `base-warehouse` | `/base/warehouse` | 3/3 | H1；12 列/5 筛选；新增+行 3 动作；分页 | D-01 | **PASS** |
| 18 | 物料档案 | `base-material` | `/base/material` | 3/3 | H1；14 列/6 筛选；新增+行 4 动作；分页 | D-01 | **PASS** |
| 19 | 采购品类 | `base-category` | `/base/category` | 3/3 | H1；7 列/3 筛选；新增+行 4 动作；无分页 | 左树过滤；窄屏折叠/焦点返回 | **PASS** |
| 20 | 采购组 | `base-group` | `/base/group` | 3/3 | H1；10 列/4 筛选；新增+行 3 动作；分页 | D-01 | **PASS** |
| 21 | 计量单位 | `base-unit` | `/base/unit` | 3/3 | H1；10 列/3 筛选；新增+行 3 动作；分页 | D-01 | **PASS** |
| 22 | 税率管理 | `base-tax-rate` | `/base/tax-rate` | 3/3 | H1；8 列/2 筛选；新增+行 3 动作；分页 | 越界阻断；遮罩关闭/焦点返回 | **PASS** |
| 23 | 付款条件 | `base-payment-term` | `/base/payment-term` | 3/3 | H1；9 列/3 筛选；新增+行 3 动作；分页 | 阶段行 id 全局唯一（初始/新增） | **PASS** |
| 24 | 交货条件 | `base-delivery-term` | `/base/delivery-term` | 3/3 | H1；8 列/3 筛选；新增+行 3 动作；分页 | D-01 | **PASS** |
| 25 | 项目档案 | `base-project` | `/base/project` | 3/3 | H1；9 列/4 筛选；新增+行 3 动作；分页 | D-01 | **PASS** |
| 26 | 价格库 | `base-price` | `/base/price` | 3/3 | H1；15 列/7 筛选；新增；默认空态；分页 | 空态↔DEMO；离开重进恢复空态 | **PASS** |
| 27 | 供应商档案 | `supplier-profile` | `/supplier/profile` | 3/3 | H1；10 列/5 筛选；新增+行 4 动作；分页 | 7-Tab；←→；Esc/焦点返回 | **PASS** |
| 28 | 供应商联系人 | `supplier-contact` | `/supplier/contact` | 3/3 | H1；9 列/3 筛选；新增；默认空态；分页 | 空态↔DEMO；新增 800px Modal | **PASS** |
| 29 | 供应商资质 | `supplier-qualification` | `/supplier/qualification` | 3/3 | H1；11 列/5 筛选；新增；默认空态；分页 | D-01；空态↔DEMO | **PASS** |
| 30 | 准入申请 | `supplier-admission` | `/supplier/admission` | 3/3 | H1；8 列/3 筛选；新增+详情；分页 | D-01 | **PASS** |
| 31 | 合作关系 | `supplier-cooperation` | `/supplier/cooperation` | 3/3 | H1；9 列/4 筛选；新增+行 6 动作；分页 | 详情 10 字段；暂停确认 | **PASS** |
| 32 | 分类分级 | `supplier-classify` | `/supplier/classify` | 3/3 | H1；7 列/2 筛选；新增；默认空态；分页 | 当前值只读文本；空态↔DEMO | **PASS** |
| 33 | 绩效评价 | `supplier-evaluation` | `/supplier/evaluation` | 3/3 | H1；10 列/3 筛选；新增+维度；默认空态；分页 | 5 行评分表；维度抽屉 | **PASS** |
| 34 | 风险管理 | `supplier-risk` | `/supplier/risk` | 3/3 | H1；8 列/4 筛选；登记风险；默认空态；分页 | D-01；空态↔DEMO | **PASS** |
| 35 | 退出管理 | `supplier-exit` | `/supplier/exit` | 3/3 | H1；9 列/3 筛选；退出申请；默认空态；分页 | D-01；空态↔DEMO | **PASS** |
| 36 | 门户变更审核 | `supplier-portal-change` | `/supplier/portalChange` | 3/3 | H1；9 列/3 筛选；仅查询；默认空态；无分页 | 空态↔DEMO；无重置按钮 | **PASS** |
| 37 | 需求申请 | `procurement-req` | `/procurement/req` | 3/3 | H1；12 列/7 筛选；新增+行 3 动作；分页 | 12 列可编辑明细；添加明细；Esc/返回 | **PASS** |
| 38 | 需求分配 | `procurement-pool` | `/procurement/pool` | 3/3 | H1；15 列/4 筛选；刷新；默认空态；分页 | 空态；3-Tab/数量流水 | **PASS** |
| 39 | 采购订单 | `procurement-po` | `/procurement/po` | 3/3 | H1；9 列/4 筛选；新增；默认空态；无分页 | D-01；空态↔DEMO | **PASS** |
| 40 | 寻源项目 | `sourcing-project` | `/sourcing/project` | 3/3 | H1；13 列/4 筛选；新建+刷新+行 2 动作；分页 | 详情 4 区块；新建 Modal | **PASS** |
| 41 | 采购组织 | `sourcing-org` | `/sourcing/org` | 3/3 | H1；7 列/3 筛选；新增；默认空态；分页 | Error/空态互斥；重试恢复 | **PASS** |
| 42 | 寻源执行 | `sourcing-execution` | `/sourcing/execution` | 3/3 | H1；6 列/3 筛选；行 1 动作；分页 | D-01；行内动作集合 | **PASS** |
| 43 | 寻源审批待办 | `sourcing-task-todo` | `/sourcing/task/todo` | 3/3 | H1；10 列；无筛选；刷新；默认空态；分页 | 无筛选；空态↔DEMO | **PASS** |
| 44 | 寻源审批已办 | `sourcing-task-done` | `/sourcing/task/done` | 3/3 | H1；10 列；无筛选；刷新+详情；分页 | 只读历史 5 列；空历史原文 | **PASS** |
| 45 | 评审规则配置 | `sourcing-rule` | `/sourcing/rule` | 3/3 | H1；9 列/4 筛选；新增；默认空态；无分页 | 权重合计；6 列维度；增加维度 | **PASS** |
| 46 | 寻源方式配置 | `sourcing-method` | `/sourcing/method` | 3/3 | H1；16 列/2 筛选；行 2 动作；无分页 | 启停确认/默认焦点取消/状态渲染 | **PASS** |

## 6. 跨批交互与 IA 结果

- Batch 1：11 个首页快捷入口逐一点击均进入对应真实视图；消息“全部已读”确认默认焦点“取消”，Esc 后返回触发按钮。
- Batch 2.1：用户管理重置密码确认文案独立、默认焦点“取消”，与消息确认互不串；Esc 焦点返回。
- Batch 2A：角色新增 Modal 含菜单权限区，焦点陷阱/滚动锁通过；公司详情 Drawer 14 字段只读，Esc 焦点返回。
- Batch 2B：税率值 `min=0/max=1/step=0.000001`，越界阻断、错误摘要、首错聚焦；付款阶段初始 2 行及新增后 3 行 input id 全局唯一；遮罩关闭焦点返回。
- Batch 3：菜单快速定位过滤并可清空恢复；采购品类左树过滤、1024/390 折叠入口/展开/关闭/焦点返回；价格库 0 行空态→示例→离开重进恢复空态。
- Batch 4A：供应商档案 7-Tab Drawer、←→ 键盘切换、焦点返回；联系人新增 800px Modal；合作关系详情与暂停确认。
- Batch 4B：绩效评价 5 行评分表与维度 5 行抽屉；分类分级 3 个当前对照为只读 `SPAN`，非输入。
- Batch 5A：采购需求 12 列可编辑明细与添加行；需求分配 3-Tab/数量流水；寻源项目详情 4 区块与新建 Modal；采购组织 Error 态与重试恢复。
- Batch 5B：审批已办 560px Drawer/5 列只读历史/空历史原文；评审规则 6 列维度、权重合计与增加维度；寻源方式停用确认 alertdialog、默认取消、Esc 返回。
- 共享确认框：`#r5a-confirm-modal` 与消息页 `#confirm-modal` 文案互不污染；关闭后 `#r5a-confirm-title` 复位为“确认操作（演示）”。

## 7. 全局壳、基线与安全

- 导航：46 叶子、7 顶层分组顺序正确（工作台/消息中心/系统管理/基础档案/供应商管理/采购需求/战略寻源），系统管理下“日志管理”含操作日志/登录日志；默认 `dashboard-real`；无多页签。
- 全局壳：Logo 为原 `assets/ming-logo.svg`，渲染 170×24；侧栏/顶部/面包屑/标题/用户区在 46 页切换稳定；11 个首页快捷入口全部可达。
- 46 页均无 `real-placeholder` 命中、无缺页；46 个 canonical pageKey 与页面模块/数据对应；规划中合同/仓储执行/质量管理/财务协同未建立页面、路由或菜单。
- 三视口页面级无横向溢出；宽表仅容器滚动、末列可达；Modal/Drawer 不撑破页面；无 console error/warning、无 pageerror、无外部请求，仅本地 108 个 file 资源。
- 无 storage/cookie/fetch/XHR/WebSocket 写入；无凭据/Token/密钥；`example.invalid` 仅为供应商 DEMO 占位字符串，未产生网络请求；无外部 CDN/字体/库/script/link。
- 49 个 DEMO 数据模块均含 `demo:true`/`isDemo:true`；无真实手机号或真实 IP，日志只使用 `192.0.2.x` 文档网段；数据模块与批次 Store 分离。
- `assets/ming-logo.svg`、`prototype/styles/tokens.css`（10 个 BASELINE 色）与受保护规范/矩阵/模板/README 无 diff；`node --check` 全部 JS 通过；`git diff --check` 通过。
- `FUNCTION_MAPPING_MATRIX.md` 覆盖 46/46 pageKey；191 张截图（8/12/25/28/28/24/22/26/18）与 46 份记录引用逐一匹配、全部存在；无新增/覆盖。

## 8. 文档核对与非阻断观察

- `prototype/ARCHITECTURE.md` 与最终实现一致：46 页、7 分组、脚本/样式加载顺序、Batch 5B 索引、`r5-list-engine.js` 行数与运行方式核对通过；`STYLE_GUIDE.md` R4/R5 与 46 页 IA 核对通过。
- `README.md` 仍是早期 R4 阶段说明（称采集 BLOCKED、VERIFIED 0 项、未列 46 页/批次索引）；不影响原型运行，但属于文档漂移，建议单独更新 README 的“当前交付状态/页面覆盖/资源”段。
- 19 份早期批次记录（Batch 1、2.1、2A、2B）保留历史 QA 签署日期 2026-12-23；状态均为 `QA_PASSED`，其余 27 份为 2026-12-24；历史签名不改写，R6 验收日期统一为 2026-12-24。
- `system-user`：`data-perm="system:user:list"` 保留在导航项 `#real-nav`，入口未隐藏；`#view-system-user` 未设置页面记录 §9.4 所述视图级 `data-perm`。D-14 语义未丢失，属元数据挂载位置与记录措辞漂移。
- 部分 §9.0 仍保留“原列表无 H1”旧观察，而 §9.4.1 与实现按设计补充最小 `.page-head` H1（如 `base-material`、`procurement-po`、`sourcing-execution/org/rule/method`、`supplier-admission/portal-change` 等）。
- 提交 Toast 使用共享引擎统一文案“静态演示，不提交真实数据”，部分记录 §9.4 写页级定制文案；安全语义一致，属非阻断措辞差异。
- `sourcing-rule` 默认空态轻量工具行显示“共 0 条（DEMO）”，记录 §9.4.2 只约定示例行显示计数；不形成分页器，不影响空态与验收。
- 上述均为文档/元数据挂载位置或历史签名观察，不影响功能、证据等级、安全边界或 46 页运行时结果，不阻断 R6_PASSED。

## 9. 未验证清单（全站保留 UNVERIFIED）

- 真实后端查询、筛选、日期范围、排序、分页、Loading/No-result/Error 结果。
- 真实新增/编辑保存、删除、停用/启用、审批/通过/驳回/认领、分配/释放、变更/关闭/取消、清空、全部已读、重置密码、试取号、导入/导出等写入结果。
- 表单真实校验、编辑回填、成功/失败反馈、跳转与幂等规则。
- 文件上传/下载/打开、附件查看、银行账号掩码权限、开票/资质/准入附件真实行为。
- 供应商 7-Tab 详情、需求分配 3-Tab 详情的真实数据完整性与数据权限。
- 其他角色权限、按钮级权限、真实菜单授权与权限显隐策略；当前仅管理员可见/元数据保留。
- 真实消息详情、个人中心、修改密码、公告详情与查看全部。
- 真实供应商/人员/账号/电话/邮箱/单号/金额/审批意见/菜单/日志/文件/价格等数据值；所有业务内容均为中性 DEMO。

## 10. 最终结论与签署

- **R6_PASSED**：产品功能覆盖、46 页 IA、三视口响应式、交互可访问性、安全隔离、DEMO 边界与基线均通过；仅存在 §8 所列非阻断文档/历史签名/元数据位置观察。
- 验收 commit：`121fe62`（分支 `redesign/ming-srm-ui`）；`main` 本地/远程均为 `452227e`，未改动。
- 工作区验收前为干净状态；本报告是唯一新增文件；未 commit/push/amend。
- **QA 签名：SRM QA & Release / 2026-12-24**
