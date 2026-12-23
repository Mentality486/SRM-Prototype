/* ==========================================================================
   MING SRM · R5 Batch 2B page module · base-material (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'base-material',
    prefix: 'material',
    storeKey: 'r5-batch2b',
    eyebrow: 'BASE · MATERIALS',
    title: '物料档案',
    lede: '物料主数据：编码、名称、品类、规格与计量信息（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['基础档案', '物料档案'],
    perm: 'base:material:list',
    primaryLabel: '新增物料',
    entity: { name: '物料', labelKey: 'materialName', codeKey: 'materialCode' },
    filter: {
      fields: [
        { name: 'materialCode', label: '物料编码', type: 'input', placeholder: '物料编码' },
        { name: 'materialName', label: '物料名称', type: 'input', placeholder: '物料名称' },
        { name: 'categoryId', label: '采购品类', type: 'select', optionsKey: 'categories', rowKey: 'categoryId' },
        { name: 'unitId', label: '计量单位', type: 'select', optionsKey: 'units', rowKey: 'unitId' },
        { name: 'materialType', label: '物料类型', type: 'select', optionsKey: 'materialTypes', rowKey: 'materialType' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'materialCode', label: '物料编码', type: 'mono' },
      { key: 'materialName', label: '物料名称', type: 'primary' },
      { key: 'categoryLabel', label: '采购品类', type: 'ellipsis' },
      { key: 'spec', label: '规格', type: 'ellipsis' },
      { key: 'model', label: '型号', type: 'ellipsis' },
      { key: 'brand', label: '品牌', type: 'ellipsis' },
      { key: 'unitLabel', label: '计量单位', type: 'ellipsis' },
      { key: 'refPrice', label: '参考单价', type: 'num' },
      { key: 'materialType', label: '物料类型', type: 'tagMap', map: 'typeMap' },
      { key: 'erpCode', label: 'ERP 物料编码', type: 'monoEllipsis' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: { typeMap: { raw: { label: '原材料', cls: 'tag-info' }, semi: { label: '半成品', cls: 'tag-neutral' }, finished: { label: '成品', cls: 'tag-neutral' }, equipment: { label: '设备', cls: 'tag-neutral' }, spare: { label: '备件', cls: 'tag-neutral' } } },
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail', 'edit', { key: 'toggleStatus', inline: true, tone: 'warning' }, 'delete'],
    moreMenu: null,
    create: {
      container: 'drawer',
      modalId: 'material-modal',
      formId: 'material-form',
      prefix: 'material',
      title: '新增物料',
      width: 720,
      layout: 'double',
      groups: [
        { title: '基本信息', fields: [
          { name: 'materialCode', label: '物料编码', type: 'input', placeholder: '留空则按编码规则自动生成', help: '留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。' },
          { name: 'materialName', label: '物料名称', type: 'input', required: true, placeholder: '请输入物料名称' },
          { name: 'categoryId', label: '采购品类', type: 'select', optionsKey: 'categoryOptions', placeholder: '选择采购品类' },
          { name: 'unitId', label: '计量单位', type: 'select', optionsKey: 'unitOptions', placeholder: '选择计量单位', required: true },
          { name: 'materialType', label: '物料类型', type: 'select', optionsKey: 'typeOptions', placeholder: '选择物料类型' },
          { name: 'brand', label: '品牌', type: 'input', placeholder: '请输入品牌' }
        ] },
        { title: '规格与价格', fields: [
          { name: 'spec', label: '规格', type: 'input', placeholder: '请输入规格' },
          { name: 'model', label: '型号', type: 'input', placeholder: '请输入型号' },
          { name: 'refPrice', label: '参考价格', type: 'input', placeholder: '参考价（元）', help: '档案参考值，不是采购成交价；按字符串提交，最多 6 位小数（后端列 DECIMAL(18,6)）。' },
          { name: 'erpCode', label: 'ERP 物料编码', type: 'input', placeholder: 'ERP 集成预留字段' }
        ] },
        { title: '状态与备注', fields: [
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）', help: '后端没有独立的「物料描述 / 辅助单位 / 换算系数 / 精度」字段：物料描述可记录在备注；辅助单位与换算关系在「计量单位」中维护，本页不伪造这些字段。' }
        ] }
      ]
    },
    detail: {
      drawerId: 'material-drawer',
      title: '物料详情',
      width: 500,
      groups: [
        { key: 'basic', title: '基本信息', fields: [
          { key: 'materialCode', label: '物料编码' },
          { key: 'materialName', label: '物料名称' },
          { key: 'spec', label: '规格' },
          { key: 'model', label: '型号' },
          { key: 'brand', label: '品牌' },
          { key: 'refPrice', label: '参考价格' },
          { key: 'remark', label: '备注' }
        ] },
        { key: 'category', title: '分类信息', fields: [
          { key: 'categoryLabel', label: '采购品类' },
          { key: 'categoryPath', label: '分类路径' },
          { key: 'categoryId', label: '分类 ID' }
        ] },
        { key: 'unit', title: '计量信息', fields: [
          { key: 'unitLabel', label: '计量单位' },
          { key: 'unitPk', label: '计量单位 ID' }
        ] },
        { key: 'status', title: '状态信息', fields: [
          { key: 'status', label: '状态', type: 'status' },
          { key: 'materialType', label: '物料类型', type: 'tagMap', map: 'typeMap' },
          { key: 'sourceType', label: '来源类型' },
          { key: 'erpCode', label: 'ERP 编码' }
        ] },
        { key: 'audit', title: '审计信息', fields: [
          { key: 'creator', label: '创建者' },
          { key: 'createdAt', label: '创建时间' },
          { key: 'updater', label: '更新者' },
          { key: 'updatedAt', label: '更新时间' }
        ] }
      ]
    },
    notes: {
      edit: { id: 'material-note-modal', title: '编辑物料（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 1720
  });
})(window);
