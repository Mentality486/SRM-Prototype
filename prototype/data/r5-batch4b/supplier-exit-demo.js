/* ==========================================================================
   MING SRM · R5 Batch 4B demo data · supplier-exit (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH4B_DEMO['supplier-exit'].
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
    "approvalStatus": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "draft",
        "label": "草稿"
      },
      {
        "value": "pending",
        "label": "审批中"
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
      "applyNo": "DEMO_EX_0001",
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "exitType": "active",
      "exitTypeLabel": "主动退出",
      "exitReason": "示例退出原因 01（DEMO）",
      "applicant": "示例申请人 01",
      "applyTime": "2026-12-11 11:52:14（示例）",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "exitTime": "2026-12-20 10:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 2,
      "applyNo": "DEMO_EX_0002",
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "exitType": "active",
      "exitTypeLabel": "主动退出",
      "exitReason": "示例退出原因 02（DEMO）",
      "applicant": "示例申请人 02",
      "applyTime": "2026-12-12 11:52:14（示例）",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "exitTime": "2026-12-20 10:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 3,
      "applyNo": "DEMO_EX_0003",
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "exitType": "active",
      "exitTypeLabel": "主动退出",
      "exitReason": "示例退出原因 03（DEMO）",
      "applicant": "示例申请人 03",
      "applyTime": "2026-12-13 11:52:14（示例）",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "exitTime": "2026-12-20 10:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 4,
      "applyNo": "DEMO_EX_0004",
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "exitType": "active",
      "exitTypeLabel": "主动退出",
      "exitReason": "示例退出原因 04（DEMO）",
      "applicant": "示例申请人 04",
      "applyTime": "2026-12-14 11:52:14（示例）",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "exitTime": "2026-12-20 10:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 5,
      "applyNo": "DEMO_EX_0005",
      "supplierId": "s5",
      "supplierLabel": "示例供应商 05",
      "exitType": "active",
      "exitTypeLabel": "主动退出",
      "exitReason": "示例退出原因 05（DEMO）",
      "applicant": "示例申请人 05",
      "applyTime": "2026-12-15 11:52:14（示例）",
      "approvalStatus": "pending",
      "approvalStatusLabel": "审批中",
      "exitTime": "-",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 6,
      "applyNo": "DEMO_EX_0006",
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "exitType": "active",
      "exitTypeLabel": "主动退出",
      "exitReason": "示例退出原因 06（DEMO）",
      "applicant": "示例申请人 06",
      "applyTime": "2026-12-16 11:52:14（示例）",
      "approvalStatus": "pending",
      "approvalStatusLabel": "审批中",
      "exitTime": "-",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 7,
      "applyNo": "DEMO_EX_0007",
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "exitType": "active",
      "exitTypeLabel": "主动退出",
      "exitReason": "示例退出原因 07（DEMO）",
      "applicant": "示例申请人 07",
      "applyTime": "2026-12-17 11:52:14（示例）",
      "approvalStatus": "pending",
      "approvalStatusLabel": "审批中",
      "exitTime": "-",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 8,
      "applyNo": "DEMO_EX_0008",
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "exitType": "active",
      "exitTypeLabel": "主动退出",
      "exitReason": "示例退出原因 08（DEMO）",
      "applicant": "示例申请人 08",
      "applyTime": "2026-12-10 11:52:14（示例）",
      "approvalStatus": "draft",
      "approvalStatusLabel": "草稿",
      "exitTime": "-",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 9,
      "applyNo": "DEMO_EX_0009",
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "exitType": "active",
      "exitTypeLabel": "主动退出",
      "exitReason": "示例退出原因 09（DEMO）",
      "applicant": "示例申请人 09",
      "applyTime": "2026-12-11 11:52:14（示例）",
      "approvalStatus": "draft",
      "approvalStatusLabel": "草稿",
      "exitTime": "-",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 10,
      "applyNo": "DEMO_EX_0010",
      "supplierId": "s5",
      "supplierLabel": "示例供应商 05",
      "exitType": "active",
      "exitTypeLabel": "主动退出",
      "exitReason": "示例退出原因 10（DEMO）",
      "applicant": "示例申请人 10",
      "applyTime": "2026-12-12 11:52:14（示例）",
      "approvalStatus": "rejected",
      "approvalStatusLabel": "已驳回",
      "exitTime": "-",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 11,
      "applyNo": "DEMO_EX_0011",
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "exitType": "active",
      "exitTypeLabel": "主动退出",
      "exitReason": "示例退出原因 11（DEMO）",
      "applicant": "示例申请人 11",
      "applyTime": "2026-12-13 11:52:14（示例）",
      "approvalStatus": "rejected",
      "approvalStatusLabel": "已驳回",
      "exitTime": "-",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 12,
      "applyNo": "DEMO_EX_0012",
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "exitType": "active",
      "exitTypeLabel": "主动退出",
      "exitReason": "示例退出原因 12（DEMO）",
      "applicant": "示例申请人 12",
      "applyTime": "2026-12-14 11:52:14（示例）",
      "approvalStatus": "withdrawn",
      "approvalStatusLabel": "已撤回",
      "exitTime": "-",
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
    "exitTypes": [
      {
        "value": "active",
        "label": "主动退出"
      }
    ]
  },
  "tagMaps": {
    "approvalMap": {
      "draft": {
        "label": "草稿",
        "cls": "tag-neutral"
      },
      "pending": {
        "label": "审批中",
        "cls": "tag-info"
      },
      "approved": {
        "label": "已通过",
        "cls": "tag-success"
      },
      "rejected": {
        "label": "已驳回",
        "cls": "tag-danger"
      },
      "withdrawn": {
        "label": "已撤回",
        "cls": "tag-neutral"
      }
    },
    "exitTypeMap": {
      "active": {
        "label": "主动退出",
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
  global.SRM_R5_BATCH4B_DEMO['supplier-exit'] = DEMO;
})(window);
