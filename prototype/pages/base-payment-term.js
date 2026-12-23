/* ==========================================================================
   MING SRM · R5 Batch 2B page module · base-payment-term (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'base-payment-term',
    prefix: 'paymentterm',
    storeKey: 'r5-batch2b',
    eyebrow: 'BASE · PAYMENT TERMS',
    title: '付款条件管理',
    lede: '维护付款条件及分阶段付款比例；后端真实校验：阶段比例合计=100、序号从1连续、比例0-100；编码留空自动生成且唯一，名称不唯一（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['基础档案', '付款条件'],
    perm: 'base:paymentTerm:list',
    primaryLabel: '新增付款条件',
    entity: { name: '付款条件', labelKey: 'termName', codeKey: 'termCode' },
    filter: {
      fields: [
        { name: 'termCode', label: '条件编码', type: 'input', placeholder: '条件编码' },
        { name: 'termName', label: '条件名称', type: 'input', placeholder: '条件名称' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'termCode', label: '条件编码', type: 'mono' },
      { key: 'termName', label: '条件名称', type: 'primary' },
      { key: 'payCycle', label: '付款周期', type: 'text' },
      { key: 'payRatio', label: '付款比例', type: 'num' },
      { key: 'payDesc', label: '付款说明', type: 'ellipsis' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail', 'edit', 'more'],
    moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }],
    create: {
      modalId: 'paymentterm-modal',
      formId: 'paymentterm-form',
      prefix: 'paymentterm',
      title: '新增付款条件',
      width: 840,
      layout: 'double',
      groups: [
        { title: '基本信息', fields: [
          { name: 'termCode', label: '条件编码', type: 'input', placeholder: '留空则按编码规则自动生成', help: '留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。' },
          { name: 'termName', label: '条件名称', type: 'input', required: true, placeholder: '请输入条件名称' }
        ] },
        { title: '付款约定', fields: [
          { name: 'payDesc', label: '付款说明', type: 'textarea', col: 'full', placeholder: '如: 对账后 30 天内付款' },
          { name: 'payCycle', label: '付款周期', type: 'input', placeholder: '选择或输入，如 月结30天（示例）', help: '真实选项未采集（UNVERIFIED），此处为中性 DEMO 文本输入。' },
          { name: 'payRatio', label: '付款比例(%)', type: 'number', min: 0, max: 100, step: 0.01, placeholder: '0~100' },
          { name: 'payDays', label: '账期天数', type: 'number', min: 0, step: 1, placeholder: '0' }
        ] },
        { title: '付款阶段', fields: [
          { name: 'paymentStages', label: '付款阶段', type: 'stages', col: 'full', addLabel: '添加阶段', maxRows: 6, help: '不配置阶段时按上方单值比例/账期生效；阶段行结构与交互未采集（UNVERIFIED），此处为静态 DEMO 行。', rowFields: [
            { key: 'ratio', label: '付款比例(%)', type: 'number', min: 0, max: 100, step: 0.01, placeholder: '0~100' },
            { key: 'days', label: '账期天数', type: 'number', min: 0, step: 1, placeholder: '天数' }
          ], initialRows: [ { ratio: '50', days: '30' }, { ratio: '50', days: '60' } ] }
        ] },
        { title: '状态与备注', fields: [
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ],
      customValidate: function (values) {
        var errs = [];
        var rows = values.paymentStages || [];
        if (rows.length) {
          var sum = 0;
          var bad = false;
          rows.forEach(function (r) {
            var rv = String(r.ratio === undefined || r.ratio === null ? '' : r.ratio).trim();
            var num = rv === '' ? NaN : Number(rv);
            if (rv === '' || isNaN(num) || num < 0 || num > 100) bad = true; else sum += num;
            var dv = String(r.days === undefined || r.days === null ? '' : r.days).trim();
            if (dv !== '' && (isNaN(Number(dv)) || Number(dv) < 0)) bad = true;
          });
          if (bad) errs.push({ field: 'paymentStages', message: '各阶段比例须在 0~100 之间（示例校验）' });
          else if (Math.abs(sum - 100) > 0.0001) errs.push({ field: 'paymentStages', message: '付款阶段比例合计必须为 100%（当前合计 ' + (Math.round(sum * 100) / 100) + '%，示例校验）' });
        } else {
          var pr = String(values.payRatio || '').trim();
          if (pr !== '' && (isNaN(Number(pr)) || Number(pr) < 0 || Number(pr) > 100)) {
            errs.push({ field: 'payRatio', message: '付款比例须在 0~100 之间（示例校验）' });
          }
        }
        var pd = String(values.payDays || '').trim();
        if (pd !== '' && (isNaN(Number(pd)) || Number(pd) < 0)) {
          errs.push({ field: 'payDays', message: '账期天数须为不小于 0 的数字（示例校验）' });
        }
        return errs;
      }
    },
    detail: {
      drawerId: 'paymentterm-drawer',
      title: '付款条件详情',
      width: 520,
      labelsNowrap: true,
      fields: [
        { key: 'termCode', label: '条件编码' },
        { key: 'termName', label: '条件名称' },
        { key: 'payCycle', label: '付款周期' },
        { key: 'payRatio', label: '付款比例' },
        { key: 'payDays', label: '账期天数' },
        { key: 'stageLabel', label: '付款阶段' },
        { key: 'payDesc', label: '付款说明' },
        { key: 'status', label: '状态', type: 'status' },
        { key: 'remark', label: '备注' },
        { key: 'creator', label: '创建者' },
        { key: 'createdAt', label: '创建时间' }
      ]
    },
    notes: {
      edit: { id: 'paymentterm-note-modal', title: '编辑付款条件（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 1150
  });
})(window);
