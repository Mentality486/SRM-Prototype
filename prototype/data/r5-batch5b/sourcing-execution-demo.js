/* ==========================================================================
   MING SRM · R5 Batch 5B demo data · sourcing-execution (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH5B_DEMO['sourcing-execution'].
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
    "projectStatus": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "draft",
        "label": "草稿"
      },
      {
        "value": "approving",
        "label": "审批中"
      },
      {
        "value": "published",
        "label": "已发布"
      },
      {
        "value": "quoting",
        "label": "报价中"
      },
      {
        "value": "closedQuote",
        "label": "已截止"
      },
      {
        "value": "review",
        "label": "评审中"
      },
      {
        "value": "awarded",
        "label": "已定标"
      },
      {
        "value": "closed",
        "label": "已关闭"
      },
      {
        "value": "cancelled",
        "label": "已取消"
      }
    ]
  },
  "rows": [
    {
      "id": 1,
      "projectNo": "DEMO_SP_0001",
      "projectName": "示例寻源项目 01",
      "sourcingMode": "open",
      "sourcingModeLabel": "公开询价",
      "projectStatus": "draft",
      "projectStatusLabel": "草稿",
      "quoteDeadline": "2027-01-15",
      "demo": true
    },
    {
      "id": 2,
      "projectNo": "DEMO_SP_0002",
      "projectName": "示例寻源项目 02",
      "sourcingMode": "targeted",
      "sourcingModeLabel": "定向询价",
      "projectStatus": "approving",
      "projectStatusLabel": "审批中",
      "quoteDeadline": "-",
      "demo": true
    },
    {
      "id": 3,
      "projectNo": "DEMO_SP_0003",
      "projectName": "示例寻源项目 03",
      "sourcingMode": "negotiation",
      "sourcingModeLabel": "竞争性谈判",
      "projectStatus": "published",
      "projectStatusLabel": "已发布",
      "quoteDeadline": "2027-01-15",
      "demo": true
    },
    {
      "id": 4,
      "projectNo": "DEMO_SP_0004",
      "projectName": "示例寻源项目 04",
      "sourcingMode": "bidding",
      "sourcingModeLabel": "竞价采购",
      "projectStatus": "quoting",
      "projectStatusLabel": "报价中",
      "quoteDeadline": "2027-01-15",
      "demo": true
    },
    {
      "id": 5,
      "projectNo": "DEMO_SP_0005",
      "projectName": "示例寻源项目 05",
      "sourcingMode": "tender",
      "sourcingModeLabel": "招标采购",
      "projectStatus": "closedQuote",
      "projectStatusLabel": "已截止",
      "quoteDeadline": "-",
      "demo": true
    },
    {
      "id": 6,
      "projectNo": "DEMO_SP_0006",
      "projectName": "示例寻源项目 06",
      "sourcingMode": "single",
      "sourcingModeLabel": "单一来源",
      "projectStatus": "review",
      "projectStatusLabel": "评审中",
      "quoteDeadline": "2027-01-15",
      "demo": true
    },
    {
      "id": 7,
      "projectNo": "DEMO_SP_0007",
      "projectName": "示例寻源项目 07",
      "sourcingMode": "open",
      "sourcingModeLabel": "公开询价",
      "projectStatus": "review",
      "projectStatusLabel": "评审中",
      "quoteDeadline": "-",
      "demo": true
    },
    {
      "id": 8,
      "projectNo": "DEMO_SP_0008",
      "projectName": "示例寻源项目 08",
      "sourcingMode": "targeted",
      "sourcingModeLabel": "定向询价",
      "projectStatus": "review",
      "projectStatusLabel": "评审中",
      "quoteDeadline": "2027-01-15",
      "demo": true
    },
    {
      "id": 9,
      "projectNo": "DEMO_SP_0009",
      "projectName": "示例寻源项目 09",
      "sourcingMode": "negotiation",
      "sourcingModeLabel": "竞争性谈判",
      "projectStatus": "review",
      "projectStatusLabel": "评审中",
      "quoteDeadline": "-",
      "demo": true
    },
    {
      "id": 10,
      "projectNo": "DEMO_SP_0010",
      "projectName": "示例寻源项目 10",
      "sourcingMode": "bidding",
      "sourcingModeLabel": "竞价采购",
      "projectStatus": "awarded",
      "projectStatusLabel": "已定标",
      "quoteDeadline": "2027-01-15",
      "demo": true
    },
    {
      "id": 11,
      "projectNo": "DEMO_SP_0011",
      "projectName": "示例寻源项目 11",
      "sourcingMode": "tender",
      "sourcingModeLabel": "招标采购",
      "projectStatus": "closed",
      "projectStatusLabel": "已关闭",
      "quoteDeadline": "-",
      "demo": true
    },
    {
      "id": 12,
      "projectNo": "DEMO_SP_0012",
      "projectName": "示例寻源项目 12",
      "sourcingMode": "single",
      "sourcingModeLabel": "单一来源",
      "projectStatus": "cancelled",
      "projectStatusLabel": "已取消",
      "quoteDeadline": "-",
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
  global.SRM_R5_BATCH5B_DEMO['sourcing-execution'] = DEMO;
})(window);
