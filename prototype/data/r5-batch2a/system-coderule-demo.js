/* ==========================================================================
   MING SRM · R5 Batch 2A demo data · system-coderule (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2A_DEMO['system-coderule'].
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
      "ruleCode": "DEMO_RULE_01",
      "ruleName": "示例规则 01",
      "serialStyle": "DEMOyyyyMMdd9999",
      "resetPolicy": "day",
      "resetPolicyLabel": "按日重置",
      "currentSeq": 3,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 2,
      "ruleCode": "DEMO_RULE_02",
      "ruleName": "示例规则 02",
      "serialStyle": "DEMOyyyyMM999",
      "resetPolicy": "day",
      "resetPolicyLabel": "按日重置",
      "currentSeq": 6,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 3,
      "ruleCode": "DEMO_RULE_03",
      "ruleName": "示例规则 03",
      "serialStyle": "DEMOyyyy9999",
      "resetPolicy": "day",
      "resetPolicyLabel": "按日重置",
      "currentSeq": 9,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 4,
      "ruleCode": "DEMO_RULE_04",
      "ruleName": "示例规则 04",
      "serialStyle": "DEMO9999",
      "resetPolicy": "day",
      "resetPolicyLabel": "按日重置",
      "currentSeq": 12,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 5,
      "ruleCode": "DEMO_RULE_05",
      "ruleName": "示例规则 05",
      "serialStyle": "DEMOyyyyMMdd9999",
      "resetPolicy": "day",
      "resetPolicyLabel": "按日重置",
      "currentSeq": 15,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 6,
      "ruleCode": "DEMO_RULE_06",
      "ruleName": "示例规则 06",
      "serialStyle": "DEMOyyyyMM999",
      "resetPolicy": "month",
      "resetPolicyLabel": "按月重置",
      "currentSeq": 18,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 7,
      "ruleCode": "DEMO_RULE_07",
      "ruleName": "示例规则 07",
      "serialStyle": "DEMOyyyy9999",
      "resetPolicy": "month",
      "resetPolicyLabel": "按月重置",
      "currentSeq": 21,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 8,
      "ruleCode": "DEMO_RULE_08",
      "ruleName": "示例规则 08",
      "serialStyle": "DEMO9999",
      "resetPolicy": "month",
      "resetPolicyLabel": "按月重置",
      "currentSeq": 24,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 9,
      "ruleCode": "DEMO_RULE_09",
      "ruleName": "示例规则 09",
      "serialStyle": "DEMOyyyyMMdd9999",
      "resetPolicy": "year",
      "resetPolicyLabel": "按年重置",
      "currentSeq": 1,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 10,
      "ruleCode": "DEMO_RULE_10",
      "ruleName": "示例规则 10",
      "serialStyle": "DEMOyyyyMM999",
      "resetPolicy": "year",
      "resetPolicyLabel": "按年重置",
      "currentSeq": 4,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 11,
      "ruleCode": "DEMO_RULE_11",
      "ruleName": "示例规则 11",
      "serialStyle": "DEMOyyyy9999",
      "resetPolicy": "never",
      "resetPolicyLabel": "永不重置",
      "currentSeq": 7,
      "status": "1",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 12,
      "ruleCode": "DEMO_RULE_12",
      "ruleName": "示例规则 12",
      "serialStyle": "DEMO9999",
      "resetPolicy": "never",
      "resetPolicyLabel": "永不重置",
      "currentSeq": 10,
      "status": "1",
      "remark": "示例备注（DEMO）",
      "demo": true
    }
  ],
  "form": {
    "dateFormats": [
      {
        "value": "yyyyMMdd",
        "label": "yyyyMMdd"
      }
    ],
    "resetPolicies": [
      {
        "value": "never",
        "label": "永不"
      },
      {
        "value": "year",
        "label": "按年"
      },
      {
        "value": "month",
        "label": "按月"
      },
      {
        "value": "day",
        "label": "按日"
      }
    ],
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

  global.SRM_R5_BATCH2A_DEMO = global.SRM_R5_BATCH2A_DEMO || {};
  global.SRM_R5_BATCH2A_DEMO['system-coderule'] = DEMO;
})(window);
