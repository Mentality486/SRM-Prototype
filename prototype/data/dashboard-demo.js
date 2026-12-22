/* ==========================================================================
   MING SRM · Wave 2 dashboard DEMO data (PROPOSED · static demo only)
   --------------------------------------------------------------------------
   Exposes a single frozen global: window.SRM_DEMO_DATA.
   All names, numbers, dates and events are neutral placeholders for UI demo
   purposes only. They do not represent real SRM business data or rules.
   Offline only: no network, storage, credentials or real identifiers.
   ========================================================================== */
(function (global) {
  'use strict';

  var meta = Object.freeze({
    isDemo: true,
    label: 'DEMO 演示数据',
    asOf: '示例日期 2026-12-21',
    note: '全部数据为演示用途，不代表真实 SRM 业务',
    demo: true
  });

  /* KPI numbers stay self-consistent with the demo trend:
     本月示例采购金额 596 万元 matches the latest trend point (596 万元). */
  var kpis = Object.freeze([
    Object.freeze({
      id: 'kpi-amount',
      label: '本月采购金额（DEMO）',
      value: '¥ 596 万',
      delta: '+14.6%',
      trend: 'up',
      trendLabel: '较上月示例',
      icon: 'i-wallet',
      tone: 'primary',
      spark: Object.freeze([320, 410, 385, 470, 520, 596]),
      demo: true
    }),
    Object.freeze({
      id: 'kpi-sourcing',
      label: '进行中寻源项目（DEMO）',
      value: '18 个',
      delta: '+3 个',
      trend: 'up',
      trendLabel: '示例环比',
      icon: 'i-search',
      tone: 'success',
      spark: Object.freeze([9, 11, 10, 12, 15, 18]),
      demo: true
    }),
    Object.freeze({
      id: 'kpi-approvals',
      label: '待审批事项（DEMO）',
      value: '4 条',
      delta: '示例说明',
      trend: 'flat',
      trendLabel: '示例趋势',
      icon: 'i-check-square',
      tone: 'warning',
      spark: null,
      demo: true
    }),
    Object.freeze({
      id: 'kpi-delivery',
      label: '准时交付率（DEMO）',
      value: '96.4%',
      delta: '+1.2 pt',
      trend: 'up',
      trendLabel: '示例环比',
      icon: 'i-truck',
      tone: 'neutral',
      spark: Object.freeze([93.8, 94.1, 94.9, 95.2, 95.8, 96.4]),
      demo: true
    })
  ]);

  var trends = Object.freeze({
    title: '采购趋势（DEMO）',
    unit: '万元（DEMO）',
    labels: Object.freeze(['示例 1 月', '示例 2 月', '示例 3 月', '示例 4 月', '示例 5 月', '示例 6 月']),
    series: Object.freeze([
      Object.freeze({
        name: '采购金额（DEMO）',
        type: 'bar',
        colorToken: '--chart-1',
        values: Object.freeze([320, 410, 385, 470, 520, 596]),
        demo: true
      })
    ]),
    summary: '示例汇总：近 6 个月示例采购金额由 320 万元升至 596 万元，呈平稳上升趋势（DEMO）。',
    demo: true
  });

  var breakdown = Object.freeze({
    title: '模块分布（DEMO）',
    kind: 'bar',
    items: Object.freeze([
      Object.freeze({ label: '示例类别 A', value: 38, colorToken: '--chart-1', demo: true }),
      Object.freeze({ label: '示例类别 B', value: 27, colorToken: '--chart-2', demo: true }),
      Object.freeze({ label: '示例类别 C', value: 20, colorToken: '--chart-3', demo: true }),
      Object.freeze({ label: '示例类别 D', value: 15, colorToken: '--chart-4', demo: true })
    ]),
    note: '合计 100%（DEMO 示例占比）',
    demo: true
  });

  var todos = Object.freeze([
    Object.freeze({
      id: 'TD-01',
      title: '示例待办事项 01 · 演示采购需求审批',
      module: '采购需求（DEMO）',
      priority: 'high',
      priorityLabel: '高优先级',
      status: 'pending',
      statusLabel: '待处理',
      time: '2 小时前（示例）',
      detail: '示例说明：该待办仅用于演示详情抽屉，不关联真实业务。',
      demo: true
    }),
    Object.freeze({
      id: 'TD-02',
      title: '示例待办事项 02 · 演示供应商准入复核',
      module: '供应商管理（DEMO）',
      priority: 'medium',
      priorityLabel: '中优先级',
      status: 'pending',
      statusLabel: '待处理',
      time: '5 小时前（示例）',
      detail: '示例说明：演示供应商准入复核的详情占位，不含真实主体或资质信息。',
      demo: true
    }),
    Object.freeze({
      id: 'TD-03',
      title: '示例待办事项 03 · 演示寻源项目定标确认',
      module: '寻源项目（DEMO）',
      priority: 'high',
      priorityLabel: '高优先级',
      status: 'in-progress',
      statusLabel: '处理中示例',
      time: '1 天前（示例）',
      detail: '示例说明：演示寻源项目定标确认的详情占位，不包含真实报价或供应商。',
      demo: true
    }),
    Object.freeze({
      id: 'TD-04',
      title: '示例待办事项 04 · 演示采购订单变更确认',
      module: '采购订单（DEMO）',
      priority: 'low',
      priorityLabel: '低优先级',
      status: 'pending',
      statusLabel: '待处理',
      time: '2 天前（示例）',
      detail: '示例说明：演示采购订单变更确认的详情占位，不包含真实订单编号或金额。',
      demo: true
    })
  ]);

  var activities = Object.freeze([
    Object.freeze({
      id: 'AC-01',
      time: '12-21 09:40（示例）',
      actor: '演示用户 A',
      module: '采购需求（DEMO）',
      action: '创建了示例采购需求（DEMO）',
      demo: true
    }),
    Object.freeze({
      id: 'AC-02',
      time: '12-21 09:05（示例）',
      actor: '演示用户 B',
      module: '供应商管理（DEMO）',
      action: '提交了示例供应商准入复核（DEMO）',
      demo: true
    }),
    Object.freeze({
      id: 'AC-03',
      time: '12-20 16:20（示例）',
      actor: '演示用户 C',
      module: '寻源项目（DEMO）',
      action: '更新了示例寻源项目进度（DEMO）',
      demo: true
    }),
    Object.freeze({
      id: 'AC-04',
      time: '12-20 11:10（示例）',
      actor: '演示用户 A',
      module: '采购订单（DEMO）',
      action: '确认了示例采购订单变更（DEMO）',
      demo: true
    }),
    Object.freeze({
      id: 'AC-05',
      time: '12-20 10:30（示例）',
      actor: '演示用户 B',
      module: '交付协同（DEMO）',
      action: '登记了示例交付进度（DEMO）',
      demo: true
    })
  ]);

  var quickActions = Object.freeze([
    Object.freeze({
      id: 'qa-request',
      label: '新建采购需求（示例）',
      desc: '跳转到采购需求占位说明（UNVERIFIED）',
      icon: 'i-file-text',
      action: 'navigate-placeholder',
      targetNavId: 'request',
      demo: true
    }),
    Object.freeze({
      id: 'qa-supplier',
      label: '供应商准入（示例）',
      desc: '跳转到供应商管理占位说明（UNVERIFIED）',
      icon: 'i-building',
      action: 'navigate-placeholder',
      targetNavId: 'supplier',
      demo: true
    }),
    Object.freeze({
      id: 'qa-sourcing',
      label: '发起寻源（示例）',
      desc: '跳转到寻源项目占位说明（UNVERIFIED）',
      icon: 'i-search',
      action: 'navigate-placeholder',
      targetNavId: 'sourcing',
      demo: true
    }),
    Object.freeze({
      id: 'qa-order',
      label: '查看采购订单（示例）',
      desc: '跳转到采购订单占位说明（UNVERIFIED）',
      icon: 'i-receipt',
      action: 'navigate-placeholder',
      targetNavId: 'order',
      demo: true
    })
  ]);

  var notice = Object.freeze({
    tone: 'warning',
    title: '示例提醒（DEMO）',
    text: '本页全部数据为演示用途，不代表真实 SRM 业务规则；真实业务页面仍为 UNVERIFIED。',
    demo: true
  });

  var data = Object.freeze({
    meta: meta,
    kpis: kpis,
    trends: trends,
    breakdown: breakdown,
    todos: todos,
    activities: activities,
    quickActions: quickActions,
    notice: notice,
    demo: true
  });

  try {
    Object.defineProperty(global, 'SRM_DEMO_DATA', {
      value: data,
      writable: false,
      configurable: false,
      enumerable: true
    });
  } catch (err) {
    global.SRM_DEMO_DATA = data;
  }
})(typeof window !== 'undefined' ? window : this);
