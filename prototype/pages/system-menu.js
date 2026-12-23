/* ==========================================================================
   MING SRM · R5 Batch 3 page module · system-menu (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'system-menu',
    prefix: 'menu',
    storeKey: 'r5-batch3',
    eyebrow: 'SYSTEM · MENUS',
    title: '菜单管理',
    lede: '菜单、目录与按钮权限树（本地静态原型，全部为 DEMO 演示数据；原页 240 行，DEMO 仅 12 个中性节点）。',
    breadcrumb: ['系统管理', '菜单管理'],
    perm: 'system:menu:list',
    primaryLabel: '新增菜单',
    entity: { name: '菜单', labelKey: 'menuName', codeKey: '' },
    countUnit: '个节点',
    filter: null,
    table: { mode: 'tree', parentKey: 'parentId', orderKey: 'order', indent: 20, filter: true, search: true, searchId: 'menu-tree-search', searchLabel: '快速定位（候选，DEMO）', searchPlaceholder: '菜单名称 / 权限标识', searchKeys: ['menuName', 'perm'], childLabel: '子菜单' },
    columns: [
      { key: 'menuName', label: '菜单名称', type: 'treeName' },
      { key: 'icon', label: '图标', type: 'icon' },
      { key: 'order', label: '排序', type: 'num' },
      { key: 'menuType', label: '类型', type: 'tagMap', map: 'typeMap' },
      { key: 'perm', label: '权限标识', type: 'monoDash' },
      { key: 'route', label: '路由地址', type: 'monoDash' },
      { key: 'component', label: '组件路径', type: 'monoDash' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: { typeMap: { dir: { label: '目录', cls: 'tag-info' }, menu: { label: '菜单', cls: 'tag-success' }, button: { label: '按钮', cls: 'tag-neutral' } } },
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: null,
    rowActions: [{ key: 'addChild', label: '+ 新增', tone: 'info' }, 'edit', 'delete'],
    moreMenu: null,
    create: {
      modalId: 'menu-modal',
      formId: 'menu-form',
      prefix: 'menu',
      title: '新增菜单',
      width: 800,
      layout: 'double',
      hint: true,
      prefill: { parentField: 'parentId', nameKey: 'menuName', hintPrefix: '已预选上级菜单：', hintSuffix: '新增子菜单；真实行为未采集 UNVERIFIED' },
      groups: [
        { title: '归属与类型', fields: [
          { name: 'parentId', label: '上级菜单', type: 'select', optionsFrom: 'tree', treeLabelKey: 'menuName', includeTop: true, topValue: '0', topLabel: '顶级（0）', value: '0', col: 'full' },
          { name: 'menuType', label: '菜单类型', type: 'radio', options: [ { value: 'dir', label: '目录' }, { value: 'menu', label: '菜单' }, { value: 'button', label: '按钮' } ], value: 'dir' }
        ] },
        { title: '基本信息', fields: [
          { name: 'orderNum', label: '显示排序', type: 'number', required: true, min: 0, step: 1, value: 1, placeholder: '1' },
          { name: 'menuName', label: '菜单名称', type: 'input', required: true, placeholder: '菜单名称' },
          { name: 'route', label: '路由地址', type: 'input', required: true, placeholder: '如 system' },
          { name: 'icon', label: '菜单图标', type: 'select', optionsKey: 'iconOptions', placeholder: '请选择' }
        ] },
        { title: '显示与状态', fields: [
          { name: 'keepAlive', label: '是否缓存', type: 'radio', options: [ { value: '1', label: '缓存' }, { value: '0', label: '不缓存' } ], value: '1' },
          { name: 'visible', label: '显示状态', type: 'radio', options: [ { value: '0', label: '显示' }, { value: '1', label: '隐藏' } ], value: '0' },
          { name: 'status', label: '菜单状态', type: 'radio', optionsKey: 'statusOptions', value: '0' }
        ] }
      ]
    },
    detail: null,
    notes: {
      edit: { id: 'menu-note-modal', title: '编辑菜单（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 1080
  });
})(window);
