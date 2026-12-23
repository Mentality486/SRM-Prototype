/* ==========================================================================
   MING SRM · R5 Batch 3 demo data · system-menu (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH3_DEMO['system-menu'].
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
      "parentId": null,
      "menuName": "示例工作台",
      "icon": "i-grid",
      "order": 1,
      "menuType": "dir",
      "typeLabel": "目录",
      "perm": "",
      "route": "demo-workbench",
      "component": "",
      "status": "0",
      "demo": true
    },
    {
      "id": 2,
      "parentId": 1,
      "menuName": "示例首页",
      "icon": "i-file-text",
      "order": 1,
      "menuType": "menu",
      "typeLabel": "菜单",
      "perm": "demo:home:list",
      "route": "index",
      "component": "demo/workbench/index",
      "status": "0",
      "demo": true
    },
    {
      "id": 3,
      "parentId": 2,
      "menuName": "示例查询",
      "icon": "",
      "order": 1,
      "menuType": "button",
      "typeLabel": "按钮",
      "perm": "demo:home:query",
      "route": "",
      "component": "",
      "status": "0",
      "demo": true
    },
    {
      "id": 4,
      "parentId": 2,
      "menuName": "示例新增",
      "icon": "",
      "order": 2,
      "menuType": "button",
      "typeLabel": "按钮",
      "perm": "demo:home:add",
      "route": "",
      "component": "",
      "status": "0",
      "demo": true
    },
    {
      "id": 5,
      "parentId": null,
      "menuName": "示例管理",
      "icon": "i-database",
      "order": 2,
      "menuType": "dir",
      "typeLabel": "目录",
      "perm": "",
      "route": "demo-manage",
      "component": "",
      "status": "0",
      "demo": true
    },
    {
      "id": 6,
      "parentId": 5,
      "menuName": "示例页面 A",
      "icon": "i-file-text",
      "order": 1,
      "menuType": "menu",
      "typeLabel": "菜单",
      "perm": "demo:pageA:list",
      "route": "page-a",
      "component": "demo/manage/pageA",
      "status": "0",
      "demo": true
    },
    {
      "id": 7,
      "parentId": 6,
      "menuName": "示例查询",
      "icon": "",
      "order": 1,
      "menuType": "button",
      "typeLabel": "按钮",
      "perm": "demo:pageA:query",
      "route": "",
      "component": "",
      "status": "0",
      "demo": true
    },
    {
      "id": 8,
      "parentId": 6,
      "menuName": "示例修改",
      "icon": "",
      "order": 2,
      "menuType": "button",
      "typeLabel": "按钮",
      "perm": "demo:pageA:edit",
      "route": "",
      "component": "",
      "status": "0",
      "demo": true
    },
    {
      "id": 9,
      "parentId": 6,
      "menuName": "示例删除",
      "icon": "",
      "order": 3,
      "menuType": "button",
      "typeLabel": "按钮",
      "perm": "demo:pageA:remove",
      "route": "",
      "component": "",
      "status": "0",
      "demo": true
    },
    {
      "id": 10,
      "parentId": 5,
      "menuName": "示例页面 B",
      "icon": "i-file-text",
      "order": 2,
      "menuType": "menu",
      "typeLabel": "菜单",
      "perm": "demo:pageB:list",
      "route": "page-b",
      "component": "demo/manage/pageB",
      "status": "0",
      "demo": true
    },
    {
      "id": 11,
      "parentId": null,
      "menuName": "示例配置",
      "icon": "i-database",
      "order": 3,
      "menuType": "dir",
      "typeLabel": "目录",
      "perm": "",
      "route": "demo-config",
      "component": "",
      "status": "0",
      "demo": true
    },
    {
      "id": 12,
      "parentId": 11,
      "menuName": "示例配置页",
      "icon": "i-database",
      "order": 1,
      "menuType": "menu",
      "typeLabel": "菜单",
      "perm": "demo:config:list",
      "route": "config-page",
      "component": "demo/config/page",
      "status": "1",
      "demo": true
    }
  ],
  "form": {
    "statusOptions": [
      {
        "value": "0",
        "label": "正常"
      },
      {
        "value": "1",
        "label": "停用"
      }
    ],
    "iconOptions": [
      {
        "value": "i-grid",
        "label": "网格（示例）"
      },
      {
        "value": "i-file-text",
        "label": "文件（示例）"
      },
      {
        "value": "i-database",
        "label": "数据（示例）"
      },
      {
        "value": "i-users",
        "label": "用户（示例）"
      },
      {
        "value": "i-bell",
        "label": "通知（示例）"
      },
      {
        "value": "i-wallet",
        "label": "钱包（示例）"
      }
    ]
  },
  "detail": null,
  "moreMenu": null,
  "demo": true
});

  global.SRM_R5_BATCH3_DEMO = global.SRM_R5_BATCH3_DEMO || {};
  global.SRM_R5_BATCH3_DEMO['system-menu'] = DEMO;
})(window);
