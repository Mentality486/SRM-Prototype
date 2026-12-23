/* ==========================================================================
   MING SRM · R5 Batch 2B page module · system-dept (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'system-dept',
    prefix: 'dept',
    storeKey: 'r5-batch2b',
    eyebrow: 'SYSTEM · DEPARTMENTS',
    title: '部门管理',
    lede: '部门树、显示顺序与负责人维护（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['系统管理', '部门管理'],
    perm: 'system:dept:list',
    primaryLabel: '新增部门',
    entity: { name: '部门', labelKey: 'deptName', codeKey: '' },
    countUnit: '个节点',
    filter: null,
    table: { mode: 'tree', parentKey: 'parentId', orderKey: 'order', indent: 20 },
    columns: [
      { key: 'deptName', label: '部门名称', type: 'treeName' },
      { key: 'order', label: '排序', type: 'num' },
      { key: 'leader', label: '负责人', type: 'text' },
      { key: 'phone', label: '联系电话', type: 'mono' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: null,
    rowActions: [{ key: 'addChild', label: '+ 新增', tone: 'info' }, 'edit', 'delete'],
    moreMenu: null,
    create: {
      modalId: 'dept-modal',
      formId: 'dept-form',
      prefix: 'dept',
      title: '新增部门',
      width: 720,
      layout: 'double',
      hint: true,
      prefill: { parentField: 'parentId', nameKey: 'deptName', hintPrefix: '已预选上级部门：', hintSuffix: '新增子部门；真实行为未采集 UNVERIFIED' },
      groups: [
        { title: '归属信息', fields: [
          { name: 'parentId', label: '上级部门', type: 'select', optionsFrom: 'tree', treeLabelKey: 'deptName', includeTop: true, topValue: '0', topLabel: '顶级（0）', value: '0' },
          { name: 'deptName', label: '部门名称', type: 'input', required: true, placeholder: '请输入部门名称' }
        ] },
        { title: '排序与联系', fields: [
          { name: 'orderNum', label: '显示顺序', type: 'number', required: true, min: 0, step: 1, value: 1, placeholder: '1' },
          { name: 'leader', label: '负责人', type: 'input', placeholder: '负责人姓名' },
          { name: 'phone', label: '联系电话', type: 'input', placeholder: '联系电话' },
          { name: 'email', label: '邮箱', type: 'input', placeholder: '邮箱' }
        ] },
        { title: '状态', fields: [
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0' }
        ] }
      ]
    },
    notes: {
      edit: { id: 'dept-note-modal', title: '编辑部门（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 760
  });
})(window);
