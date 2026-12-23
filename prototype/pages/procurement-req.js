/* ==========================================================================
   MING SRM · R5 Batch 5A page module · procurement-req (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'procurement-req',
    prefix: 'req',
    storeKey: 'r5-batch5',
    eyebrow: 'PROCUREMENT · REQUISITIONS',
    title: '采购需求',
    lede: '采购需求的申请、审批、变更与关闭；数量分配与寻源关联由后端统一计算（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['采购需求', '需求申请'],
    perm: 'prc:req:list',
    primaryAction: { key: 'open-create', label: '新增采购需求', icon: 'i-plus' },
    entity: { name: '采购需求', labelKey: 'reqTitle', codeKey: 'reqNo' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'reqNo', label: '需求单号', type: 'input', placeholder: '需求单号' },
        { name: 'reqTitle', label: '需求标题', type: 'input', placeholder: '需求标题' },
        { name: 'reqType', label: '需求类型', type: 'select', optionsKey: 'reqTypes' },
        { name: 'approvalStatus', label: '审批状态', type: 'select', optionsKey: 'approvalStatus' },
        { name: 'bizStatus', label: '业务状态', type: 'select', optionsKey: 'bizStatus' },
        { name: 'changeStatus', label: '变更状态', type: 'select', options: [], disabled: true, emptyOptionLabel: '暂无可选项', disabledTitle: '暂无可选项（选项 0 项/未采集）' },
        { name: 'reqDate', label: '需求日期', type: 'daterange', fromName: 'reqDateFrom', toName: 'reqDateTo' }
      ]
    },
    columns: [
      { key: 'reqNo', label: '需求单号', type: 'mono' },
      { key: 'reqTitle', label: '需求标题', type: 'primary' },
      { key: 'reqType', label: '需求类型', type: 'tagMap', map: 'reqTypeMap' },
      { key: 'deptLabel', label: '需求部门', type: 'ellipsis' },
      { key: 'applicant', label: '申请人', type: 'text' },
      { key: 'reqDate', label: '需求日期', type: 'nowrap' },
      { key: 'expectedDate', label: '期望到货', type: 'nowrap' },
      { key: 'approvalStatus', label: '审批状态', type: 'tagMap', map: 'approvalMap' },
      { key: 'bizStatus', label: '业务状态', type: 'tagMap', map: 'bizMap' },
      { key: 'changeStatusLabel', label: '变更状态', type: 'text' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: {
      reqTypeMap: {
        normal: { label: '常规', cls: 'tag-info' },
        urgent: { label: '紧急', cls: 'tag-warning' },
        project: { label: '项目', cls: 'tag-info' },
        spare: { label: '备件', cls: 'tag-neutral' },
        service: { label: '服务', cls: 'tag-neutral' }
      },
      approvalMap: {
        notSubmitted: { label: '未提交', cls: 'tag-neutral' },
        pending: { label: '审批中', cls: 'tag-info' },
        approved: { label: '已通过', cls: 'tag-success' },
        rejected: { label: '已驳回', cls: 'tag-danger' },
        withdrawn: { label: '已撤回', cls: 'tag-neutral' },
        '': { label: '未提交', cls: 'tag-neutral' }
      },
      bizMap: {
        draft: { label: '草稿', cls: 'tag-neutral' },
        toSource: { label: '待寻源', cls: 'tag-info' },
        sourcing: { label: '寻源中', cls: 'tag-info' },
        partialAwarded: { label: '已部分定标', cls: 'tag-warning' },
        awarded: { label: '已全部定标', cls: 'tag-success' },
        closed: { label: '已关闭', cls: 'tag-neutral' },
        cancelled: { label: '已取消', cls: 'tag-danger' }
      },
      allocMap: {
        unallocated: { label: '未分配', cls: 'tag-info' },
        allocated: { label: '已分配', cls: 'tag-success' }
      },
      awardMap: {
        unawarded: { label: '未定标', cls: 'tag-neutral' },
        awarded: { label: '已定标', cls: 'tag-success' }
      }
    },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail', 'edit', 'more'],
    moreMenu: [
      {
        key: 'change', label: '变更', tone: 'warning',
        confirm: { title: '发起需求变更（演示）', desc: '将按真实变更流程修改需求并重新提交审批；真实变更条件、审批与结果未采集（UNVERIFIED）；本原型仅保留入口演示，不修改数据。', okLabel: '确认变更（演示）' },
        demoToast: '示例反馈：变更流程为静态演示（不执行真实操作）'
      },
      {
        key: 'close', label: '关闭', tone: 'danger',
        confirm: { title: '关闭需求（演示）', desc: '将结束该需求并置为已关闭（真实关闭条件与结果未采集 UNVERIFIED）；确认后仅更新本地 DEMO 业务状态。', okLabel: '确认关闭（演示）' },
        op: { kind: 'status', field: 'bizStatus', labelField: 'bizStatusLabel', to: 'closed', label: '已关闭', blockIfIn: ['closed', 'cancelled'] }
      },
      {
        key: 'cancel', label: '取消', tone: 'danger',
        confirm: { title: '取消需求（演示）', desc: '将取消该需求并置为已取消（真实取消条件与结果未采集 UNVERIFIED）；确认后仅更新本地 DEMO 业务状态。', okLabel: '确认取消（演示）' },
        op: { kind: 'status', field: 'bizStatus', labelField: 'bizStatusLabel', to: 'cancelled', label: '已取消', blockIfIn: ['closed', 'cancelled'] }
      }
    ],
    create: {
      container: 'drawer',
      modalId: 'req-modal',
      formId: 'req-form',
      prefix: 'req',
      title: '新增采购需求',
      width: 1120,
      layout: 'double',
      groups: [
        { title: '基本信息', fields: [
          { name: 'reqTitle', label: '需求标题', type: 'input', required: true, placeholder: '请输入需求标题' },
          { name: 'reqType', label: '需求类型', type: 'select', optionsKey: 'reqTypeOptions', value: 'normal', required: true },
          { name: 'reqDate', label: '需求日期', type: 'date', value: '2026-12-24', required: true },
          { name: 'expectedDate', label: '期望到货', type: 'date', placeholder: '选择日期' },
          { name: 'reqDesc', label: '需求说明', type: 'textarea', col: 'full', rows: 3, placeholder: '选填' }
        ] },
        { title: '需求明细', fields: [
          {
            name: 'lines', label: '需求明细', type: 'lineItems', col: 'full', showLabel: false,
            minWidth: 1280,
            columns: [
              { key: 'seq', label: '序号', type: 'index' },
              { key: 'materialId', label: '物料', type: 'select', optionsKey: 'materials', placeholder: '选择物料' },
              { key: 'spec', label: '规格', type: 'input', placeholder: '规格' },
              { key: 'qty', label: '需求数量', type: 'number', min: 0, step: 1, placeholder: '0' },
              { key: 'unitId', label: '单位', type: 'select', optionsKey: 'units', placeholder: '单位' },
              { key: 'factoryId', label: '工厂', type: 'select', optionsKey: 'factories', placeholder: '工厂' },
              { key: 'categoryId', label: '品类', type: 'select', optionsKey: 'categories', placeholder: '品类' },
              { key: 'expectedDate', label: '期望到货', type: 'date' },
              { key: 'price', label: '预算单价', type: 'number', min: 0, step: 0.01, placeholder: '0.00' },
              { key: 'budgetAmount', label: '预算金额', type: 'readonly', formula: 'qty*price', format: 'money' },
              { key: 'allocated', label: '已分配', type: 'readonly', value: '0' },
              { key: 'actions', label: '操作', type: 'remove', labelText: '删除' }
            ],
            addLabel: '+ 添加明细', addAction: 'add-line', removeLabel: '删除',
            totalKey: 'budgetTotal', totalTemplate: '预算合计: {total}（DEMO）',
            initialRows: [{}], minRows: 0, maxRows: 10,
            emptyText: '暂无明细行（DEMO）',
            help: '预算金额 = 需求数量 × 预算单价，预算合计 = Σ 预算金额（DEMO 公式候选，真实规则未采集 UNVERIFIED）；金额保留 2 位小数。'
          }
        ] }
      ]
    },
    detail: {
      drawerId: 'req-drawer',
      title: '采购需求详情',
      width: 760,
      desc: '只读详情（DEMO）；字段/结构来自证据（VERIFIED 文本）；数据态部分来自截图观察；交互未验证（UNVERIFIED）。',
      blocks: [
        { kind: 'fields', key: 'base', fields: [
          { key: 'reqNo', label: '需求单号', mono: true },
          { key: 'reqTitle', label: '需求标题' },
          { key: 'reqType', label: '需求类型', type: 'tagMap', map: 'reqTypeMap' },
          { key: 'reqDate', label: '需求日期' },
          { key: 'deptLabel', label: '需求部门' },
          { key: 'applicant', label: '申请人' },
          { key: 'approvalStatus', label: '审批状态', type: 'tagMap', map: 'approvalMap' },
          { key: 'bizStatus', label: '业务状态', type: 'tagMap', map: 'bizMap' },
          { key: 'changeStatusLabel', label: '变更状态' },
          { key: 'reqDesc', label: '需求说明', col: 'full' },
          { key: 'currentNode', label: '当前节点' },
          { key: 'submitTime', label: '提交时间' },
          { key: 'approvalOpinion', label: '审批意见', col: 'full' },
          { key: 'approver', label: '审批人' },
          { key: 'approveTime', label: '审批时间' },
          { key: 'creator', label: '创建者' },
          { key: 'createdAt', label: '创建时间' }
        ] },
        { kind: 'table', key: 'lines', title: '需求明细', rowsKey: 'lines', emptyText: '暂无数据', innerScroll: true, minWidth: 860, columns: [
          { key: 'lineNo', label: '行号', type: 'num' },
          { key: 'materialCode', label: '物料编码', type: 'mono' },
          { key: 'materialName', label: '物料名称', type: 'primary' },
          { key: 'spec', label: '规格', type: 'ellipsis' },
          { key: 'reqQty', label: '需求数量', type: 'num' },
          { key: 'unitLabel', label: '单位' },
          { key: 'allocated', label: '已分配', type: 'num' },
          { key: 'awarded', label: '已定标', type: 'num' },
          { key: 'allocStatus', label: '分配状态', type: 'tagMap', map: 'allocMap' },
          { key: 'awardStatus', label: '定标状态', type: 'tagMap', map: 'awardMap' }
        ] },
        { kind: 'timeline', key: 'approvalHistory', title: '审批历史', emptyText: '暂无审批记录' }
      ]
    },
    notes: {
      edit: { id: 'req-note-modal', title: '编辑采购需求（未采集）', desc: '旧系统编辑表单/回填与提交结果未采集（UNVERIFIED）；本原型仅保留入口演示，不复用新增表单冒充编辑。' }
    },
    tableMinWidth: 1500
  });
})(window);
