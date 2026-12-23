/* ==========================================================================
   MING SRM · R5 Batch 4B page module · supplier-classify (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'supplier-classify',
    prefix: 'classify',
    storeKey: 'r5-batch4b',
    eyebrow: 'SUPPLIER · CLASSIFICATION',
    title: '分类分级',
    lede: '供应商分类/等级/风险等级/标识调整流水查询（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）。',
    breadcrumb: ['供应商管理', '分类分级'],
    perm: 'sup:classify:list',
    primaryAction: { key: 'open-create', label: '分类分级调整', icon: 'i-edit' },
    entity: { name: '分类分级调整', labelKey: 'supplierLabel', codeKey: '' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'suppliers' },
        { name: 'adjustType', label: '调整类型', type: 'select', optionsKey: 'adjustTypes' }
      ]
    },
    columns: [
      { key: 'supplierLabel', label: '供应商', type: 'primary' },
      { key: 'adjustType', label: '调整类型', type: 'tagMap', map: 'adjustTypeMap' },
      { key: 'beforeLabel', label: '调整前', type: 'before' },
      { key: 'afterLabel', label: '调整后', type: 'after' },
      { key: 'reason', label: '调整原因', type: 'ellipsis' },
      { key: 'adjuster', label: '调整人', type: 'text' },
      { key: 'adjustTime', label: '调整时间', type: 'nowrap' }
    ],
    tagMaps: {
      adjustTypeMap: {
        category: { label: '分类', cls: 'tag-info' },
        grade: { label: '等级', cls: 'tag-info' },
        risk: { label: '风险等级', cls: 'tag-warning' },
        key: { label: '重点标识', cls: 'tag-neutral' },
        strategic: { label: '战略标识', cls: 'tag-neutral' }
      }
    },
    pagination: { pageSize: 10, pageSizes: [10] },
    startEmpty: true,
    emptyState: {
      inTable: true,
      icon: 'i-inbox',
      title: '暂无数据',
      text: '暂无分类分级调整流水，可点击下方按钮进行调整（DEMO 演示）。',
      actionLabel: '分类分级调整',
      action: 'open-create'
    },
    demoRowsToggle: true,
    demoRowsToggleOnLabel: '查看示例行（DEMO）',
    demoRowsToggleOffLabel: '返回空态（DEMO）',
    rowActions: [],
    moreMenu: null,
    create: {
      modalId: 'classify-modal',
      formId: 'classify-form',
      prefix: 'classify',
      title: '分类分级调整',
      width: 800,
      layout: 'double',
      groups: [
        { title: '调整对象', fields: [
          { name: 'supplierId', label: '供应商', type: 'select', col: 'full', optionsKey: 'supplierOptions', required: true, placeholder: '选择供应商', help: '真实供应商 91 项未采集（UNVERIFIED），此处为中性 DEMO 占位。' }
        ] },
        { title: '分级调整', fields: [
          { name: 'category', label: '供应商分类', type: 'select', optionsKey: 'categoryOptions', placeholder: '选择分类', help: '分类/等级/风险等级候选选项未采集（UNVERIFIED），此处为中性 DEMO 占位。' },
          { name: 'currentCategory', label: '当前分类', type: 'readonly', value: '-', help: '选择供应商后按 DEMO 数据回填当前值（真实联动未采集 UNVERIFIED）。' },
          { name: 'grade', label: '供应商等级', type: 'select', optionsKey: 'gradeOptions', placeholder: '选择等级' },
          { name: 'currentGrade', label: '当前等级', type: 'readonly', value: '-' },
          { name: 'risk', label: '风险等级', type: 'select', optionsKey: 'riskOptions', placeholder: '选择风险等级' },
          { name: 'currentRisk', label: '当前风险等级', type: 'readonly', value: '-' }
        ] },
        { title: '标识与原因', fields: [
          { name: 'keySupplier', label: '重点供应商', type: 'radio', options: [{ value: '1', label: '是' }, { value: '0', label: '否' }], value: '0' },
          { name: 'strategicSupplier', label: '战略供应商', type: 'radio', options: [{ value: '1', label: '是' }, { value: '0', label: '否' }], value: '0' },
          { name: 'reason', label: '调整原因', type: 'textarea', col: 'full', rows: 3, maxlength: 500, counter: true, placeholder: '说明本次调整依据（仅变化的项会写入调整流水）', help: '说明本次调整依据（仅变化的项会写入调整流水）。' }
        ] }
      ],
      sync: function (values, form) {
        var store = global.SRM_R5_BATCH4B_DEMO || {};
        var data = store['supplier-classify'] || {};
        var map = (data.form && data.form.currentBySupplier) || {};
        var cur = map[values.supplierId] || {};
        function setRo(id, val) {
          var node = document.getElementById(id);
          if (node) node.textContent = val === undefined || val === null || val === '' ? '-' : String(val);
        }
        setRo('classify-f-currentCategory', cur.category);
        setRo('classify-f-currentGrade', cur.grade);
        setRo('classify-f-currentRisk', cur.risk);
      }
    },
    detail: null,
    notes: {},
    tableMinWidth: 1120
  });
})(window);
