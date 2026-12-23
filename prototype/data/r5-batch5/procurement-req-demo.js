/* ==========================================================================
   MING SRM · R5 Batch 5A demo data · procurement-req (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH5_DEMO['procurement-req'].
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
    "reqTypes": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "normal",
        "label": "常规"
      },
      {
        "value": "urgent",
        "label": "紧急"
      },
      {
        "value": "project",
        "label": "项目"
      },
      {
        "value": "spare",
        "label": "备件"
      },
      {
        "value": "service",
        "label": "服务"
      }
    ],
    "approvalStatus": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "notSubmitted",
        "label": "未提交"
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
    ],
    "bizStatus": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "draft",
        "label": "草稿"
      },
      {
        "value": "toSource",
        "label": "待寻源"
      },
      {
        "value": "sourcing",
        "label": "寻源中"
      },
      {
        "value": "partialAwarded",
        "label": "已部分定标"
      },
      {
        "value": "awarded",
        "label": "已全部定标"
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
    "changeStatus": []
  },
  "rows": [
    {
      "id": 1,
      "reqNo": "DEMO_PR_0001",
      "reqTitle": "示例需求 01",
      "reqType": "normal",
      "reqTypeLabel": "常规",
      "deptLabel": "示例部门 A",
      "applicant": "示例申请人 01",
      "reqDate": "2026-12-17",
      "expectedDate": "2026-12-25",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "bizStatus": "toSource",
      "bizStatusLabel": "待寻源",
      "changeStatusLabel": "-",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "reqDesc": "示例需求说明（DEMO）",
      "currentNode": "审批通过",
      "submitTime": "2026-12-17 10:00:00（示例）",
      "approvalOpinion": "示例审批意见（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-17 11:00:00（示例）",
      "creator": "示例创建者",
      "lines": [
        {
          "lineNo": 1,
          "materialCode": "DEMO_MAT_01",
          "materialName": "示例物料 01",
          "spec": "规格示例 A",
          "reqQty": 100,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        },
        {
          "lineNo": 2,
          "materialCode": "DEMO_MAT_02",
          "materialName": "示例物料 02",
          "spec": "规格示例 A",
          "reqQty": 50,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        }
      ],
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 2,
      "reqNo": "DEMO_PR_0002",
      "reqTitle": "示例需求 02",
      "reqType": "normal",
      "reqTypeLabel": "常规",
      "deptLabel": "示例部门 B",
      "applicant": "示例申请人 02",
      "reqDate": "2026-12-17",
      "expectedDate": "2026-12-25",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "bizStatus": "toSource",
      "bizStatusLabel": "待寻源",
      "changeStatusLabel": "-",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "reqDesc": "示例需求说明（DEMO）",
      "currentNode": "审批通过",
      "submitTime": "2026-12-17 10:00:00（示例）",
      "approvalOpinion": "示例审批意见（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-17 11:00:00（示例）",
      "creator": "示例创建者",
      "lines": [
        {
          "lineNo": 1,
          "materialCode": "DEMO_MAT_02",
          "materialName": "示例物料 02",
          "spec": "规格示例 B",
          "reqQty": 50,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        }
      ],
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 3,
      "reqNo": "DEMO_PR_0003",
      "reqTitle": "示例需求 03",
      "reqType": "normal",
      "reqTypeLabel": "常规",
      "deptLabel": "示例部门 A",
      "applicant": "示例申请人 03",
      "reqDate": "2026-12-17",
      "expectedDate": "-",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "bizStatus": "toSource",
      "bizStatusLabel": "待寻源",
      "changeStatusLabel": "-",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "reqDesc": "示例需求说明（DEMO）",
      "currentNode": "审批通过",
      "submitTime": "2026-12-17 10:00:00（示例）",
      "approvalOpinion": "示例审批意见（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-17 11:00:00（示例）",
      "creator": "示例创建者",
      "lines": [
        {
          "lineNo": 1,
          "materialCode": "DEMO_MAT_03",
          "materialName": "示例物料 03",
          "spec": "规格示例 A",
          "reqQty": 100,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        }
      ],
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 4,
      "reqNo": "DEMO_PR_0004",
      "reqTitle": "示例需求 04",
      "reqType": "normal",
      "reqTypeLabel": "常规",
      "deptLabel": "示例部门 B",
      "applicant": "示例申请人 04",
      "reqDate": "2026-12-17",
      "expectedDate": "2026-12-25",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "bizStatus": "toSource",
      "bizStatusLabel": "待寻源",
      "changeStatusLabel": "-",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "reqDesc": "示例需求说明（DEMO）",
      "currentNode": "审批通过",
      "submitTime": "2026-12-17 10:00:00（示例）",
      "approvalOpinion": "示例审批意见（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-17 11:00:00（示例）",
      "creator": "示例创建者",
      "lines": [
        {
          "lineNo": 1,
          "materialCode": "DEMO_MAT_04",
          "materialName": "示例物料 04",
          "spec": "规格示例 B",
          "reqQty": 50,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        },
        {
          "lineNo": 2,
          "materialCode": "DEMO_MAT_05",
          "materialName": "示例物料 05",
          "spec": "规格示例 A",
          "reqQty": 50,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        }
      ],
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 5,
      "reqNo": "DEMO_PR_0005",
      "reqTitle": "示例需求 05",
      "reqType": "normal",
      "reqTypeLabel": "常规",
      "deptLabel": "示例部门 A",
      "applicant": "示例申请人 05",
      "reqDate": "2026-12-17",
      "expectedDate": "2026-12-25",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "bizStatus": "toSource",
      "bizStatusLabel": "待寻源",
      "changeStatusLabel": "-",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "reqDesc": "示例需求说明（DEMO）",
      "currentNode": "审批通过",
      "submitTime": "2026-12-17 10:00:00（示例）",
      "approvalOpinion": "示例审批意见（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-17 11:00:00（示例）",
      "creator": "示例创建者",
      "lines": [
        {
          "lineNo": 1,
          "materialCode": "DEMO_MAT_05",
          "materialName": "示例物料 05",
          "spec": "规格示例 A",
          "reqQty": 100,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        }
      ],
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 6,
      "reqNo": "DEMO_PR_0006",
      "reqTitle": "示例需求 06",
      "reqType": "normal",
      "reqTypeLabel": "常规",
      "deptLabel": "示例部门 B",
      "applicant": "示例申请人 06",
      "reqDate": "2026-12-17",
      "expectedDate": "-",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "bizStatus": "toSource",
      "bizStatusLabel": "待寻源",
      "changeStatusLabel": "-",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "reqDesc": "示例需求说明（DEMO）",
      "currentNode": "审批通过",
      "submitTime": "2026-12-17 10:00:00（示例）",
      "approvalOpinion": "示例审批意见（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-17 11:00:00（示例）",
      "creator": "示例创建者",
      "lines": [
        {
          "lineNo": 1,
          "materialCode": "DEMO_MAT_06",
          "materialName": "示例物料 06",
          "spec": "规格示例 B",
          "reqQty": 50,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        }
      ],
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 7,
      "reqNo": "DEMO_PR_0007",
      "reqTitle": "示例需求 07",
      "reqType": "urgent",
      "reqTypeLabel": "紧急",
      "deptLabel": "示例部门 A",
      "applicant": "示例申请人 07",
      "reqDate": "2026-12-18",
      "expectedDate": "2026-12-25",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "bizStatus": "sourcing",
      "bizStatusLabel": "寻源中",
      "changeStatusLabel": "-",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "reqDesc": "示例需求说明（DEMO）",
      "currentNode": "审批通过",
      "submitTime": "2026-12-17 10:00:00（示例）",
      "approvalOpinion": "示例审批意见（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-17 11:00:00（示例）",
      "creator": "示例创建者",
      "lines": [
        {
          "lineNo": 1,
          "materialCode": "DEMO_MAT_07",
          "materialName": "示例物料 07",
          "spec": "规格示例 A",
          "reqQty": 100,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        },
        {
          "lineNo": 2,
          "materialCode": "DEMO_MAT_08",
          "materialName": "示例物料 08",
          "spec": "规格示例 A",
          "reqQty": 50,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        }
      ],
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 8,
      "reqNo": "DEMO_PR_0008",
      "reqTitle": "示例需求 08",
      "reqType": "urgent",
      "reqTypeLabel": "紧急",
      "deptLabel": "示例部门 B",
      "applicant": "示例申请人 08",
      "reqDate": "2026-12-18",
      "expectedDate": "2026-12-25",
      "approvalStatus": "pending",
      "approvalStatusLabel": "审批中",
      "bizStatus": "sourcing",
      "bizStatusLabel": "寻源中",
      "changeStatusLabel": "-",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "reqDesc": "示例需求说明（DEMO）",
      "currentNode": "采购负责人审批",
      "submitTime": "2026-12-17 10:00:00（示例）",
      "approvalOpinion": "-",
      "approver": "示例审批人",
      "approveTime": "-",
      "creator": "示例创建者",
      "lines": [
        {
          "lineNo": 1,
          "materialCode": "DEMO_MAT_08",
          "materialName": "示例物料 08",
          "spec": "规格示例 B",
          "reqQty": 50,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        }
      ],
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 9,
      "reqNo": "DEMO_PR_0009",
      "reqTitle": "示例需求 09",
      "reqType": "project",
      "reqTypeLabel": "项目",
      "deptLabel": "示例部门 A",
      "applicant": "示例申请人 09",
      "reqDate": "2026-12-18",
      "expectedDate": "-",
      "approvalStatus": "pending",
      "approvalStatusLabel": "审批中",
      "bizStatus": "sourcing",
      "bizStatusLabel": "寻源中",
      "changeStatusLabel": "-",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "reqDesc": "示例需求说明（DEMO）",
      "currentNode": "采购负责人审批",
      "submitTime": "2026-12-17 10:00:00（示例）",
      "approvalOpinion": "-",
      "approver": "示例审批人",
      "approveTime": "-",
      "creator": "示例创建者",
      "lines": [
        {
          "lineNo": 1,
          "materialCode": "DEMO_MAT_09",
          "materialName": "示例物料 09",
          "spec": "规格示例 A",
          "reqQty": 100,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        }
      ],
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 10,
      "reqNo": "DEMO_PR_0010",
      "reqTitle": "示例需求 10",
      "reqType": "spare",
      "reqTypeLabel": "备件",
      "deptLabel": "示例部门 B",
      "applicant": "示例申请人 10",
      "reqDate": "2026-12-18",
      "expectedDate": "2026-12-25",
      "approvalStatus": "pending",
      "approvalStatusLabel": "审批中",
      "bizStatus": "partialAwarded",
      "bizStatusLabel": "已部分定标",
      "changeStatusLabel": "-",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "reqDesc": "示例需求说明（DEMO）",
      "currentNode": "采购负责人审批",
      "submitTime": "2026-12-17 10:00:00（示例）",
      "approvalOpinion": "-",
      "approver": "示例审批人",
      "approveTime": "-",
      "creator": "示例创建者",
      "lines": [
        {
          "lineNo": 1,
          "materialCode": "DEMO_MAT_10",
          "materialName": "示例物料 10",
          "spec": "规格示例 B",
          "reqQty": 50,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        },
        {
          "lineNo": 2,
          "materialCode": "DEMO_MAT_11",
          "materialName": "示例物料 11",
          "spec": "规格示例 A",
          "reqQty": 50,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        }
      ],
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 11,
      "reqNo": "DEMO_PR_0011",
      "reqTitle": "示例需求 11",
      "reqType": "service",
      "reqTypeLabel": "服务",
      "deptLabel": "示例部门 A",
      "applicant": "示例申请人 11",
      "reqDate": "2026-12-18",
      "expectedDate": "2026-12-25",
      "approvalStatus": "notSubmitted",
      "approvalStatusLabel": "未提交",
      "bizStatus": "awarded",
      "bizStatusLabel": "已全部定标",
      "changeStatusLabel": "-",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "reqDesc": "示例需求说明（DEMO）",
      "currentNode": "-",
      "submitTime": "-",
      "approvalOpinion": "-",
      "approver": "-",
      "approveTime": "-",
      "creator": "示例创建者",
      "lines": [
        {
          "lineNo": 1,
          "materialCode": "DEMO_MAT_11",
          "materialName": "示例物料 11",
          "spec": "规格示例 A",
          "reqQty": 100,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        }
      ],
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 12,
      "reqNo": "DEMO_PR_0012",
      "reqTitle": "示例需求 12",
      "reqType": "service",
      "reqTypeLabel": "服务",
      "deptLabel": "示例部门 B",
      "applicant": "示例申请人 12",
      "reqDate": "2026-12-18",
      "expectedDate": "-",
      "approvalStatus": "rejected",
      "approvalStatusLabel": "已驳回",
      "bizStatus": "draft",
      "bizStatusLabel": "草稿",
      "changeStatusLabel": "-",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "reqDesc": "示例需求说明（DEMO）",
      "currentNode": "审批通过",
      "submitTime": "2026-12-17 10:00:00（示例）",
      "approvalOpinion": "示例审批意见（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-17 11:00:00（示例）",
      "creator": "示例创建者",
      "lines": [
        {
          "lineNo": 1,
          "materialCode": "DEMO_MAT_12",
          "materialName": "示例物料 12",
          "spec": "规格示例 B",
          "reqQty": 50,
          "unitLabel": "件",
          "allocated": 0,
          "awarded": 0,
          "allocStatus": "unallocated",
          "allocStatusLabel": "未分配",
          "awardStatus": "unawarded",
          "awardStatusLabel": "未定标"
        }
      ],
      "approvalHistory": [],
      "demo": true
    }
  ],
  "form": {
    "reqTypeOptions": [
      {
        "value": "normal",
        "label": "常规"
      },
      {
        "value": "urgent",
        "label": "紧急"
      },
      {
        "value": "project",
        "label": "项目"
      },
      {
        "value": "spare",
        "label": "备件"
      },
      {
        "value": "service",
        "label": "服务"
      }
    ],
    "materials": [
      {
        "value": "m1",
        "label": "示例物料 01"
      },
      {
        "value": "m2",
        "label": "示例物料 02"
      },
      {
        "value": "m3",
        "label": "示例物料 03"
      },
      {
        "value": "m4",
        "label": "示例物料 04"
      }
    ],
    "units": [
      {
        "value": "pcs",
        "label": "件"
      },
      {
        "value": "pc",
        "label": "个"
      },
      {
        "value": "set",
        "label": "套"
      },
      {
        "value": "kg",
        "label": "千克"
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
    ]
  },
  "detail": {
    "kind": "drawer",
    "drawerId": "req-drawer",
    "title": "采购需求详情"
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
  global.SRM_R5_BATCH5_DEMO['procurement-req'] = DEMO;
})(window);
