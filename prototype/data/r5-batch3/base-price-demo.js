/* ==========================================================================
   MING SRM · R5 Batch 3 demo data · base-price (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH3_DEMO['base-price'].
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
    "materials": [
      {
        "value": "",
        "label": "全部"
      },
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
        "value": "production",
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
    "suppliers": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "s1",
        "label": "示例供应商 A"
      },
      {
        "value": "s2",
        "label": "示例供应商 B"
      },
      {
        "value": "s3",
        "label": "示例供应商 C"
      }
    ],
    "priceSources": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "ref",
        "label": "参考价(手工录入)"
      },
      {
        "value": "inquiry",
        "label": "询价价格"
      },
      {
        "value": "deal",
        "label": "历史成交价"
      },
      {
        "value": "agreement",
        "label": "协议价格"
      }
    ],
    "currencies": [
      {
        "value": "",
        "label": "全部"
      },
      {
        "value": "CNY",
        "label": "CNY 人民币"
      },
      {
        "value": "USD",
        "label": "USD 美元"
      },
      {
        "value": "EUR",
        "label": "EUR 欧元"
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
      "materialId": "m1",
      "materialCode": "DEMO_MAT_01",
      "materialName": "示例物料 01",
      "categoryId": "raw",
      "categoryLabel": "原材料",
      "specModel": "规格型号示例 01",
      "supplierId": "s1",
      "supplier": "示例供应商 A",
      "quoteUnit": "个（pcs）",
      "priceSourceValue": "ref",
      "priceSource": "参考价(手工录入)",
      "refPrice": "12.50",
      "currencyValue": "CNY",
      "currency": "CNY 人民币",
      "taxRate": "6.00%",
      "taxRateLabel": "6.00%",
      "taxIncluded": "0",
      "effectiveDate": "2026-01-01",
      "expireDate": "长期有效",
      "status": "0",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 2,
      "materialId": "m2",
      "materialCode": "DEMO_MAT_02",
      "materialName": "示例物料 02",
      "categoryId": "electronic",
      "categoryLabel": "电子元器件",
      "specModel": "规格型号示例 02",
      "supplierId": "s2",
      "supplier": "示例供应商 B",
      "quoteUnit": "台",
      "priceSourceValue": "inquiry",
      "priceSource": "询价价格",
      "refPrice": "0.85",
      "currencyValue": "USD",
      "currency": "USD 美元",
      "taxRate": "9.00%",
      "taxRateLabel": "9.00%",
      "taxIncluded": "0",
      "effectiveDate": "2026-01-01",
      "expireDate": "长期有效",
      "status": "0",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 3,
      "materialId": "m3",
      "materialCode": "DEMO_MAT_03",
      "materialName": "示例物料 03",
      "categoryId": "production",
      "categoryLabel": "生产设备",
      "specModel": "规格型号示例 03",
      "supplierId": "s3",
      "supplier": "示例供应商 C",
      "quoteUnit": "套（set）",
      "priceSourceValue": "deal",
      "priceSource": "历史成交价",
      "refPrice": "12.50",
      "currencyValue": "EUR",
      "currency": "EUR 欧元",
      "taxRate": "13.00%",
      "taxRateLabel": "13.00%",
      "taxIncluded": "1",
      "effectiveDate": "2026-01-01",
      "expireDate": "长期有效",
      "status": "0",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 4,
      "materialId": "m4",
      "materialCode": "DEMO_MAT_04",
      "materialName": "示例物料 04",
      "categoryId": "asset",
      "categoryLabel": "设备资产",
      "specModel": "规格型号示例 04",
      "supplierId": "",
      "supplier": "通用参考价",
      "quoteUnit": "千克（kg）",
      "priceSourceValue": "agreement",
      "priceSource": "协议价格",
      "refPrice": "0.85",
      "currencyValue": "CNY",
      "currency": "CNY 人民币",
      "taxRate": "6.00%",
      "taxRateLabel": "6.00%",
      "taxIncluded": "0",
      "effectiveDate": "2026-01-01",
      "expireDate": "2026-12-31",
      "status": "0",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 5,
      "materialId": "m1",
      "materialCode": "DEMO_MAT_01",
      "materialName": "示例物料 01",
      "categoryId": "hardware",
      "categoryLabel": "五金结构件",
      "specModel": "规格型号示例 05",
      "supplierId": "s2",
      "supplier": "示例供应商 B",
      "quoteUnit": "米（m）",
      "priceSourceValue": "ref",
      "priceSource": "参考价(手工录入)",
      "refPrice": "12.50",
      "currencyValue": "USD",
      "currency": "USD 美元",
      "taxRate": "9.00%",
      "taxRateLabel": "9.00%",
      "taxIncluded": "0",
      "effectiveDate": "2026-01-01",
      "expireDate": "长期有效",
      "status": "0",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 6,
      "materialId": "m2",
      "materialCode": "DEMO_MAT_02",
      "materialName": "示例物料 02",
      "categoryId": "service",
      "categoryLabel": "服务",
      "specModel": "规格型号示例 06",
      "supplierId": "s3",
      "supplier": "示例供应商 C",
      "quoteUnit": "个（pcs）",
      "priceSourceValue": "inquiry",
      "priceSource": "询价价格",
      "refPrice": "0.85",
      "currencyValue": "EUR",
      "currency": "EUR 欧元",
      "taxRate": "13.00%",
      "taxRateLabel": "13.00%",
      "taxIncluded": "1",
      "effectiveDate": "2026-01-01",
      "expireDate": "长期有效",
      "status": "0",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 7,
      "materialId": "m3",
      "materialCode": "DEMO_MAT_03",
      "materialName": "示例物料 03",
      "categoryId": "packaging",
      "categoryLabel": "包装材料",
      "specModel": "规格型号示例 07",
      "supplierId": "s1",
      "supplier": "示例供应商 A",
      "quoteUnit": "台",
      "priceSourceValue": "deal",
      "priceSource": "历史成交价",
      "refPrice": "12.50",
      "currencyValue": "CNY",
      "currency": "CNY 人民币",
      "taxRate": "6.00%",
      "taxRateLabel": "6.00%",
      "taxIncluded": "0",
      "effectiveDate": "2026-01-01",
      "expireDate": "长期有效",
      "status": "0",
      "createdAt": "2026-12-19 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 8,
      "materialId": "m4",
      "materialCode": "DEMO_MAT_04",
      "materialName": "示例物料 04",
      "categoryId": "engineering",
      "categoryLabel": "工程",
      "specModel": "规格型号示例 08",
      "supplierId": "",
      "supplier": "通用参考价",
      "quoteUnit": "套（set）",
      "priceSourceValue": "agreement",
      "priceSource": "协议价格",
      "refPrice": "0.85",
      "currencyValue": "USD",
      "currency": "USD 美元",
      "taxRate": "9.00%",
      "taxRateLabel": "9.00%",
      "taxIncluded": "0",
      "effectiveDate": "2026-01-01",
      "expireDate": "2026-12-31",
      "status": "0",
      "createdAt": "2026-12-18 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 9,
      "materialId": "m1",
      "materialCode": "DEMO_MAT_01",
      "materialName": "示例物料 01",
      "categoryId": "raw",
      "categoryLabel": "原材料",
      "specModel": "规格型号示例 09",
      "supplierId": "s3",
      "supplier": "示例供应商 C",
      "quoteUnit": "千克（kg）",
      "priceSourceValue": "ref",
      "priceSource": "参考价(手工录入)",
      "refPrice": "12.50",
      "currencyValue": "EUR",
      "currency": "EUR 欧元",
      "taxRate": "13.00%",
      "taxRateLabel": "13.00%",
      "taxIncluded": "1",
      "effectiveDate": "2026-01-01",
      "expireDate": "长期有效",
      "status": "0",
      "createdAt": "2026-12-17 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 10,
      "materialId": "m2",
      "materialCode": "DEMO_MAT_02",
      "materialName": "示例物料 02",
      "categoryId": "electronic",
      "categoryLabel": "电子元器件",
      "specModel": "规格型号示例 10",
      "supplierId": "s1",
      "supplier": "示例供应商 A",
      "quoteUnit": "米（m）",
      "priceSourceValue": "inquiry",
      "priceSource": "询价价格",
      "refPrice": "0.85",
      "currencyValue": "CNY",
      "currency": "CNY 人民币",
      "taxRate": "6.00%",
      "taxRateLabel": "6.00%",
      "taxIncluded": "0",
      "effectiveDate": "2026-01-01",
      "expireDate": "长期有效",
      "status": "0",
      "createdAt": "2026-12-16 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 11,
      "materialId": "m3",
      "materialCode": "DEMO_MAT_03",
      "materialName": "示例物料 03",
      "categoryId": "production",
      "categoryLabel": "生产设备",
      "specModel": "规格型号示例 11",
      "supplierId": "s2",
      "supplier": "示例供应商 B",
      "quoteUnit": "个（pcs）",
      "priceSourceValue": "deal",
      "priceSource": "历史成交价",
      "refPrice": "12.50",
      "currencyValue": "USD",
      "currency": "USD 美元",
      "taxRate": "9.00%",
      "taxRateLabel": "9.00%",
      "taxIncluded": "0",
      "effectiveDate": "2026-01-01",
      "expireDate": "长期有效",
      "status": "1",
      "createdAt": "2026-12-15 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    },
    {
      "id": 12,
      "materialId": "m4",
      "materialCode": "DEMO_MAT_04",
      "materialName": "示例物料 04",
      "categoryId": "asset",
      "categoryLabel": "设备资产",
      "specModel": "规格型号示例 12",
      "supplierId": "",
      "supplier": "通用参考价",
      "quoteUnit": "台",
      "priceSourceValue": "agreement",
      "priceSource": "协议价格",
      "refPrice": "0.85",
      "currencyValue": "EUR",
      "currency": "EUR 欧元",
      "taxRate": "13.00%",
      "taxRateLabel": "13.00%",
      "taxIncluded": "1",
      "effectiveDate": "2026-01-01",
      "expireDate": "2026-12-31",
      "status": "1",
      "createdAt": "2026-12-20 09:00:00（示例）",
      "remark": "示例备注（DEMO）",
      "demo": true
    }
  ],
  "form": {
    "materialOptions": [
      {
        "value": "m1",
        "label": "示例物料 01（DEMO）"
      },
      {
        "value": "m2",
        "label": "示例物料 02（DEMO）"
      },
      {
        "value": "m3",
        "label": "示例物料 03（DEMO）"
      },
      {
        "value": "m4",
        "label": "示例物料 04（DEMO）"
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
        "value": "production",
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
    "supplierOptions": [
      {
        "value": "",
        "label": "空 = 通用参考价"
      },
      {
        "value": "s1",
        "label": "示例供应商 A"
      },
      {
        "value": "s2",
        "label": "示例供应商 B"
      },
      {
        "value": "s3",
        "label": "示例供应商 C"
      }
    ],
    "unitOptions": [
      {
        "value": "个（pcs）",
        "label": "个（pcs）"
      },
      {
        "value": "台",
        "label": "台"
      },
      {
        "value": "套（set）",
        "label": "套（set）"
      },
      {
        "value": "千克（kg）",
        "label": "千克（kg）"
      },
      {
        "value": "米（m）",
        "label": "米（m）"
      }
    ],
    "priceSourceOptions": [
      {
        "value": "ref",
        "label": "参考价(手工录入)"
      },
      {
        "value": "inquiry",
        "label": "询价价格"
      },
      {
        "value": "deal",
        "label": "历史成交价"
      },
      {
        "value": "agreement",
        "label": "协议价格"
      }
    ],
    "currencyOptions": [
      {
        "value": "CNY",
        "label": "CNY 人民币"
      },
      {
        "value": "USD",
        "label": "USD 美元"
      },
      {
        "value": "EUR",
        "label": "EUR 欧元"
      }
    ],
    "taxRateOptions": [
      {
        "value": "6.00%",
        "label": "6.00%"
      },
      {
        "value": "9.00%",
        "label": "9.00%"
      },
      {
        "value": "13.00%",
        "label": "13.00%"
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
  "detail": null,
  "moreMenu": null,
  "demo": true
});

  global.SRM_R5_BATCH3_DEMO = global.SRM_R5_BATCH3_DEMO || {};
  global.SRM_R5_BATCH3_DEMO['base-price'] = DEMO;
})(window);
