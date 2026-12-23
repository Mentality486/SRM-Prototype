/* ==========================================================================
   MING SRM · R5 Batch 2B demo data · base-material (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH2B_DEMO['base-material'].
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
    "categories": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "raw",
        "label": "原材料"
      },
      {
        "value": "electronic",
        "label": "电子元器件"
      },
      {
        "value": "hardware",
        "label": "五金结构件"
      },
      {
        "value": "packaging",
        "label": "包装材料"
      },
      {
        "value": "asset",
        "label": "设备资产"
      },
      {
        "value": "equipment",
        "label": "生产设备"
      },
      {
        "value": "service",
        "label": "服务"
      },
      {
        "value": "engineering",
        "label": "工程"
      }
    ],
    "units": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "pcs",
        "label": "个（pcs）"
      },
      {
        "value": "set",
        "label": "台"
      },
      {
        "value": "set2",
        "label": "套（set）"
      },
      {
        "value": "kg",
        "label": "千克（kg）"
      },
      {
        "value": "m",
        "label": "米（m）"
      },
      {
        "value": "box",
        "label": "箱（box）"
      },
      {
        "value": "srv",
        "label": "次（srv）"
      }
    ],
    "materialTypes": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "raw",
        "label": "原材料"
      },
      {
        "value": "semi",
        "label": "半成品"
      },
      {
        "value": "finished",
        "label": "成品"
      },
      {
        "value": "equipment",
        "label": "设备"
      },
      {
        "value": "spare",
        "label": "备件"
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
      "materialCode": "DEMO_MAT_01",
      "materialName": "示例物料 01",
      "categoryId": "raw",
      "categoryLabel": "原材料",
      "categoryPath": "示例路径 / 示例品类",
      "spec": "规格示例 A",
      "model": "型号示例 01",
      "brand": "示例品牌 01",
      "unitId": "pcs",
      "unitLabel": "个（pcs）",
      "unitPk": 1,
      "refPrice": "12.50",
      "materialType": "raw",
      "materialTypeLabel": "原材料",
      "erpCode": "ERP_DEMO_01",
      "status": "0",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "sourceType": "手工录入",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 2,
      "materialCode": "DEMO_MAT_02",
      "materialName": "示例物料 02",
      "categoryId": "electronic",
      "categoryLabel": "电子元器件",
      "categoryPath": "示例路径 / 示例品类",
      "spec": "规格示例 B",
      "model": "型号示例 02",
      "brand": "示例品牌 02",
      "unitId": "set",
      "unitLabel": "台",
      "unitPk": 2,
      "refPrice": "0.85",
      "materialType": "semi",
      "materialTypeLabel": "半成品",
      "erpCode": "ERP_DEMO_02",
      "status": "0",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "sourceType": "手工录入",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 3,
      "materialCode": "DEMO_MAT_03",
      "materialName": "示例物料 03",
      "categoryId": "hardware",
      "categoryLabel": "五金结构件",
      "categoryPath": "示例路径 / 示例品类",
      "spec": "规格示例 A",
      "model": "型号示例 03",
      "brand": "示例品牌 03",
      "unitId": "set2",
      "unitLabel": "套（set）",
      "unitPk": 3,
      "refPrice": "-",
      "materialType": "finished",
      "materialTypeLabel": "成品",
      "erpCode": "-",
      "status": "0",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "sourceType": "手工录入",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 4,
      "materialCode": "DEMO_MAT_04",
      "materialName": "示例物料 04",
      "categoryId": "packaging",
      "categoryLabel": "包装材料",
      "categoryPath": "示例路径 / 示例品类",
      "spec": "规格示例 B",
      "model": "型号示例 04",
      "brand": "-",
      "unitId": "kg",
      "unitLabel": "千克（kg）",
      "unitPk": 4,
      "refPrice": "12.50",
      "materialType": "equipment",
      "materialTypeLabel": "设备",
      "erpCode": "ERP_DEMO_04",
      "status": "0",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "sourceType": "手工录入",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 5,
      "materialCode": "DEMO_MAT_05",
      "materialName": "示例物料 05",
      "categoryId": "asset",
      "categoryLabel": "设备资产",
      "categoryPath": "示例路径 / 示例品类",
      "spec": "规格示例 A",
      "model": "型号示例 05",
      "brand": "示例品牌 05",
      "unitId": "m",
      "unitLabel": "米（m）",
      "unitPk": 5,
      "refPrice": "0.85",
      "materialType": "spare",
      "materialTypeLabel": "备件",
      "erpCode": "ERP_DEMO_05",
      "status": "0",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "sourceType": "手工录入",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 6,
      "materialCode": "DEMO_MAT_06",
      "materialName": "示例物料 06",
      "categoryId": "equipment",
      "categoryLabel": "生产设备",
      "categoryPath": "示例路径 / 示例品类",
      "spec": "规格示例 B",
      "model": "型号示例 06",
      "brand": "示例品牌 06",
      "unitId": "box",
      "unitLabel": "箱（box）",
      "unitPk": 6,
      "refPrice": "-",
      "materialType": "raw",
      "materialTypeLabel": "原材料",
      "erpCode": "-",
      "status": "0",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "sourceType": "手工录入",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 7,
      "materialCode": "DEMO_MAT_07",
      "materialName": "示例物料 07",
      "categoryId": "service",
      "categoryLabel": "服务",
      "categoryPath": "示例路径 / 示例品类",
      "spec": "规格示例 A",
      "model": "型号示例 07",
      "brand": "示例品牌 07",
      "unitId": "srv",
      "unitLabel": "次（srv）",
      "unitPk": 7,
      "refPrice": "12.50",
      "materialType": "semi",
      "materialTypeLabel": "半成品",
      "erpCode": "ERP_DEMO_07",
      "status": "0",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "sourceType": "手工录入",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 8,
      "materialCode": "DEMO_MAT_08",
      "materialName": "示例物料 08",
      "categoryId": "engineering",
      "categoryLabel": "工程",
      "categoryPath": "示例路径 / 示例品类",
      "spec": "规格示例 B",
      "model": "型号示例 08",
      "brand": "-",
      "unitId": "pcs",
      "unitLabel": "个（pcs）",
      "unitPk": 8,
      "refPrice": "0.85",
      "materialType": "finished",
      "materialTypeLabel": "成品",
      "erpCode": "ERP_DEMO_08",
      "status": "0",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "sourceType": "手工录入",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 9,
      "materialCode": "DEMO_MAT_09",
      "materialName": "示例物料 09",
      "categoryId": "raw",
      "categoryLabel": "原材料",
      "categoryPath": "示例路径 / 示例品类",
      "spec": "规格示例 A",
      "model": "型号示例 09",
      "brand": "示例品牌 09",
      "unitId": "set",
      "unitLabel": "台",
      "unitPk": 9,
      "refPrice": "-",
      "materialType": "equipment",
      "materialTypeLabel": "设备",
      "erpCode": "-",
      "status": "0",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "sourceType": "手工录入",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 10,
      "materialCode": "DEMO_MAT_10",
      "materialName": "示例物料 10",
      "categoryId": "electronic",
      "categoryLabel": "电子元器件",
      "categoryPath": "示例路径 / 示例品类",
      "spec": "规格示例 B",
      "model": "型号示例 10",
      "brand": "示例品牌 10",
      "unitId": "set2",
      "unitLabel": "套（set）",
      "unitPk": 10,
      "refPrice": "12.50",
      "materialType": "spare",
      "materialTypeLabel": "备件",
      "erpCode": "ERP_DEMO_10",
      "status": "0",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "sourceType": "手工录入",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 11,
      "materialCode": "DEMO_MAT_11",
      "materialName": "示例物料 11",
      "categoryId": "hardware",
      "categoryLabel": "五金结构件",
      "categoryPath": "示例路径 / 示例品类",
      "spec": "规格示例 A",
      "model": "型号示例 11",
      "brand": "示例品牌 11",
      "unitId": "kg",
      "unitLabel": "千克（kg）",
      "unitPk": 11,
      "refPrice": "0.85",
      "materialType": "raw",
      "materialTypeLabel": "原材料",
      "erpCode": "ERP_DEMO_11",
      "status": "1",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "sourceType": "手工录入",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    },
    {
      "id": 12,
      "materialCode": "DEMO_MAT_12",
      "materialName": "示例物料 12",
      "categoryId": "packaging",
      "categoryLabel": "包装材料",
      "categoryPath": "示例路径 / 示例品类",
      "spec": "规格示例 B",
      "model": "型号示例 12",
      "brand": "-",
      "unitId": "m",
      "unitLabel": "米（m）",
      "unitPk": 12,
      "refPrice": "-",
      "materialType": "semi",
      "materialTypeLabel": "半成品",
      "erpCode": "-",
      "status": "1",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "sourceType": "手工录入",
      "creator": "示例创建者",
      "updater": "-",
      "updatedAt": "-",
      "demo": true
    }
  ],
  "form": {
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
        "value": "hardware",
        "label": "五金结构件"
      },
      {
        "value": "packaging",
        "label": "包装材料"
      },
      {
        "value": "asset",
        "label": "设备资产"
      },
      {
        "value": "equipment",
        "label": "生产设备"
      },
      {
        "value": "service",
        "label": "服务"
      },
      {
        "value": "engineering",
        "label": "工程"
      }
    ],
    "unitOptions": [
      {
        "value": "pcs",
        "label": "个（pcs）"
      },
      {
        "value": "set",
        "label": "台"
      },
      {
        "value": "set2",
        "label": "套（set）"
      },
      {
        "value": "kg",
        "label": "千克（kg）"
      },
      {
        "value": "m",
        "label": "米（m）"
      },
      {
        "value": "box",
        "label": "箱（box）"
      },
      {
        "value": "srv",
        "label": "次（srv）"
      }
    ],
    "typeOptions": [
      {
        "value": "raw",
        "label": "原材料"
      },
      {
        "value": "semi",
        "label": "半成品"
      },
      {
        "value": "finished",
        "label": "成品"
      },
      {
        "value": "equipment",
        "label": "设备"
      },
      {
        "value": "spare",
        "label": "备件"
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
    "drawerId": "material-drawer",
    "title": "物料详情",
    "notice": "参考价格为物料档案上的参考值，不是采购成交价；来源类型由后端返回（手工录入 / ERP 同步），后端无来源字典。后端物料档案没有库存、采购、在途/未交付、报价数据接口，也没有物料级辅助单位/换算系数/精度字段；本页不展示上述数据。辅助单位与换算关系在「计量单位」中维护。"
  },
  "moreMenu": null,
  "demo": true
});

  global.SRM_R5_BATCH2B_DEMO = global.SRM_R5_BATCH2B_DEMO || {};
  global.SRM_R5_BATCH2B_DEMO['base-material'] = DEMO;
})(window);
