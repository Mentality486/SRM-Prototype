/* ==========================================================================
   MING SRM · R5 Batch 2B page module · base-factory (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'base-factory',
    prefix: 'factory',
    storeKey: 'r5-batch2b',
    eyebrow: 'BASE · FACTORIES',
    title: '工厂管理',
    lede: '工厂主数据：编码、名称、所属公司与联系信息（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['基础档案', '工厂管理'],
    perm: 'base:factory:list',
    primaryLabel: '新增工厂',
    entity: { name: '工厂', labelKey: 'factoryName', codeKey: 'factoryCode' },
    filter: {
      fields: [
        { name: 'factoryCode', label: '工厂编码', type: 'input', placeholder: '工厂编码' },
        { name: 'factoryName', label: '工厂名称', type: 'input', placeholder: '工厂名称' },
        { name: 'companyId', label: '所属公司', type: 'select', optionsKey: 'companies', rowKey: 'companyId' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'factoryCode', label: '工厂编码', type: 'mono' },
      { key: 'factoryName', label: '工厂名称', type: 'primary' },
      { key: 'companyLabel', label: '所属公司', type: 'ellipsis' },
      { key: 'contact', label: '联系人', type: 'text' },
      { key: 'phone', label: '联系电话', type: 'mono' },
      { key: 'address', label: '地址', type: 'ellipsis' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail', 'edit', 'more'],
    moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }],
    create: {
      modalId: 'factory-modal',
      formId: 'factory-form',
      prefix: 'factory',
      title: '新增工厂',
      width: 800,
      layout: 'double',
      groups: [
        { title: '基本信息', fields: [
          { name: 'factoryCode', label: '工厂编码', type: 'input', placeholder: '留空则按编码规则自动生成', help: '留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。' },
          { name: 'factoryName', label: '工厂名称', type: 'input', required: true, placeholder: '请输入工厂名称' },
          { name: 'companyId', label: '所属公司', type: 'select', optionsKey: 'companyOptions', placeholder: '选择所属公司', help: '所属公司非必填；只可选择启用中的公司，已停用的公司不可新选。' }
        ] },
        { title: '地址与联系', fields: [
          { name: 'address', label: '地址', type: 'input', placeholder: '请输入地址' },
          { name: 'contact', label: '联系人', type: 'input', placeholder: '请输入联系人' },
          { name: 'phone', label: '联系电话', type: 'input', placeholder: '请输入联系电话' }
        ] },
        { title: '状态与备注', fields: [
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ]
    },
    detail: {
      drawerId: 'factory-drawer',
      title: '工厂详情',
      fields: [
        { key: 'factoryCode', label: '工厂编码' },
        { key: 'factoryName', label: '工厂名称' },
        { key: 'companyLabel', label: '所属公司' },
        { key: 'address', label: '地址' },
        { key: 'contact', label: '联系人' },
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
      edit: { id: 'factory-note-modal', title: '编辑工厂（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 1150
  });
})(window);
