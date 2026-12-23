/* ==========================================================================
   MING SRM · R5 Batch 2B page module · base-delivery-term (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'base-delivery-term',
    prefix: 'deliveryterm',
    storeKey: 'r5-batch2b',
    eyebrow: 'BASE · DELIVERY TERMS',
    title: '交货条件管理',
    lede: '交货条件编码、名称与交货说明维护（本地静态原型，全部为 DEMO 演示数据；原页面副标题被遮挡未采集）。',
    breadcrumb: ['基础档案', '交货条件'],
    perm: 'base:deliveryTerm:list',
    primaryLabel: '新增交货条件',
    entity: { name: '交货条件', labelKey: 'termName', codeKey: 'termCode' },
    filter: {
      fields: [
        { name: 'termCode', label: '条件编码', type: 'input', placeholder: '条件编码' },
        { name: 'termName', label: '条件名称', type: 'input', placeholder: '条件名称' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'termCode', label: '条件编码', type: 'mono' },
      { key: 'termName', label: '条件名称', type: 'primary' },
      { key: 'deliveryDesc', label: '交货说明', type: 'ellipsis' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'updatedAt', label: '更新时间', type: 'nowrap' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail', 'edit', 'more'],
    moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }],
    create: {
      modalId: 'deliveryterm-modal',
      formId: 'deliveryterm-form',
      prefix: 'deliveryterm',
      title: '新增交货条件',
      width: 520,
      layout: 'single',
      groups: [
        { title: '基本信息', fields: [
          { name: 'termCode', label: '条件编码', type: 'input', maxlength: 32, counter: true, placeholder: '留空则按编码规则 BDT 自动生成', help: '留空将按编码规则 BDT 自动生成（真实规则未采集，UNVERIFIED）。' },
          { name: 'termName', label: '条件名称', type: 'input', required: true, maxlength: 100, counter: true, placeholder: '请输入条件名称' },
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0' }
        ] },
        { title: '说明与备注', fields: [
          { name: 'deliveryDesc', label: '交货说明', type: 'textarea', rows: 3, maxlength: 500, counter: true, placeholder: '如: 供应商送货至指定仓库' },
          { name: 'remark', label: '备注', type: 'textarea', rows: 3, maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ]
    },
    detail: {
      drawerId: 'deliveryterm-drawer',
      title: '交货条件详情',
      fields: [
        { key: 'termCode', label: '条件编码' },
        { key: 'termName', label: '条件名称' },
        { key: 'deliveryDesc', label: '交货说明' },
        { key: 'status', label: '状态', type: 'status' },
        { key: 'remark', label: '备注' },
        { key: 'creator', label: '创建者' },
        { key: 'createdAt', label: '创建时间' },
        { key: 'updater', label: '更新者' },
        { key: 'updatedAt', label: '更新时间' }
      ]
    },
    notes: {
      edit: { id: 'deliveryterm-note-modal', title: '编辑交货条件（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 1050
  });
})(window);
