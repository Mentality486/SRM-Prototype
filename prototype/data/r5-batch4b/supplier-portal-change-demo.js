/* ==========================================================================
   MING SRM · R5 Batch 4B demo data · supplier-portal-change (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH4B_DEMO['supplier-portal-change'].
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
    "changeTypes": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "profile",
        "label": "企业资料"
      },
      {
        "value": "contact",
        "label": "联系人"
      },
      {
        "value": "bank",
        "label": "银行账户"
      },
      {
        "value": "invoice",
        "label": "开票信息"
      }
    ],
    "status": [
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
        "label": "已通过"
      },
      {
        "value": "rejected",
        "label": "已驳回"
      },
      {
        "value": "withdrawn",
        "label": "已撤回"
      }
    ]
  },
  "rows": [
    {
      "id": 1,
      "applyNo": "DEMO_PC_0001",
      "supplierId": "DEMO_SUP_01",
      "changeType": "profile",
      "changeTypeLabel": "企业资料",
      "actionLabel": "新增",
      "bizId": "DEMO_BIZ_001",
      "reason": "示例变更原因 01（DEMO）",
      "status": "pending",
      "statusLabel": "待审核",
      "submittedAt": "2026-12-11 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 2,
      "applyNo": "DEMO_PC_0002",
      "supplierId": "DEMO_SUP_02",
      "changeType": "contact",
      "changeTypeLabel": "联系人",
      "actionLabel": "修改",
      "bizId": "DEMO_BIZ_002",
      "reason": "示例变更原因 02（DEMO）",
      "status": "pending",
      "statusLabel": "待审核",
      "submittedAt": "2026-12-12 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 3,
      "applyNo": "DEMO_PC_0003",
      "supplierId": "DEMO_SUP_03",
      "changeType": "bank",
      "changeTypeLabel": "银行账户",
      "actionLabel": "删除",
      "bizId": "DEMO_BIZ_003",
      "reason": "示例变更原因 03（DEMO）",
      "status": "pending",
      "statusLabel": "待审核",
      "submittedAt": "2026-12-13 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 4,
      "applyNo": "DEMO_PC_0004",
      "supplierId": "DEMO_SUP_04",
      "changeType": "invoice",
      "changeTypeLabel": "开票信息",
      "actionLabel": "新增",
      "bizId": "DEMO_BIZ_004",
      "reason": "示例变更原因 04（DEMO）",
      "status": "approved",
      "statusLabel": "已通过",
      "submittedAt": "2026-12-14 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 5,
      "applyNo": "DEMO_PC_0005",
      "supplierId": "DEMO_SUP_05",
      "changeType": "profile",
      "changeTypeLabel": "企业资料",
      "actionLabel": "修改",
      "bizId": "DEMO_BIZ_005",
      "reason": "示例变更原因 05（DEMO）",
      "status": "approved",
      "statusLabel": "已通过",
      "submittedAt": "2026-12-15 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 6,
      "applyNo": "DEMO_PC_0006",
      "supplierId": "DEMO_SUP_01",
      "changeType": "contact",
      "changeTypeLabel": "联系人",
      "actionLabel": "删除",
      "bizId": "DEMO_BIZ_006",
      "reason": "示例变更原因 06（DEMO）",
      "status": "approved",
      "statusLabel": "已通过",
      "submittedAt": "2026-12-16 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 7,
      "applyNo": "DEMO_PC_0007",
      "supplierId": "DEMO_SUP_02",
      "changeType": "bank",
      "changeTypeLabel": "银行账户",
      "actionLabel": "新增",
      "bizId": "DEMO_BIZ_007",
      "reason": "示例变更原因 07（DEMO）",
      "status": "approved",
      "statusLabel": "已通过",
      "submittedAt": "2026-12-17 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 8,
      "applyNo": "DEMO_PC_0008",
      "supplierId": "DEMO_SUP_03",
      "changeType": "invoice",
      "changeTypeLabel": "开票信息",
      "actionLabel": "修改",
      "bizId": "DEMO_BIZ_008",
      "reason": "示例变更原因 08（DEMO）",
      "status": "rejected",
      "statusLabel": "已驳回",
      "submittedAt": "2026-12-18 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 9,
      "applyNo": "DEMO_PC_0009",
      "supplierId": "DEMO_SUP_04",
      "changeType": "profile",
      "changeTypeLabel": "企业资料",
      "actionLabel": "删除",
      "bizId": "DEMO_BIZ_009",
      "reason": "示例变更原因 09（DEMO）",
      "status": "rejected",
      "statusLabel": "已驳回",
      "submittedAt": "2026-12-10 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 10,
      "applyNo": "DEMO_PC_0010",
      "supplierId": "DEMO_SUP_05",
      "changeType": "contact",
      "changeTypeLabel": "联系人",
      "actionLabel": "新增",
      "bizId": "DEMO_BIZ_010",
      "reason": "示例变更原因 10（DEMO）",
      "status": "rejected",
      "statusLabel": "已驳回",
      "submittedAt": "2026-12-11 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 11,
      "applyNo": "DEMO_PC_0011",
      "supplierId": "DEMO_SUP_01",
      "changeType": "bank",
      "changeTypeLabel": "银行账户",
      "actionLabel": "修改",
      "bizId": "DEMO_BIZ_011",
      "reason": "示例变更原因 11（DEMO）",
      "status": "withdrawn",
      "statusLabel": "已撤回",
      "submittedAt": "2026-12-12 09:00:00（示例）",
      "demo": true
    },
    {
      "id": 12,
      "applyNo": "DEMO_PC_0012",
      "supplierId": "DEMO_SUP_02",
      "changeType": "invoice",
      "changeTypeLabel": "开票信息",
      "actionLabel": "删除",
      "bizId": "DEMO_BIZ_012",
      "reason": "示例变更原因 12（DEMO）",
      "status": "withdrawn",
      "statusLabel": "已撤回",
      "submittedAt": "2026-12-13 09:00:00（示例）",
      "demo": true
    }
  ],
  "form": {},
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
  global.SRM_R5_BATCH4B_DEMO['supplier-portal-change'] = DEMO;
})(window);
