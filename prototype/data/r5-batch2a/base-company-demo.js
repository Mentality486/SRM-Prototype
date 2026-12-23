/* ==========================================================================
   MING SRM · R5 Batch 2A demo data · base-company (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2A_DEMO['base-company'].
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
      "companyCode": "DEMO_CO_01",
      "companyName": "示例公司 01",
      "businessRole": "supplier",
      "businessRoleLabel": "供应商",
      "shortName": "示例简称 01",
      "creditCode": "91300000DEMO000001",
      "address": "示例注册地址 01",
      "contact": "示例联系人 01",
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
      "companyCode": "DEMO_CO_02",
      "companyName": "示例公司 02",
      "businessRole": "supplier",
      "businessRoleLabel": "供应商",
      "shortName": "示例简称 02",
      "creditCode": "91300000DEMO000002",
      "address": "示例注册地址 02",
      "contact": "示例联系人 02",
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
      "companyCode": "DEMO_CO_03",
      "companyName": "示例公司 03",
      "businessRole": "supplier",
      "businessRoleLabel": "供应商",
      "shortName": "示例简称 03",
      "creditCode": "91300000DEMO000003",
      "address": "示例注册地址 03",
      "contact": "示例联系人 03",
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
      "companyCode": "DEMO_CO_04",
      "companyName": "示例公司 04",
      "businessRole": "supplier",
      "businessRoleLabel": "供应商",
      "shortName": "示例简称 04",
      "creditCode": "91300000DEMO000004",
      "address": "示例注册地址 04",
      "contact": "示例联系人 04",
      "phone": "138****0004",
      "status": "1",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-17 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 5,
      "companyCode": "DEMO_CO_05",
      "companyName": "示例公司 05",
      "businessRole": "supplier",
      "businessRoleLabel": "供应商",
      "shortName": "示例简称 05",
      "creditCode": "91300000DEMO000005",
      "address": "示例注册地址 05",
      "contact": "示例联系人 05",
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
      "companyCode": "DEMO_CO_06",
      "companyName": "示例公司 06",
      "businessRole": "supplier",
      "businessRoleLabel": "供应商",
      "shortName": "示例简称 06",
      "creditCode": "91300000DEMO000006",
      "address": "示例注册地址 06",
      "contact": "示例联系人 06",
      "phone": "138****0006",
      "status": "0",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-21 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 7,
      "companyCode": "DEMO_CO_07",
      "companyName": "示例公司 07",
      "businessRole": "customer",
      "businessRoleLabel": "客户",
      "shortName": "示例简称 07",
      "creditCode": "91300000DEMO000007",
      "address": "示例注册地址 07",
      "contact": "示例联系人 07",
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
      "companyCode": "DEMO_CO_08",
      "companyName": "示例公司 08",
      "businessRole": "customer",
      "businessRoleLabel": "客户",
      "shortName": "示例简称 08",
      "creditCode": "91300000DEMO000008",
      "address": "示例注册地址 08",
      "contact": "示例联系人 08",
      "phone": "138****0008",
      "status": "1",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "2026-12-19 10:00:00（示例）",
      "demo": true
    },
    {
      "id": 9,
      "companyCode": "DEMO_CO_09",
      "companyName": "示例公司 09",
      "businessRole": "customer",
      "businessRoleLabel": "客户",
      "shortName": "示例简称 09",
      "creditCode": "91300000DEMO000009",
      "address": "示例注册地址 09",
      "contact": "示例联系人 09",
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
      "companyCode": "DEMO_CO_10",
      "companyName": "示例公司 10",
      "businessRole": "both",
      "businessRoleLabel": "两者",
      "shortName": "示例简称 10",
      "creditCode": "91300000DEMO000010",
      "address": "示例注册地址 10",
      "contact": "示例联系人 10",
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
      "companyCode": "DEMO_CO_11",
      "companyName": "示例公司 11",
      "businessRole": "both",
      "businessRoleLabel": "两者",
      "shortName": "示例简称 11",
      "creditCode": "91300000DEMO000011",
      "address": "示例注册地址 11",
      "contact": "示例联系人 11",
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
      "companyCode": "DEMO_CO_12",
      "companyName": "示例公司 12",
      "businessRole": "both",
      "businessRoleLabel": "两者",
      "shortName": "示例简称 12",
      "creditCode": "91300000DEMO000012",
      "address": "示例注册地址 12",
      "contact": "示例联系人 12",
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
    "businessRoles": [
      {
        "value": "supplier",
        "label": "供应商"
      },
      {
        "value": "customer",
        "label": "客户"
      },
      {
        "value": "both",
        "label": "两者"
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
    "drawerId": "company-drawer",
    "title": "公司详情",
    "notice": "关联工厂：后端未提供按公司统计关联工厂数量的接口，本页不展示统计数字（可在工厂管理中按所属公司筛选核对）。"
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
  global.SRM_R5_BATCH2A_DEMO['base-company'] = DEMO;
})(window);
