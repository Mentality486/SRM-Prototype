/* ==========================================================================
   MING SRM · R5 Batch 2A demo data · system-role (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2A_DEMO['system-role'].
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
      "roleName": "示例角色 01",
      "roleKey": "demo_role_01",
      "sort": 1,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 2,
      "roleName": "示例角色 02",
      "roleKey": "demo_role_02",
      "sort": 2,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 3,
      "roleName": "示例角色 03",
      "roleKey": "demo_role_03",
      "sort": 3,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 4,
      "roleName": "示例角色 04",
      "roleKey": "demo_role_04",
      "sort": 4,
      "status": "1",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 5,
      "roleName": "示例角色 05",
      "roleKey": "demo_role_05",
      "sort": 5,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 6,
      "roleName": "示例角色 06",
      "roleKey": "demo_role_06",
      "sort": 6,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 7,
      "roleName": "示例角色 07",
      "roleKey": "demo_role_07",
      "sort": 7,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 8,
      "roleName": "示例角色 08",
      "roleKey": "demo_role_08",
      "sort": 8,
      "status": "1",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 9,
      "roleName": "示例角色 09",
      "roleKey": "demo_role_09",
      "sort": 9,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 10,
      "roleName": "示例角色 10",
      "roleKey": "demo_role_10",
      "sort": 10,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 11,
      "roleName": "示例角色 11",
      "roleKey": "demo_role_11",
      "sort": 11,
      "status": "0",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 12,
      "roleName": "示例角色 12",
      "roleKey": "demo_role_12",
      "sort": 12,
      "status": "1",
      "remark": "示例备注（DEMO）",
      "demo": true
    }
  ],
  "form": {
    "statusOptions": [
      {
        "value": "0",
        "label": "正常"
      },
      {
        "value": "1",
        "label": "停用"
      }
    ],
    "menuTree": [
      {
        "id": "m1",
        "label": "示例模块 A",
        "children": [
          {
            "id": "p11",
            "label": "示例页面 A-1",
            "children": [
              {
                "id": "b111",
                "label": "查询"
              },
              {
                "id": "b112",
                "label": "新增"
              },
              {
                "id": "b113",
                "label": "修改"
              }
            ]
          },
          {
            "id": "p12",
            "label": "示例页面 A-2",
            "children": [
              {
                "id": "b121",
                "label": "查询"
              },
              {
                "id": "b122",
                "label": "修改"
              }
            ]
          }
        ]
      },
      {
        "id": "m2",
        "label": "示例模块 B",
        "children": [
          {
            "id": "p21",
            "label": "示例页面 B-1",
            "children": [
              {
                "id": "b211",
                "label": "查询"
              },
              {
                "id": "b212",
                "label": "新增"
              },
              {
                "id": "b213",
                "label": "修改"
              },
              {
                "id": "b214",
                "label": "删除"
              }
            ]
          }
        ]
      }
    ]
  },
  "detail": null,
  "moreMenu": null,
  "demo": true
});

  global.SRM_R5_BATCH2A_DEMO = global.SRM_R5_BATCH2A_DEMO || {};
  global.SRM_R5_BATCH2A_DEMO['system-role'] = DEMO;
})(window);
