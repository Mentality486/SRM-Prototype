/* ==========================================================================
   MING SRM · R5 Batch 4B page module · supplier-exit (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'supplier-exit',
    prefix: 'exit',
    storeKey: 'r5-batch4b',
    eyebrow: 'SUPPLIER · EXITS',
    title: '退出管理',
    lede: '供应商退出申请与审批状态查询（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换；审批写入动作未采集，不提供审批按钮）。',
    breadcrumb: ['供应商管理', '退出管理'],
    perm: 'sup:exit:list',
    primaryLabel: '退出申请',
    entity: { name: '退出申请', labelKey: 'applyNo', codeKey: '' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'suppliers' },
        { name: 'applyNo', label: '申请单号', type: 'input', placeholder: '申请单号' },
        { name: 'approvalStatus', label: '审批状态', type: 'select', optionsKey: 'approvalStatus' }
      ]
    },
    columns: [
      { key: 'applyNo', label: '申请单号', type: 'mono' },
      { key: 'supplierLabel', label: '供应商', type: 'primary' },
      { key: 'exitType', label: '退出类型', type: 'tagMap', map: 'exitTypeMap' },
      { key: 'exitReason', label: '退出原因', type: 'ellipsis' },
      { key: 'applicant', label: '申请人', type: 'text' },
      { key: 'applyTime', label: '申请时间', type: 'nowrap' },
      { key: 'approvalStatus', label: '审批状态', type: 'tagMap', map: 'approvalMap' },
      { key: 'exitTime', label: '退出时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: {
      approvalMap: {
        draft: { label: '草稿', cls: 'tag-neutral' },
        pending: { label: '审批中', cls: 'tag-info' },
        approved: { label: '已通过', cls: 'tag-success' },
        rejected: { label: '已驳回', cls: 'tag-danger' },
        withdrawn: { label: '已撤回', cls: 'tag-neutral' }
      },
      exitTypeMap: {
        active: { label: '主动退出', cls: 'tag-neutral' }
      }
    },
    pagination: { pageSize: 10, pageSizes: [10] },
    startEmpty: true,
    emptyState: {
      inTable: true,
      icon: 'i-inbox',
      title: '暂无数据',
      text: '暂无退出申请记录，可点击下方按钮发起退出申请（DEMO 演示）。',
      actionLabel: '退出申请',
      action: 'open-create'
    },
    demoRowsToggle: true,
    demoRowsToggleOnLabel: '查看示例行（DEMO）',
    demoRowsToggleOffLabel: '返回空态（DEMO）',
    rowActions: [],
    emptyActionText: '—',
    moreMenu: null,
    create: {
      modalId: 'exit-modal',
      formId: 'exit-form',
      prefix: 'exit',
      title: '退出申请',
      width: 520,
      layout: 'single',
      groups: [
        { title: '申请对象', fields: [
          { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'supplierOptions', required: true, placeholder: '选择供应商', help: '真实供应商 91 项未采集（UNVERIFIED），此处为中性 DEMO 占位。' },
          { name: 'exitType', label: '退出类型', type: 'select', optionsKey: 'exitTypes', required: true, value: 'active', help: '仅展示已采集的「主动退出」，其余类型未采集（UNVERIFIED）。' }
        ] },
        { title: '说明', fields: [
          { name: 'exitReason', label: '退出原因', type: 'textarea', col: 'full', rows: 3, maxlength: 1000, counter: true, placeholder: '退出原因（最多 1000 字符，示例）' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', rows: 2, maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ]
    },
    detail: null,
    notes: {},
    tableMinWidth: 1200
  });
})(window);
