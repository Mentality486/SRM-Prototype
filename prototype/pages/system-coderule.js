/* ==========================================================================
   MING SRM · R5 Batch 2A page module · system-coderule (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'system-coderule',
    prefix: 'coderule',
    eyebrow: 'SYSTEM · CODE RULES',
    title: '编码规则',
    lede: '业务单号编码规则、重置策略与当前序号配置（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['系统管理', '编码规则'],
    perm: 'system:coderule:list',
    primaryLabel: '新增规则',
    entity: { name: '编码规则', labelKey: 'ruleName', codeKey: 'ruleCode' },
    filter: {
      fields: [
        { name: 'ruleName', label: '规则名称', type: 'input', placeholder: '规则名称' },
        { name: 'ruleCode', label: '规则编码', type: 'input', placeholder: '规则编码' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'ruleCode', label: '规则编码', type: 'mono' },
      { key: 'ruleName', label: '规则名称', type: 'primary' },
      { key: 'serialStyle', label: '单号样式', type: 'monoEllipsis' },
      { key: 'resetPolicyLabel', label: '重置策略', type: 'nowrap' },
      { key: 'currentSeq', label: '当前序号', type: 'num' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'remark', label: '备注', type: 'ellipsis' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: null },
    rowActions: ['edit', 'testNumber', 'delete'],
    create: {
      modalId: 'coderule-modal',
      formId: 'coderule-form',
      prefix: 'coderule',
      title: '新增规则',
      width: 800,
      layout: 'double',
      groups: [
        { title: '规则标识', fields: [
          { name: 'ruleCode', label: '规则编码', type: 'input', required: true, placeholder: '如 PR' },
          { name: 'ruleName', label: '规则名称', type: 'input', required: true, placeholder: '如 采购申请' }
        ] },
        { title: '生成格式', fields: [
          { name: 'prefix', label: '单号前缀', type: 'input', placeholder: '如 PR-' },
          { name: 'dateFormat', label: '日期格式', type: 'select', optionsKey: 'dateFormats', value: 'yyyyMMdd', help: '仅呈现已采集选项 yyyyMMdd；其他格式未采集（UNVERIFIED），不臆造。' },
          { name: 'serialLength', label: '序号位数', type: 'number', required: true, min: 1, step: 1, value: 4, placeholder: '4' }
        ] },
        { title: '重置与状态', fields: [
          { name: 'resetPolicy', label: '重置策略', type: 'radio', optionsKey: 'resetPolicies', value: 'day' },
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', placeholder: '备注（选填，示例）' }
        ] }
      ]
    },
    notes: {
      edit: { id: 'coderule-note-modal', title: '编辑编码规则（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' },
      testNumber: { id: 'coderule-test-modal', title: '试取号（未采集）', desc: '旧系统试取号的实际规则与返回结果未采集（UNVERIFIED）；本原型仅保留入口演示，不生成示例单号、不写入序号。' }
    },
    tableMinWidth: 1240
  });
})(window);
