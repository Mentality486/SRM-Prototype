/* ==========================================================================
   MING SRM · R5 Batch 3 page module · base-category (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'base-category',
    prefix: 'category',
    storeKey: 'r5-batch3',
    eyebrow: 'BASE · CATEGORIES',
    title: '采购品类管理',
    lede: '品类树：左侧分类树 + 右侧扁平/树形列表，支持新增子级、编辑与启停（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['基础档案', '采购品类'],
    perm: 'base:category:list',
    primaryLabel: '新增采购品类',
    entity: { name: '采购品类', labelKey: 'categoryName', codeKey: 'categoryCode' },
    countUnit: '个节点',
    filter: {
      fields: [
        { name: 'categoryCode', label: '品类编码', type: 'input', placeholder: '按编码分页筛选' },
        { name: 'categoryName', label: '品类名称', type: 'input', placeholder: '品类名称' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    table: { mode: 'tree', parentKey: 'parentId', orderKey: 'order', indent: 20, filter: true, childLabel: '子分类' },
    leftPanel: {
      id: 'category-tree',
      title: '分类树',
      searchPlaceholder: '搜索分类名称',
      searchLabel: '搜索分类名称',
      expandAllLabel: '展开全部',
      collapseAllLabel: '收起全部',
      nameKey: 'categoryName',
      emptyLabel: '未找到分类',
      toggleLabel: '分类树',
      note: '左树交互未采集（UNVERIFIED），此处为本地演示。'
    },
    tableNotice: '点击左侧分类树节点或下方列表行，查看当前分类信息。',
    columns: [
      { key: 'categoryName', label: '品类名称', type: 'treeName' },
      { key: 'categoryCode', label: '品类编码', type: 'mono' },
      { key: 'parentLabel', label: '父级品类', type: 'ellipsis' },
      { key: 'order', label: '排序', type: 'num' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: null,
    rowActions: [{ key: 'addChild', label: '新增子分类', tone: 'info' }, 'detail', 'edit', 'more'],
    moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }],
    create: {
      modalId: 'category-modal',
      formId: 'category-form',
      prefix: 'category',
      title: '新增采购品类',
      width: 720,
      layout: 'double',
      hint: true,
      prefill: { parentField: 'parentId', nameKey: 'categoryName', hintPrefix: '已预选父级品类：', hintSuffix: '新增子分类；真实行为未采集 UNVERIFIED' },
      groups: [
        { title: '基本信息', fields: [
          { name: 'categoryCode', label: '品类编码', type: 'input', placeholder: '留空则按编码规则自动生成', help: '留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。' },
          { name: 'categoryName', label: '品类名称', type: 'input', required: true, placeholder: '请输入品类名称' }
        ] },
        { title: '归属与排序', fields: [
          { name: 'parentId', label: '父级品类', type: 'select', optionsFrom: 'tree', treeLabelKey: 'categoryName', includeTop: true, topValue: '0', topLabel: '顶级（不选则为顶级）', value: '0', help: '不可选择品类自身及其全部子品类（已自动排除）。' },
          { name: 'orderNum', label: '排序', type: 'number', min: 0, step: 1, value: 1, placeholder: '1' }
        ] },
        { title: '状态与备注', fields: [
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ]
    },
    detail: {
      drawerId: 'category-drawer',
      title: '采购品类详情',
      fields: [
        { key: 'categoryCode', label: '品类编码' },
        { key: 'categoryName', label: '品类名称' },
        { key: 'parentLabel', label: '父级品类' },
        { key: 'levelLabel', label: '层级' },
        { key: 'ancestors', label: '祖级路径' },
        { key: 'order', label: '排序' },
        { key: 'status', label: '状态', type: 'status' },
        { key: 'remark', label: '备注' },
        { key: 'creator', label: '创建者' },
        { key: 'createdAt', label: '创建时间' },
        { key: 'updater', label: '更新者' },
        { key: 'updatedAt', label: '更新时间' }
      ]
    },
    notes: {
      edit: { id: 'category-note-modal', title: '编辑采购品类（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 1000
  });
})(window);
