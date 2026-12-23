/* ==========================================================================
   MING SRM · R5 Batch 5A page module · sourcing-org (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'sourcing-org',
    prefix: 'org',
    storeKey: 'r5-batch5',
    eyebrow: 'SOURCING · ORGANIZATIONS',
    title: '采购组织',
    lede: '采购组织档案与启停状态（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）。',
    breadcrumb: ['战略寻源', '采购组织'],
    perm: 'src:org:list',
    primaryLabel: '新增采购组织',
    entity: { name: '采购组织', labelKey: 'orgName', codeKey: 'orgCode' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'orgCode', label: '组织编码', type: 'input', placeholder: '组织编码' },
        { name: 'orgName', label: '组织名称', type: 'input', placeholder: '组织名称' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'orgCode', label: '组织编码', type: 'mono' },
      { key: 'orgName', label: '组织名称', type: 'primary' },
      { key: 'status', label: '状态', type: 'tagMap', map: 'statusMap' },
      { key: 'approverCount', label: '审批人数', type: 'num' },
      { key: 'sort', label: '排序', type: 'num' },
      { key: 'remark', label: '备注', type: 'ellipsis' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: {
      statusMap: {
        '1': { label: '启用', cls: 'tag-success' },
        '0': { label: '停用', cls: 'tag-neutral' }
      }
    },
    pagination: { pageSize: 10, pageSizes: [10], hideJump: true },
    startEmpty: true,
    emptyState: {
      inTable: true,
      icon: 'i-inbox',
      title: '暂无数据',
      text: '暂无采购组织，可点击下方按钮新增采购组织（DEMO 演示）。',
      actionLabel: '新增采购组织',
      action: 'open-create'
    },
    demoRowsToggle: true,
    demoRowsToggleOnLabel: '查看示例行（DEMO）',
    demoRowsToggleOffLabel: '返回空态（DEMO）',
    rowActions: [],
    emptyActionText: '—',
    moreMenu: null,
    create: {
      modalId: 'org-modal',
      formId: 'org-form',
      prefix: 'org',
      title: '新增采购组织',
      width: 520,
      layout: 'single',
      groups: [
        { title: '基本信息', fields: [
          { name: 'orgCode', label: '组织编码', type: 'input', placeholder: '留空自动生成', help: '留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。' },
          { name: 'orgName', label: '组织名称', type: 'input', required: true, placeholder: '组织名称' },
          { name: 'sort', label: '显示顺序', type: 'number', required: true, min: 0, step: 1, value: '1', help: '数值越小越靠前（DEMO 约定）。' }
        ] },
        { title: '状态与备注', fields: [
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '1' },
          { name: 'remark', label: '备注', type: 'textarea', rows: 2, placeholder: '备注（选填，示例）' }
        ] }
      ]
    },
    detail: null,
    notes: {},
    tableMinWidth: 900
  });
})(window);
