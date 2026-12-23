/* ==========================================================================
   MING SRM · R5 Batch 2B demo data · system-dept (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2B_DEMO['system-dept'].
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
      "parentId": null,
      "deptName": "示例集团",
      "order": 0,
      "leader": "示例负责人",
      "phone": "138****0001",
      "email": "demo@example.invalid",
      "status": "0",
      "demo": true
    },
    {
      "id": 2,
      "parentId": 1,
      "deptName": "示例部门 A",
      "order": 1,
      "leader": "示例负责人 A",
      "phone": "138****0002",
      "email": "demo@example.invalid",
      "status": "0",
      "demo": true
    },
    {
      "id": 3,
      "parentId": 2,
      "deptName": "示例组 A1",
      "order": 1,
      "leader": "示例负责人 A1",
      "phone": "138****0003",
      "email": "demo@example.invalid",
      "status": "0",
      "demo": true
    },
    {
      "id": 4,
      "parentId": 2,
      "deptName": "示例组 A2",
      "order": 2,
      "leader": "",
      "phone": "",
      "email": "",
      "status": "0",
      "demo": true
    },
    {
      "id": 5,
      "parentId": 1,
      "deptName": "示例部门 B",
      "order": 2,
      "leader": "示例负责人 B",
      "phone": "138****0005",
      "email": "demo@example.invalid",
      "status": "0",
      "demo": true
    },
    {
      "id": 6,
      "parentId": 5,
      "deptName": "示例组 B1",
      "order": 1,
      "leader": "",
      "phone": "",
      "email": "",
      "status": "0",
      "demo": true
    },
    {
      "id": 7,
      "parentId": 1,
      "deptName": "示例部门 C",
      "order": 3,
      "leader": "示例负责人 C",
      "phone": "138****0007",
      "email": "demo@example.invalid",
      "status": "0",
      "demo": true
    },
    {
      "id": 8,
      "parentId": 1,
      "deptName": "示例部门 D",
      "order": 4,
      "leader": "示例负责人 D",
      "phone": "138****0008",
      "email": "demo@example.invalid",
      "status": "0",
      "demo": true
    },
    {
      "id": 9,
      "parentId": 1,
      "deptName": "示例部门 E",
      "order": 5,
      "leader": "示例负责人 E",
      "phone": "138****0009",
      "email": "demo@example.invalid",
      "status": "1",
      "demo": true
    },
    {
      "id": 10,
      "parentId": 1,
      "deptName": "示例部门 F",
      "order": 6,
      "leader": "示例负责人 F",
      "phone": "138****0010",
      "email": "demo@example.invalid",
      "status": "0",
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

  global.SRM_R5_BATCH2B_DEMO = global.SRM_R5_BATCH2B_DEMO || {};
  global.SRM_R5_BATCH2B_DEMO['system-dept'] = DEMO;
})(window);
