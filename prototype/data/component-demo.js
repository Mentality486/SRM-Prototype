/* ==========================================================================
   MING SRM · Generic component DEMO data (BLOCKED_PREPARATION · PROPOSED)
   --------------------------------------------------------------------------
   Exposes a single frozen global: window.SRM_COMPONENT_DEMO_DATA.
   All records, ids, types, statuses and times are neutral demo placeholders
   for generic component patterns only. They do not represent real SRM data.
   Offline only: no network, storage, credentials or real identifiers.
   ========================================================================== */
(function (global) {
  'use strict';

  function freezeRecord(record) {
    return Object.freeze(record);
  }

  var records = Object.freeze([
    freezeRecord({ id: 'DEMO-001', name: '示例记录 01', type: 'A', typeLabel: '示例类型 A', status: '1', statusLabel: '示例状态 1', time: '示例时间 01-01 09:00', demo: true }),
    freezeRecord({ id: 'DEMO-002', name: '示例记录 02', type: 'B', typeLabel: '示例类型 B', status: '2', statusLabel: '示例状态 2', time: '示例时间 01-02 10:00', demo: true }),
    freezeRecord({ id: 'DEMO-003', name: '示例记录 03', type: 'C', typeLabel: '示例类型 C', status: '3', statusLabel: '示例状态 3', time: '示例时间 01-03 11:00', demo: true }),
    freezeRecord({ id: 'DEMO-004', name: '示例记录 04', type: 'A', typeLabel: '示例类型 A', status: '2', statusLabel: '示例状态 2', time: '示例时间 01-04 12:00', demo: true }),
    freezeRecord({ id: 'DEMO-005', name: '示例记录 05', type: 'B', typeLabel: '示例类型 B', status: '1', statusLabel: '示例状态 1', time: '示例时间 01-05 13:00', demo: true }),
    freezeRecord({ id: 'DEMO-006', name: '示例记录 06', type: 'C', typeLabel: '示例类型 C', status: '3', statusLabel: '示例状态 3', time: '示例时间 01-06 14:00', demo: true }),
    freezeRecord({ id: 'DEMO-007', name: '示例记录 07', type: 'A', typeLabel: '示例类型 A', status: '3', statusLabel: '示例状态 3', time: '示例时间 01-07 15:00', demo: true }),
    freezeRecord({ id: 'DEMO-008', name: '示例记录 08', type: 'B', typeLabel: '示例类型 B', status: '2', statusLabel: '示例状态 2', time: '示例时间 01-08 16:00', demo: true }),
    freezeRecord({ id: 'DEMO-009', name: '示例记录 09', type: 'C', typeLabel: '示例类型 C', status: '1', statusLabel: '示例状态 1', time: '示例时间 01-09 17:00', demo: true }),
    freezeRecord({ id: 'DEMO-010', name: '示例记录 10', type: 'A', typeLabel: '示例类型 A', status: '1', statusLabel: '示例状态 1', time: '示例时间 01-10 09:30', demo: true }),
    freezeRecord({ id: 'DEMO-011', name: '示例记录 11', type: 'B', typeLabel: '示例类型 B', status: '3', statusLabel: '示例状态 3', time: '示例时间 01-11 10:30', demo: true }),
    freezeRecord({ id: 'DEMO-012', name: '示例记录 12', type: 'C', typeLabel: '示例类型 C', status: '2', statusLabel: '示例状态 2', time: '示例时间 01-12 11:30', demo: true })
  ]);

  var meta = Object.freeze({
    isDemo: true,
    label: 'DEMO 演示数据',
    note: '通用组件筛选/表格/分页演示数据，不代表真实 SRM 业务',
    demo: true
  });

  var data = Object.freeze({
    meta: meta,
    records: records,
    pageSize: 5,
    demo: true
  });

  try {
    Object.defineProperty(global, 'SRM_COMPONENT_DEMO_DATA', {
      value: data,
      writable: false,
      configurable: false,
      enumerable: true
    });
  } catch (err) {
    global.SRM_COMPONENT_DEMO_DATA = data;
  }
})(typeof window !== 'undefined' ? window : this);
