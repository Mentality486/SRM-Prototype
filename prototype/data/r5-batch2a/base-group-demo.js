/* ==========================================================================
   MING SRM · R5 Batch 2A demo data · base-group (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2A_DEMO['base-group'].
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
  "meta": {
    "isDemo": true,
    "label": "DEMO 演示数据",
    "asOf": "示例日期 2026-12-23",
    "note": "仅用于本地静态原型演示，不代表真实 SRM 数据或业务规则",
    "demo": true
  },
  "filters": {
    "dept": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "d-a",
        "label": "示例部门 A"
      },
      {
        "value": "d-b",
        "label": "示例部门 B"
      },
      {
        "value": "d-c",
        "label": "示例部门 C"
      },
      {
        "value": "d-d",
        "label": "示例部门 D"
      }
    ],
    "status": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "0",
        "label": "正常"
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
      "groupCode": "DEMO_GROUP_01",
      "groupName": "示例采购组 01",
      "deptId": "d-a",
      "deptLabel": "示例部门 A",
      "ownerName": "示例负责人 01",
      "leaderName": "示例组长 01",
      "members": [
        "示例成员 01",
        "示例成员 02"
      ],
      "phone": "138****0001",
      "status": "0",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-20 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 2,
      "groupCode": "DEMO_GROUP_02",
      "groupName": "示例采购组 02",
      "deptId": "d-b",
      "deptLabel": "示例部门 B",
      "ownerName": "示例负责人 02",
      "leaderName": "示例组长 02",
      "members": [
        "示例成员 02",
        "示例成员 03"
      ],
      "phone": "138****0002",
      "status": "0",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-19 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 3,
      "groupCode": "DEMO_GROUP_03",
      "groupName": "示例采购组 03",
      "deptId": "d-c",
      "deptLabel": "示例部门 C",
      "ownerName": "示例负责人 03",
      "leaderName": "示例组长 03",
      "members": [
        "示例成员 03",
        "示例成员 04"
      ],
      "phone": "138****0003",
      "status": "0",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-18 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 4,
      "groupCode": "DEMO_GROUP_04",
      "groupName": "示例采购组 04",
      "deptId": "d-a",
      "deptLabel": "示例部门 A",
      "ownerName": "示例负责人 04",
      "leaderName": "示例组长 01",
      "members": [
        "示例成员 04",
        "示例成员 01"
      ],
      "phone": "138****0004",
      "status": "0",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-17 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 5,
      "groupCode": "DEMO_GROUP_05",
      "groupName": "示例采购组 05",
      "deptId": "d-b",
      "deptLabel": "示例部门 B",
      "ownerName": "示例负责人 05",
      "leaderName": "-",
      "members": [
        "示例成员 01",
        "示例成员 02"
      ],
      "phone": "138****0005",
      "status": "0",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-16 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 6,
      "groupCode": "DEMO_GROUP_06",
      "groupName": "示例采购组 06",
      "deptId": "d-c",
      "deptLabel": "示例部门 C",
      "ownerName": "示例负责人 06",
      "leaderName": "示例组长 03",
      "members": [],
      "phone": "138****0006",
      "status": "1",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-21 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 7,
      "groupCode": "DEMO_GROUP_07",
      "groupName": "示例采购组 07",
      "deptId": "d-a",
      "deptLabel": "示例部门 A",
      "ownerName": "示例负责人 07",
      "leaderName": "示例组长 01",
      "members": [
        "示例成员 03",
        "示例成员 04"
      ],
      "phone": "138****0007",
      "status": "0",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-20 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 8,
      "groupCode": "DEMO_GROUP_08",
      "groupName": "示例采购组 08",
      "deptId": "d-b",
      "deptLabel": "示例部门 B",
      "ownerName": "示例负责人 08",
      "leaderName": "示例组长 02",
      "members": [
        "示例成员 04",
        "示例成员 01"
      ],
      "phone": "138****0008",
      "status": "0",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-19 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 9,
      "groupCode": "DEMO_GROUP_09",
      "groupName": "示例采购组 09",
      "deptId": "d-c",
      "deptLabel": "示例部门 C",
      "ownerName": "示例负责人 09",
      "leaderName": "示例组长 03",
      "members": [
        "示例成员 01",
        "示例成员 02"
      ],
      "phone": "138****0009",
      "status": "0",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-18 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 10,
      "groupCode": "DEMO_GROUP_10",
      "groupName": "示例采购组 10",
      "deptId": "d-a",
      "deptLabel": "示例部门 A",
      "ownerName": "示例负责人 10",
      "leaderName": "-",
      "members": [
        "示例成员 02",
        "示例成员 03"
      ],
      "phone": "138****0010",
      "status": "0",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-17 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 11,
      "groupCode": "DEMO_GROUP_11",
      "groupName": "示例采购组 11",
      "deptId": "d-b",
      "deptLabel": "示例部门 B",
      "ownerName": "示例负责人 11",
      "leaderName": "示例组长 02",
      "members": [],
      "phone": "138****0011",
      "status": "0",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-16 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 12,
      "groupCode": "DEMO_GROUP_12",
      "groupName": "示例采购组 12",
      "deptId": "d-c",
      "deptLabel": "示例部门 C",
      "ownerName": "示例负责人 12",
      "leaderName": "示例组长 03",
      "members": [
        "示例成员 04",
        "示例成员 01"
      ],
      "phone": "138****0012",
      "status": "1",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-21 10:00:00（示例）",
      "demo": true
    }
  ],
  "form": {
    "deptOptions": [
      {
        "value": "d-a",
        "label": "示例部门 A"
      },
      {
        "value": "d-b",
        "label": "示例部门 B"
      },
      {
        "value": "d-c",
        "label": "示例部门 C"
      },
      {
        "value": "d-d",
        "label": "示例部门 D"
      }
    ],
    "leaderOptions": [
      {
        "value": "示例组长 01",
        "label": "示例组长 01"
      },
      {
        "value": "示例组长 02",
        "label": "示例组长 02"
      },
      {
        "value": "示例组长 03",
        "label": "示例组长 03"
      }
    ],
    "memberOptions": [
      {
        "value": "示例成员 01",
        "label": "示例成员 01"
      },
      {
        "value": "示例成员 02",
        "label": "示例成员 02"
      },
      {
        "value": "示例成员 03",
        "label": "示例成员 03"
      },
      {
        "value": "示例成员 04",
        "label": "示例成员 04"
      }
    ],
    "statusOptions": [
      {
        "value": "0",
        "label": "正常"
      },
      {
        "value": "1",
        "label": "停用"
      }
    ]
  },
  "detail": {
    "kind": "drawer",
    "drawerId": "group-drawer",
    "title": "采购组详情",
    "notice": "当前版本采购组仅作为采购项目（src_project.purchase_group_id）的预留组织维度字段；采购需求、采购订单尚未实际引用采购组，本页不展示任何虚构的关联业务统计。"
  },
  "moreMenu": [
    {
      "key": "toggleStatus"
    },
    {
      "key": "delete",
      "tone": "danger"
    }
  ],
  "demo": true
});

  global.SRM_R5_BATCH2A_DEMO = global.SRM_R5_BATCH2A_DEMO || {};
  global.SRM_R5_BATCH2A_DEMO['base-group'] = DEMO;
})(window);
