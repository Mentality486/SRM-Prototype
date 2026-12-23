/* ==========================================================================
   MING SRM · R5 Batch 5B page module · sourcing-execution (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'sourcing-execution',
    prefix: 'execution',
    storeKey: 'r5-batch5b',
    eyebrow: 'SOURCING · EXECUTION',
    title: '寻源执行',
    lede: '进入寻源项目执行界面：查看项目报价与评审进度（本地静态原型，全部为 DEMO 演示数据；「进入执行」真实跳转/页面未采集，不跳转）',
    breadcrumb: ['战略寻源', '寻源执行'],
    perm: 'src:project:query',
    entity: { name: '寻源项目', labelKey: 'projectName', codeKey: 'projectNo' },
    countUnit: '条',
    filter: {
      fields: [
        { name: 'projectNo', label: '项目编号', type: 'input', placeholder: '项目编号' },
        { name: 'projectName', label: '项目名称', type: 'input', placeholder: '项目名称' },
        { name: 'projectStatus', label: '项目状态', type: 'select', optionsKey: 'projectStatus' }
      ]
    },
    columns: [
      { key: 'projectNo', label: '项目编号', type: 'mono' },
      { key: 'projectName', label: '项目名称', type: 'primary' },
      { key: 'sourcingMode', label: '寻源方式', type: 'tagMap', map: 'modeMap' },
      { key: 'projectStatus', label: '项目状态', type: 'tagMap', map: 'statusMap' },
      { key: 'quoteDeadline', label: '报价截止', type: 'nowrap' },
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
      }
    },
    pagination: { pageSize: 10, pageSizes: [10], hideJump: true, pageSizePosition: 'end' },
    rowActions: [
      { key: 'enterExecute', label: '进入执行', tone: 'success', ariaLabelField: 'projectName' }
    ],
    moreMenu: null,
    create: null,
    detail: null,
    notes: {
      enterExecute: {
        id: 'sourcing-exec-note-modal',
        title: '进入寻源执行（未采集）',
        desc: '原页面「进入执行」用于进入该项目寻源执行界面；真实跳转目标、页面与操作未采集（UNVERIFIED）。本原型仅保留入口演示，不跳转、不离开当前页面。'
      }
    },
    tableMinWidth: 980
  });
})(window);
