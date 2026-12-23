/* ==========================================================================
   MING SRM · R5 Batch 2B demo data · base-warehouse (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2B_DEMO['base-warehouse'].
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
    "types": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "raw",
        "label": "原材料库"
      },
      {
        "value": "semi",
        "label": "半成品库"
      },
      {
        "value": "finished",
        "label": "成品库"
      },
      {
        "value": "defect",
        "label": "不良品库"
      }
    ],
    "factories": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "f1",
        "label": "示例工厂 A"
      },
      {
        "value": "f2",
        "label": "示例工厂 B"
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
      "warehouseCode": "DEMO_WH_01",
      "warehouseName": "示例仓库 01",
      "factoryId": "f1",
      "factoryLabel": "示例工厂 A",
      "companyLabel": "示例公司 A",
      "warehouseType": "raw",
      "warehouseTypeLabel": "原材料库",
      "address": "示例仓库地址 01",
      "admin": "示例管理员 01",
      "phone": "138****0001",
      "status": "0",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 2,
      "warehouseCode": "DEMO_WH_02",
      "warehouseName": "示例仓库 02",
      "factoryId": "f2",
      "factoryLabel": "示例工厂 B",
      "companyLabel": "示例公司 A",
      "warehouseType": "raw",
      "warehouseTypeLabel": "原材料库",
      "address": "示例仓库地址 02",
      "admin": "示例管理员 02",
      "phone": "138****0002",
      "status": "0",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 3,
      "warehouseCode": "DEMO_WH_03",
      "warehouseName": "示例仓库 03",
      "factoryId": "f1",
      "factoryLabel": "示例工厂 A",
      "companyLabel": "示例公司 A",
      "warehouseType": "raw",
      "warehouseTypeLabel": "原材料库",
      "address": "示例仓库地址 03",
      "admin": "示例管理员 03",
      "phone": "138****0003",
      "status": "0",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 4,
      "warehouseCode": "DEMO_WH_04",
      "warehouseName": "示例仓库 04",
      "factoryId": "f2",
      "factoryLabel": "示例工厂 B",
      "companyLabel": "示例公司 A",
      "warehouseType": "raw",
      "warehouseTypeLabel": "原材料库",
      "address": "示例仓库地址 04",
      "admin": "示例管理员 04",
      "phone": "138****0004",
      "status": "0",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 5,
      "warehouseCode": "DEMO_WH_05",
      "warehouseName": "示例仓库 05",
      "factoryId": "f1",
      "factoryLabel": "示例工厂 A",
      "companyLabel": "示例公司 A",
      "warehouseType": "raw",
      "warehouseTypeLabel": "原材料库",
      "address": "示例仓库地址 05",
      "admin": "示例管理员 05",
      "phone": "138****0005",
      "status": "0",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 6,
      "warehouseCode": "DEMO_WH_06",
      "warehouseName": "示例仓库 06",
      "factoryId": "f2",
      "factoryLabel": "示例工厂 B",
      "companyLabel": "示例公司 A",
      "warehouseType": "semi",
      "warehouseTypeLabel": "半成品库",
      "address": "示例仓库地址 06",
      "admin": "示例管理员 06",
      "phone": "138****0006",
      "status": "0",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 7,
      "warehouseCode": "DEMO_WH_07",
      "warehouseName": "示例仓库 07",
      "factoryId": "f1",
      "factoryLabel": "示例工厂 A",
      "companyLabel": "示例公司 A",
      "warehouseType": "semi",
      "warehouseTypeLabel": "半成品库",
      "address": "示例仓库地址 07",
      "admin": "示例管理员 07",
      "phone": "138****0007",
      "status": "0",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 8,
      "warehouseCode": "DEMO_WH_08",
      "warehouseName": "示例仓库 08",
      "factoryId": "f2",
      "factoryLabel": "示例工厂 B",
      "companyLabel": "示例公司 A",
      "warehouseType": "semi",
      "warehouseTypeLabel": "半成品库",
      "address": "示例仓库地址 08",
      "admin": "示例管理员 08",
      "phone": "138****0008",
      "status": "0",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 9,
      "warehouseCode": "DEMO_WH_09",
      "warehouseName": "示例仓库 09",
      "factoryId": "f1",
      "factoryLabel": "示例工厂 A",
      "companyLabel": "示例公司 A",
      "warehouseType": "finished",
      "warehouseTypeLabel": "成品库",
      "address": "示例仓库地址 09",
      "admin": "示例管理员 09",
      "phone": "138****0009",
      "status": "0",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 10,
      "warehouseCode": "DEMO_WH_10",
      "warehouseName": "示例仓库 10",
      "factoryId": "f2",
      "factoryLabel": "示例工厂 B",
      "companyLabel": "示例公司 A",
      "warehouseType": "finished",
      "warehouseTypeLabel": "成品库",
      "address": "示例仓库地址 10",
      "admin": "示例管理员 10",
      "phone": "138****0010",
      "status": "0",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 11,
      "warehouseCode": "DEMO_WH_11",
      "warehouseName": "示例仓库 11",
      "factoryId": "f1",
      "factoryLabel": "示例工厂 A",
      "companyLabel": "示例公司 A",
      "warehouseType": "defect",
      "warehouseTypeLabel": "不良品库",
      "address": "示例仓库地址 11",
      "admin": "示例管理员 11",
      "phone": "138****0011",
      "status": "1",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 12,
      "warehouseCode": "DEMO_WH_12",
      "warehouseName": "示例仓库 12",
      "factoryId": "f2",
      "factoryLabel": "示例工厂 B",
      "companyLabel": "示例公司 A",
      "warehouseType": "defect",
      "warehouseTypeLabel": "不良品库",
      "address": "示例仓库地址 12",
      "admin": "示例管理员 12",
      "phone": "138****0012",
      "status": "1",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    }
  ],
  "form": {
    "factoryOptions": [
      {
        "value": "f1",
        "label": "示例工厂 A"
      },
      {
        "value": "f2",
        "label": "示例工厂 B"
      }
    ],
    "typeOptions": [
      {
        "value": "raw",
        "label": "原材料库"
      },
      {
        "value": "semi",
        "label": "半成品库"
      },
      {
        "value": "finished",
        "label": "成品库"
      },
      {
        "value": "defect",
        "label": "不良品库"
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
    "drawerId": "warehouse-drawer",
    "title": "仓库详情",
    "notice": "本页仅管理仓库档案本身：后端未提供库存、物料、收货数量等接口，本页不展示相关数字。"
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

  global.SRM_R5_BATCH2B_DEMO = global.SRM_R5_BATCH2B_DEMO || {};
  global.SRM_R5_BATCH2B_DEMO['base-warehouse'] = DEMO;
})(window);
