/* ==========================================================================
   MING SRM · R5 Batch 2B demo data · base-payment-term (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2B_DEMO['base-payment-term'].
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
      "termCode": "DEMO_PT_01",
      "termName": "示例付款条件 01",
      "payCycle": "月结",
      "payRatio": "100",
      "payDays": "30",
      "payDesc": "示例付款说明 01",
      "stageLabel": "单阶段模式（按上方付款比例/账期生效），未配置分阶段明细",
      "status": "0",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 2,
      "termCode": "DEMO_PT_02",
      "termName": "示例付款条件 02",
      "payCycle": "季结",
      "payRatio": "30",
      "payDays": "0",
      "payDesc": "示例付款说明 02",
      "stageLabel": "单阶段模式（按上方付款比例/账期生效），未配置分阶段明细",
      "status": "0",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 3,
      "termCode": "DEMO_PT_03",
      "termName": "示例付款条件 03",
      "payCycle": "预付",
      "payRatio": "-",
      "payDays": "-",
      "payDesc": "示例付款说明 03",
      "stageLabel": "单阶段模式（按上方付款比例/账期生效），未配置分阶段明细",
      "status": "0",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 4,
      "termCode": "DEMO_PT_04",
      "termName": "示例付款条件 04",
      "payCycle": "-",
      "payRatio": "100",
      "payDays": "30",
      "payDesc": "示例付款说明 04",
      "stageLabel": "单阶段模式（按上方付款比例/账期生效），未配置分阶段明细",
      "status": "0",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 5,
      "termCode": "DEMO_PT_05",
      "termName": "示例付款条件 05",
      "payCycle": "月结",
      "payRatio": "30",
      "payDays": "0",
      "payDesc": "示例付款说明 05",
      "stageLabel": "单阶段模式（按上方付款比例/账期生效），未配置分阶段明细",
      "status": "0",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 6,
      "termCode": "DEMO_PT_06",
      "termName": "示例付款条件 06",
      "payCycle": "季结",
      "payRatio": "-",
      "payDays": "-",
      "payDesc": "示例付款说明 06",
      "stageLabel": "单阶段模式（按上方付款比例/账期生效），未配置分阶段明细",
      "status": "0",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 7,
      "termCode": "DEMO_PT_07",
      "termName": "示例付款条件 07",
      "payCycle": "预付",
      "payRatio": "100",
      "payDays": "30",
      "payDesc": "示例付款说明 07",
      "stageLabel": "单阶段模式（按上方付款比例/账期生效），未配置分阶段明细",
      "status": "0",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 8,
      "termCode": "DEMO_PT_08",
      "termName": "示例付款条件 08",
      "payCycle": "-",
      "payRatio": "30",
      "payDays": "0",
      "payDesc": "示例付款说明 08",
      "stageLabel": "单阶段模式（按上方付款比例/账期生效），未配置分阶段明细",
      "status": "0",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 9,
      "termCode": "DEMO_PT_09",
      "termName": "示例付款条件 09",
      "payCycle": "月结",
      "payRatio": "-",
      "payDays": "-",
      "payDesc": "示例付款说明 09",
      "stageLabel": "单阶段模式（按上方付款比例/账期生效），未配置分阶段明细",
      "status": "0",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 10,
      "termCode": "DEMO_PT_10",
      "termName": "示例付款条件 10",
      "payCycle": "季结",
      "payRatio": "100",
      "payDays": "30",
      "payDesc": "示例付款说明 10",
      "stageLabel": "单阶段模式（按上方付款比例/账期生效），未配置分阶段明细",
      "status": "0",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 11,
      "termCode": "DEMO_PT_11",
      "termName": "示例付款条件 11",
      "payCycle": "预付",
      "payRatio": "30",
      "payDays": "0",
      "payDesc": "示例付款说明 11",
      "stageLabel": "单阶段模式（按上方付款比例/账期生效），未配置分阶段明细",
      "status": "1",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 12,
      "termCode": "DEMO_PT_12",
      "termName": "示例付款条件 12",
      "payCycle": "-",
      "payRatio": "-",
      "payDays": "-",
      "payDesc": "示例付款说明 12",
      "stageLabel": "单阶段模式（按上方付款比例/账期生效），未配置分阶段明细",
      "status": "1",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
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
    "drawerId": "paymentterm-drawer",
    "title": "付款条件详情"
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
  global.SRM_R5_BATCH2B_DEMO['base-payment-term'] = DEMO;
})(window);
