/* ==========================================================================
   MING SRM · R5 Batch 3 demo data · system-log-loginlog (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH3_DEMO['system-log-loginlog'].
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
      "account": "demo_user_01",
      "ip": "192.0.2.10",
      "location": "示例地点 01",
      "browser": "Edge",
      "os": "Windows 11",
      "status": "success",
      "statusLabel": "成功",
      "message": "登录成功",
      "loginTime": "2026-12-20 09:11:17（示例）",
      "demo": true
    },
    {
      "id": 2,
      "account": "demo_user_02",
      "ip": "192.0.2.11",
      "location": "示例地点 02",
      "browser": "Chrome",
      "os": "Windows 10",
      "status": "success",
      "statusLabel": "成功",
      "message": "登录成功",
      "loginTime": "2026-12-19 10:22:34（示例）",
      "demo": true
    },
    {
      "id": 3,
      "account": "demo_user_03",
      "ip": "2001:db8::10",
      "location": "",
      "browser": "curl",
      "os": "Unknown",
      "status": "success",
      "statusLabel": "成功",
      "message": "登录成功",
      "loginTime": "2026-12-21 11:33:51（示例）",
      "demo": true
    },
    {
      "id": 4,
      "account": "demo_user_04",
      "ip": "192.0.2.10",
      "location": "示例地点 04",
      "browser": "Edge",
      "os": "Windows 11",
      "status": "fail",
      "statusLabel": "失败",
      "message": "示例消息：账号或密码错误（DEMO）",
      "loginTime": "2026-12-20 12:44:08（示例）",
      "demo": true
    },
    {
      "id": 5,
      "account": "demo_user_05",
      "ip": "192.0.2.11",
      "location": "示例地点 05",
      "browser": "Chrome",
      "os": "Windows 10",
      "status": "success",
      "statusLabel": "成功",
      "message": "登录成功",
      "loginTime": "2026-12-19 13:55:25（示例）",
      "demo": true
    },
    {
      "id": 6,
      "account": "demo_user_06",
      "ip": "2001:db8::10",
      "location": "示例地点 06",
      "browser": "curl",
      "os": "Unknown",
      "status": "success",
      "statusLabel": "成功",
      "message": "登录成功",
      "loginTime": "2026-12-21 14:06:42（示例）",
      "demo": true
    },
    {
      "id": 7,
      "account": "demo_user_07",
      "ip": "192.0.2.10",
      "location": "示例地点 07",
      "browser": "Edge",
      "os": "Windows 11",
      "status": "success",
      "statusLabel": "成功",
      "message": "登录成功",
      "loginTime": "2026-12-20 15:17:59（示例）",
      "demo": true
    },
    {
      "id": 8,
      "account": "demo_user_08",
      "ip": "192.0.2.11",
      "location": "",
      "browser": "Chrome",
      "os": "Windows 10",
      "status": "fail",
      "statusLabel": "失败",
      "message": "示例消息：账号或密码错误（DEMO）",
      "loginTime": "2026-12-19 16:28:16（示例）",
      "demo": true
    },
    {
      "id": 9,
      "account": "demo_user_09",
      "ip": "2001:db8::10",
      "location": "示例地点 09",
      "browser": "curl",
      "os": "Unknown",
      "status": "success",
      "statusLabel": "成功",
      "message": "登录成功",
      "loginTime": "2026-12-21 17:39:33（示例）",
      "demo": true
    },
    {
      "id": 10,
      "account": "demo_user_10",
      "ip": "192.0.2.10",
      "location": "示例地点 10",
      "browser": "Edge",
      "os": "Windows 11",
      "status": "success",
      "statusLabel": "成功",
      "message": "登录成功",
      "loginTime": "2026-12-20 08:50:50（示例）",
      "demo": true
    },
    {
      "id": 11,
      "account": "demo_user_11",
      "ip": "192.0.2.11",
      "location": "",
      "browser": "Chrome",
      "os": "Windows 10",
      "status": "success",
      "statusLabel": "成功",
      "message": "登录成功",
      "loginTime": "2026-12-19 09:01:07（示例）",
      "demo": true
    },
    {
      "id": 12,
      "account": "demo_user_12",
      "ip": "2001:db8::10",
      "location": "示例地点 12",
      "browser": "curl",
      "os": "Unknown",
      "status": "fail",
      "statusLabel": "失败",
      "message": "示例消息：账号或密码错误（DEMO）",
      "loginTime": "2026-12-21 10:12:24（示例）",
      "demo": true
    }
  ],
  "form": {},
  "detail": null,
  "moreMenu": null,
  "demo": true
});

  global.SRM_R5_BATCH3_DEMO = global.SRM_R5_BATCH3_DEMO || {};
  global.SRM_R5_BATCH3_DEMO['system-log-loginlog'] = DEMO;
})(window);
