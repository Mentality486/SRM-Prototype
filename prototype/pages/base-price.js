/* ==========================================================================
   MING SRM · R5 Batch 3 page module · base-price (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'base-price',
    prefix: 'price',
    storeKey: 'r5-batch3',
    eyebrow: 'BASE · PRICES',
    title: '价格库',
    lede: '价格档案：按物料与供应商维度维护基准价、币种与生效区间（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）。',
    breadcrumb: ['基础档案', '价格库'],
    perm: 'base:price:list',
    primaryLabel: '新增价格',
    entity: { name: '价格', labelKey: 'materialName', codeKey: 'materialCode' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'materialId', label: '物料', type: 'select', optionsKey: 'materials', rowKey: 'materialId' },
        { name: 'categoryId', label: '采购品类', type: 'select', optionsKey: 'categories', rowKey: 'categoryId' },
        { name: 'specModel', label: '规格型号', type: 'input', placeholder: '规格型号（模糊查询）' },
        { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'suppliers', rowKey: 'supplierId' },
        { name: 'priceSource', label: '价格来源', type: 'select', optionsKey: 'priceSources', rowKey: 'priceSourceValue' },
        { name: 'currency', label: '币种', type: 'select', optionsKey: 'currencies', rowKey: 'currencyValue' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'materialCode', label: '物料编码', type: 'mono' },
      { key: 'materialName', label: '物料名称', type: 'primary' },
      { key: 'specModel', label: '规格型号', type: 'ellipsis' },
      { key: 'quoteUnit', label: '报价单位', type: 'text' },
      { key: 'refPrice', label: '参考单价', type: 'num' },
      { key: 'currency', label: '币种', type: 'text' },
      { key: 'taxRateLabel', label: '税率', type: 'text' },
      { key: 'effectiveDate', label: '生效日期', type: 'nowrap' },
      { key: 'expireDate', label: '失效日期', type: 'nowrap' },
      { key: 'priceSource', label: '价格来源', type: 'text' },
      { key: 'supplier', label: '供应商', type: 'ellipsis' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: [10] },
    startEmpty: true,
    emptyState: { inTable: true, icon: 'i-file-text', title: '暂无价格', text: '当前本地 DEMO 数据为空（价格库默认 0 行）。可点击「新增价格」，或使用工具栏「查看示例行（DEMO）」查看 15 列示例。', actionLabel: '新增价格', action: 'open-create' },
    demoRowsToggle: true,
    demoRowsToggleOnLabel: '查看示例行（DEMO）',
    demoRowsToggleOffLabel: '返回空态（DEMO）',
    rowActions: [{ key: 'openCreate', label: '新增价格', tone: 'info' }],
    moreMenu: null,
    create: {
      container: 'drawer',
      modalId: 'price-modal',
      formId: 'price-form',
      prefix: 'price',
      title: '新增价格',
      width: 720,
      layout: 'double',
      groups: [
        { title: '标的与归属', fields: [
          { name: 'materialId', label: '物料', type: 'select', optionsKey: 'materialOptions', required: true, placeholder: '选择物料', help: '真实物料列表 41 项未采集（UNVERIFIED），此处为中性 DEMO 占位。' },
          { name: 'categoryId', label: '采购品类', type: 'select', optionsKey: 'categoryOptions', placeholder: '默认继承物料品类', help: '默认继承物料品类（真实联动未采集，UNVERIFIED）。' },
          { name: 'specModel', label: '规格型号', type: 'input', placeholder: '同物料多规格分别定价时填写' },
          { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'supplierOptions', help: '空=通用参考价；真实供应商列表 91 项未采集（UNVERIFIED）。' }
        ] },
        { title: '报价', fields: [
          { name: 'quoteUnit', label: '报价单位', type: 'select', optionsKey: 'unitOptions', placeholder: '默认继承物料单位', help: '默认继承物料单位（真实联动未采集）。' },
          { name: 'priceSource', label: '价格来源', type: 'select', optionsKey: 'priceSourceOptions', value: 'ref', required: true },
          { name: 'refPrice', label: '参考单价', type: 'number', required: true, min: 0, step: 0.01, placeholder: '0.00' },
          { name: 'currency', label: '币种', type: 'select', optionsKey: 'currencyOptions', value: 'CNY' },
          { name: 'taxRate', label: '税率', type: 'select', optionsKey: 'taxRateOptions', placeholder: '选择税率' },
          { name: 'taxIncluded', label: '是否含税', type: 'switch', labels: { off: '不含税', on: '含税' }, value: false, col: 'full' }
        ] },
        { title: '有效期', fields: [
          { name: 'effectiveDate', label: '生效日期', type: 'date', required: true },
          { name: 'expireDate', label: '失效日期', type: 'date', help: '可空=长期有效；与生效日期先后规则未采集（UNVERIFIED）。' }
        ] },
        { title: '备注', fields: [
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ]
    },
    detail: null,
    notes: {},
    tableMinWidth: 1600
  });
})(window);
