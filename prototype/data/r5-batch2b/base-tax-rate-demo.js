/* ==========================================================================
   MING SRM · R5 Batch 2B demo data · base-tax-rate (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2B_DEMO['base-tax-rate'].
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
      "taxName": "示例税率 01",
      "taxValue": "0.06",
      "taxValueLabel": "6.00%",
      "effectiveDate": "2026-01-01",
      "effectiveLabel": "2026-01-01",
      "expireDate": "",
      "expireLabel": "长期有效",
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
      "taxName": "示例税率 02",
      "taxValue": "0.09",
      "taxValueLabel": "9.00%",
      "effectiveDate": "2026-01-01",
      "effectiveLabel": "2026-01-01",
      "expireDate": "",
      "expireLabel": "长期有效",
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
      "taxName": "示例税率 03",
      "taxValue": "0.13",
      "taxValueLabel": "13.00%",
      "effectiveDate": "2026-01-01",
      "effectiveLabel": "2026-01-01",
      "expireDate": "",
      "expireLabel": "长期有效",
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
      "taxName": "示例税率 04",
      "taxValue": "0.03",
      "taxValueLabel": "3.00%",
      "effectiveDate": "2026-01-01",
      "effectiveLabel": "2026-01-01",
      "expireDate": "",
      "expireLabel": "长期有效",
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
      "taxName": "示例税率 05",
      "taxValue": "0.01",
      "taxValueLabel": "1.00%",
      "effectiveDate": "2026-01-01",
      "effectiveLabel": "2026-01-01",
      "expireDate": "",
      "expireLabel": "长期有效",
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
      "taxName": "示例税率 06",
      "taxValue": "0.05",
      "taxValueLabel": "5.00%",
      "effectiveDate": "2026-01-01",
      "effectiveLabel": "2026-01-01",
      "expireDate": "",
      "expireLabel": "长期有效",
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
      "taxName": "示例税率 07",
      "taxValue": "0.13",
      "taxValueLabel": "13.00%",
      "effectiveDate": "2026-01-01",
      "effectiveLabel": "2026-01-01",
      "expireDate": "",
      "expireLabel": "长期有效",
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
      "taxName": "示例税率 08",
      "taxValue": "0.06",
      "taxValueLabel": "6.00%",
      "effectiveDate": "2026-01-01",
      "effectiveLabel": "2026-01-01",
      "expireDate": "",
      "expireLabel": "长期有效",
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
      "taxName": "示例税率 09",
      "taxValue": "0.09",
      "taxValueLabel": "9.00%",
      "effectiveDate": "2025-07-01",
      "effectiveLabel": "2025-07-01",
      "expireDate": "2026-12-31",
      "expireLabel": "2026-12-31",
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
      "taxName": "示例税率 10",
      "taxValue": "0.13",
      "taxValueLabel": "13.00%",
      "effectiveDate": "2025-07-01",
      "effectiveLabel": "2025-07-01",
      "expireDate": "2026-12-31",
      "expireLabel": "2026-12-31",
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
      "taxName": "示例税率 11",
      "taxValue": "0.06",
      "taxValueLabel": "6.00%",
      "effectiveDate": "",
      "effectiveLabel": "未配置",
      "expireDate": "2026-12-31",
      "expireLabel": "2026-12-31",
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
      "taxName": "示例税率 12",
      "taxValue": "0.03",
      "taxValueLabel": "3.00%",
      "effectiveDate": "",
      "effectiveLabel": "未配置",
      "expireDate": "2026-12-31",
      "expireLabel": "2026-12-31",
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
    "drawerId": "taxrate-drawer",
    "title": "税率详情",
    "notice": "关联说明：价格库（base_price.tax_rate_id）已真实引用税率档案；询价/比价/订单按业务日期解析税率服务已实现但业务模块尚未调用；采购需求/订单当前未引用税率档案。本页不展示任何虚构的引用统计。"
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
  global.SRM_R5_BATCH2B_DEMO['base-tax-rate'] = DEMO;
})(window);
