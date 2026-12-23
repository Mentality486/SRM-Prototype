/* ==========================================================================
   MING SRM · R5 Batch 4A demo data · supplier-profile (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH4_DEMO['supplier-profile'].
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
    "admissionStatus": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "none",
        "label": "未准入"
      },
      {
        "value": "pending",
        "label": "准入中"
      },
      {
        "value": "admitted",
        "label": "已准入"
      },
      {
        "value": "rejected",
        "label": "已驳回"
      }
    ],
    "cooperationStatus": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "normal",
        "label": "正常"
      },
      {
        "value": "paused",
        "label": "暂停合作"
      },
      {
        "value": "exited",
        "label": "已退出"
      }
    ],
    "archiveStatus": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "0",
        "label": "启用"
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
      "supplierCode": "DEMO_SUP_01",
      "supplierName": "示例供应商 01",
      "shortName": "示例简称 01",
      "creditCode": "91300000DEMO000001",
      "legalPerson": "示例法定代表人 01",
      "status": "0",
      "statusLabel": "正常",
      "archiveStatus": "0",
      "archiveLabel": "正常",
      "admissionStatus": "admitted",
      "admissionLabel": "已准入",
      "cooperationStatus": "normal",
      "cooperationLabel": "正常合作",
      "source": "manual",
      "sourceLabel": "手工录入",
      "createdAt": "2026-12-11 09:00:00（示例）",
      "demo": true,
      "detail": {
        "supplierCode": "DEMO_SUP_01",
        "supplierName": "示例供应商 01",
        "shortName": "示例简称 01",
        "creditCode": "91300000DEMO000001",
        "enterpriseType": "有限责任公司（DEMO）",
        "legalPerson": "示例法定代表人 01",
        "registeredCapital": "110.00（示例）",
        "establishDate": "2016-01-01（示例）",
        "enterpriseScale": "中型（示例）",
        "industry": "示例行业 1（DEMO）",
        "website": "https://example.invalid/supplier-01",
        "registerAddress": "示例注册地址 01（DEMO）",
        "businessAddress": "示例经营地址 01（DEMO）",
        "intro": "示例企业简介 01（DEMO）：仅用于本地静态原型展示，不代表真实企业信息。",
        "source": "manual",
        "archiveStatus": "0",
        "admissionStatus": "admitted",
        "cooperationStatus": "normal",
        "categoryLabel": "示例分类 1（DEMO）",
        "gradeLabel": "示例等级（DEMO）",
        "riskLevelLabel": "低风险（示例）",
        "keySupplier": "否（DEMO）",
        "strategicSupplier": "否（DEMO）",
        "erpCode": "DEMO_ERP_01",
        "externalId": "DEMO_EXT_01",
        "remark": "示例备注（DEMO）",
        "creator": "示例创建者",
        "createdAt": "2026-12-11 09:00:00（示例）",
        "contacts": [
          {
            "id": "c1-1",
            "contactName": "示例联系人 01A",
            "contactType": "business",
            "department": "示例部门 01",
            "position": "示例职务 01",
            "phone": "138****0001",
            "email": "demo@example.invalid",
            "primary": "1",
            "status": "0"
          },
          {
            "id": "c1-2",
            "contactName": "示例联系人 01B",
            "contactType": "tech",
            "department": "示例部门 01",
            "position": "示例职务 02",
            "phone": "139****0001",
            "email": "demo@example.invalid",
            "primary": "0",
            "status": "0"
          }
        ],
        "bank": [
          {
            "id": "b1-1",
            "accountName": "示例公司 A",
            "bankName": "示例银行 A",
            "branchName": "示例支行 01",
            "bankAccount": "**** **** **** 0001",
            "accountType": "基本户",
            "currencyLabel": "CNY 人民币",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "invoice": [
          {
            "id": "i1-1",
            "invoiceTitle": "示例公司 A",
            "taxNo": "91300000DEMO000001",
            "regAddress": "示例注册地址",
            "regPhone": "138****0001",
            "bankName": "示例银行 A",
            "invoiceType": "增值税专用发票",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "qualifications": [
          {
            "id": "q1-1",
            "qualName": "示例资质 01",
            "qualType": "iso9001",
            "qualNo": "DEMO-Q-011",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2027-06-01",
            "remainDays": 365,
            "remainTone": "ok",
            "qualStatus": "valid",
            "auditStatus": "approved",
            "attachmentLabel": "查看附件"
          },
          {
            "id": "q1-2",
            "qualName": "示例资质 02",
            "qualType": "license",
            "qualNo": "DEMO-Q-012",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2026-01-15",
            "remainDays": 45,
            "remainTone": "warn",
            "qualStatus": "expiring",
            "auditStatus": "pending",
            "attachmentLabel": "查看附件"
          }
        ],
        "cooperations": [
          {
            "id": "co1-1",
            "categoryLabel": "原材料",
            "factoryLabel": "示例工厂 A",
            "coopStatus": "normal",
            "effectiveDate": "2026-01-01",
            "expireDate": "-"
          }
        ],
        "evaluations": [
          {
            "id": "e1-1",
            "evalNo": "DEMO_EVAL_01",
            "period": "2026 年度（示例）",
            "evalType": "年度评价（DEMO）",
            "totalScore": "92.5（示例）",
            "grade": "A（示例）",
            "status": "已完成（DEMO）",
            "evalTime": "2026-12-01 10:00:00（示例）"
          }
        ],
        "risks": [
          {
            "id": "r1-1",
            "riskType": "质量风险（示例）",
            "riskLevel": "低风险（示例）",
            "desc": "示例风险描述（DEMO）",
            "foundTime": "2026-11-20 09:00:00（示例）",
            "handleStatus": "已处理（示例）",
            "handler": "示例处理人",
            "handleTime": "2026-11-22 18:00:00（示例）"
          }
        ],
        "approvalHistory": [
          {
            "time": "2026-12-10 09:30:00（示例）",
            "node": "采购负责人审批",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "示例审批意见（DEMO）"
          },
          {
            "time": "2026-12-10 10:05:00（示例）",
            "node": "审批通过",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "完成准入（DEMO）"
          }
        ]
      }
    },
    {
      "id": 2,
      "supplierCode": "DEMO_SUP_02",
      "supplierName": "示例供应商 02",
      "shortName": "示例简称 02",
      "creditCode": "91300000DEMO000002",
      "legalPerson": "示例法定代表人 02",
      "status": "0",
      "statusLabel": "正常",
      "archiveStatus": "0",
      "archiveLabel": "正常",
      "admissionStatus": "admitted",
      "admissionLabel": "已准入",
      "cooperationStatus": "normal",
      "cooperationLabel": "正常合作",
      "source": "manual",
      "sourceLabel": "手工录入",
      "createdAt": "2026-12-12 09:00:00（示例）",
      "demo": true,
      "detail": {
        "supplierCode": "DEMO_SUP_02",
        "supplierName": "示例供应商 02",
        "shortName": "示例简称 02",
        "creditCode": "91300000DEMO000002",
        "enterpriseType": "有限责任公司（DEMO）",
        "legalPerson": "示例法定代表人 02",
        "registeredCapital": "120.00（示例）",
        "establishDate": "2017-01-01（示例）",
        "enterpriseScale": "中型（示例）",
        "industry": "示例行业 2（DEMO）",
        "website": "https://example.invalid/supplier-02",
        "registerAddress": "示例注册地址 02（DEMO）",
        "businessAddress": "示例经营地址 02（DEMO）",
        "intro": "示例企业简介 02（DEMO）：仅用于本地静态原型展示，不代表真实企业信息。",
        "source": "manual",
        "archiveStatus": "0",
        "admissionStatus": "admitted",
        "cooperationStatus": "normal",
        "categoryLabel": "示例分类 2（DEMO）",
        "gradeLabel": "示例等级（DEMO）",
        "riskLevelLabel": "低风险（示例）",
        "keySupplier": "否（DEMO）",
        "strategicSupplier": "否（DEMO）",
        "erpCode": "DEMO_ERP_02",
        "externalId": "DEMO_EXT_02",
        "remark": "示例备注（DEMO）",
        "creator": "示例创建者",
        "createdAt": "2026-12-12 09:00:00（示例）",
        "contacts": [
          {
            "id": "c2-1",
            "contactName": "示例联系人 02A",
            "contactType": "business",
            "department": "示例部门 02",
            "position": "示例职务 01",
            "phone": "138****0002",
            "email": "demo@example.invalid",
            "primary": "1",
            "status": "0"
          },
          {
            "id": "c2-2",
            "contactName": "示例联系人 02B",
            "contactType": "tech",
            "department": "示例部门 02",
            "position": "示例职务 02",
            "phone": "139****0002",
            "email": "demo@example.invalid",
            "primary": "0",
            "status": "0"
          }
        ],
        "bank": [
          {
            "id": "b2-1",
            "accountName": "示例公司 A",
            "bankName": "示例银行 A",
            "branchName": "示例支行 02",
            "bankAccount": "**** **** **** 0001",
            "accountType": "基本户",
            "currencyLabel": "CNY 人民币",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "invoice": [
          {
            "id": "i2-1",
            "invoiceTitle": "示例公司 A",
            "taxNo": "91300000DEMO000002",
            "regAddress": "示例注册地址",
            "regPhone": "138****0001",
            "bankName": "示例银行 A",
            "invoiceType": "增值税专用发票",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "qualifications": [
          {
            "id": "q2-1",
            "qualName": "示例资质 01",
            "qualType": "iso9001",
            "qualNo": "DEMO-Q-021",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2027-06-01",
            "remainDays": 365,
            "remainTone": "ok",
            "qualStatus": "valid",
            "auditStatus": "approved",
            "attachmentLabel": "查看附件"
          },
          {
            "id": "q2-2",
            "qualName": "示例资质 02",
            "qualType": "license",
            "qualNo": "DEMO-Q-022",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2026-01-15",
            "remainDays": 45,
            "remainTone": "warn",
            "qualStatus": "expiring",
            "auditStatus": "pending",
            "attachmentLabel": "查看附件"
          }
        ],
        "cooperations": [
          {
            "id": "co2-1",
            "categoryLabel": "电子元器件",
            "factoryLabel": "示例工厂 B",
            "coopStatus": "normal",
            "effectiveDate": "2026-01-01",
            "expireDate": "-"
          }
        ],
        "evaluations": [
          {
            "id": "e2-1",
            "evalNo": "DEMO_EVAL_02",
            "period": "2026 年度（示例）",
            "evalType": "年度评价（DEMO）",
            "totalScore": "92.5（示例）",
            "grade": "A（示例）",
            "status": "已完成（DEMO）",
            "evalTime": "2026-12-01 10:00:00（示例）"
          }
        ],
        "risks": [
          {
            "id": "r2-1",
            "riskType": "质量风险（示例）",
            "riskLevel": "低风险（示例）",
            "desc": "示例风险描述（DEMO）",
            "foundTime": "2026-11-20 09:00:00（示例）",
            "handleStatus": "已处理（示例）",
            "handler": "示例处理人",
            "handleTime": "2026-11-22 18:00:00（示例）"
          }
        ],
        "approvalHistory": [
          {
            "time": "2026-12-10 09:30:00（示例）",
            "node": "采购负责人审批",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "示例审批意见（DEMO）"
          },
          {
            "time": "2026-12-10 10:05:00（示例）",
            "node": "审批通过",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "完成准入（DEMO）"
          }
        ]
      }
    },
    {
      "id": 3,
      "supplierCode": "DEMO_SUP_03",
      "supplierName": "示例供应商 03",
      "shortName": "示例简称 03",
      "creditCode": "91300000DEMO000003",
      "legalPerson": "示例法定代表人 03",
      "status": "0",
      "statusLabel": "正常",
      "archiveStatus": "0",
      "archiveLabel": "正常",
      "admissionStatus": "admitted",
      "admissionLabel": "已准入",
      "cooperationStatus": "normal",
      "cooperationLabel": "正常合作",
      "source": "manual",
      "sourceLabel": "手工录入",
      "createdAt": "2026-12-13 09:00:00（示例）",
      "demo": true,
      "detail": {
        "supplierCode": "DEMO_SUP_03",
        "supplierName": "示例供应商 03",
        "shortName": "示例简称 03",
        "creditCode": "91300000DEMO000003",
        "enterpriseType": "有限责任公司（DEMO）",
        "legalPerson": "示例法定代表人 03",
        "registeredCapital": "130.00（示例）",
        "establishDate": "2018-01-01（示例）",
        "enterpriseScale": "中型（示例）",
        "industry": "示例行业 3（DEMO）",
        "website": "https://example.invalid/supplier-03",
        "registerAddress": "示例注册地址 03（DEMO）",
        "businessAddress": "示例经营地址 03（DEMO）",
        "intro": "示例企业简介 03（DEMO）：仅用于本地静态原型展示，不代表真实企业信息。",
        "source": "manual",
        "archiveStatus": "0",
        "admissionStatus": "admitted",
        "cooperationStatus": "normal",
        "categoryLabel": "示例分类 3（DEMO）",
        "gradeLabel": "示例等级（DEMO）",
        "riskLevelLabel": "低风险（示例）",
        "keySupplier": "否（DEMO）",
        "strategicSupplier": "否（DEMO）",
        "erpCode": "DEMO_ERP_03",
        "externalId": "DEMO_EXT_03",
        "remark": "示例备注（DEMO）",
        "creator": "示例创建者",
        "createdAt": "2026-12-13 09:00:00（示例）",
        "contacts": [
          {
            "id": "c3-1",
            "contactName": "示例联系人 03A",
            "contactType": "business",
            "department": "示例部门 03",
            "position": "示例职务 01",
            "phone": "138****0003",
            "email": "demo@example.invalid",
            "primary": "1",
            "status": "0"
          },
          {
            "id": "c3-2",
            "contactName": "示例联系人 03B",
            "contactType": "tech",
            "department": "示例部门 03",
            "position": "示例职务 02",
            "phone": "139****0003",
            "email": "demo@example.invalid",
            "primary": "0",
            "status": "0"
          }
        ],
        "bank": [
          {
            "id": "b3-1",
            "accountName": "示例公司 A",
            "bankName": "示例银行 A",
            "branchName": "示例支行 03",
            "bankAccount": "**** **** **** 0001",
            "accountType": "基本户",
            "currencyLabel": "CNY 人民币",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "invoice": [
          {
            "id": "i3-1",
            "invoiceTitle": "示例公司 A",
            "taxNo": "91300000DEMO000003",
            "regAddress": "示例注册地址",
            "regPhone": "138****0001",
            "bankName": "示例银行 A",
            "invoiceType": "增值税专用发票",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "qualifications": [
          {
            "id": "q3-1",
            "qualName": "示例资质 01",
            "qualType": "iso9001",
            "qualNo": "DEMO-Q-031",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2027-06-01",
            "remainDays": 365,
            "remainTone": "ok",
            "qualStatus": "valid",
            "auditStatus": "approved",
            "attachmentLabel": "查看附件"
          },
          {
            "id": "q3-2",
            "qualName": "示例资质 02",
            "qualType": "license",
            "qualNo": "DEMO-Q-032",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2026-01-15",
            "remainDays": 45,
            "remainTone": "warn",
            "qualStatus": "expiring",
            "auditStatus": "pending",
            "attachmentLabel": "查看附件"
          }
        ],
        "cooperations": [
          {
            "id": "co3-1",
            "categoryLabel": "生产设备",
            "factoryLabel": "示例工厂 A",
            "coopStatus": "normal",
            "effectiveDate": "2026-01-01",
            "expireDate": "-"
          }
        ],
        "evaluations": [
          {
            "id": "e3-1",
            "evalNo": "DEMO_EVAL_03",
            "period": "2026 年度（示例）",
            "evalType": "年度评价（DEMO）",
            "totalScore": "92.5（示例）",
            "grade": "A（示例）",
            "status": "已完成（DEMO）",
            "evalTime": "2026-12-01 10:00:00（示例）"
          }
        ],
        "risks": [
          {
            "id": "r3-1",
            "riskType": "质量风险（示例）",
            "riskLevel": "低风险（示例）",
            "desc": "示例风险描述（DEMO）",
            "foundTime": "2026-11-20 09:00:00（示例）",
            "handleStatus": "已处理（示例）",
            "handler": "示例处理人",
            "handleTime": "2026-11-22 18:00:00（示例）"
          }
        ],
        "approvalHistory": [
          {
            "time": "2026-12-10 09:30:00（示例）",
            "node": "采购负责人审批",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "示例审批意见（DEMO）"
          },
          {
            "time": "2026-12-10 10:05:00（示例）",
            "node": "审批通过",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "完成准入（DEMO）"
          }
        ]
      }
    },
    {
      "id": 4,
      "supplierCode": "DEMO_SUP_04",
      "supplierName": "示例供应商 04",
      "shortName": "示例简称 04",
      "creditCode": "91300000DEMO000004",
      "legalPerson": "示例法定代表人 04",
      "status": "0",
      "statusLabel": "正常",
      "archiveStatus": "0",
      "archiveLabel": "正常",
      "admissionStatus": "admitted",
      "admissionLabel": "已准入",
      "cooperationStatus": "normal",
      "cooperationLabel": "正常合作",
      "source": "manual",
      "sourceLabel": "手工录入",
      "createdAt": "2026-12-14 09:00:00（示例）",
      "demo": true,
      "detail": {
        "supplierCode": "DEMO_SUP_04",
        "supplierName": "示例供应商 04",
        "shortName": "示例简称 04",
        "creditCode": "91300000DEMO000004",
        "enterpriseType": "有限责任公司（DEMO）",
        "legalPerson": "示例法定代表人 04",
        "registeredCapital": "140.00（示例）",
        "establishDate": "2019-01-01（示例）",
        "enterpriseScale": "中型（示例）",
        "industry": "示例行业 4（DEMO）",
        "website": "https://example.invalid/supplier-04",
        "registerAddress": "示例注册地址 04（DEMO）",
        "businessAddress": "示例经营地址 04（DEMO）",
        "intro": "示例企业简介 04（DEMO）：仅用于本地静态原型展示，不代表真实企业信息。",
        "source": "manual",
        "archiveStatus": "0",
        "admissionStatus": "admitted",
        "cooperationStatus": "normal",
        "categoryLabel": "示例分类 1（DEMO）",
        "gradeLabel": "示例等级（DEMO）",
        "riskLevelLabel": "低风险（示例）",
        "keySupplier": "否（DEMO）",
        "strategicSupplier": "否（DEMO）",
        "erpCode": "DEMO_ERP_04",
        "externalId": "DEMO_EXT_04",
        "remark": "示例备注（DEMO）",
        "creator": "示例创建者",
        "createdAt": "2026-12-14 09:00:00（示例）",
        "contacts": [
          {
            "id": "c4-1",
            "contactName": "示例联系人 04A",
            "contactType": "business",
            "department": "示例部门 04",
            "position": "示例职务 01",
            "phone": "138****0004",
            "email": "demo@example.invalid",
            "primary": "1",
            "status": "0"
          },
          {
            "id": "c4-2",
            "contactName": "示例联系人 04B",
            "contactType": "tech",
            "department": "示例部门 04",
            "position": "示例职务 02",
            "phone": "139****0004",
            "email": "demo@example.invalid",
            "primary": "0",
            "status": "0"
          }
        ],
        "bank": [
          {
            "id": "b4-1",
            "accountName": "示例公司 A",
            "bankName": "示例银行 A",
            "branchName": "示例支行 04",
            "bankAccount": "**** **** **** 0001",
            "accountType": "基本户",
            "currencyLabel": "CNY 人民币",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "invoice": [
          {
            "id": "i4-1",
            "invoiceTitle": "示例公司 A",
            "taxNo": "91300000DEMO000004",
            "regAddress": "示例注册地址",
            "regPhone": "138****0001",
            "bankName": "示例银行 A",
            "invoiceType": "增值税专用发票",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "qualifications": [
          {
            "id": "q4-1",
            "qualName": "示例资质 01",
            "qualType": "iso9001",
            "qualNo": "DEMO-Q-041",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2027-06-01",
            "remainDays": 365,
            "remainTone": "ok",
            "qualStatus": "valid",
            "auditStatus": "approved",
            "attachmentLabel": "查看附件"
          },
          {
            "id": "q4-2",
            "qualName": "示例资质 02",
            "qualType": "license",
            "qualNo": "DEMO-Q-042",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2026-01-15",
            "remainDays": 45,
            "remainTone": "warn",
            "qualStatus": "expiring",
            "auditStatus": "pending",
            "attachmentLabel": "查看附件"
          }
        ],
        "cooperations": [
          {
            "id": "co4-1",
            "categoryLabel": "设备资产",
            "factoryLabel": "示例工厂 B",
            "coopStatus": "normal",
            "effectiveDate": "2026-01-01",
            "expireDate": "-"
          }
        ],
        "evaluations": [
          {
            "id": "e4-1",
            "evalNo": "DEMO_EVAL_04",
            "period": "2026 年度（示例）",
            "evalType": "年度评价（DEMO）",
            "totalScore": "92.5（示例）",
            "grade": "A（示例）",
            "status": "已完成（DEMO）",
            "evalTime": "2026-12-01 10:00:00（示例）"
          }
        ],
        "risks": [
          {
            "id": "r4-1",
            "riskType": "质量风险（示例）",
            "riskLevel": "低风险（示例）",
            "desc": "示例风险描述（DEMO）",
            "foundTime": "2026-11-20 09:00:00（示例）",
            "handleStatus": "已处理（示例）",
            "handler": "示例处理人",
            "handleTime": "2026-11-22 18:00:00（示例）"
          }
        ],
        "approvalHistory": [
          {
            "time": "2026-12-10 09:30:00（示例）",
            "node": "采购负责人审批",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "示例审批意见（DEMO）"
          },
          {
            "time": "2026-12-10 10:05:00（示例）",
            "node": "审批通过",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "完成准入（DEMO）"
          }
        ]
      }
    },
    {
      "id": 5,
      "supplierCode": "DEMO_SUP_05",
      "supplierName": "示例供应商 05",
      "shortName": "示例简称 05",
      "creditCode": "91300000DEMO000005",
      "legalPerson": "示例法定代表人 05",
      "status": "0",
      "statusLabel": "正常",
      "archiveStatus": "0",
      "archiveLabel": "正常",
      "admissionStatus": "admitted",
      "admissionLabel": "已准入",
      "cooperationStatus": "normal",
      "cooperationLabel": "正常合作",
      "source": "manual",
      "sourceLabel": "手工录入",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "demo": true,
      "detail": {
        "supplierCode": "DEMO_SUP_05",
        "supplierName": "示例供应商 05",
        "shortName": "示例简称 05",
        "creditCode": "91300000DEMO000005",
        "enterpriseType": "有限责任公司（DEMO）",
        "legalPerson": "示例法定代表人 05",
        "registeredCapital": "150.00（示例）",
        "establishDate": "2015-01-01（示例）",
        "enterpriseScale": "中型（示例）",
        "industry": "示例行业 1（DEMO）",
        "website": "https://example.invalid/supplier-05",
        "registerAddress": "示例注册地址 05（DEMO）",
        "businessAddress": "示例经营地址 05（DEMO）",
        "intro": "示例企业简介 05（DEMO）：仅用于本地静态原型展示，不代表真实企业信息。",
        "source": "manual",
        "archiveStatus": "0",
        "admissionStatus": "admitted",
        "cooperationStatus": "normal",
        "categoryLabel": "示例分类 2（DEMO）",
        "gradeLabel": "示例等级（DEMO）",
        "riskLevelLabel": "低风险（示例）",
        "keySupplier": "否（DEMO）",
        "strategicSupplier": "否（DEMO）",
        "erpCode": "DEMO_ERP_05",
        "externalId": "DEMO_EXT_05",
        "remark": "示例备注（DEMO）",
        "creator": "示例创建者",
        "createdAt": "2026-12-15 09:00:00（示例）",
        "contacts": [
          {
            "id": "c5-1",
            "contactName": "示例联系人 05A",
            "contactType": "business",
            "department": "示例部门 05",
            "position": "示例职务 01",
            "phone": "138****0005",
            "email": "demo@example.invalid",
            "primary": "1",
            "status": "0"
          },
          {
            "id": "c5-2",
            "contactName": "示例联系人 05B",
            "contactType": "tech",
            "department": "示例部门 05",
            "position": "示例职务 02",
            "phone": "139****0005",
            "email": "demo@example.invalid",
            "primary": "0",
            "status": "0"
          }
        ],
        "bank": [
          {
            "id": "b5-1",
            "accountName": "示例公司 A",
            "bankName": "示例银行 A",
            "branchName": "示例支行 05",
            "bankAccount": "**** **** **** 0001",
            "accountType": "基本户",
            "currencyLabel": "CNY 人民币",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "invoice": [
          {
            "id": "i5-1",
            "invoiceTitle": "示例公司 A",
            "taxNo": "91300000DEMO000005",
            "regAddress": "示例注册地址",
            "regPhone": "138****0001",
            "bankName": "示例银行 A",
            "invoiceType": "增值税专用发票",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "qualifications": [
          {
            "id": "q5-1",
            "qualName": "示例资质 01",
            "qualType": "iso9001",
            "qualNo": "DEMO-Q-051",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2027-06-01",
            "remainDays": 365,
            "remainTone": "ok",
            "qualStatus": "valid",
            "auditStatus": "approved",
            "attachmentLabel": "查看附件"
          },
          {
            "id": "q5-2",
            "qualName": "示例资质 02",
            "qualType": "license",
            "qualNo": "DEMO-Q-052",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2026-01-15",
            "remainDays": 45,
            "remainTone": "warn",
            "qualStatus": "expiring",
            "auditStatus": "pending",
            "attachmentLabel": "查看附件"
          }
        ],
        "cooperations": [
          {
            "id": "co5-1",
            "categoryLabel": "五金结构件",
            "factoryLabel": "示例工厂 A",
            "coopStatus": "normal",
            "effectiveDate": "2026-01-01",
            "expireDate": "-"
          }
        ],
        "evaluations": [
          {
            "id": "e5-1",
            "evalNo": "DEMO_EVAL_05",
            "period": "2026 年度（示例）",
            "evalType": "年度评价（DEMO）",
            "totalScore": "92.5（示例）",
            "grade": "A（示例）",
            "status": "已完成（DEMO）",
            "evalTime": "2026-12-01 10:00:00（示例）"
          }
        ],
        "risks": [
          {
            "id": "r5-1",
            "riskType": "质量风险（示例）",
            "riskLevel": "低风险（示例）",
            "desc": "示例风险描述（DEMO）",
            "foundTime": "2026-11-20 09:00:00（示例）",
            "handleStatus": "已处理（示例）",
            "handler": "示例处理人",
            "handleTime": "2026-11-22 18:00:00（示例）"
          }
        ],
        "approvalHistory": [
          {
            "time": "2026-12-10 09:30:00（示例）",
            "node": "采购负责人审批",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "示例审批意见（DEMO）"
          },
          {
            "time": "2026-12-10 10:05:00（示例）",
            "node": "审批通过",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "完成准入（DEMO）"
          }
        ]
      }
    },
    {
      "id": 6,
      "supplierCode": "DEMO_SUP_06",
      "supplierName": "示例供应商 06",
      "shortName": "示例简称 06",
      "creditCode": "91300000DEMO000006",
      "legalPerson": "示例法定代表人 06",
      "status": "0",
      "statusLabel": "正常",
      "archiveStatus": "0",
      "archiveLabel": "正常",
      "admissionStatus": "admitted",
      "admissionLabel": "已准入",
      "cooperationStatus": "normal",
      "cooperationLabel": "正常合作",
      "source": "manual",
      "sourceLabel": "手工录入",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "demo": true,
      "detail": {
        "supplierCode": "DEMO_SUP_06",
        "supplierName": "示例供应商 06",
        "shortName": "示例简称 06",
        "creditCode": "91300000DEMO000006",
        "enterpriseType": "有限责任公司（DEMO）",
        "legalPerson": "示例法定代表人 06",
        "registeredCapital": "160.00（示例）",
        "establishDate": "2016-01-01（示例）",
        "enterpriseScale": "中型（示例）",
        "industry": "示例行业 2（DEMO）",
        "website": "https://example.invalid/supplier-06",
        "registerAddress": "示例注册地址 06（DEMO）",
        "businessAddress": "示例经营地址 06（DEMO）",
        "intro": "示例企业简介 06（DEMO）：仅用于本地静态原型展示，不代表真实企业信息。",
        "source": "manual",
        "archiveStatus": "0",
        "admissionStatus": "admitted",
        "cooperationStatus": "normal",
        "categoryLabel": "示例分类 3（DEMO）",
        "gradeLabel": "示例等级（DEMO）",
        "riskLevelLabel": "低风险（示例）",
        "keySupplier": "否（DEMO）",
        "strategicSupplier": "否（DEMO）",
        "erpCode": "DEMO_ERP_06",
        "externalId": "DEMO_EXT_06",
        "remark": "示例备注（DEMO）",
        "creator": "示例创建者",
        "createdAt": "2026-12-16 09:00:00（示例）",
        "contacts": [
          {
            "id": "c6-1",
            "contactName": "示例联系人 06A",
            "contactType": "business",
            "department": "示例部门 06",
            "position": "示例职务 01",
            "phone": "138****0006",
            "email": "demo@example.invalid",
            "primary": "1",
            "status": "0"
          },
          {
            "id": "c6-2",
            "contactName": "示例联系人 06B",
            "contactType": "tech",
            "department": "示例部门 06",
            "position": "示例职务 02",
            "phone": "139****0006",
            "email": "demo@example.invalid",
            "primary": "0",
            "status": "0"
          }
        ],
        "bank": [
          {
            "id": "b6-1",
            "accountName": "示例公司 A",
            "bankName": "示例银行 A",
            "branchName": "示例支行 06",
            "bankAccount": "**** **** **** 0001",
            "accountType": "基本户",
            "currencyLabel": "CNY 人民币",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "invoice": [
          {
            "id": "i6-1",
            "invoiceTitle": "示例公司 A",
            "taxNo": "91300000DEMO000006",
            "regAddress": "示例注册地址",
            "regPhone": "138****0001",
            "bankName": "示例银行 A",
            "invoiceType": "增值税专用发票",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "qualifications": [
          {
            "id": "q6-1",
            "qualName": "示例资质 01",
            "qualType": "iso9001",
            "qualNo": "DEMO-Q-061",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2027-06-01",
            "remainDays": 365,
            "remainTone": "ok",
            "qualStatus": "valid",
            "auditStatus": "approved",
            "attachmentLabel": "查看附件"
          },
          {
            "id": "q6-2",
            "qualName": "示例资质 02",
            "qualType": "license",
            "qualNo": "DEMO-Q-062",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2026-01-15",
            "remainDays": 45,
            "remainTone": "warn",
            "qualStatus": "expiring",
            "auditStatus": "pending",
            "attachmentLabel": "查看附件"
          }
        ],
        "cooperations": [
          {
            "id": "co6-1",
            "categoryLabel": "服务",
            "factoryLabel": "示例工厂 B",
            "coopStatus": "normal",
            "effectiveDate": "2026-01-01",
            "expireDate": "-"
          }
        ],
        "evaluations": [
          {
            "id": "e6-1",
            "evalNo": "DEMO_EVAL_06",
            "period": "2026 年度（示例）",
            "evalType": "年度评价（DEMO）",
            "totalScore": "92.5（示例）",
            "grade": "A（示例）",
            "status": "已完成（DEMO）",
            "evalTime": "2026-12-01 10:00:00（示例）"
          }
        ],
        "risks": [
          {
            "id": "r6-1",
            "riskType": "质量风险（示例）",
            "riskLevel": "低风险（示例）",
            "desc": "示例风险描述（DEMO）",
            "foundTime": "2026-11-20 09:00:00（示例）",
            "handleStatus": "已处理（示例）",
            "handler": "示例处理人",
            "handleTime": "2026-11-22 18:00:00（示例）"
          }
        ],
        "approvalHistory": [
          {
            "time": "2026-12-10 09:30:00（示例）",
            "node": "采购负责人审批",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "示例审批意见（DEMO）"
          },
          {
            "time": "2026-12-10 10:05:00（示例）",
            "node": "审批通过",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "完成准入（DEMO）"
          }
        ]
      }
    },
    {
      "id": 7,
      "supplierCode": "DEMO_SUP_07",
      "supplierName": "示例供应商 07",
      "shortName": "示例简称 07",
      "creditCode": "91300000DEMO000007",
      "legalPerson": "示例法定代表人 07",
      "status": "0",
      "statusLabel": "正常",
      "archiveStatus": "0",
      "archiveLabel": "正常",
      "admissionStatus": "pending",
      "admissionLabel": "准入中",
      "cooperationStatus": "normal",
      "cooperationLabel": "正常合作",
      "source": "manual",
      "sourceLabel": "手工录入",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "demo": true,
      "detail": {
        "supplierCode": "DEMO_SUP_07",
        "supplierName": "示例供应商 07",
        "shortName": "示例简称 07",
        "creditCode": "91300000DEMO000007",
        "enterpriseType": "有限责任公司（DEMO）",
        "legalPerson": "示例法定代表人 07",
        "registeredCapital": "170.00（示例）",
        "establishDate": "2017-01-01（示例）",
        "enterpriseScale": "中型（示例）",
        "industry": "示例行业 3（DEMO）",
        "website": "https://example.invalid/supplier-07",
        "registerAddress": "示例注册地址 07（DEMO）",
        "businessAddress": "示例经营地址 07（DEMO）",
        "intro": "示例企业简介 07（DEMO）：仅用于本地静态原型展示，不代表真实企业信息。",
        "source": "manual",
        "archiveStatus": "0",
        "admissionStatus": "pending",
        "cooperationStatus": "normal",
        "categoryLabel": "示例分类 1（DEMO）",
        "gradeLabel": "示例等级（DEMO）",
        "riskLevelLabel": "低风险（示例）",
        "keySupplier": "否（DEMO）",
        "strategicSupplier": "否（DEMO）",
        "erpCode": "DEMO_ERP_07",
        "externalId": "DEMO_EXT_07",
        "remark": "示例备注（DEMO）",
        "creator": "示例创建者",
        "createdAt": "2026-12-17 09:00:00（示例）",
        "contacts": [
          {
            "id": "c7-1",
            "contactName": "示例联系人 07A",
            "contactType": "business",
            "department": "示例部门 07",
            "position": "示例职务 01",
            "phone": "138****0007",
            "email": "demo@example.invalid",
            "primary": "1",
            "status": "0"
          },
          {
            "id": "c7-2",
            "contactName": "示例联系人 07B",
            "contactType": "tech",
            "department": "示例部门 07",
            "position": "示例职务 02",
            "phone": "139****0007",
            "email": "demo@example.invalid",
            "primary": "0",
            "status": "0"
          }
        ],
        "bank": [
          {
            "id": "b7-1",
            "accountName": "示例公司 A",
            "bankName": "示例银行 A",
            "branchName": "示例支行 07",
            "bankAccount": "**** **** **** 0001",
            "accountType": "基本户",
            "currencyLabel": "CNY 人民币",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "invoice": [
          {
            "id": "i7-1",
            "invoiceTitle": "示例公司 A",
            "taxNo": "91300000DEMO000007",
            "regAddress": "示例注册地址",
            "regPhone": "138****0001",
            "bankName": "示例银行 A",
            "invoiceType": "增值税专用发票",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "qualifications": [
          {
            "id": "q7-1",
            "qualName": "示例资质 01",
            "qualType": "iso9001",
            "qualNo": "DEMO-Q-071",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2027-06-01",
            "remainDays": 365,
            "remainTone": "ok",
            "qualStatus": "valid",
            "auditStatus": "approved",
            "attachmentLabel": "查看附件"
          }
        ],
        "cooperations": [
          {
            "id": "co7-1",
            "categoryLabel": "包装材料",
            "factoryLabel": "示例工厂 A",
            "coopStatus": "normal",
            "effectiveDate": "2026-01-01",
            "expireDate": "-"
          }
        ],
        "evaluations": [
          {
            "id": "e7-1",
            "evalNo": "DEMO_EVAL_07",
            "period": "2026 年度（示例）",
            "evalType": "年度评价（DEMO）",
            "totalScore": "92.5（示例）",
            "grade": "A（示例）",
            "status": "已完成（DEMO）",
            "evalTime": "2026-12-01 10:00:00（示例）"
          }
        ],
        "risks": [
          {
            "id": "r7-1",
            "riskType": "质量风险（示例）",
            "riskLevel": "低风险（示例）",
            "desc": "示例风险描述（DEMO）",
            "foundTime": "2026-11-20 09:00:00（示例）",
            "handleStatus": "已处理（示例）",
            "handler": "示例处理人",
            "handleTime": "2026-11-22 18:00:00（示例）"
          }
        ],
        "approvalHistory": [
          {
            "time": "2026-12-10 09:30:00（示例）",
            "node": "采购负责人审批",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "示例审批意见（DEMO）"
          },
          {
            "time": "2026-12-10 10:05:00（示例）",
            "node": "审批通过",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "完成准入（DEMO）"
          }
        ]
      }
    },
    {
      "id": 8,
      "supplierCode": "DEMO_SUP_08",
      "supplierName": "示例供应商 08",
      "shortName": "示例简称 08",
      "creditCode": "91300000DEMO000008",
      "legalPerson": "示例法定代表人 08",
      "status": "0",
      "statusLabel": "正常",
      "archiveStatus": "0",
      "archiveLabel": "正常",
      "admissionStatus": "pending",
      "admissionLabel": "准入中",
      "cooperationStatus": "normal",
      "cooperationLabel": "正常合作",
      "source": "manual",
      "sourceLabel": "手工录入",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "demo": true,
      "detail": {
        "supplierCode": "DEMO_SUP_08",
        "supplierName": "示例供应商 08",
        "shortName": "示例简称 08",
        "creditCode": "91300000DEMO000008",
        "enterpriseType": "有限责任公司（DEMO）",
        "legalPerson": "示例法定代表人 08",
        "registeredCapital": "180.00（示例）",
        "establishDate": "2018-01-01（示例）",
        "enterpriseScale": "中型（示例）",
        "industry": "示例行业 4（DEMO）",
        "website": "https://example.invalid/supplier-08",
        "registerAddress": "示例注册地址 08（DEMO）",
        "businessAddress": "示例经营地址 08（DEMO）",
        "intro": "示例企业简介 08（DEMO）：仅用于本地静态原型展示，不代表真实企业信息。",
        "source": "manual",
        "archiveStatus": "0",
        "admissionStatus": "pending",
        "cooperationStatus": "normal",
        "categoryLabel": "示例分类 2（DEMO）",
        "gradeLabel": "示例等级（DEMO）",
        "riskLevelLabel": "低风险（示例）",
        "keySupplier": "否（DEMO）",
        "strategicSupplier": "否（DEMO）",
        "erpCode": "DEMO_ERP_08",
        "externalId": "DEMO_EXT_08",
        "remark": "示例备注（DEMO）",
        "creator": "示例创建者",
        "createdAt": "2026-12-18 09:00:00（示例）",
        "contacts": [
          {
            "id": "c8-1",
            "contactName": "示例联系人 08A",
            "contactType": "business",
            "department": "示例部门 08",
            "position": "示例职务 01",
            "phone": "138****0008",
            "email": "demo@example.invalid",
            "primary": "1",
            "status": "0"
          },
          {
            "id": "c8-2",
            "contactName": "示例联系人 08B",
            "contactType": "tech",
            "department": "示例部门 08",
            "position": "示例职务 02",
            "phone": "139****0008",
            "email": "demo@example.invalid",
            "primary": "0",
            "status": "0"
          }
        ],
        "bank": [
          {
            "id": "b8-1",
            "accountName": "示例公司 A",
            "bankName": "示例银行 A",
            "branchName": "示例支行 08",
            "bankAccount": "**** **** **** 0001",
            "accountType": "基本户",
            "currencyLabel": "CNY 人民币",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "invoice": [
          {
            "id": "i8-1",
            "invoiceTitle": "示例公司 A",
            "taxNo": "91300000DEMO000008",
            "regAddress": "示例注册地址",
            "regPhone": "138****0001",
            "bankName": "示例银行 A",
            "invoiceType": "增值税专用发票",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "qualifications": [
          {
            "id": "q8-1",
            "qualName": "示例资质 01",
            "qualType": "iso9001",
            "qualNo": "DEMO-Q-081",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2027-06-01",
            "remainDays": 365,
            "remainTone": "ok",
            "qualStatus": "valid",
            "auditStatus": "approved",
            "attachmentLabel": "查看附件"
          }
        ],
        "cooperations": [
          {
            "id": "co8-1",
            "categoryLabel": "工程",
            "factoryLabel": "示例工厂 B",
            "coopStatus": "normal",
            "effectiveDate": "2026-01-01",
            "expireDate": "-"
          }
        ],
        "evaluations": [
          {
            "id": "e8-1",
            "evalNo": "DEMO_EVAL_08",
            "period": "2026 年度（示例）",
            "evalType": "年度评价（DEMO）",
            "totalScore": "92.5（示例）",
            "grade": "A（示例）",
            "status": "已完成（DEMO）",
            "evalTime": "2026-12-01 10:00:00（示例）"
          }
        ],
        "risks": [
          {
            "id": "r8-1",
            "riskType": "质量风险（示例）",
            "riskLevel": "低风险（示例）",
            "desc": "示例风险描述（DEMO）",
            "foundTime": "2026-11-20 09:00:00（示例）",
            "handleStatus": "已处理（示例）",
            "handler": "示例处理人",
            "handleTime": "2026-11-22 18:00:00（示例）"
          }
        ],
        "approvalHistory": [
          {
            "time": "2026-12-10 09:30:00（示例）",
            "node": "采购负责人审批",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "示例审批意见（DEMO）"
          },
          {
            "time": "2026-12-10 10:05:00（示例）",
            "node": "审批通过",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "完成准入（DEMO）"
          }
        ]
      }
    },
    {
      "id": 9,
      "supplierCode": "DEMO_SUP_09",
      "supplierName": "示例供应商 09",
      "shortName": "示例简称 09",
      "creditCode": "91300000DEMO000009",
      "legalPerson": "示例法定代表人 09",
      "status": "0",
      "statusLabel": "正常",
      "archiveStatus": "0",
      "archiveLabel": "正常",
      "admissionStatus": "pending",
      "admissionLabel": "准入中",
      "cooperationStatus": "paused",
      "cooperationLabel": "暂停合作",
      "source": "manual",
      "sourceLabel": "手工录入",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "demo": true,
      "detail": {
        "supplierCode": "DEMO_SUP_09",
        "supplierName": "示例供应商 09",
        "shortName": "示例简称 09",
        "creditCode": "91300000DEMO000009",
        "enterpriseType": "有限责任公司（DEMO）",
        "legalPerson": "示例法定代表人 09",
        "registeredCapital": "190.00（示例）",
        "establishDate": "2019-01-01（示例）",
        "enterpriseScale": "中型（示例）",
        "industry": "示例行业 1（DEMO）",
        "website": "https://example.invalid/supplier-09",
        "registerAddress": "示例注册地址 09（DEMO）",
        "businessAddress": "示例经营地址 09（DEMO）",
        "intro": "示例企业简介 09（DEMO）：仅用于本地静态原型展示，不代表真实企业信息。",
        "source": "manual",
        "archiveStatus": "0",
        "admissionStatus": "pending",
        "cooperationStatus": "paused",
        "categoryLabel": "示例分类 3（DEMO）",
        "gradeLabel": "示例等级（DEMO）",
        "riskLevelLabel": "低风险（示例）",
        "keySupplier": "否（DEMO）",
        "strategicSupplier": "否（DEMO）",
        "erpCode": "DEMO_ERP_09",
        "externalId": "DEMO_EXT_09",
        "remark": "示例备注（DEMO）",
        "creator": "示例创建者",
        "createdAt": "2026-12-19 09:00:00（示例）",
        "contacts": [
          {
            "id": "c9-1",
            "contactName": "示例联系人 09A",
            "contactType": "business",
            "department": "示例部门 09",
            "position": "示例职务 01",
            "phone": "138****0009",
            "email": "demo@example.invalid",
            "primary": "1",
            "status": "0"
          }
        ],
        "bank": [
          {
            "id": "b9-1",
            "accountName": "示例公司 A",
            "bankName": "示例银行 A",
            "branchName": "示例支行 09",
            "bankAccount": "**** **** **** 0001",
            "accountType": "基本户",
            "currencyLabel": "CNY 人民币",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "invoice": [
          {
            "id": "i9-1",
            "invoiceTitle": "示例公司 A",
            "taxNo": "91300000DEMO000009",
            "regAddress": "示例注册地址",
            "regPhone": "138****0001",
            "bankName": "示例银行 A",
            "invoiceType": "增值税专用发票",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "qualifications": [
          {
            "id": "q9-1",
            "qualName": "示例资质 01",
            "qualType": "iso9001",
            "qualNo": "DEMO-Q-091",
            "issuer": "示例发证机构",
            "issueDate": "2025-06-01",
            "expireDate": "2027-06-01",
            "remainDays": 365,
            "remainTone": "ok",
            "qualStatus": "valid",
            "auditStatus": "approved",
            "attachmentLabel": "查看附件"
          }
        ],
        "cooperations": [
          {
            "id": "co9-1",
            "categoryLabel": "原材料",
            "factoryLabel": "示例工厂 A",
            "coopStatus": "normal",
            "effectiveDate": "2026-01-01",
            "expireDate": "-"
          }
        ],
        "evaluations": [
          {
            "id": "e9-1",
            "evalNo": "DEMO_EVAL_09",
            "period": "2026 年度（示例）",
            "evalType": "年度评价（DEMO）",
            "totalScore": "92.5（示例）",
            "grade": "A（示例）",
            "status": "已完成（DEMO）",
            "evalTime": "2026-12-01 10:00:00（示例）"
          }
        ],
        "risks": [
          {
            "id": "r9-1",
            "riskType": "质量风险（示例）",
            "riskLevel": "低风险（示例）",
            "desc": "示例风险描述（DEMO）",
            "foundTime": "2026-11-20 09:00:00（示例）",
            "handleStatus": "已处理（示例）",
            "handler": "示例处理人",
            "handleTime": "2026-11-22 18:00:00（示例）"
          }
        ],
        "approvalHistory": [
          {
            "time": "2026-12-10 09:30:00（示例）",
            "node": "采购负责人审批",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "示例审批意见（DEMO）"
          }
        ]
      }
    },
    {
      "id": 10,
      "supplierCode": "DEMO_SUP_10",
      "supplierName": "示例供应商 10",
      "shortName": "示例简称 10",
      "creditCode": "91300000DEMO000010",
      "legalPerson": "示例法定代表人 10",
      "status": "0",
      "statusLabel": "正常",
      "archiveStatus": "0",
      "archiveLabel": "正常",
      "admissionStatus": "none",
      "admissionLabel": "未准入",
      "cooperationStatus": "paused",
      "cooperationLabel": "暂停合作",
      "source": "manual",
      "sourceLabel": "手工录入",
      "createdAt": "2026-12-10 09:00:00（示例）",
      "demo": true,
      "detail": {
        "supplierCode": "DEMO_SUP_10",
        "supplierName": "示例供应商 10",
        "shortName": "示例简称 10",
        "creditCode": "91300000DEMO000010",
        "enterpriseType": "有限责任公司（DEMO）",
        "legalPerson": "示例法定代表人 10",
        "registeredCapital": "200.00（示例）",
        "establishDate": "2015-01-01（示例）",
        "enterpriseScale": "中型（示例）",
        "industry": "示例行业 2（DEMO）",
        "website": "https://example.invalid/supplier-10",
        "registerAddress": "示例注册地址 10（DEMO）",
        "businessAddress": "示例经营地址 10（DEMO）",
        "intro": "示例企业简介 10（DEMO）：仅用于本地静态原型展示，不代表真实企业信息。",
        "source": "manual",
        "archiveStatus": "0",
        "admissionStatus": "none",
        "cooperationStatus": "paused",
        "categoryLabel": "示例分类 1（DEMO）",
        "gradeLabel": "示例等级（DEMO）",
        "riskLevelLabel": "低风险（示例）",
        "keySupplier": "否（DEMO）",
        "strategicSupplier": "否（DEMO）",
        "erpCode": "DEMO_ERP_10",
        "externalId": "DEMO_EXT_10",
        "remark": "示例备注（DEMO）",
        "creator": "示例创建者",
        "createdAt": "2026-12-10 09:00:00（示例）",
        "contacts": [
          {
            "id": "c10-1",
            "contactName": "示例联系人 10A",
            "contactType": "business",
            "department": "示例部门 10",
            "position": "示例职务 01",
            "phone": "138****0010",
            "email": "demo@example.invalid",
            "primary": "1",
            "status": "0"
          }
        ],
        "bank": [
          {
            "id": "b10-1",
            "accountName": "示例公司 A",
            "bankName": "示例银行 A",
            "branchName": "示例支行 10",
            "bankAccount": "**** **** **** 0001",
            "accountType": "基本户",
            "currencyLabel": "CNY 人民币",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "invoice": [
          {
            "id": "i10-1",
            "invoiceTitle": "示例公司 A",
            "taxNo": "91300000DEMO000010",
            "regAddress": "示例注册地址",
            "regPhone": "138****0001",
            "bankName": "示例银行 A",
            "invoiceType": "增值税专用发票",
            "isDefault": "是",
            "actionText": "—"
          }
        ],
        "qualifications": [],
        "cooperations": [],
        "evaluations": [],
        "risks": [],
        "approvalHistory": [
          {
            "time": "2026-12-10 09:30:00（示例）",
            "node": "采购负责人审批",
            "handler": "示例审批人",
            "action": "通过",
            "opinion": "示例审批意见（DEMO）"
          }
        ]
      }
    },
    {
      "id": 11,
      "supplierCode": "DEMO_SUP_11",
      "supplierName": "示例供应商 11",
      "shortName": "示例简称 11",
      "creditCode": "91300000DEMO000011",
      "legalPerson": "示例法定代表人 11",
      "status": "1",
      "statusLabel": "停用",
      "archiveStatus": "1",
      "archiveLabel": "停用",
      "admissionStatus": "none",
      "admissionLabel": "未准入",
      "cooperationStatus": "exited",
      "cooperationLabel": "已退出",
      "source": "manual",
      "sourceLabel": "手工录入",
      "createdAt": "2026-12-11 09:00:00（示例）",
      "demo": true,
      "detail": {
        "supplierCode": "DEMO_SUP_11",
        "supplierName": "示例供应商 11",
        "shortName": "示例简称 11",
        "creditCode": "91300000DEMO000011",
        "enterpriseType": "有限责任公司（DEMO）",
        "legalPerson": "示例法定代表人 11",
        "registeredCapital": "210.00（示例）",
        "establishDate": "2016-01-01（示例）",
        "enterpriseScale": "中型（示例）",
        "industry": "示例行业 3（DEMO）",
        "website": "https://example.invalid/supplier-11",
        "registerAddress": "示例注册地址 11（DEMO）",
        "businessAddress": "示例经营地址 11（DEMO）",
        "intro": "示例企业简介 11（DEMO）：仅用于本地静态原型展示，不代表真实企业信息。",
        "source": "manual",
        "archiveStatus": "1",
        "admissionStatus": "none",
        "cooperationStatus": "exited",
        "categoryLabel": "示例分类 2（DEMO）",
        "gradeLabel": "示例等级（DEMO）",
        "riskLevelLabel": "低风险（示例）",
        "keySupplier": "否（DEMO）",
        "strategicSupplier": "否（DEMO）",
        "erpCode": "DEMO_ERP_11",
        "externalId": "DEMO_EXT_11",
        "remark": "示例备注（DEMO）",
        "creator": "示例创建者",
        "createdAt": "2026-12-11 09:00:00（示例）",
        "contacts": [],
        "bank": [],
        "invoice": [],
        "qualifications": [],
        "cooperations": [],
        "evaluations": [],
        "risks": [],
        "approvalHistory": []
      }
    },
    {
      "id": 12,
      "supplierCode": "DEMO_SUP_12",
      "supplierName": "示例供应商 12",
      "shortName": "示例简称 12",
      "creditCode": "91300000DEMO000012",
      "legalPerson": "示例法定代表人 12",
      "status": "1",
      "statusLabel": "停用",
      "archiveStatus": "1",
      "archiveLabel": "停用",
      "admissionStatus": "rejected",
      "admissionLabel": "已驳回",
      "cooperationStatus": "exited",
      "cooperationLabel": "已退出",
      "source": "manual",
      "sourceLabel": "手工录入",
      "createdAt": "2026-12-12 09:00:00（示例）",
      "demo": true,
      "detail": {
        "supplierCode": "DEMO_SUP_12",
        "supplierName": "示例供应商 12",
        "shortName": "示例简称 12",
        "creditCode": "91300000DEMO000012",
        "enterpriseType": "有限责任公司（DEMO）",
        "legalPerson": "示例法定代表人 12",
        "registeredCapital": "220.00（示例）",
        "establishDate": "2017-01-01（示例）",
        "enterpriseScale": "中型（示例）",
        "industry": "示例行业 4（DEMO）",
        "website": "https://example.invalid/supplier-12",
        "registerAddress": "示例注册地址 12（DEMO）",
        "businessAddress": "示例经营地址 12（DEMO）",
        "intro": "示例企业简介 12（DEMO）：仅用于本地静态原型展示，不代表真实企业信息。",
        "source": "manual",
        "archiveStatus": "1",
        "admissionStatus": "rejected",
        "cooperationStatus": "exited",
        "categoryLabel": "示例分类 3（DEMO）",
        "gradeLabel": "示例等级（DEMO）",
        "riskLevelLabel": "低风险（示例）",
        "keySupplier": "否（DEMO）",
        "strategicSupplier": "否（DEMO）",
        "erpCode": "DEMO_ERP_12",
        "externalId": "DEMO_EXT_12",
        "remark": "示例备注（DEMO）",
        "creator": "示例创建者",
        "createdAt": "2026-12-12 09:00:00（示例）",
        "contacts": [],
        "bank": [],
        "invoice": [],
        "qualifications": [],
        "cooperations": [],
        "evaluations": [],
        "risks": [],
        "approvalHistory": []
      }
    }
  ],
  "form": {
    "enterpriseTypes": [
      {
        "value": "limited",
        "label": "有限责任公司（DEMO）"
      },
      {
        "value": "joint",
        "label": "股份有限公司（DEMO）"
      },
      {
        "value": "partnership",
        "label": "合伙企业（DEMO）"
      },
      {
        "value": "sole",
        "label": "个人独资企业（DEMO）"
      }
    ],
    "enterpriseScales": [
      {
        "value": "micro",
        "label": "微型（DEMO）"
      },
      {
        "value": "small",
        "label": "小型（DEMO）"
      },
      {
        "value": "medium",
        "label": "中型（DEMO）"
      },
      {
        "value": "large",
        "label": "大型（DEMO）"
      }
    ],
    "sourceOptions": [
      {
        "value": "manual",
        "label": "手工录入"
      }
    ]
  },
  "tagMaps": {
    "admissionMap": {
      "none": {
        "label": "未准入",
        "cls": "tag-neutral"
      },
      "pending": {
        "label": "准入中",
        "cls": "tag-info"
      },
      "admitted": {
        "label": "已准入",
        "cls": "tag-success"
      },
      "rejected": {
        "label": "已驳回",
        "cls": "tag-danger"
      }
    },
    "cooperationMap": {
      "normal": {
        "label": "正常合作",
        "cls": "tag-success"
      },
      "paused": {
        "label": "暂停合作",
        "cls": "tag-warning"
      },
      "exited": {
        "label": "已退出",
        "cls": "tag-danger"
      }
    },
    "sourceMap": {
      "manual": {
        "label": "手工录入",
        "cls": "tag-neutral"
      }
    },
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
    "yesNoMap": {
      "1": {
        "label": "是",
        "cls": "tag-info"
      },
      "0": {
        "label": "否",
        "cls": "tag-neutral"
      }
    },
    "qualTypeMap": {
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
    "qualAuditMap": {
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
    },
    "coopDetailMap": {
      "normal": {
        "label": "正常合作",
        "cls": "tag-success"
      },
      "paused": {
        "label": "暂停合作",
        "cls": "tag-warning"
      },
      "exited": {
        "label": "已退出",
        "cls": "tag-danger"
      }
    },
    "normalMap": {
      "0": {
        "label": "正常",
        "cls": "tag-success"
      },
      "1": {
        "label": "停用",
        "cls": "tag-neutral"
      }
    },
    "archiveMap": {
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
  "detailTagMaps": {
    "archiveMap": {
      "0": {
        "label": "正常",
        "cls": "tag-success"
      },
      "1": {
        "label": "停用",
        "cls": "tag-neutral"
      }
    },
    "admissionMap": {
      "none": {
        "label": "未准入",
        "cls": "tag-neutral"
      },
      "pending": {
        "label": "准入中",
        "cls": "tag-info"
      },
      "admitted": {
        "label": "已准入",
        "cls": "tag-success"
      },
      "rejected": {
        "label": "已驳回",
        "cls": "tag-danger"
      }
    },
    "cooperationMap": {
      "normal": {
        "label": "正常合作",
        "cls": "tag-success"
      },
      "paused": {
        "label": "暂停合作",
        "cls": "tag-warning"
      },
      "exited": {
        "label": "已退出",
        "cls": "tag-danger"
      }
    },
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
    "yesNoMap": {
      "1": {
        "label": "是",
        "cls": "tag-info"
      },
      "0": {
        "label": "否",
        "cls": "tag-neutral"
      }
    },
    "normalMap": {
      "0": {
        "label": "正常",
        "cls": "tag-success"
      },
      "1": {
        "label": "停用",
        "cls": "tag-neutral"
      }
    },
    "qualTypeMap": {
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
    "qualAuditMap": {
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
    },
    "coopDetailMap": {
      "normal": {
        "label": "正常合作",
        "cls": "tag-success"
      },
      "paused": {
        "label": "暂停合作",
        "cls": "tag-warning"
      },
      "exited": {
        "label": "已退出",
        "cls": "tag-danger"
      }
    }
  },
  "detail": {
    "kind": "drawer",
    "drawerId": "supplier-drawer",
    "title": "供应商详情"
  },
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
  global.SRM_R5_BATCH4_DEMO['supplier-profile'] = DEMO;
})(window);
