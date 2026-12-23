/* ==========================================================================
   MING SRM · R5 Batch 3 demo data · system-log-operlog (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH3_DEMO['system-log-operlog'].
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
        "value": "success",
        "label": "成功"
      },
      {
        "value": "fail",
        "label": "失败"
      }
    ]
  },
  "rows": [
    {
      "id": 1,
      "moduleName": "示例模块 01",
      "bizType": "add",
      "bizTypeLabel": "新增",
      "httpMethod": "POST",
      "method": "demo.example.DemoController.action01",
      "operator": "示例操作员 01",
      "ip": "192.0.2.10",
      "status": "success",
      "statusLabel": "成功",
      "time": "2026-12-20 10:07:13（示例）",
      "url": "/demo/resource/01",
      "requestParams": "[\"demo\",{\"id\":1}]",
      "responseResult": "{\"code\":0}（示例）",
      "errorMessage": "-",
      "demo": true
    },
    {
      "id": 2,
      "moduleName": "示例模块 02",
      "bizType": "add",
      "bizTypeLabel": "新增",
      "httpMethod": "POST",
      "method": "demo.example.DemoController.action02",
      "operator": "示例操作员 02",
      "ip": "192.0.2.11",
      "status": "success",
      "statusLabel": "成功",
      "time": "2026-12-19 11:14:26（示例）",
      "url": "/demo/resource/02",
      "requestParams": "[\"demo\",{\"id\":2}]",
      "responseResult": "{\"code\":0}（示例）",
      "errorMessage": "-",
      "demo": true
    },
    {
      "id": 3,
      "moduleName": "示例模块 03",
      "bizType": "add",
      "bizTypeLabel": "新增",
      "httpMethod": "POST",
      "method": "demo.example.DemoController.action03",
      "operator": "示例操作员 03",
      "ip": "192.0.2.10",
      "status": "success",
      "statusLabel": "成功",
      "time": "2026-12-21 12:21:39（示例）",
      "url": "/demo/resource/03",
      "requestParams": "[\"demo\",{\"id\":3}]",
      "responseResult": "{\"code\":0}（示例）",
      "errorMessage": "-",
      "demo": true
    },
    {
      "id": 4,
      "moduleName": "示例模块 04",
      "bizType": "add",
      "bizTypeLabel": "新增",
      "httpMethod": "POST",
      "method": "demo.example.DemoController.action04",
      "operator": "示例操作员 04",
      "ip": "192.0.2.11",
      "status": "success",
      "statusLabel": "成功",
      "time": "2026-12-20 13:28:52（示例）",
      "url": "/demo/resource/04",
      "requestParams": "[\"demo\",{\"id\":4}]",
      "responseResult": "{\"code\":0}（示例）",
      "errorMessage": "-",
      "demo": true
    },
    {
      "id": 5,
      "moduleName": "示例模块 05",
      "bizType": "edit",
      "bizTypeLabel": "修改",
      "httpMethod": "POST",
      "method": "demo.example.DemoController.action05",
      "operator": "示例操作员 05",
      "ip": "192.0.2.10",
      "status": "success",
      "statusLabel": "成功",
      "time": "2026-12-19 14:35:05（示例）",
      "url": "/demo/resource/05",
      "requestParams": "[\"demo\",{\"id\":5}]",
      "responseResult": "{\"code\":0}（示例）",
      "errorMessage": "-",
      "demo": true
    },
    {
      "id": 6,
      "moduleName": "示例模块 06",
      "bizType": "edit",
      "bizTypeLabel": "修改",
      "httpMethod": "POST",
      "method": "demo.example.DemoController.action06",
      "operator": "示例操作员 06",
      "ip": "192.0.2.11",
      "status": "success",
      "statusLabel": "成功",
      "time": "2026-12-21 15:42:18（示例）",
      "url": "/demo/resource/06",
      "requestParams": "[\"demo\",{\"id\":6}]",
      "responseResult": "{\"code\":0}（示例）",
      "errorMessage": "-",
      "demo": true
    },
    {
      "id": 7,
      "moduleName": "示例模块 07",
      "bizType": "edit",
      "bizTypeLabel": "修改",
      "httpMethod": "POST",
      "method": "demo.example.DemoController.action07",
      "operator": "示例操作员 07",
      "ip": "192.0.2.10",
      "status": "success",
      "statusLabel": "成功",
      "time": "2026-12-20 16:49:31（示例）",
      "url": "/demo/resource/07",
      "requestParams": "[\"demo\",{\"id\":7}]",
      "responseResult": "{\"code\":0}（示例）",
      "errorMessage": "-",
      "demo": true
    },
    {
      "id": 8,
      "moduleName": "示例模块 08",
      "bizType": "edit",
      "bizTypeLabel": "修改",
      "httpMethod": "POST",
      "method": "demo.example.DemoController.action08",
      "operator": "示例操作员 08",
      "ip": "192.0.2.11",
      "status": "success",
      "statusLabel": "成功",
      "time": "2026-12-19 09:56:44（示例）",
      "url": "/demo/resource/08",
      "requestParams": "[\"demo\",{\"id\":8}]",
      "responseResult": "{\"code\":0}（示例）",
      "errorMessage": "-",
      "demo": true
    },
    {
      "id": 9,
      "moduleName": "示例模块 09",
      "bizType": "remove",
      "bizTypeLabel": "删除",
      "httpMethod": "DELETE",
      "method": "demo.example.DemoController.action09",
      "operator": "示例操作员 09",
      "ip": "192.0.2.10",
      "status": "fail",
      "statusLabel": "失败",
      "time": "2026-12-21 10:03:57（示例）",
      "url": "/demo/resource/09",
      "requestParams": "[\"demo\",{\"id\":9}]",
      "responseResult": "-",
      "errorMessage": "示例错误：当前状态不允许该操作（DEMO）",
      "demo": true
    },
    {
      "id": 10,
      "moduleName": "示例模块 10",
      "bizType": "remove",
      "bizTypeLabel": "删除",
      "httpMethod": "DELETE",
      "method": "demo.example.DemoController.action10",
      "operator": "示例操作员 10",
      "ip": "192.0.2.11",
      "status": "fail",
      "statusLabel": "失败",
      "time": "2026-12-20 11:10:10（示例）",
      "url": "/demo/resource/10",
      "requestParams": "[\"demo\",{\"id\":10}]",
      "responseResult": "-",
      "errorMessage": "示例错误：当前状态不允许该操作（DEMO）",
      "demo": true
    },
    {
      "id": 11,
      "moduleName": "示例模块 11",
      "bizType": "remove",
      "bizTypeLabel": "删除",
      "httpMethod": "DELETE",
      "method": "demo.example.DemoController.action11",
      "operator": "示例操作员 11",
      "ip": "192.0.2.10",
      "status": "fail",
      "statusLabel": "失败",
      "time": "2026-12-19 12:17:23（示例）",
      "url": "/demo/resource/11",
      "requestParams": "[\"demo\",{\"id\":11}]",
      "responseResult": "-",
      "errorMessage": "示例错误：当前状态不允许该操作（DEMO）",
      "demo": true
    },
    {
      "id": 12,
      "moduleName": "示例模块 12",
      "bizType": "remove",
      "bizTypeLabel": "删除",
      "httpMethod": "DELETE",
      "method": "demo.example.DemoController.action12",
      "operator": "示例操作员 12",
      "ip": "192.0.2.11",
      "status": "fail",
      "statusLabel": "失败",
      "time": "2026-12-21 13:24:36（示例）",
      "url": "/demo/resource/12",
      "requestParams": "[\"demo\",{\"id\":12}]",
      "responseResult": "-",
      "errorMessage": "示例错误：当前状态不允许该操作（DEMO）",
      "demo": true
    }
  ],
  "form": {},
  "detail": {
    "kind": "dialog",
    "dialogId": "operlog-detail-dialog",
    "title": "操作日志详情",
    "titleId": "operlog-detail-title",
    "width": 760,
    "fields": [
      {
        "key": "moduleName",
        "label": "模块"
      },
      {
        "key": "bizType",
        "label": "业务类型",
        "type": "tagMap",
        "map": "bizTypeMap"
      },
      {
        "key": "method",
        "label": "方法",
        "col": "full",
        "mono": true
      },
      {
        "key": "httpMethod",
        "label": "请求方式"
      },
      {
        "key": "operator",
        "label": "操作人"
      },
      {
        "key": "ip",
        "label": "IP",
        "mono": true
      },
      {
        "key": "url",
        "label": "URL",
        "col": "full",
        "mono": true
      },
      {
        "key": "status",
        "label": "状态",
        "type": "status"
      },
      {
        "key": "time",
        "label": "时间"
      },
      {
        "key": "requestParams",
        "label": "请求参数",
        "col": "full",
        "mono": true,
        "scroll": true
      },
      {
        "key": "responseResult",
        "label": "返回结果",
        "col": "full",
        "mono": true
      },
      {
        "key": "errorMessage",
        "label": "错误信息",
        "col": "full",
        "mono": true
      }
    ]
  },
  "moreMenu": null,
  "demo": true
});

  global.SRM_R5_BATCH3_DEMO = global.SRM_R5_BATCH3_DEMO || {};
  global.SRM_R5_BATCH3_DEMO['system-log-operlog'] = DEMO;
})(window);
