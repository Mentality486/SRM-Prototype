/* ==========================================================================
   MING SRM · R5 Batch 5B demo data · sourcing-task-done (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   IIFE, deep-frozen; mounts window.SRM_R5_BATCH5B_DEMO['sourcing-task-done'].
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
  "emptyText": "当前没有我已办理的审批任务",
  "rows": [
    {
      "id": 1,
      "projectNo": "DEMO_SP_0001",
      "projectName": "示例寻源项目 01",
      "sourcingMode": "open",
      "sourcingModeLabel": "公开询价",
      "owner": "示例负责人 A",
      "projectStatus": "review",
      "projectStatusLabel": "评审中",
      "approvalNode": "示例审批节点 A",
      "handler": "示例办理人 01",
      "submitTime": "2026-12-20 10:01:00（示例）",
      "taskArriveTime": "2026-12-20 10:06:00（示例）",
      "doneTime": "2026-12-20 10:26:00（示例）",
      "doneLabel": "已办结",
      "approvalHistory": [
        {
          "node": "示例审批节点 A",
          "handler": "示例办理人 01",
          "action": "通过",
          "opinion": "示例审批意见（DEMO）",
          "time": "2026-12-20 10:31:00（示例）"
        },
        {
          "node": "示例审批节点 B",
          "handler": "示例办理人 02",
          "action": "通过",
          "opinion": "示例审批意见（DEMO）",
          "time": "2026-12-20 10:35:00（示例）"
        },
        {
          "node": "示例审批节点 A",
          "handler": "示例办理人 01",
          "action": "通过",
          "opinion": "示例审批意见（DEMO）",
          "time": "2026-12-20 10:40:00（示例）"
        }
      ],
      "demo": true
    },
    {
      "id": 2,
      "projectNo": "DEMO_SP_0002",
      "projectName": "示例寻源项目 02",
      "sourcingMode": "targeted",
      "sourcingModeLabel": "定向询价",
      "owner": "示例负责人 B",
      "projectStatus": "review",
      "projectStatusLabel": "评审中",
      "approvalNode": "示例审批节点 B",
      "handler": "示例办理人 02",
      "submitTime": "2026-12-20 10:02:00（示例）",
      "taskArriveTime": "2026-12-20 10:07:00（示例）",
      "doneTime": "2026-12-20 10:27:00（示例）",
      "doneLabel": "已办结",
      "approvalHistory": [
        {
          "node": "示例审批节点 A",
          "handler": "示例办理人 01",
          "action": "通过",
          "opinion": "示例审批意见（DEMO）",
          "time": "2026-12-20 10:32:00（示例）"
        },
        {
          "node": "示例审批节点 B",
          "handler": "示例办理人 02",
          "action": "驳回",
          "opinion": "示例驳回意见（DEMO）",
          "time": "2026-12-20 10:38:00（示例）"
        }
      ],
      "demo": true
    },
    {
      "id": 3,
      "projectNo": "DEMO_SP_0003",
      "projectName": "示例寻源项目 03",
      "sourcingMode": "negotiation",
      "sourcingModeLabel": "竞争性谈判",
      "owner": "示例负责人 A",
      "projectStatus": "awarded",
      "projectStatusLabel": "已定标",
      "approvalNode": "示例审批节点 A",
      "handler": "示例办理人 01",
      "submitTime": "2026-12-20 10:03:00（示例）",
      "taskArriveTime": "2026-12-20 10:08:00（示例）",
      "doneTime": "2026-12-20 10:28:00（示例）",
      "doneLabel": "已办结",
      "approvalHistory": [
        {
          "node": "示例审批节点 A",
          "handler": "示例办理人 01",
          "action": "通过",
          "opinion": "示例审批意见（DEMO）",
          "time": "2026-12-20 10:33:00（示例）"
        },
        {
          "node": "示例审批节点 B",
          "handler": "示例办理人 02",
          "action": "通过",
          "opinion": "示例审批意见（DEMO）",
          "time": "2026-12-20 10:39:00（示例）"
        }
      ],
      "demo": true
    },
    {
      "id": 4,
      "projectNo": "DEMO_SP_0004",
      "projectName": "示例寻源项目 04",
      "sourcingMode": "bidding",
      "sourcingModeLabel": "竞价采购",
      "owner": "示例负责人 B",
      "projectStatus": "review",
      "projectStatusLabel": "评审中",
      "approvalNode": "示例审批节点 B",
      "handler": "示例办理人 02",
      "submitTime": "2026-12-20 10:04:00（示例）",
      "taskArriveTime": "2026-12-20 10:09:00（示例）",
      "doneTime": "2026-12-20 10:29:00（示例）",
      "doneLabel": "已办结",
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 5,
      "projectNo": "DEMO_SP_0005",
      "projectName": "示例寻源项目 05",
      "sourcingMode": "tender",
      "sourcingModeLabel": "招标采购",
      "owner": "示例负责人 A",
      "projectStatus": "awarded",
      "projectStatusLabel": "已定标",
      "approvalNode": "示例审批节点 A",
      "handler": "示例办理人 01",
      "submitTime": "2026-12-20 10:05:00（示例）",
      "taskArriveTime": "2026-12-20 10:10:00（示例）",
      "doneTime": "2026-12-20 10:30:00（示例）",
      "doneLabel": "已办结",
      "approvalHistory": [],
      "demo": true
    },
    {
      "id": 6,
      "projectNo": "DEMO_SP_0006",
      "projectName": "示例寻源项目 06",
      "sourcingMode": "single",
      "sourcingModeLabel": "单一来源",
      "owner": "示例负责人 B",
      "projectStatus": "awarded",
      "projectStatusLabel": "已定标",
      "approvalNode": "示例审批节点 B",
      "handler": "示例办理人 02",
      "submitTime": "2026-12-20 10:06:00（示例）",
      "taskArriveTime": "2026-12-20 10:11:00（示例）",
      "doneTime": "2026-12-20 10:31:00（示例）",
      "doneLabel": "已办结",
      "approvalHistory": [],
      "demo": true
    }
  ],
  "form": {},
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
  global.SRM_R5_BATCH5B_DEMO['sourcing-task-done'] = DEMO;
})(window);
