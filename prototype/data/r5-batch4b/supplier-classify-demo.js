/* ==========================================================================
   MING SRM · R5 Batch 4B demo data · supplier-classify (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH4B_DEMO['supplier-classify'].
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
    "adjustTypes": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "category",
        "label": "分类"
      },
      {
        "value": "grade",
        "label": "等级"
      },
      {
        "value": "risk",
        "label": "风险等级"
      },
      {
        "value": "key",
        "label": "重点标识"
      },
      {
        "value": "strategic",
        "label": "战略标识"
      }
    ]
  },
  "rows": [
    {
      "id": 1,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "adjustType": "category",
      "adjustTypeLabel": "分类",
      "beforeLabel": "示例分类 A",
      "afterLabel": "示例分类 B",
      "reason": "示例调整原因 01（DEMO）",
      "adjuster": "示例调整人",
      "adjustTime": "2026-12-11 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 2,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "adjustType": "grade",
      "adjustTypeLabel": "等级",
      "beforeLabel": "B 级",
      "afterLabel": "A 级",
      "reason": "示例调整原因 02（DEMO）",
      "adjuster": "示例调整人",
      "adjustTime": "2026-12-12 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 3,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "adjustType": "risk",
      "adjustTypeLabel": "风险等级",
      "beforeLabel": "中风险",
      "afterLabel": "低风险",
      "reason": "示例调整原因 03（DEMO）",
      "adjuster": "示例调整人",
      "adjustTime": "2026-12-13 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 4,
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "adjustType": "key",
      "adjustTypeLabel": "重点标识",
      "beforeLabel": "否",
      "afterLabel": "是",
      "reason": "示例调整原因 04（DEMO）",
      "adjuster": "示例调整人",
      "adjustTime": "2026-12-14 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 5,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "adjustType": "strategic",
      "adjustTypeLabel": "战略标识",
      "beforeLabel": "否",
      "afterLabel": "是",
      "reason": "示例调整原因 05（DEMO）",
      "adjuster": "示例调整人",
      "adjustTime": "2026-12-15 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 6,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "adjustType": "category",
      "adjustTypeLabel": "分类",
      "beforeLabel": "示例分类 A",
      "afterLabel": "示例分类 B",
      "reason": "示例调整原因 06（DEMO）",
      "adjuster": "示例调整人",
      "adjustTime": "2026-12-16 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 7,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "adjustType": "grade",
      "adjustTypeLabel": "等级",
      "beforeLabel": "B 级",
      "afterLabel": "A 级",
      "reason": "示例调整原因 07（DEMO）",
      "adjuster": "示例调整人",
      "adjustTime": "2026-12-17 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 8,
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "adjustType": "risk",
      "adjustTypeLabel": "风险等级",
      "beforeLabel": "中风险",
      "afterLabel": "低风险",
      "reason": "示例调整原因 08（DEMO）",
      "adjuster": "示例调整人",
      "adjustTime": "2026-12-18 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 9,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "adjustType": "key",
      "adjustTypeLabel": "重点标识",
      "beforeLabel": "否",
      "afterLabel": "是",
      "reason": "示例调整原因 09（DEMO）",
      "adjuster": "示例调整人",
      "adjustTime": "2026-12-19 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 10,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "adjustType": "strategic",
      "adjustTypeLabel": "战略标识",
      "beforeLabel": "否",
      "afterLabel": "是",
      "reason": "示例调整原因 10（DEMO）",
      "adjuster": "示例调整人",
      "adjustTime": "2026-12-10 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 11,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "adjustType": "category",
      "adjustTypeLabel": "分类",
      "beforeLabel": "示例分类 A",
      "afterLabel": "示例分类 B",
      "reason": "示例调整原因 11（DEMO）",
      "adjuster": "示例调整人",
      "adjustTime": "2026-12-11 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 12,
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "adjustType": "grade",
      "adjustTypeLabel": "等级",
      "beforeLabel": "B 级",
      "afterLabel": "A 级",
      "reason": "示例调整原因 12（DEMO）",
      "adjuster": "示例调整人",
      "adjustTime": "2026-12-12 09:00:00（示例）",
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
    "currentBySupplier": {
      "s1": {
        "category": "示例分类 A",
        "grade": "B 级",
        "risk": "中风险"
      },
      "s2": {
        "category": "示例分类 B",
        "grade": "A 级",
        "risk": "低风险"
      },
      "s3": {
        "category": "示例分类 C",
        "grade": "C 级",
        "risk": "高风险"
      }
    },
    "categoryOptions": [
      {
        "value": "a",
        "label": "示例分类 A"
      },
      {
        "value": "b",
        "label": "示例分类 B"
      },
      {
        "value": "c",
        "label": "示例分类 C"
      }
    ],
    "gradeOptions": [
      {
        "value": "a",
        "label": "A 级"
      },
      {
        "value": "b",
        "label": "B 级"
      },
      {
        "value": "c",
        "label": "C 级"
      }
    ],
    "riskOptions": [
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
    "adjustTypeMap": {
      "category": {
        "label": "分类",
        "cls": "tag-info"
      },
      "grade": {
        "label": "等级",
        "cls": "tag-info"
      },
      "risk": {
        "label": "风险等级",
        "cls": "tag-warning"
      },
      "key": {
        "label": "重点标识",
        "cls": "tag-neutral"
      },
      "strategic": {
        "label": "战略标识",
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
  global.SRM_R5_BATCH4B_DEMO['supplier-classify'] = DEMO;
})(window);
