/* ==========================================================================
   MING SRM · R5 Batch 2B page module · base-unit (PROPOSED · DEMO only)
   Registers this page's config with window.SRM_R5ListEngine.
   ========================================================================== */
(function (global) {
  'use strict';
  var engine = global.SRM_R5ListEngine;
  if (!engine) return;

  engine.register({
    pageKey: 'base-unit',
    prefix: 'unit',
    storeKey: 'r5-batch2b',
    eyebrow: 'BASE · UNITS',
    title: '计量单位管理',
    lede: '计量单位档案与换算关系；编码留空自动生成且唯一，支持启用 / 停用（本地静态原型，全部为 DEMO 演示数据）。',
    breadcrumb: ['基础档案', '计量单位'],
    perm: 'base:unit:list',
    primaryLabel: '新增单位',
    entity: { name: '计量单位', labelKey: 'unitName', codeKey: 'unitCode' },
    filter: {
      fields: [
        { name: 'unitCode', label: '单位编码', type: 'input', placeholder: '单位编码' },
        { name: 'unitName', label: '单位名称', type: 'input', placeholder: '单位名称' },
        { name: 'status', label: '状态', type: 'select', optionsKey: 'status' }
      ]
    },
    columns: [
      { key: 'id', label: 'ID', type: 'id' },
      { key: 'unitCode', label: '单位编码', type: 'mono' },
      { key: 'unitName', label: '单位名称', type: 'primary' },
      { key: 'symbol', label: '单位符号', type: 'mono' },
      { key: 'unitTypeLabel', label: '单位类型', type: 'text' },
      { key: 'isBaseLabel', label: '基础单位', type: 'text' },
      { key: 'conversionLabel', label: '换算关系', type: 'ellipsis' },
      { key: 'status', label: '状态', type: 'status' },
      { key: 'createdAt', label: '创建时间', type: 'nowrap' },
      { key: 'actions', label: '操作', type: 'actions' }
    ],
    statusMap: { '0': { label: '正常', cls: 'tag-success' }, '1': { label: '停用', cls: 'tag-neutral' } },
    pagination: { pageSize: 10, pageSizes: [10] },
    rowActions: ['detail', 'edit', 'more'],
    moreMenu: [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }],
    create: {
      modalId: 'unit-modal',
      formId: 'unit-form',
      prefix: 'unit',
      title: '新增单位',
      width: 800,
      layout: 'double',
      groups: [
        { title: '基本信息', fields: [
          { name: 'unitCode', label: '单位编码', type: 'input', placeholder: '留空则按编码规则自动生成', help: '留空将按编码规则自动生成（真实规则未采集，UNVERIFIED）。' },
          { name: 'unitName', label: '单位名称', type: 'input', required: true, placeholder: '请输入单位名称' },
          { name: 'symbol', label: '单位符号', type: 'input', placeholder: '如 pcs / kg' },
          { name: 'unitType', label: '单位类型', type: 'select', optionsKey: 'typeOptions', value: 'count', required: true }
        ] },
        { title: '基础单位与换算', fields: [
          { name: 'isBase', label: '是否基础单位', type: 'radio', optionsKey: 'isBaseOptions', value: '0' },
          { name: 'baseRef', label: '基本单位', type: 'select', optionsKey: 'baseOptions', placeholder: '选择所属类型的基本单位' },
          { name: 'conversionRate', label: '换算率', type: 'input', col: 'full', placeholder: '如 12（1 辅助单位 = 12 基本单位）', help: '换算方向固定为「1 辅助单位 = 换算率 × 基本单位」。辅助单位可选填基本单位；选定基本单位后换算率必填且必须大于 0。换算率按字符串提交，最多 6 位小数（后端列 DECIMAL(18,6)，整数部分最多 12 位）；后端没有独立的「单位精度」字段。尚未配置基准单位或换算率：保存后该单位不形成换算关系。' }
        ] },
        { title: '状态与备注', fields: [
          { name: 'status', label: '状态', type: 'radio', optionsKey: 'statusOptions', value: '0' },
          { name: 'remark', label: '备注', type: 'textarea', col: 'full', maxlength: 500, counter: true, placeholder: '备注（最多 500 字符，示例）' }
        ] }
      ],
      customValidate: function (values) {
        var errs = [];
        var base = String(values.baseRef || '').trim();
        var rate = String(values.conversionRate || '').trim();
        if (base && rate === '') {
          errs.push({ field: 'conversionRate', message: '选定基本单位后换算率必填（示例校验）' });
        } else if (rate !== '') {
          var n = Number(rate);
          if (isNaN(n) || n <= 0) errs.push({ field: 'conversionRate', message: '换算率必须大于 0（示例校验）' });
        }
        return errs;
      }
    },
    detail: {
      drawerId: 'unit-drawer',
      title: '计量单位详情',
      fields: [
        { key: 'unitCode', label: '单位编码' },
        { key: 'unitName', label: '单位名称' },
        { key: 'symbol', label: '单位符号' },
        { key: 'unitTypeLabel', label: '单位类型' },
        { key: 'isBaseLabel', label: '是否基础单位' },
        { key: 'conversionLabel', label: '换算关系' },
        { key: 'precisionLabel', label: '精度' },
        { key: 'status', label: '状态', type: 'status' },
        { key: 'remark', label: '备注' },
        { key: 'creator', label: '创建者' },
        { key: 'createdAt', label: '创建时间' },
        { key: 'updater', label: '更新者' },
        { key: 'updatedAt', label: '更新时间' }
      ]
    },
    notes: {
      edit: { id: 'unit-note-modal', title: '编辑计量单位（未采集）', desc: '旧系统编辑表单与数据回填方式未采集（UNVERIFIED）；本原型仅保留入口演示，不模拟编辑行为。' }
    },
    tableMinWidth: 1200
  });
})(window);
