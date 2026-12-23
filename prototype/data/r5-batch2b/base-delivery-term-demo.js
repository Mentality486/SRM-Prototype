/* ==========================================================================
   MING SRM · R5 Batch 2B demo data · base-delivery-term (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2B_DEMO['base-delivery-term'].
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
      "termCode": "DEMO_DT_01",
      "termName": "示例交货条件 01",
      "deliveryDesc": "示例交货说明 01",
      "status": "0",
      "updatedAt": "2026-12-20 10:00:00（示例）",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "demo": true
    },
    {
      "id": 2,
      "termCode": "DEMO_DT_02",
      "termName": "示例交货条件 02",
      "deliveryDesc": "示例交货说明 02",
      "status": "0",
      "updatedAt": "2026-12-19 10:00:00（示例）",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "demo": true
    },
    {
      "id": 3,
      "termCode": "DEMO_DT_03",
      "termName": "示例交货条件 03",
      "deliveryDesc": "示例交货说明 03",
      "status": "0",
      "updatedAt": "2026-12-18 10:00:00（示例）",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "demo": true
    },
    {
      "id": 4,
      "termCode": "DEMO_DT_04",
      "termName": "示例交货条件 04",
      "deliveryDesc": "示例交货说明 04",
      "status": "0",
      "updatedAt": "2026-12-17 10:00:00（示例）",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "demo": true
    },
    {
      "id": 5,
      "termCode": "DEMO_DT_05",
      "termName": "示例交货条件 05",
      "deliveryDesc": "示例交货说明 05",
      "status": "0",
      "updatedAt": "2026-12-16 10:00:00（示例）",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "demo": true
    },
    {
      "id": 6,
      "termCode": "DEMO_DT_06",
      "termName": "示例交货条件 06",
      "deliveryDesc": "示例交货说明 06",
      "status": "0",
      "updatedAt": "2026-12-21 10:00:00（示例）",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "demo": true
    },
    {
      "id": 7,
      "termCode": "DEMO_DT_07",
      "termName": "示例交货条件 07",
      "deliveryDesc": "示例交货说明 07",
      "status": "0",
      "updatedAt": "2026-12-20 10:00:00（示例）",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "demo": true
    },
    {
      "id": 8,
      "termCode": "DEMO_DT_08",
      "termName": "示例交货条件 08",
      "deliveryDesc": "示例交货说明 08",
      "status": "0",
      "updatedAt": "2026-12-19 10:00:00（示例）",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "demo": true
    },
    {
      "id": 9,
      "termCode": "DEMO_DT_09",
      "termName": "示例交货条件 09",
      "deliveryDesc": "示例交货说明 09",
      "status": "0",
      "updatedAt": "2026-12-18 10:00:00（示例）",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "demo": true
    },
    {
      "id": 10,
      "termCode": "DEMO_DT_10",
      "termName": "示例交货条件 10",
      "deliveryDesc": "示例交货说明 10",
      "status": "0",
      "updatedAt": "2026-12-17 10:00:00（示例）",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "demo": true
    },
    {
      "id": 11,
      "termCode": "DEMO_DT_11",
      "termName": "示例交货条件 11",
      "deliveryDesc": "示例交货说明 11",
      "status": "1",
      "updatedAt": "2026-12-16 10:00:00（示例）",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "demo": true
    },
    {
      "id": 12,
      "termCode": "DEMO_DT_12",
      "termName": "示例交货条件 12",
      "deliveryDesc": "示例交货说明 12",
      "status": "1",
      "updatedAt": "2026-12-21 10:00:00（示例）",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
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
    "drawerId": "deliveryterm-drawer",
    "title": "交货条件详情",
    "noticePosition": "top",
    "notice": "后端未提供下游引用统计接口，本页不展示被引用次数；后端也未提供交货周期/交货地点/运输方式等字段。"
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

  global.SRM_R5_BATCH2B_DEMO = global.SRM_R5_BATCH2B_DEMO || {};
  global.SRM_R5_BATCH2B_DEMO['base-delivery-term'] = DEMO;
})(window);
