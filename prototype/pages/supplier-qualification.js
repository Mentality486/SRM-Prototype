/* ==========================================================================
   MING SRM · R5 Batch 4A page module · supplier-qualification (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'supplier-qualification',
    prefix: 'qualification',
    storeKey: 'r5-batch4',
    eyebrow: 'SUPPLIER · QUALIFICATIONS',
    title: '供应商资质',
    lede: '供应商资质证照、有效期与审核状态（本地静态原型，全部为 DEMO 演示数据；默认 0 行空态，示例行仅 DEMO 切换）。',
    breadcrumb: ['供应商管理', '供应商资质'],
    perm: 'sup:qualification:list',
    primaryLabel: '新增资质',
    entity: { name: '资质', labelKey: 'qualificationName', codeKey: 'qualNo' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'supplierId', label: '供应商', type: 'select', optionsKey: 'suppliers' },
        { name: 'qualificationName', label: '资质名称', type: 'input', placeholder: '资质名称' },
        { name: 'qualificationType', label: '资质类型', type: 'select', optionsKey: 'qualificationTypes' },
        { name: 'qualificationStatus', label: '资质状态', type: 'select', optionsKey: 'qualificationStatus' },
        { name: 'auditStatus', label: '审核状态', type: 'select', optionsKey: 'auditStatus' }
      ]
    },
    columns: [
      { key: 'supplierLabel', label: '供应商', type: 'primary' },
      { key: 'qualificationName', label: '资质名称', type: 'primary' },
      { key: 'qualificationType', label: '资质类型', type: 'tagMap', map: 'typeMap' },
      { key: 'qualNo', label: '资质编号', type: 'monoDash' },
      { key: 'issuer', label: '发证机构', type: 'ellipsis' },
      { key: 'issueDate', label: '发证日期', type: 'nowrap' },
      { key: 'expireDate', label: '到期日期', type: 'nowrap' },
      { key: 'remainDays', label: '剩余天数', type: 'numTone', toneKey: 'remainTone', title: '剩余天数（DEMO 示例数值，不代表预警规则）' },
      { key: 'qualificationStatus', label: '资质状态', type: 'tagMap', map: 'qualStatusMap' },
      { key: 'auditStatus', label: '审核状态', type: 'tagMap', map: 'auditMap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: {
      typeMap: {
        license: { label: '营业执照', cls: 'tag-info' },
        iso9001: { label: 'ISO9001', cls: 'tag-success' },
        production: { label: '生产许可', cls: 'tag-warning' },
        agency: { label: '代理授权', cls: 'tag-info' },
        other: { label: '其他资质', cls: 'tag-neutral' }
      },
      qualStatusMap: {
        valid: { label: '有效', cls: 'tag-success' },
        expiring: { label: '即将到期', cls: 'tag-warning' },
        expired: { label: '已过期', cls: 'tag-danger' }
      },
      auditMap: {
        pending: { label: '待审核', cls: 'tag-warning' },
        approved: { label: '通过', cls: 'tag-success' },
        rejected: { label: '不通过', cls: 'tag-danger' }
      }
    },
    pagination: { pageSize: 10, pageSizes: [10] },
    startEmpty: true,
    emptyState: {
      inTable: true,
      icon: 'i-inbox',
      title: '暂无数据',
      text: '暂无资质记录，可点击下方按钮新增资质（DEMO 演示）。',
      actionLabel: '新增资质',
      action: 'open-create'
    },
    demoRowsToggle: true,
    demoRowsToggleOnLabel: '查看示例行（DEMO）',
    demoRowsToggleOffLabel: '返回空态（DEMO）',
    rowActions: [
      { key: 'detail' },
      { key: 'attachment', label: '附件' },
      { key: 'edit' },
      { key: 'audit', label: '审核', tone: 'warning' },
      { key: 'delete', tone: 'danger' }
    ],
    moreMenu: null,
    create: {
      modalId: 'qualification-modal',
      formId: 'qualification-form',
      prefix: 'qualification',
      title: '新增资质',
      width: 800,
      layout: 'double',
      groups: [
        { title: '归属与名称', fields: [
          { name: 'supplierId', label: '供应商', type: 'select', col: 'full', optionsKey: 'supplierOptions', required: true, placeholder: '选择供应商', help: '真实供应商 91 项未采集（UNVERIFIED），此处为中性 DEMO 占位。' },
          { name: 'qualificationName', label: '资质名称', type: 'input', required: true, placeholder: '如 ISO9001 质量体系认证' },
          { name: 'qualificationType', label: '资质类型', type: 'select', optionsKey: 'typeOptions', required: true, placeholder: '选择类型' },
          { name: 'qualNo', label: '资质编号', type: 'input', placeholder: '请输入资质编号' }
        ] },
        { title: '发证与有效期', fields: [
          { name: 'issuer', label: '发证机构', type: 'input', placeholder: '请输入发证机构' },
          { name: 'issueDate', label: '发证日期', type: 'date', placeholder: '选择发证日期' },
          { name: 'expireDate', label: '到期日期', type: 'date', required: true, placeholder: '选择到期日期', help: '到期日期与发证日期先后规则未采集（UNVERIFIED），不擅自校验。' }
        ] },
        { title: '附件与备注', fields: [
          { name: 'attachment', label: '资质附件', type: 'upload', col: 'full', buttonLabel: '上传附件', statusText: '未选择附件（DEMO 占位）', help: '真实文件选择/上传未采集（UNVERIFIED）；此处不创建文件选择框、不上传文件。' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', rows: 3, maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ]
    },
    detail: null,
    notes: {
      detail: { id: 'qualification-detail-note-modal', title: '资质详情（未采集）', desc: '原页行内「详情」点击行为与详情内容未采集（UNVERIFIED）；本原型仅保留入口演示，不打开详情。' },
      attachment: { id: 'qualification-attachment-note-modal', title: '附件查看（未采集）', desc: '附件查看方式与文件地址未采集（UNVERIFIED）；本原型不打开文件、不创建 file input、不发起请求。' },
      edit: { id: 'qualification-note-modal', title: '编辑资质（未采集）', desc: '旧系统编辑表单/回填/提交结果未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' },
      audit: { id: 'qualification-audit-note-modal', title: '审核资质（未采集）', desc: '审核弹窗/通过/驳回流程未采集（UNVERIFIED）；本原型仅保留入口演示，不改变审核状态。' },
      upload: { id: 'qualification-upload-note-modal', title: '上传附件（未采集）', desc: '系统文件选择方式与上传结构未采集（UNVERIFIED）；本原型不创建 file input、不打开文件选择、不上传文件。' }
    },
    tableMinWidth: 1300
  });
})(window);
