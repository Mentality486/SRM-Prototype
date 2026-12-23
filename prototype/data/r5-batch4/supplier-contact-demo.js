/* ==========================================================================
   MING SRM · R5 Batch 4A demo data · supplier-contact (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH4_DEMO['supplier-contact'].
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
    "contactTypes": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "business",
        "label": "商务"
      },
      {
        "value": "tech",
        "label": "技术"
      },
      {
        "value": "finance",
        "label": "财务"
      },
      {
        "value": "quality",
        "label": "质量"
      },
      {
        "value": "other",
        "label": "其他"
      }
    ],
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
    ]
  },
  "rows": [
    {
      "id": 1,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "contactName": "示例联系人 01",
      "phone": "138****0001",
      "email": "demo@example.invalid",
      "department": "示例部门 01",
      "position": "示例职务 01",
      "contactType": "business",
      "contactTypeLabel": "商务",
      "primary": "1",
      "primaryLabel": "是",
      "sort": 1,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 2,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "contactName": "示例联系人 02",
      "phone": "138****0002",
      "email": "demo@example.invalid",
      "department": "示例部门 02",
      "position": "示例职务 02",
      "contactType": "tech",
      "contactTypeLabel": "技术",
      "primary": "0",
      "primaryLabel": "否",
      "sort": 2,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 3,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "contactName": "示例联系人 03",
      "phone": "138****0003",
      "email": "demo@example.invalid",
      "department": "示例部门 03",
      "position": "示例职务 03",
      "contactType": "finance",
      "contactTypeLabel": "财务",
      "primary": "0",
      "primaryLabel": "否",
      "sort": 3,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 4,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "contactName": "示例联系人 04",
      "phone": "138****0004",
      "email": "demo@example.invalid",
      "department": "示例部门 04",
      "position": "示例职务 04",
      "contactType": "quality",
      "contactTypeLabel": "质量",
      "primary": "0",
      "primaryLabel": "否",
      "sort": 4,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 5,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "contactName": "示例联系人 05",
      "phone": "138****0005",
      "email": "demo@example.invalid",
      "department": "示例部门 05",
      "position": "示例职务 05",
      "contactType": "other",
      "contactTypeLabel": "其他",
      "primary": "1",
      "primaryLabel": "是",
      "sort": 5,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 6,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "contactName": "示例联系人 06",
      "phone": "138****0006",
      "email": "demo@example.invalid",
      "department": "示例部门 06",
      "position": "示例职务 06",
      "contactType": "business",
      "contactTypeLabel": "商务",
      "primary": "0",
      "primaryLabel": "否",
      "sort": 6,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 7,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "contactName": "示例联系人 07",
      "phone": "138****0007",
      "email": "demo@example.invalid",
      "department": "示例部门 07",
      "position": "示例职务 07",
      "contactType": "tech",
      "contactTypeLabel": "技术",
      "primary": "0",
      "primaryLabel": "否",
      "sort": 7,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 8,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "contactName": "示例联系人 08",
      "phone": "138****0008",
      "email": "demo@example.invalid",
      "department": "示例部门 08",
      "position": "示例职务 08",
      "contactType": "finance",
      "contactTypeLabel": "财务",
      "primary": "0",
      "primaryLabel": "否",
      "sort": 8,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 9,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "contactName": "示例联系人 09",
      "phone": "138****0009",
      "email": "demo@example.invalid",
      "department": "示例部门 09",
      "position": "示例职务 09",
      "contactType": "quality",
      "contactTypeLabel": "质量",
      "primary": "1",
      "primaryLabel": "是",
      "sort": 9,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 10,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "contactName": "示例联系人 10",
      "phone": "138****0010",
      "email": "demo@example.invalid",
      "department": "示例部门 10",
      "position": "示例职务 10",
      "contactType": "other",
      "contactTypeLabel": "其他",
      "primary": "0",
      "primaryLabel": "否",
      "sort": 10,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 11,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "contactName": "示例联系人 11",
      "phone": "138****0011",
      "email": "demo@example.invalid",
      "department": "示例部门 11",
      "position": "示例职务 11",
      "contactType": "business",
      "contactTypeLabel": "商务",
      "primary": "0",
      "primaryLabel": "否",
      "sort": 11,
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 12,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "contactName": "示例联系人 12",
      "phone": "138****0012",
      "email": "demo@example.invalid",
      "department": "示例部门 12",
      "position": "示例职务 12",
      "contactType": "tech",
      "contactTypeLabel": "技术",
      "primary": "0",
      "primaryLabel": "否",
      "sort": 12,
      "remark": "示例备注（DEMO）",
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
    "contactTypeOptions": [
      {
        "value": "business",
        "label": "商务"
      },
      {
        "value": "tech",
        "label": "技术"
      },
      {
        "value": "finance",
        "label": "财务"
      },
      {
        "value": "quality",
        "label": "质量"
      },
      {
        "value": "other",
        "label": "其他"
      }
    ],
    "primaryOptions": [
      {
        "value": "1",
        "label": "是"
      },
      {
        "value": "0",
        "label": "否"
      }
    ]
  },
  "tagMaps": {
    "contactTypeMap": {
      "business": {
        "label": "商务",
        "cls": "tag-info"
      },
      "tech": {
        "label": "技术",
        "cls": "tag-info"
      },
      "finance": {
        "label": "财务",
        "cls": "tag-neutral"
      },
      "quality": {
        "label": "质量",
        "cls": "tag-neutral"
      },
      "other": {
        "label": "其他",
        "cls": "tag-neutral"
      }
    },
    "primaryMap": {
      "1": {
        "label": "是",
        "cls": "tag-info"
      },
      "0": {
        "label": "否",
        "cls": "tag-neutral"
      }
    }
  },
  "detail": null,
  "moreMenu": null,
  "meta": {
    "isDemo": true,
    "label": "DEMO 演示数据",
    "asOf": "示例日期 2026-12-23",
    "note": "仅用于本地静态原型演示，不代表真实 SRM 数据或业务规则",
    "demo": true
  },
  "demo": true
});

  global.SRM_R5_BATCH4_DEMO = global.SRM_R5_BATCH4_DEMO || {};
  global.SRM_R5_BATCH4_DEMO['supplier-contact'] = DEMO;
})(window);
