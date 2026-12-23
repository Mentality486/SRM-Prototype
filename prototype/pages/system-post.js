/* ==========================================================================
   MING SRM · R5 Batch 2A page module · system-post (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'system-post',
    prefix: 'post',
    eyebrow: 'SYSTEM · POSTS',
    title: '岗位管理',
    lede: '岗位编码与显示顺序配置（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['系统管理', '岗位管理'],
    perm: 'system:post:list',
    primaryLabel: '新增岗位',
    entity: { name: '岗位', labelKey: 'postName', codeKey: 'postCode' },
    filter: null,
    columns: [
      { key: 'postCode', label: '岗位编码', type: 'mono' },
      { key: 'postName', label: '岗位名称', type: 'primary' },
      { key: 'sort', label: '排序', type: 'num' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'remark', label: '备注', type: 'ellipsis' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: null,
    rowActions: ['edit', 'delete'],
    create: {
      modalId: 'post-modal',
      formId: 'post-form',
      prefix: 'post',
      title: '新增岗位',
      width: 520,
      layout: 'single',
      groups: [
        { title: '', fields: [
          { name: 'postName', label: '岗位名称', type: 'input', required: true, placeholder: '请输入岗位名称' },
          { name: 'postCode', label: '岗位编码', type: 'input', required: true, placeholder: '请输入岗位编码' },
          { name: 'sort', label: '显示顺序', type: 'number', required: true, min: 0, step: 1, value: 1, placeholder: '1' },
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0' },
          { name: 'remark', label: '备注', type: 'textarea', placeholder: '备注（选填，示例）' }
        ] }
      ]
    },
    notes: {
      edit: { id: 'post-note-modal', title: '编辑岗位（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 760
  });
})(window);
