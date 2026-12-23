/* ==========================================================================
   MING SRM · R5 Batch 2A page module · system-dict (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'system-dict',
    prefix: 'dict',
    eyebrow: 'SYSTEM · DICTIONARIES',
    title: '字典管理',
    lede: '数据字典名称与字典类型维护（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['系统管理', '字典管理'],
    perm: 'system:dict:list',
    primaryLabel: '新增字典',
    entity: { name: '字典', labelKey: 'dictName', codeKey: 'dictType' },
    filter: {
      fields: [
        { name: 'dictName', label: '字典名称', type: 'input', placeholder: '字典名称' },
        { name: 'dictType', label: '字典类型', type: 'input', placeholder: '字典类型' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'dictName', label: '字典名称', type: 'primary' },
      { key: 'dictType', label: '字典类型', type: 'linkMono', action: 'dictType' },
      { key: 'remark', label: '备注', type: 'ellipsis' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: null },
    rowActions: ['edit', 'delete'],
    create: {
      modalId: 'dict-modal',
      formId: 'dict-form',
      prefix: 'dict',
      title: '新增字典',
      width: 520,
      layout: 'single',
      groups: [
        { title: '', fields: [
          { name: 'dictName', label: '字典名称', type: 'input', required: true, placeholder: '字典名称' },
          { name: 'dictType', label: '字典类型', type: 'input', required: true, placeholder: '如 sys_normal_disable' },
          { name: 'remark', label: '备注', type: 'textarea', placeholder: '备注（选填，示例）' }
        ] }
      ]
    },
    notes: {
      edit: { id: 'dict-note-modal', title: '编辑字典（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' },
      dictType: { id: 'dict-type-note-modal', title: '字典类型/字典数据（未采集）', desc: '旧系统中点击字典类型后的跳转/筛选行为未采集（UNVERIFIED）；本原型仅保留链接样式入口，不跳转、不执行真实操作。' }
    },
    tableMinWidth: 760
  });
})(window);
