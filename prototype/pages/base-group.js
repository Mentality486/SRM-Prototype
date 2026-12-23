/* ==========================================================================
   MING SRM · R5 Batch 2A page module · base-group (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'base-group',
    prefix: 'group',
    eyebrow: 'BASE · PURCHASE GROUPS',
    title: '采购组管理',
    lede: '采购组按部门组织采购负责人与成员；当前作为采购项目组织维度字段，采购需求/订单尚未实际引用（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['基础档案', '采购组'],
    perm: 'base:group:list',
    primaryLabel: '新增采购组',
    entity: { name: '采购组', labelKey: 'groupName', codeKey: 'groupCode' },
    filter: {
      fields: [
        { name: 'groupCode', label: '采购组编码', type: 'input', placeholder: '采购组编码' },
        { name: 'groupName', label: '采购组名称', type: 'input', placeholder: '采购组名称' },
        { name: 'dept', label: '所属部门', type: 'select', optionsKey: 'dept', rowKey: 'deptId' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'groupCode', label: '采购组编码', type: 'mono' },
      { key: 'groupName', label: '采购组名称', type: 'primary' },
      { key: 'deptLabel', label: '所属部门', type: 'ellipsis' },
      { key: 'leaderName', label: '采购组长', type: 'text' },
      { key: 'members', label: '采购组成员', type: 'members' },
      { key: 'phone', label: '联系电话', type: 'mono' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail', 'edit', 'more'],
    moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }],
    create: {
      modalId: 'group-modal',
      formId: 'group-form',
      prefix: 'group',
      title: '新增采购组',
      width: 800,
      layout: 'double',
      groups: [
        { title: '基本信息', fields: [
          { name: 'groupCode', label: '采购组编码', type: 'input', maxlength: 32, placeholder: '留空则按编码规则自动生成', help: '留空自动生成；若填写须全系统唯一，最多 32 字符（真实规则未采集，UNVERIFIED）。' },
          { name: 'groupName', label: '采购组名称', type: 'input', required: true, placeholder: '请输入采购组名称' }
        ] },
        { title: '组织与人员', fields: [
          { name: 'dept', label: '所属部门', type: 'select', optionsKey: 'deptOptions', placeholder: '选择所属部门' },
          { name: 'ownerName', label: '采购负责人', type: 'input', placeholder: '负责人姓名（自由文本）', help: '自由填写，与下方实名「采购组长」相互独立。' },
          { name: 'leader', label: '采购组长', type: 'select', optionsKey: 'leaderOptions', placeholder: '选择组长（实名关联用户）' },
          { name: 'members', label: '采购组成员', type: 'multiselect', optionsKey: 'memberOptions', col: 'full', help: '可多选；DEMO 选项，真实实名关联未采集（UNVERIFIED）。' }
        ] },
        { title: '联系信息', fields: [
          { name: 'phone', label: '联系电话', type: 'input', placeholder: '如 138****0000（示例）' }
        ] },
        { title: '状态与备注', fields: [
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ]
    },
    detail: {
      drawerId: 'group-drawer',
      title: '采购组详情',
      fields: [
        { key: 'groupCode', label: '采购组编码' },
        { key: 'groupName', label: '采购组名称' },
        { key: 'deptLabel', label: '所属部门' },
        { key: 'ownerName', label: '采购负责人' },
        { key: 'leaderName', label: '采购组长' },
        { key: 'phone', label: '联系电话' },
        { key: 'members', label: '采购组成员', type: 'members' },
        { key: 'status', label: '状态', type: 'status' },
        { key: 'remark', label: '备注' },
        { key: 'creator', label: '创建者' },
        { key: 'createdAt', label: '创建时间' },
        { key: 'updater', label: '更新者' },
        { key: 'updatedAt', label: '更新时间' }
      ]
    },
    notes: {
      edit: { id: 'group-note-modal', title: '编辑采购组（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 1280
  });
})(window);
