/* ==========================================================================
   MING SRM · R5 Batch 4A demo data · supplier-cooperation (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH4_DEMO['supplier-cooperation'].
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
    "categories": [
      {
        "value": "",
        "label": "全部品类"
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
    "factories": [
      {
        "value": "",
        "label": "全部工厂"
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
    "coopStatus": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "active",
        "label": "有效"
      },
      {
        "value": "paused",
        "label": "暂停"
      },
      {
        "value": "terminated",
        "label": "终止"
      }
    ]
  },
  "rows": [
    {
      "id": 1,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "category": "raw",
      "categoryLabel": "原材料",
      "factory": "f1",
      "factoryLabel": "示例工厂 A",
      "coopStatus": "active",
      "coopStatusLabel": "有效",
      "coopDetailLabel": "正常合作",
      "effectiveDate": "2026-01-01",
      "expireDate": "-",
      "sourceApplyNo": "DEMO_SA_0001",
      "createdAt": "2026-12-11 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 2,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "category": "electronic",
      "categoryLabel": "电子元器件",
      "factory": "f2",
      "factoryLabel": "示例工厂 B",
      "coopStatus": "active",
      "coopStatusLabel": "有效",
      "coopDetailLabel": "正常合作",
      "effectiveDate": "2026-03-01",
      "expireDate": "-",
      "sourceApplyNo": "DEMO_SA_0002",
      "createdAt": "2026-12-12 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 3,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "category": "equipment",
      "categoryLabel": "生产设备",
      "factory": "f1",
      "factoryLabel": "示例工厂 A",
      "coopStatus": "active",
      "coopStatusLabel": "有效",
      "coopDetailLabel": "正常合作",
      "effectiveDate": "2026-01-01",
      "expireDate": "2026-12-31",
      "sourceApplyNo": "DEMO_SA_0003",
      "createdAt": "2026-12-13 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 4,
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "category": "asset",
      "categoryLabel": "设备资产",
      "factory": "f2",
      "factoryLabel": "示例工厂 B",
      "coopStatus": "active",
      "coopStatusLabel": "有效",
      "coopDetailLabel": "正常合作",
      "effectiveDate": "2026-03-01",
      "expireDate": "-",
      "sourceApplyNo": "DEMO_SA_0004",
      "createdAt": "2026-12-14 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 5,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "category": "hardware",
      "categoryLabel": "五金结构件",
      "factory": "f1",
      "factoryLabel": "示例工厂 A",
      "coopStatus": "active",
      "coopStatusLabel": "有效",
      "coopDetailLabel": "正常合作",
      "effectiveDate": "2026-01-01",
      "expireDate": "-",
      "sourceApplyNo": "DEMO_SA_0005",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 6,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "category": "service",
      "categoryLabel": "服务",
      "factory": "f2",
      "factoryLabel": "示例工厂 B",
      "coopStatus": "active",
      "coopStatusLabel": "有效",
      "coopDetailLabel": "正常合作",
      "effectiveDate": "2026-03-01",
      "expireDate": "2026-12-31",
      "sourceApplyNo": "DEMO_SA_0006",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 7,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "category": "packaging",
      "categoryLabel": "包装材料",
      "factory": "f1",
      "factoryLabel": "示例工厂 A",
      "coopStatus": "active",
      "coopStatusLabel": "有效",
      "coopDetailLabel": "正常合作",
      "effectiveDate": "2026-01-01",
      "expireDate": "-",
      "sourceApplyNo": "DEMO_SA_0007",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 8,
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "category": "engineering",
      "categoryLabel": "工程",
      "factory": "f2",
      "factoryLabel": "示例工厂 B",
      "coopStatus": "active",
      "coopStatusLabel": "有效",
      "coopDetailLabel": "正常合作",
      "effectiveDate": "2026-03-01",
      "expireDate": "-",
      "sourceApplyNo": "DEMO_SA_0008",
      "createdAt": "2026-12-10 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 9,
      "supplierId": "s1",
      "supplierLabel": "示例供应商 01",
      "category": "raw",
      "categoryLabel": "原材料",
      "factory": "f1",
      "factoryLabel": "示例工厂 A",
      "coopStatus": "paused",
      "coopStatusLabel": "暂停",
      "coopDetailLabel": "暂停合作",
      "effectiveDate": "2026-01-01",
      "expireDate": "2026-12-31",
      "sourceApplyNo": "DEMO_SA_0009",
      "createdAt": "2026-12-11 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 10,
      "supplierId": "s2",
      "supplierLabel": "示例供应商 02",
      "category": "electronic",
      "categoryLabel": "电子元器件",
      "factory": "f2",
      "factoryLabel": "示例工厂 B",
      "coopStatus": "paused",
      "coopStatusLabel": "暂停",
      "coopDetailLabel": "暂停合作",
      "effectiveDate": "2026-03-01",
      "expireDate": "-",
      "sourceApplyNo": "DEMO_SA_0010",
      "createdAt": "2026-12-12 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 11,
      "supplierId": "s3",
      "supplierLabel": "示例供应商 03",
      "category": "equipment",
      "categoryLabel": "生产设备",
      "factory": "f1",
      "factoryLabel": "示例工厂 A",
      "coopStatus": "terminated",
      "coopStatusLabel": "终止",
      "coopDetailLabel": "终止合作",
      "effectiveDate": "2026-01-01",
      "expireDate": "-",
      "sourceApplyNo": "DEMO_SA_0011",
      "createdAt": "2026-12-13 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
      "demo": true
    },
    {
      "id": 12,
      "supplierId": "s4",
      "supplierLabel": "示例供应商 04",
      "category": "asset",
      "categoryLabel": "设备资产",
      "factory": "f2",
      "factoryLabel": "示例工厂 B",
      "coopStatus": "terminated",
      "coopStatusLabel": "终止",
      "coopDetailLabel": "终止合作",
      "effectiveDate": "2026-03-01",
      "expireDate": "2026-12-31",
      "sourceApplyNo": "DEMO_SA_0012",
      "createdAt": "2026-12-14 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "creator": "示例创建者",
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
    ],
    "coopStatusOptions": [
      {
        "value": "active",
        "label": "有效"
      },
      {
        "value": "paused",
        "label": "暂停"
      },
      {
        "value": "terminated",
        "label": "终止"
      }
    ]
  },
  "tagMaps": {
    "coopMap": {
      "active": {
        "label": "有效",
        "cls": "tag-success"
      },
      "paused": {
        "label": "暂停",
        "cls": "tag-warning"
      },
      "terminated": {
        "label": "终止",
        "cls": "tag-danger"
      }
    }
  },
  "detailTagMaps": {
    "coopDetailMap": {
      "active": {
        "label": "正常合作",
        "cls": "tag-success"
      },
      "paused": {
        "label": "暂停合作",
        "cls": "tag-warning"
      },
      "terminated": {
        "label": "终止合作",
        "cls": "tag-danger"
      }
    }
  },
  "detail": {
    "kind": "drawer",
    "drawerId": "cooperation-drawer",
    "title": "合作关系详情",
    "width": 520,
    "fields": [
      {
        "key": "supplierLabel",
        "label": "供应商"
      },
      {
        "key": "categoryLabel",
        "label": "采购品类"
      },
      {
        "key": "factoryLabel",
        "label": "合作工厂"
      },
      {
        "key": "coopStatus",
        "label": "合作状态",
        "type": "tagMap",
        "map": "coopDetailMap"
      },
      {
        "key": "effectiveDate",
        "label": "生效日期"
      },
      {
        "key": "expireDate",
        "label": "失效日期"
      },
      {
        "key": "sourceApplyNo",
        "label": "来源准入单",
        "type": "noteLink",
        "action": "sourceAdmission",
        "mono": true
      },
      {
        "key": "remark",
        "label": "备注"
      },
      {
        "key": "creator",
        "label": "创建者"
      },
      {
        "key": "createdAt",
        "label": "创建时间",
        "mono": true
      }
    ]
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
  global.SRM_R5_BATCH4_DEMO['supplier-cooperation'] = DEMO;
})(window);
