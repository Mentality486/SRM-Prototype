/* ==========================================================================
   MING SRM · R5 Batch 5A page module · procurement-po (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'procurement-po',
    prefix: 'po',
    storeKey: 'r5-batch5',
    layout: 'flat',
    eyebrow: 'PROCUREMENT · PURCHASE ORDERS',
    title: '采购订单',
    lede: '采购订单查询与新建（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）。',
    breadcrumb: ['采购需求', '采购订单'],
    perm: 'prc:po:list',
    entity: { name: '采购订单', labelKey: 'orderTitle', codeKey: 'orderNo' },
    countUnit: '条',
    filter: {
      buttons: ['query', 'reset', 'create'],
      createLabel: '新增订单',
      fields: [
        { name: 'orderNo', label: '订单号', type: 'input', placeholder: '订单号' },
        { name: 'orderTitle', label: '标题', type: 'input', placeholder: '标题' },
        { name: 'bizStatus', label: '业务状态', type: 'select', optionsKey: 'bizStatus' },
        { name: 'approvalStatus', label: '审批状态', type: 'select', optionsKey: 'approvalStatus' }
      ]
    },
    columns: [
      { key: 'orderNo', label: '订单号', type: 'mono' },
      { key: 'orderTitle', label: '订单标题', type: 'primary' },
      { key: 'orderDate', label: '订单日期', type: 'nowrap' },
      { key: 'bizStatus', label: '业务状态', type: 'tagMap', map: 'bizStatusMap' },
      { key: 'totalAmount', label: '总金额', type: 'num' },
      { key: 'currency', label: '币种', type: 'text' },
      { key: 'supplierCount', label: '供应商数', type: 'num' },
      { key: 'confirmTime', label: '确认时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: {
      bizStatusMap: {
        draft: { label: '草稿', cls: 'tag-neutral' },
        pending: { label: '审批中', cls: 'tag-info' },
        published: { label: '已发布', cls: 'tag-info' },
        confirmed: { label: '已确认', cls: 'tag-info' },
        partialShipped: { label: '部分发货', cls: 'tag-info' },
        completed: { label: '已完成', cls: 'tag-success' },
        closed: { label: '已关闭', cls: 'tag-neutral' },
        cancelled: { label: '已取消', cls: 'tag-danger' }
      },
      approvalMap: {
        notSubmitted: { label: '未提交', cls: 'tag-neutral' },
        pending: { label: '审批中', cls: 'tag-info' },
        approved: { label: '已通过', cls: 'tag-success' },
        rejected: { label: '已驳回', cls: 'tag-danger' },
        withdrawn: { label: '已撤回', cls: 'tag-neutral' }
      }
    },
    pagination: null,
    startEmpty: true,
    emptyState: {
      inTable: true,
      icon: 'i-inbox',
      title: '暂无数据',
      text: '暂无采购订单，可点击下方按钮新增订单（DEMO 演示）。',
      actionLabel: '新增订单',
      action: 'open-create'
    },
    demoRowsToggle: true,
    demoRowsToggleOnLabel: '查看示例行（DEMO）',
    demoRowsToggleOffLabel: '返回空态（DEMO）',
    rowActions: [],
    emptyActionText: '—',
    moreMenu: null,
    create: {
      container: 'drawer',
      modalId: 'po-modal',
      formId: 'po-form',
      prefix: 'po',
      title: '新增采购订单',
      width: 960,
      layout: 'double',
      groups: [
        { title: '订单信息', fields: [
          { name: 'orderTitle', label: '订单标题', type: 'input', required: true, placeholder: '请输入订单标题' },
          { name: 'orderDate', label: '订单日期', type: 'date', required: true, value: '2026-12-24' },
          { name: 'expectedDate', label: '期望交付', type: 'date', placeholder: '选择日期' },
          { name: 'currency', label: '币种', type: 'input', value: 'CNY', placeholder: 'CNY' },
          { name: 'paymentTerm', label: '付款条件', type: 'input', placeholder: '请输入付款条件' },
          { name: 'deliveryTerm', label: '交货条件', type: 'input', placeholder: '请输入交货条件' },
          { name: 'remark', label: '备注', type: 'input', col: 'full', placeholder: '请输入备注（单行）' }
        ] },
        { title: '采购明细', fields: [
          {
            name: 'lines', label: '采购明细', type: 'lineItems', col: 'full', showLabel: false,
            minWidth: 900,
            columns: [
              { key: 'supplierId', label: '供应商', type: 'select', optionsKey: 'suppliers', placeholder: '请选择' },
              { key: 'materialName', label: '物料名称', type: 'input', placeholder: '物料名称' },
              { key: 'spec', label: '规格', type: 'input', placeholder: '规格' },
              { key: 'unit', label: '单位', type: 'input', placeholder: '单位' },
              { key: 'qty', label: '数量', type: 'number', min: 0, step: 0.001, value: '1.000', placeholder: '1.000', thTitle: '三位小数步进示例（DEMO）' },
              { key: 'price', label: '未税单价', type: 'number', min: 0, step: 0.0001, value: '0.0000', placeholder: '0.0000', thTitle: '四位小数步进示例（DEMO）' },
              { key: 'taxRate', label: '税率', type: 'number', min: 0, max: 1, step: 0.01, value: '0.13', placeholder: '0.13', thTitle: '小数形态示例：0.13 表示 13%（DEMO 约定）' },
              { key: 'deliveryDate', label: '交期', type: 'date' },
              { key: 'actions', label: '操作', type: 'remove', labelText: '移除' }
            ],
            addLabel: '增加明细', addAction: 'add-line', removeLabel: '移除',
            totalKey: 'untaxedTotal', totalTemplate: '未税合计（DEMO）：{total}', totalFormula: 'qty*price',
            defaultRow: { qty: '1.000', price: '0.0000', taxRate: '0.13' },
            initialRows: [{}], minRows: 0, maxRows: 10,
            emptyText: '暂无明细行（DEMO）',
            help: '未税合计 = Σ(数量 × 未税单价)（DEMO 候选，真实公式/税额/含税合计未采集 UNVERIFIED）；数量/未税单价/税率步进精度为示例。'
          }
        ] }
      ]
    },
    detail: null,
    notes: {},
    tableMinWidth: 1080
  });
})(window);
