/* ==========================================================================
   MING SRM · R5 Batch 5A demo data · sourcing-project (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH5_DEMO['sourcing-project'].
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
    "projectStatus": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "draft",
        "label": "草稿"
      },
      {
        "value": "approving",
        "label": "审批中"
      },
      {
        "value": "published",
        "label": "已发布"
      },
      {
        "value": "quoting",
        "label": "报价中"
      },
      {
        "value": "closedQuote",
        "label": "已截止"
      },
      {
        "value": "review",
        "label": "评审中"
      },
      {
        "value": "awarded",
        "label": "已定标"
      },
      {
        "value": "closed",
        "label": "已关闭"
      },
      {
        "value": "cancelled",
        "label": "已取消"
      }
    ],
    "sourcingMode": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "open",
        "label": "公开询价"
      },
      {
        "value": "targeted",
        "label": "定向询价"
      },
      {
        "value": "negotiation",
        "label": "竞争性谈判"
      },
      {
        "value": "bidding",
        "label": "竞价采购"
      },
      {
        "value": "tender",
        "label": "招标采购"
      },
      {
        "value": "single",
        "label": "单一来源"
      }
    ]
  },
  "rows": [
    {
      "id": 1,
      "projectNo": "DEMO_SP_0001",
      "projectName": "示例寻源项目 01",
      "sourcingMode": "open",
      "sourcingModeLabel": "公开询价",
      "owner": "示例负责人 A",
      "projectStatus": "draft",
      "projectStatusLabel": "草稿",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "quoteDeadline": "-",
      "blind": "0",
      "blindLabel": "否",
      "sealed": "0",
      "sealedLabel": "否",
      "submitTime": "2026-12-20 10:00:00（示例）",
      "creator": "示例创建人",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "baseCurrency": "CNY",
      "planStart": "2026-12-25",
      "budgetAmount": "500,000.00",
      "description": "示例项目说明（DEMO）",
      "currentNode": "审批通过",
      "approver": "示例审批人",
      "approveTime": "2026-12-20 11:00:00（示例）",
      "approvalOpinion": "示例审批意见（DEMO）",
      "validAlloc": 100,
      "awarded": 40,
      "released": 0,
      "validLines": 2,
      "demands": [
        {
          "reqNo": "DEMO_PR_0001",
          "lineNo": 1,
          "materialName": "示例物料 01",
          "spec": "规格示例 A",
          "prQty": 100,
          "alloc": 60,
          "lotTotal": 60,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 40,
          "globalRemain": 40
        },
        {
          "reqNo": "DEMO_PR_0001",
          "lineNo": 2,
          "materialName": "示例物料 02",
          "spec": "规格示例 B",
          "prQty": 50,
          "alloc": 40,
          "lotTotal": 40,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 0,
          "globalRemain": 10
        }
      ],
      "demo": true
    },
    {
      "id": 2,
      "projectNo": "DEMO_SP_0002",
      "projectName": "示例寻源项目 02",
      "sourcingMode": "targeted",
      "sourcingModeLabel": "定向询价",
      "owner": "示例负责人 B",
      "projectStatus": "approving",
      "projectStatusLabel": "审批中",
      "approvalStatus": "approving",
      "approvalStatusLabel": "approving",
      "quoteDeadline": "2027-01-15",
      "blind": "0",
      "blindLabel": "否",
      "sealed": "0",
      "sealedLabel": "否",
      "submitTime": "2026-12-20 10:00:00（示例）",
      "creator": "示例创建人",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "baseCurrency": "CNY",
      "planStart": "2026-12-25",
      "budgetAmount": "280,000.00",
      "description": "示例项目说明（DEMO）",
      "currentNode": "采购负责人审批",
      "approver": "示例审批人",
      "approveTime": "-",
      "approvalOpinion": "-",
      "validAlloc": 100,
      "awarded": 40,
      "released": 0,
      "validLines": 1,
      "demands": [
        {
          "reqNo": "DEMO_PR_0002",
          "lineNo": 1,
          "materialName": "示例物料 02",
          "spec": "规格示例 A",
          "prQty": 100,
          "alloc": 60,
          "lotTotal": 60,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 40,
          "globalRemain": 40
        }
      ],
      "demo": true
    },
    {
      "id": 3,
      "projectNo": "DEMO_SP_0003",
      "projectName": "示例寻源项目 03",
      "sourcingMode": "negotiation",
      "sourcingModeLabel": "竞争性谈判",
      "owner": "示例负责人 A",
      "projectStatus": "published",
      "projectStatusLabel": "已发布",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "quoteDeadline": "2027-01-15",
      "blind": "0",
      "blindLabel": "否",
      "sealed": "0",
      "sealedLabel": "否",
      "submitTime": "2026-12-20 10:00:00（示例）",
      "creator": "示例创建人",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "baseCurrency": "CNY",
      "planStart": "2026-12-25",
      "budgetAmount": "500,000.00",
      "description": "示例项目说明（DEMO）",
      "currentNode": "审批通过",
      "approver": "示例审批人",
      "approveTime": "2026-12-20 11:00:00（示例）",
      "approvalOpinion": "示例审批意见（DEMO）",
      "validAlloc": 100,
      "awarded": 40,
      "released": 0,
      "validLines": 1,
      "demands": [
        {
          "reqNo": "DEMO_PR_0003",
          "lineNo": 1,
          "materialName": "示例物料 03",
          "spec": "规格示例 A",
          "prQty": 100,
          "alloc": 60,
          "lotTotal": 60,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 40,
          "globalRemain": 40
        }
      ],
      "demo": true
    },
    {
      "id": 4,
      "projectNo": "DEMO_SP_0004",
      "projectName": "示例寻源项目 04",
      "sourcingMode": "bidding",
      "sourcingModeLabel": "竞价采购",
      "owner": "示例负责人 B",
      "projectStatus": "quoting",
      "projectStatusLabel": "报价中",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "quoteDeadline": "2027-01-15",
      "blind": "0",
      "blindLabel": "否",
      "sealed": "1",
      "sealedLabel": "是",
      "submitTime": "2026-12-20 10:00:00（示例）",
      "creator": "示例创建人",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "baseCurrency": "CNY",
      "planStart": "2026-12-25",
      "budgetAmount": "280,000.00",
      "description": "示例项目说明（DEMO）",
      "currentNode": "审批通过",
      "approver": "示例审批人",
      "approveTime": "2026-12-20 11:00:00（示例）",
      "approvalOpinion": "示例审批意见（DEMO）",
      "validAlloc": 100,
      "awarded": 40,
      "released": 0,
      "validLines": 1,
      "demands": [
        {
          "reqNo": "DEMO_PR_0004",
          "lineNo": 1,
          "materialName": "示例物料 04",
          "spec": "规格示例 A",
          "prQty": 100,
          "alloc": 60,
          "lotTotal": 60,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 40,
          "globalRemain": 40
        }
      ],
      "demo": true
    },
    {
      "id": 5,
      "projectNo": "DEMO_SP_0005",
      "projectName": "示例寻源项目 05",
      "sourcingMode": "tender",
      "sourcingModeLabel": "招标采购",
      "owner": "示例负责人 A",
      "projectStatus": "closedQuote",
      "projectStatusLabel": "已截止",
      "approvalStatus": "notSubmitted",
      "approvalStatusLabel": "未提交",
      "quoteDeadline": "2027-01-15",
      "blind": "0",
      "blindLabel": "否",
      "sealed": "0",
      "sealedLabel": "否",
      "submitTime": "-",
      "creator": "示例创建人",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "baseCurrency": "CNY",
      "planStart": "2026-12-25",
      "budgetAmount": "500,000.00",
      "description": "示例项目说明（DEMO）",
      "currentNode": "-",
      "approver": "-",
      "approveTime": "-",
      "approvalOpinion": "-",
      "validAlloc": 100,
      "awarded": 40,
      "released": 0,
      "validLines": 2,
      "demands": [
        {
          "reqNo": "DEMO_PR_0005",
          "lineNo": 1,
          "materialName": "示例物料 05",
          "spec": "规格示例 A",
          "prQty": 100,
          "alloc": 60,
          "lotTotal": 60,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 40,
          "globalRemain": 40
        },
        {
          "reqNo": "DEMO_PR_0005",
          "lineNo": 2,
          "materialName": "示例物料 02",
          "spec": "规格示例 B",
          "prQty": 50,
          "alloc": 40,
          "lotTotal": 40,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 0,
          "globalRemain": 10
        }
      ],
      "demo": true
    },
    {
      "id": 6,
      "projectNo": "DEMO_SP_0006",
      "projectName": "示例寻源项目 06",
      "sourcingMode": "single",
      "sourcingModeLabel": "单一来源",
      "owner": "示例负责人 B",
      "projectStatus": "review",
      "projectStatusLabel": "评审中",
      "approvalStatus": "approving",
      "approvalStatusLabel": "approving",
      "quoteDeadline": "2027-01-15",
      "blind": "1",
      "blindLabel": "是",
      "sealed": "0",
      "sealedLabel": "否",
      "submitTime": "2026-12-20 10:00:00（示例）",
      "creator": "示例创建人",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "baseCurrency": "CNY",
      "planStart": "2026-12-25",
      "budgetAmount": "280,000.00",
      "description": "示例项目说明（DEMO）",
      "currentNode": "采购负责人审批",
      "approver": "示例审批人",
      "approveTime": "-",
      "approvalOpinion": "-",
      "validAlloc": 100,
      "awarded": 40,
      "released": 0,
      "validLines": 1,
      "demands": [
        {
          "reqNo": "DEMO_PR_0006",
          "lineNo": 1,
          "materialName": "示例物料 06",
          "spec": "规格示例 A",
          "prQty": 100,
          "alloc": 60,
          "lotTotal": 60,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 40,
          "globalRemain": 40
        }
      ],
      "demo": true
    },
    {
      "id": 7,
      "projectNo": "DEMO_SP_0007",
      "projectName": "示例寻源项目 07",
      "sourcingMode": "open",
      "sourcingModeLabel": "公开询价",
      "owner": "示例负责人 A",
      "projectStatus": "review",
      "projectStatusLabel": "评审中",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "quoteDeadline": "2027-01-15",
      "blind": "0",
      "blindLabel": "否",
      "sealed": "1",
      "sealedLabel": "是",
      "submitTime": "2026-12-20 10:00:00（示例）",
      "creator": "示例创建人",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "baseCurrency": "CNY",
      "planStart": "2026-12-25",
      "budgetAmount": "500,000.00",
      "description": "示例项目说明（DEMO）",
      "currentNode": "审批通过",
      "approver": "示例审批人",
      "approveTime": "2026-12-20 11:00:00（示例）",
      "approvalOpinion": "示例审批意见（DEMO）",
      "validAlloc": 100,
      "awarded": 40,
      "released": 0,
      "validLines": 1,
      "demands": [
        {
          "reqNo": "DEMO_PR_0007",
          "lineNo": 1,
          "materialName": "示例物料 07",
          "spec": "规格示例 A",
          "prQty": 100,
          "alloc": 60,
          "lotTotal": 60,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 40,
          "globalRemain": 40
        }
      ],
      "demo": true
    },
    {
      "id": 8,
      "projectNo": "DEMO_SP_0008",
      "projectName": "示例寻源项目 08",
      "sourcingMode": "targeted",
      "sourcingModeLabel": "定向询价",
      "owner": "示例负责人 B",
      "projectStatus": "awarded",
      "projectStatusLabel": "已定标",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "quoteDeadline": "2027-01-15",
      "blind": "0",
      "blindLabel": "否",
      "sealed": "0",
      "sealedLabel": "否",
      "submitTime": "2026-12-20 10:00:00（示例）",
      "creator": "示例创建人",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "baseCurrency": "CNY",
      "planStart": "2026-12-25",
      "budgetAmount": "280,000.00",
      "description": "示例项目说明（DEMO）",
      "currentNode": "审批通过",
      "approver": "示例审批人",
      "approveTime": "2026-12-20 11:00:00（示例）",
      "approvalOpinion": "示例审批意见（DEMO）",
      "validAlloc": 100,
      "awarded": 40,
      "released": 0,
      "validLines": 1,
      "demands": [
        {
          "reqNo": "DEMO_PR_0008",
          "lineNo": 1,
          "materialName": "示例物料 08",
          "spec": "规格示例 A",
          "prQty": 100,
          "alloc": 60,
          "lotTotal": 60,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 40,
          "globalRemain": 40
        }
      ],
      "demo": true
    },
    {
      "id": 9,
      "projectNo": "DEMO_SP_0009",
      "projectName": "示例寻源项目 09",
      "sourcingMode": "negotiation",
      "sourcingModeLabel": "竞争性谈判",
      "owner": "示例负责人 A",
      "projectStatus": "closed",
      "projectStatusLabel": "已关闭",
      "approvalStatus": "withdrawn",
      "approvalStatusLabel": "已撤回",
      "quoteDeadline": "-",
      "blind": "0",
      "blindLabel": "否",
      "sealed": "0",
      "sealedLabel": "否",
      "submitTime": "2026-12-20 10:00:00（示例）",
      "creator": "示例创建人",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "baseCurrency": "CNY",
      "planStart": "2026-12-25",
      "budgetAmount": "500,000.00",
      "description": "示例项目说明（DEMO）",
      "currentNode": "审批通过",
      "approver": "示例审批人",
      "approveTime": "-",
      "approvalOpinion": "-",
      "validAlloc": 100,
      "awarded": 40,
      "released": 0,
      "validLines": 2,
      "demands": [
        {
          "reqNo": "DEMO_PR_0009",
          "lineNo": 1,
          "materialName": "示例物料 09",
          "spec": "规格示例 A",
          "prQty": 100,
          "alloc": 60,
          "lotTotal": 60,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 40,
          "globalRemain": 40
        },
        {
          "reqNo": "DEMO_PR_0009",
          "lineNo": 2,
          "materialName": "示例物料 02",
          "spec": "规格示例 B",
          "prQty": 50,
          "alloc": 40,
          "lotTotal": 40,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 0,
          "globalRemain": 10
        }
      ],
      "demo": true
    },
    {
      "id": 10,
      "projectNo": "DEMO_SP_0010",
      "projectName": "示例寻源项目 10",
      "sourcingMode": "bidding",
      "sourcingModeLabel": "竞价采购",
      "owner": "示例负责人 B",
      "projectStatus": "cancelled",
      "projectStatusLabel": "已取消",
      "approvalStatus": "rejected",
      "approvalStatusLabel": "已驳回",
      "quoteDeadline": "-",
      "blind": "0",
      "blindLabel": "否",
      "sealed": "1",
      "sealedLabel": "是",
      "submitTime": "2026-12-20 10:00:00（示例）",
      "creator": "示例创建人",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "baseCurrency": "CNY",
      "planStart": "2026-12-25",
      "budgetAmount": "280,000.00",
      "description": "示例项目说明（DEMO）",
      "currentNode": "审批通过",
      "approver": "示例审批人",
      "approveTime": "2026-12-20 11:00:00（示例）",
      "approvalOpinion": "示例审批意见（DEMO）",
      "validAlloc": 100,
      "awarded": 40,
      "released": 0,
      "validLines": 1,
      "demands": [
        {
          "reqNo": "DEMO_PR_0010",
          "lineNo": 1,
          "materialName": "示例物料 10",
          "spec": "规格示例 A",
          "prQty": 100,
          "alloc": 60,
          "lotTotal": 60,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 40,
          "globalRemain": 40
        }
      ],
      "demo": true
    },
    {
      "id": 11,
      "projectNo": "DEMO_SP_0011",
      "projectName": "示例寻源项目 11",
      "sourcingMode": "tender",
      "sourcingModeLabel": "招标采购",
      "owner": "示例负责人 A",
      "projectStatus": "cancelled",
      "projectStatusLabel": "已取消",
      "approvalStatus": "withdrawn",
      "approvalStatusLabel": "已撤回",
      "quoteDeadline": "-",
      "blind": "0",
      "blindLabel": "否",
      "sealed": "0",
      "sealedLabel": "否",
      "submitTime": "2026-12-20 10:00:00（示例）",
      "creator": "示例创建人",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "baseCurrency": "CNY",
      "planStart": "2026-12-25",
      "budgetAmount": "500,000.00",
      "description": "示例项目说明（DEMO）",
      "currentNode": "审批通过",
      "approver": "示例审批人",
      "approveTime": "-",
      "approvalOpinion": "-",
      "validAlloc": 100,
      "awarded": 40,
      "released": 0,
      "validLines": 1,
      "demands": [
        {
          "reqNo": "DEMO_PR_0011",
          "lineNo": 1,
          "materialName": "示例物料 11",
          "spec": "规格示例 A",
          "prQty": 100,
          "alloc": 60,
          "lotTotal": 60,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 40,
          "globalRemain": 40
        }
      ],
      "demo": true
    },
    {
      "id": 12,
      "projectNo": "DEMO_SP_0012",
      "projectName": "示例寻源项目 12",
      "sourcingMode": "single",
      "sourcingModeLabel": "单一来源",
      "owner": "示例负责人 B",
      "projectStatus": "draft",
      "projectStatusLabel": "草稿",
      "approvalStatus": "notSubmitted",
      "approvalStatusLabel": "未提交",
      "quoteDeadline": "-",
      "blind": "1",
      "blindLabel": "是",
      "sealed": "0",
      "sealedLabel": "否",
      "submitTime": "-",
      "creator": "示例创建人",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "baseCurrency": "CNY",
      "planStart": "2026-12-25",
      "budgetAmount": "280,000.00",
      "description": "示例项目说明（DEMO）",
      "currentNode": "-",
      "approver": "-",
      "approveTime": "-",
      "approvalOpinion": "-",
      "validAlloc": 100,
      "awarded": 40,
      "released": 0,
      "validLines": 1,
      "demands": [
        {
          "reqNo": "DEMO_PR_0012",
          "lineNo": 1,
          "materialName": "示例物料 12",
          "spec": "规格示例 A",
          "prQty": 100,
          "alloc": 60,
          "lotTotal": 60,
          "splitStatus": "balanced",
          "splitStatusLabel": "已平衡",
          "awarded": 40,
          "globalRemain": 40
        }
      ],
      "demo": true
    }
  ],
  "form": {
    "modes": [
      {
        "value": "open",
        "label": "公开询价"
      },
      {
        "value": "targeted",
        "label": "定向询价"
      },
      {
        "value": "negotiation",
        "label": "竞争性谈判"
      },
      {
        "value": "bidding",
        "label": "竞价采购"
      },
      {
        "value": "tender",
        "label": "招标采购"
      },
      {
        "value": "single",
        "label": "单一来源"
      }
    ],
    "owners": [
      {
        "value": "oA",
        "label": "示例负责人 A"
      },
      {
        "value": "oB",
        "label": "示例负责人 B"
      },
      {
        "value": "oC",
        "label": "示例负责人 C"
      }
    ],
    "orgs": [
      {
        "value": "orgA",
        "label": "示例组织 A"
      },
      {
        "value": "orgB",
        "label": "示例组织 B"
      }
    ],
    "factories": [
      {
        "value": "f1",
        "label": "示例工厂 A"
      },
      {
        "value": "f2",
        "label": "示例工厂 B"
      }
    ],
    "groups": [
      {
        "value": "gA",
        "label": "示例采购组 A"
      },
      {
        "value": "gB",
        "label": "示例采购组 B"
      }
    ],
    "categories": [
      {
        "value": "raw",
        "label": "原材料"
      },
      {
        "value": "electronic",
        "label": "电子元器件"
      },
      {
        "value": "equipment",
        "label": "生产设备"
      },
      {
        "value": "asset",
        "label": "设备资产"
      },
      {
        "value": "hardware",
        "label": "五金结构件"
      },
      {
        "value": "service",
        "label": "服务"
      },
      {
        "value": "packaging",
        "label": "包装材料"
      },
      {
        "value": "engineering",
        "label": "工程"
      }
    ],
    "sampleDemand": {
      "reqNo": "DEMO_PR_0001",
      "lineNo": 1,
      "materialName": "示例物料 01",
      "spec": "规格示例 A",
      "reqQty": 100,
      "available": 100
    }
  },
  "detail": {
    "kind": "drawer",
    "drawerId": "sourcing-drawer",
    "title": "项目详情"
  },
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

  global.SRM_R5_BATCH5_DEMO = global.SRM_R5_BATCH5_DEMO || {};
  global.SRM_R5_BATCH5_DEMO['sourcing-project'] = DEMO;
})(window);
