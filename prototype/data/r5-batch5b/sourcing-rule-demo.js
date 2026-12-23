/* ==========================================================================
   MING SRM · R5 Batch 5B demo data · sourcing-rule (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH5B_DEMO['sourcing-rule'].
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
    "reviewTypes": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "tech",
        "label": "技术评审"
      },
      {
        "value": "business",
        "label": "商务评审"
      }
    ],
    "status": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "1",
        "label": "启用"
      },
      {
        "value": "0",
        "label": "停用"
      }
    ]
  },
  "rows": [
    {
      "id": 1,
      "ruleCode": "DEMO_RULE_01",
      "ruleName": "示例评审规则 01",
      "reviewType": "tech",
      "reviewTypeLabel": "技术评审",
      "applyModeLabel": "公开询价",
      "totalScore": "100.00",
      "passScore": "60.00",
      "status": "1",
      "statusLabel": "启用",
      "updatedAt": "2026-12-20 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 2,
      "ruleCode": "DEMO_RULE_02",
      "ruleName": "示例评审规则 02",
      "reviewType": "tech",
      "reviewTypeLabel": "技术评审",
      "applyModeLabel": "定向询价",
      "totalScore": "100.00",
      "passScore": "60.00",
      "status": "1",
      "statusLabel": "启用",
      "updatedAt": "2026-12-20 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 3,
      "ruleCode": "DEMO_RULE_03",
      "ruleName": "示例评审规则 03",
      "reviewType": "tech",
      "reviewTypeLabel": "技术评审",
      "applyModeLabel": "竞争性谈判",
      "totalScore": "100.00",
      "passScore": "60.00",
      "status": "1",
      "statusLabel": "启用",
      "updatedAt": "2026-12-20 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 4,
      "ruleCode": "DEMO_RULE_04",
      "ruleName": "示例评审规则 04",
      "reviewType": "tech",
      "reviewTypeLabel": "技术评审",
      "applyModeLabel": "竞价采购",
      "totalScore": "100.00",
      "passScore": "60.00",
      "status": "1",
      "statusLabel": "启用",
      "updatedAt": "2026-12-20 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 5,
      "ruleCode": "DEMO_RULE_05",
      "ruleName": "示例评审规则 05",
      "reviewType": "tech",
      "reviewTypeLabel": "技术评审",
      "applyModeLabel": "招标采购",
      "totalScore": "100.00",
      "passScore": "60.00",
      "status": "1",
      "statusLabel": "启用",
      "updatedAt": "2026-12-20 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 6,
      "ruleCode": "DEMO_RULE_06",
      "ruleName": "示例评审规则 06",
      "reviewType": "tech",
      "reviewTypeLabel": "技术评审",
      "applyModeLabel": "单一来源",
      "totalScore": "100.00",
      "passScore": "60.00",
      "status": "1",
      "statusLabel": "启用",
      "updatedAt": "2026-12-20 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 7,
      "ruleCode": "DEMO_RULE_07",
      "ruleName": "示例评审规则 07",
      "reviewType": "tech",
      "reviewTypeLabel": "技术评审",
      "applyModeLabel": "公开询价",
      "totalScore": "100.00",
      "passScore": "70.00",
      "status": "1",
      "statusLabel": "启用",
      "updatedAt": "2026-12-20 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 8,
      "ruleCode": "DEMO_RULE_08",
      "ruleName": "示例评审规则 08",
      "reviewType": "business",
      "reviewTypeLabel": "商务评审",
      "applyModeLabel": "定向询价",
      "totalScore": "100.00",
      "passScore": "70.00",
      "status": "1",
      "statusLabel": "启用",
      "updatedAt": "2026-12-20 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 9,
      "ruleCode": "DEMO_RULE_09",
      "ruleName": "示例评审规则 09",
      "reviewType": "business",
      "reviewTypeLabel": "商务评审",
      "applyModeLabel": "竞争性谈判",
      "totalScore": "100.00",
      "passScore": "70.00",
      "status": "1",
      "statusLabel": "启用",
      "updatedAt": "2026-12-20 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 10,
      "ruleCode": "DEMO_RULE_10",
      "ruleName": "示例评审规则 10",
      "reviewType": "business",
      "reviewTypeLabel": "商务评审",
      "applyModeLabel": "竞价采购",
      "totalScore": "100.00",
      "passScore": "70.00",
      "status": "1",
      "statusLabel": "启用",
      "updatedAt": "2026-12-20 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 11,
      "ruleCode": "DEMO_RULE_11",
      "ruleName": "示例评审规则 11",
      "reviewType": "business",
      "reviewTypeLabel": "商务评审",
      "applyModeLabel": "招标采购",
      "totalScore": "100.00",
      "passScore": "70.00",
      "status": "0",
      "statusLabel": "停用",
      "updatedAt": "2026-12-20 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 12,
      "ruleCode": "DEMO_RULE_12",
      "ruleName": "示例评审规则 12",
      "reviewType": "business",
      "reviewTypeLabel": "商务评审",
      "applyModeLabel": "单一来源",
      "totalScore": "100.00",
      "passScore": "70.00",
      "status": "0",
      "statusLabel": "停用",
      "updatedAt": "2026-12-20 09:00:00（示例）",
      "demo": true
    }
  ],
  "form": {
    "reviewTypeOptions": [
      {
        "value": "tech",
        "label": "技术评审"
      },
      {
        "value": "business",
        "label": "商务评审"
      }
    ],
    "statusOptions": [
      {
        "value": "1",
        "label": "启用"
      },
      {
        "value": "0",
        "label": "停用"
      }
    ],
    "applyModeOptions": [
      {
        "value": "公开询价",
        "label": "公开询价"
      },
      {
        "value": "定向询价",
        "label": "定向询价"
      },
      {
        "value": "竞争性谈判",
        "label": "竞争性谈判"
      },
      {
        "value": "竞价采购",
        "label": "竞价采购"
      },
      {
        "value": "招标采购",
        "label": "招标采购"
      },
      {
        "value": "单一来源",
        "label": "单一来源"
      }
    ],
    "dimensionDefaults": {
      "weight": "100.0",
      "fullScore": "100.0"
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

  global.SRM_R5_BATCH5B_DEMO = global.SRM_R5_BATCH5B_DEMO || {};
  global.SRM_R5_BATCH5B_DEMO['sourcing-rule'] = DEMO;
})(window);
