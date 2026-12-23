/* ==========================================================================
   MING SRM · R5 Batch 3 page module · system-log-operlog (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'system-log-operlog',
    prefix: 'operlog',
    storeKey: 'r5-batch3',
    eyebrow: 'SYSTEM · OPERATION LOGS',
    title: '操作日志',
    lede: '操作审计日志查询与只读详情（本地静态原型，全部为 DEMO 演示数据；日志为追加型，不提供新增/编辑入口）。',
    breadcrumb: ['系统管理', '日志管理', '操作日志'],
    perm: 'system:operlog:list',
    entity: { name: '操作日志', labelKey: 'moduleName', codeKey: '' },
    filter: {
      fields: [
        { name: 'moduleName', label: '模块', type: 'input', placeholder: '操作模块' },
        { name: 'operator', label: '操作人', type: 'input', placeholder: '操作人' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'moduleName', label: '操作模块', type: 'primary' },
      { key: 'bizType', label: '业务类型', type: 'tagMap', map: 'bizTypeMap' },
      { key: 'httpMethod', label: '请求方式', type: 'mono' },
      { key: 'method', label: '方法', type: 'monoEllipsis' },
      { key: 'operator', label: '操作人', type: 'text' },
      { key: 'ip', label: 'IP', type: 'mono' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'time', label: '时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: { bizTypeMap: { add: { label: '新增', cls: 'tag-success' }, edit: { label: '修改', cls: 'tag-info' }, remove: { label: '删除', cls: 'tag-danger' } } },
    statusMap: { success: { label: '成功', cls: 'tag-success' }, fail: { label: '失败', cls: 'tag-danger' } },
    pagination: { pageSize: 10, pageSizes: null },
    rowActions: ['detail'],
    moreMenu: null,
    create: null,
    bulkActions: [
      { key: 'clear', action: 'clear-operlog', label: '清空', tone: 'danger', icon: 'i-trash', ariaLabel: '清空操作日志（演示）',
        confirm: { title: '清空操作日志（演示）', desc: '将清空全部操作日志。真实清空规则、权限与结果未采集（UNVERIFIED）；本原型仅保留入口演示，不执行真实清空、不修改本地 DEMO 数据。', okLabel: '确认清空（演示）' },
        demoToast: '示例反馈：清空为静态演示（不执行真实清空）' }
    ],
    detail: {
      container: 'dialog',
      dialogId: 'operlog-detail-dialog',
      titleId: 'operlog-detail-title',
      title: '操作日志详情',
      width: 760,
      fields: [
        { key: 'moduleName', label: '模块' },
        { key: 'bizType', label: '业务类型', type: 'tagMap', map: 'bizTypeMap' },
        { key: 'method', label: '方法', col: 'full', mono: true },
        { key: 'httpMethod', label: '请求方式' },
        { key: 'operator', label: '操作人' },
        { key: 'ip', label: 'IP', mono: true },
        { key: 'url', label: 'URL', col: 'full', mono: true },
        { key: 'status', label: '状态', type: 'status' },
        { key: 'time', label: '时间' },
        { key: 'requestParams', label: '请求参数', col: 'full', mono: true, scroll: true },
        { key: 'responseResult', label: '返回结果', col: 'full', mono: true },
        { key: 'errorMessage', label: '错误信息', col: 'full', mono: true }
      ]
    },
    tableMinWidth: 1180
  });
})(window);
