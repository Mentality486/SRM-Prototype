/* ==========================================================================
   MING SRM · R5 Batch 5B page module · sourcing-rule (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'sourcing-rule',
    prefix: 'rule',
    storeKey: 'r5-batch5b',
    layout: 'flat',
    eyebrow: 'SOURCING · REVIEW RULES',
    title: '评审规则配置',
    lede: '评审规则与评审维度配置（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）',
    breadcrumb: ['战略寻源', '评审规则配置'],
    perm: 'src:rule:list',
    entity: { name: '评审规则', labelKey: 'ruleName', codeKey: 'ruleCode' },
    countUnit: '条',
    filter: {
      buttons: ['query', 'reset', 'create'],
      createLabel: '新增规则',
      createIcon: 'i-plus',
      fields: [
        { name: 'ruleCode', label: '规则编码', type: 'input', placeholder: '规则编码' },
        { name: 'ruleName', label: '规则名称', type: 'input', placeholder: '规则名称' },
        { name: 'reviewType', label: '评审类型', type: 'select', optionsKey: 'reviewTypes' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'ruleCode', label: '规则编码', type: 'mono' },
      { key: 'ruleName', label: '规则名称', type: 'primary' },
      { key: 'reviewType', label: '评审类型', type: 'tagMap', map: 'reviewTypeMap' },
      { key: 'applyModeLabel', label: '适用方式', type: 'text' },
      { key: 'totalScore', label: '总分', type: 'num' },
      { key: 'passScore', label: '合格分', type: 'num' },
      { key: 'status', label: '状态', type: 'tagMap', map: 'statusMap' },
      { key: 'updatedAt', label: '更新时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: {
      reviewTypeMap: {
        tech: { label: '技术评审', cls: 'tag-info' },
        business: { label: '商务评审', cls: 'tag-info' }
      },
      statusMap: {
        '1': { label: '启用', cls: 'tag-success' },
        '0': { label: '停用', cls: 'tag-neutral' }
      }
    },
    pagination: null,
    startEmpty: true,
    emptyState: {
      inTable: true,
      icon: 'i-inbox',
      title: '暂无数据',
      text: '暂无评审规则，可点击下方按钮新增规则（DEMO 演示）。',
      actionLabel: '新增规则',
      action: 'open-create'
    },
    demoRowsToggle: true,
    demoRowsToggleOnLabel: '查看示例行（DEMO）',
    demoRowsToggleOffLabel: '返回空态（DEMO）',
    rowActions: [],
    emptyActionText: '—',
    moreMenu: null,
    create: {
      modalId: 'rule-modal',
      formId: 'rule-form',
      prefix: 'rule',
      title: '新增评审规则',
      width: 880,
      layout: 'double',
      groups: [
        { title: '规则信息', fields: [
          { name: 'ruleCode', label: '规则编码', type: 'input', required: true, maxlength: 64, placeholder: '请输入规则编码' },
          { name: 'ruleName', label: '规则名称', type: 'input', required: true, maxlength: 100, placeholder: '请输入规则名称' },
          { name: 'reviewType', label: '评审类型', type: 'select', optionsKey: 'reviewTypeOptions', required: true, value: 'tech' },
          { name: 'applyMode', label: '适用方式', type: 'select', optionsKey: 'applyModeOptions', placeholder: '请选择' },
          { name: 'totalScore', label: '总分', type: 'number', min: 0, step: 0.01, value: '100.00', placeholder: '100.00' },
          { name: 'passScore', label: '合格分', type: 'number', min: 0, step: 0.01, placeholder: '请输入合格分' },
          { name: 'status', label: '状态', type: 'select', optionsKey: 'statusOptions', value: '1' },
          { name: 'remark', label: '备注', type: 'input', col: 'full', maxlength: 200, placeholder: '请输入备注（单行）' }
        ] },
        { title: '评审维度', fields: [
          {
            name: 'dimensions', label: '评审维度', type: 'lineItems', col: 'full', showLabel: false,
            minWidth: 800,
            columns: [
              { key: 'dimCode', label: '维度编码', type: 'input', placeholder: '维度编码' },
              { key: 'dimName', label: '维度名称', type: 'input', placeholder: '维度名称' },
              { key: 'weight', label: '权重(%)', type: 'number', min: 0, max: 100, step: 0.1, value: '100.0', placeholder: '100.0' },
              { key: 'fullScore', label: '满分', type: 'number', min: 0, step: 0.1, value: '100.0', placeholder: '100.0' },
              { key: 'scoreNote', label: '评分说明', type: 'input', placeholder: '评分说明' },
              { key: 'actions', label: '操作', type: 'remove', labelText: '移除' }
            ],
            addLabel: '增加维度', addAction: 'add-dimension', removeLabel: '移除',
            totalMode: 'sum', totalSumKey: 'weight', totalTemplate: '权重合计：{total} / 100', totalTarget: 100,
            newRowDefaults: { weight: '0.0', fullScore: '100.0' },
            initialRows: [{}], minRows: 0, maxRows: 10,
            emptyText: '暂无评审维度（DEMO）'
          }
        ] }
      ],
      submitLabel: '保存',
      submitToast: '示例反馈：静态演示，不保存评审规则',
      customValidate: function (values) {
        var rows = Array.isArray(values.dimensions) ? values.dimensions : [];
        var sum = 0;
        rows.forEach(function (r) {
          var v = parseFloat(r.weight);
          if (!isNaN(v)) sum += v;
        });
        sum = Math.round(sum * 100) / 100;
        if (Math.abs(sum - 100) > 0.001) {
          return [{ field: 'dimensions', message: '权重合计应为 100（DEMO 候选校验，UNVERIFIED）' }];
        }
        return [];
      }
    },
    detail: null,
    notes: {},
    tableMinWidth: 1120
  });
})(window);
