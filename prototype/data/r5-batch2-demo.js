/* ==========================================================================
   MING SRM · R5 Batch 2.1 system-user DEMO data (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   Single frozen namespace: window.SRM_R5_BATCH2_DEMO.
   Neutral demo users/departments for /system/user prototype only. No real
   accounts, names, departments, phone numbers, timestamps or business data.
   ========================================================================== */
(function (global) {
  'use strict';

  function freeze(value) {
    return Object.freeze(value);
  }

  var meta = freeze({
    isDemo: true,
    label: 'DEMO 演示数据',
    asOf: '示例日期 2026-12-23',
    note: '仅用于本地静态原型演示，不代表真实 SRM 数据或业务规则',
    demo: true
  });

  var statusOptions = Object.freeze([
    freeze({ value: '', label: '全部', demo: true }),
    freeze({ value: '0', label: '正常', demo: true }),
    freeze({ value: '1', label: '停用', demo: true })
  ]);

  var departments = Object.freeze([
    freeze({ id: 'd-root', label: '示例集团', parent: null, children: Object.freeze(['d-a', 'd-b', 'd-c', 'd-d']), demo: true }),
    freeze({ id: 'd-a', label: '示例部门 A', parent: 'd-root', children: Object.freeze(['d-a1', 'd-a2']), demo: true }),
    freeze({ id: 'd-a1', label: '示例组 A1', parent: 'd-a', children: Object.freeze([]), demo: true }),
    freeze({ id: 'd-a2', label: '示例组 A2', parent: 'd-a', children: Object.freeze([]), demo: true }),
    freeze({ id: 'd-b', label: '示例部门 B', parent: 'd-root', children: Object.freeze([]), demo: true }),
    freeze({ id: 'd-c', label: '示例部门 C', parent: 'd-root', children: Object.freeze([]), demo: true }),
    freeze({ id: 'd-d', label: '示例部门 D', parent: 'd-root', children: Object.freeze([]), demo: true })
  ]);

  var deptLabels = {
    'd-root': '示例集团',
    'd-a': '示例部门 A',
    'd-a1': '示例组 A1',
    'd-a2': '示例组 A2',
    'd-b': '示例部门 B',
    'd-c': '示例部门 C',
    'd-d': '示例部门 D'
  };

  var userSpecs = [
    ['d-root', '0'], ['d-a', '0'], ['d-a1', '0'], ['d-a2', '1'],
    ['d-b', '0'], ['d-b', '0'], ['d-c', '0'], ['d-c', '1'],
    ['d-d', '0'], ['d-d', '0'], ['d-a', '0'], ['d-root', '1']
  ];

  var users = [];
  for (var i = 1; i <= 12; i++) {
    var spec = userSpecs[i - 1];
    var num = String(i).padStart(2, '0');
    var status = spec[1];
    users.push(freeze({
      id: i,
      account: 'demo_user_' + num,
      name: '示例用户 ' + num,
      deptId: spec[0],
      deptLabel: deptLabels[spec[0]],
      phone: '138****00' + num,
      status: status,
      statusLabel: status === '0' ? '正常' : '停用',
      createdAt: '2026-' + (i <= 6 ? '12-20' : '12-19') + '（示例） 09:' + String(10 + i).padStart(2, '0'),
      demo: true
    }));
  }

  var userForm = freeze({
    genderOptions: Object.freeze([
      freeze({ value: 'm', label: '男', demo: true }),
      freeze({ value: 'f', label: '女（DEMO 占位）', demo: true }),
      freeze({ value: 'x', label: '保密（DEMO 占位）', demo: true })
    ]),
    roleOptions: Object.freeze([
      freeze({ value: 'r1', label: '示例角色 A（DEMO）', demo: true }),
      freeze({ value: 'r2', label: '示例角色 B（DEMO）', demo: true })
    ]),
    postOptions: Object.freeze([
      freeze({ value: 'p1', label: '示例岗位 A（DEMO）', demo: true }),
      freeze({ value: 'p2', label: '示例岗位 B（DEMO）', demo: true })
    ]),
    demo: true
  });

  var systemUser = freeze({
    pageSize: 10,
    filters: freeze({ status: statusOptions, demo: true }),
    departments: departments,
    users: Object.freeze(users),
    userForm: userForm,
    demo: true
  });

  var DEMO = freeze({
    meta: meta,
    systemUser: systemUser,
    demo: true
  });

  try {
    Object.defineProperty(global, 'SRM_R5_BATCH2_DEMO', {
      value: DEMO,
      writable: false,
      configurable: false,
      enumerable: true
    });
  } catch (err) {
    global.SRM_R5_BATCH2_DEMO = DEMO;
  }
})(typeof window !== 'undefined' ? window : this);
