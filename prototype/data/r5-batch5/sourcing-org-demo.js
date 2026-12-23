/* ==========================================================================
   MING SRM · R5 Batch 5A demo data · sourcing-org (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH5_DEMO['sourcing-org'].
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
  "rows": [
    {
      "id": 1,
      "orgCode": "DEMO_ORG_01",
      "orgName": "示例采购组织 01",
      "status": "1",
      "statusLabel": "启用",
      "approverCount": 2,
      "sort": 1,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 2,
      "orgCode": "DEMO_ORG_02",
      "orgName": "示例采购组织 02",
      "status": "1",
      "statusLabel": "启用",
      "approverCount": 3,
      "sort": 2,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 3,
      "orgCode": "DEMO_ORG_03",
      "orgName": "示例采购组织 03",
      "status": "1",
      "statusLabel": "启用",
      "approverCount": 4,
      "sort": 3,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 4,
      "orgCode": "DEMO_ORG_04",
      "orgName": "示例采购组织 04",
      "status": "1",
      "statusLabel": "启用",
      "approverCount": 1,
      "sort": 4,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 5,
      "orgCode": "DEMO_ORG_05",
      "orgName": "示例采购组织 05",
      "status": "1",
      "statusLabel": "启用",
      "approverCount": 2,
      "sort": 5,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 6,
      "orgCode": "DEMO_ORG_06",
      "orgName": "示例采购组织 06",
      "status": "1",
      "statusLabel": "启用",
      "approverCount": 3,
      "sort": 6,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 7,
      "orgCode": "DEMO_ORG_07",
      "orgName": "示例采购组织 07",
      "status": "1",
      "statusLabel": "启用",
      "approverCount": 4,
      "sort": 7,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 8,
      "orgCode": "DEMO_ORG_08",
      "orgName": "示例采购组织 08",
      "status": "1",
      "statusLabel": "启用",
      "approverCount": 1,
      "sort": 8,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 9,
      "orgCode": "DEMO_ORG_09",
      "orgName": "示例采购组织 09",
      "status": "1",
      "statusLabel": "启用",
      "approverCount": 2,
      "sort": 9,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 10,
      "orgCode": "DEMO_ORG_10",
      "orgName": "示例采购组织 10",
      "status": "1",
      "statusLabel": "启用",
      "approverCount": 3,
      "sort": 10,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 11,
      "orgCode": "DEMO_ORG_11",
      "orgName": "示例采购组织 11",
      "status": "0",
      "statusLabel": "停用",
      "approverCount": 4,
      "sort": 11,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 12,
      "orgCode": "DEMO_ORG_12",
      "orgName": "示例采购组织 12",
      "status": "0",
      "statusLabel": "停用",
      "approverCount": 1,
      "sort": 12,
      "remark": "示例备注（DEMO）",
      "demo": true
    }
  ],
  "form": {
    "statusOptions": [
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

  global.SRM_R5_BATCH5_DEMO = global.SRM_R5_BATCH5_DEMO || {};
  global.SRM_R5_BATCH5_DEMO['sourcing-org'] = DEMO;
})(window);
