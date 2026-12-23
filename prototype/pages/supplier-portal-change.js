/* ==========================================================================
   MING SRM · R5 Batch 4B page module · supplier-portal-change (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'supplier-portal-change',
    prefix: 'portalchange',
    storeKey: 'r5-batch4b',
    layout: 'flat',
    eyebrow: 'SUPPLIER · PORTAL CHANGES',
    title: '门户变更审核',
    lede: '供应商门户资料变更申请的只读审核列表（本地静态原型，全部为 DEMO 演示数据；仅查询，无新增/重置）。',
    breadcrumb: ['供应商管理', '门户变更审核'],
    perm: 'sup:portal-change:list',
    entity: { name: '门户变更申请', labelKey: 'applyNo', codeKey: '' },
    countUnit: '条',
    filter: {
      onlyQuery: true,
      fields: [
        { name: 'changeType', label: '变更类型', type: 'select', optionsKey: 'changeTypes' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' },
        { name: 'supplierId', label: '供应商ID', type: 'input', placeholder: '精确匹配', exact: true }
      ]
    },
    columns: [
      { key: 'applyNo', label: '申请单号', type: 'mono' },
      { key: 'supplierId', label: '供应商ID', type: 'mono' },
      { key: 'changeType', label: '变更类型', type: 'tagMap', map: 'changeTypeMap' },
      { key: 'actionLabel', label: '动作', type: 'text', thTitle: '动作列词表未采集（UNVERIFIED），示例占位' },
      { key: 'bizId', label: '业务ID', type: 'mono', thTitle: '业务ID 含义/来源未采集（UNVERIFIED）' },
      { key: 'reason', label: '原因', type: 'ellipsis' },
      { key: 'status', label: '状态', type: 'tagMap', map: 'changeStatusMap' },
      { key: 'submittedAt', label: '提交时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: {
      changeTypeMap: {
        profile: { label: '企业资料', cls: 'tag-info' },
        contact: { label: '联系人', cls: 'tag-info' },
        bank: { label: '银行账户', cls: 'tag-warning' },
        invoice: { label: '开票信息', cls: 'tag-neutral' }
      },
      changeStatusMap: {
        pending: { label: '待审核', cls: 'tag-warning' },
        approved: { label: '已通过', cls: 'tag-success' },
        rejected: { label: '已驳回', cls: 'tag-danger' },
        withdrawn: { label: '已撤回', cls: 'tag-neutral' }
      }
    },
    pagination: null,
    startEmpty: true,
    emptyState: {
      inTable: true,
      icon: 'i-inbox',
      title: '暂无数据',
      text: '当前筛选条件下暂无门户变更申请（DEMO 演示）。',
      actionLabel: null
    },
    demoRowsToggle: true,
    demoRowsToggleOnLabel: '查看示例行（DEMO）',
    demoRowsToggleOffLabel: '返回空态（DEMO）',
    noResult: {
      title: '未找到匹配的变更申请（DEMO）',
      text: '请调整条件后重新查询（不提供重置）。',
      clearLinkLabel: '清空本地条件（DEMO）'
    },
    rowActions: [],
    emptyActionText: '—',
    moreMenu: null,
    create: null,
    detail: null,
    notes: {},
    tableMinWidth: 1080
  });
})(window);
