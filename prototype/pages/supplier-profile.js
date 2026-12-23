/* ==========================================================================
   MING SRM · R5 Batch 4A page module · supplier-profile (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'supplier-profile',
    prefix: 'supplier',
    storeKey: 'r5-batch4',
    eyebrow: 'SUPPLIER · PROFILES',
    title: '供应商档案',
    lede: '供应商主数据、企业与准入/合作状态（本地静态原型，全部为 DEMO 演示数据；7-Tab 详情视觉布局与交互未采集）。',
    breadcrumb: ['供应商管理', '供应商档案'],
    perm: 'sup:supplier:list',
    primaryLabel: '新增供应商',
    entity: { name: '供应商', labelKey: 'supplierName', codeKey: 'supplierCode' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'supplierCode', label: '供应商编码', type: 'input', placeholder: '供应商编码' },
        { name: 'supplierName', label: '供应商名称', type: 'input', placeholder: '供应商名称' },
        { name: 'admissionStatus', label: '准入状态', type: 'select', optionsKey: 'admissionStatus' },
        { name: 'cooperationStatus', label: '合作状态', type: 'select', optionsKey: 'cooperationStatus' },
        { name: 'archiveStatus', label: '档案状态', type: 'select', optionsKey: 'archiveStatus', rowKey: 'archiveStatus' }
      ]
    },
    columns: [
      { key: 'supplierCode', label: '供应商编码', type: 'monoDash' },
      { key: 'supplierName', label: '供应商名称', type: 'primary' },
      { key: 'creditCode', label: '统一社会信用代码', type: 'monoDash' },
      { key: 'legalPerson', label: '法定代表人', type: 'text' },
      { key: 'archiveStatus', label: '档案状态', type: 'status' },
      { key: 'admissionStatus', label: '准入状态', type: 'tagMap', map: 'admissionMap' },
      { key: 'cooperationStatus', label: '合作状态', type: 'tagMap', map: 'cooperationMap' },
      { key: 'source', label: '供应商来源', type: 'tagMap', map: 'sourceMap' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: {
      admissionMap: { none: { label: '未准入', cls: 'tag-neutral' }, pending: { label: '准入中', cls: 'tag-info' }, admitted: { label: '已准入', cls: 'tag-success' }, rejected: { label: '已驳回', cls: 'tag-danger' } },
      cooperationMap: { normal: { label: '正常合作', cls: 'tag-success' }, paused: { label: '暂停合作', cls: 'tag-warning' }, exited: { label: '已退出', cls: 'tag-danger' } },
      sourceMap: { manual: { label: '手工录入', cls: 'tag-neutral' } }
    },
    detailTagMaps: {
      archiveMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
      admissionMap: { none: { label: '未准入', cls: 'tag-neutral' }, pending: { label: '准入中', cls: 'tag-info' }, admitted: { label: '已准入', cls: 'tag-success' }, rejected: { label: '已驳回', cls: 'tag-danger' } },
      cooperationMap: { normal: { label: '正常合作', cls: 'tag-success' }, paused: { label: '暂停合作', cls: 'tag-warning' }, exited: { label: '已退出', cls: 'tag-danger' } },
      sourceMap: { manual: { label: '手工录入', cls: 'tag-neutral' } },
      contactTypeMap: { business: { label: '商务', cls: 'tag-info' }, tech: { label: '技术', cls: 'tag-info' }, finance: { label: '财务', cls: 'tag-neutral' }, quality: { label: '质量', cls: 'tag-neutral' }, other: { label: '其他', cls: 'tag-neutral' } },
      yesNoMap: { '1': { label: '是', cls: 'tag-info' }, '0': { label: '否', cls: 'tag-neutral' } },
      normalMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
      qualTypeMap: { license: { label: '营业执照', cls: 'tag-info' }, iso9001: { label: 'ISO9001', cls: 'tag-success' }, production: { label: '生产许可', cls: 'tag-warning' }, agency: { label: '代理授权', cls: 'tag-info' }, other: { label: '其他资质', cls: 'tag-neutral' } },
      qualStatusMap: { valid: { label: '有效', cls: 'tag-success' }, expiring: { label: '即将到期', cls: 'tag-warning' }, expired: { label: '已过期', cls: 'tag-danger' } },
      qualAuditMap: { pending: { label: '待审核', cls: 'tag-warning' }, approved: { label: '通过', cls: 'tag-success' }, rejected: { label: '不通过', cls: 'tag-danger' } },
      coopDetailMap: { normal: { label: '正常合作', cls: 'tag-success' }, paused: { label: '暂停合作', cls: 'tag-warning' }, exited: { label: '已退出', cls: 'tag-danger' } }
    },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail', 'edit', { key: 'toggleStatus', inline: true, tone: 'warning' }, 'delete'],
    moreMenu: null,
    create: {
      container: 'drawer',
      modalId: 'supplier-modal',
      formId: 'supplier-form',
      prefix: 'supplier',
      title: '新增供应商',
      width: 760,
      layout: 'double',
      groups: [
        { title: '基础识别', fields: [
          { name: 'supplierCode', label: '供应商编码', type: 'input', placeholder: '留空则按编码规则自动生成', help: '留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。' },
          { name: 'supplierName', label: '供应商名称', type: 'input', required: true, placeholder: '请输入供应商名称' },
          { name: 'shortName', label: '供应商简称', type: 'input', placeholder: '请输入简称' },
          { name: 'creditCode', label: '统一社会信用代码', type: 'input', placeholder: '18 位统一社会信用代码', help: '18 位格式为通用示例校验，真实校验规则未采集（UNVERIFIED）。' },
          { name: 'enterpriseType', label: '企业类型', type: 'select', optionsKey: 'enterpriseTypes', placeholder: '选择企业类型', help: '真实选项未采集（UNVERIFIED），此处为中性 DEMO 占位。' },
          { name: 'legalPerson', label: '法定代表人', type: 'input', placeholder: '请输入法定代表人' }
        ] },
        { title: '工商与规模', fields: [
          { name: 'registeredCapital', label: '注册资本(万元)', type: 'number', min: 0, step: 0.01, placeholder: '0.00' },
          { name: 'establishDate', label: '成立日期', type: 'date', placeholder: '选择成立日期' },
          { name: 'enterpriseScale', label: '企业规模', type: 'select', optionsKey: 'enterpriseScales', placeholder: '选择企业规模', help: '真实选项未采集（UNVERIFIED），此处为中性 DEMO 占位。' },
          { name: 'industry', label: '所属行业', type: 'input', placeholder: '请输入所属行业' },
          { name: 'website', label: '企业官网', type: 'input', placeholder: 'https://' },
          { name: 'source', label: '供应商来源', type: 'select', optionsKey: 'sourceOptions', value: 'manual', help: '其他来源选项未采集（UNVERIFIED）。' }
        ] },
        { title: '地址与简介', fields: [
          { name: 'registerAddress', label: '企业注册地址', type: 'input', col: 'full', placeholder: '请输入企业注册地址' },
          { name: 'businessAddress', label: '实际经营地址', type: 'input', col: 'full', placeholder: '请输入实际经营地址' },
          { name: 'intro', label: '企业简介', type: 'textarea', col: 'full', rows: 3, maxlength: 1000, counter: true, placeholder: '企业简介（最多 1000 字符，示例）' }
        ] },
        { title: '备注', fields: [
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', rows: 3, maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ]
    },
    detail: {
      drawerId: 'supplier-drawer',
      title: '供应商详情',
      width: 960,
      tabsLabel: '供应商详情分组',
      desc: '只读详情（DEMO）；字段/结构来自证据文本（VERIFIED）；7-Tab 视觉布局与交互未采集（UNVERIFIED）。',
      tabs: [
        { key: 'base', label: '基础档案', blocks: [
          { kind: 'fields', key: 'base', fields: [
            { key: 'supplierCode', label: '供应商编码', mono: true },
            { key: 'supplierName', label: '供应商名称' },
            { key: 'shortName', label: '供应商简称' },
            { key: 'creditCode', label: '统一社会信用代码', mono: true },
            { key: 'enterpriseType', label: '企业类型' },
            { key: 'legalPerson', label: '法定代表人' },
            { key: 'registeredCapital', label: '注册资本(万元)' },
            { key: 'establishDate', label: '成立日期' },
            { key: 'enterpriseScale', label: '企业规模' },
            { key: 'industry', label: '所属行业' },
            { key: 'website', label: '企业官网' },
            { key: 'registerAddress', label: '企业注册地址', col: 'full' },
            { key: 'businessAddress', label: '实际经营地址', col: 'full' },
            { key: 'intro', label: '企业简介', col: 'full' },
            { key: 'source', label: '供应商来源', type: 'tagMap', map: 'sourceMap' },
            { key: 'archiveStatus', label: '档案状态', type: 'tagMap', map: 'archiveMap' },
            { key: 'admissionStatus', label: '准入状态', type: 'tagMap', map: 'admissionMap' },
            { key: 'cooperationStatus', label: '合作状态', type: 'tagMap', map: 'cooperationMap' },
            { key: 'categoryLabel', label: '供应商分类' },
            { key: 'gradeLabel', label: '供应商等级' },
            { key: 'riskLevelLabel', label: '风险等级' },
            { key: 'keySupplier', label: '重点供应商' },
            { key: 'strategicSupplier', label: '战略供应商' },
            { key: 'erpCode', label: 'ERP 编码', mono: true },
            { key: 'externalId', label: '外部系统标识', mono: true },
            { key: 'remark', label: '备注', col: 'full' },
            { key: 'creator', label: '创建者' },
            { key: 'createdAt', label: '创建时间' }
          ] }
        ] },
        { key: 'contacts', label: '联系人与组织', blocks: [
          { kind: 'table', key: 'contacts', title: '联系人与组织', emptyText: '该供应商尚未登记联系人', minWidth: 760, columns: [
            { key: 'contactName', label: '姓名', type: 'primary' },
            { key: 'contactType', label: '联系人类型', type: 'tagMap', map: 'contactTypeMap' },
            { key: 'department', label: '部门', type: 'ellipsis' },
            { key: 'position', label: '职务', type: 'ellipsis' },
            { key: 'phone', label: '联系电话', type: 'mono' },
            { key: 'email', label: '邮箱', type: 'ellipsis' },
            { key: 'primary', label: '主要联系人', type: 'tagMap', map: 'yesNoMap' },
            { key: 'status', label: '状态', type: 'tagMap', map: 'normalMap' }
          ] }
        ] },
        { key: 'bank', label: '银行账户', blocks: [
          { kind: 'notice', text: '银行账号为敏感数据：无「银行账户查看」权限时仅显示掩码。' },
          { kind: 'actions', buttons: [{ key: 'addBankAccount', label: '新增银行账户', action: 'add-bank-account' }] },
          { kind: 'table', key: 'bank', title: '银行账户', emptyText: '暂无数据', minWidth: 860, columns: [
            { key: 'accountName', label: '开户名称', type: 'primary' },
            { key: 'bankName', label: '开户银行', type: 'ellipsis' },
            { key: 'branchName', label: '开户支行', type: 'ellipsis' },
            { key: 'bankAccount', label: '银行账号', type: 'mono' },
            { key: 'accountType', label: '账户类型' },
            { key: 'currencyLabel', label: '币种' },
            { key: 'isDefault', label: '默认' },
            { key: 'actionText', label: '操作' }
          ] }
        ] },
        { key: 'invoice', label: '开票信息', blocks: [
          { kind: 'notice', text: '开票信息与银行账户分开管理，此处仅用于发票开具。' },
          { kind: 'actions', buttons: [{ key: 'addInvoice', label: '新增开票信息', action: 'add-invoice' }] },
          { kind: 'table', key: 'invoice', title: '开票信息', emptyText: '暂无数据', minWidth: 900, columns: [
            { key: 'invoiceTitle', label: '发票抬头', type: 'primary' },
            { key: 'taxNo', label: '纳税人识别号', type: 'mono' },
            { key: 'regAddress', label: '注册地址', type: 'ellipsis' },
            { key: 'regPhone', label: '注册电话', type: 'mono' },
            { key: 'bankName', label: '开户银行', type: 'ellipsis' },
            { key: 'invoiceType', label: '发票类型' },
            { key: 'isDefault', label: '默认' },
            { key: 'actionText', label: '操作' }
          ] }
        ] },
        { key: 'qualification', label: '资质证照', blocks: [
          { kind: 'table', key: 'qualifications', title: '资质证照', emptyText: '该供应商尚未登记资质证照', minWidth: 1080, columns: [
            { key: 'qualName', label: '资质名称', type: 'primary' },
            { key: 'qualType', label: '资质类型', type: 'tagMap', map: 'qualTypeMap' },
            { key: 'qualNo', label: '资质编号', type: 'mono' },
            { key: 'issuer', label: '发证机构', type: 'ellipsis' },
            { key: 'issueDate', label: '发证日期', type: 'nowrap' },
            { key: 'expireDate', label: '到期日期', type: 'nowrap' },
            { key: 'remainDays', label: '剩余天数', type: 'numTone', toneKey: 'remainTone', title: '剩余天数（DEMO 示例数值，不代表预警规则）' },
            { key: 'qualStatus', label: '资质状态', type: 'tagMap', map: 'qualStatusMap' },
            { key: 'auditStatus', label: '审核状态', type: 'tagMap', map: 'qualAuditMap' },
            { key: 'attachmentLabel', label: '附件', type: 'noteLink', action: 'attachment' }
          ] }
        ] },
        { key: 'coop', label: '合作关系与绩效', blocks: [
          { kind: 'table', key: 'cooperations', title: '合作关系', emptyText: '该供应商尚无合作关系记录', minWidth: 640, columns: [
            { key: 'categoryLabel', label: '采购品类' },
            { key: 'factoryLabel', label: '合作工厂', type: 'ellipsis' },
            { key: 'coopStatus', label: '合作状态', type: 'tagMap', map: 'coopDetailMap' },
            { key: 'effectiveDate', label: '生效日期', type: 'nowrap' },
            { key: 'expireDate', label: '失效日期', type: 'nowrap' }
          ] },
          { kind: 'table', key: 'evaluations', title: '绩效评价', emptyText: '该供应商尚无绩效评价记录', minWidth: 820, columns: [
            { key: 'evalNo', label: '评价单号', type: 'mono' },
            { key: 'period', label: '评价周期', type: 'ellipsis' },
            { key: 'evalType', label: '评价类型', type: 'ellipsis' },
            { key: 'totalScore', label: '总分' },
            { key: 'grade', label: '等级' },
            { key: 'status', label: '状态' },
            { key: 'evalTime', label: '评价时间', type: 'nowrap' }
          ] }
        ] },
        { key: 'risk', label: '风险及操作记录', blocks: [
          { kind: 'table', key: 'risks', title: '风险记录', emptyText: '该供应商尚无风险记录', minWidth: 860, columns: [
            { key: 'riskType', label: '风险类型', type: 'ellipsis' },
            { key: 'riskLevel', label: '风险等级' },
            { key: 'desc', label: '风险描述', type: 'ellipsis' },
            { key: 'foundTime', label: '发现时间', type: 'nowrap' },
            { key: 'handleStatus', label: '处理状态' },
            { key: 'handler', label: '处理人' },
            { key: 'handleTime', label: '处理时间', type: 'nowrap' }
          ] },
          { kind: 'timeline', key: 'approvalHistory', title: '准入审批轨迹', emptyText: '该供应商尚无准入申请，因此没有审批轨迹' }
        ] }
      ]
    },
    notes: {
      edit: { id: 'supplier-note-modal', title: '编辑供应商（未采集）', desc: '旧系统编辑表单/回填/校验/提交结果未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' },
      'add-bank-account': { id: 'bank-note-modal', title: '新增银行账户（未采集）', desc: '旧系统「新增银行账户」弹窗字段与行为未采集（UNVERIFIED）；本原型不新增、不写入银行账户。' },
      'add-invoice': { id: 'invoice-note-modal', title: '新增开票信息（未采集）', desc: '旧系统「新增开票信息」弹窗字段与行为未采集（UNVERIFIED）；本原型不新增、不写入开票信息。' },
      attachment: { id: 'attachment-note-modal', title: '查看附件（未采集）', desc: '附件查看/上传方式与文件地址未采集（UNVERIFIED）；本原型不打开文件、不创建 file input、不发起请求。' }
    },
    tableMinWidth: 1180
  });
})(window);
