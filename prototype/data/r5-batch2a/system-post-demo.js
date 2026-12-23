/* ==========================================================================
   MING SRM · R5 Batch 2A demo data · system-post (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2A_DEMO['system-post'].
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
  "meta": {
    "isDemo": true,
    "label": "DEMO 演示数据",
    "asOf": "示例日期 2026-12-23",
    "note": "仅用于本地静态原型演示，不代表真实 SRM 数据或业务规则",
    "demo": true
  },
  "filters": null,
  "rows": [
    {
      "id": 1,
      "postCode": "DEMO_POST_01",
      "postName": "示例岗位 01",
      "sort": 1,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 2,
      "postCode": "DEMO_POST_02",
      "postName": "示例岗位 02",
      "sort": 2,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 3,
      "postCode": "DEMO_POST_03",
      "postName": "示例岗位 03",
      "sort": 3,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 4,
      "postCode": "DEMO_POST_04",
      "postName": "示例岗位 04",
      "sort": 4,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 5,
      "postCode": "DEMO_POST_05",
      "postName": "示例岗位 05",
      "sort": 5,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 6,
      "postCode": "DEMO_POST_06",
      "postName": "示例岗位 06",
      "sort": 6,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 7,
      "postCode": "DEMO_POST_07",
      "postName": "示例岗位 07",
      "sort": 7,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 8,
      "postCode": "DEMO_POST_08",
      "postName": "示例岗位 08",
      "sort": 8,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 9,
      "postCode": "DEMO_POST_09",
      "postName": "示例岗位 09",
      "sort": 9,
      "status": "1",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 10,
      "postCode": "DEMO_POST_10",
      "postName": "示例岗位 10",
      "sort": 10,
      "status": "1",
      "remark": "示例备注（DEMO）",
      "demo": true
    }
  ],
  "form": {
    "statusOptions": [
      {
        "value": "0",
        "label": "正常"
      },
      {
        "value": "1",
        "label": "停用"
      }
    ]
  },
  "detail": null,
  "moreMenu": null,
  "demo": true
});

  global.SRM_R5_BATCH2A_DEMO = global.SRM_R5_BATCH2A_DEMO || {};
  global.SRM_R5_BATCH2A_DEMO['system-post'] = DEMO;
})(window);
