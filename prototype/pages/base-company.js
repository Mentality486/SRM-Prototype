/* ==========================================================================
   MING SRM · R5 Batch 2A page module · base-company (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'base-company',
    prefix: 'company',
    eyebrow: 'BASE · COMPANIES',
    title: '公司管理',
    lede: '公司主数据：编码、全称、业务角色（供应商/客户/两者）与联系信息（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['基础档案', '公司管理'],
    perm: 'base:company:list',
    primaryLabel: '新增公司',
    entity: { name: '公司', labelKey: 'companyName', codeKey: 'companyCode' },
    filter: {
      fields: [
        { name: 'companyCode', label: '公司编码', type: 'input', placeholder: '公司编码' },
        { name: 'companyName', label: '公司全称', type: 'input', placeholder: '公司全称' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'companyCode', label: '公司编码', type: 'mono' },
      { key: 'companyName', label: '公司全称', type: 'primary' },
      { key: 'businessRole', label: '业务角色', type: 'tagMap', map: 'roleMap' },
      { key: 'shortName', label: '公司简称', type: 'ellipsis' },
      { key: 'creditCode', label: '信用代码', type: 'monoEllipsis' },
      { key: 'contact', label: '联系人', type: 'text' },
      { key: 'phone', label: '联系电话', type: 'mono' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: { roleMap: { supplier: { label: '供应商', cls: 'tag-info' }, customer: { label: '客户', cls: 'tag-neutral' }, both: { label: '两者', cls: 'tag-warning' } } },
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail', 'edit', 'more'],
    moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }],
    create: {
      modalId: 'company-modal',
      formId: 'company-form',
      prefix: 'company',
      title: '新增公司',
      width: 820,
      layout: 'double',
      groups: [
        { title: '基本信息', fields: [
          { name: 'companyCode', label: '公司编码', type: 'input', placeholder: '留空则按编码规则自动生成', help: '留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。' },
          { name: 'companyName', label: '公司全称', type: 'input', required: true, placeholder: '请输入公司全称' },
          { name: 'businessRole', label: '业务角色', type: 'select', optionsKey: 'businessRoles', value: 'supplier', help: '业务角色是该公司的往来身份，不是企业法律形态（集团总部/有限公司/分公司）。' },
          { name: 'shortName', label: '公司简称', type: 'input', placeholder: '请输入公司简称' }
        ] },
        { title: '登记与地址', fields: [
          { name: 'creditCode', label: '统一社会信用代码', type: 'input', placeholder: '18 位统一社会信用代码' },
          { name: 'address', label: '注册地址', type: 'input', placeholder: '请输入注册地址' }
        ] },
        { title: '联系人信息', fields: [
          { name: 'contact', label: '联系人', type: 'input', placeholder: '联系人' },
          { name: 'phone', label: '联系电话', type: 'input', placeholder: '联系电话' }
        ] },
        { title: '状态与备注', fields: [
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ]
    },
    detail: {
      drawerId: 'company-drawer',
      title: '公司详情',
      fields: [
        { key: 'companyCode', label: '公司编码' },
        { key: 'companyName', label: '公司全称' },
        { key: 'businessRole', label: '业务角色', type: 'tagMap', map: 'roleMap' },
        { key: 'shortName', label: '公司简称' },
        { key: 'creditCode', label: '统一社会信用代码' },
        { key: 'address', label: '注册地址' },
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
      edit: { id: 'company-note-modal', title: '编辑公司（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 1360
  });
})(window);
