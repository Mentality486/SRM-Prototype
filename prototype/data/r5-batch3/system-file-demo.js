/* ==========================================================================
   MING SRM · R5 Batch 3 demo data · system-file (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH3_DEMO['system-file'].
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
  "filters": null,
  "rows": [
    {
      "id": 1,
      "fileName": "示例文件 01.xlsx",
      "fileType": "xlsx",
      "fileSize": "12.5 KB",
      "bizType": "示例业务",
      "storage": "minio",
      "uploadedAt": "2026-12-20 16:05:43（示例）",
      "demo": true
    }
  ],
  "form": {},
  "detail": null,
  "moreMenu": null,
  "demo": true
});

  global.SRM_R5_BATCH3_DEMO = global.SRM_R5_BATCH3_DEMO || {};
  global.SRM_R5_BATCH3_DEMO['system-file'] = DEMO;
})(window);
