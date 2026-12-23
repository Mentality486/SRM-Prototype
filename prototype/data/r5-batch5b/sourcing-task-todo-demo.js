/* ==========================================================================
   MING SRM · R5 Batch 5B demo data · sourcing-task-todo (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH5B_DEMO['sourcing-task-todo'].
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
  "filters": null,
  "emptyText": "当前没有分配给我或可认领的审批任务",
  "rows": [
    {
      "id": 1,
      "projectNo": "DEMO_SP_0001",
      "projectName": "示例寻源项目 01",
      "sourcingMode": "open",
      "sourcingModeLabel": "公开询价",
      "owner": "示例负责人 A",
      "projectStatus": "pending",
      "projectStatusLabel": "审批中",
      "approvalNode": "示例审批节点 A",
      "handler": "示例办理人 01",
      "submitTime": "2026-12-20 10:01:00（示例）",
      "taskArriveTime": "2026-12-20 10:06:00（示例）",
      "demo": true
    },
    {
      "id": 2,
      "projectNo": "DEMO_SP_0002",
      "projectName": "示例寻源项目 02",
      "sourcingMode": "targeted",
      "sourcingModeLabel": "定向询价",
      "owner": "示例负责人 B",
      "projectStatus": "pending",
      "projectStatusLabel": "审批中",
      "approvalNode": "示例审批节点 B",
      "handler": "示例办理人 01",
      "submitTime": "2026-12-20 10:02:00（示例）",
      "taskArriveTime": "2026-12-20 10:07:00（示例）",
      "demo": true
    },
    {
      "id": 3,
      "projectNo": "DEMO_SP_0003",
      "projectName": "示例寻源项目 03",
      "sourcingMode": "negotiation",
      "sourcingModeLabel": "竞争性谈判",
      "owner": "示例负责人 A",
      "projectStatus": "pending",
      "projectStatusLabel": "审批中",
      "approvalNode": "示例审批节点 A",
      "handler": "-",
      "submitTime": "2026-12-20 10:03:00（示例）",
      "taskArriveTime": "2026-12-20 10:08:00（示例）",
      "demo": true
    },
    {
      "id": 4,
      "projectNo": "DEMO_SP_0004",
      "projectName": "示例寻源项目 04",
      "sourcingMode": "bidding",
      "sourcingModeLabel": "竞价采购",
      "owner": "示例负责人 B",
      "projectStatus": "pending",
      "projectStatusLabel": "审批中",
      "approvalNode": "示例审批节点 B",
      "handler": "示例办理人 01",
      "submitTime": "2026-12-20 10:04:00（示例）",
      "taskArriveTime": "2026-12-20 10:09:00（示例）",
      "demo": true
    },
    {
      "id": 5,
      "projectNo": "DEMO_SP_0005",
      "projectName": "示例寻源项目 05",
      "sourcingMode": "tender",
      "sourcingModeLabel": "招标采购",
      "owner": "示例负责人 A",
      "projectStatus": "review",
      "projectStatusLabel": "评审中",
      "approvalNode": "示例审批节点 A",
      "handler": "示例办理人 01",
      "submitTime": "2026-12-20 10:05:00（示例）",
      "taskArriveTime": "2026-12-20 10:10:00（示例）",
      "demo": true
    },
    {
      "id": 6,
      "projectNo": "DEMO_SP_0006",
      "projectName": "示例寻源项目 06",
      "sourcingMode": "single",
      "sourcingModeLabel": "单一来源",
      "owner": "示例负责人 B",
      "projectStatus": "review",
      "projectStatusLabel": "评审中",
      "approvalNode": "示例审批节点 B",
      "handler": "-",
      "submitTime": "2026-12-20 10:06:00（示例）",
      "taskArriveTime": "2026-12-20 10:11:00（示例）",
      "demo": true
    },
    {
      "id": 7,
      "projectNo": "DEMO_SP_0007",
      "projectName": "示例寻源项目 07",
      "sourcingMode": "open",
      "sourcingModeLabel": "公开询价",
      "owner": "示例负责人 A",
      "projectStatus": "review",
      "projectStatusLabel": "评审中",
      "approvalNode": "示例审批节点 A",
      "handler": "示例办理人 01",
      "submitTime": "2026-12-20 10:07:00（示例）",
      "taskArriveTime": "2026-12-20 10:12:00（示例）",
      "demo": true
    },
    {
      "id": 8,
      "projectNo": "DEMO_SP_0008",
      "projectName": "示例寻源项目 08",
      "sourcingMode": "targeted",
      "sourcingModeLabel": "定向询价",
      "owner": "示例负责人 B",
      "projectStatus": "review",
      "projectStatusLabel": "评审中",
      "approvalNode": "示例审批节点 B",
      "handler": "示例办理人 01",
      "submitTime": "2026-12-20 10:08:00（示例）",
      "taskArriveTime": "2026-12-20 10:13:00（示例）",
      "demo": true
    },
    {
      "id": 9,
      "projectNo": "DEMO_SP_0009",
      "projectName": "示例寻源项目 09",
      "sourcingMode": "negotiation",
      "sourcingModeLabel": "竞争性谈判",
      "owner": "示例负责人 A",
      "projectStatus": "published",
      "projectStatusLabel": "已发布",
      "approvalNode": "示例审批节点 A",
      "handler": "-",
      "submitTime": "2026-12-20 10:09:00（示例）",
      "taskArriveTime": "2026-12-20 10:14:00（示例）",
      "demo": true
    },
    {
      "id": 10,
      "projectNo": "DEMO_SP_0010",
      "projectName": "示例寻源项目 10",
      "sourcingMode": "bidding",
      "sourcingModeLabel": "竞价采购",
      "owner": "示例负责人 B",
      "projectStatus": "published",
      "projectStatusLabel": "已发布",
      "approvalNode": "示例审批节点 B",
      "handler": "示例办理人 01",
      "submitTime": "2026-12-20 10:10:00（示例）",
      "taskArriveTime": "2026-12-20 10:15:00（示例）",
      "demo": true
    },
    {
      "id": 11,
      "projectNo": "DEMO_SP_0011",
      "projectName": "示例寻源项目 11",
      "sourcingMode": "tender",
      "sourcingModeLabel": "招标采购",
      "owner": "示例负责人 A",
      "projectStatus": "published",
      "projectStatusLabel": "已发布",
      "approvalNode": "示例审批节点 A",
      "handler": "示例办理人 01",
      "submitTime": "2026-12-20 10:11:00（示例）",
      "taskArriveTime": "2026-12-20 10:16:00（示例）",
      "demo": true
    },
    {
      "id": 12,
      "projectNo": "DEMO_SP_0012",
      "projectName": "示例寻源项目 12",
      "sourcingMode": "single",
      "sourcingModeLabel": "单一来源",
      "owner": "示例负责人 B",
      "projectStatus": "published",
      "projectStatusLabel": "已发布",
      "approvalNode": "示例审批节点 B",
      "handler": "-",
      "submitTime": "2026-12-20 10:12:00（示例）",
      "taskArriveTime": "2026-12-20 10:17:00（示例）",
      "demo": true
    }
  ],
  "form": {},
  "detail": null,
  "moreMenu": null,
  "meta": {
    "isDemo": true,
    "label": "DEMO 演示数据",
    "asOf": "示例日期 2026-12-24",
    "note": "仅用于本地静态原型演示，不代表真实 SRM 数据或业务规则",
    "demo": true
  },
  "demo": true
});

  global.SRM_R5_BATCH5B_DEMO = global.SRM_R5_BATCH5B_DEMO || {};
  global.SRM_R5_BATCH5B_DEMO['sourcing-task-todo'] = DEMO;
})(window);
