/* ==========================================================================
   MING SRM · R5 Batch 5B page module · sourcing-method (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'sourcing-method',
    prefix: 'method',
    storeKey: 'r5-batch5b',
    layout: 'flat',
    eyebrow: 'SOURCING · METHODS',
    title: '寻源方式配置',
    lede: '寻源方式规则与密封/评审开关配置（本地静态原型，全部为 DEMO 演示数据；快照规则见页面提示条）',
    breadcrumb: ['战略寻源', '寻源方式配置'],
    perm: 'src:method:list',
    entity: { name: '寻源方式', labelKey: 'methodName', codeKey: 'methodCode' },
    countUnit: '条',
    filter: {
      buttons: ['query', 'reset'],
      inlineActions: true,
      fields: [
        { name: 'methodCode', label: '方式编码', type: 'input', placeholder: '如 TENDER' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    pageNotice: '方式配置为新建项目的快照来源：修改后仅对之后创建的项目生效，已建项目的规则快照与密封标记不会被刷新。',
    pageNoticePosition: 'after-filter',
    columns: [
      { key: 'methodCode', label: '方式编码', type: 'mono' },
      { key: 'methodName', label: '方式名称', type: 'primary' },
      { key: 'needInvite', label: '需邀请', type: 'boolTag' },
      { key: 'minSuppliers', label: '最少供应商', type: 'num' },
      { key: 'maxRounds', label: '最大轮次', type: 'num' },
      { key: 'allowPartialQuote', label: '部分报价', type: 'boolTag' },
      { key: 'needProjectApproval', label: '项目审批', type: 'boolTag' },
      { key: 'techReview', label: '技术评审', type: 'boolTag' },
      { key: 'businessReview', label: '商务评审', type: 'boolTag' },
      { key: 'needAwardApproval', label: '定标审批', type: 'boolTag' },
      { key: 'forceInvite', label: '强制邀请', type: 'boolTag' },
      { key: 'defaultBlind', label: '默认盲评', type: 'boolTag' },
      { key: 'defaultSealed', label: '默认密封', type: 'boolTag' },
      { key: 'sort', label: '排序', type: 'num' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: {
      '1': { label: '启用', cls: 'tag-success' },
      '0': { label: '停用', cls: 'tag-neutral' }
    },
    statusToggle: {
      onValue: '1',
      offValue: '0',
      onLabel: '启用',
      offLabel: '停用',
      confirmDesc: '将把示例寻源方式 {name}（{code}）状态切换为「{target}」。真实启停规则与结果未采集（UNVERIFIED）；确认后仅更新本地 DEMO 状态（不执行真实操作）。'
    },
    pagination: null,
    rowActions: [
      'edit',
      { key: 'toggleStatus', inline: true, tone: 'warning' }
    ],
    moreMenu: null,
    create: null,
    detail: null,
    notes: {
      edit: {
        id: 'method-note-modal',
        title: '编辑寻源方式（未采集）',
        desc: '原页面行内「编辑」用于编辑该寻源方式配置；编辑表单、字段校验、保存行为与权限未采集（UNVERIFIED）。本原型仅保留入口提示，不提供编辑表单、不修改配置。'
      }
    },
    tableMinWidth: 1750
  });
})(window);
