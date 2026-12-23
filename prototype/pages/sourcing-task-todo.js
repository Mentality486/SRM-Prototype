/* ==========================================================================
   MING SRM · R5 Batch 5B page module · sourcing-task-todo (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'sourcing-task-todo',
    prefix: 'todo',
    storeKey: 'r5-batch5b',
    eyebrow: 'SOURCING · APPROVAL TODO',
    title: '寻源审批待办',
    lede: '分配给我或我可认领的寻源项目审批任务；认领后办理通过 / 驳回（本地静态原型，全部为 DEMO 演示数据；审批动作未采集，不提供认领/通过/驳回按钮）',
    breadcrumb: ['战略寻源', '寻源审批待办'],
    perm: 'src:project:query',
    entity: { name: '审批任务', labelKey: 'projectName', codeKey: 'projectNo' },
    countUnit: '条',
    headerActions: [
      { key: 'refresh-todo', label: '刷新', icon: 'i-refresh', action: 'demo-reload' }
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
    pagination: { pageSize: 10, pageSizes: [10], emptyMeta: 'total' },
    startEmpty: true,
    emptyState: {
      inTable: true,
      icon: 'i-file-text',
      title: '当前没有分配给我或可认领的审批任务',
      titleIsExact: true,
      desc: '新任务到达后可刷新查看（DEMO 演示）',
      actionLabel: '刷新',
      action: 'refresh-todo'
    },
    demoRowsToggle: true,
    demoRowsToggleOnLabel: '查看示例行（DEMO）',
    demoRowsToggleOffLabel: '返回空态（DEMO）',
    demoReloadResetEmpty: true,
    demoReloadToast: '示例反馈：已重新载入本地 DEMO 任务（不请求真实接口）',
    rowActions: [],
    emptyActionText: '—',
    moreMenu: null,
    create: null,
    detail: null,
    notes: {},
    tableMinWidth: 1200
  });
})(window);
