/* ==========================================================================
   MING SRM · R5 Batch 3 page module · system-file (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'system-file',
    prefix: 'file',
    storeKey: 'r5-batch3',
    eyebrow: 'SYSTEM · FILES',
    title: '文件管理',
    lede: '文件记录查询、打开与删除（本地静态原型，全部为 DEMO 演示数据；上传/打开行为未采集）。',
    breadcrumb: ['系统管理', '文件管理'],
    perm: 'system:file:list',
    primaryLabel: '上传文件',
    primaryAction: { key: 'open-upload', label: '上传文件', note: 'upload' },
    entity: { name: '文件', labelKey: 'fileName', codeKey: '' },
    filter: {
      fields: [
        { name: 'fileName', label: '文件名', type: 'input', placeholder: '文件名' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'fileName', label: '文件名', type: 'primary' },
      { key: 'fileType', label: '类型', type: 'text' },
      { key: 'fileSize', label: '大小', type: 'num' },
      { key: 'bizType', label: '业务类型', type: 'text' },
      { key: 'storage', label: '存储', type: 'text' },
      { key: 'uploadedAt', label: '上传时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: null },
    rowActions: ['open', 'delete'],
    moreMenu: null,
    create: null,
    detail: null,
    notes: {
      upload: { id: 'file-upload-modal', title: '上传文件（未采集）', desc: '旧系统上传文件点击后未出现页面内弹窗，系统文件选择/上传接口/字段/结果均未采集（UNVERIFIED）；本原型仅保留入口演示，不打开真实文件选择、不上传任何文件。' },
      open: { id: 'file-open-modal', title: '打开文件（未采集）', desc: '真实打开方式（新窗口/下载/预览）与文件地址未采集（UNVERIFIED）；本原型不打开真实文件、不请求地址。' }
    },
    tableMinWidth: 900
  });
})(window);
