/* ==========================================================================
   MING SRM · R5 Batch 3 page module · base-project (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'base-project',
    prefix: 'project',
    storeKey: 'r5-batch3',
    eyebrow: 'BASE · PROJECTS',
    title: '项目管理',
    lede: '维护项目档案（编码、名称、负责人、起止日期、状态）；编码可手填，留空时由后端编码规则自动生成（前缀 PJ + 4 位序号），编码唯一；名称必填但不要求唯一；开始日期不得晚于结束日期；状态 正常/停用（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['基础档案', '项目档案'],
    perm: 'base:project:list',
    primaryLabel: '新增项目',
    entity: { name: '项目', labelKey: 'projectName', codeKey: 'projectCode' },
    filter: {
      fields: [
        { name: 'projectCode', label: '项目编码', type: 'input', placeholder: '项目编码' },
        { name: 'projectName', label: '项目名称', type: 'input', placeholder: '项目名称' },
        { name: 'owner', label: '项目负责人', type: 'input', placeholder: '项目负责人' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'projectCode', label: '项目编码', type: 'mono' },
      { key: 'projectName', label: '项目名称', type: 'primary' },
      { key: 'owner', label: '项目负责人', type: 'ellipsis' },
      { key: 'startDate', label: '开始日期', type: 'nowrap' },
      { key: 'endDate', label: '结束日期', type: 'nowrap' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail', 'edit', 'more'],
    moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }],
    create: {
      modalId: 'project-modal',
      formId: 'project-form',
      prefix: 'project',
      title: '新增项目',
      width: 720,
      layout: 'double',
      groups: [
        { title: '基本信息', fields: [
          { name: 'projectCode', label: '项目编码', type: 'input', placeholder: '留空则按编码规则自动生成', help: '可手填；留空由后端编码规则自动生成（前缀 PJ + 4 位序号）；编码唯一（真实规则/校验未采集，UNVERIFIED）。' },
          { name: 'projectName', label: '项目名称', type: 'input', required: true, placeholder: '请输入项目名称', help: '名称必填但不要求唯一。' },
          { name: 'owner', label: '项目负责人', type: 'input', placeholder: '请输入项目负责人' }
        ] },
        { title: '起止日期', fields: [
          { name: 'startDate', label: '开始日期', type: 'date' },
          { name: 'endDate', label: '结束日期', type: 'date', help: '开始日期不得晚于结束日期（后端校验；本地仅演示）。' }
        ] },
        { title: '状态与备注', fields: [
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ],
      customValidate: function (values) {
        var errs = [];
        var s = String(values.startDate || '').trim();
        var e = String(values.endDate || '').trim();
        if (s && e && s > e) {
          errs.push({ field: 'endDate', message: '开始日期不得晚于结束日期（示例校验）' });
        }
        return errs;
      }
    },
    detail: {
      drawerId: 'project-drawer',
      title: '项目详情',
      fields: [
        { key: 'projectCode', label: '项目编码' },
        { key: 'projectName', label: '项目名称' },
        { key: 'owner', label: '项目负责人' },
        { key: 'startDate', label: '开始日期' },
        { key: 'endDate', label: '结束日期' },
        { key: 'status', label: '状态', type: 'status' },
        { key: 'remark', label: '备注' },
        { key: 'creator', label: '创建者' },
        { key: 'createdAt', label: '创建时间' },
        { key: 'updater', label: '更新者' },
        { key: 'updatedAt', label: '更新时间' }
      ]
    },
    notes: {
      edit: { id: 'project-note-modal', title: '编辑项目（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 1000
  });
})(window);
