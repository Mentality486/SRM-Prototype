/* ==========================================================================
   MING SRM · R5 Batch 2B page module · base-tax-rate (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'base-tax-rate',
    prefix: 'taxrate',
    storeKey: 'r5-batch2b',
    eyebrow: 'BASE · TAX RATES',
    title: '税率管理',
    lede: '维护企业适用税率及有效区间，供价格库引用与按业务日期解析（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['基础档案', '税率管理'],
    perm: 'base:taxRate:list',
    primaryLabel: '新增税率',
    entity: { name: '税率', labelKey: 'taxName', codeKey: '' },
    topPanel: {
      kind: 'parse',
      id: 'taxrate-parse',
      title: '按业务日期解析适用税率',
      dateId: 'taxrate-parse-date',
      dateName: 'businessDate',
      dateLabel: '业务日期',
      dateAriaLabel: '按业务日期查适用税率',
      buttonLabel: '解析',
      modalId: 'taxrate-parse-modal',
      help: '解析规则：后端按「已启用 + 生效日期≤业务日期 + 未失效」匹配唯一税率；若该日期没有匹配记录，请先在列表中新增一条覆盖该日期的有效税率。不得用前端硬编码模拟解析结果。'
    },
    filter: {
      fields: [
        { name: 'taxName', label: '税率名称', type: 'input', placeholder: '税率名称（模糊）' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'taxName', label: '税率名称', type: 'primary' },
      { key: 'taxValueLabel', label: '税率值', type: 'num' },
      { key: 'effectiveLabel', label: '生效日期', type: 'nowrap' },
      { key: 'expireLabel', label: '失效日期', type: 'nowrap' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail', 'edit', 'more'],
    moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }],
    create: {
      modalId: 'taxrate-modal',
      formId: 'taxrate-form',
      prefix: 'taxrate',
      title: '新增税率',
      width: 760,
      layout: 'double',
      groups: [
        { title: '基本信息', fields: [
          { name: 'taxName', label: '税率名称', type: 'input', required: true, placeholder: '如 13%增值税', help: '必填，全系统唯一，最多 50 字符' },
          { name: 'taxValue', label: '税率值', type: 'number', required: true, min: 0, max: 1, step: 0.000001, placeholder: '如 0.13', help: '小数形式，0~1，最多 6 位小数；13% 请填 0.13' }
        ] },
        { title: '有效期间', fields: [
          { name: 'effectiveDate', label: '生效日期', type: 'date', required: true, help: '必填；未配置生效日期的税率无法被按日期解析命中' },
          { name: 'expireDate', label: '失效日期', type: 'date', help: '可空表示长期有效；不能早于生效日期' }
        ] },
        { title: '状态与备注', fields: [
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0', help: '仅「正常」状态的税率参与按日期解析' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ],
      customValidate: function (values) {
        var errs = [];
        var tv = String(values.taxValue || '').trim();
        if (tv !== '') {
          var n = Number(tv);
          if (isNaN(n) || n < 0 || n > 1) {
            errs.push({ field: 'taxValue', message: '税率值须在 0~1 之间（示例校验）' });
          } else if (!/^\d+(\.\d{1,6})?$/.test(tv)) {
            errs.push({ field: 'taxValue', message: '税率值最多 6 位小数（示例校验）' });
          }
        }
        var eff = String(values.effectiveDate || '').trim();
        var exp = String(values.expireDate || '').trim();
        if (eff && exp && exp < eff) {
          errs.push({ field: 'expireDate', message: '失效日期不得早于生效日期（示例校验）' });
        }
        return errs;
      }
    },
    detail: {
      drawerId: 'taxrate-drawer',
      title: '税率详情',
      fields: [
        { key: 'taxName', label: '税率名称' },
        { key: 'taxValueLabel', label: '税率值' },
        { key: 'effectiveLabel', label: '生效日期' },
        { key: 'expireLabel', label: '失效日期' },
        { key: 'status', label: '状态', type: 'status' },
        { key: 'remark', label: '备注' },
        { key: 'creator', label: '创建者' },
        { key: 'createdAt', label: '创建时间' },
        { key: 'updater', label: '更新者' },
        { key: 'updatedAt', label: '更新时间' }
      ]
    },
    notes: {
      edit: { id: 'taxrate-note-modal', title: '编辑税率（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' },
      parse: { id: 'taxrate-parse-modal', title: '解析适用税率（未采集）', desc: '后端解析服务的行为与返回结果未采集（UNVERIFIED）。按原页面规则不得在前端硬编码模拟解析结果，本原型不计算、不展示任何税率结果。' }
    },
    tableMinWidth: 1100
  });
})(window);
