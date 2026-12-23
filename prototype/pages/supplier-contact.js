/* ==========================================================================
   MING SRM · R5 Batch 4A page module · supplier-contact (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'supplier-contact',
    prefix: 'contact',
    storeKey: 'r5-batch4',
    eyebrow: 'SUPPLIER · CONTACTS',
    title: '供应商联系人',
    lede: '供应商联系人及联系方式维护（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）。',
    breadcrumb: ['供应商管理', '供应商联系人'],
    perm: 'sup:contact:list',
    primaryLabel: '新增联系人',
    entity: { name: '联系人', labelKey: 'contactName', codeKey: '' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'suppliers' },
        { name: 'contactName', label: '联系人姓名', type: 'input', placeholder: '联系人姓名' },
        { name: 'contactType', label: '联系人类型', type: 'select', optionsKey: 'contactTypes' }
      ]
    },
    columns: [
      { key: 'supplierLabel', label: '供应商', type: 'primary' },
      { key: 'contactName', label: '联系人姓名', type: 'primary' },
      { key: 'phone', label: '联系电话', type: 'monoDash' },
      { key: 'email', label: '邮箱', type: 'monoDash' },
      { key: 'department', label: '所属部门', type: 'ellipsis' },
      { key: 'position', label: '职务', type: 'ellipsis' },
      { key: 'contactType', label: '联系人类型', type: 'tagMap', map: 'contactTypeMap' },
      { key: 'primary', label: '主要联系人', type: 'tagMap', map: 'primaryMap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: {
      contactTypeMap: {
        business: { label: '商务', cls: 'tag-info' },
        tech: { label: '技术', cls: 'tag-info' },
        finance: { label: '财务', cls: 'tag-neutral' },
        quality: { label: '质量', cls: 'tag-neutral' },
        other: { label: '其他', cls: 'tag-neutral' }
      },
      primaryMap: { '1': { label: '是', cls: 'tag-info' }, '0': { label: '否', cls: 'tag-neutral' } }
    },
    pagination: { pageSize: 10, pageSizes: [10] },
    startEmpty: true,
    emptyState: {
      inTable: true,
      icon: 'i-inbox',
      title: '暂无数据',
      text: '暂无联系人记录，可点击下方按钮新增联系人（DEMO 演示）。',
      actionLabel: '新增联系人',
      action: 'open-create'
    },
    demoRowsToggle: true,
    demoRowsToggleOnLabel: '查看示例行（DEMO）',
    demoRowsToggleOffLabel: '返回空态（DEMO）',
    rowActions: ['edit', 'delete'],
    moreMenu: null,
    create: {
      modalId: 'contact-modal',
      formId: 'contact-form',
      prefix: 'contact',
      title: '新增联系人',
      width: 800,
      layout: 'double',
      groups: [
        { title: '归属与身份', fields: [
          { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'supplierOptions', required: true, placeholder: '选择供应商', help: '真实供应商 91 项未采集（UNVERIFIED），此处为中性 DEMO 占位。' },
          { name: 'contactName', label: '联系人姓名', type: 'input', required: true, placeholder: '请输入姓名' },
          { name: 'contactType', label: '联系人类型', type: 'select', optionsKey: 'contactTypeOptions', placeholder: '选择类型' },
          { name: 'sort', label: '排序', type: 'number', min: 0, step: 1, placeholder: '0', help: '数值越小越靠前（DEMO 约定）。' }
        ] },
        { title: '联系信息', fields: [
          { name: 'phone', label: '联系电话', type: 'input', placeholder: '请输入联系电话' },
          { name: 'email', label: '邮箱', type: 'input', placeholder: '请输入邮箱' },
          { name: 'department', label: '所属部门', type: 'input', placeholder: '请输入所属部门' },
          { name: 'position', label: '职务', type: 'input', placeholder: '请输入职务' }
        ] },
        { title: '主要标识与备注', fields: [
          { name: 'primary', label: '主要联系人', type: 'radio', optionsKey: 'primaryOptions', value: '0', help: '用于标记该供应商的主要联系人（DEMO 展示）。' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', rows: 3, maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ]
    },
    detail: null,
    notes: {
      edit: { id: 'contact-note-modal', title: '编辑联系人（未采集）', desc: '原页数据态与行内操作未采集（UNVERIFIED）；本原型仅保留 DEMO 示例行的只读占位，不模拟编辑行为。' }
    },
    tableMinWidth: 1120
  });
})(window);
