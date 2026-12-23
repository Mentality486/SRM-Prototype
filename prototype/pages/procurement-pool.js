/* ==========================================================================
   MING SRM · R5 Batch 5A page module · procurement-pool (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'procurement-pool',
    prefix: 'pool',
    storeKey: 'r5-batch5',
    eyebrow: 'PROCUREMENT · ALLOCATION POOL',
    title: '需求分配',
    lede: '已审批通过、仍在等待寻源的需求明细，按可分配余量汇总（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['采购需求', '需求分配'],
    perm: 'prc:req:pool',
    headerActions: [{ key: 'refresh-pool', label: '刷新', icon: 'i-refresh', action: 'demo-reload' }],
    pageNotice: '分配把需求余量占用给采购作业；释放按量回退（不得低于已定标量，原因必填）。操作均带客户端令牌，重复提交由后端幂等处理。',
    entity: { name: '需求明细', labelKey: 'reqTitle', codeKey: 'reqNo' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'reqNo', label: '需求单号', type: 'input', placeholder: '需求单号' },
        { name: 'reqTitle', label: '需求标题', type: 'input', placeholder: '需求标题' },
        { name: 'reqType', label: '需求类型', type: 'select', optionsKey: 'reqTypes' },
        { name: 'reqDate', label: '需求日期', type: 'daterange', fromName: 'reqDateFrom', toName: 'reqDateTo' }
      ]
    },
    columns: [
      { key: 'reqNo', label: '需求单号', type: 'mono' },
      { key: 'reqTitle', label: '需求标题', type: 'primary' },
      { key: 'lineNo', label: '行号', type: 'num' },
      { key: 'materialCode', label: '物料编码', type: 'mono' },
      { key: 'materialName', label: '物料名称', type: 'ellipsis' },
      { key: 'spec', label: '规格', type: 'ellipsis' },
      { key: 'unitLabel', label: '单位', type: 'text' },
      { key: 'reqQty', label: '需求数量', type: 'num' },
      { key: 'allocated', label: '已分配', type: 'num' },
      { key: 'awarded', label: '已定标', type: 'num' },
      { key: 'available', label: '可分配余量', type: 'numEmphasis' },
      { key: 'allocStatus', label: '分配状态', type: 'tagMap', map: 'allocMap' },
      { key: 'awardStatus', label: '定标状态', type: 'tagMap', map: 'awardMap' },
      { key: 'expectedDate', label: '期望到货', type: 'nowrap' },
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
        withdrawn: { label: '已撤回', cls: 'tag-neutral' }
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
    startEmpty: true,
    emptyState: {
      inTable: true,
      icon: 'i-inbox',
      title: '暂无数据',
      text: '暂无待分配的需求明细（可按工具栏「查看示例行（DEMO）」本地演示）。',
      actionLabel: null
    },
    demoRowsToggle: true,
    demoRowsToggleOnLabel: '查看示例行（DEMO）',
    demoRowsToggleOffLabel: '返回空态（DEMO）',
    rowActions: [
      { key: 'detail' },
      { key: 'alloc', label: '分配', tone: 'info' },
      { key: 'release', label: '释放', tone: 'warning' }
    ],
    moreMenu: null,
    create: null,
    detail: {
      drawerId: 'pool-drawer',
      title: '需求详情与数量流水',
      width: 950,
      tabsLabel: '需求详情分组',
      desc: '只读详情（DEMO）；3-Tab 结构来自证据（VERIFIED 文本）；数量关系与交互未验证（UNVERIFIED）。',
      tabs: [
        { key: 'base', label: '基本信息', blocks: [
          { kind: 'fields', key: 'base', fields: [
            { key: 'reqNo', label: '需求单号', mono: true },
            { key: 'reqTitle', label: '需求标题' },
            { key: 'reqType', label: '需求类型', type: 'tagMap', map: 'reqTypeMap' },
            { key: 'deptLabel', label: '需求部门' },
            { key: 'applicant', label: '申请人' },
            { key: 'reqDate', label: '需求日期' },
            { key: 'approvalStatus', label: '审批状态', type: 'tagMap', map: 'approvalMap' },
            { key: 'bizStatus', label: '业务状态', type: 'tagMap', map: 'bizMap' },
            { key: 'currentNode', label: '当前节点' },
            { key: 'submitTime', label: '提交时间' },
            { key: 'approvalOpinion', label: '审批意见', col: 'full' },
            { key: 'reqDesc', label: '需求说明', col: 'full' }
          ] }
        ] },
        { key: 'lines', label: '需求明细', blocks: [
          { kind: 'table', key: 'lines', title: '需求明细', rowsKey: 'lines', emptyText: '暂无数据', innerScroll: true, minWidth: 760, columns: [
            { key: 'lineNo', label: '行号', type: 'num' },
            { key: 'materialCode', label: '物料编码', type: 'mono' },
            { key: 'materialName', label: '物料名称', type: 'primary' },
            { key: 'reqQty', label: '需求数量', type: 'num' },
            { key: 'allocated', label: '已分配', type: 'num' },
            { key: 'awarded', label: '已定标', type: 'num' },
            { key: 'available', label: '可分配余量', type: 'numEmphasis' },
            { key: 'allocStatus', label: '分配状态', type: 'tagMap', map: 'allocMap' }
          ] }
        ] },
        { key: 'flows', label: '数量流水', blocks: [
          { kind: 'table', key: 'quantityFlows', title: '数量流水', rowsKey: 'quantityFlows', emptyText: '暂无数据', innerScroll: true, minWidth: 980, columns: [
            { key: 'bizTypeLabel', label: '业务类型', type: 'ellipsis' },
            { key: 'lineNo', label: '行号', type: 'num' },
            { key: 'beforeQty', label: '变动前', type: 'num' },
            { key: 'changeQty', label: '变动量', type: 'num' },
            { key: 'afterQty', label: '变动后', type: 'num' },
            { key: 'refDoc', label: '关联单据', type: 'mono' },
            { key: 'operator', label: '操作人' },
            { key: 'operatedAt', label: '操作时间', type: 'nowrap' },
            { key: 'note', label: '说明', type: 'ellipsis' }
          ] }
        ] }
      ]
    },
    notes: {
      alloc: {
        id: 'pool-alloc-note-modal',
        title: '分配需求（未采集）',
        desc: '真实分配弹窗、分配量上限与提交结果未采集（UNVERIFIED）。原页面规则：分配把需求余量占用给采购作业；操作带客户端令牌，重复提交由后端幂等处理。本原型仅保留入口演示，不执行分配、不改变数量。'
      },
      release: {
        id: 'pool-release-note-modal',
        title: '释放需求（未采集）',
        desc: '真实释放弹窗与原因输入未采集（UNVERIFIED）。原页面规则：释放按量回退（不得低于已定标量，原因必填）；操作带客户端令牌，重复提交由后端幂等处理。本原型仅保留入口演示，不执行释放、不改变数量。'
      }
    },
    tableMinWidth: 1650
  });
})(window);
