/* ==========================================================================
   MING SRM · R5 Batch 2A demo data · system-config (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2A_DEMO['system-config'].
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
      "paramName": "示例参数 01",
      "paramKey": "demo.param.key01",
      "paramValue": "true",
      "builtIn": "0",
      "builtInLabel": "否",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 2,
      "paramName": "示例参数 02",
      "paramKey": "demo.param.key02",
      "paramValue": "false",
      "builtIn": "0",
      "builtInLabel": "否",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 3,
      "paramName": "示例参数 03",
      "paramKey": "demo.param.key03",
      "paramValue": "30",
      "builtIn": "1",
      "builtInLabel": "是",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 4,
      "paramName": "示例参数 04",
      "paramKey": "demo.param.key04",
      "paramValue": "4",
      "builtIn": "0",
      "builtInLabel": "否",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 5,
      "paramName": "示例参数 05",
      "paramKey": "demo.param.key05",
      "paramValue": "示例值",
      "builtIn": "0",
      "builtInLabel": "否",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 6,
      "paramName": "示例参数 06",
      "paramKey": "demo.param.key06",
      "paramValue": "true",
      "builtIn": "0",
      "builtInLabel": "否",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 7,
      "paramName": "示例参数 07",
      "paramKey": "demo.param.key07",
      "paramValue": "false",
      "builtIn": "1",
      "builtInLabel": "是",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 8,
      "paramName": "示例参数 08",
      "paramKey": "demo.param.key08",
      "paramValue": "30",
      "builtIn": "0",
      "builtInLabel": "否",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 9,
      "paramName": "示例参数 09",
      "paramKey": "demo.param.key09",
      "paramValue": "4",
      "builtIn": "0",
      "builtInLabel": "否",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 10,
      "paramName": "示例参数 10",
      "paramKey": "demo.param.key10",
      "paramValue": "示例值",
      "builtIn": "0",
      "builtInLabel": "否",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 11,
      "paramName": "示例参数 11",
      "paramKey": "demo.param.key11",
      "paramValue": "true",
      "builtIn": "1",
      "builtInLabel": "是",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 12,
      "paramName": "示例参数 12",
      "paramKey": "demo.param.key12",
      "paramValue": "false",
      "builtIn": "0",
      "builtInLabel": "否",
      "remark": "示例备注（DEMO）",
      "demo": true
    }
  ],
  "form": {},
  "detail": null,
  "moreMenu": null,
  "demo": true
});

  global.SRM_R5_BATCH2A_DEMO = global.SRM_R5_BATCH2A_DEMO || {};
  global.SRM_R5_BATCH2A_DEMO['system-config'] = DEMO;
})(window);
