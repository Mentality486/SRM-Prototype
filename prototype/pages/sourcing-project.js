/* ==========================================================================
   MING SRM · R5 Batch 5A page module · sourcing-project (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'sourcing-project',
    prefix: 'sourcing',
    storeKey: 'r5-batch5',
    eyebrow: 'SOURCING · PROJECTS',
    title: '寻源项目',
    lede: '战略寻源项目管理：项目头、需求关联、提交与取消（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['战略寻源', '寻源项目'],
    perm: 'src:project:list',
    headerActions: [
      { key: 'open-create', label: '+ 新建项目', tone: 'primary', action: 'open-create' },
      { key: 'refresh-sourcing', label: '刷新', icon: 'i-refresh', action: 'demo-reload' }
    ],
    entity: { name: '寻源项目', labelKey: 'projectName', codeKey: 'projectNo' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'projectNo', label: '项目编号', type: 'input', placeholder: '项目编号' },
        { name: 'projectName', label: '项目名称', type: 'input', placeholder: '项目名称' },
        { name: 'projectStatus', label: '项目状态', type: 'select', optionsKey: 'projectStatus' },
        { name: 'sourcingMode', label: '寻源方式', type: 'select', optionsKey: 'sourcingMode' }
      ]
    },
    columns: [
      { key: 'projectNo', label: '项目编号', type: 'mono' },
      { key: 'projectName', label: '项目名称', type: 'primary' },
      { key: 'sourcingMode', label: '寻源方式', type: 'tagMap', map: 'modeMap' },
      { key: 'owner', label: '负责人', type: 'text' },
      { key: 'projectStatus', label: '项目状态', type: 'tagMap', map: 'statusMap' },
      { key: 'approvalStatus', label: '审批状态', type: 'tagMap', map: 'approvalMap' },
      { key: 'quoteDeadline', label: '报价截止', type: 'nowrap' },
      { key: 'blind', label: '盲评', type: 'tagMap', map: 'yesNoMap' },
      { key: 'sealed', label: '密封', type: 'tagMap', map: 'yesNoMap' },
      { key: 'submitTime', label: '提交时间', type: 'nowrap' },
      { key: 'creator', label: '创建人', type: 'text' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    tagMaps: {
      modeMap: {
        open: { label: '公开询价', cls: 'tag-info' },
        targeted: { label: '定向询价', cls: 'tag-info' },
        negotiation: { label: '竞争性谈判', cls: 'tag-warning' },
        bidding: { label: '竞价采购', cls: 'tag-warning' },
        tender: { label: '招标采购', cls: 'tag-info' },
        single: { label: '单一来源', cls: 'tag-neutral' }
      },
      statusMap: {
        draft: { label: '草稿', cls: 'tag-neutral' },
        approving: { label: '审批中', cls: 'tag-info' },
        published: { label: '已发布', cls: 'tag-info' },
        quoting: { label: '报价中', cls: 'tag-info' },
        closedQuote: { label: '已截止', cls: 'tag-neutral' },
        review: { label: '评审中', cls: 'tag-info' },
        awarded: { label: '已定标', cls: 'tag-success' },
        closed: { label: '已关闭', cls: 'tag-neutral' },
        cancelled: { label: '已取消', cls: 'tag-danger' }
      },
      approvalMap: {
        notSubmitted: { label: '未提交', cls: 'tag-neutral' },
        pending: { label: '审批中', cls: 'tag-info' },
        approving: { label: '审批中', cls: 'tag-info' },
        approved: { label: '已通过', cls: 'tag-success' },
        rejected: { label: '已驳回', cls: 'tag-danger' },
        withdrawn: { label: '已撤回', cls: 'tag-neutral' }
      },
      yesNoMap: {
        '1': { label: '是', cls: 'tag-info' },
        '0': { label: '否', cls: 'tag-neutral' }
      },
      splitMap: {
        balanced: { label: '已平衡', cls: 'tag-success' }
      }
    },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail', { key: 'execute', label: '执行', tone: 'info' }],
    moreMenu: null,
    create: {
      modalId: 'sourcing-modal',
      formId: 'sourcing-form',
      prefix: 'sourcing',
      title: '新建项目',
      width: 880,
      layout: 'double',
      groups: [
        { title: '项目信息', fields: [
          { name: 'projectName', label: '项目名称', type: 'input', required: true, maxlength: 200, counter: true, placeholder: '请输入项目名称' },
          { name: 'mode', label: '寻源方式', type: 'select', optionsKey: 'modes', required: true, placeholder: '请选择寻源方式' },
          { name: 'owner', label: '项目负责人', type: 'select', optionsKey: 'owners', required: true, placeholder: '请选择负责人', help: '真实用户列表未采集（UNVERIFIED），此处为中性 DEMO 占位。' },
          { name: 'baseCurrency', label: '基准币种', type: 'input', value: 'CNY', placeholder: 'CNY' },
          { name: 'org', label: '采购组织', type: 'select', optionsKey: 'orgs', placeholder: '请选择采购组织' },
          { name: 'factory', label: '需求工厂', type: 'select', optionsKey: 'factories', placeholder: '请选择工厂' },
          { name: 'group', label: '采购组', type: 'select', optionsKey: 'groups', placeholder: '请选择采购组' },
          { name: 'category', label: '采购品类', type: 'select', optionsKey: 'categories', placeholder: '请选择采购品类' },
          { name: 'planStart', label: '计划开始', type: 'date', placeholder: '选择计划开始日期' },
          { name: 'quoteDeadline', label: '报价截止', type: 'date', placeholder: '选择报价截止日期' },
          { name: 'budgetAmount', label: '预算金额', type: 'input', placeholder: '不小于 0，最多两位小数', help: '金额规则来自界面提示（VERIFIED 文本）；本地仅作 DEMO 示例校验，真实规则 UNVERIFIED。' },
          { name: 'description', label: '项目说明', type: 'textarea', col: 'full', rows: 3, maxlength: 1000, counter: true, placeholder: '项目说明（最多 1000 字符，示例）' }
        ] },
        { title: '需求关联', fields: [
          {
            name: 'demands', label: '需求关联', type: 'lineItems', col: 'full', showLabel: false,
            minWidth: 820,
            columns: [
              { key: 'reqNo', label: '需求单号', type: 'readonly', mono: true },
              { key: 'lineNo', label: '行号', type: 'readonly' },
              { key: 'materialName', label: '物料', type: 'readonly' },
              { key: 'spec', label: '规格', type: 'readonly' },
              { key: 'reqQty', label: '需求数量', type: 'readonly', align: 'num' },
              { key: 'available', label: '可分配余量', type: 'readonly', align: 'num' },
              { key: 'allocQty', label: '本次分配', type: 'number', min: 0, step: 1, value: '0', maxKey: 'available' },
              { key: 'actions', label: '操作', type: 'remove', labelText: '移除' }
            ],
            pickAction: { label: '+ 选择需求', action: 'pick-demand', note: 'pick' },
            removeLabel: '移除', minRows: 0, maxRows: 10,
            initialRows: [],
            sampleRowKey: 'form.sampleDemand',
            emptyText: '尚未关联需求（可创建纯项目头）',
            help: '创建成功后，系统会为每条需求自动生成 1 条初始标的（数量 = 本次分配数量）；保存后可在编辑页继续拆分标的。'
          }
        ] }
      ],
      customValidate: function (values, form) {
        var errs = [];
        var budget = String(values.budgetAmount === undefined || values.budgetAmount === null ? '' : values.budgetAmount).trim();
        if (budget !== '' && !/^\d+(\.\d{1,2})?$/.test(budget)) {
          errs.push({ field: 'budgetAmount', message: '预算金额应不小于 0，且最多两位小数（示例校验）' });
        }
        if (values.planStart && values.quoteDeadline && String(values.planStart) > String(values.quoteDeadline)) {
          errs.push({ field: 'quoteDeadline', message: '报价截止不得早于计划开始（示例校验）' });
        }
        return errs;
      }
    },
    detail: {
      drawerId: 'sourcing-drawer',
      title: '项目详情',
      width: 760,
      desc: '只读详情（DEMO）；结构/字段来自证据（VERIFIED 文本）；数据态部分来自截图观察；交互未验证（UNVERIFIED）。',
      blocks: [
        { kind: 'fields', key: 'base', fields: [
          { key: 'projectNo', label: '项目编号', mono: true },
          { key: 'projectName', label: '项目名称' },
          { key: 'sourcingMode', label: '寻源方式', type: 'tagMap', map: 'modeMap' },
          { key: 'projectStatus', label: '项目状态', type: 'tagMap', map: 'statusMap' },
          { key: 'owner', label: '负责人' },
          { key: 'baseCurrency', label: '基准币种' },
          { key: 'planStart', label: '计划开始' },
          { key: 'quoteDeadline', label: '报价截止' },
          { key: 'budgetAmount', label: '预算金额', mono: true },
          { key: 'createdAt', label: '创建时间' },
          { key: 'blind', label: '盲评', type: 'tagMap', map: 'yesNoMap' },
          { key: 'sealed', label: '默认密封', type: 'tagMap', map: 'yesNoMap' },
          { key: 'description', label: '项目说明', col: 'full' }
        ] },
        { kind: 'fields', key: 'approval', title: '审批信息', fields: [
          { key: 'approvalStatus', label: '审批状态', type: 'tagMap', map: 'approvalMap' },
          { key: 'currentNode', label: '当前节点' },
          { key: 'approver', label: '审批人' },
          { key: 'approveTime', label: '审批时间' },
          { key: 'submitTime', label: '提交时间' },
          { key: 'approvalOpinion', label: '审批意见', col: 'full' }
        ] },
        { kind: 'metrics', key: 'sourcingSummary', title: '数量汇总（服务端口径）', items: [
          { key: 'validAlloc', label: '有效分配' },
          { key: 'awarded', label: '已定标' },
          { key: 'released', label: '已释放' },
          { key: 'validLines', label: '有效关联行' }
        ] },
        { kind: 'table', key: 'demands', title: '需求关联', rowsKey: 'demands', emptyText: '暂无数据', innerScroll: true, minWidth: 900, columns: [
          { key: 'reqNo', label: '需求单号', type: 'mono' },
          { key: 'lineNo', label: '行号', type: 'num' },
          { key: 'prQty', label: 'PR需求数量', type: 'num' },
          { key: 'alloc', label: '本项目分配', type: 'num' },
          { key: 'lotTotal', label: '标的合计', type: 'num' },
          { key: 'splitStatus', label: '拆分状态', type: 'tagMap', map: 'splitMap' },
          { key: 'awarded', label: '已定标', type: 'num' },
          { key: 'globalRemain', label: '全局可分配余量', type: 'num' }
        ] }
      ]
    },
    notes: {
      execute: {
        id: 'sourcing-exec-note-modal',
        title: '进入寻源执行（未采集）',
        desc: '原页面「执行」为进入寻源执行页面/流程的入口；真实跳转目标、页面与行为未采集（UNVERIFIED）。本原型仅保留入口演示，不跳转、不离开当前页面。'
      },
      pick: {
        id: 'sourcing-pick-note-modal',
        title: '选择需求（未采集）',
        desc: '选择需求弹窗/候选列表/字段未采集（UNVERIFIED）；可点击下方「添加示例需求行（DEMO）」在本地追加一行示例需求（不保存、不请求）。',
        actions: [{ action: 'append-sample-line', label: '添加示例需求行（DEMO）', tone: 'primary', field: 'demands' }]
      }
    },
    tableMinWidth: 1600
  });
})(window);
