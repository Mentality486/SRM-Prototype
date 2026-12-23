/* ==========================================================================
   MING SRM · R5 Batch 5B page module · sourcing-task-done (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'sourcing-task-done',
    prefix: 'sourcingdone',
    storeKey: 'r5-batch5b',
    eyebrow: 'SOURCING · APPROVAL DONE',
    title: '寻源审批已办',
    lede: '我已办理完成的寻源项目审批任务（含通过与驳回）（本地静态原型，全部为 DEMO 演示数据；审批详情仅只读）',
    breadcrumb: ['战略寻源', '寻源审批已办'],
    perm: 'src:project:query',
    entity: { name: '审批任务', labelKey: 'projectName', codeKey: 'projectNo' },
    countUnit: '条',
    headerActions: [
      { key: 'refresh-done', label: '刷新', icon: 'i-refresh', action: 'demo-reload' }
    ],
    filter: null,
    columns: [
      { key: 'projectNo', label: '项目编号', type: 'mono' },
      { key: 'projectName', label: '项目名称', type: 'primary' },
      { key: 'sourcingMode', label: '寻源方式', type: 'tagMap', map: 'modeMap' },
      { key: 'owner', label: '负责人', type: 'text' },
      { key: 'projectStatus', label: '项目状态', type: 'tagMap', map: 'statusMap' },
      { key: 'approvalNode', label: '审批节点', type: 'ellipsis' },
      { key: 'handler', label: '办理人', type: 'text' },
      { key: 'submitTime', label: '提交时间', type: 'nowrap' },
      { key: 'taskArriveTime', label: '任务到达', type: 'nowrap' },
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
        pending: { label: '审批中', cls: 'tag-info' },
        published: { label: '已发布', cls: 'tag-info' },
        quoting: { label: '报价中', cls: 'tag-info' },
        closedQuote: { label: '已截止', cls: 'tag-neutral' },
        review: { label: '评审中', cls: 'tag-info' },
        awarded: { label: '已定标', cls: 'tag-success' },
        closed: { label: '已关闭', cls: 'tag-neutral' },
        cancelled: { label: '已取消', cls: 'tag-danger' }
      }
    },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail'],
    actionsNote: { field: 'doneLabel', tone: 'success' },
    demoReloadToast: '示例反馈：已重新载入本地 DEMO 审批已办任务（不请求真实接口）',
    emptyState: {
      inTable: true,
      icon: 'i-file-text',
      title: '当前没有我已办理的审批任务',
      desc: '已完成办理的审批任务会显示在这里（DEMO 演示）',
      actionLabel: '刷新',
      action: 'refresh-done'
    },
    moreMenu: null,
    create: null,
    detail: {
      drawerId: 'sourcing-done-drawer',
      title: '审批任务详情',
      width: 560,
      desc: '结构/字段/审批历史列已采集（VERIFIED）；数据值与交互未验证（UNVERIFIED）。',
      showDesc: true,
      blocks: [
        { kind: 'fields', key: 'base', fields: [
          { key: 'projectNo', label: '项目编号', mono: true },
          { key: 'projectName', label: '项目名称' },
          { key: 'sourcingMode', label: '寻源方式', type: 'tagMap', map: 'modeMap' },
          { key: 'projectStatus', label: '项目状态', type: 'tagMap', map: 'statusMap' },
          { key: 'owner', label: '项目负责人' },
          { key: 'submitTime', label: '提交时间', mono: true },
          { key: 'approvalNode', label: '审批节点' },
          { key: 'handler', label: '办理人' },
          { key: 'taskArriveTime', label: '任务到达', mono: true },
          { key: 'doneTime', label: '办结时间', mono: true }
        ] },
        { kind: 'table', key: 'approvalHistory', title: '审批历史（只读）', rowsKey: 'approvalHistory', emptyText: '暂无审批历史（未提交审批或流程尚未产生记录）', innerScroll: true, minWidth: 620, columns: [
          { key: 'node', label: '节点' },
          { key: 'handler', label: '办理人' },
          { key: 'action', label: '动作' },
          { key: 'opinion', label: '意见', type: 'ellipsis' },
          { key: 'time', label: '时间', type: 'mono' }
        ] },
        { kind: 'notice', text: '审批详情仅展示审批上下文；报价、附件及完整项目资料不在本页展示。', position: 'bottom' }
      ]
    },
    notes: {},
    tableMinWidth: 1200
  });
})(window);
