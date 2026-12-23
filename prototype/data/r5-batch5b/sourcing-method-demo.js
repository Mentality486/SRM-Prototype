/* ==========================================================================
   MING SRM · R5 Batch 5B demo data · sourcing-method (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH5B_DEMO['sourcing-method'].
   All values are neutral DEMO placeholders; no real SRM data.
   ========================================================================== */
(function (global) {
  'use strict';

  function deepFreeze(value) {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.freeze(value);
      Object.keys(value).forEach(function (key) { deepFreeze(value[key]); });
    }
    return value;
  }

  var DEMO = deepFreeze({
  "filters": {
    "status": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "1",
        "label": "启用"
      },
      {
        "value": "0",
        "label": "停用"
      }
    ]
  },
  "notice": "方式配置为新建项目的快照来源：修改后仅对之后创建的项目生效，已建项目的规则快照与密封标记不会被刷新。",
  "rows": [
    {
      "id": 1,
      "methodCode": "DEMO_METHOD_01",
      "methodName": "公开询价",
      "needInvite": false,
      "minSuppliers": 0,
      "maxRounds": 2,
      "allowPartialQuote": true,
      "needProjectApproval": true,
      "techReview": false,
      "businessReview": true,
      "needAwardApproval": true,
      "forceInvite": false,
      "defaultBlind": false,
      "defaultSealed": false,
      "sort": 1,
      "status": "1",
      "statusLabel": "启用",
      "demo": true
    },
    {
      "id": 2,
      "methodCode": "DEMO_METHOD_02",
      "methodName": "定向询价",
      "needInvite": true,
      "minSuppliers": 3,
      "maxRounds": 3,
      "allowPartialQuote": true,
      "needProjectApproval": true,
      "techReview": false,
      "businessReview": true,
      "needAwardApproval": true,
      "forceInvite": true,
      "defaultBlind": false,
      "defaultSealed": false,
      "sort": 2,
      "status": "1",
      "statusLabel": "启用",
      "demo": true
    },
    {
      "id": 3,
      "methodCode": "DEMO_METHOD_03",
      "methodName": "竞争性谈判",
      "needInvite": true,
      "minSuppliers": 2,
      "maxRounds": 5,
      "allowPartialQuote": true,
      "needProjectApproval": true,
      "techReview": true,
      "businessReview": true,
      "needAwardApproval": true,
      "forceInvite": false,
      "defaultBlind": false,
      "defaultSealed": false,
      "sort": 3,
      "status": "1",
      "statusLabel": "启用",
      "demo": true
    },
    {
      "id": 4,
      "methodCode": "DEMO_METHOD_04",
      "methodName": "竞价采购",
      "needInvite": true,
      "minSuppliers": 3,
      "maxRounds": 10,
      "allowPartialQuote": true,
      "needProjectApproval": true,
      "techReview": false,
      "businessReview": false,
      "needAwardApproval": false,
      "forceInvite": true,
      "defaultBlind": false,
      "defaultSealed": false,
      "sort": 4,
      "status": "1",
      "statusLabel": "启用",
      "demo": true
    },
    {
      "id": 5,
      "methodCode": "DEMO_METHOD_05",
      "methodName": "招标采购",
      "needInvite": true,
      "minSuppliers": 3,
      "maxRounds": 1,
      "allowPartialQuote": true,
      "needProjectApproval": true,
      "techReview": true,
      "businessReview": true,
      "needAwardApproval": true,
      "forceInvite": true,
      "defaultBlind": true,
      "defaultSealed": true,
      "sort": 5,
      "status": "1",
      "statusLabel": "启用",
      "demo": true
    },
    {
      "id": 6,
      "methodCode": "DEMO_METHOD_06",
      "methodName": "单一来源",
      "needInvite": true,
      "minSuppliers": 1,
      "maxRounds": 1,
      "allowPartialQuote": true,
      "needProjectApproval": true,
      "techReview": false,
      "businessReview": false,
      "needAwardApproval": false,
      "forceInvite": false,
      "defaultBlind": false,
      "defaultSealed": false,
      "sort": 6,
      "status": "0",
      "statusLabel": "停用",
      "demo": true
    }
  ],
  "form": {},
  "detail": null,
  "moreMenu": null,
  "meta": {
    "isDemo": true,
    "label": "DEMO 演示数据",
    "asOf": "示例日期 2026-12-24",
    "note": "仅用于本地静态原型演示，不代表真实 SRM 数据或业务规则",
    "demo": true
  },
  "demo": true
});

  global.SRM_R5_BATCH5B_DEMO = global.SRM_R5_BATCH5B_DEMO || {};
  global.SRM_R5_BATCH5B_DEMO['sourcing-method'] = DEMO;
})(window);
