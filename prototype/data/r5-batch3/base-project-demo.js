/* ==========================================================================
   MING SRM · R5 Batch 3 demo data · base-project (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH3_DEMO['base-project'].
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
  "filters": {
    "status": [
      {
        "value": "",
        "label": "全部"
      },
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
  "rows": [
    {
      "id": 1,
      "projectCode": "DEMO_PJ_01",
      "projectName": "示例项目 01",
      "owner": "示例负责人 01",
      "startDate": "2026-01-01",
      "endDate": "2026-12-31",
      "status": "0",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 2,
      "projectCode": "DEMO_PJ_02",
      "projectName": "示例项目 02",
      "owner": "示例负责人 02",
      "startDate": "2026-03-01",
      "endDate": "",
      "status": "0",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 3,
      "projectCode": "DEMO_PJ_03",
      "projectName": "示例项目 03",
      "owner": "示例负责人 03",
      "startDate": "",
      "endDate": "",
      "status": "0",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 4,
      "projectCode": "DEMO_PJ_04",
      "projectName": "示例项目 04",
      "owner": "示例负责人 04",
      "startDate": "2026-01-01",
      "endDate": "2026-12-31",
      "status": "0",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 5,
      "projectCode": "DEMO_PJ_05",
      "projectName": "示例项目 05",
      "owner": "示例负责人 05",
      "startDate": "2026-03-01",
      "endDate": "",
      "status": "0",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 6,
      "projectCode": "DEMO_PJ_06",
      "projectName": "示例项目 06",
      "owner": "示例负责人 06",
      "startDate": "",
      "endDate": "",
      "status": "0",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 7,
      "projectCode": "DEMO_PJ_07",
      "projectName": "示例项目 07",
      "owner": "示例负责人 07",
      "startDate": "2026-01-01",
      "endDate": "2026-12-31",
      "status": "0",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 8,
      "projectCode": "DEMO_PJ_08",
      "projectName": "示例项目 08",
      "owner": "示例负责人 08",
      "startDate": "2026-03-01",
      "endDate": "",
      "status": "0",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 9,
      "projectCode": "DEMO_PJ_09",
      "projectName": "示例项目 09",
      "owner": "示例负责人 09",
      "startDate": "",
      "endDate": "",
      "status": "0",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 10,
      "projectCode": "DEMO_PJ_10",
      "projectName": "示例项目 10",
      "owner": "示例负责人 10",
      "startDate": "2026-01-01",
      "endDate": "2026-12-31",
      "status": "0",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 11,
      "projectCode": "DEMO_PJ_11",
      "projectName": "示例项目 11",
      "owner": "示例负责人 11",
      "startDate": "2026-03-01",
      "endDate": "",
      "status": "1",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 12,
      "projectCode": "DEMO_PJ_12",
      "projectName": "示例项目 12",
      "owner": "示例负责人 12",
      "startDate": "",
      "endDate": "",
      "status": "1",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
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
  "detail": {
    "kind": "drawer",
    "drawerId": "project-drawer",
    "title": "项目详情"
  },
  "moreMenu": [
    {
      "key": "toggleStatus"
    },
    {
      "key": "delete",
      "tone": "danger"
    }
  ],
  "demo": true
});

  global.SRM_R5_BATCH3_DEMO = global.SRM_R5_BATCH3_DEMO || {};
  global.SRM_R5_BATCH3_DEMO['base-project'] = DEMO;
})(window);
