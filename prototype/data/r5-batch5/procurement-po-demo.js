/* ==========================================================================
   MING SRM · R5 Batch 5A demo data · procurement-po (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH5_DEMO['procurement-po'].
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
    "bizStatus": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "draft",
        "label": "草稿"
      },
      {
        "value": "pending",
        "label": "审批中"
      },
      {
        "value": "published",
        "label": "已发布"
      },
      {
        "value": "confirmed",
        "label": "已确认"
      },
      {
        "value": "partialShipped",
        "label": "部分发货"
      },
      {
        "value": "completed",
        "label": "已完成"
      },
      {
        "value": "closed",
        "label": "已关闭"
      },
      {
        "value": "cancelled",
        "label": "已取消"
      }
    ],
    "approvalStatus": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "notSubmitted",
        "label": "未提交"
      },
      {
        "value": "pending",
        "label": "审批中"
      },
      {
        "value": "approved",
        "label": "已通过"
      },
      {
        "value": "rejected",
        "label": "已驳回"
      },
      {
        "value": "withdrawn",
        "label": "已撤回"
      }
    ]
  },
  "rows": [
    {
      "id": 1,
      "orderNo": "DEMO_PO_0001",
      "orderTitle": "示例订单 01",
      "orderDate": "2026-12-20",
      "bizStatus": "draft",
      "bizStatusLabel": "草稿",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "totalAmount": "12,500.00",
      "currency": "CNY",
      "supplierCount": 2,
      "confirmTime": "-",
      "demo": true
    },
    {
      "id": 2,
      "orderNo": "DEMO_PO_0002",
      "orderTitle": "示例订单 02",
      "orderDate": "2026-12-20",
      "bizStatus": "draft",
      "bizStatusLabel": "草稿",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "totalAmount": "3,280.00",
      "currency": "CNY",
      "supplierCount": 3,
      "confirmTime": "-",
      "demo": true
    },
    {
      "id": 3,
      "orderNo": "DEMO_PO_0003",
      "orderTitle": "示例订单 03",
      "orderDate": "2026-12-20",
      "bizStatus": "pending",
      "bizStatusLabel": "审批中",
      "approvalStatus": "pending",
      "approvalStatusLabel": "审批中",
      "totalAmount": "8,000.00",
      "currency": "CNY",
      "supplierCount": 1,
      "confirmTime": "-",
      "demo": true
    },
    {
      "id": 4,
      "orderNo": "DEMO_PO_0004",
      "orderTitle": "示例订单 04",
      "orderDate": "2026-12-20",
      "bizStatus": "pending",
      "bizStatusLabel": "审批中",
      "approvalStatus": "pending",
      "approvalStatusLabel": "审批中",
      "totalAmount": "26,400.00",
      "currency": "CNY",
      "supplierCount": 2,
      "confirmTime": "-",
      "demo": true
    },
    {
      "id": 5,
      "orderNo": "DEMO_PO_0005",
      "orderTitle": "示例订单 05",
      "orderDate": "2026-12-20",
      "bizStatus": "published",
      "bizStatusLabel": "已发布",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "totalAmount": "4,500.00",
      "currency": "CNY",
      "supplierCount": 3,
      "confirmTime": "-",
      "demo": true
    },
    {
      "id": 6,
      "orderNo": "DEMO_PO_0006",
      "orderTitle": "示例订单 06",
      "orderDate": "2026-12-20",
      "bizStatus": "confirmed",
      "bizStatusLabel": "已确认",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "totalAmount": "9,860.00",
      "currency": "CNY",
      "supplierCount": 1,
      "confirmTime": "2026-12-21 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 7,
      "orderNo": "DEMO_PO_0007",
      "orderTitle": "示例订单 07",
      "orderDate": "2026-12-20",
      "bizStatus": "partialShipped",
      "bizStatusLabel": "部分发货",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "totalAmount": "7,200.00",
      "currency": "CNY",
      "supplierCount": 2,
      "confirmTime": "2026-12-21 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 8,
      "orderNo": "DEMO_PO_0008",
      "orderTitle": "示例订单 08",
      "orderDate": "2026-12-20",
      "bizStatus": "completed",
      "bizStatusLabel": "已完成",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "totalAmount": "15,000.00",
      "currency": "CNY",
      "supplierCount": 3,
      "confirmTime": "2026-12-21 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 9,
      "orderNo": "DEMO_PO_0009",
      "orderTitle": "示例订单 09",
      "orderDate": "2026-12-20",
      "bizStatus": "completed",
      "bizStatusLabel": "已完成",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "totalAmount": "6,300.00",
      "currency": "CNY",
      "supplierCount": 1,
      "confirmTime": "2026-12-21 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 10,
      "orderNo": "DEMO_PO_0010",
      "orderTitle": "示例订单 10",
      "orderDate": "2026-12-20",
      "bizStatus": "closed",
      "bizStatusLabel": "已关闭",
      "approvalStatus": "notSubmitted",
      "approvalStatusLabel": "未提交",
      "totalAmount": "2,100.00",
      "currency": "CNY",
      "supplierCount": 2,
      "confirmTime": "-",
      "demo": true
    },
    {
      "id": 11,
      "orderNo": "DEMO_PO_0011",
      "orderTitle": "示例订单 11",
      "orderDate": "2026-12-20",
      "bizStatus": "cancelled",
      "bizStatusLabel": "已取消",
      "approvalStatus": "rejected",
      "approvalStatusLabel": "已驳回",
      "totalAmount": "1,250.00",
      "currency": "CNY",
      "supplierCount": 3,
      "confirmTime": "-",
      "demo": true
    },
    {
      "id": 12,
      "orderNo": "DEMO_PO_0012",
      "orderTitle": "示例订单 12",
      "orderDate": "2026-12-20",
      "bizStatus": "cancelled",
      "bizStatusLabel": "已取消",
      "approvalStatus": "withdrawn",
      "approvalStatusLabel": "已撤回",
      "totalAmount": "980.00",
      "currency": "CNY",
      "supplierCount": 1,
      "confirmTime": "-",
      "demo": true
    }
  ],
  "form": {
    "suppliers": [
      {
        "value": "supA",
        "label": "示例供应商 A"
      },
      {
        "value": "supB",
        "label": "示例供应商 B"
      },
      {
        "value": "supC",
        "label": "示例供应商 C"
      }
    ],
    "lineDefaults": {
      "qty": "1.000",
      "price": "0.0000",
      "taxRate": "0.13"
    }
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
  global.SRM_R5_BATCH5_DEMO['procurement-po'] = DEMO;
})(window);
