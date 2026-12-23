/* ==========================================================================
   MING SRM · R5 Batch 2A page module · system-config (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'system-config',
    prefix: 'config',
    eyebrow: 'SYSTEM · PARAMETERS',
    title: '参数设置',
    lede: '系统运行参数与键值配置（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['系统管理', '参数设置'],
    perm: 'system:config:list',
    primaryLabel: '新增参数',
    entity: { name: '参数', labelKey: 'paramName', codeKey: 'paramKey' },
    filter: {
      fields: [
        { name: 'paramName', label: '参数名称', type: 'input', placeholder: '参数名称' },
        { name: 'paramKey', label: '参数键名', type: 'input', placeholder: '参数键名' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'paramName', label: '参数名称', type: 'primary' },
      { key: 'paramKey', label: '参数键名', type: 'monoEllipsis' },
      { key: 'paramValue', label: '参数键值', type: 'monoEllipsis' },
      { key: 'builtIn', label: '系统内置', type: 'tagMap', map: 'builtInMap' },
      { key: 'remark', label: '备注', type: 'ellipsis' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: { builtInMap: { '0': { label: '否', cls: 'tag-neutral' }, '1': { label: '是', cls: 'tag-neutral' } } },
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: null },
    rowActions: ['view', 'edit', 'delete'],
    create: {
      modalId: 'config-modal',
      formId: 'config-form',
      prefix: 'config',
      title: '新增参数',
      width: 520,
      layout: 'single',
      groups: [
        { title: '', fields: [
          { name: 'paramName', label: '参数名称', type: 'input', required: true, placeholder: '参数名称' },
          { name: 'paramKey', label: '参数键名', type: 'input', required: true, placeholder: '如 srm.index.noticeCount' },
          { name: 'paramValue', label: '参数键值', type: 'input', required: true, placeholder: '参数键值（示例）' },
          { name: 'remark', label: '备注', type: 'textarea', placeholder: '备注（选填，示例）' }
        ] }
      ]
    },
    valueDialog: {
      dialogId: 'config-value-dialog',
      titleId: 'config-value-title',
      textId: 'config-value-text',
      title: '参数值',
      field: 'paramValue',
      width: 480
    },
    notes: {
      edit: { id: 'config-note-modal', title: '编辑参数（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 920
  });
})(window);
