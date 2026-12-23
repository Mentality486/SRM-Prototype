/* ==========================================================================
   MING SRM · R5 Batch 4B demo data · supplier-evaluation (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH4B_DEMO['supplier-evaluation'].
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
    "status": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "draft",
        "label": "草稿"
      },
      {
        "value": "submitted",
        "label": "已提交"
      }
    ]
  },
  "rows": [
    {
      "id": 1,
      "evalNo": "DEMO_EV_0001",
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "period": "2026Q1",
      "evalTypeLabel": "季度评价",
      "totalScore": "92.50",
      "gradeLabel": "A",
      "evaluator": "示例评价人",
      "evalTime": "2026-12-11 09:00:00（示例）",
      "status": "submitted",
      "statusLabel": "已提交",
      "demo": true
    },
    {
      "id": 2,
      "evalNo": "DEMO_EV_0002",
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "period": "2026Q1",
      "evalTypeLabel": "季度评价",
      "totalScore": "88.00",
      "gradeLabel": "B",
      "evaluator": "示例评价人",
      "evalTime": "2026-12-12 09:00:00（示例）",
      "status": "submitted",
      "statusLabel": "已提交",
      "demo": true
    },
    {
      "id": 3,
      "evalNo": "DEMO_EV_0003",
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "period": "2026Q1",
      "evalTypeLabel": "季度评价",
      "totalScore": "96.00",
      "gradeLabel": "A",
      "evaluator": "示例评价人",
      "evalTime": "2026-12-13 09:00:00（示例）",
      "status": "submitted",
      "statusLabel": "已提交",
      "demo": true
    },
    {
      "id": 4,
      "evalNo": "DEMO_EV_0004",
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "period": "2026Q1",
      "evalTypeLabel": "季度评价",
      "totalScore": "78.50",
      "gradeLabel": "C",
      "evaluator": "示例评价人",
      "evalTime": "2026-12-14 09:00:00（示例）",
      "status": "submitted",
      "statusLabel": "已提交",
      "demo": true
    },
    {
      "id": 5,
      "evalNo": "DEMO_EV_0005",
      "supplierId": "s5",
      "supplierLabel": "示例供应商 05",
      "period": "2026Q1",
      "evalTypeLabel": "季度评价",
      "totalScore": "92.50",
      "gradeLabel": "B",
      "evaluator": "示例评价人",
      "evalTime": "2026-12-15 09:00:00（示例）",
      "status": "submitted",
      "statusLabel": "已提交",
      "demo": true
    },
    {
      "id": 6,
      "evalNo": "DEMO_EV_0006",
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "period": "2026Q1",
      "evalTypeLabel": "季度评价",
      "totalScore": "88.00",
      "gradeLabel": "A",
      "evaluator": "示例评价人",
      "evalTime": "2026-12-16 09:00:00（示例）",
      "status": "submitted",
      "statusLabel": "已提交",
      "demo": true
    },
    {
      "id": 7,
      "evalNo": "DEMO_EV_0007",
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "period": "2026Q2",
      "evalTypeLabel": "季度评价",
      "totalScore": "96.00",
      "gradeLabel": "B",
      "evaluator": "示例评价人",
      "evalTime": "2026-12-17 09:00:00（示例）",
      "status": "submitted",
      "statusLabel": "已提交",
      "demo": true
    },
    {
      "id": 8,
      "evalNo": "DEMO_EV_0008",
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "period": "2026Q2",
      "evalTypeLabel": "季度评价",
      "totalScore": "78.50",
      "gradeLabel": "C",
      "evaluator": "示例评价人",
      "evalTime": "2026-12-18 09:00:00（示例）",
      "status": "submitted",
      "statusLabel": "已提交",
      "demo": true
    },
    {
      "id": 9,
      "evalNo": "DEMO_EV_0009",
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "period": "2026Q2",
      "evalTypeLabel": "季度评价",
      "totalScore": "92.50",
      "gradeLabel": "A",
      "evaluator": "示例评价人",
      "evalTime": "2026-12-19 09:00:00（示例）",
      "status": "draft",
      "statusLabel": "草稿",
      "demo": true
    },
    {
      "id": 10,
      "evalNo": "DEMO_EV_0010",
      "supplierId": "s5",
      "supplierLabel": "示例供应商 05",
      "period": "2026Q2",
      "evalTypeLabel": "季度评价",
      "totalScore": "88.00",
      "gradeLabel": "B",
      "evaluator": "示例评价人",
      "evalTime": "2026-12-10 09:00:00（示例）",
      "status": "draft",
      "statusLabel": "草稿",
      "demo": true
    },
    {
      "id": 11,
      "evalNo": "DEMO_EV_0011",
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "period": "2026Q2",
      "evalTypeLabel": "季度评价",
      "totalScore": "96.00",
      "gradeLabel": "C",
      "evaluator": "示例评价人",
      "evalTime": "2026-12-11 09:00:00（示例）",
      "status": "draft",
      "statusLabel": "草稿",
      "demo": true
    },
    {
      "id": 12,
      "evalNo": "DEMO_EV_0012",
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "period": "2026Q2",
      "evalTypeLabel": "季度评价",
      "totalScore": "78.50",
      "gradeLabel": "A",
      "evaluator": "示例评价人",
      "evalTime": "2026-12-12 09:00:00（示例）",
      "status": "draft",
      "statusLabel": "草稿",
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
    "evalTypes": [
      {
        "value": "quarter",
        "label": "季度评价"
      }
    ],
    "dimensions": [
      {
        "code": "quality",
        "name": "质量",
        "weight": 25,
        "fullScore": 100
      },
      {
        "code": "delivery",
        "name": "交付",
        "weight": 25,
        "fullScore": 100
      },
      {
        "code": "price",
        "name": "价格",
        "weight": 20,
        "fullScore": 100
      },
      {
        "code": "service",
        "name": "服务",
        "weight": 15,
        "fullScore": 100
      },
      {
        "code": "cooperation",
        "name": "配合程度",
        "weight": 15,
        "fullScore": 100
      }
    ]
  },
  "dimensionRows": [
    {
      "id": 1,
      "code": "quality",
      "name": "质量",
      "weight": 25,
      "fullScore": 100,
      "status": "0",
      "statusLabel": "正常",
      "demo": true
    },
    {
      "id": 2,
      "code": "delivery",
      "name": "交付",
      "weight": 25,
      "fullScore": 100,
      "status": "0",
      "statusLabel": "正常",
      "demo": true
    },
    {
      "id": 3,
      "code": "price",
      "name": "价格",
      "weight": 20,
      "fullScore": 100,
      "status": "0",
      "statusLabel": "正常",
      "demo": true
    },
    {
      "id": 4,
      "code": "service",
      "name": "服务",
      "weight": 15,
      "fullScore": 100,
      "status": "0",
      "statusLabel": "正常",
      "demo": true
    },
    {
      "id": 5,
      "code": "cooperation",
      "name": "配合程度",
      "weight": 15,
      "fullScore": 100,
      "status": "0",
      "statusLabel": "正常",
      "demo": true
    }
  ],
  "tagMaps": {
    "evalStatusMap": {
      "draft": {
        "label": "草稿",
        "cls": "tag-neutral"
      },
      "submitted": {
        "label": "已提交",
        "cls": "tag-info"
      }
    },
    "gradeMap": {
      "A": {
        "label": "A",
        "cls": "tag-success"
      },
      "B": {
        "label": "B",
        "cls": "tag-info"
      },
      "C": {
        "label": "C",
        "cls": "tag-neutral"
      }
    },
    "dimStatusMap": {
      "0": {
        "label": "正常",
        "cls": "tag-success"
      },
      "1": {
        "label": "停用",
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
  global.SRM_R5_BATCH4B_DEMO['supplier-evaluation'] = DEMO;
})(window);
