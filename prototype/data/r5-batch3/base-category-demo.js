/* ==========================================================================
   MING SRM · R5 Batch 3 demo data · base-category (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH3_DEMO['base-category'].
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
      "parentId": null,
      "categoryName": "示例品类 A",
      "categoryCode": "DEMO_CAT_01",
      "parentLabel": "-",
      "order": 1,
      "levelLabel": "第 1 级",
      "ancestors": "0",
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
      "parentId": 1,
      "categoryName": "示例子类 A1",
      "categoryCode": "DEMO_CAT_02",
      "parentLabel": "示例品类 A",
      "order": 1,
      "levelLabel": "第 2 级",
      "ancestors": "1",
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
      "parentId": 1,
      "categoryName": "示例子类 A2",
      "categoryCode": "DEMO_CAT_03",
      "parentLabel": "示例品类 A",
      "order": 2,
      "levelLabel": "第 2 级",
      "ancestors": "1",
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
      "parentId": null,
      "categoryName": "示例品类 B",
      "categoryCode": "DEMO_CAT_04",
      "parentLabel": "-",
      "order": 2,
      "levelLabel": "第 1 级",
      "ancestors": "0",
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
      "parentId": 4,
      "categoryName": "示例子类 B1",
      "categoryCode": "DEMO_CAT_05",
      "parentLabel": "示例品类 B",
      "order": 1,
      "levelLabel": "第 2 级",
      "ancestors": "4",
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
      "parentId": 4,
      "categoryName": "示例子类 B2",
      "categoryCode": "DEMO_CAT_06",
      "parentLabel": "示例品类 B",
      "order": 2,
      "levelLabel": "第 2 级",
      "ancestors": "4",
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
      "parentId": null,
      "categoryName": "示例品类 C",
      "categoryCode": "DEMO_CAT_07",
      "parentLabel": "-",
      "order": 3,
      "levelLabel": "第 1 级",
      "ancestors": "0",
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
      "parentId": null,
      "categoryName": "示例品类 D",
      "categoryCode": "DEMO_CAT_08",
      "parentLabel": "-",
      "order": 4,
      "levelLabel": "第 1 级",
      "ancestors": "0",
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
      "parentId": null,
      "categoryName": "示例品类 E",
      "categoryCode": "DEMO_CAT_09",
      "parentLabel": "-",
      "order": 5,
      "levelLabel": "第 1 级",
      "ancestors": "0",
      "status": "1",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 10,
      "parentId": null,
      "categoryName": "示例品类 F",
      "categoryCode": "DEMO_CAT_10",
      "parentLabel": "-",
      "order": 6,
      "levelLabel": "第 1 级",
      "ancestors": "0",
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
      "parentId": 10,
      "categoryName": "示例子类 F1",
      "categoryCode": "DEMO_CAT_11",
      "parentLabel": "示例品类 F",
      "order": 1,
      "levelLabel": "第 2 级",
      "ancestors": "10",
      "status": "0",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 12,
      "parentId": 10,
      "categoryName": "示例子类 F2",
      "categoryCode": "DEMO_CAT_12",
      "parentLabel": "示例品类 F",
      "order": 2,
      "levelLabel": "第 2 级",
      "ancestors": "10",
      "status": "0",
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
    "drawerId": "category-drawer",
    "title": "采购品类详情",
    "notice": "「祖级路径」为后端 ancestors 原值：0 表示顶级，逗号分隔自根到父的品类 ID。"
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
  global.SRM_R5_BATCH3_DEMO['base-category'] = DEMO;
})(window);
