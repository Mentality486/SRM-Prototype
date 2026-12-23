/* ==========================================================================
   MING SRM · R5 Batch 4B page module · supplier-evaluation (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'supplier-evaluation',
    prefix: 'evaluation',
    storeKey: 'r5-batch4b',
    eyebrow: 'SUPPLIER · EVALUATIONS',
    title: '绩效评价',
    lede: '供应商绩效评价与评价维度配置（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）。',
    breadcrumb: ['供应商管理', '绩效评价'],
    perm: 'sup:evaluation:list',
    primaryLabel: '新增评价',
    secondaryActions: [{ key: 'open-dimension', label: '维度配置', icon: 'i-settings' }],
    entity: { name: '绩效评价', labelKey: 'evalNo', codeKey: '' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'suppliers' },
        { name: 'evalPeriod', label: '评价周期', type: 'input', rowKey: 'period', placeholder: '如 2026Q1' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'evalNo', label: '评价单号', type: 'mono' },
      { key: 'supplierLabel', label: '供应商', type: 'primary' },
      { key: 'period', label: '评价周期', type: 'mono' },
      { key: 'evalTypeLabel', label: '评价类型', type: 'text' },
      { key: 'totalScore', label: '总分', type: 'num' },
      { key: 'gradeLabel', label: '评价等级', type: 'tagMap', map: 'gradeMap' },
      { key: 'evaluator', label: '评价人', type: 'text' },
      { key: 'evalTime', label: '评价时间', type: 'nowrap' },
      { key: 'status', label: '状态', type: 'tagMap', map: 'evalStatusMap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: {
      evalStatusMap: {
        draft: { label: '草稿', cls: 'tag-neutral' },
        submitted: { label: '已提交', cls: 'tag-info' }
      },
      gradeMap: {
        A: { label: 'A', cls: 'tag-success' },
        B: { label: 'B', cls: 'tag-info' },
        C: { label: 'C', cls: 'tag-neutral' }
      },
      dimStatusMap: {
        '0': { label: '正常', cls: 'tag-success' },
        '1': { label: '停用', cls: 'tag-neutral' }
      }
    },
    pagination: { pageSize: 10, pageSizes: [10] },
    startEmpty: true,
    emptyState: {
      inTable: true,
      icon: 'i-inbox',
      title: '暂无数据',
      text: '暂无绩效评价记录，可点击下方按钮新增评价或配置评价维度（DEMO 演示）。',
      actionLabel: '新增评价',
      action: 'open-create',
      secondaryLink: { label: '维度配置', action: 'open-dimension' }
    },
    demoRowsToggle: true,
    demoRowsToggleOnLabel: '查看示例行（DEMO）',
    demoRowsToggleOffLabel: '返回空态（DEMO）',
    rowActions: [],
    emptyActionText: '—',
    moreMenu: null,
    create: {
      modalId: 'evaluation-modal',
      formId: 'evaluation-form',
      prefix: 'evaluation',
      title: '新增绩效评价',
      width: 880,
      layout: 'double',
      groups: [
        { title: '基本信息', fields: [
          { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'supplierOptions', required: true, placeholder: '选择供应商', help: '真实供应商 91 项未采集（UNVERIFIED），此处为中性 DEMO 占位。' },
          { name: 'evalPeriod', label: '评价周期', type: 'input', required: true, placeholder: '如 2026Q1', help: '格式示例 YYYYQn 为通用示例，真实校验规则未采集（UNVERIFIED）。' },
          { name: 'evalType', label: '评价类型', type: 'select', optionsKey: 'evalTypes', value: 'quarter', help: '其余评价类型选项未采集（UNVERIFIED）。' },
          { name: 'weightedTotal', label: '加权总分', type: 'readonly', value: '100 分', live: true, help: '加权得分合计（DEMO 计算示例，真实公式未采集 UNVERIFIED）。' }
        ] },
        { title: '评价维度评分表', fields: [
          {
            name: 'scores', label: '评价维度', type: 'scoreTable', col: 'full',
            dimensionsKey: 'form.dimensions',
            columns: ['评价维度', '权重(%)', '得分(0-100)', '加权得分', '维度评语'],
            score: { min: 0, max: 100, step: 0.1, value: 100 },
            formula: 'weight*score/100',
            totalField: 'weightedTotal',
            totalTemplate: '{total} 分',
            tableFoot: true,
            help: '加权得分 = 权重(%) × 得分 ÷ 100，加权总分 = Σ 加权得分（DEMO 计算示例，真实公式未采集 UNVERIFIED）；得分范围 0–100。'
          }
        ] },
        { title: '意见与备注', fields: [
          { name: 'opinion', label: '评价意见', type: 'textarea', col: 'full', rows: 3, maxlength: 1000, counter: true, placeholder: '评价意见（最多 1000 字符，示例）' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', rows: 2, maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ],
      sync: function (values, form) {
        var table = form.querySelector('[data-r5a-score-table="scores"]');
        if (!table) return;
        var totalEl = table.querySelector('[data-r5a-score-total]');
        var target = document.getElementById('evaluation-f-weightedTotal');
        if (target && totalEl) target.textContent = totalEl.textContent + ' 分';
      }
    },
    detail: null,
    notes: {},
    configDrawer: {
      drawerId: 'evaluation-dimension-drawer',
      width: 640,
      title: '评价维度配置',
      desc: '字段/默认维度结构来自证据（VERIFIED）；新增/编辑/删除与权重规则未采集（UNVERIFIED），仅为本地演示。',
      form: {
        title: '维度编辑（新增维度）',
        formId: 'dimension-form',
        prefix: 'dimension',
        layout: 'double',
        submitLabel: '新增维度',
        submitAction: 'add-dimension',
        validateToastOnly: true,
        fields: [
          { name: 'code', label: '维度编码', type: 'input', required: true, placeholder: '如 quality' },
          { name: 'name', label: '维度名称', type: 'input', required: true, placeholder: '如 质量' },
          { name: 'weight', label: '权重(%)', type: 'number', required: true, min: 0, max: 100, step: 0.01, value: '0', placeholder: '0.00' },
          { name: 'fullScore', label: '满分', type: 'number', min: 0, step: 0.01, value: '100', placeholder: '100.00' },
          { name: 'sort', label: '排序', type: 'number', min: 0, step: 1, placeholder: '0' },
          { name: 'status', label: '状态', type: 'radio', options: [{ value: '0', label: '启用' }, { value: '1', label: '停用' }], value: '0', help: 'radio 启用/停用 与表内 Tag 正常 为双文案（映射未采集 UNVERIFIED）。' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', rows: 2, maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ]
      },
      table: {
        key: 'dimensionRows',
        rowsKey: 'dimensionRows',
        title: '维度列表',
        columns: [
          { key: 'code', label: '编码', type: 'mono' },
          { key: 'name', label: '名称', type: 'text' },
          { key: 'weight', label: '权重(%)', type: 'num' },
          { key: 'fullScore', label: '满分', type: 'num' },
          { key: 'status', label: '状态', type: 'tagMap', map: 'dimStatusMap' },
          { key: 'actions', label: '操作', type: 'actions' }
        ],
        rowActions: [{ key: 'edit', label: '编辑' }, { key: 'delete', label: '删除' }],
        editBackfill: true,
        deleteLocal: true,
        emptyText: '暂无维度（DEMO）',
        weightKey: 'weight',
        weightTotalLabel: '权重合计：{total}%（DEMO）'
      },
      closeOnlyX: true
    },
    tableMinWidth: 1280
  });
})(window);
