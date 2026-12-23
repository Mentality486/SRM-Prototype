/* ==========================================================================
   MING SRM · R5 Batch 2A page module · system-role (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'system-role',
    prefix: 'role',
    eyebrow: 'SYSTEM · ROLES',
    title: '角色管理',
    lede: '系统角色、显示顺序与菜单权限配置（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['系统管理', '角色管理'],
    perm: 'system:role:list',
    primaryLabel: '新增角色',
    entity: { name: '角色', labelKey: 'roleName', codeKey: 'roleKey' },
    filter: {
      fields: [
        { name: 'roleName', label: '角色名称', type: 'input', placeholder: '角色名称' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'roleName', label: '角色名称', type: 'primary' },
      { key: 'roleKey', label: '权限字符', type: 'mono' },
      { key: 'sort', label: '排序', type: 'num' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'remark', label: '备注', type: 'ellipsis' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: null },
    rowActions: ['edit', 'delete'],
    create: {
      modalId: 'role-modal',
      formId: 'role-form',
      prefix: 'role',
      title: '新增角色',
      width: 760,
      layout: 'double',
      groups: [
        { title: '基本信息', fields: [
          { name: 'roleName', label: '角色名称', type: 'input', required: true, placeholder: '角色名称' },
          { name: 'roleKey', label: '权限字符', type: 'input', required: true, placeholder: '如 common' },
          { name: 'sort', label: '显示顺序', type: 'number', required: true, min: 0, step: 1, value: 1, placeholder: '1' }
        ] },
        { title: '状态与权限', fields: [
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0' },
          { name: 'menuPerm', label: '菜单权限', type: 'tree', treeKey: 'menuTree', col: 'full', help: '真实菜单/按钮权限节点未采集（UNVERIFIED），此处为中性 DEMO 3 层树；全选/清空/已选计数为 PROPOSED 候选。' }
        ] },
        { title: '备注', fields: [
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', placeholder: '备注（选填，示例）' }
        ] }
      ]
    },
    notes: {
      edit: { id: 'role-note-modal', title: '编辑角色（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 880
  });
})(window);
