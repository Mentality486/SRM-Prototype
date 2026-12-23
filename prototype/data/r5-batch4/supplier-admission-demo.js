/* ==========================================================================
   MING SRM · R5 Batch 4A demo data · supplier-admission (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH4_DEMO['supplier-admission'].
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
      "applyNo": "DEMO_SA_0001",
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "applyReason": "示例申请原因 01（DEMO）",
      "applicant": "示例申请人 01",
      "applyTime": "2026-12-11 11:52:14（示例）",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "currentNode": "审批通过",
      "approvalOpinion": "示例审批意见（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-11 11:52:15（示例）",
      "category": "raw",
      "categoryLabel": "原材料",
      "factory": "f1",
      "factoryLabel": "示例工厂 A",
      "remark": "示例备注（DEMO）",
      "approvalHistory": [
        {
          "time": "2026-12-11 11:52:15（示例）",
          "node": "采购负责人审批",
          "handler": "示例审批人",
          "action": "通过",
          "opinion": "示例审批意见（DEMO）"
        },
        {
          "time": "2026-12-11 11:52:25（示例）",
          "node": "审批通过",
          "handler": "示例审批人",
          "action": "通过",
          "opinion": "完成准入（DEMO）"
        }
      ],
      "demo": true
    },
    {
      "id": 2,
      "applyNo": "DEMO_SA_0002",
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "applyReason": "示例申请原因 02（DEMO）",
      "applicant": "示例申请人 02",
      "applyTime": "2026-12-12 11:52:14（示例）",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "currentNode": "审批通过",
      "approvalOpinion": "示例审批意见（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-12 11:52:16（示例）",
      "category": "electronic",
      "categoryLabel": "电子元器件",
      "factory": "f2",
      "factoryLabel": "示例工厂 B",
      "remark": "示例备注（DEMO）",
      "approvalHistory": [
        {
          "time": "2026-12-12 11:52:15（示例）",
          "node": "采购负责人审批",
          "handler": "示例审批人",
          "action": "通过",
          "opinion": "示例审批意见（DEMO）"
        },
        {
          "time": "2026-12-12 11:52:25（示例）",
          "node": "审批通过",
          "handler": "示例审批人",
          "action": "通过",
          "opinion": "完成准入（DEMO）"
        }
      ],
      "demo": true
    },
    {
      "id": 3,
      "applyNo": "DEMO_SA_0003",
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "applyReason": "示例申请原因 03（DEMO）",
      "applicant": "示例申请人 03",
      "applyTime": "2026-12-13 11:52:14（示例）",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "currentNode": "审批通过",
      "approvalOpinion": "示例审批意见（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-13 11:52:17（示例）",
      "category": "equipment",
      "categoryLabel": "生产设备",
      "factory": "f1",
      "factoryLabel": "示例工厂 A",
      "remark": "示例备注（DEMO）",
      "approvalHistory": [
        {
          "time": "2026-12-13 11:52:15（示例）",
          "node": "采购负责人审批",
          "handler": "示例审批人",
          "action": "通过",
          "opinion": "示例审批意见（DEMO）"
        },
        {
          "time": "2026-12-13 11:52:25（示例）",
          "node": "审批通过",
          "handler": "示例审批人",
          "action": "通过",
          "opinion": "完成准入（DEMO）"
        }
      ],
      "demo": true
    },
    {
      "id": 4,
      "applyNo": "DEMO_SA_0004",
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "applyReason": "示例申请原因 04（DEMO）",
      "applicant": "示例申请人 04",
      "applyTime": "2026-12-14 11:52:14（示例）",
      "approvalStatus": "approved",
      "approvalStatusLabel": "已通过",
      "currentNode": "审批通过",
      "approvalOpinion": "示例审批意见（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-14 11:52:18（示例）",
      "category": "asset",
      "categoryLabel": "设备资产",
      "factory": "f2",
      "factoryLabel": "示例工厂 B",
      "remark": "示例备注（DEMO）",
      "approvalHistory": [
        {
          "time": "2026-12-14 11:52:15（示例）",
          "node": "采购负责人审批",
          "handler": "示例审批人",
          "action": "通过",
          "opinion": "示例审批意见（DEMO）"
        },
        {
          "time": "2026-12-14 11:52:25（示例）",
          "node": "审批通过",
          "handler": "示例审批人",
          "action": "通过",
          "opinion": "完成准入（DEMO）"
        }
      ],
      "demo": true
    },
    {
      "id": 5,
      "applyNo": "DEMO_SA_0005",
      "supplierId": "s5",
      "supplierLabel": "示例供应商 05",
      "applyReason": "示例申请原因 05（DEMO）",
      "applicant": "示例申请人 05",
      "applyTime": "2026-12-15 11:52:14（示例）",
      "approvalStatus": "pending",
      "approvalStatusLabel": "审批中",
      "currentNode": "采购负责人审批",
      "approvalOpinion": "",
      "approver": "示例审批人",
      "approveTime": "",
      "category": "hardware",
      "categoryLabel": "五金结构件",
      "factory": "f1",
      "factoryLabel": "示例工厂 A",
      "remark": "示例备注（DEMO）",
      "approvalHistory": [
        {
          "time": "2026-12-15 09:10:00（示例）",
          "node": "采购负责人审批",
          "handler": "示例审批人",
          "action": "审批中",
          "opinion": "示例审批意见（DEMO）"
        }
      ],
      "demo": true
    },
    {
      "id": 6,
      "applyNo": "DEMO_SA_0006",
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "applyReason": "示例申请原因 06（DEMO）",
      "applicant": "示例申请人 06",
      "applyTime": "2026-12-16 11:52:14（示例）",
      "approvalStatus": "pending",
      "approvalStatusLabel": "审批中",
      "currentNode": "采购负责人审批",
      "approvalOpinion": "",
      "approver": "示例审批人",
      "approveTime": "",
      "category": "service",
      "categoryLabel": "服务",
      "factory": "f2",
      "factoryLabel": "示例工厂 B",
      "remark": "示例备注（DEMO）",
      "approvalHistory": [
        {
          "time": "2026-12-16 09:10:00（示例）",
          "node": "采购负责人审批",
          "handler": "示例审批人",
          "action": "审批中",
          "opinion": "示例审批意见（DEMO）"
        }
      ],
      "demo": true
    },
    {
      "id": 7,
      "applyNo": "DEMO_SA_0007",
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "applyReason": "示例申请原因 07（DEMO）",
      "applicant": "示例申请人 07",
      "applyTime": "2026-12-17 11:52:14（示例）",
      "approvalStatus": "pending",
      "approvalStatusLabel": "审批中",
      "currentNode": "采购负责人审批",
      "approvalOpinion": "",
      "approver": "示例审批人",
      "approveTime": "",
      "category": "packaging",
      "categoryLabel": "包装材料",
      "factory": "f1",
      "factoryLabel": "示例工厂 A",
      "remark": "示例备注（DEMO）",
      "approvalHistory": [
        {
          "time": "2026-12-17 09:10:00（示例）",
          "node": "采购负责人审批",
          "handler": "示例审批人",
          "action": "审批中",
          "opinion": "示例审批意见（DEMO）"
        }
      ],
      "demo": true
    },
    {
      "id": 8,
      "applyNo": "DEMO_SA_0008",
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "applyReason": "示例申请原因 08（DEMO）",
      "applicant": "示例申请人 08",
      "applyTime": "2026-12-10 11:52:14（示例）",
      "approvalStatus": "draft",
      "approvalStatusLabel": "草稿",
      "currentNode": "",
      "approvalOpinion": "",
      "approver": "",
      "approveTime": "",
      "category": "engineering",
      "categoryLabel": "工程",
      "factory": "f2",
      "factoryLabel": "示例工厂 B",
      "remark": "示例备注（DEMO）",
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 9,
      "applyNo": "DEMO_SA_0009",
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "applyReason": "示例申请原因 09（DEMO）",
      "applicant": "示例申请人 09",
      "applyTime": "2026-12-11 11:52:14（示例）",
      "approvalStatus": "draft",
      "approvalStatusLabel": "草稿",
      "currentNode": "",
      "approvalOpinion": "",
      "approver": "",
      "approveTime": "",
      "category": "raw",
      "categoryLabel": "原材料",
      "factory": "f1",
      "factoryLabel": "示例工厂 A",
      "remark": "示例备注（DEMO）",
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 10,
      "applyNo": "DEMO_SA_0010",
      "supplierId": "s5",
      "supplierLabel": "示例供应商 05",
      "applyReason": "示例申请原因 10（DEMO）",
      "applicant": "示例申请人 10",
      "applyTime": "2026-12-12 11:52:14（示例）",
      "approvalStatus": "rejected",
      "approvalStatusLabel": "已驳回",
      "currentNode": "已驳回",
      "approvalOpinion": "示例驳回意见（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-12 11:52:24（示例）",
      "category": "electronic",
      "categoryLabel": "电子元器件",
      "factory": "f2",
      "factoryLabel": "示例工厂 B",
      "remark": "示例备注（DEMO）",
      "approvalHistory": [
        {
          "time": "2026-12-12 11:00:00（示例）",
          "node": "采购负责人审批",
          "handler": "示例审批人",
          "action": "驳回",
          "opinion": "示例驳回意见（DEMO）"
        },
        {
          "time": "2026-12-12 11:20:00（示例）",
          "node": "已驳回",
          "handler": "示例审批人",
          "action": "驳回",
          "opinion": "示例驳回原因（DEMO）"
        }
      ],
      "demo": true
    },
    {
      "id": 11,
      "applyNo": "DEMO_SA_0011",
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "applyReason": "示例申请原因 11（DEMO）",
      "applicant": "示例申请人 11",
      "applyTime": "2026-12-13 11:52:14（示例）",
      "approvalStatus": "rejected",
      "approvalStatusLabel": "已驳回",
      "currentNode": "已驳回",
      "approvalOpinion": "示例驳回意见（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-13 11:52:25（示例）",
      "category": "equipment",
      "categoryLabel": "生产设备",
      "factory": "f1",
      "factoryLabel": "示例工厂 A",
      "remark": "示例备注（DEMO）",
      "approvalHistory": [
        {
          "time": "2026-12-13 11:00:00（示例）",
          "node": "采购负责人审批",
          "handler": "示例审批人",
          "action": "驳回",
          "opinion": "示例驳回意见（DEMO）"
        },
        {
          "time": "2026-12-13 11:20:00（示例）",
          "node": "已驳回",
          "handler": "示例审批人",
          "action": "驳回",
          "opinion": "示例驳回原因（DEMO）"
        }
      ],
      "demo": true
    },
    {
      "id": 12,
      "applyNo": "DEMO_SA_0012",
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "applyReason": "示例申请原因 12（DEMO）",
      "applicant": "示例申请人 12",
      "applyTime": "2026-12-14 11:52:14（示例）",
      "approvalStatus": "withdrawn",
      "approvalStatusLabel": "已撤回",
      "currentNode": "已撤回",
      "approvalOpinion": "示例撤回说明（DEMO）",
      "approver": "示例审批人",
      "approveTime": "2026-12-14 11:52:26（示例）",
      "category": "asset",
      "categoryLabel": "设备资产",
      "factory": "f2",
      "factoryLabel": "示例工厂 B",
      "remark": "示例备注（DEMO）",
      "approvalHistory": [
        {
          "time": "2026-12-14 12:00:00（示例）",
          "node": "已撤回",
          "handler": "示例申请人",
          "action": "撤回",
          "opinion": "示例撤回说明（DEMO）"
        }
      ],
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
    "categoryOptions": [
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
    "factoryOptions": [
      {
        "value": "f1",
        "label": "示例工厂 A"
      },
      {
        "value": "f2",
        "label": "示例工厂 B"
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
    "categoryMap": {
      "raw": {
        "label": "原材料",
        "cls": "tag-info"
      },
      "electronic": {
        "label": "电子元器件",
        "cls": "tag-info"
      },
      "equipment": {
        "label": "生产设备",
        "cls": "tag-info"
      },
      "asset": {
        "label": "设备资产",
        "cls": "tag-info"
      },
      "hardware": {
        "label": "五金结构件",
        "cls": "tag-info"
      },
      "service": {
        "label": "服务",
        "cls": "tag-info"
      },
      "packaging": {
        "label": "包装材料",
        "cls": "tag-info"
      },
      "engineering": {
        "label": "工程",
        "cls": "tag-info"
      }
    },
    "factoryMap": {
      "f1": {
        "label": "示例工厂 A",
        "cls": "tag-neutral"
      },
      "f2": {
        "label": "示例工厂 B",
        "cls": "tag-neutral"
      }
    }
  },
  "detail": {
    "kind": "drawer",
    "drawerId": "admission-drawer",
    "title": "准入申请详情",
    "width": 560,
    "fields": [
      {
        "key": "applyNo",
        "label": "申请单号",
        "mono": true
      },
      {
        "key": "supplierLabel",
        "label": "供应商"
      },
      {
        "key": "applyReason",
        "label": "申请原因",
        "col": "full"
      },
      {
        "key": "applicant",
        "label": "申请人"
      },
      {
        "key": "applyTime",
        "label": "申请时间",
        "mono": true
      },
      {
        "key": "approvalStatus",
        "label": "审批状态",
        "type": "tagMap",
        "map": "approvalMap"
      },
      {
        "key": "currentNode",
        "label": "当前节点"
      },
      {
        "key": "approvalOpinion",
        "label": "审批意见",
        "col": "full"
      },
      {
        "key": "approver",
        "label": "审批人"
      },
      {
        "key": "approveTime",
        "label": "审批时间",
        "mono": true
      },
      {
        "key": "category",
        "label": "申请品类",
        "type": "tagMap",
        "map": "categoryMap"
      },
      {
        "key": "factory",
        "label": "合作工厂",
        "type": "tagMap",
        "map": "factoryMap"
      },
      {
        "key": "remark",
        "label": "备注",
        "col": "full"
      }
    ],
    "timeline": {
      "key": "approvalHistory",
      "title": "审批历史",
      "emptyText": "暂无审批历史"
    }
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
  global.SRM_R5_BATCH4_DEMO['supplier-admission'] = DEMO;
})(window);
