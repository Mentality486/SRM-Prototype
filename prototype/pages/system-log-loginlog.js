/* ==========================================================================
   MING SRM · R5 Batch 3 page module · system-log-loginlog (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'system-log-loginlog',
    prefix: 'loginlog',
    storeKey: 'r5-batch3',
    eyebrow: 'SYSTEM · LOGIN LOGS',
    title: '登录日志',
    lede: '账号登录审计日志查询（本地静态原型，全部为 DEMO 演示数据；日志为追加型，不提供新增/编辑入口）。',
    breadcrumb: ['系统管理', '日志管理', '登录日志'],
    perm: 'system:logininfor:list',
    filter: {
      fields: [
        { name: 'account', label: '账号', type: 'input', placeholder: '登录账号' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'account', label: '账号', type: 'mono' },
      { key: 'ip', label: 'IP', type: 'mono' },
      { key: 'location', label: '登录地点', type: 'ellipsis' },
      { key: 'browser', label: '浏览器', type: 'text' },
      { key: 'os', label: '操作系统', type: 'text' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'message', label: '消息', type: 'ellipsis' },
      { key: 'loginTime', label: '登录时间', type: 'nowrap' }
    ],
    statusMap: { success: { label: '成功', cls: 'tag-success' }, fail: { label: '失败', cls: 'tag-danger' } },
    pagination: { pageSize: 10, pageSizes: null },
    rowActions: [],
    moreMenu: null,
    create: null,
    detail: null,
    bulkActions: [
      { key: 'clear', action: 'clear-loginlog', label: '清空', tone: 'danger', icon: 'i-trash', ariaLabel: '清空登录日志（演示）',
        confirm: { title: '清空登录日志（演示）', desc: '将清空全部登录日志。真实清空规则、权限与结果未采集（UNVERIFIED）；本原型仅保留入口演示，不执行真实清空、不修改本地 DEMO 数据。', okLabel: '确认清空（演示）' },
        demoToast: '示例反馈：清空为静态演示（不执行真实清空）' }
    ],
    tableMinWidth: 1120
  });
})(window);
