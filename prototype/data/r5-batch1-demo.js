/* ==========================================================================
   MING SRM · R5 Batch 1 demo data (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   Single frozen namespace: window.SRM_R5_BATCH1_DEMO.
   Neutral example data for dashboard-real and message-real only. No real
   company/person/account/business IDs. No network/storage/credentials.
   ========================================================================== */
(function (global) {
  'use strict';

  function freezeObject(value) {
    return Object.freeze(value);
  }

  var meta = freezeObject({
    isDemo: true,
    label: 'DEMO 演示数据',
    asOf: '示例日期 2026-12-22',
    note: '仅用于本地静态原型演示，不代表真实 SRM 数据或业务规则',
    demo: true
  });

  var welcome = freezeObject({
    greetingMode: 'time',
    roleLabel: '管理员（占位）',
    departmentLabel: '示例部门',
    lastLoginLabel: '上次登录：示例时间 2026-12-22 09:00',
    demo: true
  });

  var quickEntries = Object.freeze([
    freezeObject({ id: 'supplier-profile', label: '供应商档案', targetPageKey: 'supplier-profile', route: '/supplier/profile', icon: 'i-building', jumpVerified: false, demo: true }),
    freezeObject({ id: 'procurement-req', label: '采购需求', targetPageKey: 'procurement-req', route: '/procurement/req', icon: 'i-file-text', jumpVerified: false, demo: true }),
    freezeObject({ id: 'sourcing-project', label: '寻源项目', targetPageKey: 'sourcing-project', route: '/sourcing/project', icon: 'i-search', jumpVerified: false, demo: true }),
    freezeObject({ id: 'system-user', label: '用户管理', targetPageKey: 'system-user', route: '/system/user', icon: 'i-users', jumpVerified: false, demo: true }),
    freezeObject({ id: 'system-role', label: '角色管理', targetPageKey: 'system-role', route: '/system/role', icon: 'i-users', jumpVerified: false, demo: true }),
    freezeObject({ id: 'system-dept', label: '部门管理', targetPageKey: 'system-dept', route: '/system/dept', icon: 'i-building', jumpVerified: false, demo: true }),
    freezeObject({ id: 'system-menu', label: '菜单管理', targetPageKey: 'system-menu', route: '/system/menu', icon: 'i-grid', jumpVerified: false, demo: true }),
    freezeObject({ id: 'system-dict', label: '字典管理', targetPageKey: 'system-dict', route: '/system/dict', icon: 'i-database', jumpVerified: false, demo: true }),
    freezeObject({ id: 'system-config', label: '参数设置', targetPageKey: 'system-config', route: '/system/config', icon: 'i-database', jumpVerified: false, demo: true }),
    freezeObject({ id: 'system-notice', label: '通知公告', targetPageKey: 'system-notice', route: '/system/notice', icon: 'i-bell', jumpVerified: false, demo: true }),
    freezeObject({ id: 'system-file', label: '文件管理', targetPageKey: 'system-file', route: '/system/file', icon: 'i-file-text', jumpVerified: false, demo: true })
  ]);

  var announcements = Object.freeze([
    freezeObject({ id: 'ann-1', type: '通知', title: '示例公告 01（DEMO）', date: '2026-12-21（示例）', demo: true }),
    freezeObject({ id: 'ann-2', type: '公告', title: '示例公告 02（DEMO）', date: '2026-12-11（示例）', demo: true })
  ]);

  var modules = Object.freeze([
    freezeObject({ id: 'supplier', label: '供应商管理', status: 'online', statusLabel: '已上线', pageCount: 10, note: '10 个功能页', defaultPageKey: 'supplier-profile', demo: true }),
    freezeObject({ id: 'procurement', label: '采购需求', status: 'online', statusLabel: '已上线', pageCount: 3, note: '3 个功能页', defaultPageKey: 'procurement-req', demo: true }),
    freezeObject({ id: 'sourcing', label: '战略寻源', status: 'online', statusLabel: '已上线', pageCount: 7, note: '7 个功能页', defaultPageKey: 'sourcing-project', demo: true }),
    freezeObject({ id: 'contract', label: '合同管理', status: 'planned', statusLabel: '规划中', note: '领域设计已完成', demo: true }),
    freezeObject({ id: 'warehouse', label: '仓储执行', status: 'planned', statusLabel: '规划中', note: '待排期', demo: true }),
    freezeObject({ id: 'quality', label: '质量管理', status: 'planned', statusLabel: '规划中', note: '待排期', demo: true }),
    freezeObject({ id: 'finance', label: '财务协同', status: 'planned', statusLabel: '规划中', note: '待排期', demo: true })
  ]);

  var home = freezeObject({
    welcome: welcome,
    quickEntries: quickEntries,
    announcements: announcements,
    modules: modules,
    demo: true
  });

  var filters = freezeObject({
    messageType: Object.freeze([
      freezeObject({ value: '', label: '全部', demo: true }),
      freezeObject({ value: 'system', label: '系统消息', demo: true }),
      freezeObject({ value: 'announcement', label: '公告消息', demo: true }),
      freezeObject({ value: 'todo', label: '待办事项', demo: true })
    ]),
    readState: Object.freeze([
      freezeObject({ value: '', label: '全部', demo: true }),
      freezeObject({ value: 'unread', label: '未读', demo: true }),
      freezeObject({ value: 'read', label: '已读', demo: true })
    ]),
    demo: true
  });

  var msgTypes = [
    ['system', '系统消息'],
    ['announcement', '公告消息'],
    ['todo', '待办事项'],
    ['system', '系统消息'],
    ['announcement', '公告消息'],
    ['todo', '待办事项']
  ];

  var records = [];
  for (var i = 1; i <= 23; i++) {
    var typeInfo = msgTypes[(i - 1) % msgTypes.length];
    var unread = i % 3 !== 0;
    var noSender = i % 4 === 0;
    records.push(freezeObject({
      id: 'MSG-DEMO-' + String(i).padStart(3, '0'),
      status: unread ? 'unread' : 'read',
      statusLabel: unread ? '未读' : '已读',
      title: '示例消息 ' + String(i).padStart(2, '0') + '（DEMO）',
      type: typeInfo[0],
      typeLabel: typeInfo[1],
      sender: noSender ? '' : '演示用户 ' + String.fromCharCode(65 + ((i - 1) % 5)),
      time: '示例时间 12-' + String(20 - Math.floor((i - 1) / 6)).padStart(2, '0') + ' ' + String(8 + (i % 10)).padStart(2, '0') + ':' + String((i * 7) % 60).padStart(2, '0'),
      demo: true
    }));
  }

  var messages = freezeObject({
    pageSize: 10,
    filters: filters,
    records: Object.freeze(records),
    demo: true
  });

  var DEMO = freezeObject({
    meta: meta,
    home: home,
    messages: messages,
    demo: true
  });

  try {
    Object.defineProperty(global, 'SRM_R5_BATCH1_DEMO', {
      value: DEMO,
      writable: false,
      configurable: false,
      enumerable: true
    });
  } catch (err) {
    global.SRM_R5_BATCH1_DEMO = DEMO;
  }
})(typeof window !== 'undefined' ? window : this);
