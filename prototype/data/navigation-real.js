/* ==========================================================================
   MING SRM · Real IA navigation (R5 Batch 1)
   --------------------------------------------------------------------------
   Source: researcher MENU_TREE.md (GET /api/system/menu/current, read-only).
   Frozen, read-only metadata only: 7 top-level groups + 1 nested directory
   (日志管理) + 46 leaf pages. No planned modules, no demo business data.
   ========================================================================== */
(function (global) {
  'use strict';

  function leaf(pageKey, label, route, component, perm, order, icon) {
    return Object.freeze({
      pageKey: pageKey,
      label: label,
      route: route,
      component: component,
      perm: perm,
      order: order,
      icon: icon,
      demo: false
    });
  }

  function group(id, label, order, items, subGroups) {
    var value = {
      id: id,
      label: label,
      order: order,
      items: Object.freeze(items || []),
      demo: false
    };
    if (subGroups && subGroups.length) value.subGroups = Object.freeze(subGroups);
    return Object.freeze(value);
  }

  var NAVIGATION_REAL = Object.freeze({
    source: Object.freeze({
      file: 'MENU_TREE.md',
      capturedAt: '2026-12-22',
      via: 'GET /api/system/menu/current（只读）',
      level: 'VERIFIED'
    }),
    demo: false,
    counts: Object.freeze({ topGroups: 7, subGroups: 1, leaves: 46 }),
    groups: Object.freeze([
      group('workbench', '工作台', 1, [
        leaf('dashboard-index', '首页', '/dashboard/index', 'dashboard/index', '', 1, 'i-home')
      ]),
      group('message', '消息中心', 2, [
        leaf('message-index', '我的消息', '/message/index', 'message/index', '', 1, 'i-bell')
      ]),
      group('system', '系统管理', 3, [
        leaf('system-user', '用户管理', '/system/user', 'system/user/index', 'system:user:list', 1, 'i-users'),
        leaf('system-role', '角色管理', '/system/role', 'system/role/index', 'system:role:list', 2, 'i-users'),
        leaf('system-menu', '菜单管理', '/system/menu', 'system/menu/index', 'system:menu:list', 3, 'i-grid'),
        leaf('system-dept', '部门管理', '/system/dept', 'system/dept/index', 'system:dept:list', 4, 'i-building'),
        leaf('system-post', '岗位管理', '/system/post', 'system/post/index', 'system:post:list', 5, 'i-file-text'),
        leaf('system-dict', '字典管理', '/system/dict', 'system/dict/index', 'system:dict:list', 6, 'i-database'),
        leaf('system-config', '参数设置', '/system/config', 'system/config/index', 'system:config:list', 7, 'i-database'),
        leaf('system-notice', '通知公告', '/system/notice', 'system/notice/index', 'system:notice:list', 8, 'i-bell'),
        leaf('system-file', '文件管理', '/system/file', 'system/file/index', 'system:file:list', 10, 'i-file-text'),
        leaf('system-coderule', '编码规则', '/system/coderule', 'system/coderule/index', 'system:coderule:list', 11, 'i-file-text')
      ], [
        Object.freeze({
          id: 'log',
          label: '日志管理',
          path: 'log',
          order: 9,
          icon: 'i-file-text',
          demo: false,
          items: Object.freeze([
            leaf('system-log-operlog', '操作日志', '/system/log/operlog', 'system/operlog/index', 'system:operlog:list', 1, 'i-file-text'),
            leaf('system-log-loginlog', '登录日志', '/system/log/loginlog', 'system/loginlog/index', 'system:logininfor:list', 2, 'i-file-text')
          ])
        })
      ]),
      group('base', '基础档案', 4, [
        leaf('base-company', '公司管理', '/base/company', 'base/company/index', 'base:company:list', 1, 'i-building'),
        leaf('base-factory', '工厂管理', '/base/factory', 'base/factory/index', 'base:factory:list', 2, 'i-building'),
        leaf('base-warehouse', '仓库档案', '/base/warehouse', 'base/warehouse/index', 'base:warehouse:list', 3, 'i-building'),
        leaf('base-material', '物料档案', '/base/material', 'base/material/index', 'base:material:list', 4, 'i-database'),
        leaf('base-category', '采购品类', '/base/category', 'base/category/index', 'base:category:list', 5, 'i-grid'),
        leaf('base-group', '采购组', '/base/group', 'base/group/index', 'base:group:list', 6, 'i-users'),
        leaf('base-unit', '计量单位', '/base/unit', 'base/unit/index', 'base:unit:list', 7, 'i-database'),
        leaf('base-tax-rate', '税率管理', '/base/tax-rate', 'base/taxRate/index', 'base:taxRate:list', 8, 'i-wallet'),
        leaf('base-payment-term', '付款条件', '/base/payment-term', 'base/paymentTerm/index', 'base:paymentTerm:list', 9, 'i-wallet'),
        leaf('base-delivery-term', '交货条件', '/base/delivery-term', 'base/deliveryTerm/index', 'base:deliveryTerm:list', 10, 'i-truck'),
        leaf('base-project', '项目档案', '/base/project', 'base/project/index', 'base:project:list', 11, 'i-file-text'),
        leaf('base-price', '价格库', '/base/price', 'base/price/index', 'base:price:list', 12, 'i-wallet')
      ]),
      group('supplier', '供应商管理', 4, [
        leaf('supplier-profile', '供应商档案', '/supplier/profile', 'supplier/profile/index', 'sup:supplier:list', 1, 'i-building'),
        leaf('supplier-contact', '供应商联系人', '/supplier/contact', 'supplier/contact/index', 'sup:contact:list', 2, 'i-users'),
        leaf('supplier-qualification', '供应商资质', '/supplier/qualification', 'supplier/qualification/index', 'sup:qualification:list', 3, 'i-file-check'),
        leaf('supplier-admission', '准入申请', '/supplier/admission', 'supplier/admission/index', 'sup:admission:list', 4, 'i-file-text'),
        leaf('supplier-cooperation', '合作关系', '/supplier/cooperation', 'supplier/cooperation/index', 'sup:cooperation:list', 5, 'i-grid'),
        leaf('supplier-classify', '分类分级', '/supplier/classify', 'supplier/classify/index', 'sup:classify:list', 6, 'i-grid'),
        leaf('supplier-evaluation', '绩效评价', '/supplier/evaluation', 'supplier/evaluation/index', 'sup:evaluation:list', 7, 'i-search'),
        leaf('supplier-risk', '风险管理', '/supplier/risk', 'supplier/risk/index', 'sup:risk:list', 8, 'i-alert'),
        leaf('supplier-exit', '退出管理', '/supplier/exit', 'supplier/exit/index', 'sup:exit:list', 9, 'i-x'),
        leaf('supplier-portal-change', '门户变更审核', '/supplier/portalChange', 'supplier/portalChange/index', 'sup:portal-change:list', 12, 'i-check-square')
      ]),
      group('procurement', '采购需求', 5, [
        leaf('procurement-req', '需求申请', '/procurement/req', 'procurement/req/index', 'prc:req:list', 1, 'i-file-text'),
        leaf('procurement-pool', '需求分配', '/procurement/pool', 'procurement/pool/index', 'prc:req:pool', 2, 'i-grid'),
        leaf('procurement-po', '采购订单', '/procurement/po', 'procurement/po/index', 'prc:po:list', 2, 'i-receipt')
      ]),
      group('sourcing', '战略寻源', 90, [
        leaf('sourcing-project', '寻源项目', '/sourcing/project', 'sourcing/project/index', 'src:project:list', 1, 'i-search'),
        leaf('sourcing-org', '采购组织', '/sourcing/org', 'sourcing/org/index', 'src:org:list', 2, 'i-users'),
        leaf('sourcing-execution', '寻源执行', '/sourcing/execution', 'sourcing/execution/entry', 'src:project:query', 3, 'i-search'),
        leaf('sourcing-task-todo', '寻源审批待办', '/sourcing/task/todo', 'sourcing/task/todo', 'src:project:query', 4, 'i-check-square'),
        leaf('sourcing-task-done', '寻源审批已办', '/sourcing/task/done', 'sourcing/task/done', 'src:project:query', 5, 'i-check-square'),
        leaf('sourcing-rule', '评审规则配置', '/sourcing/rule', 'sourcing/rule/index', 'src:rule:list', 6, 'i-database'),
        leaf('sourcing-method', '寻源方式配置', '/sourcing/method', 'sourcing/method/index', 'src:method:list', 7, 'i-database')
      ])
    ])
  });

  try {
    Object.defineProperty(global, 'SRM_NAVIGATION_REAL', {
      value: NAVIGATION_REAL,
      writable: false,
      configurable: false,
      enumerable: true
    });
  } catch (err) {
    global.SRM_NAVIGATION_REAL = NAVIGATION_REAL;
  }
})(typeof window !== 'undefined' ? window : this);
