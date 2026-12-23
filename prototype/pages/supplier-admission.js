/* ==========================================================================
   MING SRM · R5 Batch 4A page module · supplier-admission (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'supplier-admission',
    prefix: 'admission',
    storeKey: 'r5-batch4',
    eyebrow: 'SUPPLIER · ADMISSIONS',
    title: '准入申请',
    lede: '供应商准入申请与审批轨迹查询（本地静态原型，全部为 DEMO 演示数据；审批写入动作未采集，不提供审批按钮）。',
    breadcrumb: ['供应商管理', '准入申请'],
    perm: 'sup:admission:list',
    primaryLabel: '新增准入申请',
    entity: { name: '准入申请', labelKey: 'applyNo', codeKey: '' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'suppliers' },
        { name: 'applyNo', label: '申请单号', type: 'input', placeholder: '申请单号' },
        { name: 'approvalStatus', label: '审批状态', type: 'select', optionsKey: 'approvalStatus' }
      ]
    },
    columns: [
      { key: 'applyNo', label: '申请单号', type: 'mono' },
      { key: 'supplierLabel', label: '供应商', type: 'primary' },
      { key: 'applyReason', label: '申请原因', type: 'ellipsis' },
      { key: 'applicant', label: '申请人', type: 'text' },
      { key: 'applyTime', label: '申请时间', type: 'nowrap' },
      { key: 'approvalStatus', label: '审批状态', type: 'tagMap', map: 'approvalMap' },
      { key: 'currentNode', label: '当前节点', type: 'text' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: {
      approvalMap: {
        draft: { label: '草稿', cls: 'tag-neutral' },
        pending: { label: '审批中', cls: 'tag-info' },
        approved: { label: '已通过', cls: 'tag-success' },
        rejected: { label: '已驳回', cls: 'tag-danger' },
        withdrawn: { label: '已撤回', cls: 'tag-neutral' }
      },
      categoryMap: {
        raw: { label: '原材料', cls: 'tag-info' },
        electronic: { label: '电子元器件', cls: 'tag-info' },
        equipment: { label: '生产设备', cls: 'tag-info' },
        asset: { label: '设备资产', cls: 'tag-info' },
        hardware: { label: '五金结构件', cls: 'tag-info' },
        service: { label: '服务', cls: 'tag-info' },
        packaging: { label: '包装材料', cls: 'tag-info' },
        engineering: { label: '工程', cls: 'tag-info' }
      },
      factoryMap: {
        f1: { label: '示例工厂 A', cls: 'tag-neutral' },
        f2: { label: '示例工厂 B', cls: 'tag-neutral' }
      }
    },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail'],
    moreMenu: null,
    create: {
      modalId: 'admission-modal',
      formId: 'admission-form',
      prefix: 'admission',
      title: '新增准入申请',
      width: 520,
      layout: 'single',
      groups: [
        { title: '申请对象', fields: [
          { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'supplierOptions', required: true, placeholder: '选择供应商', help: '真实供应商 91 项未采集（UNVERIFIED），此处为中性 DEMO 占位。' },
          { name: 'categoryId', label: '申请准入品类', type: 'select', optionsKey: 'categoryOptions', required: true, placeholder: '选择采购品类' },
          { name: 'factoryId', label: '申请合作工厂', type: 'select', optionsKey: 'factoryOptions', required: true, placeholder: '选择工厂', help: '真实工厂 2 项未采集（UNVERIFIED），此处为中性 DEMO 占位。' }
        ] },
        { title: '说明', fields: [
          { name: 'applyReason', label: '申请原因', type: 'textarea', col: 'full', rows: 3, maxlength: 1000, counter: true, placeholder: '申请原因（最多 1000 字符，示例）' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', rows: 3, maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ]
    },
    detail: {
      drawerId: 'admission-drawer',
      title: '准入申请详情',
      width: 560,
      desc: '只读详情（DEMO）；字段与审批历史结构来自证据（VERIFIED 文本）；交互/提交/审批未验证（UNVERIFIED）。',
      fields: [
        { key: 'applyNo', label: '申请单号', mono: true },
        { key: 'supplierLabel', label: '供应商' },
        { key: 'applyReason', label: '申请原因', col: 'full' },
        { key: 'applicant', label: '申请人' },
        { key: 'applyTime', label: '申请时间', mono: true },
        { key: 'approvalStatus', label: '审批状态', type: 'tagMap', map: 'approvalMap' },
        { key: 'currentNode', label: '当前节点' },
        { key: 'approvalOpinion', label: '审批意见', col: 'full' },
        { key: 'approver', label: '审批人' },
        { key: 'approveTime', label: '审批时间', mono: true },
        { key: 'category', label: '申请品类', type: 'tagMap', map: 'categoryMap' },
        { key: 'factory', label: '合作工厂', type: 'tagMap', map: 'factoryMap' },
        { key: 'remark', label: '备注', col: 'full' }
      ],
      timeline: { key: 'approvalHistory', title: '审批历史', emptyText: '暂无审批历史' }
    },
    notes: {},
    tableMinWidth: 1120
  });
})(window);
