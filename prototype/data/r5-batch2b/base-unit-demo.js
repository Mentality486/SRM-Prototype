/* ==========================================================================
   MING SRM · R5 Batch 2B demo data · base-unit (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2B_DEMO['base-unit'].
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
      "unitCode": "DEMO_UNIT_01",
      "unitName": "示例单位 01",
      "symbol": "u01",
      "unitType": "count",
      "unitTypeLabel": "计数",
      "isBase": "1",
      "isBaseLabel": "是",
      "baseRef": "-",
      "conversionRate": "",
      "conversionLabel": "基准单位（同类型唯一）",
      "precisionLabel": "基本单位不配置换算率",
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
      "unitCode": "DEMO_UNIT_02",
      "unitName": "示例单位 02",
      "symbol": "u02",
      "unitType": "count",
      "unitTypeLabel": "计数",
      "isBase": "0",
      "isBaseLabel": "否",
      "baseRef": "u01",
      "conversionRate": "12",
      "conversionLabel": "1 u02 = 12 × u01",
      "precisionLabel": "—",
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
      "unitCode": "DEMO_UNIT_03",
      "unitName": "示例单位 03",
      "symbol": "u03",
      "unitType": "count",
      "unitTypeLabel": "计数",
      "isBase": "1",
      "isBaseLabel": "是",
      "baseRef": "-",
      "conversionRate": "",
      "conversionLabel": "基准单位（同类型唯一）",
      "precisionLabel": "基本单位不配置换算率",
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
      "unitCode": "DEMO_UNIT_04",
      "unitName": "示例单位 04",
      "symbol": "u04",
      "unitType": "count",
      "unitTypeLabel": "计数",
      "isBase": "1",
      "isBaseLabel": "是",
      "baseRef": "-",
      "conversionRate": "",
      "conversionLabel": "基准单位（同类型唯一）",
      "precisionLabel": "基本单位不配置换算率",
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
      "unitCode": "DEMO_UNIT_05",
      "unitName": "示例单位 05",
      "symbol": "u05",
      "unitType": "count",
      "unitTypeLabel": "计数",
      "isBase": "0",
      "isBaseLabel": "否",
      "baseRef": "u01",
      "conversionRate": "1000",
      "conversionLabel": "1 u05 = 1000 × u01",
      "precisionLabel": "—",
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
      "unitCode": "DEMO_UNIT_06",
      "unitName": "示例单位 06",
      "symbol": "u06",
      "unitType": "weight",
      "unitTypeLabel": "重量",
      "isBase": "1",
      "isBaseLabel": "是",
      "baseRef": "-",
      "conversionRate": "",
      "conversionLabel": "基准单位（同类型唯一）",
      "precisionLabel": "基本单位不配置换算率",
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
      "unitCode": "DEMO_UNIT_07",
      "unitName": "示例单位 07",
      "symbol": "u07",
      "unitType": "weight",
      "unitTypeLabel": "重量",
      "isBase": "0",
      "isBaseLabel": "否",
      "baseRef": "u03",
      "conversionRate": "1000",
      "conversionLabel": "1 u07 = 1000 × u03",
      "precisionLabel": "—",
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
      "unitCode": "DEMO_UNIT_08",
      "unitName": "示例单位 08",
      "symbol": "u08",
      "unitType": "length",
      "unitTypeLabel": "长度",
      "isBase": "0",
      "isBaseLabel": "否",
      "baseRef": "u03",
      "conversionRate": "12",
      "conversionLabel": "1 u08 = 12 × u03",
      "precisionLabel": "—",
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
      "unitCode": "DEMO_UNIT_09",
      "unitName": "示例单位 09",
      "symbol": "u09",
      "unitType": "length",
      "unitTypeLabel": "长度",
      "isBase": "0",
      "isBaseLabel": "否",
      "baseRef": "u04",
      "conversionRate": "1000",
      "conversionLabel": "1 u09 = 1000 × u04",
      "precisionLabel": "—",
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
      "unitCode": "DEMO_UNIT_10",
      "unitName": "示例单位 10",
      "symbol": "u10",
      "unitType": "time",
      "unitTypeLabel": "时间",
      "isBase": "0",
      "isBaseLabel": "否",
      "baseRef": "u04",
      "conversionRate": "12",
      "conversionLabel": "1 u10 = 12 × u04",
      "precisionLabel": "—",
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
      "unitCode": "DEMO_UNIT_11",
      "unitName": "示例单位 11",
      "symbol": "u11",
      "unitType": "time",
      "unitTypeLabel": "时间",
      "isBase": "0",
      "isBaseLabel": "否",
      "baseRef": "u06",
      "conversionRate": "1000",
      "conversionLabel": "1 u11 = 1000 × u06",
      "precisionLabel": "—",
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
      "unitCode": "DEMO_UNIT_12",
      "unitName": "示例单位 12",
      "symbol": "u12",
      "unitType": "count",
      "unitTypeLabel": "计数",
      "isBase": "0",
      "isBaseLabel": "否",
      "baseRef": "",
      "conversionRate": "",
      "conversionLabel": "未配置换算关系",
      "precisionLabel": "—",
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
    "typeOptions": [
      {
        "value": "count",
        "label": "计数"
      },
      {
        "value": "weight",
        "label": "重量"
      },
      {
        "value": "length",
        "label": "长度"
      },
      {
        "value": "time",
        "label": "时间"
      }
    ],
    "isBaseOptions": [
      {
        "value": "1",
        "label": "是"
      },
      {
        "value": "0",
        "label": "否"
      }
    ],
    "baseOptions": [
      {
        "value": "u01",
        "label": "示例单位 01"
      },
      {
        "value": "u03",
        "label": "示例单位 03"
      },
      {
        "value": "u04",
        "label": "示例单位 04"
      },
      {
        "value": "u06",
        "label": "示例单位 06"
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
    "drawerId": "unit-drawer",
    "title": "计量单位详情",
    "notice": "换算关系表示 1 个辅助单位折合多少基本单位（1 辅助单位 = 换算率 × 基本单位）；未配置基本单位或换算率的历史辅助单位如实显示「未配置换算关系」。后端没有独立的「单位精度」字段，换算率列 DECIMAL(18,6) 最多 6 位小数；后端没有物料引用数量/库存使用数量统计接口，本页不展示相关统计数字。"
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
  global.SRM_R5_BATCH2B_DEMO['base-unit'] = DEMO;
})(window);
