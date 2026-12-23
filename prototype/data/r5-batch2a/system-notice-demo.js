/* ==========================================================================
   MING SRM · R5 Batch 2A demo data · system-notice (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2A_DEMO['system-notice'].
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
    "noticeType": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "notice",
        "label": "通知"
      },
      {
        "value": "announcement",
        "label": "公告"
      }
    ]
  },
  "rows": [
    {
      "id": 1,
      "title": "示例公告标题 01",
      "type": "notice",
      "typeLabel": "通知",
      "status": "published",
      "statusLabel": "正常",
      "publishTime": "2026-12-19 09:00:00（示例）",
      "content": "示例公告内容（DEMO 演示数据）",
      "demo": true
    },
    {
      "id": 2,
      "title": "示例公告标题 02",
      "type": "notice",
      "typeLabel": "通知",
      "status": "published",
      "statusLabel": "正常",
      "publishTime": "2026-12-18 10:00:00（示例）",
      "content": "示例公告内容（DEMO 演示数据）",
      "demo": true
    },
    {
      "id": 3,
      "title": "示例公告标题 03",
      "type": "notice",
      "typeLabel": "通知",
      "status": "published",
      "statusLabel": "正常",
      "publishTime": "2026-12-17 11:00:00（示例）",
      "content": "示例公告内容（DEMO 演示数据）",
      "demo": true
    },
    {
      "id": 4,
      "title": "示例公告标题 04",
      "type": "notice",
      "typeLabel": "通知",
      "status": "closed",
      "statusLabel": "关闭",
      "publishTime": "2026-12-16 12:00:00（示例）",
      "content": "示例公告内容（DEMO 演示数据）",
      "demo": true
    },
    {
      "id": 5,
      "title": "示例公告标题 05",
      "type": "notice",
      "typeLabel": "通知",
      "status": "published",
      "statusLabel": "正常",
      "publishTime": "2026-12-15 13:00:00（示例）",
      "content": "示例公告内容（DEMO 演示数据）",
      "demo": true
    },
    {
      "id": 6,
      "title": "示例公告标题 06",
      "type": "notice",
      "typeLabel": "通知",
      "status": "published",
      "statusLabel": "正常",
      "publishTime": "2026-12-20 14:00:00（示例）",
      "content": "示例公告内容（DEMO 演示数据）",
      "demo": true
    },
    {
      "id": 7,
      "title": "示例公告标题 07",
      "type": "notice",
      "typeLabel": "通知",
      "status": "published",
      "statusLabel": "正常",
      "publishTime": "2026-12-19 15:00:00（示例）",
      "content": "示例公告内容（DEMO 演示数据）",
      "demo": true
    },
    {
      "id": 8,
      "title": "示例公告标题 08",
      "type": "announcement",
      "typeLabel": "公告",
      "status": "closed",
      "statusLabel": "关闭",
      "publishTime": "2026-12-18 16:00:00（示例）",
      "content": "示例公告内容（DEMO 演示数据）",
      "demo": true
    },
    {
      "id": 9,
      "title": "示例公告标题 09",
      "type": "announcement",
      "typeLabel": "公告",
      "status": "published",
      "statusLabel": "正常",
      "publishTime": "2026-12-17 08:00:00（示例）",
      "content": "示例公告内容（DEMO 演示数据）",
      "demo": true
    },
    {
      "id": 10,
      "title": "示例公告标题 10",
      "type": "announcement",
      "typeLabel": "公告",
      "status": "published",
      "statusLabel": "正常",
      "publishTime": "2026-12-16 09:00:00（示例）",
      "content": "示例公告内容（DEMO 演示数据）",
      "demo": true
    },
    {
      "id": 11,
      "title": "示例公告标题 11",
      "type": "announcement",
      "typeLabel": "公告",
      "status": "published",
      "statusLabel": "正常",
      "publishTime": "2026-12-15 10:00:00（示例）",
      "content": "示例公告内容（DEMO 演示数据）",
      "demo": true
    },
    {
      "id": 12,
      "title": "示例公告标题 12",
      "type": "announcement",
      "typeLabel": "公告",
      "status": "closed",
      "statusLabel": "关闭",
      "publishTime": "2026-12-20 11:00:00（示例）",
      "content": "示例公告内容（DEMO 演示数据）",
      "demo": true
    }
  ],
  "form": {
    "typeOptions": [
      {
        "value": "notice",
        "label": "通知"
      },
      {
        "value": "announcement",
        "label": "公告"
      }
    ],
    "statusOptions": [
      {
        "value": "published",
        "label": "发布"
      },
      {
        "value": "closed",
        "label": "关闭"
      }
    ]
  },
  "detail": null,
  "moreMenu": null,
  "demo": true
});

  global.SRM_R5_BATCH2A_DEMO = global.SRM_R5_BATCH2A_DEMO || {};
  global.SRM_R5_BATCH2A_DEMO['system-notice'] = DEMO;
})(window);
