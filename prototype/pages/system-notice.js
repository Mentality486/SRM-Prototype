/* ==========================================================================
   MING SRM · R5 Batch 2A page module · system-notice (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'system-notice',
    prefix: 'notice',
    eyebrow: 'SYSTEM · NOTICES',
    title: '通知公告',
    lede: '通知与公告的发布/关闭配置（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['系统管理', '通知公告'],
    perm: 'system:notice:list',
    primaryLabel: '新增公告',
    entity: { name: '公告', labelKey: 'title', codeKey: '' },
    filter: {
      fields: [
        { name: 'title', label: '公告标题', type: 'input', placeholder: '标题' },
        { name: 'noticeType', label: '公告类型', type: 'select', optionsKey: 'noticeType', rowKey: 'type' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'title', label: '公告标题', type: 'linkPrimary', action: 'noticeTitle' },
      { key: 'type', label: '类型', type: 'tagMap', map: 'typeTagMap' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'publishTime', label: '发布时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: { typeTagMap: { notice: { label: '通知', cls: 'tag-info' }, announcement: { label: '公告', cls: 'tag-warning' } } },
    statusMap: { published: { label: '正常', cls: 'tag-success' }, closed: { label: '关闭', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: null },
    rowActions: ['edit', 'delete'],
    create: {
      modalId: 'notice-modal',
      formId: 'notice-form',
      prefix: 'notice',
      title: '新增公告',
      width: 520,
      layout: 'single',
      groups: [
        { title: '', fields: [
          { name: 'title', label: '公告标题', type: 'input', required: true, placeholder: '标题' },
          { name: 'noticeType', label: '公告类型', type: 'radio', required: true, optionsKey: 'typeOptions', value: 'notice' },
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: 'published' },
          { name: 'content', label: '公告内容', type: 'textarea', large: true, placeholder: '公告内容（示例）' }
        ] }
      ]
    },
    notes: {
      edit: { id: 'notice-note-modal', title: '编辑公告（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' },
      noticeTitle: { id: 'notice-title-note-modal', title: '公告详情/预览（未采集）', desc: '旧系统中点击公告标题后的详情/预览行为未采集（UNVERIFIED）；本原型仅保留标题链接样式入口，不跳转、不执行真实操作。' }
    },
    tableMinWidth: 860
  });
})(window);
