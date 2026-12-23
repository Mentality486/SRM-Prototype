/* ==========================================================================
   MING SRM · R5 Batch 4B demo data · supplier-risk (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH4B_DEMO['supplier-risk'].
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
    "suppliers": [
      {
        "value": "",
        "label": "全部供应商"
      },
      {
        "value": "s1",
        "label": "示例供应商 01"
      },
      {
        "value": "s2",
        "label": "示例供应商 02"
      },
      {
        "value": "s3",
        "label": "示例供应商 03"
      }
    ],
    "riskTypes": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "quality",
        "label": "质量风险"
      },
      {
        "value": "delivery",
        "label": "交付风险"
      },
      {
        "value": "finance",
        "label": "财务风险"
      },
      {
        "value": "compliance",
        "label": "合规风险"
      },
      {
        "value": "other",
        "label": "其他风险"
      }
    ],
    "riskLevels": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "high",
        "label": "高风险"
      },
      {
        "value": "medium",
        "label": "中风险"
      },
      {
        "value": "low",
        "label": "低风险"
      }
    ],
    "handleStatus": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "pending",
        "label": "待处理"
      },
      {
        "value": "processing",
        "label": "处理中"
      },
      {
        "value": "closed",
        "label": "已关闭"
      }
    ]
  },
  "rows": [
    {
      "id": 1,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "riskType": "quality",
      "riskTypeLabel": "质量风险",
      "riskLevel": "high",
      "riskLevelLabel": "高风险",
      "riskDesc": "示例风险描述 01（DEMO，用于演示长文本截断与换行处理）",
      "foundAt": "2026-12-18（示例）",
      "measure": "-",
      "handleStatus": "pending",
      "handleStatusLabel": "待处理",
      "demo": true
    },
    {
      "id": 2,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "riskType": "delivery",
      "riskTypeLabel": "交付风险",
      "riskLevel": "medium",
      "riskLevelLabel": "中风险",
      "riskDesc": "示例风险描述 02（DEMO，用于演示长文本截断与换行处理）",
      "foundAt": "2026-12-18（示例）",
      "measure": "-",
      "handleStatus": "pending",
      "handleStatusLabel": "待处理",
      "demo": true
    },
    {
      "id": 3,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "riskType": "finance",
      "riskTypeLabel": "财务风险",
      "riskLevel": "low",
      "riskLevelLabel": "低风险",
      "riskDesc": "示例风险描述 03（DEMO，用于演示长文本截断与换行处理）",
      "foundAt": "2026-12-18（示例）",
      "measure": "-",
      "handleStatus": "pending",
      "handleStatusLabel": "待处理",
      "demo": true
    },
    {
      "id": 4,
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "riskType": "compliance",
      "riskTypeLabel": "合规风险",
      "riskLevel": "low",
      "riskLevelLabel": "低风险",
      "riskDesc": "示例风险描述 04（DEMO，用于演示长文本截断与换行处理）",
      "foundAt": "2026-12-18（示例）",
      "measure": "-",
      "handleStatus": "pending",
      "handleStatusLabel": "待处理",
      "demo": true
    },
    {
      "id": 5,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "riskType": "other",
      "riskTypeLabel": "其他风险",
      "riskLevel": "medium",
      "riskLevelLabel": "中风险",
      "riskDesc": "示例风险描述 05（DEMO，用于演示长文本截断与换行处理）",
      "foundAt": "2026-12-18（示例）",
      "measure": "示例处理措施 05（DEMO）",
      "handleStatus": "processing",
      "handleStatusLabel": "处理中",
      "demo": true
    },
    {
      "id": 6,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "riskType": "quality",
      "riskTypeLabel": "质量风险",
      "riskLevel": "high",
      "riskLevelLabel": "高风险",
      "riskDesc": "示例风险描述 06（DEMO，用于演示长文本截断与换行处理）",
      "foundAt": "2026-12-18（示例）",
      "measure": "示例处理措施 06（DEMO）",
      "handleStatus": "processing",
      "handleStatusLabel": "处理中",
      "demo": true
    },
    {
      "id": 7,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "riskType": "delivery",
      "riskTypeLabel": "交付风险",
      "riskLevel": "low",
      "riskLevelLabel": "低风险",
      "riskDesc": "示例风险描述 07（DEMO，用于演示长文本截断与换行处理）",
      "foundAt": "2026-12-18（示例）",
      "measure": "示例处理措施 07（DEMO）",
      "handleStatus": "processing",
      "handleStatusLabel": "处理中",
      "demo": true
    },
    {
      "id": 8,
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "riskType": "finance",
      "riskTypeLabel": "财务风险",
      "riskLevel": "medium",
      "riskLevelLabel": "中风险",
      "riskDesc": "示例风险描述 08（DEMO，用于演示长文本截断与换行处理）",
      "foundAt": "2026-12-18（示例）",
      "measure": "示例处理措施 08（DEMO）",
      "handleStatus": "closed",
      "handleStatusLabel": "已关闭",
      "demo": true
    },
    {
      "id": 9,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "riskType": "compliance",
      "riskTypeLabel": "合规风险",
      "riskLevel": "low",
      "riskLevelLabel": "低风险",
      "riskDesc": "示例风险描述 09（DEMO，用于演示长文本截断与换行处理）",
      "foundAt": "2026-12-18（示例）",
      "measure": "示例处理措施 09（DEMO）",
      "handleStatus": "closed",
      "handleStatusLabel": "已关闭",
      "demo": true
    },
    {
      "id": 10,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "riskType": "other",
      "riskTypeLabel": "其他风险",
      "riskLevel": "medium",
      "riskLevelLabel": "中风险",
      "riskDesc": "示例风险描述 10（DEMO，用于演示长文本截断与换行处理）",
      "foundAt": "2026-12-18（示例）",
      "measure": "示例处理措施 10（DEMO）",
      "handleStatus": "closed",
      "handleStatusLabel": "已关闭",
      "demo": true
    },
    {
      "id": 11,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "riskType": "quality",
      "riskTypeLabel": "质量风险",
      "riskLevel": "high",
      "riskLevelLabel": "高风险",
      "riskDesc": "示例风险描述 11（DEMO，用于演示长文本截断与换行处理）",
      "foundAt": "2026-12-18（示例）",
      "measure": "示例处理措施 11（DEMO）",
      "handleStatus": "closed",
      "handleStatusLabel": "已关闭",
      "demo": true
    },
    {
      "id": 12,
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "riskType": "delivery",
      "riskTypeLabel": "交付风险",
      "riskLevel": "low",
      "riskLevelLabel": "低风险",
      "riskDesc": "示例风险描述 12（DEMO，用于演示长文本截断与换行处理）",
      "foundAt": "2026-12-18（示例）",
      "measure": "示例处理措施 12（DEMO）",
      "handleStatus": "closed",
      "handleStatusLabel": "已关闭",
      "demo": true
    }
  ],
  "form": {
    "supplierOptions": [
      {
        "value": "s1",
        "label": "示例供应商 01"
      },
      {
        "value": "s2",
        "label": "示例供应商 02"
      },
      {
        "value": "s3",
        "label": "示例供应商 03"
      }
    ],
    "riskTypeOptions": [
      {
        "value": "quality",
        "label": "质量风险"
      },
      {
        "value": "delivery",
        "label": "交付风险"
      },
      {
        "value": "finance",
        "label": "财务风险"
      },
      {
        "value": "compliance",
        "label": "合规风险"
      },
      {
        "value": "other",
        "label": "其他风险"
      }
    ],
    "riskLevelOptions": [
      {
        "value": "high",
        "label": "高风险"
      },
      {
        "value": "medium",
        "label": "中风险"
      },
      {
        "value": "low",
        "label": "低风险"
      }
    ]
  },
  "tagMaps": {
    "riskTypeMap": {
      "quality": {
        "label": "质量风险",
        "cls": "tag-info"
      },
      "delivery": {
        "label": "交付风险",
        "cls": "tag-info"
      },
      "finance": {
        "label": "财务风险",
        "cls": "tag-neutral"
      },
      "compliance": {
        "label": "合规风险",
        "cls": "tag-neutral"
      },
      "other": {
        "label": "其他风险",
        "cls": "tag-neutral"
      }
    },
    "riskLevelMap": {
      "high": {
        "label": "高风险",
        "cls": "tag-danger"
      },
      "medium": {
        "label": "中风险",
        "cls": "tag-warning"
      },
      "low": {
        "label": "低风险",
        "cls": "tag-success"
      }
    },
    "handleStatusMap": {
      "pending": {
        "label": "待处理",
        "cls": "tag-warning"
      },
      "processing": {
        "label": "处理中",
        "cls": "tag-info"
      },
      "closed": {
        "label": "已关闭",
        "cls": "tag-neutral"
      }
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

  global.SRM_R5_BATCH4B_DEMO = global.SRM_R5_BATCH4B_DEMO || {};
  global.SRM_R5_BATCH4B_DEMO['supplier-risk'] = DEMO;
})(window);
