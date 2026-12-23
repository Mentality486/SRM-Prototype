/* ==========================================================================
   MING SRM · R5 Batch 4B page module · supplier-risk (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'supplier-risk',
    prefix: 'risk',
    storeKey: 'r5-batch4b',
    eyebrow: 'SUPPLIER · RISKS',
    title: '风险管理',
    lede: '供应商风险登记、分级与处理状态跟踪（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）。',
    breadcrumb: ['供应商管理', '风险管理'],
    perm: 'sup:risk:list',
    primaryLabel: '登记风险',
    entity: { name: '风险', labelKey: 'supplierLabel', codeKey: '' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'suppliers' },
        { name: 'riskType', label: '风险类型', type: 'select', optionsKey: 'riskTypes' },
        { name: 'riskLevel', label: '风险等级', type: 'select', optionsKey: 'riskLevels' },
        { name: 'handleStatus', label: '处理状态', type: 'select', optionsKey: 'handleStatus' }
      ]
    },
    columns: [
      { key: 'supplierLabel', label: '供应商', type: 'primary' },
      { key: 'riskType', label: '风险类型', type: 'tagMap', map: 'riskTypeMap' },
      { key: 'riskLevel', label: '风险等级', type: 'tagMap', map: 'riskLevelMap' },
      { key: 'riskDesc', label: '风险描述', type: 'clamp2' },
      { key: 'foundAt', label: '发现时间', type: 'nowrap' },
      { key: 'measure', label: '处理措施', type: 'clamp2' },
      { key: 'handleStatus', label: '处理状态', type: 'tagMap', map: 'handleStatusMap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: {
      riskTypeMap: {
        quality: { label: '质量风险', cls: 'tag-info' },
        delivery: { label: '交付风险', cls: 'tag-info' },
        finance: { label: '财务风险', cls: 'tag-neutral' },
        compliance: { label: '合规风险', cls: 'tag-neutral' },
        other: { label: '其他风险', cls: 'tag-neutral' }
      },
      riskLevelMap: {
        high: { label: '高风险', cls: 'tag-danger' },
        medium: { label: '中风险', cls: 'tag-warning' },
        low: { label: '低风险', cls: 'tag-success' }
      },
      handleStatusMap: {
        pending: { label: '待处理', cls: 'tag-warning' },
        processing: { label: '处理中', cls: 'tag-info' },
        closed: { label: '已关闭', cls: 'tag-neutral' }
      }
    },
    pagination: { pageSize: 10, pageSizes: [10] },
    startEmpty: true,
    emptyState: {
      inTable: true,
      icon: 'i-inbox',
      title: '暂无数据',
      text: '暂无风险记录，可点击下方按钮登记风险（DEMO 演示）。',
      actionLabel: '登记风险',
      action: 'open-create'
    },
    demoRowsToggle: true,
    demoRowsToggleOnLabel: '查看示例行（DEMO）',
    demoRowsToggleOffLabel: '返回空态（DEMO）',
    rowActions: [],
    emptyActionText: '—',
    moreMenu: null,
    create: {
      modalId: 'risk-modal',
      formId: 'risk-form',
      prefix: 'risk',
      title: '登记风险',
      width: 720,
      layout: 'double',
      groups: [
        { title: '归属与分级', fields: [
          { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'supplierOptions', required: true, placeholder: '选择供应商', help: '真实供应商 91 项未采集（UNVERIFIED），此处为中性 DEMO 占位。' },
          { name: 'riskType', label: '风险类型', type: 'select', optionsKey: 'riskTypeOptions', required: true, placeholder: '选择类型' },
          { name: 'riskLevel', label: '风险等级', type: 'select', optionsKey: 'riskLevelOptions', required: true, placeholder: '选择等级' },
          { name: 'foundAt', label: '发现时间', type: 'date', placeholder: '选择发现时间', help: '默认值未采集（UNVERIFIED），不预填。' }
        ] },
        { title: '描述', fields: [
          { name: 'riskDesc', label: '风险描述', type: 'textarea', col: 'full', rows: 3, maxlength: 1000, counter: true, placeholder: '风险描述（最多 1000 字符，示例）' }
        ] },
        { title: '备注', fields: [
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', rows: 2, maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ]
    },
    detail: null,
    notes: {},
    tableMinWidth: 1180
  });
})(window);
