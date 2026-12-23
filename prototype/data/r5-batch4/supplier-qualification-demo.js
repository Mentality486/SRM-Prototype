/* ==========================================================================
   MING SRM · R5 Batch 4A demo data · supplier-qualification (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH4_DEMO['supplier-qualification'].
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
    "qualificationTypes": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "license",
        "label": "营业执照"
      },
      {
        "value": "iso9001",
        "label": "ISO9001"
      },
      {
        "value": "production",
        "label": "生产许可"
      },
      {
        "value": "agency",
        "label": "代理授权"
      },
      {
        "value": "other",
        "label": "其他资质"
      }
    ],
    "qualificationStatus": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "valid",
        "label": "有效"
      },
      {
        "value": "expired",
        "label": "已过期"
      },
      {
        "value": "expiring",
        "label": "即将到期"
      }
    ],
    "auditStatus": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "pending",
        "label": "待审核"
      },
      {
        "value": "approved",
        "label": "通过"
      },
      {
        "value": "rejected",
        "label": "不通过"
      }
    ]
  },
  "rows": [
    {
      "id": 1,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "qualificationName": "示例资质 01",
      "qualificationType": "license",
      "qualificationTypeLabel": "营业执照",
      "qualNo": "DEMO-Q-01",
      "issuer": "示例发证机构 1",
      "issueDate": "2025-06-01",
      "expireDate": "2027-06-01",
      "remainDays": 365,
      "remainTone": "ok",
      "qualificationStatus": "valid",
      "qualificationStatusLabel": "有效",
      "auditStatus": "approved",
      "auditStatusLabel": "通过",
      "attachmentLabel": "查看附件",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 2,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "qualificationName": "示例资质 02",
      "qualificationType": "iso9001",
      "qualificationTypeLabel": "ISO9001",
      "qualNo": "DEMO-Q-02",
      "issuer": "示例发证机构 2",
      "issueDate": "2025-06-01",
      "expireDate": "2027-06-01",
      "remainDays": 365,
      "remainTone": "ok",
      "qualificationStatus": "valid",
      "qualificationStatusLabel": "有效",
      "auditStatus": "approved",
      "auditStatusLabel": "通过",
      "attachmentLabel": "查看附件",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 3,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "qualificationName": "示例资质 03",
      "qualificationType": "production",
      "qualificationTypeLabel": "生产许可",
      "qualNo": "DEMO-Q-03",
      "issuer": "示例发证机构 1",
      "issueDate": "2025-06-01",
      "expireDate": "2027-06-01",
      "remainDays": 365,
      "remainTone": "ok",
      "qualificationStatus": "valid",
      "qualificationStatusLabel": "有效",
      "auditStatus": "approved",
      "auditStatusLabel": "通过",
      "attachmentLabel": "查看附件",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 4,
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "qualificationName": "示例资质 04",
      "qualificationType": "agency",
      "qualificationTypeLabel": "代理授权",
      "qualNo": "DEMO-Q-04",
      "issuer": "示例发证机构 2",
      "issueDate": "2025-06-01",
      "expireDate": "2027-06-01",
      "remainDays": 365,
      "remainTone": "ok",
      "qualificationStatus": "valid",
      "qualificationStatusLabel": "有效",
      "auditStatus": "approved",
      "auditStatusLabel": "通过",
      "attachmentLabel": "查看附件",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 5,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "qualificationName": "示例资质 05",
      "qualificationType": "other",
      "qualificationTypeLabel": "其他资质",
      "qualNo": "DEMO-Q-05",
      "issuer": "示例发证机构 1",
      "issueDate": "2025-06-01",
      "expireDate": "2027-06-01",
      "remainDays": 365,
      "remainTone": "ok",
      "qualificationStatus": "valid",
      "qualificationStatusLabel": "有效",
      "auditStatus": "approved",
      "auditStatusLabel": "通过",
      "attachmentLabel": "查看附件",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 6,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "qualificationName": "示例资质 06",
      "qualificationType": "license",
      "qualificationTypeLabel": "营业执照",
      "qualNo": "DEMO-Q-06",
      "issuer": "示例发证机构 2",
      "issueDate": "2025-06-01",
      "expireDate": "2027-06-01",
      "remainDays": 365,
      "remainTone": "ok",
      "qualificationStatus": "valid",
      "qualificationStatusLabel": "有效",
      "auditStatus": "approved",
      "auditStatusLabel": "通过",
      "attachmentLabel": "查看附件",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 7,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "qualificationName": "示例资质 07",
      "qualificationType": "iso9001",
      "qualificationTypeLabel": "ISO9001",
      "qualNo": "DEMO-Q-07",
      "issuer": "示例发证机构 1",
      "issueDate": "2025-06-01",
      "expireDate": "2027-06-01",
      "remainDays": 365,
      "remainTone": "ok",
      "qualificationStatus": "valid",
      "qualificationStatusLabel": "有效",
      "auditStatus": "approved",
      "auditStatusLabel": "通过",
      "attachmentLabel": "查看附件",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 8,
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "qualificationName": "示例资质 08",
      "qualificationType": "production",
      "qualificationTypeLabel": "生产许可",
      "qualNo": "DEMO-Q-08",
      "issuer": "示例发证机构 2",
      "issueDate": "2025-06-01",
      "expireDate": "2026-01-15",
      "remainDays": 45,
      "remainTone": "warn",
      "qualificationStatus": "expiring",
      "qualificationStatusLabel": "即将到期",
      "auditStatus": "approved",
      "auditStatusLabel": "通过",
      "attachmentLabel": "查看附件",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 9,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "qualificationName": "示例资质 09",
      "qualificationType": "agency",
      "qualificationTypeLabel": "代理授权",
      "qualNo": "DEMO-Q-09",
      "issuer": "示例发证机构 1",
      "issueDate": "2025-06-01",
      "expireDate": "2026-01-15",
      "remainDays": 45,
      "remainTone": "warn",
      "qualificationStatus": "expiring",
      "qualificationStatusLabel": "即将到期",
      "auditStatus": "pending",
      "auditStatusLabel": "待审核",
      "attachmentLabel": "查看附件",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 10,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "qualificationName": "示例资质 10",
      "qualificationType": "other",
      "qualificationTypeLabel": "其他资质",
      "qualNo": "DEMO-Q-10",
      "issuer": "示例发证机构 2",
      "issueDate": "2025-06-01",
      "expireDate": "2026-01-15",
      "remainDays": 45,
      "remainTone": "warn",
      "qualificationStatus": "expiring",
      "qualificationStatusLabel": "即将到期",
      "auditStatus": "pending",
      "auditStatusLabel": "待审核",
      "attachmentLabel": "查看附件",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 11,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "qualificationName": "示例资质 11",
      "qualificationType": "license",
      "qualificationTypeLabel": "营业执照",
      "qualNo": "DEMO-Q-11",
      "issuer": "示例发证机构 1",
      "issueDate": "2025-06-01",
      "expireDate": "2025-12-31",
      "remainDays": -15,
      "remainTone": "danger",
      "qualificationStatus": "expired",
      "qualificationStatusLabel": "已过期",
      "auditStatus": "pending",
      "auditStatusLabel": "待审核",
      "attachmentLabel": "查看附件",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 12,
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "qualificationName": "示例资质 12",
      "qualificationType": "iso9001",
      "qualificationTypeLabel": "ISO9001",
      "qualNo": "DEMO-Q-12",
      "issuer": "示例发证机构 2",
      "issueDate": "2025-06-01",
      "expireDate": "2025-12-31",
      "remainDays": -15,
      "remainTone": "danger",
      "qualificationStatus": "expired",
      "qualificationStatusLabel": "已过期",
      "auditStatus": "rejected",
      "auditStatusLabel": "不通过",
      "attachmentLabel": "查看附件",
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
    "typeOptions": [
      {
        "value": "license",
        "label": "营业执照"
      },
      {
        "value": "iso9001",
        "label": "ISO9001"
      },
      {
        "value": "production",
        "label": "生产许可"
      },
      {
        "value": "agency",
        "label": "代理授权"
      },
      {
        "value": "other",
        "label": "其他资质"
      }
    ]
  },
  "tagMaps": {
    "typeMap": {
      "license": {
        "label": "营业执照",
        "cls": "tag-info"
      },
      "iso9001": {
        "label": "ISO9001",
        "cls": "tag-success"
      },
      "production": {
        "label": "生产许可",
        "cls": "tag-warning"
      },
      "agency": {
        "label": "代理授权",
        "cls": "tag-info"
      },
      "other": {
        "label": "其他资质",
        "cls": "tag-neutral"
      }
    },
    "qualStatusMap": {
      "valid": {
        "label": "有效",
        "cls": "tag-success"
      },
      "expiring": {
        "label": "即将到期",
        "cls": "tag-warning"
      },
      "expired": {
        "label": "已过期",
        "cls": "tag-danger"
      }
    },
    "auditMap": {
      "pending": {
        "label": "待审核",
        "cls": "tag-warning"
      },
      "approved": {
        "label": "通过",
        "cls": "tag-success"
      },
      "rejected": {
        "label": "不通过",
        "cls": "tag-danger"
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
  global.SRM_R5_BATCH4_DEMO['supplier-qualification'] = DEMO;
})(window);
