/* ==========================================================================
   MING SRM · R5 Batch 2B page module · base-warehouse (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'base-warehouse',
    prefix: 'warehouse',
    storeKey: 'r5-batch2b',
    eyebrow: 'BASE · WAREHOUSES',
    title: '仓库管理',
    lede: '仓库主数据：编码、名称、所属工厂、类型与联系信息（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['基础档案', '仓库档案'],
    perm: 'base:warehouse:list',
    primaryLabel: '新增仓库',
    entity: { name: '仓库', labelKey: 'warehouseName', codeKey: 'warehouseCode' },
    filter: {
      fields: [
        { name: 'warehouseCode', label: '仓库编码', type: 'input', placeholder: '仓库编码' },
        { name: 'warehouseName', label: '仓库名称', type: 'input', placeholder: '仓库名称' },
        { name: 'warehouseType', label: '仓库类型', type: 'select', optionsKey: 'types', rowKey: 'warehouseType' },
        { name: 'factoryId', label: '所属工厂', type: 'select', optionsKey: 'factories', rowKey: 'factoryId' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'warehouseCode', label: '仓库编码', type: 'mono' },
      { key: 'warehouseName', label: '仓库名称', type: 'primary' },
      { key: 'factoryLabel', label: '所属工厂', type: 'ellipsis' },
      { key: 'companyLabel', label: '所属公司', type: 'ellipsis' },
      { key: 'warehouseType', label: '仓库类型', type: 'tagMap', map: 'typeMap' },
      { key: 'address', label: '仓库地址', type: 'ellipsis' },
      { key: 'admin', label: '管理员', type: 'text' },
      { key: 'phone', label: '联系电话', type: 'mono' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: { typeMap: { raw: { label: '原材料库', cls: 'tag-info' }, semi: { label: '半成品库', cls: 'tag-info' }, finished: { label: '成品库', cls: 'tag-success' }, defect: { label: '不良品库', cls: 'tag-warning' } } },
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail', 'edit', 'more'],
    moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }],
    create: {
      modalId: 'warehouse-modal',
      formId: 'warehouse-form',
      prefix: 'warehouse',
      title: '新增仓库',
      width: 800,
      layout: 'double',
      groups: [
        { title: '基本信息', fields: [
          { name: 'warehouseCode', label: '仓库编码', type: 'input', placeholder: '留空则按编码规则自动生成', help: '留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。' },
          { name: 'warehouseName', label: '仓库名称', type: 'input', required: true, placeholder: '请输入仓库名称' },
          { name: 'factoryId', label: '所属工厂', type: 'select', optionsKey: 'factoryOptions', placeholder: '选择所属工厂', help: '所属工厂非必填；只可选择启用工厂，已停用工厂/停用公司下的工厂不可新选。' },
          { name: 'warehouseType', label: '仓库类型', type: 'select', optionsKey: 'typeOptions', placeholder: '请选择' }
        ] },
        { title: '地址与联系', fields: [
          { name: 'address', label: '仓库地址', type: 'input', placeholder: '请输入仓库地址' },
          { name: 'admin', label: '管理员', type: 'input', placeholder: '请输入管理员' },
          { name: 'phone', label: '联系电话', type: 'input', placeholder: '请输入联系电话' }
        ] },
        { title: '状态与备注', fields: [
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ]
    },
    detail: {
      drawerId: 'warehouse-drawer',
      title: '仓库详情',
      fields: [
        { key: 'warehouseCode', label: '仓库编码' },
        { key: 'warehouseName', label: '仓库名称' },
        { key: 'factoryLabel', label: '所属工厂' },
        { key: 'companyLabel', label: '所属公司' },
        { key: 'warehouseType', label: '仓库类型', type: 'tagMap', map: 'typeMap' },
        { key: 'address', label: '仓库地址' },
        { key: 'admin', label: '管理员' },
        { key: 'phone', label: '联系电话' },
        { key: 'status', label: '状态', type: 'status' },
        { key: 'remark', label: '备注' },
        { key: 'creator', label: '创建者' },
        { key: 'createdAt', label: '创建时间' },
        { key: 'updater', label: '更新者' },
        { key: 'updatedAt', label: '更新时间' }
      ]
    },
    notes: {
      edit: { id: 'warehouse-note-modal', title: '编辑仓库（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 1400
  });
})(window);
