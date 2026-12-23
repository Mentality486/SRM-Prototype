/* ==========================================================================
   MING SRM · R5 Batch 4A page module · supplier-cooperation (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'supplier-cooperation',
    prefix: 'cooperation',
    storeKey: 'r5-batch4',
    eyebrow: 'SUPPLIER · COOPERATIONS',
    title: '合作关系',
    lede: '供应商与采购品类/工厂的合作关系、合作状态与有效期（本地静态原型，全部为 DEMO 演示数据；列表 Tag 有效/暂停/终止，详情 Tag 正常合作为已观察文案）。',
    breadcrumb: ['供应商管理', '合作关系'],
    perm: 'sup:cooperation:list',
    primaryLabel: '新增合作关系',
    entity: { name: '合作关系', labelKey: 'supplierLabel', codeKey: 'sourceApplyNo' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'suppliers' },
        { name: 'categoryId', label: '采购品类', type: 'select', optionsKey: 'categories', rowKey: 'category' },
        { name: 'factoryId', label: '工厂', type: 'select', optionsKey: 'factories', rowKey: 'factory' },
        { name: 'coopStatus', label: '合作状态', type: 'select', optionsKey: 'coopStatus' }
      ]
    },
    columns: [
      { key: 'supplierLabel', label: '供应商', type: 'primary' },
      { key: 'categoryLabel', label: '采购品类', type: 'ellipsis' },
      { key: 'factoryLabel', label: '合作工厂', type: 'ellipsis' },
      { key: 'coopStatus', label: '合作状态', type: 'tagMap', map: 'coopMap' },
      { key: 'effectiveDate', label: '生效日期', type: 'nowrap' },
      { key: 'expireDate', label: '失效日期', type: 'nowrap' },
      { key: 'sourceApplyNo', label: '来源准入单', type: 'noteLink', action: 'sourceAdmission', mono: true },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: {
      coopMap: {
        active: { label: '有效', cls: 'tag-success' },
        paused: { label: '暂停', cls: 'tag-warning' },
        terminated: { label: '终止', cls: 'tag-danger' }
      }
    },
    detailTagMaps: {
      coopDetailMap: {
        active: { label: '正常合作', cls: 'tag-success' },
        paused: { label: '暂停合作', cls: 'tag-warning' },
        terminated: { label: '终止合作', cls: 'tag-danger' }
      }
    },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: [
      'detail',
      'edit',
      {
        key: 'pause',
        label: '暂停',
        tone: 'warning',
        confirm: {
          title: '暂停合作（演示）',
          desc: '将把该合作关系的本地 DEMO 合作状态更新为「暂停」。真实暂停规则及对下游影响未采集（UNVERIFIED）；确认后仅更新本地 DEMO 合作状态，不执行真实操作。',
          okLabel: '确认暂停（演示）'
        },
        statusOp: { field: 'coopStatus', labelField: 'coopStatusLabel', to: 'paused', label: '暂停' }
      },
      {
        key: 'terminate',
        label: '终止',
        tone: 'danger',
        confirm: {
          title: '终止合作（演示）',
          desc: '将把该合作关系的本地 DEMO 合作状态更新为「终止」（记录保留，不同于删除）。真实终止规则及对下游影响未采集（UNVERIFIED）；确认后仅更新本地 DEMO 合作状态，不执行真实操作。',
          okLabel: '确认终止（演示）',
          okClass: 'btn btn-danger'
        },
        statusOp: { field: 'coopStatus', labelField: 'coopStatusLabel', to: 'terminated', label: '终止' }
      },
      'delete'
    ],
    moreMenu: null,
    create: {
      modalId: 'cooperation-modal',
      formId: 'cooperation-form',
      prefix: 'cooperation',
      title: '新增合作关系',
      width: 720,
      layout: 'double',
      groups: [
        { title: '合作范围', fields: [
          { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'supplierOptions', required: true, placeholder: '选择供应商', help: '真实供应商 91 项未采集（UNVERIFIED），此处为中性 DEMO 占位。' },
          { name: 'categoryId', label: '采购品类', type: 'select', optionsKey: 'categoryOptions', required: true, placeholder: '选择品类' },
          { name: 'factoryId', label: '合作工厂', type: 'select', optionsKey: 'factoryOptions', required: true, placeholder: '选择工厂', help: '真实工厂 2 项未采集（UNVERIFIED），此处为中性 DEMO 占位。' },
          { name: 'coopStatus', label: '合作状态', type: 'select', optionsKey: 'coopStatusOptions', value: 'active' }
        ] },
        { title: '状态与有效期', fields: [
          { name: 'effectiveDate', label: '生效日期', type: 'date', placeholder: '选择生效日期' },
          { name: 'expireDate', label: '失效日期', type: 'date', placeholder: '选择失效日期', help: '可空表示长期有效（DEMO 示例）；与生效日期先后规则未采集（UNVERIFIED）。' }
        ] },
        { title: '备注', fields: [
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', rows: 3, maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ]
    },
    detail: {
      drawerId: 'cooperation-drawer',
      title: '合作关系详情',
      width: 520,
      desc: '只读详情（DEMO）；字段结构来自证据（VERIFIED）；暂停/终止/删除/提交与交互未验证（UNVERIFIED）。',
      fields: [
        { key: 'supplierLabel', label: '供应商' },
        { key: 'categoryLabel', label: '采购品类' },
        { key: 'factoryLabel', label: '合作工厂' },
        { key: 'coopStatus', label: '合作状态', type: 'tagMap', map: 'coopDetailMap' },
        { key: 'effectiveDate', label: '生效日期' },
        { key: 'expireDate', label: '失效日期' },
        { key: 'sourceApplyNo', label: '来源准入单', type: 'noteLink', action: 'sourceAdmission', mono: true },
        { key: 'remark', label: '备注' },
        { key: 'creator', label: '创建者' },
        { key: 'createdAt', label: '创建时间', mono: true }
      ]
    },
    notes: {
      edit: { id: 'cooperation-note-modal', title: '编辑合作关系（未采集）', desc: '旧系统编辑表单/回填/提交结果未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' },
      sourceAdmission: { id: 'source-admission-note-modal', title: '来源准入单（未采集）', desc: '来源准入单的真实跳转行为与目标页面未采集（UNVERIFIED）；本原型仅展示单号，不跳转、不请求。' }
    },
    tableMinWidth: 1200
  });
})(window);
