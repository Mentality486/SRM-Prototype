/* ==========================================================================
   MING SRM · R5 Batch 2B demo data · base-factory (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2B_DEMO['base-factory'].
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
    "companies": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "c1",
        "label": "示例公司 A"
      },
      {
        "value": "c2",
        "label": "示例公司 B"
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
      "factoryCode": "DEMO_FAC_01",
      "factoryName": "示例工厂 01",
      "companyId": "c1",
      "companyLabel": "示例公司 A",
      "contact": "示例联系人 01",
      "phone": "138****0001",
      "address": "示例地址 01",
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
      "factoryCode": "DEMO_FAC_02",
      "factoryName": "示例工厂 02",
      "companyId": "c2",
      "companyLabel": "示例公司 B",
      "contact": "示例联系人 02",
      "phone": "138****0002",
      "address": "示例地址 02",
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
      "factoryCode": "DEMO_FAC_03",
      "factoryName": "示例工厂 03",
      "companyId": "c1",
      "companyLabel": "示例公司 A",
      "contact": "示例联系人 03",
      "phone": "138****0003",
      "address": "示例地址 03",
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
      "factoryCode": "DEMO_FAC_04",
      "factoryName": "示例工厂 04",
      "companyId": "c2",
      "companyLabel": "示例公司 B",
      "contact": "示例联系人 04",
      "phone": "138****0004",
      "address": "示例地址 04",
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
      "factoryCode": "DEMO_FAC_05",
      "factoryName": "示例工厂 05",
      "companyId": "c1",
      "companyLabel": "示例公司 A",
      "contact": "示例联系人 05",
      "phone": "138****0005",
      "address": "示例地址 05",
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
      "factoryCode": "DEMO_FAC_06",
      "factoryName": "示例工厂 06",
      "companyId": "c2",
      "companyLabel": "示例公司 B",
      "contact": "示例联系人 06",
      "phone": "138****0006",
      "address": "示例地址 06",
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
      "factoryCode": "DEMO_FAC_07",
      "factoryName": "示例工厂 07",
      "companyId": "c1",
      "companyLabel": "示例公司 A",
      "contact": "示例联系人 07",
      "phone": "138****0007",
      "address": "示例地址 07",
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
      "factoryCode": "DEMO_FAC_08",
      "factoryName": "示例工厂 08",
      "companyId": "c2",
      "companyLabel": "示例公司 B",
      "contact": "示例联系人 08",
      "phone": "138****0008",
      "address": "示例地址 08",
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
      "factoryCode": "DEMO_FAC_09",
      "factoryName": "示例工厂 09",
      "companyId": "c1",
      "companyLabel": "示例公司 A",
      "contact": "示例联系人 09",
      "phone": "138****0009",
      "address": "示例地址 09",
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
      "factoryCode": "DEMO_FAC_10",
      "factoryName": "示例工厂 10",
      "companyId": "c2",
      "companyLabel": "示例公司 B",
      "contact": "示例联系人 10",
      "phone": "138****0010",
      "address": "示例地址 10",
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
      "factoryCode": "DEMO_FAC_11",
      "factoryName": "示例工厂 11",
      "companyId": "c1",
      "companyLabel": "示例公司 A",
      "contact": "示例联系人 11",
      "phone": "138****0011",
      "address": "示例地址 11",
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
      "factoryCode": "DEMO_FAC_12",
      "factoryName": "示例工厂 12",
      "companyId": "c2",
      "companyLabel": "示例公司 B",
      "contact": "示例联系人 12",
      "phone": "138****0012",
      "address": "示例地址 12",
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
    "companyOptions": [
      {
        "value": "c1",
        "label": "示例公司 A"
      },
      {
        "value": "c2",
        "label": "示例公司 B"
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
    "drawerId": "factory-drawer",
    "title": "工厂详情",
    "notice": "关联仓库：后端未提供按工厂统计关联仓库数量的接口，本页不展示统计数字（可在仓库管理中按所属工厂筛选核对）。"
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
  global.SRM_R5_BATCH2B_DEMO['base-factory'] = DEMO;
})(window);
