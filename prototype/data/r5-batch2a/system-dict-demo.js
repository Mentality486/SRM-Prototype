/* ==========================================================================
   MING SRM · R5 Batch 2A demo data · system-dict (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2A_DEMO['system-dict'].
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
      "dictName": "示例字典 01",
      "dictType": "demo_dict_type_01",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 2,
      "dictName": "示例字典 02",
      "dictType": "demo_dict_type_02",
      "remark": "",
      "demo": true
    },
    {
      "id": 3,
      "dictName": "示例字典 03",
      "dictType": "demo_dict_type_03",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 4,
      "dictName": "示例字典 04",
      "dictType": "demo_dict_type_04",
      "remark": "",
      "demo": true
    },
    {
      "id": 5,
      "dictName": "示例字典 05",
      "dictType": "demo_dict_type_05",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 6,
      "dictName": "示例字典 06",
      "dictType": "demo_dict_type_06",
      "remark": "",
      "demo": true
    },
    {
      "id": 7,
      "dictName": "示例字典 07",
      "dictType": "demo_dict_type_07",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 8,
      "dictName": "示例字典 08",
      "dictType": "demo_dict_type_08",
      "remark": "",
      "demo": true
    },
    {
      "id": 9,
      "dictName": "示例字典 09",
      "dictType": "demo_dict_type_09",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 10,
      "dictName": "示例字典 10",
      "dictType": "demo_dict_type_10",
      "remark": "",
      "demo": true
    },
    {
      "id": 11,
      "dictName": "示例字典 11",
      "dictType": "demo_dict_type_11",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 12,
      "dictName": "示例字典 12",
      "dictType": "demo_dict_type_12",
      "remark": "",
      "demo": true
    }
  ],
  "form": {},
  "detail": null,
  "moreMenu": null,
  "demo": true
});

  global.SRM_R5_BATCH2A_DEMO = global.SRM_R5_BATCH2A_DEMO || {};
  global.SRM_R5_BATCH2A_DEMO['system-dict'] = DEMO;
})(window);
