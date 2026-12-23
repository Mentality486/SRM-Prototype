/* ==========================================================================
   MING SRM · R5 Batch 2A shared list-page engine (PROPOSED · DEMO only)
   --------------------------------------------------------------------------
   Config-driven renderer for the 8 Batch 2A pages:
     system-role / system-post / system-dict / system-config /
     system-notice / system-coderule / base-company / base-group

   Namespace: data-r5a-* (independent from Batch 1 [data-r5-*] and the
   system-user [data-r5-user-*] hooks). Overlays reuse the existing app.js
   Modal/Drawer/Toast controller (window.SRM_R5UI) so focus trap, Esc,
   backdrop, scroll lock and focus return stay consistent.

   Offline only: no fetch/XHR/storage/cookies/innerHTML/external assets.
   ========================================================================== */
(function (global) {
  'use strict';

  var pages = {};
  var shared = null;
  var confirmState = null;
  var moreState = { pageKey: null, rowId: null, trigger: null };
  var errorLinkHandlerBound = false;

  var ACTION_LABELS = {
    edit: '编辑',
    delete: '删除',
    detail: '详情',
    view: '查看',
    open: '打开',
    attachment: '附件',
    testNumber: '试取号',
    more: '更多'
  };

  var DEFAULT_STATUS_MAP = {
    '0': { label: '正常', cls: 'tag-success' },
    '1': { label: '停用', cls: 'tag-neutral' }
  };

  /* ------------------------------------------------------------------------
     Small DOM helpers (DOM API + textContent only; no innerHTML)
     ------------------------------------------------------------------------ */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function svgIcon(name) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    var use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#' + name);
    svg.appendChild(use);
    return svg;
  }

  function clear(node) {
    if (!node) return;
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function ui() {
    return global.SRM_R5UI || null;
  }

  function hostPage(node) {
    if (!node || typeof node.closest !== 'function') return null;
    var host = node.closest('.view[data-r5a-page]');
    if (host) return pages[host.getAttribute('data-r5a-page')] || null;
    // E2: detail drawers are appended to body and carry their own page key.
    var keyed = node.closest('[data-r5a-page-key]');
    return keyed ? (pages[keyed.getAttribute('data-r5a-page-key')] || null) : null;
  }

  function toast(message) {
    var api = ui();
    if (api && typeof api.showToast === 'function') {
      api.showToast(message);
    }
  }

  function openModal(id, trigger, options) {
    var api = ui();
    if (api && typeof api.openModal === 'function') api.openModal(id, trigger, options);
  }

  function closeModal(trigger) {
    var api = ui();
    if (api && typeof api.closeModal === 'function') api.closeModal(trigger);
  }

  function openDrawer(id, trigger) {
    var api = ui();
    if (api && typeof api.openDrawer === 'function') api.openDrawer(id, trigger);
  }

  function closeDrawer(trigger) {
    var api = ui();
    if (api && typeof api.closeDrawer === 'function') api.closeDrawer(trigger);
  }

  /* ------------------------------------------------------------------------
     Data & page registry
     ------------------------------------------------------------------------ */
  function getData(pageKey, storeKey) {
    // E1: page modules may live in Batch 2A / 2B / 3 / 4A stores.
    var stores;
    if (storeKey === 'r5-batch5b') {
      stores = [global.SRM_R5_BATCH5B_DEMO, global.SRM_R5_BATCH5_DEMO, global.SRM_R5_BATCH4B_DEMO, global.SRM_R5_BATCH4_DEMO, global.SRM_R5_BATCH3_DEMO, global.SRM_R5_BATCH2B_DEMO, global.SRM_R5_BATCH2A_DEMO];
    } else if (storeKey === 'r5-batch5') {
      stores = [global.SRM_R5_BATCH5_DEMO, global.SRM_R5_BATCH4B_DEMO, global.SRM_R5_BATCH4_DEMO, global.SRM_R5_BATCH3_DEMO, global.SRM_R5_BATCH2B_DEMO, global.SRM_R5_BATCH2A_DEMO, global.SRM_R5_BATCH5B_DEMO];
    } else if (storeKey === 'r5-batch4b') {
      stores = [global.SRM_R5_BATCH4B_DEMO, global.SRM_R5_BATCH4_DEMO, global.SRM_R5_BATCH3_DEMO, global.SRM_R5_BATCH2B_DEMO, global.SRM_R5_BATCH2A_DEMO, global.SRM_R5_BATCH5_DEMO, global.SRM_R5_BATCH5B_DEMO];
    } else if (storeKey === 'r5-batch4') {
      stores = [global.SRM_R5_BATCH4_DEMO, global.SRM_R5_BATCH3_DEMO, global.SRM_R5_BATCH2B_DEMO, global.SRM_R5_BATCH2A_DEMO, global.SRM_R5_BATCH4B_DEMO, global.SRM_R5_BATCH5_DEMO];
    } else if (storeKey === 'r5-batch3') {
      stores = [global.SRM_R5_BATCH3_DEMO, global.SRM_R5_BATCH2B_DEMO, global.SRM_R5_BATCH2A_DEMO, global.SRM_R5_BATCH4_DEMO, global.SRM_R5_BATCH4B_DEMO, global.SRM_R5_BATCH5_DEMO];
    } else if (storeKey === 'r5-batch2b') {
      stores = [global.SRM_R5_BATCH2B_DEMO, global.SRM_R5_BATCH2A_DEMO, global.SRM_R5_BATCH3_DEMO, global.SRM_R5_BATCH4_DEMO, global.SRM_R5_BATCH4B_DEMO, global.SRM_R5_BATCH5_DEMO];
    } else {
      stores = [global.SRM_R5_BATCH2A_DEMO, global.SRM_R5_BATCH2B_DEMO, global.SRM_R5_BATCH3_DEMO, global.SRM_R5_BATCH4_DEMO, global.SRM_R5_BATCH4B_DEMO, global.SRM_R5_BATCH5_DEMO];
    }
    for (var i = 0; i < stores.length; i++) {
      var store = stores[i];
      if (!store || typeof store !== 'object') continue;
      var data = store[pageKey];
      if (!data || typeof data !== 'object') continue;
      if (!data.meta || data.meta.isDemo !== true || !Array.isArray(data.rows)) continue;
      return data;
    }
    return null;
  }

  function copyRow(row) {
    var copy = Object.assign({}, row);
    if (Array.isArray(copy.members)) copy.members = copy.members.slice();
    return copy;
  }

  function register(config) {
    if (!config || !config.pageKey) return;
    pages[config.pageKey] = {
      config: config,
      data: null,
      state: null,
      mounted: false
    };
  }

  function has(pageKey) {
    return !!pages[pageKey];
  }

  function getConfig(pageKey) {
    return pages[pageKey] ? pages[pageKey].config : null;
  }

  function mount(pageKey) {
    var p = pages[pageKey];
    if (!p) return false;
    var view = document.getElementById('view-' + pageKey);
    if (!view) return false;
    if (!p.mounted) {
      p.data = getData(pageKey, p.config.storeKey);
      if (!p.data) return false;
      p.state = {
        rows: p.data.rows.map(copyRow),
        filters: {},
        page: 1,
        pageSize: p.config.pagination ? (Number(p.config.pagination.pageSize) || 10) : 0,
        mode: p.config.startEmpty ? 'empty' : 'list',
        collapsed: {},
        treeSearch: '',
        leftNodeId: null,
        leftCollapsed: {},
        leftSearch: '',
        demoRowsOn: !p.config.demoRowsToggle
      };
      buildView(p, view);
      ensureShared();
      ensurePageOverlays(p);
      p.mounted = true;
    }
    if (p.config.demoRowsToggle) {
      /* Re-entering a startEmpty page always restores the default empty state. */
      p.state.demoRowsOn = false;
      p.state.page = 1;
      p.state.mode = p.config.startEmpty ? 'empty' : 'list';
    }
    renderPage(p);
    return true;
  }

  /* ------------------------------------------------------------------------
     View skeleton
     ------------------------------------------------------------------------ */
  function buildView(p, view) {
    var cfg = p.config;
    clear(view);
    view.setAttribute('data-r5a-page', cfg.pageKey);
    view.setAttribute('data-perm', cfg.perm || '');

    var isFlat = cfg.layout === 'flat';
    var head = el('header', 'page-head' + (isFlat ? ' r5a-page-head--minimal' : ''));
    var copy = el('div', 'page-head-copy');
    copy.appendChild(el('p', 'eyebrow', cfg.eyebrow));
    copy.appendChild(el('h1', '', cfg.title));
    copy.appendChild(el('p', 'page-lede', cfg.lede));
    var meta = el('div', 'dashboard-meta');
    meta.appendChild(el('span', 'badge badge-demo', 'DEMO 演示数据'));
    meta.appendChild(el('span', 'dashboard-asof', '数据截至：' + (p.data.meta.asOf || '示例日期 2026-12-23') + '（DEMO）'));
    copy.appendChild(meta);
    head.appendChild(copy);

    var actions = el('div', 'page-actions');
    var primary = cfg.primaryAction || (cfg.primaryLabel ? { key: 'open-create', label: cfg.primaryLabel } : null);
    if (primary) {
      var createBtn = el('button', 'btn btn-primary');
      createBtn.type = 'button';
      createBtn.setAttribute('data-r5a-action', primary.key || 'open-create');
      createBtn.setAttribute('aria-haspopup', 'dialog');
      if (cfg.create) createBtn.setAttribute('aria-controls', cfg.create.modalId);
      if (primary.note && cfg.notes && cfg.notes[primary.note]) createBtn.setAttribute('aria-controls', cfg.notes[primary.note].id);
      if (primary.icon) {
        var pIcon = svgIcon(primary.icon);
        pIcon.setAttribute('aria-hidden', 'true');
        createBtn.appendChild(pIcon);
      }
      createBtn.appendChild(document.createTextNode(primary.label || cfg.primaryLabel || '新增'));
      actions.appendChild(createBtn);
    }
    // Batch 4B: secondary page-head entries (evaluation 维度配置).
    (cfg.secondaryActions || []).forEach(function (sa) {
      var sBtn = el('button', 'btn btn-secondary');
      sBtn.type = 'button';
      sBtn.setAttribute('data-r5a-action', sa.key);
      if (sa.icon) {
        var sIcon = svgIcon(sa.icon);
        sIcon.setAttribute('aria-hidden', 'true');
        sBtn.appendChild(sIcon);
      }
      sBtn.appendChild(document.createTextNode(sa.label));
      actions.appendChild(sBtn);
    });
    // Batch 5A: headerActions (multi-action page head / demo reload).
    (cfg.headerActions || []).forEach(function (ha) {
      var hb = el('button', 'btn ' + (ha.tone === 'primary' ? 'btn-primary' : 'btn-secondary'));
      hb.type = 'button';
      hb.setAttribute('data-r5a-action', ha.key);
      hb.setAttribute('data-r5a-header-action', ha.action || ha.key);
      if (ha.action === 'open-create') {
        hb.setAttribute('aria-haspopup', 'dialog');
        if (cfg.create) hb.setAttribute('aria-controls', cfg.create.modalId);
      }
      if (ha.icon) {
        var hIcon = svgIcon(ha.icon);
        hIcon.setAttribute('aria-hidden', 'true');
        hb.appendChild(hIcon);
      }
      hb.appendChild(document.createTextNode(ha.label));
      actions.appendChild(hb);
    });
    if (actions.firstChild) head.appendChild(actions);
    view.appendChild(head);

    var banner = el('div', 'notice notice-warning dashboard-banner');
    banner.setAttribute('role', 'note');
    banner.appendChild(svgIcon('i-alert'));
    var body = el('div', 'notice-body');
    body.appendChild(el('strong', '', 'DEMO 演示数据'));
    body.appendChild(el('span', '', '本页为 ' + cfg.breadcrumb[0] + ' / ' + cfg.breadcrumb[1] + ' 的本地原型（DEMO 数据）；编辑/删除/提交等真实流程未采集（UNVERIFIED），原型仅做安全演示。'));
    banner.appendChild(body);
    view.appendChild(banner);

    if (cfg.topPanel && cfg.topPanel.kind === 'parse') {
      view.appendChild(buildTopPanel(p));
    }
    function makePageNotice() {
      var pNotice = el('div', 'notice notice-info r5a-page-notice');
      pNotice.setAttribute('role', 'note');
      pNotice.setAttribute('data-r5a-page-notice', cfg.pageKey);
      pNotice.appendChild(svgIcon('i-info'));
      var pnBody = el('div', 'notice-body');
      pnBody.appendChild(el('span', '', cfg.pageNotice));
      pNotice.appendChild(pnBody);
      return pNotice;
    }
    if (cfg.pageNotice && cfg.pageNoticePosition !== 'after-filter') {
      view.appendChild(makePageNotice());
    }
    if (cfg.filter && cfg.filter.fields && cfg.filter.fields.length) {
      view.appendChild(buildFilterCard(p));
    }
    if (cfg.pageNotice && cfg.pageNoticePosition === 'after-filter') {
      view.appendChild(makePageNotice());
    }
    if (cfg.leftPanel) {
      view.appendChild(buildLeftLayout(p));
    } else {
      view.appendChild(buildTableCard(p));
    }
  }

  /* E5: left tree panel + right content layout (base-category). */
  function buildLeftLayout(p) {
    var cfg = p.config;
    var lp = cfg.leftPanel;
    var layout = el('div', 'r5a-left-layout');
    layout.setAttribute('data-r5a-left-layout', cfg.pageKey);
    var aside = el('aside', 'card r5a-left-panel');
    aside.id = 'left-panel-' + cfg.pageKey;
    aside.setAttribute('data-r5a-left-panel', cfg.pageKey);
    var head = el('div', 'card-head r5a-left-head');
    head.appendChild(el('h3', '', lp.title || '分类树'));
    var hActions = el('div', 'r5a-left-head-actions');
    var exp = el('button', 'link-btn r5a-left-link', lp.expandAllLabel || '展开全部');
    exp.type = 'button';
    exp.setAttribute('data-r5a-left-expand-all', '');
    hActions.appendChild(exp);
    var col = el('button', 'link-btn r5a-left-link', lp.collapseAllLabel || '收起全部');
    col.type = 'button';
    col.setAttribute('data-r5a-left-collapse-all', '');
    hActions.appendChild(col);
    var closeBtn = el('button', 'icon-btn r5a-left-close', '收起');
    closeBtn.type = 'button';
    closeBtn.setAttribute('data-r5a-action', 'close-left-panel');
    closeBtn.setAttribute('aria-label', '收起' + (lp.title || '分类树'));
    hActions.appendChild(closeBtn);
    head.appendChild(hActions);
    aside.appendChild(head);
    var searchRow = el('div', 'r5a-left-search');
    var searchInput = el('input', 'input');
    searchInput.type = 'text';
    searchInput.id = 'left-search-' + cfg.pageKey;
    searchInput.setAttribute('data-r5a-left-search', cfg.pageKey);
    searchInput.placeholder = lp.searchPlaceholder || '搜索分类名称';
    searchInput.setAttribute('aria-label', lp.searchLabel || ('搜索' + (lp.title || '分类树')));
    searchInput.setAttribute('autocomplete', 'off');
    searchRow.appendChild(searchInput);
    var sBtn = el('button', 'btn btn-secondary btn-sm', '搜索');
    sBtn.type = 'button';
    sBtn.setAttribute('data-r5a-left-search-btn', cfg.pageKey);
    searchRow.appendChild(sBtn);
    aside.appendChild(searchRow);
    var treeHost = el('div', 'r5a-left-tree');
    treeHost.setAttribute('data-r5a-left-tree', cfg.pageKey);
    aside.appendChild(treeHost);
    aside.appendChild(el('p', 'hint r5a-left-note', lp.note || '左树交互未采集（UNVERIFIED），此处为本地演示。'));
    layout.appendChild(aside);
    var main = el('div', 'r5a-left-main');
    if (cfg.tableNotice) {
      var notice = el('div', 'notice notice-info r5a-table-notice');
      notice.setAttribute('role', 'note');
      notice.appendChild(svgIcon('i-info'));
      var nb = el('div', 'notice-body');
      nb.appendChild(el('span', '', cfg.tableNotice));
      notice.appendChild(nb);
      main.appendChild(notice);
    }
    var toggleWrap = el('div', 'r5a-left-toggle-row');
    var tBtn = el('button', 'btn btn-secondary btn-sm r5a-left-toggle', lp.toggleLabel || '分类树');
    tBtn.type = 'button';
    tBtn.setAttribute('data-r5a-action', 'toggle-left-panel');
    tBtn.setAttribute('aria-controls', 'left-panel-' + cfg.pageKey);
    tBtn.setAttribute('aria-expanded', 'false');
    toggleWrap.appendChild(tBtn);
    main.appendChild(toggleWrap);
    main.appendChild(buildTableCard(p));
    layout.appendChild(main);
    return layout;
  }

  /* E5: page-level parse panel (top of page, above the filter card). */
  function buildTopPanel(p) {
    var tp = p.config.topPanel;
    var panel = el('section', 'card r5a-top-panel');
    panel.setAttribute('data-r5a-top-panel', tp.id || 'parse');
    var head = el('div', 'card-head');
    var h3 = el('h3', '', tp.title || '按业务日期解析适用税率');
    h3.id = (tp.id || 'parse') + '-title';
    head.appendChild(h3);
    head.appendChild(el('span', 'badge badge-unverified', 'UNVERIFIED'));
    panel.appendChild(head);
    var row = el('div', 'r5a-top-panel-row');
    var field = el('div', 'field r5a-top-panel-field');
    var dateId = tp.dateId || ((tp.id || 'parse') + '-date');
    var lab = el('label', '', tp.dateLabel || '业务日期');
    lab.setAttribute('for', dateId);
    field.appendChild(lab);
    var date = el('input', 'input');
    date.type = 'date';
    date.id = dateId;
    date.name = tp.dateName || 'businessDate';
    date.setAttribute('aria-label', tp.dateAriaLabel || '按业务日期查适用税率');
    field.appendChild(date);
    row.appendChild(field);
    var btn = el('button', 'btn btn-primary', tp.buttonLabel || '解析');
    btn.type = 'button';
    btn.setAttribute('data-r5a-action', 'parse-tax');
    btn.setAttribute('aria-haspopup', 'dialog');
    if (tp.modalId) btn.setAttribute('aria-controls', tp.modalId);
    row.appendChild(btn);
    panel.appendChild(row);
    if (tp.help) panel.appendChild(el('p', 'hint r5a-top-panel-help', tp.help));
    return panel;
  }

  function buildFilterCard(p) {
    var cfg = p.config;
    var isFlat = cfg.layout === 'flat';
    var onlyQuery = !!(cfg.filter && cfg.filter.onlyQuery);
    var card = el('div', isFlat ? 'r5a-flat-filter-wrap' : 'card r5a-filter-card');
    if (!isFlat) {
      var head = el('div', 'card-head');
      head.appendChild(el('h3', '', '筛选（DEMO）'));
      head.appendChild(el('span', 'badge badge-proposed', 'PROPOSED'));
      card.appendChild(head);
    }

    var form = el('form', 'filter-form pattern-filter' + (isFlat ? ' r5a-flat-filter' : '') + (isFlat && !onlyQuery ? ' r5a-flat-filter--buttons' : '') + (isFlat && !onlyQuery && cfg.filter && cfg.filter.inlineActions ? ' r5a-flat-filter--inline' : ''));
    form.setAttribute('data-r5a-filter', cfg.pageKey);
    if (isFlat) form.setAttribute('role', 'search');
    form.setAttribute('novalidate', '');
    var grid = el('div', 'r5a-filter-grid');

    cfg.filter.fields.forEach(function (f) {
      var field = el('div', 'field');
      var id = 'r5a-filter-' + cfg.pageKey + '-' + f.name;
      if (f.type === 'daterange') {
        // E2: date range filter — two native date inputs + separator.
        field.classList.add('r5a-daterange-field');
        field.setAttribute('data-r5a-field', f.name);
        var dLabel = el('span', 'r5a-filter-label', f.label);
        field.appendChild(dLabel);
        var dBox = el('div', 'r5a-daterange');
        var fromName = f.fromName || (f.name + 'From');
        var toName = f.toName || (f.name + 'To');
        var fromInp = el('input', 'input r5a-date-input');
        fromInp.type = 'date';
        fromInp.id = id + '-from';
        fromInp.name = fromName;
        fromInp.setAttribute('data-r5a-date-from', '');
        fromInp.setAttribute('aria-label', f.label + ' 开始日期');
        fromInp.value = p.state.filters[fromName] || '';
        dBox.appendChild(fromInp);
        var dSep = el('span', 'r5a-daterange-sep', '-');
        dSep.setAttribute('aria-hidden', 'true');
        dBox.appendChild(dSep);
        var toInp = el('input', 'input r5a-date-input');
        toInp.type = 'date';
        toInp.id = id + '-to';
        toInp.name = toName;
        toInp.setAttribute('data-r5a-date-to', '');
        toInp.setAttribute('aria-label', f.label + ' 结束日期');
        toInp.value = p.state.filters[toName] || '';
        dBox.appendChild(toInp);
        field.appendChild(dBox);
        grid.appendChild(field);
        return;
      }
      var label = el('label', '', f.label);
      label.setAttribute('for', id);
      field.appendChild(label);
      if (f.type === 'select') {
        var shell = el('div', 'select-shell');
        var sel = el('select', 'input select');
        sel.id = id;
        sel.name = f.name;
        var opts = f.options || (f.optionsKey && p.data.filters ? p.data.filters[f.optionsKey] : null) || [];
        if (f.disabled) {
          // E3 (D-17): disabled empty-option select stays visible with hint.
          opts = [{ value: '', label: f.emptyOptionLabel || '暂无可选项' }];
          sel.disabled = true;
          sel.setAttribute('aria-disabled', 'true');
          sel.title = f.disabledTitle || '暂无可选项（选项 0 项/未采集）';
          field.classList.add('is-disabled');
        }
        opts.forEach(function (o) {
          var opt = el('option', '', o.label);
          opt.value = o.value;
          sel.appendChild(opt);
        });
        sel.value = f.disabled ? '' : (p.state.filters[f.name] || '');
        shell.appendChild(sel);
        var caret = svgIcon('i-chevron-down');
        caret.classList.add('select-caret');
        shell.appendChild(caret);
        field.appendChild(shell);
      } else {
        var inp = el('input', 'input');
        inp.id = id;
        inp.name = f.name;
        inp.type = 'text';
        inp.placeholder = f.placeholder || f.label;
        inp.value = p.state.filters[f.name] || '';
        inp.setAttribute('autocomplete', 'off');
        field.appendChild(inp);
      }
      grid.appendChild(field);
    });

    var fActions = el('div', 'pattern-filter-actions r5a-filter-actions');
    function addQueryBtn() {
      var qb = el('button', 'btn btn-primary', '查询');
      qb.type = 'submit';
      qb.setAttribute('data-r5a-action', 'query');
      fActions.appendChild(qb);
    }
    function addResetBtn() {
      var rb = el('button', 'btn btn-secondary', '重置');
      rb.type = 'button';
      rb.setAttribute('data-r5a-action', 'reset');
      fActions.appendChild(rb);
    }
    if (onlyQuery) {
      addQueryBtn();
      fActions.appendChild(el('span', 'r5a-flat-note', '仅查询（原页无重置）'));
    } else if (cfg.filter && Array.isArray(cfg.filter.buttons) && cfg.filter.buttons.length) {
      // E9: flat button group (po: query / reset / create).
      cfg.filter.buttons.forEach(function (bk) {
        if (bk === 'query') addQueryBtn();
        else if (bk === 'reset') addResetBtn();
        else if (bk === 'create') {
          var cb = el('button', 'btn btn-primary r5a-filter-create');
          cb.type = 'button';
          cb.setAttribute('data-r5a-action', 'open-create');
          cb.setAttribute('aria-haspopup', 'dialog');
          if (cfg.create) cb.setAttribute('aria-controls', cfg.create.modalId);
          if (cfg.filter.createIcon) {
            var cIcon = svgIcon(cfg.filter.createIcon);
            cIcon.setAttribute('aria-hidden', 'true');
            cb.appendChild(cIcon);
          }
          cb.appendChild(document.createTextNode(cfg.filter.createLabel || '新增'));
          fActions.appendChild(cb);
        }
      });
    } else {
      addQueryBtn();
      addResetBtn();
    }
    grid.appendChild(fActions);
    if (cfg.bulkActions && cfg.bulkActions.length) {
      var bulkRow = el('div', 'r5a-bulk-actions');
      cfg.bulkActions.forEach(function (ba) {
        var b = el('button', 'btn btn-sm btn-danger-outline');
        b.type = 'button';
        b.setAttribute('data-r5a-action', ba.action || ('clear-' + cfg.pageKey));
        if (ba.ariaLabel) b.setAttribute('aria-label', ba.ariaLabel);
        if (ba.icon) b.appendChild(svgIcon(ba.icon));
        b.appendChild(document.createTextNode(ba.label || '清空'));
        bulkRow.appendChild(b);
      });
      grid.appendChild(bulkRow);
    }
    form.appendChild(grid);
    card.appendChild(form);
    return card;
  }

  function buildEmptyStateNode(p) {
    var cfg = p.config;
    var es = cfg.emptyState || {};
    var empty = el('div', 'empty-state r5a-state-block' + (es.inTable ? ' r5a-empty-in-table' : ''));
    empty.setAttribute('data-r5a-state', 'empty');
    empty.setAttribute('role', 'status');
    empty.hidden = true;
    var ei = el('div', 'empty-icon');
    ei.setAttribute('aria-hidden', 'true');
    ei.appendChild(svgIcon(es.icon || 'i-inbox'));
    empty.appendChild(ei);
    empty.appendChild(el('h3', '', es.title || '暂无示例数据'));
    empty.appendChild(el('p', '', es.text || es.desc || '当前本地 DEMO 数据为空。请切换回列表或重新加载演示数据。'));
    if (es.actionLabel === null) {
      /* explicit "no primary action" (supplier-portal-change: no create entry) */
    } else if (es.actionLabel) {
      var ab = el('button', 'btn btn-primary btn-sm', es.actionLabel);
      ab.type = 'button';
      ab.setAttribute('data-r5a-action', es.action || 'open-create');
      if (es.action === 'open-create' && cfg.create) ab.setAttribute('aria-controls', cfg.create.modalId);
      empty.appendChild(ab);
      if (es.secondaryLink) {
        var sl = el('button', 'link-btn r5a-empty-secondary', es.secondaryLink.label);
        sl.type = 'button';
        sl.setAttribute('data-r5a-action', es.secondaryLink.action);
        sl.setAttribute('aria-haspopup', 'dialog');
        empty.appendChild(sl);
      }
    } else {
      var back = el('button', 'btn btn-secondary btn-sm', '返回列表');
      back.type = 'button';
      back.setAttribute('data-r5a-action', 'state-list');
      empty.appendChild(back);
    }
    return empty;
  }

  function buildTableCard(p) {
    var cfg = p.config;
    var isFlat = cfg.layout === 'flat';
    var card = el('div', isFlat ? 'r5a-list-card r5a-flat-list' : 'card r5a-list-card');
    card.setAttribute('data-r5a-card', cfg.pageKey);
    if (!isFlat) {
      var head = el('div', 'card-head');
      head.appendChild(el('h3', '', cfg.title + '列表（DEMO）'));
      head.appendChild(el('span', 'badge badge-demo', 'DEMO'));
      card.appendChild(head);
    }

    var toolbar = el('div', 'list-toolbar');
    var count = el('p', 'table-meta', '共 0 条示例（DEMO）');
    count.setAttribute('data-r5a-count', cfg.pageKey);
    count.setAttribute('aria-live', 'polite');
    count.setAttribute('aria-atomic', 'true');
    toolbar.appendChild(count);

    var right = el('div', 'r5a-toolbar-right');
    if (cfg.table && cfg.table.mode === 'tree' && cfg.table.search) {
      var sWrap = el('span', 'r5a-tree-search-wrap');
      var sId = cfg.table.searchId || (cfg.pageKey + '-tree-search');
      var sLabel = el('label', 'r5a-tree-search-label', cfg.table.searchLabel || '快速定位（候选，DEMO）');
      sLabel.setAttribute('for', sId);
      sWrap.appendChild(sLabel);
      var sInput = el('input', 'input r5a-tree-search-input');
      sInput.type = 'text';
      sInput.id = sId;
      sInput.setAttribute('data-r5a-tree-search', cfg.pageKey);
      sInput.placeholder = cfg.table.searchPlaceholder || '菜单名称 / 权限标识';
      sInput.setAttribute('autocomplete', 'off');
      sWrap.appendChild(sInput);
      right.appendChild(sWrap);
    }
    if (cfg.table && cfg.table.mode === 'tree') {
      var expandAll = el('button', 'link-btn r5a-state-link', '展开全部');
      expandAll.type = 'button';
      expandAll.setAttribute('data-r5a-row-expand-all', 'expand');
      right.appendChild(expandAll);
      var collapseAll = el('button', 'link-btn r5a-state-link', '收起全部');
      collapseAll.type = 'button';
      collapseAll.setAttribute('data-r5a-row-expand-all', 'collapse');
      right.appendChild(collapseAll);
    }
    if (!isFlat) {
      [['state-loading', '加载态示例'], ['state-empty', '空态示例'], ['state-error', '错误态示例']].forEach(function (pair) {
        var btn = el('button', 'link-btn r5a-state-link', pair[1]);
        btn.type = 'button';
        btn.setAttribute('data-r5a-action', pair[0]);
        right.appendChild(btn);
      });
    }
    if (cfg.demoRowsToggle) {
      var demoBtn = el('button', 'btn btn-secondary btn-sm r5a-demo-rows-toggle', cfg.demoRowsToggleOnLabel || '查看示例行（DEMO）');
      demoBtn.type = 'button';
      demoBtn.setAttribute('data-r5a-action', 'toggle-demo-rows');
      right.appendChild(demoBtn);
    }
    toolbar.appendChild(right);
    card.appendChild(toolbar);

    var wrap = el('div', 'table-scroll r5a-table-scroll');
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', cfg.title + '列表（DEMO 演示数据）');
    wrap.setAttribute('tabindex', '0');
    wrap.setAttribute('data-r5a-table-wrap', cfg.pageKey);

    var table = el('table', 'data-table r5a-table');
    table.setAttribute('data-r5a-table', cfg.pageKey);
    table.setAttribute('aria-label', cfg.title + '列表（DEMO 演示数据）');
    if (cfg.tableMinWidth) table.style.minWidth = cfg.tableMinWidth + 'px';
    table.appendChild(el('caption', 'sr-only', cfg.title + '列表（DEMO 演示数据）'));

    var thead = el('thead');
    var htr = el('tr');
    cfg.columns.forEach(function (c) {
      var th = el('th', c.type === 'actions' ? 'is-actions' : '');
      th.setAttribute('scope', 'col');
      th.textContent = c.label;
      if (c.type === 'num' || c.type === 'numTone') th.classList.add('r5a-num');
      if (c.thTitle) th.title = c.thTitle;
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    table.appendChild(thead);
    var tbody = el('tbody');
    tbody.setAttribute('data-r5a-tbody', cfg.pageKey);
    table.appendChild(tbody);
    wrap.appendChild(table);
    if (cfg.emptyState && cfg.emptyState.inTable) {
      wrap.appendChild(buildEmptyStateNode(p));
    }
    card.appendChild(wrap);

    // Loading skeleton
    var loading = el('div', 'skeleton-table r5a-state-block');
    loading.setAttribute('data-r5a-state', 'loading');
    loading.setAttribute('role', 'status');
    loading.setAttribute('aria-label', '加载态示例（演示）');
    loading.setAttribute('aria-busy', 'true');
    loading.hidden = true;
    ['head', '', '', ''].forEach(function (kind) {
      var row = el('div', 'skeleton-row' + (kind === 'head' ? ' skeleton-row--head' : ''));
      [40, 62, 54, 68].forEach(function (w) {
        var s = el('span', 'skeleton');
        s.style.setProperty('--skeleton-w', w + '%');
        s.setAttribute('aria-hidden', 'true');
        row.appendChild(s);
      });
      loading.appendChild(row);
    });
    card.appendChild(loading);

    // Error state
    var err = el('div', 'notice notice-danger state-error r5a-state-block');
    err.setAttribute('data-r5a-state', 'error');
    err.setAttribute('role', 'alert');
    err.hidden = true;
    err.appendChild(svgIcon('i-alert'));
    var eb = el('div', 'state-error-body');
    eb.appendChild(el('h4', '', '示例加载失败（演示）'));
    eb.appendChild(el('p', '', '列表加载失败的通用错误态示例，不包含真实业务或技术细节。'));
    var ea = el('div', 'state-error-actions');
    var retry = el('button', 'btn btn-secondary btn-sm', '重试示例');
    retry.type = 'button';
    retry.setAttribute('data-r5a-action', 'demo-retry');
    ea.appendChild(retry);
    ea.appendChild(el('span', 'state-error-note', '静态演示：重试仅恢复本地 DEMO 数据，不发起真实请求。'));
    eb.appendChild(ea);
    err.appendChild(eb);
    card.appendChild(err);

    // No-result state (when a filter exists or a candidate tree search is present)
    if (cfg.filter || (cfg.table && cfg.table.search)) {
      var nores = el('div', 'empty-state no-result pattern-no-result r5a-state-block');
      nores.setAttribute('data-r5a-state', 'no-result');
      nores.setAttribute('role', 'status');
      nores.hidden = true;
      var ni = el('div', 'empty-icon');
      ni.setAttribute('aria-hidden', 'true');
      ni.appendChild(svgIcon('i-search'));
      nores.appendChild(ni);
      var nr = cfg.noResult || {};
      nores.appendChild(el('h3', '', nr.title || '未找到匹配结果（示例）'));
      nores.appendChild(el('p', '', nr.text || '没有符合当前筛选条件的示例记录（DEMO）。请调整或重置筛选。'));
      if (isFlat) {
        /* E8: flat review list has no reset button — optional local clear link only. */
        var nClear = el('button', 'link-btn r5a-noresult-clear', nr.clearLinkLabel || '清空本地条件（DEMO）');
        nClear.type = 'button';
        nClear.setAttribute('data-r5a-action', 'clear-local-filter');
        nores.appendChild(nClear);
      } else {
        var nReset = el('button', 'btn btn-secondary btn-sm', '重置筛选');
        nReset.type = 'button';
        nReset.setAttribute('data-r5a-action', 'reset');
        nores.appendChild(nReset);
      }
      card.appendChild(nores);
    }

    // Empty state (external block; skipped when the page renders the empty
    // state inside the table container to keep headers visible)
    if (!(cfg.emptyState && cfg.emptyState.inTable)) {
      card.appendChild(buildEmptyStateNode(p));
    }

    if (!isFlat) {
      var footer = el('div', 'table-footer');
      var pageMeta = el('span', 'table-meta', '');
      pageMeta.setAttribute('data-r5a-page-meta', cfg.pageKey);
      footer.appendChild(pageMeta);
      var pagWrap = el('div', 'r5a-pagination-wrap');
      if (cfg.pagination) {
        var nav = el('nav', 'pagination r5a-pagination');
        nav.setAttribute('data-r5a-pagination', cfg.pageKey);
        nav.setAttribute('aria-label', cfg.title + '分页（DEMO）');
        pagWrap.appendChild(nav);
      }
      footer.appendChild(pagWrap);
      card.appendChild(footer);
    }

    card.appendChild(el('p', 'hint', '表格列与字段结构来自真实证据；所有名称/编码/时间均为中性 DEMO 示例，编辑/删除/提交仅作安全演示（UNVERIFIED）。'));
    return card;
  }

  /* ------------------------------------------------------------------------
     Filtering / pagination / rendering
     ------------------------------------------------------------------------ */
  function hasActiveFilter(p) {
    var cfg = p.config;
    if (!cfg.filter) return false;
    for (var i = 0; i < cfg.filter.fields.length; i++) {
      var f = cfg.filter.fields[i];
      if (f.type === 'daterange') {
        if (p.state.filters[f.fromName || (f.name + 'From')] || p.state.filters[f.toName || (f.name + 'To')]) return true;
      } else if (p.state.filters[f.name]) return true;
    }
    return false;
  }

  function getFilteredRows(p) {
    var cfg = p.config;
    if (cfg.demoRowsToggle && p.state.demoRowsOn === false) return [];
    var rows = p.state.rows.slice();
    if (!cfg.filter) return rows;
    cfg.filter.fields.forEach(function (f) {
      if (f.type === 'daterange') {
        var dFrom = p.state.filters[f.fromName || (f.name + 'From')] || '';
        var dTo = p.state.filters[f.toName || (f.name + 'To')] || '';
        if (!dFrom && !dTo) return;
        var dKey = f.rowKey || f.name;
        rows = rows.filter(function (row) {
          var dv = row[dKey];
          var ds = dv === undefined || dv === null ? '' : String(dv).slice(0, 10);
          if (!ds || ds === '-') return false;
          if (dFrom && ds < dFrom) return false;
          if (dTo && ds > dTo) return false;
          return true;
        });
        return;
      }
      var val = p.state.filters[f.name];
      if (val === undefined || val === null || val === '') return;
      var key = f.rowKey || f.name;
      var needle = String(val).toLowerCase();
      rows = rows.filter(function (row) {
        var raw = row[key];
        if (Array.isArray(raw)) raw = raw.join(' ');
        var text = raw === undefined || raw === null ? '' : String(raw);
        if (f.type === 'select') return text === String(val);
        if (f.exact) return text === String(val);
        return text.toLowerCase().indexOf(needle) !== -1;
      });
    });
    return rows;
  }

  function findRow(p, rowId) {
    for (var i = 0; i < p.state.rows.length; i++) {
      if (String(p.state.rows[i].id) === String(rowId)) return p.state.rows[i];
    }
    return null;
  }

  function statusInfo(cfg, value) {
    var map = cfg.statusMap || DEFAULT_STATUS_MAP;
    var info = map[value];
    if (info) return { label: info.label, cls: info.cls };
    return { label: String(value === undefined || value === null ? '-' : value), cls: 'tag-neutral' };
  }

  function tagInfo(cfg, mapName, value) {
    var maps = cfg.tagMaps || {};
    var map = maps[mapName] || {};
    var info = map[value];
    if (info) return { label: info.label, cls: info.cls };
    return { label: String(value === undefined || value === null ? '-' : value), cls: 'tag-neutral' };
  }

  /* E8: detail/sub-table tags may differ from list tagMaps (detailTagMaps wins). */
  function detailTagInfo(cfg, mapName, value) {
    var detailMaps = cfg.detailTagMaps || {};
    var info = detailMaps[mapName] ? detailMaps[mapName][value] : null;
    if (!info) info = tagInfo(cfg, mapName, value);
    return info;
  }

  function buildTag(info) {
    var tag = el('span', 'tag ' + (info.cls || 'tag-neutral'));
    var dot = el('span', 'tag-dot');
    dot.setAttribute('aria-hidden', 'true');
    tag.appendChild(dot);
    tag.appendChild(document.createTextNode(info.label));
    return tag;
  }

  function buildRowLink(p, row, col, className) {
    var btn = el('button', 'link-btn ' + className, String(row[col.key]));
    btn.type = 'button';
    btn.setAttribute('data-r5a-row-action', col.action);
    btn.setAttribute('data-row-id', String(row.id));
    return btn;
  }

  function normalizeRowAction(action) {
    if (typeof action === 'string') return { key: action, label: null, tone: '', ariaLabelField: '' };
    if (!action || typeof action !== 'object') return { key: '', label: null, tone: '', ariaLabelField: '' };
    return { key: action.key || action.action || '', label: action.label || null, tone: action.tone || '', ariaLabelField: action.ariaLabelField || '' };
  }

  function statusToggleConf(cfg) {
    return cfg.statusToggle || { onValue: '0', offValue: '1', onLabel: '正常', offLabel: '停用' };
  }

  function statusToggleIsOn(cfg, row) {
    var conf = statusToggleConf(cfg);
    return String(row.status) === String(conf.onValue);
  }

  function buildActionsCell(p, row) {
    var cfg = p.config;
    var td = el('td', 'is-actions r5a-actions');
    if (!(cfg.rowActions || []).length) {
      /* E6: no data-state action evidence → read-only dash placeholder. */
      td.classList.add('r5a-actions-empty');
      var dash = el('span', 'r5a-empty-action', cfg.emptyActionText || '—');
      dash.title = '数据态操作未采集（UNVERIFIED）';
      dash.setAttribute('aria-label', '数据态操作未采集');
      td.title = '数据态操作未采集（UNVERIFIED）';
      td.appendChild(dash);
      return td;
    }
    (cfg.rowActions || []).forEach(function (rawAction) {
      var action = normalizeRowAction(rawAction);
      var key = action.key;
      if (!key) return;
      var cls = 'link-btn';
      if (key === 'delete') cls += ' link-btn--danger';
      if (key === 'more') cls += ' r5a-more-btn';
      if (action.tone === 'warning') cls += ' link-btn--warn';
      if (action.tone === 'danger' && key !== 'delete') cls += ' link-btn--danger';
      if (action.tone === 'info') cls += ' r5a-link-info';
      if (action.tone === 'success') cls += ' link-btn--success';
      var label = action.label || (key === 'more' ? '更多 ▾' : (ACTION_LABELS[key] || key));
      if (key === 'toggleStatus' && !action.label) label = statusToggleIsOn(cfg, row) ? '停用' : '启用';
      var btn = el('button', cls, label);
      btn.type = 'button';
      btn.setAttribute('data-r5a-row-action', key);
      btn.setAttribute('data-row-id', String(row.id));
      if (action.ariaLabelField && row[action.ariaLabelField] !== undefined && row[action.ariaLabelField] !== null && row[action.ariaLabelField] !== '') {
        btn.setAttribute('aria-label', label + '：' + String(row[action.ariaLabelField]));
      }
      if (key === 'more') {
        btn.setAttribute('aria-haspopup', 'menu');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-controls', 'r5a-more-menu');
      }
      td.appendChild(btn);
    });
    if (cfg.actionsNote && cfg.actionsNote.field) {
      var noteVal = row[cfg.actionsNote.field];
      if (noteVal !== undefined && noteVal !== null && noteVal !== '') {
        var noteCls = 'r5a-actions-note' + (cfg.actionsNote.tone === 'success' ? ' r5a-actions-note--success' : '');
        var noteSpan = el('span', noteCls, String(noteVal));
        noteSpan.setAttribute('data-r5a-actions-note', '');
        td.appendChild(noteSpan);
      }
    }
    return td;
  }

  function buildRow(p, row, treeMeta) {
    var cfg = p.config;
    var tr = el('tr');
    tr.setAttribute('data-row-id', String(row.id));
    if (cfg.table && cfg.table.mode === 'tree') {
      var parentKey = cfg.table.parentKey || 'parentId';
      var pid = row[parentKey];
      tr.setAttribute('data-parent-id', pid === null || pid === undefined ? '' : String(pid));
      tr.setAttribute('aria-level', String((treeMeta && treeMeta.depth ? treeMeta.depth : 0) + 1));
    }
    cfg.columns.forEach(function (col) {
      if (col.type === 'actions') {
        tr.appendChild(buildActionsCell(p, row));
        return;
      }
      var td = el('td');
      var val = row[col.key];
      switch (col.type) {
        case 'treeName': {
          var depth = treeMeta && treeMeta.depth ? treeMeta.depth : 0;
          var indent = (cfg.table && cfg.table.indent ? cfg.table.indent : 20) * depth;
          var hasChildren = !!(treeMeta && treeMeta.hasChildren);
          var collapsed = !!(p.state && p.state.collapsed && p.state.collapsed[String(row.id)]);
          td.className = 'r5a-tree-cell';
          var indentEl = el('span', 'r5a-tree-indent');
          indentEl.style.width = indent + 'px';
          indentEl.setAttribute('aria-hidden', 'true');
          td.appendChild(indentEl);
          if (hasChildren) {
            var caret = el('button', 'r5a-row-toggle', collapsed ? '▸' : '▾');
            caret.type = 'button';
            caret.setAttribute('data-r5a-row-toggle', String(row.id));
            caret.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
            caret.setAttribute('aria-label', (collapsed ? '展开' : '收起') + (cfg.table.childLabel || '子部门') + ' ' + String(val));
            td.appendChild(caret);
          } else {
            var sp = el('span', 'r5a-row-toggle-spacer');
            sp.setAttribute('aria-hidden', 'true');
            td.appendChild(sp);
          }
          var nameSpan = el('span', 'cell-primary r5a-tree-name', val === undefined || val === null ? '' : String(val));
          nameSpan.title = val === undefined || val === null ? '' : String(val);
          td.appendChild(nameSpan);
          break;
        }
        case 'id':
          td.className = 'r5a-cell-id';
          td.textContent = String(val);
          break;
        case 'primary': {
          var pv = val === undefined || val === null || val === '' ? '-' : String(val);
          td.className = 'cell-primary r5a-ellipsis';
          td.textContent = pv;
          td.title = pv;
          break;
        }
        case 'monoDash': {
          var mdv = val === undefined || val === null || val === '' ? '-' : String(val);
          td.className = 'r5a-mono r5a-ellipsis';
          td.textContent = mdv;
          td.title = mdv;
          break;
        }
        case 'icon': {
          var iv = val === undefined || val === null ? '' : String(val);
          td.className = 'r5a-icon-cell';
          if (iv) {
            td.appendChild(svgIcon(iv));
          } else {
            td.textContent = '-';
          }
          break;
        }
        case 'mono':
          td.className = 'r5a-mono';
          td.textContent = String(val);
          break;
        case 'monoEllipsis':
          td.className = 'r5a-mono r5a-ellipsis';
          td.textContent = String(val);
          td.title = String(val);
          break;
        case 'num':
          td.className = 'r5a-num';
          td.textContent = String(val);
          break;
        case 'nowrap':
          td.className = 'r5a-nowrap';
          td.textContent = val === undefined || val === null || val === '' ? '-' : String(val);
          break;
        case 'text':
          td.textContent = val === undefined || val === null || val === '' ? '-' : String(val);
          break;
        case 'ellipsis': {
          var t = val === undefined || val === null || val === '' ? '-' : String(val);
          td.className = 'r5a-ellipsis';
          td.textContent = t;
          td.title = t;
          break;
        }
        case 'members': {
          var mt = Array.isArray(val) && val.length ? val.join('、') : '-';
          td.className = 'r5a-ellipsis';
          td.textContent = mt;
          td.title = mt;
          break;
        }
        case 'status':
          td.appendChild(buildTag(statusInfo(cfg, val)));
          break;
        case 'tagMap':
          td.appendChild(buildTag(tagInfo(cfg, col.map, val)));
          break;
        case 'linkMono':
          td.appendChild(buildRowLink(p, row, col, 'code-link r5a-mono'));
          break;
        case 'linkPrimary':
          td.appendChild(buildRowLink(p, row, col, 'r5a-link-title'));
          break;
        case 'boolTag': {
          var btv = val === true || val === 'true' || val === '1' || val === 1;
          td.appendChild(buildTag({ label: btv ? (col.trueLabel || '是') : (col.falseLabel || '否'), cls: btv ? (col.trueCls || 'tag-info') : (col.falseCls || 'tag-neutral') }));
          break;
        }
        case 'numEmphasis': {
          var nev = val === undefined || val === null || val === '' ? '-' : String(val);
          td.className = 'r5a-num r5a-num-emphasis';
          td.textContent = nev;
          break;
        }
        case 'numTone': {
          var ntv = val === undefined || val === null || val === '' ? '-' : String(val);
          var toneVal = col.toneKey ? String(row[col.toneKey] || 'ok') : 'ok';
          if (['ok', 'warn', 'danger'].indexOf(toneVal) === -1) toneVal = 'ok';
          td.className = 'r5a-num r5a-numtone r5a-numtone--' + toneVal;
          td.textContent = ntv;
          td.title = col.title || '示例数值（DEMO，不代表业务规则）';
          break;
        }
        case 'clamp2': {
          var c2v = val === undefined || val === null || val === '' ? '-' : String(val);
          td.className = 'r5a-clamp-cell';
          var c2s = el('span', 'r5a-clamp-2', c2v);
          c2s.title = c2v;
          td.title = c2v;
          td.appendChild(c2s);
          break;
        }
        case 'before': {
          var bvv = val === undefined || val === null || val === '' ? '-' : String(val);
          td.className = 'r5a-diff-before';
          td.textContent = bvv;
          td.title = bvv;
          break;
        }
        case 'after': {
          var avv = val === undefined || val === null || val === '' ? '-' : String(val);
          td.className = 'r5a-diff-after';
          var arrow = el('span', 'r5a-diff-arrow', '→');
          arrow.setAttribute('aria-hidden', 'true');
          td.appendChild(arrow);
          td.appendChild(document.createTextNode(avv));
          td.title = avv;
          break;
        }
        case 'noteLink': {
          var nlv = val === undefined || val === null || val === '' ? '-' : String(val);
          var nlb = el('button', 'link-btn r5a-note-link' + (col.mono ? ' r5a-mono' : ''), nlv);
          nlb.type = 'button';
          nlb.setAttribute('data-r5a-row-action', col.action || col.key);
          nlb.setAttribute('data-row-id', String(row.id));
          td.appendChild(nlb);
          break;
        }
        default:
          td.textContent = val === undefined || val === null ? '' : String(val);
      }
      tr.appendChild(td);
    });
    return tr;
  }

  function renderPagination(p, totalPages) {
    var cfg = p.config;
    var view = document.getElementById('view-' + cfg.pageKey);
    var nav = view ? view.querySelector('[data-r5a-pagination]') : null;
    if (!nav) return;
    clear(nav);

    var sizeSel = null;
    if (cfg.pagination.pageSizes && cfg.pagination.pageSizes.length) {
      sizeSel = el('select', 'input select r5a-page-size');
      sizeSel.setAttribute('data-r5a-page-size', cfg.pageKey);
      sizeSel.setAttribute('aria-label', '每页条数（DEMO）');
      cfg.pagination.pageSizes.forEach(function (n) {
        var opt = el('option', '', n + ' 条/页');
        opt.value = String(n);
        if (Number(n) === p.state.pageSize) opt.selected = true;
        sizeSel.appendChild(opt);
      });
      if (cfg.pagination.pageSizePosition !== 'end') nav.appendChild(sizeSel);
    }

    function make(label, value, disabled, current) {
      var btn = el('button', 'page-btn', label);
      btn.type = 'button';
      btn.setAttribute('data-r5a-page', value);
      if (disabled) btn.disabled = true;
      if (current) {
        btn.classList.add('is-current');
        btn.setAttribute('aria-current', 'page');
      }
      return btn;
    }

    nav.appendChild(make('‹', 'prev', p.state.page <= 1, false));
    for (var i = 1; i <= totalPages; i++) {
      nav.appendChild(make(String(i), String(i), false, i === p.state.page));
    }
    nav.appendChild(make('›', 'next', p.state.page >= totalPages, false));
    if (sizeSel && cfg.pagination.pageSizePosition === 'end') nav.appendChild(sizeSel);

    if (cfg.pagination.hideJump) return;
    var jumpForm = el('form', 'r5-jump-form');
    jumpForm.setAttribute('data-r5a-jump-form', cfg.pageKey);
    var input = el('input', 'input');
    input.type = 'number';
    input.min = '1';
    input.max = String(Math.max(1, totalPages));
    input.value = String(p.state.page);
    input.setAttribute('aria-label', '前往页码（DEMO）');
    input.setAttribute('data-r5a-jump-input', '');
    var jumpBtn = el('button', 'btn btn-secondary btn-sm', '前往');
    jumpBtn.type = 'submit';
    jumpForm.appendChild(input);
    jumpForm.appendChild(jumpBtn);
    nav.appendChild(jumpForm);
  }

  function treeSearchActive(p) {
    var cfg = p.config;
    return !!(cfg.table && cfg.table.search && String(p.state.treeSearch || '').trim());
  }

  function leftNodeActive(p) {
    var id = p.state.leftNodeId;
    return !!(p.config.leftPanel && id !== null && id !== undefined && id !== '');
  }

  /* E5: ids included in the tree view: filter fields + candidate search +
     left-panel selection, with the ancestor chain always retained. */
  function computeTreeIncluded(p) {
    var cfg = p.config;
    var st = p.state;
    var parentKey = (cfg.table && cfg.table.parentKey) || 'parentId';
    var base = getFilteredRows(p);
    var set = {};
    base.forEach(function (r) { set[String(r.id)] = true; });
    var search = String(st.treeSearch || '').trim().toLowerCase();
    if (cfg.table && cfg.table.search && search) {
      var keys = cfg.table.searchKeys || [];
      var hitSet = {};
      base.forEach(function (r) {
        var hit = keys.some(function (k) {
          return String(r[k] === undefined || r[k] === null ? '' : r[k]).toLowerCase().indexOf(search) !== -1;
        });
        if (hit) hitSet[String(r.id)] = true;
      });
      set = hitSet;
    }
    if (cfg.leftPanel && leftNodeActive(p)) {
      var sub = {};
      sub[String(st.leftNodeId)] = true;
      var changed = true;
      while (changed) {
        changed = false;
        p.state.rows.forEach(function (r) {
          var pid = r[parentKey];
          if (pid !== null && pid !== undefined && sub[String(pid)] && !sub[String(r.id)]) {
            sub[String(r.id)] = true;
            changed = true;
          }
        });
      }
      Object.keys(set).forEach(function (id) { if (!sub[id]) delete set[id]; });
    }
    var included = {};
    Object.keys(set).forEach(function (id) {
      included[id] = true;
      var cur = findRow(p, id);
      var guard = 0;
      while (cur && guard++ < 200) {
        var pid = cur[parentKey];
        if (pid === null || pid === undefined || pid === '') break;
        included[String(pid)] = true;
        cur = findRow(p, pid);
      }
    });
    return included;
  }

  /* E6: depth-first flatten for table.mode:'tree' (parentId -> children). */
  function flattenTreeRows(p, included) {
    var cfg = p.config;
    var parentKey = cfg.table.parentKey || 'parentId';
    var orderKey = cfg.table.orderKey || 'order';
    if (!included) included = computeTreeIncluded(p);
    var byParent = {};
    p.state.rows.forEach(function (row) {
      var pid = row[parentKey];
      var key = pid === null || pid === undefined || pid === '' ? '' : String(pid);
      if (!byParent[key]) byParent[key] = [];
      byParent[key].push(row);
    });
    Object.keys(byParent).forEach(function (key) {
      byParent[key].sort(function (a, b) {
        var ao = Number(a[orderKey]); var bo = Number(b[orderKey]);
        if (isNaN(ao)) ao = 0; if (isNaN(bo)) bo = 0;
        if (ao !== bo) return ao - bo;
        return Number(a.id) - Number(b.id);
      });
    });
    var out = [];
    var collapsed = p.state.collapsed || {};
    function walk(pid, depth) {
      var list = (byParent[pid] || []).filter(function (r) { return included[String(r.id)]; });
      list.forEach(function (row) {
        var childKey = String(row.id);
        var children = (byParent[childKey] || []).filter(function (r) { return included[String(r.id)]; });
        out.push({ row: row, depth: depth, hasChildren: children.length > 0, hidden: false });
        if (children.length && !collapsed[childKey]) {
          walk(childKey, depth + 1);
        }
      });
    }
    walk('', 0);
    return out;
  }

  /* E5: left tree panel (base-category). */
  function renderLeftPanel(p) {
    var cfg = p.config;
    var lp = cfg.leftPanel;
    if (!lp) return;
    var view = document.getElementById('view-' + cfg.pageKey);
    var host = view ? view.querySelector('[data-r5a-left-tree]') : null;
    if (!host) return;
    var parentKey = (cfg.table && cfg.table.parentKey) || 'parentId';
    var orderKey = (cfg.table && cfg.table.orderKey) || 'order';
    var nameKey = lp.nameKey || (cfg.table && cfg.table.labelKey) || 'categoryName';
    var rows = p.state.rows;
    var children = {};
    rows.forEach(function (r) {
      var pid = r[parentKey];
      var k = pid === null || pid === undefined || pid === '' ? '' : String(pid);
      if (!children[k]) children[k] = [];
      children[k].push(r);
    });
    Object.keys(children).forEach(function (k) {
      children[k].sort(function (a, b) {
        var ao = Number(a[orderKey]) || 0; var bo = Number(b[orderKey]) || 0;
        if (ao !== bo) return ao - bo;
        return Number(a.id) - Number(b.id);
      });
    });
    var search = String(p.state.leftSearch || '').trim().toLowerCase();
    var matched = null;
    if (search) {
      matched = {};
      rows.forEach(function (r) {
        if (String(r[nameKey] || '').toLowerCase().indexOf(search) !== -1) {
          matched[String(r.id)] = true;
          var cur = r; var guard = 0;
          while (cur && guard++ < 200) {
            var pid = cur[parentKey];
            if (pid === null || pid === undefined || pid === '') break;
            matched[String(pid)] = true;
            cur = findRow(p, pid);
          }
        }
      });
    }
    clear(host);
    var tree = el('div', 'r5a-left-tree-inner');
    tree.setAttribute('role', 'tree');
    tree.setAttribute('aria-label', lp.title || '分类树');
    var allBtn = el('button', 'r5a-left-node r5a-left-all');
    allBtn.type = 'button';
    allBtn.setAttribute('role', 'treeitem');
    allBtn.setAttribute('data-r5a-left-node', '');
    allBtn.setAttribute('aria-selected', leftNodeActive(p) ? 'false' : 'true');
    allBtn.appendChild(el('span', 'r5a-left-name', '全部'));
    tree.appendChild(allBtn);
    var visibleCount = 0;
    var collapsed = p.state.leftCollapsed || {};
    function walk(pid, depth) {
      (children[pid] || []).forEach(function (row) {
        var id = String(row.id);
        if (matched && !matched[id]) return;
        var kids = (children[id] || []).filter(function (c) { return !matched || matched[String(c.id)]; });
        var isCollapsed = !!collapsed[id];
        visibleCount += 1;
        var btn = el('button', 'r5a-left-node');
        btn.type = 'button';
        btn.setAttribute('role', 'treeitem');
        btn.setAttribute('data-r5a-left-node', id);
        btn.setAttribute('aria-selected', String(String(p.state.leftNodeId || '') === id));
        btn.style.paddingLeft = (depth * 16) + 'px';
        if (kids.length) {
          btn.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
          var caret = el('span', 'r5a-left-caret', isCollapsed ? '▸' : '▾');
          caret.setAttribute('data-r5a-left-toggle', id);
          caret.setAttribute('aria-hidden', 'true');
          btn.appendChild(caret);
        } else {
          btn.appendChild(el('span', 'r5a-left-caret-spacer', ''));
        }
        btn.appendChild(el('span', 'r5a-left-name', String(row[nameKey] || '')));
        tree.appendChild(btn);
        if (kids.length && !isCollapsed) walk(id, depth + 1);
      });
    }
    walk('', 0);
    host.appendChild(tree);
    if (visibleCount === 0) {
      var emptyEl = el('div', 'r5a-left-empty', lp.emptyLabel || '未找到分类');
      emptyEl.setAttribute('role', 'status');
      host.appendChild(emptyEl);
    }
  }

  function renderPage(p) {
    var cfg = p.config;
    var st = p.state;
    var view = document.getElementById('view-' + cfg.pageKey);
    if (!view || !st) return;

    var filtered = getFilteredRows(p);
    var total = filtered.length;
    var isTree = !!(cfg.table && cfg.table.mode === 'tree');
    var treeIncluded = null;
    if (isTree) {
      treeIncluded = computeTreeIncluded(p);
      total = Object.keys(treeIncluded).length;
    }
    var pageSize = cfg.pagination ? st.pageSize : Math.max(1, total);
    var totalPages = cfg.pagination ? Math.max(1, Math.ceil(total / pageSize)) : 1;
    if (st.page > totalPages) st.page = totalPages;
    if (st.page < 1) st.page = 1;
    var sourceRows = (cfg.demoRowsToggle && st.demoRowsOn === false) ? 0 : st.rows.length;

    if (st.mode === 'list' && total === 0) {
      st.mode = (sourceRows > 0 && (hasActiveFilter(p) || treeSearchActive(p) || leftNodeActive(p))) ? 'no-result' : 'empty';
    }
    var mode = st.mode;
    var inTableEmpty = !!(cfg.emptyState && cfg.emptyState.inTable);

    var tbody = view.querySelector('[data-r5a-tbody]');
    if (isTree) {
      var treeList = flattenTreeRows(p, treeIncluded);
      if (tbody) {
        clear(tbody);
        treeList.forEach(function (item) {
          var tr = buildRow(p, item.row, { depth: item.depth, hasChildren: item.hasChildren });
          if (item.hidden) tr.hidden = true;
          tbody.appendChild(tr);
        });
      }
    } else {
      var slice = cfg.pagination ? filtered.slice((st.page - 1) * pageSize, st.page * pageSize) : filtered;
      if (tbody) {
        clear(tbody);
        slice.forEach(function (row) {
          tbody.appendChild(buildRow(p, row));
        });
      }
    }

    var count = view.querySelector('[data-r5a-count]');
    var metaEl = view.querySelector('[data-r5a-page-meta]');
    if (count) {
      if (mode === 'loading') count.textContent = '加载中（示例）';
      else if (mode === 'error') count.textContent = '加载失败（示例）';
      else count.textContent = '共 ' + total + ' ' + (cfg.countUnit || '条示例') + '（DEMO）';
    }
    if (metaEl) {
      if (mode === 'loading') metaEl.textContent = '加载中（示例）';
      else if (mode === 'error') metaEl.textContent = '加载失败（示例）';
      else if (cfg.pagination) {
        if (total === 0 && inTableEmpty) metaEl.textContent = (cfg.pagination.emptyMeta === 'total')
          ? ('共 0 ' + (cfg.countUnit || '条示例') + '（DEMO）')
          : ('第 1/1 页 · ' + pageSize + ' 条/页（DEMO）');
        else metaEl.textContent = '第 ' + (total ? st.page : 0) + '/' + (total ? totalPages : 0) + ' 页 · ' + pageSize + ' 条/页（DEMO）';
      } else metaEl.textContent = '共 ' + total + ' ' + (cfg.countUnit || '条示例') + '（DEMO）';
    }

    var showTable = (mode === 'list' && total > 0) || (mode === 'empty' && inTableEmpty);
    var tableWrap = view.querySelector('[data-r5a-table-wrap]');
    if (tableWrap) tableWrap.hidden = !showTable;
    var pagNav = view.querySelector('[data-r5a-pagination]');
    if (pagNav) pagNav.hidden = !(showTable || (mode === 'empty' && inTableEmpty));

    var stateNames = ['loading', 'error', 'empty', 'no-result'];
    stateNames.forEach(function (name) {
      var node = view.querySelector('[data-r5a-state="' + name + '"]');
      if (node) node.hidden = mode !== name;
    });

    if (cfg.demoRowsToggle) {
      var demoBtn = view.querySelector('[data-r5a-action="toggle-demo-rows"]');
      if (demoBtn) {
        demoBtn.textContent = st.demoRowsOn
          ? (cfg.demoRowsToggleOffLabel || '返回空态（DEMO）')
          : (cfg.demoRowsToggleOnLabel || '查看示例行（DEMO）');
      }
    }
    if (cfg.leftPanel) renderLeftPanel(p);
    if (cfg.pagination) renderPagination(p, totalPages);
  }

  /* ------------------------------------------------------------------------
     Overlays · shared confirm modal + more menu
     ------------------------------------------------------------------------ */
  function ensureShared() {
    if (shared) return shared;

    var cm = el('div', 'modal r5a-confirm-modal');
    cm.id = 'r5a-confirm-modal';
    cm.dataset.open = 'false';
    cm.setAttribute('role', 'alertdialog');
    cm.setAttribute('aria-modal', 'true');
    cm.setAttribute('aria-labelledby', 'r5a-confirm-title');
    cm.setAttribute('aria-describedby', 'r5a-confirm-desc');
    cm.hidden = true;

    var cback = el('div', 'modal-backdrop');
    cback.setAttribute('data-action', 'close-modal');
    cback.setAttribute('data-modal-backdrop', '');
    cback.setAttribute('aria-hidden', 'true');
    cm.appendChild(cback);

    var cdialog = el('div', 'modal-dialog');
    var chead = el('header', 'modal-head');
    var chd = el('div');
    chd.appendChild(el('p', 'modal-kicker', 'CONFIRM · DEMO'));
    var ch2 = el('h2', '', '确认操作（演示）');
    ch2.id = 'r5a-confirm-title';
    ch2.setAttribute('data-r5a-confirm-title', '');
    chd.appendChild(ch2);
    chead.appendChild(chd);
    var cclose = el('button', 'icon-btn');
    cclose.type = 'button';
    cclose.setAttribute('data-action', 'close-modal');
    cclose.setAttribute('aria-label', '关闭确认弹窗');
    cclose.appendChild(svgIcon('i-x'));
    chead.appendChild(cclose);
    cdialog.appendChild(chead);

    var cbody = el('div', 'modal-body');
    var cdesc = el('p', 'modal-desc', '该操作为静态演示。');
    cdesc.id = 'r5a-confirm-desc';
    cdesc.setAttribute('data-r5a-confirm-desc', '');
    cbody.appendChild(cdesc);
    cdialog.appendChild(cbody);

    var cfoot = el('footer', 'modal-foot');
    var cancel = el('button', 'btn btn-secondary', '取消');
    cancel.type = 'button';
    cancel.setAttribute('data-action', 'close-modal');
    cancel.setAttribute('data-autofocus', '');
    cfoot.appendChild(cancel);
    var ok = el('button', 'btn btn-primary', '确认（演示）');
    ok.type = 'button';
    ok.id = 'r5a-confirm-ok';
    ok.setAttribute('data-r5a-action', 'confirm-ok');
    cfoot.appendChild(ok);
    cdialog.appendChild(cfoot);
    cm.appendChild(cdialog);
    document.body.appendChild(cm);

    var mm = el('div', 'r5a-more-menu');
    mm.id = 'r5a-more-menu';
    mm.setAttribute('role', 'menu');
    mm.hidden = true;
    document.body.appendChild(mm);

    shared = { confirm: cm, confirmTitle: ch2, confirmDesc: cdesc, confirmOk: ok, moreMenu: mm };

    document.addEventListener('r5a:modal-closed', function (event) {
      var id = event && event.detail ? event.detail.id : '';
      if (id === 'r5a-confirm-modal') resetConfirm();
    });
    return shared;
  }

  function resetConfirm() {
    confirmState = null;
    if (!shared) return;
    shared.confirmTitle.textContent = '确认操作（演示）';
    shared.confirmDesc.textContent = '该操作为静态演示。';
    shared.confirmOk.textContent = '确认（演示）';
    shared.confirmOk.className = 'btn btn-primary';
  }

  function openConfirm(opts) {
    ensureShared();
    resetConfirm();
    confirmState = { pageKey: opts.pageKey, kind: opts.kind, rowId: String(opts.rowId), bulkKey: opts.bulkKey || '', statusOpKey: opts.statusOpKey || '', moreKey: opts.moreKey || '' };
    shared.confirmTitle.textContent = opts.title;
    shared.confirmDesc.textContent = opts.desc;
    shared.confirmOk.textContent = opts.okLabel || '确认（演示）';
    shared.confirmOk.className = opts.okClass || 'btn btn-primary';
    var keepDrawer = !!opts.keepDrawer || !!(opts.trigger && typeof opts.trigger.closest === 'function' && opts.trigger.closest('.drawer.is-open'));
    openModal('r5a-confirm-modal', opts.trigger || document.activeElement, keepDrawer ? { keepDrawer: true } : null);
  }

  function closeMoreMenu(restoreFocus) {
    if (!shared) return;
    var mm = shared.moreMenu;
    if (mm.hidden) return;
    mm.hidden = true;
    clear(mm);
    mm.removeAttribute('data-r5a-more-menu');
    var trigger = moreState.trigger;
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus && typeof trigger.focus === 'function' && document.contains(trigger)) trigger.focus();
    }
    moreState = { pageKey: null, rowId: null, trigger: null };
  }

  function moreMenuDef(cfg, key) {
    var list = cfg.moreMenu || [];
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      if (it && typeof it === 'object' && (it.key === key || it.action === key)) return it;
    }
    return null;
  }

  function openMoreMenu(p, row, trigger) {
    ensureShared();
    closeMoreMenu(false);
    var mm = shared.moreMenu;
    clear(mm);
    mm.setAttribute('data-r5a-more-menu', p.config.pageKey);

    var items = (Array.isArray(p.config.moreMenu) && p.config.moreMenu.length)
      ? p.config.moreMenu
      : [{ key: 'toggleStatus' }, { key: 'delete', tone: 'danger' }];
    var firstBtn = null;
    items.forEach(function (raw, idx) {
      var it = (raw && typeof raw === 'object') ? raw : { key: raw };
      var key = it.key || it.action || '';
      if (!key) return;
      var tone = it.tone || (key === 'delete' ? 'danger' : '');
      if (key === 'delete' && idx > 0) {
        var sep = el('div', 'r5a-more-sep');
        sep.setAttribute('role', 'separator');
        mm.appendChild(sep);
      }
      var label = it.label || (key === 'toggleStatus' ? (statusToggleIsOn(p.config, row) ? '停用' : '启用') : (ACTION_LABELS[key] || key));
      var cls = 'r5a-more-item' + (tone === 'danger' ? ' r5a-more-item--danger' : (tone === 'warning' ? ' r5a-more-item--warn' : ''));
      var btn = el('button', cls, label);
      btn.type = 'button';
      btn.setAttribute('role', 'menuitem');
      btn.setAttribute('data-r5a-more-action', key);
      btn.setAttribute('data-row-id', String(row.id));
      mm.appendChild(btn);
      if (!firstBtn) firstBtn = btn;
    });

    mm.hidden = false;
    var rect = trigger.getBoundingClientRect();
    var mmRect = mm.getBoundingClientRect();
    var left = Math.min(rect.right - mmRect.width, window.innerWidth - mmRect.width - 8);
    if (left < 8) left = 8;
    var top = rect.bottom + 6;
    if (top + mmRect.height > window.innerHeight - 8) top = Math.max(8, rect.top - mmRect.height - 6);
    mm.style.left = Math.round(left) + 'px';
    mm.style.top = Math.round(top) + 'px';

    moreState = { pageKey: p.config.pageKey, rowId: String(row.id), trigger: trigger };
    trigger.setAttribute('aria-expanded', 'true');
    if (firstBtn) firstBtn.focus();
  }

  function handleMoreMenuAction(p, row, def, trigger) {
    var op = def.op;
    var cf = def.confirm || null;
    var toneCls = def.tone === 'danger' ? 'btn btn-danger' : 'btn btn-primary';
    if (op && op.kind === 'status') {
      var cur = String(row[op.field] === undefined || row[op.field] === null ? '' : row[op.field]);
      var blocked = String(cur) === String(op.to) || (Array.isArray(op.blockIfIn) && op.blockIfIn.indexOf(cur) !== -1);
      if (blocked) {
        toast('示例反馈：当前已是该状态（DEMO，不执行真实操作）');
        return;
      }
      openConfirm({
        pageKey: p.config.pageKey,
        kind: 'statusOp',
        rowId: row.id,
        statusOpKey: def.key,
        title: (cf && cf.title) || ((def.label || '更新') + '（演示）'),
        desc: (cf && cf.desc) || ('将更新本地 DEMO 状态（真实规则未采集 UNVERIFIED；不执行真实操作）。'),
        okLabel: (cf && cf.okLabel) || ('确认' + (def.label || '更新') + '（演示）'),
        okClass: (cf && cf.okClass) || toneCls,
        trigger: trigger
      });
      return;
    }
    if (cf) {
      openConfirm({
        pageKey: p.config.pageKey,
        kind: 'moreToast',
        rowId: row.id,
        moreKey: def.key,
        title: cf.title || ((def.label || '操作') + '（演示）'),
        desc: cf.desc || '该操作为静态演示。',
        okLabel: cf.okLabel || '确认（演示）',
        okClass: cf.okClass || toneCls,
        trigger: trigger
      });
      return;
    }
    toast(def.demoToast || '示例反馈：该动作为静态演示（不执行真实操作）');
  }

  /* ------------------------------------------------------------------------
     Page overlays · create modal, note modals, drawer, value dialog
     ------------------------------------------------------------------------ */
  function ensurePageOverlays(p) {
    var cfg = p.config;
    if (cfg.create) buildCreateModal(p);
    Object.keys(cfg.notes || {}).forEach(function (key) {
      buildNoteModal(cfg.notes[key], p);
    });
    if (cfg.valueDialog) buildValueDialog(cfg.valueDialog);
    if (cfg.detail && cfg.detail.container === 'dialog') buildDetailDialog(p);
    else if (cfg.detail && cfg.detail.tabs) buildTabbedDetailDrawer(p);
    else if (cfg.detail && cfg.detail.drawerId) buildDetailDrawer(p);
    if (cfg.configDrawer) {
      p.state.configRows = (p.data[cfg.configDrawer.table.rowsKey || cfg.configDrawer.table.key || 'dimensionRows'] || []).map(copyRow);
      buildConfigDrawer(p);
    }
  }

  function buildNoteModal(note, p) {
    if (document.getElementById(note.id)) return;
    var modal = el('div', 'modal r5a-note-modal');
    modal.id = note.id;
    modal.dataset.open = 'false';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', note.id + '-title');
    modal.setAttribute('aria-describedby', note.id + '-desc');
    if (p && p.config) modal.setAttribute('data-r5a-page-key', p.config.pageKey);
    modal.hidden = true;

    var back = el('div', 'modal-backdrop');
    back.setAttribute('data-action', 'close-modal');
    back.setAttribute('data-modal-backdrop', '');
    back.setAttribute('aria-hidden', 'true');
    modal.appendChild(back);

    var dialog = el('div', 'modal-dialog');
    var head = el('header', 'modal-head');
    var hd = el('div');
    hd.appendChild(el('p', 'modal-kicker', 'UNVERIFIED · DEMO'));
    var h2 = el('h2', '', note.title);
    h2.id = note.id + '-title';
    h2.setAttribute('data-r5a-note-title', '');
    hd.appendChild(h2);
    head.appendChild(hd);
    var x = el('button', 'icon-btn');
    x.type = 'button';
    x.setAttribute('data-action', 'close-modal');
    x.setAttribute('aria-label', '关闭提示弹窗');
    x.appendChild(svgIcon('i-x'));
    head.appendChild(x);
    dialog.appendChild(head);

    var body = el('div', 'modal-body');
    var desc = el('p', 'modal-desc', note.desc);
    desc.id = note.id + '-desc';
    desc.setAttribute('data-r5a-note-desc', '');
    body.appendChild(desc);
    dialog.appendChild(body);

    var foot = el('footer', 'modal-foot');
    (note.actions || []).forEach(function (a) {
      var ab = el('button', 'btn ' + (a.tone === 'primary' ? 'btn-primary' : 'btn-secondary'), a.label || '操作');
      ab.type = 'button';
      ab.setAttribute('data-r5a-action', a.action);
      if (a.field) ab.setAttribute('data-r5a-line-field', a.field);
      foot.appendChild(ab);
    });
    var ok = el('button', 'btn btn-secondary', '知道了');
    ok.type = 'button';
    ok.setAttribute('data-action', 'close-modal');
    ok.setAttribute('data-autofocus', '');
    foot.appendChild(ok);
    dialog.appendChild(foot);

    modal.appendChild(dialog);
    document.body.appendChild(modal);
  }

  function buildValueDialog(vd) {
    if (document.getElementById(vd.dialogId)) return;
    var titleId = vd.titleId || (vd.dialogId + '-title');
    var textId = vd.textId || (vd.dialogId + '-text');
    var modal = el('div', 'modal r5a-value-modal');
    modal.id = vd.dialogId;
    modal.dataset.open = 'false';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', titleId);
    modal.setAttribute('aria-describedby', textId);
    modal.hidden = true;

    var back = el('div', 'modal-backdrop');
    back.setAttribute('data-action', 'close-modal');
    back.setAttribute('data-modal-backdrop', '');
    back.setAttribute('aria-hidden', 'true');
    modal.appendChild(back);

    var dialog = el('div', 'modal-dialog');
    dialog.style.width = 'min(' + (vd.width || 480) + 'px, 100%)';
    var head = el('header', 'modal-head');
    var hd = el('div');
    hd.appendChild(el('p', 'modal-kicker', 'VALUE · DEMO'));
    var h2 = el('h2', '', vd.title || '参数值');
    h2.id = titleId;
    hd.appendChild(h2);
    head.appendChild(hd);
    var x = el('button', 'icon-btn');
    x.type = 'button';
    x.setAttribute('data-action', 'close-modal');
    x.setAttribute('aria-label', '关闭');
    x.appendChild(svgIcon('i-x'));
    head.appendChild(x);
    dialog.appendChild(head);

    var body = el('div', 'modal-body');
    var val = el('div', 'r5a-value-text');
    val.id = textId;
    val.setAttribute('data-r5a-value', '');
    body.appendChild(val);
    dialog.appendChild(body);

    modal.appendChild(dialog);
    document.body.appendChild(modal);
  }

  /* E3: read-only detail dialog (operlog) — X + Esc/backdrop only, no footer. */
  function buildDetailDialog(p) {
    var d = p.config.detail;
    if (document.getElementById(d.dialogId)) return;
    var titleId = d.titleId || (d.dialogId + '-title');
    var modal = el('div', 'modal r5a-detail-dialog');
    modal.id = d.dialogId;
    modal.dataset.open = 'false';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', titleId);
    modal.setAttribute('data-r5a-dialog', p.config.pageKey);
    modal.hidden = true;
    var back = el('div', 'modal-backdrop');
    back.setAttribute('data-action', 'close-modal');
    back.setAttribute('data-modal-backdrop', '');
    back.setAttribute('aria-hidden', 'true');
    modal.appendChild(back);
    var dialog = el('div', 'modal-dialog');
    dialog.style.width = 'min(' + (d.width || 760) + 'px, 100%)';
    var head = el('header', 'modal-head');
    var hd = el('div');
    hd.appendChild(el('p', 'modal-kicker', 'DETAIL · DEMO'));
    var h2 = el('h2', '', d.title || '详情');
    h2.id = titleId;
    hd.appendChild(h2);
    head.appendChild(hd);
    var x = el('button', 'icon-btn');
    x.type = 'button';
    x.setAttribute('data-action', 'close-modal');
    x.setAttribute('aria-label', '关闭');
    x.appendChild(svgIcon('i-x'));
    head.appendChild(x);
    dialog.appendChild(head);
    var body = el('div', 'modal-body');
    body.appendChild(el('p', 'modal-desc', '只读详情（DEMO）；字段结构已采集（VERIFIED），数据为中性示例。'));
    var grid = el('div', 'r5a-detail-grid r5a-detail-dialog-grid');
    grid.setAttribute('data-r5a-detail-fields', p.config.pageKey);
    body.appendChild(grid);
    dialog.appendChild(body);
    modal.appendChild(dialog);
    document.body.appendChild(modal);
  }

  function fillDetailFields(host, fields, row, cfg) {
    clear(host);
    (fields || []).forEach(function (f) {
      var item = el('div', 'r5a-detail-item' + (f.col === 'full' ? ' r5a-detail-item--full' : ''));
      item.appendChild(el('span', 'r5a-detail-label', f.label));
      var value = el('span', 'r5a-detail-value' + (f.mono ? ' r5a-detail-mono' : '') + (f.scroll ? ' r5a-detail-scroll' : ''));
      var raw = row[f.key];
      if (f.type === 'status') {
        value.appendChild(buildTag(statusInfo(cfg, raw)));
      } else if (f.type === 'tagMap') {
        value.appendChild(buildTag(detailTagInfo(cfg, f.map, raw)));
      } else if (f.type === 'noteLink') {
        var nlText = raw === undefined || raw === null || raw === '' ? '-' : String(raw);
        var nlBtn = el('button', 'link-btn r5a-note-link' + (f.mono ? ' r5a-mono' : ''), nlText);
        nlBtn.type = 'button';
        nlBtn.setAttribute('data-r5a-row-action', f.action || f.key);
        nlBtn.setAttribute('data-row-id', String(row.id === undefined ? '' : row.id));
        value.appendChild(nlBtn);
      } else if (f.type === 'members') {
        value.textContent = Array.isArray(raw) && raw.length ? raw.join('、') : '-';
      } else {
        value.textContent = raw === undefined || raw === null || raw === '' ? '-' : String(raw);
      }
      item.appendChild(value);
      host.appendChild(item);
    });
  }

  function openDetailDialog(p, row, trigger) {
    var d = p.config.detail;
    if (!d || d.container !== 'dialog') return;
    var modal = document.getElementById(d.dialogId);
    if (!modal) return;
    var host = modal.querySelector('[data-r5a-detail-fields]');
    if (!host) return;
    fillDetailFields(host, d.fields || [], row, p.config);
    openModal(d.dialogId, trigger);
  }

  /* ------------------------------------------------------------------------
     E2/E3: multi-tab detail drawer + blocks (fields / table / timeline /
     notice / actions) for R5 Batch 4A supplier pages.
     ------------------------------------------------------------------------ */
  function appendDetailTimeline(host, block, ctx) {
    var sec = el('section', 'r5a-detail-block');
    sec.setAttribute('data-r5a-detail-block', 'timeline');
    sec.setAttribute('data-r5a-block', block.key || 'timeline');
    if (block.title) sec.appendChild(el('h3', 'r5a-detail-block-title', block.title));
    var items = Array.isArray(block.items) ? block.items : (ctx && Array.isArray(ctx[block.key]) ? ctx[block.key] : []);
    if (!items.length) {
      var emp = el('p', 'r5a-timeline-empty', block.emptyText || '暂无审批历史');
      emp.setAttribute('data-r5a-timeline-empty', block.key || 'timeline');
      sec.appendChild(emp);
    } else {
      var ol = el('ol', 'r5a-timeline');
      ol.setAttribute('role', 'list');
      ol.setAttribute('data-r5a-timeline', block.key || 'timeline');
      items.forEach(function (it) {
        var li = el('li', 'r5a-timeline-item');
        li.setAttribute('data-r5a-timeline-item', '');
        var marker = el('span', 'r5a-timeline-marker');
        marker.setAttribute('aria-hidden', 'true');
        li.appendChild(marker);
        var content = el('div', 'r5a-timeline-content');
        content.appendChild(el('p', 'r5a-timeline-time', it.time || '-'));
        content.appendChild(el('p', 'r5a-timeline-node', it.node || '-'));
        content.appendChild(el('p', 'r5a-timeline-meta', '处理人：' + (it.handler || '-') + ' · 动作：' + (it.action || '-')));
        content.appendChild(el('p', 'r5a-timeline-opinion', '意见：' + (it.opinion || '-')));
        li.appendChild(content);
        ol.appendChild(li);
      });
      sec.appendChild(ol);
    }
    host.appendChild(sec);
  }

  function appendDetailTable(host, block, ctx, cfg, rowId) {
    var key = block.rowsKey || block.key || 'table';
    var rows = Array.isArray(ctx[key]) ? ctx[key] : [];
    var sec = el('section', 'r5a-detail-block');
    sec.setAttribute('data-r5a-detail-block', 'table');
    sec.setAttribute('data-r5a-block', block.key || key);
    var head = el('div', 'r5a-block-head');
    if (block.title) head.appendChild(el('h3', 'r5a-detail-block-title', block.title));
    if (block.count !== false) {
      var cnt = el('span', 'r5a-block-count', '共 ' + rows.length + ' 条（DEMO）');
      cnt.setAttribute('data-r5a-block-count', block.key || key);
      head.appendChild(cnt);
    }
    sec.appendChild(head);
    if (!rows.length) {
      var emp = el('p', 'r5a-subtable-empty', block.emptyText || '暂无数据');
      emp.setAttribute('data-r5a-empty-text', block.key || key);
      sec.appendChild(emp);
      host.appendChild(sec);
      return;
    }
    var wrap = el('div', 'table-scroll r5a-subtable-scroll' + (block.innerScroll ? ' r5a-inner-scroll' : ''));
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('tabindex', '0');
    wrap.setAttribute('aria-label', (block.title || '子表') + '（DEMO 演示数据）');
    var table = el('table', 'data-table r5a-table r5a-subtable');
    table.setAttribute('data-r5a-subtable', block.key || key);
    if (block.minWidth) table.style.minWidth = Number(block.minWidth) + 'px';
    table.appendChild(el('caption', 'sr-only', (block.title || '子表') + '（DEMO 演示数据）'));
    var thead = el('thead');
    var htr = el('tr');
    (block.columns || []).forEach(function (c) {
      var th = el('th', c.type === 'actions' ? 'is-actions' : '');
      th.setAttribute('scope', 'col');
      th.textContent = c.label;
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    table.appendChild(thead);
    var tbody = el('tbody');
    rows.forEach(function (sr, sIdx) {
      var tr = el('tr');
      tr.setAttribute('data-r5a-subrow', String(sr.id === undefined ? sIdx : sr.id));
      tr.setAttribute('data-row-id', String(rowId === undefined ? '' : rowId));
      (block.columns || []).forEach(function (c) {
        var td = el('td');
        var v = sr[c.key];
        var text = v === undefined || v === null || v === '' ? '-' : String(v);
        switch (c.type) {
          case 'mono':
            td.className = 'r5a-mono';
            td.textContent = text;
            break;
          case 'nowrap':
            td.className = 'r5a-nowrap';
            td.textContent = text;
            break;
          case 'num':
            td.className = 'r5a-num';
            td.textContent = text;
            break;
          case 'numTone': {
            var tv = c.toneKey ? String(sr[c.toneKey] || 'ok') : 'ok';
            if (['ok', 'warn', 'danger'].indexOf(tv) === -1) tv = 'ok';
            td.className = 'r5a-num r5a-numtone r5a-numtone--' + tv;
            td.textContent = text;
            td.title = c.title || '示例数值（DEMO，不代表业务规则）';
            break;
          }
          case 'ellipsis':
            td.className = 'r5a-ellipsis';
            td.textContent = text;
            td.title = text;
            break;
          case 'primary':
            td.className = 'cell-primary r5a-ellipsis';
            td.textContent = text;
            td.title = text;
            break;
          case 'tagMap':
            td.appendChild(buildTag(detailTagInfo(cfg, c.map, v)));
            break;
          case 'noteLink': {
            var nlb = el('button', 'link-btn r5a-note-link' + (c.mono ? ' r5a-mono' : ''), text);
            nlb.type = 'button';
            nlb.setAttribute('data-r5a-row-action', c.action || c.key);
            nlb.setAttribute('data-row-id', String(rowId === undefined ? '' : rowId));
            td.appendChild(nlb);
            break;
          }
          default:
            td.textContent = text;
        }
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    sec.appendChild(wrap);
    host.appendChild(sec);
  }

  function appendDetailMetrics(host, block, ctx) {
    var sec = el('section', 'r5a-detail-block');
    sec.setAttribute('data-r5a-detail-block', 'metrics');
    sec.setAttribute('data-r5a-block', block.key || 'metrics');
    if (block.title) sec.appendChild(el('h3', 'r5a-detail-block-title', block.title));
    var grid = el('div', 'r5a-metrics-grid');
    grid.setAttribute('role', 'list');
    grid.setAttribute('aria-label', block.title || '指标汇总');
    if (block.key) grid.setAttribute('data-r5a-metrics', block.key);
    (block.items || []).forEach(function (it) {
      var card = el('div', 'r5a-metric-card');
      card.setAttribute('role', 'listitem');
      card.setAttribute('data-r5a-metric', it.key);
      card.appendChild(el('span', 'r5a-metric-label', it.label));
      var raw = ctx ? ctx[it.key] : '';
      var val = raw === undefined || raw === null || raw === '' ? '-' : String(raw);
      card.appendChild(el('span', 'r5a-metric-value', val));
      grid.appendChild(card);
    });
    sec.appendChild(grid);
    host.appendChild(sec);
  }

  function appendDetailBlocks(p, host, blocks, ctx, row) {
    var cfg = p.config;
    (blocks || []).forEach(function (b) {
      if (!b) return;
      if (b.kind === 'notice') {
        var n = el('div', 'notice notice-info r5a-detail-block r5a-detail-block--notice');
        n.setAttribute('data-r5a-detail-block', 'notice');
        n.setAttribute('role', 'note');
        n.appendChild(svgIcon('i-info'));
        var nb = el('div', 'notice-body');
        nb.appendChild(el('span', '', b.text));
        n.appendChild(nb);
        host.appendChild(n);
      } else if (b.kind === 'actions') {
        var acts = el('div', 'r5a-detail-actions r5a-detail-block');
        acts.setAttribute('data-r5a-detail-block', 'actions');
        (b.buttons || []).forEach(function (btn) {
          var node = el('button', 'btn btn-secondary btn-sm', btn.label || '操作');
          node.type = 'button';
          node.setAttribute('data-r5a-action', btn.action || btn.key);
          acts.appendChild(node);
        });
        host.appendChild(acts);
      } else if (b.kind === 'fields') {
        var sec = el('section', 'r5a-detail-block');
        sec.setAttribute('data-r5a-detail-block', 'fields');
        sec.setAttribute('data-r5a-block', b.key || 'fields');
        if (b.title) sec.appendChild(el('h3', 'r5a-detail-block-title', b.title));
        var grid = el('div', 'r5a-detail-grid');
        grid.setAttribute('data-r5a-detail-fields', cfg.pageKey);
        fillDetailFields(grid, b.fields || [], ctx, cfg);
        sec.appendChild(grid);
        host.appendChild(sec);
      } else if (b.kind === 'table') {
        appendDetailTable(host, b, ctx, cfg, row ? row.id : '');
      } else if (b.kind === 'timeline') {
        appendDetailTimeline(host, b, ctx);
      } else if (b.kind === 'metrics') {
        appendDetailMetrics(host, b, ctx);
      }
    });
  }

  function buildTabbedDetailDrawer(p) {
    var d = p.config.detail;
    var drawerId = d.drawerId;
    if (document.getElementById(drawerId)) return;
    var drawer = el('div', 'drawer r5a-drawer r5a-tabbed-drawer');
    drawer.id = drawerId;
    drawer.dataset.open = 'false';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-labelledby', drawerId + '-title');
    drawer.setAttribute('data-r5a-drawer', p.config.pageKey);
    drawer.setAttribute('data-r5a-page-key', p.config.pageKey);
    drawer.hidden = true;
    var back = el('div', 'drawer-backdrop');
    back.setAttribute('data-action', 'close-drawer');
    back.setAttribute('data-drawer-backdrop', '');
    back.setAttribute('aria-hidden', 'true');
    drawer.appendChild(back);
    var panel = el('div', 'drawer-panel');
    panel.style.width = 'min(' + Number(d.width || 960) + 'px, 100vw)';
    var head = el('header', 'drawer-head');
    var hd = el('div');
    hd.appendChild(el('p', 'drawer-kicker', 'DETAIL · DEMO'));
    var h2 = el('h2', '', d.title || '详情');
    h2.id = drawerId + '-title';
    hd.appendChild(h2);
    head.appendChild(hd);
    var x = el('button', 'icon-btn');
    x.type = 'button';
    x.setAttribute('data-action', 'close-drawer');
    x.setAttribute('aria-label', '关闭' + (d.title || '详情'));
    x.appendChild(svgIcon('i-x'));
    head.appendChild(x);
    panel.appendChild(head);
    var body = el('div', 'drawer-body');
    body.appendChild(el('p', 'modal-desc', d.desc || '只读详情（DEMO）；字段结构已采集（VERIFIED 文本），数据为中性示例。'));
    var tablist = el('div', 'r5a-tabs');
    tablist.setAttribute('role', 'tablist');
    tablist.setAttribute('aria-label', d.tabsLabel || ((d.title || '详情') + '分组'));
    var panelsHost = el('div', 'r5a-tabpanels');
    (d.tabs || []).forEach(function (tab, idx) {
      var tbtn = el('button', 'r5a-tab', tab.label);
      tbtn.type = 'button';
      tbtn.id = drawerId + '-tab-' + tab.key;
      tbtn.setAttribute('role', 'tab');
      tbtn.setAttribute('data-r5a-tab', tab.key);
      tbtn.setAttribute('aria-controls', drawerId + '-panel-' + tab.key);
      tbtn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      tbtn.tabIndex = idx === 0 ? 0 : -1;
      tablist.appendChild(tbtn);
      var pnl = el('div', 'r5a-tabpanel');
      pnl.id = drawerId + '-panel-' + tab.key;
      pnl.setAttribute('role', 'tabpanel');
      pnl.setAttribute('aria-labelledby', tbtn.id);
      pnl.setAttribute('data-r5a-tabpanel', tab.key);
      pnl.hidden = idx !== 0;
      panelsHost.appendChild(pnl);
    });
    body.appendChild(tablist);
    body.appendChild(panelsHost);
    panel.appendChild(body);
    drawer.appendChild(panel);
    document.body.appendChild(drawer);
  }

  function activateDetailTab(p, key, focusTab) {
    var d = p.config.detail;
    if (!d || !d.tabs || !d.tabs.length) return;
    var drawer = document.getElementById(d.drawerId);
    if (!drawer) return;
    if (!key) key = d.tabs[0].key;
    Array.prototype.forEach.call(drawer.querySelectorAll('[data-r5a-tab]'), function (btn) {
      var on = btn.getAttribute('data-r5a-tab') === key;
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.tabIndex = on ? 0 : -1;
      if (on && focusTab) btn.focus();
    });
    Array.prototype.forEach.call(drawer.querySelectorAll('[data-r5a-tabpanel]'), function (pnl) {
      pnl.hidden = pnl.getAttribute('data-r5a-tabpanel') !== key;
    });
    var body = drawer.querySelector('.drawer-body');
    if (body) body.scrollTop = 0;
  }

  function openTabbedDetailDrawer(p, row, trigger) {
    var d = p.config.detail;
    var drawer = document.getElementById(d.drawerId);
    if (!drawer) return;
    var ctx = (row && row.detail && typeof row.detail === 'object') ? row.detail : row;
    (d.tabs || []).forEach(function (tab) {
      var pnl = drawer.querySelector('[data-r5a-tabpanel="' + tab.key + '"]');
      if (!pnl) return;
      var host = el('div', 'r5a-tabpanel-inner');
      appendDetailBlocks(p, host, tab.blocks || [], ctx, row);
      clear(pnl);
      pnl.appendChild(host);
    });
    activateDetailTab(p, d.tabs && d.tabs.length ? d.tabs[0].key : '', false);
    openDrawer(d.drawerId, trigger);
  }

  function buildDetailDrawer(p) {
    var d = p.config.detail;
    if (document.getElementById(d.drawerId)) return;
    var drawer = el('div', 'drawer r5a-drawer');
    drawer.id = d.drawerId;
    drawer.dataset.open = 'false';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-labelledby', d.drawerId + '-title');
    drawer.setAttribute('data-r5a-drawer', p.config.pageKey);
    drawer.setAttribute('data-r5a-page-key', p.config.pageKey);
    drawer.hidden = true;

    var back = el('div', 'drawer-backdrop');
    back.setAttribute('data-action', 'close-drawer');
    back.setAttribute('data-drawer-backdrop', '');
    back.setAttribute('aria-hidden', 'true');
    drawer.appendChild(back);

    var panel = el('div', 'drawer-panel');
    var head = el('header', 'drawer-head');
    var hd = el('div');
    hd.appendChild(el('p', 'drawer-kicker', 'DETAIL · DEMO'));
    var h2 = el('h2', '', d.title);
    h2.id = d.drawerId + '-title';
    hd.appendChild(h2);
    head.appendChild(hd);
    var x = el('button', 'icon-btn');
    x.type = 'button';
    x.setAttribute('data-action', 'close-drawer');
    x.setAttribute('aria-label', '关闭');
    x.appendChild(svgIcon('i-x'));
    head.appendChild(x);
    panel.appendChild(head);

    var body = el('div', 'drawer-body');
    var noticeText = d.notice || (p.data.detail && p.data.detail.notice) || '';
    var noticePosition = d.noticePosition || (p.data.detail && p.data.detail.noticePosition) || 'bottom';
    function buildNotice() {
      var notice = el('div', 'notice notice-info r5a-detail-notice');
      notice.setAttribute('role', 'note');
      notice.appendChild(svgIcon('i-info'));
      var nb = el('div', 'notice-body');
      nb.appendChild(el('span', '', noticeText));
      notice.appendChild(nb);
      return notice;
    }
    if (noticeText && noticePosition === 'top') body.appendChild(buildNotice());
    if (d.blocks && d.blocks.length) {
      /* Batch 5A E5: multi-block read-only detail (fields / table / timeline / metrics). */
      var blocksHost = el('div', 'r5a-detail-blocks');
      blocksHost.setAttribute('data-r5a-detail-blocks', p.config.pageKey);
      body.appendChild(blocksHost);
    } else {
      if (d.groups && d.groups.length) {
        d.groups.forEach(function (group, idx) {
          var sec = el('section', 'r5a-detail-group');
          sec.setAttribute('data-r5a-detail-group', group.key || ('group-' + (idx + 1)));
          var h3 = el('h3', 'r5a-detail-group-title', group.title || '');
          sec.appendChild(h3);
          var g = el('div', 'r5a-detail-grid');
          g.setAttribute('data-r5a-detail-fields', p.config.pageKey);
          g.setAttribute('data-r5a-detail-group-grid', group.key || ('group-' + (idx + 1)));
          sec.appendChild(g);
          body.appendChild(sec);
        });
      } else {
        var grid = el('div', 'r5a-detail-grid');
        grid.setAttribute('data-r5a-detail-fields', p.config.pageKey);
        body.appendChild(grid);
      }
      if (d.timeline) {
        var tlHost = el('div', 'r5a-timeline-host');
        tlHost.setAttribute('data-r5a-timeline-host', d.timeline.key || 'timeline');
        body.appendChild(tlHost);
      }
    }
    if (noticeText && noticePosition !== 'top') body.appendChild(buildNotice());
    if (d.desc && d.showDesc) {
      var dnote = el('p', 'hint r5a-drawer-note', d.desc);
      dnote.setAttribute('data-r5a-drawer-note', '');
      body.appendChild(dnote);
    }
    if (d.width) panel.style.width = 'min(' + Number(d.width) + 'px, 100vw)';
    if (d.labelsNowrap) panel.classList.add('r5a-drawer-labels-nowrap');
    panel.appendChild(body);
    drawer.appendChild(panel);
    document.body.appendChild(drawer);
  }

  /* ------------------------------------------------------------------------
     Create modal + form fields
     ------------------------------------------------------------------------ */
  /* ------------------------------------------------------------------------
     E5: config drawer (evaluation dimension config) — inline form + local
     DEMO table; validation Toast only, edit backfill, local delete confirm.
     ------------------------------------------------------------------------ */
  function configPseudoCreate(cd) {
    return { prefix: cd.form.prefix || 'config', formId: cd.form.formId, modalId: cd.drawerId };
  }

  function buildConfigDrawer(p) {
    var cd = p.config.configDrawer;
    if (!cd || document.getElementById(cd.drawerId)) return;
    var drawer = el('div', 'drawer r5a-drawer r5a-config-drawer');
    drawer.id = cd.drawerId;
    drawer.dataset.open = 'false';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-labelledby', cd.drawerId + '-title');
    drawer.setAttribute('data-r5a-config-drawer', p.config.pageKey);
    drawer.setAttribute('data-r5a-page-key', p.config.pageKey);
    drawer.hidden = true;
    var back = el('div', 'drawer-backdrop');
    back.setAttribute('data-action', 'close-drawer');
    back.setAttribute('data-drawer-backdrop', '');
    back.setAttribute('aria-hidden', 'true');
    drawer.appendChild(back);

    var panel = el('div', 'drawer-panel');
    panel.style.width = 'min(' + Number(cd.width || 640) + 'px, 100vw)';
    var head = el('header', 'drawer-head');
    var hd = el('div');
    hd.appendChild(el('p', 'drawer-kicker', 'CONFIG · DEMO'));
    var h2 = el('h2', '', cd.title || '配置');
    h2.id = cd.drawerId + '-title';
    hd.appendChild(h2);
    head.appendChild(hd);
    var x = el('button', 'icon-btn');
    x.type = 'button';
    x.setAttribute('data-action', 'close-drawer');
    x.setAttribute('aria-label', '关闭' + (cd.title || '配置'));
    x.appendChild(svgIcon('i-x'));
    head.appendChild(x);
    panel.appendChild(head);

    var body = el('div', 'drawer-body');
    if (cd.desc) body.appendChild(el('p', 'modal-desc', cd.desc));

    var fs = el('section', 'r5a-config-form-section');
    fs.appendChild(el('h3', 'r5a-detail-block-title', cd.form.title || '维度编辑（新增维度）'));
    var form = el('form', 'r5a-form r5a-config-form');
    form.id = cd.form.formId;
    form.setAttribute('data-r5a-config-form', p.config.pageKey);
    form.setAttribute('data-r5a-page-key', p.config.pageKey);
    form.setAttribute('novalidate', '');
    var sum = el('div', 'notice notice-danger form-error-summary');
    sum.setAttribute('data-r5a-config-error-summary', '');
    sum.setAttribute('role', 'alert');
    sum.hidden = true;
    sum.appendChild(svgIcon('i-alert'));
    var sumBody = el('div', 'notice-body');
    sumBody.appendChild(el('strong', '', '请修正以下示例字段（DEMO）'));
    var sumList = el('ul', 'form-error-list');
    sumList.setAttribute('data-r5a-config-error-list', '');
    sumBody.appendChild(sumList);
    sum.appendChild(sumBody);
    form.appendChild(sum);
    if (cd.form.desc) form.appendChild(el('p', 'modal-desc r5a-form-desc', cd.form.desc));
    var pseudo = configPseudoCreate(cd);
    var grid = el('div', 'r5a-form-grid' + (cd.form.layout === 'single' ? ' r5a-form-grid--single' : ''));
    (cd.form.fields || []).forEach(function (f) {
      grid.appendChild(buildFormField(p, pseudo, f));
    });
    form.appendChild(grid);
    var fActs = el('div', 'r5a-config-form-actions');
    var addBtn = el('button', 'btn btn-primary', cd.form.submitLabel || '新增');
    addBtn.type = 'button';
    addBtn.setAttribute('data-r5a-action', cd.form.submitAction || 'add-dimension');
    fActs.appendChild(addBtn);
    form.appendChild(fActs);
    fs.appendChild(form);
    body.appendChild(fs);

    var ls = el('section', 'r5a-config-list-section');
    var lHead = el('div', 'r5a-block-head');
    lHead.appendChild(el('h3', 'r5a-detail-block-title', cd.table.title || '维度列表'));
    var wt = el('span', 'r5a-block-count r5a-config-weight-total', '');
    wt.setAttribute('data-r5a-config-weight-total', '');
    wt.setAttribute('aria-live', 'polite');
    lHead.appendChild(wt);
    ls.appendChild(lHead);
    var wrap = el('div', 'table-scroll r5a-subtable-scroll');
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('tabindex', '0');
    wrap.setAttribute('aria-label', (cd.table.title || '维度列表') + '（DEMO 演示数据）');
    var table = el('table', 'data-table r5a-table r5a-subtable r5a-config-table');
    table.setAttribute('data-r5a-table', 'evaluation-dimensions');
    table.appendChild(el('caption', 'sr-only', (cd.table.title || '维度列表') + '（DEMO 演示数据）'));
    var thead = el('thead');
    var htr = el('tr');
    (cd.table.columns || []).forEach(function (c) {
      var th = el('th', c.type === 'actions' ? 'is-actions' : (c.type === 'num' ? 'r5a-num' : ''));
      th.setAttribute('scope', 'col');
      th.textContent = c.label;
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    table.appendChild(thead);
    var tbody = el('tbody');
    tbody.setAttribute('data-r5a-config-tbody', '');
    table.appendChild(tbody);
    wrap.appendChild(table);
    ls.appendChild(wrap);
    var emp = el('p', 'r5a-subtable-empty r5a-config-empty', cd.table.emptyText || '暂无维度（DEMO）');
    emp.setAttribute('data-r5a-config-empty', '');
    emp.hidden = true;
    ls.appendChild(emp);
    body.appendChild(ls);

    panel.appendChild(body);
    drawer.appendChild(panel);
    document.body.appendChild(drawer);
  }

  function renderConfigTable(p) {
    var cd = p.config.configDrawer;
    if (!cd) return;
    var drawer = document.getElementById(cd.drawerId);
    if (!drawer) return;
    var tbody = drawer.querySelector('[data-r5a-config-tbody]');
    if (!tbody) return;
    var rows = p.state.configRows || [];
    clear(tbody);
    rows.forEach(function (row) {
      var tr = el('tr');
      tr.setAttribute('data-r5a-dim-row', String(row.id));
      tr.setAttribute('data-row-id', String(row.id));
      (cd.table.columns || []).forEach(function (c) {
        if (c.type === 'actions') {
          var tdA = el('td', 'is-actions r5a-actions');
          (cd.table.rowActions || []).forEach(function (raw) {
            var act = normalizeRowAction(raw);
            if (!act.key) return;
            var cls = 'link-btn' + (act.key === 'delete' ? ' link-btn--danger' : '');
            var btn = el('button', cls, act.label || ACTION_LABELS[act.key] || act.key);
            btn.type = 'button';
            btn.setAttribute('data-r5a-row-action', act.key);
            btn.setAttribute('data-row-id', String(row.id));
            tdA.appendChild(btn);
          });
          tr.appendChild(tdA);
          return;
        }
        var td = el('td');
        var v = row[c.key];
        if (c.type === 'tagMap') td.appendChild(buildTag(tagInfo(p.config, c.map, v)));
        else if (c.type === 'mono') { td.className = 'r5a-mono'; td.textContent = v === undefined || v === null || v === '' ? '-' : String(v); }
        else if (c.type === 'num') { td.className = 'r5a-num'; td.textContent = v === undefined || v === null || v === '' ? '-' : String(v); }
        else td.textContent = v === undefined || v === null || v === '' ? '-' : String(v);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    var emp = drawer.querySelector('[data-r5a-config-empty]');
    if (emp) emp.hidden = rows.length > 0;
    var wt = drawer.querySelector('[data-r5a-config-weight-total]');
    if (wt) {
      var total = 0;
      var wKey = cd.table.weightKey || 'weight';
      rows.forEach(function (r) { total += Number(r[wKey]) || 0; });
      total = Math.round(total * 100) / 100;
      wt.textContent = (cd.table.weightTotalLabel || '权重合计：{total}%（DEMO）').replace('{total}', formatScoreNumber(total));
    }
  }

  function clearConfigErrors(form) {
    if (!form) return;
    Array.prototype.forEach.call(form.querySelectorAll('[data-r5a-error-for]'), function (node) {
      node.hidden = true;
      var sp = node.querySelector('span');
      if (sp) sp.textContent = '';
    });
    Array.prototype.forEach.call(form.querySelectorAll('.field.is-error'), function (node) { node.classList.remove('is-error'); });
    Array.prototype.forEach.call(form.querySelectorAll('[aria-invalid="true"]'), function (node) { node.removeAttribute('aria-invalid'); });
    var summary = form.querySelector('[data-r5a-config-error-summary]');
    var list = form.querySelector('[data-r5a-config-error-list]');
    if (summary) summary.hidden = true;
    if (list) clear(list);
  }

  function resetConfigForm(p) {
    var cd = p.config.configDrawer;
    var form = document.getElementById(cd.form.formId);
    if (!form) return;
    var pseudo = configPseudoCreate(cd);
    (cd.form.fields || []).forEach(function (f) {
      var fid = fieldId(pseudo, f.name);
      if (f.type === 'radio') {
        Array.prototype.forEach.call(form.querySelectorAll('input[name="' + f.name + '"]'), function (r, idx) {
          var def = f.value !== undefined ? String(f.value) : (idx === 0 ? r.value : '');
          r.checked = r.value === def;
        });
      } else if (f.type === 'select') {
        var sel = document.getElementById(fid);
        if (sel) sel.value = f.value !== undefined && f.value !== null ? String(f.value) : '';
      } else if (f.type === 'textarea') {
        var ta = document.getElementById(fid);
        if (ta) {
          ta.value = f.value !== undefined && f.value !== null ? String(f.value) : '';
          var tw = form.querySelector('[data-r5a-field="' + f.name + '"]');
          var tc = tw ? tw.querySelector('[data-r5a-counter]') : null;
          if (tc) tc.textContent = ta.value.length + ' / ' + (f.maxlength || 500);
        }
      } else {
        var inp = document.getElementById(fid);
        if (inp) inp.value = f.value !== undefined && f.value !== null ? String(f.value) : '';
      }
      if (f.type !== 'textarea' && f.counter) {
        var ci = document.getElementById(fid);
        var cw = form.querySelector('[data-r5a-field="' + f.name + '"]');
        var cc = cw ? cw.querySelector('[data-r5a-counter]') : null;
        if (ci && cc) cc.textContent = String(ci.value || '').length + ' / ' + (f.maxlength || 500);
      }
    });
    clearConfigErrors(form);
  }

  function validateConfigForm(p, form) {
    var cd = p.config.configDrawer;
    var pseudo = configPseudoCreate(cd);
    clearConfigErrors(form);
    var errors = [];
    (cd.form.fields || []).forEach(function (f) {
      if (f.required) {
        var ok = true;
        if (f.type === 'radio') ok = !!form.querySelector('input[name="' + f.name + '"]:checked');
        else {
          var node = document.getElementById(fieldId(pseudo, f.name));
          var raw = node && node.value !== undefined ? String(node.value) : '';
          ok = !!node && raw.trim() !== '';
        }
        if (!ok) {
          errors.push({ field: f.name, label: f.label, message: '请' + ((f.type === 'select' || f.type === 'radio') ? '选择' : '输入') + f.label + '（示例错误提示）', def: f });
        }
      }
      if (f.type === 'number') {
        var nEl = document.getElementById(fieldId(pseudo, f.name));
        if (nEl && String(nEl.value).trim() !== '') {
          var v = parseFloat(nEl.value);
          var badNum = isNaN(v) || (f.min !== undefined && v < Number(f.min)) || (f.max !== undefined && v > Number(f.max));
          if (badNum && !errors.some(function (e) { return e.field === f.name; })) {
            var range = (f.min !== undefined && f.max !== undefined) ? (f.min + '–' + f.max) : (f.min !== undefined ? ('≥ ' + f.min) : ('≤ ' + f.max));
            errors.push({ field: f.name, label: f.label, message: f.label + ' 应为 ' + range + '（示例校验）', def: f });
          }
        }
      }
    });
    if (!errors.length) return [];
    var summary = form.querySelector('[data-r5a-config-error-summary]');
    var list = form.querySelector('[data-r5a-config-error-list]');
    if (list) clear(list);
    errors.forEach(function (e) {
      var fid = fieldId(pseudo, e.field);
      var wrap = form.querySelector('[data-r5a-field="' + e.field + '"]');
      if (wrap) {
        wrap.classList.add('is-error');
        var errNode = wrap.querySelector('[data-r5a-error-for]');
        if (errNode) {
          errNode.hidden = false;
          var sp = errNode.querySelector('span');
          if (sp) sp.textContent = e.message;
        }
      }
      if (!e.def || (e.def.type !== 'radio' && e.def.type !== 'tree')) {
        var inpNode = document.getElementById(fid);
        if (inpNode) inpNode.setAttribute('aria-invalid', 'true');
      }
      if (summary && list) {
        var li = el('li');
        var a = el('a', '', e.label + '：' + e.message);
        a.href = '#' + fid;
        a.setAttribute('data-r5a-error-link', e.field);
        li.appendChild(a);
        list.appendChild(li);
      }
    });
    if (summary) summary.hidden = false;
    if (errors[0].def) focusField(form, pseudo, errors[0].def);
    return errors;
  }

  function submitConfigForm(p, trigger) {
    var cd = p.config.configDrawer;
    if (!cd) return;
    var form = document.getElementById(cd.form.formId);
    if (!form) return;
    var errors = validateConfigForm(p, form);
    if (errors.length) return;
    toast('示例反馈：静态演示，不提交真实维度配置');
  }

  function openConfigDrawer(p, trigger) {
    var cd = p.config.configDrawer;
    if (!cd) return;
    if (!document.getElementById(cd.drawerId)) buildConfigDrawer(p);
    var drawer = document.getElementById(cd.drawerId);
    if (!drawer) return;
    var rowsKey = cd.table.rowsKey || cd.table.key || 'dimensionRows';
    p.state.configRows = (p.data[rowsKey] || []).map(copyRow);
    renderConfigTable(p);
    resetConfigForm(p);
    openDrawer(cd.drawerId, trigger);
  }

  function openConfigDeleteConfirm(p, row, trigger) {
    openConfirm({
      pageKey: p.config.pageKey,
      kind: 'configDelete',
      rowId: row.id,
      title: '删除维度（演示）',
      desc: '将删除示例维度 ' + (row.name || row.code || '') + '。真实删除规则/权限未采集（UNVERIFIED）；确认后仅从本地 DEMO 数据移除，不执行真实删除。',
      okLabel: '确认删除（演示）',
      okClass: 'btn btn-danger',
      trigger: trigger
    });
  }

  function handleConfigRowAction(p, action, rowId, trigger) {
    var cd = p.config.configDrawer;
    if (!cd) return;
    var rows = p.state.configRows || [];
    var row = null;
    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i].id) === String(rowId)) { row = rows[i]; break; }
    }
    if (!row) return;
    if (action === 'edit') {
      var form = document.getElementById(cd.form.formId);
      if (!form) return;
      var pseudo = configPseudoCreate(cd);
      (cd.form.fields || []).forEach(function (f) {
        var val = row[f.name];
        var fid = fieldId(pseudo, f.name);
        if (f.type === 'radio') {
          Array.prototype.forEach.call(form.querySelectorAll('input[name="' + f.name + '"]'), function (r) {
            var target = val !== undefined && val !== null && val !== '' ? String(val) : (f.value !== undefined ? String(f.value) : '');
            r.checked = r.value === target;
          });
        } else if (f.type === 'textarea') {
          var ta = document.getElementById(fid);
          if (ta) {
            ta.value = val === undefined || val === null ? '' : String(val);
            var tw = form.querySelector('[data-r5a-field="' + f.name + '"]');
            var tc = tw ? tw.querySelector('[data-r5a-counter]') : null;
            if (tc) tc.textContent = ta.value.length + ' / ' + (f.maxlength || 500);
          }
        } else {
          var inp = document.getElementById(fid);
          if (inp) inp.value = val === undefined || val === null ? '' : String(val);
        }
      });
      clearConfigErrors(form);
      toast('示例反馈：已回填示例值（DEMO，不保存）');
      var first = document.getElementById(fieldId(pseudo, 'code'));
      if (first && typeof first.focus === 'function') first.focus();
      return;
    }
    if (action === 'delete') {
      openConfigDeleteConfirm(p, row, trigger);
      return;
    }
  }

  function fieldId(create, name) {
    return create.prefix + '-f-' + name;
  }

  function buildTreeOptions(p, f) {
    var cfg = p.config;
    var parentKey = (cfg.table && cfg.table.parentKey) || 'parentId';
    var orderKey = (cfg.table && cfg.table.orderKey) || 'order';
    var labelKey = f.treeLabelKey || 'deptName';
    var rows = (p.data && Array.isArray(p.data.rows)) ? p.data.rows : [];
    var children = {};
    rows.forEach(function (r) {
      var pid = r[parentKey];
      var k = pid === null || pid === undefined || pid === '' ? '' : String(pid);
      if (!children[k]) children[k] = [];
      children[k].push(r);
    });
    Object.keys(children).forEach(function (k) {
      children[k].sort(function (a, b) {
        var ao = Number(a[orderKey]); var bo = Number(b[orderKey]);
        if (isNaN(ao)) ao = 0; if (isNaN(bo)) bo = 0;
        if (ao !== bo) return ao - bo;
        return Number(a.id) - Number(b.id);
      });
    });
    var out = [];
    if (f.includeTop !== false) out.push({ value: String(f.topValue !== undefined ? f.topValue : '0'), label: f.topLabel || '顶级（0）' });
    function walk(pid, prefix) {
      (children[pid] || []).forEach(function (row) {
        var label = prefix ? prefix + ' / ' + String(row[labelKey]) : String(row[labelKey]);
        out.push({ value: String(row.id), label: label });
        walk(String(row.id), label);
      });
    }
    walk('', '');
    return out;
  }

  function optionList(p, f) {
    if (Array.isArray(f.options)) return f.options;
    if (f.optionsFrom === 'tree') return buildTreeOptions(p, f);
    if (f.optionsKey) {
      var form = p.data.form || {};
      if (Array.isArray(form[f.optionsKey])) return form[f.optionsKey];
      var filters = p.data.filters || {};
      if (Array.isArray(filters[f.optionsKey])) return filters[f.optionsKey];
    }
    return [];
  }

  function fieldLabelText(f) {
    return f.label;
  }

  function appendRequired(label, f) {
    if (!f.required) return;
    label.appendChild(document.createTextNode(' '));
    var mark = el('span', 'required-mark', '*');
    mark.setAttribute('aria-hidden', 'true');
    label.appendChild(mark);
  }

  /* E3/E4: readonly text + embedded score table helpers (Batch 4B). */
  function resolveDataPath(obj, path) {
    if (!obj || !path) return null;
    var parts = String(path).split('.');
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur === null || cur === undefined) return null;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function formatScoreNumber(n) {
    if (typeof n !== 'number' || !isFinite(n)) return '0';
    var r = Math.round(n * 100) / 100;
    return String(r);
  }

  function scoreFieldConfig(config, name) {
    if (!config || !config.create) return null;
    var fields = createFields(config);
    for (var i = 0; i < fields.length; i++) {
      if (fields[i].type === 'scoreTable' && fields[i].name === name) return fields[i];
    }
    return null;
  }

  /* Recompute weighted rows, footer total and the linked readonly total field. */
  function recalcScoreTable(p, form, f) {
    if (!form || !f) return null;
    var table = form.querySelector('[data-r5a-score-table="' + f.name + '"]');
    if (!table) return null;
    var total = 0;
    var weightTotal = 0;
    var values = [];
    Array.prototype.forEach.call(table.querySelectorAll('[data-r5a-score-row]'), function (tr) {
      var inp = tr.querySelector('[data-r5a-score-input]');
      if (!inp) return;
      var code = inp.getAttribute('data-r5a-score-code');
      var weight = parseFloat(inp.getAttribute('data-r5a-score-weight')) || 0;
      var score = parseFloat(inp.value);
      if (isNaN(score)) score = 0;
      var weighted = Math.round((weight * score / 100) * 100) / 100;
      var cell = tr.querySelector('[data-r5a-score-weighted]');
      if (cell) cell.textContent = formatScoreNumber(weighted);
      total += weighted;
      weightTotal += weight;
      var comment = tr.querySelector('[data-r5a-score-comment]');
      values.push({ code: code, weight: weight, score: score, weighted: weighted, comment: comment ? comment.value : '' });
    });
    total = Math.round(total * 100) / 100;
    weightTotal = Math.round(weightTotal * 100) / 100;
    var totEl = table.querySelector('[data-r5a-score-total]');
    if (totEl) totEl.textContent = formatScoreNumber(total);
    var wtEl = table.querySelector('[data-r5a-score-weight-total]');
    if (wtEl) wtEl.textContent = formatScoreNumber(weightTotal);
    var note = table.querySelector('[data-r5a-score-foot-note]');
    if (note) note.textContent = '合计：权重 ' + formatScoreNumber(weightTotal) + '% · 加权得分 Σ = ' + formatScoreNumber(total) + ' 分（DEMO）';
    if (f.totalField && p.config.create) {
      var totNode = document.getElementById(fieldId(p.config.create, f.totalField));
      if (totNode) {
        var tpl = f.totalTemplate || '{total}';
        totNode.textContent = tpl.replace('{total}', formatScoreNumber(total));
      }
    }
    return { total: total, weightTotal: weightTotal, rows: values };
  }

  /* E3: page-provided sync(values, form) after any create-field change/reset. */
  function syncCreateForm(p, form) {
    var c = p.config && p.config.create;
    if (!c || !form || typeof c.sync !== 'function') return;
    try {
      c.sync(formValues(p, form), form);
    } catch (e) { /* pure DEMO sync must never break the page */ }
  }

  /* ------------------------------------------------------------------------
     E4: editable line items sub-table (Batch 5A — req / po / sourcing).
     ------------------------------------------------------------------------ */
  function lineFieldConfig(config, name) {
    if (!config || !config.create) return null;
    var fields = createFields(config);
    for (var i = 0; i < fields.length; i++) {
      if (fields[i].type === 'lineItems' && fields[i].name === name) return fields[i];
    }
    return null;
  }

  /* Tiny arithmetic parser for DEMO formulas (e.g. qty*price) — no eval(). */
  function parseFormula(expr, vars) {
    var src = String(expr || '').replace(/\s+/g, '');
    var i = 0;
    var n = src.length;
    function peek() { return src.charAt(i); }
    function parseExpr() {
      var v = parseTerm();
      while (i < n && (peek() === '+' || peek() === '-')) {
        var op = src.charAt(i++);
        var r = parseTerm();
        v = op === '+' ? v + r : v - r;
      }
      return v;
    }
    function parseTerm() {
      var v = parseFactor();
      while (i < n && (peek() === '*' || peek() === '/')) {
        var op = src.charAt(i++);
        var r = parseFactor();
        v = op === '*' ? v * r : (r === 0 ? 0 : v / r);
      }
      return v;
    }
    function parseFactor() {
      var ch = peek();
      if (ch === '(') {
        i++;
        var v = parseExpr();
        if (peek() === ')') i++;
        return v;
      }
      if (ch === '-') { i++; return -parseFactor(); }
      if (ch === '+') { i++; return parseFactor(); }
      var start = i;
      while (i < n && /[0-9.]/.test(src.charAt(i))) i++;
      if (i > start) return parseFloat(src.slice(start, i)) || 0;
      start = i;
      while (i < n && /[A-Za-z0-9_]/.test(src.charAt(i))) i++;
      if (i > start) {
        var id = src.slice(start, i);
        return Number(vars[id]) || 0;
      }
      return 0;
    }
    if (!n) return 0;
    return parseExpr();
  }

  function lineRowValues(tr, f) {
    var vals = {};
    (f.columns || []).forEach(function (col) {
      if (col.type === 'index' || col.type === 'remove') return;
      if (col.type === 'readonly') {
        var cell = tr.querySelector('[data-r5a-line-readonly="' + col.key + '"]');
        if (cell) {
          var raw = cell.getAttribute('data-r5a-raw');
          vals[col.key] = raw !== null && raw !== '' ? raw : cell.textContent.trim();
        } else {
          vals[col.key] = col.value !== undefined ? String(col.value) : '';
        }
      } else {
        var ctrl = tr.querySelector('[data-r5a-line-col="' + col.key + '"]');
        vals[col.key] = ctrl ? ctrl.value : '';
      }
    });
    return vals;
  }

  function createLineRow(p, form, f, rowId, values, index) {
    var create = p.config.create;
    var fid = fieldId(create, f.name);
    var vals = values || {};
    var tr = el('tr');
    tr.setAttribute('data-r5a-line-row', '');
    tr.setAttribute('data-line-row-id', rowId);
    (f.columns || []).forEach(function (col) {
      var td = el('td');
      var val = vals[col.key];
      var hasVal = val !== undefined && val !== null && val !== '';
      if (col.type === 'index') {
        td.className = 'r5a-line-index';
        var idxSp = el('span', 'r5a-line-index-val', String(index + 1));
        idxSp.setAttribute('data-r5a-line-index', '');
        td.appendChild(idxSp);
      } else if (col.type === 'remove') {
        var rb = el('button', 'link-btn link-btn--danger r5a-line-remove', f.removeLabel || col.labelText || '移除');
        rb.type = 'button';
        rb.setAttribute('data-r5a-line-remove', '');
        rb.setAttribute('data-r5a-line-field', f.name);
        rb.setAttribute('data-r5a-col-label', f.removeLabel || '移除');
        rb.setAttribute('aria-label', (f.removeLabel || '移除') + '第 ' + (index + 1) + ' 行');
        td.appendChild(rb);
      } else if (col.type === 'readonly') {
        td.className = 'r5a-line-readonly' + (col.align === 'num' ? ' r5a-num' : '') + (col.mono ? ' r5a-mono' : '');
        var roText = col.formula ? '' : (hasVal ? String(val) : (col.value !== undefined ? String(col.value) : '-'));
        var roSp = el('span', '', roText || '-');
        roSp.setAttribute('data-r5a-line-readonly', col.key);
        td.appendChild(roSp);
      } else if (col.type === 'select') {
        var sel = el('select', 'input select r5a-line-control');
        sel.id = fid + '-' + rowId + '-' + col.key;
        sel.setAttribute('data-r5a-line-col', col.key);
        sel.setAttribute('data-r5a-col-label', col.label);
        sel.setAttribute('aria-label', '第 ' + (index + 1) + ' 行 ' + col.label);
        var phOpt = el('option', '', col.placeholder || '请选择');
        phOpt.value = '';
        sel.appendChild(phOpt);
        optionList(p, col).forEach(function (o) {
          var opt = el('option', '', o.label);
          opt.value = o.value;
          sel.appendChild(opt);
        });
        sel.value = hasVal ? String(val) : (col.value !== undefined ? String(col.value) : '');
        td.appendChild(sel);
      } else if (col.type === 'number') {
        var ninp = el('input', 'input r5a-line-control r5a-line-num');
        ninp.type = 'number';
        ninp.id = fid + '-' + rowId + '-' + col.key;
        ninp.setAttribute('data-r5a-line-col', col.key);
        ninp.setAttribute('data-r5a-col-label', col.label);
        ninp.setAttribute('aria-label', '第 ' + (index + 1) + ' 行 ' + col.label);
        ninp.setAttribute('autocomplete', 'off');
        if (col.min !== undefined) ninp.min = String(col.min);
        if (col.max !== undefined) ninp.max = String(col.max);
        if (col.step !== undefined) ninp.step = String(col.step);
        var defNum = hasVal ? String(val) : ((f.defaultRow && f.defaultRow[col.key] !== undefined) ? String(f.defaultRow[col.key]) : (col.value !== undefined ? String(col.value) : ''));
        ninp.value = defNum;
        if (col.maxKey) {
          ninp.setAttribute('data-r5a-line-max-key', col.maxKey);
          var mv = parseFloat(vals[col.maxKey]);
          if (!isNaN(mv)) ninp.max = String(mv);
        }
        td.appendChild(ninp);
      } else if (col.type === 'date') {
        var dinp = el('input', 'input r5a-line-control');
        dinp.type = 'date';
        dinp.id = fid + '-' + rowId + '-' + col.key;
        dinp.setAttribute('data-r5a-line-col', col.key);
        dinp.setAttribute('data-r5a-col-label', col.label);
        dinp.setAttribute('aria-label', '第 ' + (index + 1) + ' 行 ' + col.label);
        dinp.value = hasVal ? String(val) : (col.value !== undefined ? String(col.value) : '');
        td.appendChild(dinp);
      } else {
        var tinp = el('input', 'input r5a-line-control');
        tinp.type = 'text';
        tinp.id = fid + '-' + rowId + '-' + col.key;
        tinp.setAttribute('data-r5a-line-col', col.key);
        tinp.setAttribute('data-r5a-col-label', col.label);
        tinp.setAttribute('aria-label', '第 ' + (index + 1) + ' 行 ' + col.label);
        tinp.setAttribute('autocomplete', 'off');
        if (col.placeholder) tinp.placeholder = col.placeholder;
        if (col.maxlength) tinp.setAttribute('maxlength', String(col.maxlength));
        tinp.value = hasVal ? String(val) : (col.value !== undefined ? String(col.value) : '');
        td.appendChild(tinp);
      }
      tr.appendChild(td);
    });
    return tr;
  }

  function renumberLineItems(form, f) {
    var table = form.querySelector('[data-r5a-line-items="' + f.name + '"]');
    if (!table) return;
    Array.prototype.forEach.call(table.querySelectorAll('[data-r5a-line-row]'), function (tr, idx) {
      var idxEl = tr.querySelector('[data-r5a-line-index]');
      if (idxEl) idxEl.textContent = String(idx + 1);
      Array.prototype.forEach.call(tr.querySelectorAll('[data-r5a-line-col]'), function (node) {
        var lbl = node.getAttribute('data-r5a-col-label') || '';
        node.setAttribute('aria-label', '第 ' + (idx + 1) + ' 行 ' + lbl);
      });
      Array.prototype.forEach.call(tr.querySelectorAll('[data-r5a-line-remove]'), function (rb) {
        rb.setAttribute('aria-label', (f.removeLabel || '移除') + '第 ' + (idx + 1) + ' 行');
      });
    });
  }

  function recalcLineItems(p, form, f) {
    var table = form.querySelector('[data-r5a-line-items="' + f.name + '"]');
    if (!table) return;
    var colList = f.columns || [];
    var formulaCols = colList.filter(function (c) { return c.type === 'readonly' && c.formula; });
    var totalFormula = f.totalFormula || null;
    var total = 0;
    Array.prototype.forEach.call(table.querySelectorAll('[data-r5a-line-row]'), function (tr) {
      var base = {};
      colList.forEach(function (col) {
        if (col.type === 'index' || col.type === 'remove' || col.type === 'readonly') return;
        var ctrl = tr.querySelector('[data-r5a-line-col="' + col.key + '"]');
        if (!ctrl) return;
        var num = parseFloat(ctrl.value);
        base[col.key] = isNaN(num) ? 0 : num;
      });
      if (!formulaCols.length && totalFormula) {
        var tv = parseFormula(totalFormula, base);
        if (isNaN(tv) || !isFinite(tv)) tv = 0;
        total += Math.round(tv * 100) / 100;
      }
      formulaCols.forEach(function (col, ci) {
        var v = parseFormula(col.formula, base);
        if (isNaN(v) || !isFinite(v)) v = 0;
        var rounded = Math.round(v * 100) / 100;
        var disp = col.format === 'money' ? rounded.toFixed(2) : formatScoreNumber(rounded);
        var cell = tr.querySelector('[data-r5a-line-readonly="' + col.key + '"]');
        if (cell) {
          cell.textContent = disp;
          cell.setAttribute('data-r5a-raw', String(rounded));
        }
        if (ci === 0) total += rounded;
      });
    });
    var sumMode = f.totalMode === 'sum';
    var sumKey = f.totalSumKey || 'weight';
    if (sumMode) {
      var sumVal = 0;
      Array.prototype.forEach.call(table.querySelectorAll('[data-r5a-line-row]'), function (tr) {
        var ctrl = tr.querySelector('[data-r5a-line-col="' + sumKey + '"]');
        if (!ctrl) return;
        var sv = parseFloat(ctrl.value);
        if (!isNaN(sv)) sumVal += sv;
      });
      total = Math.round(sumVal * 100) / 100;
    } else {
      total = Math.round(total * 100) / 100;
    }
    var wrap = table.closest('[data-r5a-field]');
    var totalEl = wrap ? wrap.querySelector('[data-r5a-line-total]') : null;
    if (totalEl && f.totalTemplate) {
      var totalDisp = sumMode ? formatScoreNumber(total) : total.toFixed(2);
      totalEl.textContent = f.totalTemplate.replace('{total}', totalDisp);
      totalEl.classList.remove('r5a-line-total--ok', 'r5a-line-total--warn');
      if (f.totalTarget !== undefined) {
        var isTarget = Math.abs(total - Number(f.totalTarget)) < 0.001;
        totalEl.classList.add(isTarget ? 'r5a-line-total--ok' : 'r5a-line-total--warn');
      }
    }
  }

  function updateLineEmpty(form, f) {
    var field = form.querySelector('[data-r5a-field="' + f.name + '"]');
    if (!field) return;
    var table = field.querySelector('[data-r5a-line-items="' + f.name + '"]');
    var rows = table ? table.querySelectorAll('[data-r5a-line-row]').length : 0;
    var emp = field.querySelector('[data-r5a-line-empty]');
    if (emp) emp.hidden = rows > 0;
  }

  function refreshLineItems(p, form, f) {
    renumberLineItems(form, f);
    recalcLineItems(p, form, f);
    updateLineEmpty(form, f);
    syncCreateForm(p, form);
  }

  function appendLineItemRow(p, form, f, values) {
    var table = form.querySelector('[data-r5a-line-items="' + f.name + '"]');
    if (!table) return false;
    var tbody = table.querySelector('tbody');
    if (!tbody) return false;
    var count = tbody.querySelectorAll('[data-r5a-line-row]').length;
    if (f.maxRows && count >= f.maxRows) {
      toast('示例：最多添加 ' + f.maxRows + ' 行（DEMO）');
      return false;
    }
    p.state.lineSeq = (p.state.lineSeq || 0) + 1;
    var rowId = 'r' + p.state.lineSeq;
    tbody.appendChild(createLineRow(p, form, f, rowId, values || {}, count));
    return true;
  }

  function resetLineItems(p, form, f) {
    var table = form.querySelector('[data-r5a-line-items="' + f.name + '"]');
    if (!table) return;
    var tbody = table.querySelector('tbody');
    if (!tbody) return;
    clear(tbody);
    p.state.lineSeq = 0;
    var initials = Array.isArray(f.initialRows) ? f.initialRows : [];
    initials.forEach(function (vals) {
      appendLineItemRow(p, form, f, vals || {});
    });
    refreshLineItems(p, form, f);
  }

  function handleAppendSampleLine(p, trigger) {
    var c = p.config.create;
    if (!c) return;
    var fieldName = trigger.getAttribute('data-r5a-line-field') || 'demands';
    var f = lineFieldConfig(p.config, fieldName);
    var form = document.getElementById(c.formId);
    if (!f || !form) return;
    var sample = f.sampleRow || (f.sampleRowKey ? resolveDataPath(p.data, f.sampleRowKey) : null) || {};
    if (appendLineItemRow(p, form, f, sample)) refreshLineItems(p, form, f);
    closeModal(null);
    toast('示例反馈：已添加示例需求行（DEMO，不保存）');
  }

  function buildFormField(p, create, f) {
    var fid = fieldId(create, f.name);
    var errId = fid + '-error';
    var helpId = fid + '-help';
    var isFull = f.col === 'full';
    var describedBy = [];
    if (f.help) describedBy.push(helpId);
    describedBy.push(errId);
    var described = describedBy.join(' ');

    var wrap = el(f.type === 'radio' || f.type === 'tree' ? 'fieldset' : 'div', 'field r5a-field' + (isFull ? ' r5a-field--full' : '') + (f.type === 'radio' || f.type === 'tree' ? ' r5a-fieldset' : ''));
    wrap.setAttribute('data-r5a-field', f.name);

    function addError() {
      var err = el('p', 'field-error');
      err.id = errId;
      err.setAttribute('data-r5a-error-for', f.name);
      err.setAttribute('role', 'alert');
      err.hidden = true;
      err.appendChild(svgIcon('i-alert'));
      err.appendChild(el('span', '', ''));
      wrap.appendChild(err);
    }

    function addHelp() {
      if (!f.help) return;
      var hint = el('p', 'field-hint', f.help);
      hint.id = helpId;
      wrap.appendChild(hint);
    }

    if (f.type === 'switch') {
      var swLabel = el('span', 'r5a-switch-label', fieldLabelText(f));
      wrap.appendChild(swLabel);
      var swBox = el('label', 'r5a-switch');
      var swInput = el('input');
      swInput.type = 'checkbox';
      swInput.id = fid;
      swInput.name = f.name;
      swInput.setAttribute('role', 'switch');
      swInput.setAttribute('data-r5a-switch-input', '');
      swInput.setAttribute('aria-label', fieldLabelText(f));
      swInput.setAttribute('aria-describedby', described);
      var swLabels = f.labels || { off: '关', on: '开' };
      swInput.checked = !!f.value;
      swInput.setAttribute('aria-checked', swInput.checked ? 'true' : 'false');
      swBox.appendChild(swInput);
      var swTrack = el('span', 'r5a-switch-track');
      swTrack.setAttribute('aria-hidden', 'true');
      swBox.appendChild(swTrack);
      var swText = el('span', 'r5a-switch-text', swInput.checked ? swLabels.on : swLabels.off);
      swText.setAttribute('data-r5a-switch-text', '');
      swBox.appendChild(swText);
      wrap.appendChild(swBox);
      addHelp();
      addError();
      return wrap;
    }

    if (f.type === 'upload') {
      // E5: read-only upload placeholder — no input[type=file], no picker, no upload.
      wrap.appendChild(el('span', 'r5a-upload-label', fieldLabelText(f)));
      var upRow = el('div', 'r5a-upload-row');
      var upBtn = el('button', 'btn btn-secondary btn-sm', f.buttonLabel || '上传附件');
      upBtn.type = 'button';
      upBtn.setAttribute('data-r5a-action', 'upload-attachment');
      upBtn.setAttribute('aria-describedby', described);
      upRow.appendChild(upBtn);
      var upStatus = el('span', 'r5a-upload-status', f.statusText || '未选择附件（DEMO 占位）');
      upStatus.setAttribute('data-r5a-upload-status', '');
      upRow.appendChild(upStatus);
      wrap.appendChild(upRow);
      addHelp();
      addError();
      return wrap;
    }

    if (f.type === 'readonly') {
      // E3: read-only comparison text — not an input, no tab stop.
      var roLabelId = fid + '-label';
      var roLabel = el('span', 'r5a-readonly-label', fieldLabelText(f));
      roLabel.id = roLabelId;
      wrap.appendChild(roLabel);
      var roText = f.value !== undefined && f.value !== null && f.value !== '' ? String(f.value) : (f.emptyText || '-');
      var roVal = el('span', 'r5a-readonly-value', roText);
      roVal.id = fid;
      roVal.setAttribute('data-r5a-readonly', '');
      roVal.setAttribute('aria-readonly', 'true');
      roVal.setAttribute('aria-labelledby', roLabelId);
      if (f.live) roVal.setAttribute('aria-live', 'polite');
      wrap.appendChild(roVal);
      addHelp();
      addError();
      return wrap;
    }

    if (f.type === 'scoreTable') {
      // E4: embedded semantic score table with live weighted score / total (DEMO formula).
      wrap.id = fid;
      wrap.classList.add('r5a-field--full');
      wrap.appendChild(el('span', 'r5a-score-label', fieldLabelText(f)));
      var dims = Array.isArray(f.dimensions) ? f.dimensions : resolveDataPath(p.data, f.dimensionsKey || 'form.dimensions');
      dims = Array.isArray(dims) ? dims : [];
      var sc = f.score || {};
      var scMin = sc.min !== undefined ? String(sc.min) : '0';
      var scMax = sc.max !== undefined ? String(sc.max) : '100';
      var scStep = sc.step !== undefined ? String(sc.step) : '0.1';
      var scDef = sc.value !== undefined ? Number(sc.value) : 100;
      var scoreCols = f.columns || ['评价维度', '权重(%)', '得分(0-100)', '加权得分', '维度评语'];
      var scScroll = el('div', 'table-scroll r5a-score-scroll');
      scScroll.setAttribute('role', 'region');
      scScroll.setAttribute('tabindex', '0');
      scScroll.setAttribute('aria-label', (f.label || '评分表') + '（DEMO 演示）');
      var scTable = el('table', 'data-table r5a-score-table');
      scTable.setAttribute('data-r5a-score-table', f.name);
      scTable.setAttribute('aria-label', (f.label || '评分表') + '（DEMO 演示）');
      scTable.appendChild(el('caption', 'sr-only', (f.label || '评分表') + '（DEMO 演示）'));
      var scHead = el('thead');
      var scHtr = el('tr');
      scoreCols.forEach(function (label, idx) {
        var th = el('th', idx >= 1 && idx <= 3 ? 'r5a-num' : '');
        th.setAttribute('scope', 'col');
        th.textContent = label;
        scHtr.appendChild(th);
      });
      scHead.appendChild(scHtr);
      scTable.appendChild(scHead);
      var scBody = el('tbody');
      var scInitTotal = 0;
      var scInitWeight = 0;
      dims.forEach(function (dim, idx) {
        var dimCode = dim.code || ('d' + (idx + 1));
        var dimWeight = Number(dim.weight) || 0;
        var dimName = dim.name || dimCode;
        var tr = el('tr');
        tr.setAttribute('data-r5a-score-row', dimCode);
        tr.appendChild(el('td', 'r5a-score-dim', dimName));
        tr.appendChild(el('td', 'r5a-num', String(dimWeight)));
        var tdScore = el('td');
        var sInp = el('input', 'input r5a-score-input');
        sInp.type = 'number';
        sInp.id = fid + '-' + dimCode;
        sInp.min = scMin;
        sInp.max = scMax;
        sInp.step = scStep;
        sInp.value = String(scDef);
        sInp.setAttribute('data-r5a-score-input', dimCode);
        sInp.setAttribute('data-r5a-score-code', dimCode);
        sInp.setAttribute('data-r5a-score-weight', String(dimWeight));
        sInp.setAttribute('aria-label', dimName + ' 得分');
        sInp.setAttribute('aria-describedby', described);
        sInp.setAttribute('autocomplete', 'off');
        tdScore.appendChild(sInp);
        tr.appendChild(tdScore);
        var dimWeighted = Math.round((dimWeight * scDef / 100) * 100) / 100;
        scInitTotal += dimWeighted;
        scInitWeight += dimWeight;
        var tdW = el('td', 'r5a-num');
        var wSpan = el('span', '', formatScoreNumber(dimWeighted));
        wSpan.setAttribute('data-r5a-score-weighted', dimCode);
        wSpan.setAttribute('aria-live', 'polite');
        tdW.appendChild(wSpan);
        tr.appendChild(tdW);
        var tdCom = el('td');
        var cInp = el('input', 'input r5a-score-comment');
        cInp.type = 'text';
        cInp.id = fid + '-' + dimCode + '-comment';
        cInp.placeholder = '可留空';
        cInp.setAttribute('data-r5a-score-comment', dimCode);
        cInp.setAttribute('aria-label', dimName + ' 维度评语');
        cInp.setAttribute('autocomplete', 'off');
        tdCom.appendChild(cInp);
        tr.appendChild(tdCom);
        scBody.appendChild(tr);
      });
      scTable.appendChild(scBody);
      scInitTotal = Math.round(scInitTotal * 100) / 100;
      scInitWeight = Math.round(scInitWeight * 100) / 100;
      if (f.tableFoot !== false) {
        var scFoot = el('tfoot');
        var scFtr = el('tr');
        scFtr.setAttribute('data-r5a-score-foot', '');
        var thF = el('th', '', '合计');
        thF.setAttribute('scope', 'row');
        scFtr.appendChild(thF);
        var tdWt = el('td', 'r5a-num');
        var wtSpan = el('span', '', formatScoreNumber(scInitWeight));
        wtSpan.setAttribute('data-r5a-score-weight-total', '');
        tdWt.appendChild(wtSpan);
        tdWt.appendChild(document.createTextNode('%'));
        scFtr.appendChild(tdWt);
        scFtr.appendChild(el('td', '', '—'));
        var tdTot = el('td', 'r5a-num');
        var totSpan = el('span', '', formatScoreNumber(scInitTotal));
        totSpan.setAttribute('data-r5a-score-total', '');
        tdTot.appendChild(totSpan);
        tdTot.appendChild(document.createTextNode(' 分'));
        scFtr.appendChild(tdTot);
        var tdNote = el('td', 'r5a-score-foot-note');
        var noteSpan = el('span', '', '合计：权重 ' + formatScoreNumber(scInitWeight) + '% · 加权得分 Σ = ' + formatScoreNumber(scInitTotal) + ' 分（DEMO）');
        noteSpan.setAttribute('data-r5a-score-foot-note', '');
        tdNote.appendChild(noteSpan);
        scFtr.appendChild(tdNote);
        scFoot.appendChild(scFtr);
        scTable.appendChild(scFoot);
      }
      scScroll.appendChild(scTable);
      wrap.appendChild(scScroll);
      addHelp();
      addError();
      return wrap;
    }

    if (f.type === 'lineItems') {
      // E4: editable line item sub-table (semantic table + add/remove + live total).
      wrap.id = fid;
      wrap.classList.add('r5a-field--full');
      var isPick = !!f.pickAction;
      var lineHead = el('div', 'r5a-line-head');
      var lineLabelEl = el('span', 'r5a-line-label' + (f.showLabel === false ? ' sr-only' : ''), fieldLabelText(f));
      lineHead.appendChild(lineLabelEl);
      var lineTools = el('div', 'r5a-line-tools');
      if (f.totalTemplate) {
        var totalEl = el('span', 'r5a-line-total', f.totalTemplate.replace('{total}', '0.00'));
        totalEl.setAttribute('data-r5a-line-total', f.name);
        totalEl.setAttribute('aria-live', 'polite');
        lineTools.appendChild(totalEl);
      }
      if (isPick) {
        var pickBtn = el('button', 'btn btn-secondary btn-sm', f.pickAction.label || '+ 选择需求');
        pickBtn.type = 'button';
        pickBtn.setAttribute('data-r5a-line-add', f.pickAction.action || 'pick-demand');
        pickBtn.setAttribute('data-r5a-line-field', f.name);
        pickBtn.setAttribute('data-r5a-line-pick', '1');
        lineTools.appendChild(pickBtn);
      } else if (f.addLabel) {
        var addBtn = el('button', 'btn btn-secondary btn-sm', f.addLabel);
        addBtn.type = 'button';
        addBtn.setAttribute('data-r5a-line-add', f.addAction || 'add-line');
        addBtn.setAttribute('data-r5a-line-field', f.name);
        lineTools.appendChild(addBtn);
      }
      lineHead.appendChild(lineTools);
      wrap.appendChild(lineHead);
      var lScroll = el('div', 'table-scroll r5a-line-scroll');
      lScroll.setAttribute('role', 'region');
      lScroll.setAttribute('tabindex', '0');
      lScroll.setAttribute('aria-label', (f.label || '明细') + '（DEMO 演示）');
      var lTable = el('table', 'data-table r5a-line-table');
      lTable.setAttribute('data-r5a-line-items', f.name);
      lTable.setAttribute('aria-label', (f.label || '明细') + '（DEMO 演示）');
      if (f.minWidth) lTable.style.minWidth = Number(f.minWidth) + 'px';
      lTable.appendChild(el('caption', 'sr-only', (f.label || '明细') + '（DEMO 演示）'));
      var lHead = el('thead');
      var lHtr = el('tr');
      (f.columns || []).forEach(function (col) {
        var th = el('th', col.type === 'remove' ? 'is-actions' : (col.align === 'num' || col.type === 'number' ? 'r5a-num' : ''));
        th.setAttribute('scope', 'col');
        th.textContent = col.label;
        if (col.thTitle) th.title = col.thTitle;
        lHtr.appendChild(th);
      });
      lHead.appendChild(lHtr);
      lTable.appendChild(lHead);
      var lBody = el('tbody');
      lBody.setAttribute('data-r5a-line-tbody', f.name);
      lTable.appendChild(lBody);
      lScroll.appendChild(lTable);
      wrap.appendChild(lScroll);
      if (f.emptyText) {
        var lEmpty = el('p', 'r5a-line-empty', f.emptyText);
        lEmpty.setAttribute('data-r5a-line-empty', '');
        lEmpty.hidden = true;
        wrap.appendChild(lEmpty);
      }
      addHelp();
      addError();
      return wrap;
    }

    if (f.type === 'radio') {
      wrap.id = fid;
      var legend = el('legend', 'r5a-legend', fieldLabelText(f));
      appendRequired(legend, f);
      wrap.appendChild(legend);
      var group = el('div', 'r5a-radio-group');
      group.setAttribute('role', 'radiogroup');
      group.setAttribute('aria-label', fieldLabelText(f));
      if (f.required) group.setAttribute('aria-required', 'true');
      optionList(p, f).forEach(function (o, idx) {
        var lab = el('label', 'r5a-radio');
        var input = el('input');
        input.type = 'radio';
        input.name = f.name;
        input.value = o.value;
        input.id = fid + '-' + o.value;
        if (f.required) input.setAttribute('aria-required', 'true');
        if (String(o.value) === String(f.value !== undefined ? f.value : (idx === 0 ? o.value : ''))) input.checked = true;
        if (idx === 0) input.setAttribute('data-r5a-first-radio', f.name);
        lab.appendChild(input);
        lab.appendChild(document.createTextNode(' ' + o.label));
        group.appendChild(lab);
      });
      wrap.appendChild(group);
      addHelp();
      addError();
      return wrap;
    }

    if (f.type === 'stages') {
      wrap.id = fid;
      wrap.classList.add('r5a-field--full');
      var sLegend = el('div', 'r5a-legend', fieldLabelText(f));
      wrap.appendChild(sLegend);
      var sToolbar = el('div', 'r5a-stages-toolbar');
      var addBtn = el('button', 'btn btn-secondary btn-sm', f.addLabel || '添加阶段');
      addBtn.type = 'button';
      addBtn.setAttribute('data-r5a-action', 'add-stage');
      addBtn.setAttribute('data-r5a-stages-for', f.name);
      sToolbar.appendChild(addBtn);
      var total = el('span', 'r5a-stages-total', '合计比例：0%');
      total.setAttribute('data-r5a-stage-total', f.name);
      total.setAttribute('aria-live', 'polite');
      sToolbar.appendChild(total);
      wrap.appendChild(sToolbar);
      var stagesHost = el('div', 'r5a-stages');
      stagesHost.setAttribute('data-r5a-stages', f.name);
      wrap.appendChild(stagesHost);
      if (f.help) wrap.appendChild(el('p', 'field-hint', f.help));
      addError();
      return wrap;
    }

    if (f.type === 'tree') {
      wrap.id = fid;
      var tlegend = el('legend', 'r5a-legend', fieldLabelText(f));
      wrap.appendChild(tlegend);
      var toolbar = el('div', 'r5a-tree-toolbar');
      var allBtn = el('button', 'btn btn-secondary btn-sm', '全选');
      allBtn.type = 'button';
      allBtn.setAttribute('data-r5a-tree-action', 'check-all');
      toolbar.appendChild(allBtn);
      var clearBtn = el('button', 'btn btn-secondary btn-sm', '清空');
      clearBtn.type = 'button';
      clearBtn.setAttribute('data-r5a-tree-action', 'clear');
      toolbar.appendChild(clearBtn);
      var countSpan = el('span', 'r5a-tree-count', '已选 0 项');
      countSpan.setAttribute('data-r5a-tree-count', f.name);
      countSpan.setAttribute('aria-live', 'polite');
      toolbar.appendChild(countSpan);
      wrap.appendChild(toolbar);
      var tree = el('div', 'r5a-tree');
      tree.setAttribute('role', 'tree');
      tree.setAttribute('aria-label', fieldLabelText(f));
      tree.setAttribute('aria-multiselectable', 'true');
      var nodes = (p.data.form && p.data.form[f.treeKey]) || [];
      tree.appendChild(buildTreeList(nodes, f.name));
      wrap.appendChild(tree);
      addHelp();
      addError();
      return wrap;
    }

    if (f.type === 'select') {
      var selLabel = el('label', '', fieldLabelText(f));
      selLabel.setAttribute('for', fid);
      appendRequired(selLabel, f);
      wrap.appendChild(selLabel);
      var shell = el('div', 'select-shell');
      var sel = el('select', 'input select');
      sel.id = fid;
      sel.name = f.name;
      sel.setAttribute('aria-describedby', described);
      if (f.required) {
        sel.setAttribute('aria-required', 'true');
        sel.required = true;
      }
      if (f.placeholder) {
        var emptyOpt = el('option', '', f.placeholder);
        emptyOpt.value = '';
        sel.appendChild(emptyOpt);
      }
      optionList(p, f).forEach(function (o) {
        var opt = el('option', '', o.label);
        opt.value = o.value;
        sel.appendChild(opt);
      });
      if (f.value !== undefined && f.value !== null) sel.value = String(f.value);
      shell.appendChild(sel);
      var caret = svgIcon('i-chevron-down');
      caret.classList.add('select-caret');
      shell.appendChild(caret);
      wrap.appendChild(shell);
      addHelp();
      addError();
      return wrap;
    }

    if (f.type === 'multiselect') {
      var msLabel = el('label', '', fieldLabelText(f));
      msLabel.setAttribute('for', fid);
      wrap.appendChild(msLabel);
      var ms = el('select', 'input select r5a-select-multi');
      ms.id = fid;
      ms.name = f.name;
      ms.multiple = true;
      ms.size = 4;
      ms.setAttribute('aria-describedby', described);
      if (f.help) ms.setAttribute('aria-describedby', helpId);
      optionList(p, f).forEach(function (o) {
        var opt = el('option', '', o.label);
        opt.value = o.value;
        ms.appendChild(opt);
      });
      wrap.appendChild(ms);
      addHelp();
      addError();
      return wrap;
    }

    if (f.type === 'textarea') {
      var taLabel = el('label', '', fieldLabelText(f));
      taLabel.setAttribute('for', fid);
      appendRequired(taLabel, f);
      wrap.appendChild(taLabel);
      var ta = el('textarea', 'input textarea' + (f.large ? ' r5a-textarea-lg' : ''));
      ta.id = fid;
      ta.name = f.name;
      ta.rows = f.rows || 3;
      ta.placeholder = f.placeholder || '';
      ta.setAttribute('aria-describedby', described);
      if (f.maxlength) ta.setAttribute('maxlength', String(f.maxlength));
      if (f.required) {
        ta.setAttribute('aria-required', 'true');
        ta.required = true;
      }
      if (f.value !== undefined && f.value !== null) ta.value = String(f.value);
      wrap.appendChild(ta);
      if (f.counter) {
        var counter = el('p', 'r5a-counter', (ta.value.length) + ' / ' + (f.maxlength || 500));
        counter.setAttribute('data-r5a-counter', '');
        wrap.appendChild(counter);
      }
      addHelp();
      addError();
      return wrap;
    }

    // input / number
    var label = el('label', '', fieldLabelText(f));
    label.setAttribute('for', fid);
    appendRequired(label, f);
    wrap.appendChild(label);
    var input = el('input', 'input');
    input.id = fid;
    input.name = f.name;
    input.type = f.type === 'number' ? 'number' : (f.type === 'date' ? 'date' : 'text');
    if (f.placeholder) input.placeholder = f.placeholder;
    if (f.type === 'number') {
      if (f.min !== undefined) input.min = String(f.min);
      if (f.max !== undefined) input.max = String(f.max);
      if (f.step !== undefined) input.step = String(f.step);
    }
    if (f.maxlength) input.setAttribute('maxlength', String(f.maxlength));
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('aria-describedby', described);
    if (f.required) {
      input.setAttribute('aria-required', 'true');
      input.required = true;
    }
    if (f.value !== undefined && f.value !== null) input.value = String(f.value);
    wrap.appendChild(input);
    if (f.counter) {
      var inCounter = el('p', 'r5a-counter', (input.value.length) + ' / ' + (f.maxlength || 500));
      inCounter.setAttribute('data-r5a-counter', '');
      wrap.appendChild(inCounter);
    }
    addHelp();
    addError();
    return wrap;
  }

  function buildTreeList(nodes, fieldName) {
    var ul = el('ul', 'r5a-tree-list');
    ul.setAttribute('role', 'group');
    (nodes || []).forEach(function (node) {
      var li = el('li', 'r5a-tree-item');
      li.setAttribute('role', 'treeitem');
      li.setAttribute('data-node-id', node.id);
      li.setAttribute('aria-expanded', 'true');
      li.setAttribute('aria-checked', 'false');
      var row = el('div', 'r5a-tree-row');
      if (node.children && node.children.length) {
        var toggle = el('button', 'r5a-tree-toggle', '▾');
        toggle.type = 'button';
        toggle.setAttribute('data-r5a-tree-toggle', node.id);
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', '折叠/展开 ' + node.label);
        row.appendChild(toggle);
      } else {
        row.appendChild(el('span', 'r5a-tree-spacer'));
      }
      var lab = el('label', 'r5a-tree-label');
      var cb = el('input');
      cb.type = 'checkbox';
      cb.name = fieldName;
      cb.value = node.id;
      cb.setAttribute('data-r5a-tree-check', node.id);
      lab.appendChild(cb);
      lab.appendChild(document.createTextNode(' ' + node.label));
      row.appendChild(lab);
      li.appendChild(row);
      if (node.children && node.children.length) {
        var childWrap = el('div', 'r5a-tree-children');
        childWrap.appendChild(buildTreeList(node.children, fieldName));
        li.appendChild(childWrap);
      }
      ul.appendChild(li);
    });
    return ul;
  }

  function stageField(config, name) {
    var fields = createFields(config);
    for (var i = 0; i < fields.length; i++) {
      if (fields[i].type === 'stages' && fields[i].name === name) return fields[i];
    }
    return null;
  }

  function stageRowScope(form, fieldName) {
    // Scope keeps stage ids unique across pages (2A/2B), multiple forms and
    // multiple stage groups: r5a-stage-<pageKey>-<fieldName>-<rowIdx>-<key>.
    var pageKey = '';
    if (form && form.getAttribute) pageKey = form.getAttribute('data-r5a-page-key') || '';
    return 'r5a-stage-' + pageKey + '-' + (fieldName || 'stages') + '-';
  }

  function applyStageRowIds(row, field, scope, idx) {
    if (!row || !field || !scope) return;
    (field.rowFields || []).forEach(function (rf) {
      var rid = scope + idx + '-' + rf.key;
      var inp = row.querySelector('[data-r5a-stage-field="' + rf.key + '"]');
      if (inp) inp.id = rid;
      var lab = row.querySelector('[data-r5a-stage-label="' + rf.key + '"]');
      if (lab) lab.setAttribute('for', rid);
    });
  }

  function buildStageRow(field, idx, values, scope) {
    var row = el('div', 'r5a-stage-row');
    row.setAttribute('data-r5a-stage-row', '');
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', '付款阶段第 ' + (idx + 1) + ' 行');
    var seq = el('span', 'r5a-stage-seq', String(idx + 1));
    seq.setAttribute('data-r5a-stage-seq', '');
    row.appendChild(seq);
    var baseScope = scope || 'r5a-stage-x-' + (field.name || 'stages') + '-';
    (field.rowFields || []).forEach(function (rf) {
      var fWrap = el('div', 'field r5a-stage-field');
      var lab = el('label', '', rf.label);
      var rid = baseScope + idx + '-' + rf.key;
      lab.setAttribute('for', rid);
      lab.setAttribute('data-r5a-stage-label', rf.key);
      fWrap.appendChild(lab);
      var inp = el('input', 'input');
      inp.type = rf.type === 'number' ? 'number' : 'text';
      inp.id = rid;
      inp.setAttribute('data-r5a-stage-field', rf.key);
      if (rf.min !== undefined) inp.min = String(rf.min);
      if (rf.max !== undefined) inp.max = String(rf.max);
      if (rf.step !== undefined) inp.step = String(rf.step);
      if (rf.placeholder) inp.placeholder = rf.placeholder;
      if (values && values[rf.key] !== undefined && values[rf.key] !== null) inp.value = String(values[rf.key]);
      fWrap.appendChild(inp);
      row.appendChild(fWrap);
    });
    var del = el('button', 'btn btn-secondary btn-sm r5a-stage-remove', '删除');
    del.type = 'button';
    del.setAttribute('data-r5a-action', 'remove-stage');
    del.setAttribute('aria-label', '删除阶段');
    row.appendChild(del);
    return row;
  }

  function renumberStages(host, field, form) {
    var rows = host.querySelectorAll('[data-r5a-stage-row]');
    var formEl = form || (host.closest ? host.closest('form[data-r5a-form]') : null);
    var scope = stageRowScope(formEl, (field && field.name) || host.getAttribute('data-r5a-stages') || 'stages');
    Array.prototype.forEach.call(rows, function (row, idx) {
      var seq = row.querySelector('[data-r5a-stage-seq]');
      if (seq) seq.textContent = String(idx + 1);
      row.setAttribute('aria-label', '付款阶段第 ' + (idx + 1) + ' 行');
      if (field) applyStageRowIds(row, field, scope, idx);
    });
  }

  function updateStageTotal(form, field) {
    var host = form.querySelector('[data-r5a-stages="' + field.name + '"]');
    if (!host) return;
    var rows = host.querySelectorAll('[data-r5a-stage-row]');
    var sum = 0;
    Array.prototype.forEach.call(rows, function (row) {
      var inp = row.querySelector('[data-r5a-stage-field="ratio"]');
      var val = inp ? String(inp.value || '').trim() : '';
      var num = val === '' ? NaN : Number(val);
      if (!isNaN(num)) sum += num;
    });
    var total = form.querySelector('[data-r5a-stage-total="' + field.name + '"]');
    if (total) total.textContent = '合计比例：' + (Math.round(sum * 100) / 100) + '%（DEMO 校验需 = 100）';
  }

  function addStageRow(form, field, values) {
    var host = form.querySelector('[data-r5a-stages="' + field.name + '"]');
    if (!host) return false;
    var count = host.querySelectorAll('[data-r5a-stage-row]').length;
    if (field.maxRows && count >= field.maxRows) {
      toast('最多添加 ' + field.maxRows + ' 个阶段（DEMO 提示）');
      return false;
    }
    var scope = stageRowScope(form, field.name);
    host.appendChild(buildStageRow(field, count, values, scope));
    renumberStages(host, field, form);
    updateStageTotal(form, field);
    return true;
  }

  function buildCreateForm(p, c) {
    var form = el('form', 'r5a-form');
    form.id = c.formId;
    form.setAttribute('data-r5a-page-key', p.config.pageKey);
    form.setAttribute('data-r5a-form', p.config.pageKey);
    form.setAttribute('novalidate', '');
    var summary = el('div', 'notice notice-danger form-error-summary');
    summary.setAttribute('data-r5a-error-summary', '');
    summary.setAttribute('role', 'alert');
    summary.hidden = true;
    summary.appendChild(svgIcon('i-alert'));
    var sb = el('div', 'notice-body');
    sb.appendChild(el('strong', '', '请修正以下示例字段（DEMO）'));
    var ul = el('ul', 'form-error-list');
    ul.setAttribute('data-r5a-error-list', '');
    sb.appendChild(ul);
    summary.appendChild(sb);
    form.appendChild(summary);
    if (c.hint) {
      var hint = el('div', 'notice notice-info r5a-create-hint');
      hint.setAttribute('data-r5a-create-hint', '');
      hint.setAttribute('role', 'note');
      hint.hidden = true;
      hint.appendChild(svgIcon('i-info'));
      var hb = el('div', 'notice-body');
      var ht = el('span', '', '');
      ht.setAttribute('data-r5a-create-hint-text', '');
      hb.appendChild(ht);
      hint.appendChild(hb);
      form.appendChild(hint);
    }
    if (c.desc) {
      var cdesc = el('p', 'modal-desc r5a-form-desc', c.desc);
      form.appendChild(cdesc);
    }
    (c.groups || []).forEach(function (g) {
      var sec = el('div', 'r5a-form-section');
      if (g.title) sec.appendChild(el('h3', 'r5a-form-group-title', g.title));
      var grid = el('div', 'r5a-form-grid' + (c.layout === 'single' ? ' r5a-form-grid--single' : ''));
      (g.fields || []).forEach(function (f) {
        grid.appendChild(buildFormField(p, c, f));
      });
      sec.appendChild(grid);
      form.appendChild(sec);
    });
    return form;
  }

  function buildCreateModal(p) {
    var c = p.config.create;
    if (document.getElementById(c.modalId)) return;
    if (c.container === 'drawer') {
      // E8: wide create Drawer shell (same id, form and hooks as the modal shell).
      var cdrawer = el('div', 'drawer r5a-create-drawer');
      cdrawer.id = c.modalId;
      cdrawer.dataset.open = 'false';
      cdrawer.setAttribute('role', 'dialog');
      cdrawer.setAttribute('aria-modal', 'true');
      cdrawer.setAttribute('aria-labelledby', c.modalId + '-title');
      cdrawer.setAttribute('aria-describedby', c.modalId + '-desc');
      cdrawer.hidden = true;
      var cback = el('div', 'drawer-backdrop');
      cback.setAttribute('data-action', 'close-drawer');
      cback.setAttribute('data-drawer-backdrop', '');
      cback.setAttribute('aria-hidden', 'true');
      cdrawer.appendChild(cback);
      var cpanel = el('div', 'drawer-panel');
      cpanel.style.width = 'min(' + (c.width || 720) + 'px, 100vw)';
      var chead = el('header', 'drawer-head');
      var chd = el('div');
      chd.appendChild(el('p', 'drawer-kicker', 'CREATE · DEMO'));
      var ch2 = el('h2', '', c.title);
      ch2.id = c.modalId + '-title';
      chd.appendChild(ch2);
      chead.appendChild(chd);
      var cx = el('button', 'icon-btn');
      cx.type = 'button';
      cx.setAttribute('data-action', 'close-drawer');
      cx.setAttribute('aria-label', '关闭' + c.title + '抽屉');
      cx.appendChild(svgIcon('i-x'));
      chead.appendChild(cx);
      cpanel.appendChild(chead);
      var cbody = el('div', 'drawer-body');
      var cdescEl = el('p', 'modal-desc', '字段结构来自真实证据（VERIFIED）；提交校验与结果为静态演示（UNVERIFIED）；带（DEMO）选项为中性占位。');
      cdescEl.id = c.modalId + '-desc';
      cbody.appendChild(cdescEl);
      cbody.appendChild(buildCreateForm(p, c));
      cpanel.appendChild(cbody);
      var cfoot = el('footer', 'drawer-foot');
      var cnote = el('span', 'drawer-foot-note', '静态演示，不提交真实数据');
      cfoot.appendChild(cnote);
      var cactions = el('div', 'drawer-actions');
      var ccancel = el('button', 'btn btn-secondary', '取消');
      ccancel.type = 'button';
      ccancel.setAttribute('data-action', 'close-drawer');
      cactions.appendChild(ccancel);
      var csubmit = el('button', 'btn btn-primary', c.submitLabel || '确定');
      csubmit.type = 'submit';
      csubmit.setAttribute('form', c.formId);
      csubmit.setAttribute('data-r5a-submit', p.config.pageKey);
      cactions.appendChild(csubmit);
      cfoot.appendChild(cactions);
      cpanel.appendChild(cfoot);
      cdrawer.appendChild(cpanel);
      document.body.appendChild(cdrawer);
      return;
    }
    var modal = el('div', 'modal r5a-create-modal');
    modal.id = c.modalId;
    modal.dataset.open = 'false';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', c.modalId + '-title');
    modal.setAttribute('aria-describedby', c.modalId + '-desc');
    modal.hidden = true;

    var back = el('div', 'modal-backdrop');
    back.setAttribute('data-action', 'close-modal');
    back.setAttribute('data-modal-backdrop', '');
    back.setAttribute('aria-hidden', 'true');
    modal.appendChild(back);

    var dialog = el('div', 'modal-dialog');
    dialog.style.width = 'min(' + (c.width || 520) + 'px, 100%)';
    var head = el('header', 'modal-head');
    var hd = el('div');
    hd.appendChild(el('p', 'modal-kicker', 'CREATE · DEMO'));
    var h2 = el('h2', '', c.title);
    h2.id = c.modalId + '-title';
    hd.appendChild(h2);
    head.appendChild(hd);
    var x = el('button', 'icon-btn');
    x.type = 'button';
    x.setAttribute('data-action', 'close-modal');
    x.setAttribute('aria-label', '关闭' + c.title + '弹窗');
    x.appendChild(svgIcon('i-x'));
    head.appendChild(x);
    dialog.appendChild(head);

    var body = el('div', 'modal-body');
    var desc = el('p', 'modal-desc', '字段结构来自真实证据（VERIFIED）；提交校验与结果为静态演示（UNVERIFIED）；带（DEMO）选项为中性占位。');
    desc.id = c.modalId + '-desc';
    body.appendChild(desc);
    body.appendChild(buildCreateForm(p, c));
    dialog.appendChild(body);

    var foot = el('footer', 'modal-foot');
    var cancel = el('button', 'btn btn-secondary', '取消');
    cancel.type = 'button';
    cancel.setAttribute('data-action', 'close-modal');
    foot.appendChild(cancel);
    var submit = el('button', 'btn btn-primary', c.submitLabel || '确定');
    submit.type = 'submit';
    submit.setAttribute('form', c.formId);
    submit.setAttribute('data-r5a-submit', p.config.pageKey);
    foot.appendChild(submit);
    dialog.appendChild(foot);

    modal.appendChild(dialog);
    document.body.appendChild(modal);
  }

  function createFields(cfg) {
    var list = [];
    (cfg.create.groups || []).forEach(function (g) {
      (g.fields || []).forEach(function (f) {
        list.push(f);
      });
    });
    return list;
  }

  function updateTreeCount(fieldWrap) {
    var boxes = fieldWrap.querySelectorAll('[data-r5a-tree-check]');
    var n = 0;
    Array.prototype.forEach.call(boxes, function (cb) {
      if (cb.checked) n += 1;
      var li = cb.closest('.r5a-tree-item');
      if (li) li.setAttribute('aria-checked', cb.checked ? 'true' : 'false');
    });
    var count = fieldWrap.querySelector('[data-r5a-tree-count]');
    if (count) count.textContent = '已选 ' + n + ' 项';
  }

  function resetCreateForm(p) {
    var c = p.config.create;
    var form = document.getElementById(c.formId);
    if (!form) return;
    createFields(p.config).forEach(function (f) {
      var fid = fieldId(c, f.name);
      if (f.type === 'radio') {
        var radios = form.querySelectorAll('input[name="' + f.name + '"]');
        Array.prototype.forEach.call(radios, function (r, idx) {
          var def = f.value !== undefined ? String(f.value) : (idx === 0 ? r.value : '');
          r.checked = r.value === def;
        });
      } else if (f.type === 'tree') {
        Array.prototype.forEach.call(form.querySelectorAll('input[name="' + f.name + '"]'), function (cb) {
          cb.checked = false;
        });
        var wrap = form.querySelector('[data-r5a-field="' + f.name + '"]');
        if (wrap) {
          Array.prototype.forEach.call(wrap.querySelectorAll('.r5a-tree-item'), function (li) {
            li.setAttribute('aria-expanded', 'true');
            li.setAttribute('aria-checked', 'false');
            li.classList.remove('is-collapsed');
          });
          Array.prototype.forEach.call(wrap.querySelectorAll('.r5a-tree-children'), function (ch) {
            ch.hidden = false;
          });
          Array.prototype.forEach.call(wrap.querySelectorAll('[data-r5a-tree-toggle]'), function (btn) {
            btn.setAttribute('aria-expanded', 'true');
            btn.textContent = '▾';
          });
          updateTreeCount(wrap);
        }
      } else if (f.type === 'switch') {
        var swEl = document.getElementById(fid);
        if (swEl) {
          swEl.checked = !!f.value;
          swEl.setAttribute('aria-checked', swEl.checked ? 'true' : 'false');
          var swWrapEl = form.querySelector('[data-r5a-field="' + f.name + '"]');
          var swTxtEl = swWrapEl ? swWrapEl.querySelector('[data-r5a-switch-text]') : null;
          var swLabs = f.labels || { off: '关', on: '开' };
          if (swTxtEl) swTxtEl.textContent = swEl.checked ? swLabs.on : swLabs.off;
        }
      } else if (f.type === 'stages') {
        var stagesHost = form.querySelector('[data-r5a-stages="' + f.name + '"]');
        if (stagesHost) {
          clear(stagesHost);
          if (Array.isArray(f.initialRows)) {
            var stageScope = stageRowScope(form, f.name);
            f.initialRows.forEach(function (rowVals, idx) {
              stagesHost.appendChild(buildStageRow(f, idx, rowVals, stageScope));
            });
          }
          renumberStages(stagesHost, f, form);
          updateStageTotal(form, f);
        }
      } else if (f.type === 'multiselect') {
        var ms = document.getElementById(fid);
        if (ms) {
          Array.prototype.forEach.call(ms.options, function (o) { o.selected = false; });
        }
      } else if (f.type === 'readonly') {
        var roEl = document.getElementById(fid);
        if (roEl) roEl.textContent = f.value !== undefined && f.value !== null && f.value !== '' ? String(f.value) : (f.emptyText || '-');
      } else if (f.type === 'lineItems') {
        resetLineItems(p, form, f);
      } else if (f.type === 'scoreTable') {
        var scTableEl = form.querySelector('[data-r5a-score-table="' + f.name + '"]');
        if (scTableEl) {
          var scDefault = (f.score && f.score.value !== undefined) ? f.score.value : 100;
          Array.prototype.forEach.call(scTableEl.querySelectorAll('[data-r5a-score-input]'), function (inp) {
            inp.value = String(scDefault);
            inp.removeAttribute('aria-invalid');
          });
          Array.prototype.forEach.call(scTableEl.querySelectorAll('[data-r5a-score-comment]'), function (ci) { ci.value = ''; });
          recalcScoreTable(p, form, f);
        }
      } else if (f.type === 'select') {
        var sel = document.getElementById(fid);
        if (sel) sel.value = f.value !== undefined && f.value !== null ? String(f.value) : '';
      } else {
        var input = document.getElementById(fid);
        if (input) input.value = f.value !== undefined && f.value !== null ? String(f.value) : '';
      }
      if (f.type === 'textarea' && f.counter) {
        var ta = document.getElementById(fid);
        var wrapEl = form.querySelector('[data-r5a-field="' + f.name + '"]');
        var counter = wrapEl ? wrapEl.querySelector('[data-r5a-counter]') : null;
        if (counter && ta) counter.textContent = ta.value.length + ' / ' + (f.maxlength || 500);
      }
      if (f.type !== 'textarea' && f.counter) {
        var cInput = document.getElementById(fid);
        var cWrapEl = form.querySelector('[data-r5a-field="' + f.name + '"]');
        var cCounter = cWrapEl ? cWrapEl.querySelector('[data-r5a-counter]') : null;
        if (cInput && cCounter) cCounter.textContent = cInput.value.length + ' / ' + (f.maxlength || 500);
      }
    });
    var hintEl = form.querySelector('[data-r5a-create-hint]');
    if (hintEl) {
      hintEl.hidden = true;
      var hintText = hintEl.querySelector('[data-r5a-create-hint-text]');
      if (hintText) hintText.textContent = '';
    }
    clearErrors(form);
    syncCreateForm(p, form);
  }

  function clearErrors(form) {
    Array.prototype.forEach.call(form.querySelectorAll('[data-r5a-error-for]'), function (node) {
      node.hidden = true;
      var sp = node.querySelector('span');
      if (sp) sp.textContent = '';
    });
    Array.prototype.forEach.call(form.querySelectorAll('.field.is-error'), function (node) {
      node.classList.remove('is-error');
    });
    Array.prototype.forEach.call(form.querySelectorAll('[aria-invalid="true"]'), function (node) {
      node.removeAttribute('aria-invalid');
    });
    var summary = form.querySelector('[data-r5a-error-summary]');
    var list = form.querySelector('[data-r5a-error-list]');
    if (summary) summary.hidden = true;
    if (list) clear(list);
  }

  function focusField(form, c, f) {
    var fid = fieldId(c, f.name);
    if (f.type === 'radio') {
      var first = form.querySelector('input[name="' + f.name + '"]');
      if (first) first.focus();
      return;
    }
    if (f.type === 'stages') {
      var firstStage = form.querySelector('[data-r5a-stages="' + f.name + '"] [data-r5a-stage-field="ratio"]')
        || form.querySelector('[data-r5a-action="add-stage"][data-r5a-stages-for="' + f.name + '"]');
      if (firstStage) firstStage.focus();
      return;
    }
    if (f.type === 'tree') {
      var firstCb = form.querySelector('input[name="' + f.name + '"]');
      if (firstCb) firstCb.focus();
      return;
    }
    if (f.type === 'scoreTable') {
      var badScore = form.querySelector('[data-r5a-score-table="' + f.name + '"] [data-r5a-score-input][aria-invalid="true"]')
        || form.querySelector('[data-r5a-score-table="' + f.name + '"] [data-r5a-score-input]');
      if (badScore) badScore.focus();
      return;
    }
    if (f.type === 'lineItems') {
      var badLine = form.querySelector('[data-r5a-line-items="' + f.name + '"] [aria-invalid="true"]')
        || form.querySelector('[data-r5a-line-items="' + f.name + '"] [data-r5a-line-col]');
      if (badLine) badLine.focus();
      return;
    }
    var node = document.getElementById(fid);
    if (node) node.focus();
  }

  function formValues(p, form) {
    var c = p.config.create;
    var values = {};
    createFields(p.config).forEach(function (f) {
      if (f.type === 'radio') {
        var chk = form.querySelector('input[name="' + f.name + '"]:checked');
        values[f.name] = chk ? chk.value : '';
      } else if (f.type === 'tree') {
        values[f.name] = Array.prototype.map.call(form.querySelectorAll('input[name="' + f.name + '"]:checked'), function (cb) { return cb.value; });
      } else if (f.type === 'multiselect') {
        var ms = document.getElementById(fieldId(c, f.name));
        values[f.name] = ms ? Array.prototype.filter.call(ms.options, function (o) { return o.selected; }).map(function (o) { return o.value; }) : [];
      } else if (f.type === 'switch') {
        var swEl = document.getElementById(fieldId(c, f.name));
        values[f.name] = swEl ? (swEl.checked ? '1' : '0') : '0';
      } else if (f.type === 'stages') {
        var host = form.querySelector('[data-r5a-stages="' + f.name + '"]');
        var rows = host ? Array.prototype.slice.call(host.querySelectorAll('[data-r5a-stage-row]')) : [];
        values[f.name] = rows.map(function (row) {
          var obj = {};
          Array.prototype.forEach.call(row.querySelectorAll('[data-r5a-stage-field]'), function (inp) {
            obj[inp.getAttribute('data-r5a-stage-field')] = inp.value;
          });
          return obj;
        });
      } else if (f.type === 'readonly') {
        values[f.name] = '';
      } else if (f.type === 'scoreTable') {
        var smTable = form.querySelector('[data-r5a-score-table="' + f.name + '"]');
        values[f.name] = smTable ? Array.prototype.map.call(smTable.querySelectorAll('[data-r5a-score-row]'), function (tr) {
          var si = tr.querySelector('[data-r5a-score-input]');
          var scm = tr.querySelector('[data-r5a-score-comment]');
          return {
            code: si ? si.getAttribute('data-r5a-score-code') : '',
            score: si ? si.value : '',
            comment: scm ? scm.value : ''
          };
        }) : [];
      } else if (f.type === 'lineItems') {
        var liTable = form.querySelector('[data-r5a-line-items="' + f.name + '"]');
        values[f.name] = liTable ? Array.prototype.map.call(liTable.querySelectorAll('[data-r5a-line-row]'), function (tr) {
          return lineRowValues(tr, f);
        }) : [];
      } else {
        var node = document.getElementById(fieldId(c, f.name));
        values[f.name] = node ? String(node.value === null || node.value === undefined ? '' : node.value) : '';
      }
    });
    return values;
  }

  function validateCreateForm(p, form) {
    var c = p.config.create;
    clearErrors(form);
    var errors = [];
    var fieldsByName = {};
    createFields(p.config).forEach(function (f) { fieldsByName[f.name] = f; });
    createFields(p.config).forEach(function (f) {
      if (!f.required) return;
      var ok = true;
      if (f.type === 'radio') {
        ok = !!form.querySelector('input[name="' + f.name + '"]:checked');
      } else if (f.type === 'tree' || f.type === 'multiselect' || f.type === 'stages') {
        ok = true;
      } else {
        var input = document.getElementById(fieldId(c, f.name));
        var raw = input ? String(input.value === null || input.value === undefined ? '' : input.value) : '';
        // Empty / whitespace-only counts as missing; a numeric 0 is a real value.
        ok = !!input && raw.trim() !== '';
      }
      if (!ok) {
        var verb = (f.type === 'select' || f.type === 'radio') ? '请选择' : '请输入';
        errors.push({ field: f.name, label: f.label, message: verb + f.label + '（示例错误提示）', def: f });
      }
    });
    // E4: embedded score table row validation (0–100).
    createFields(p.config).forEach(function (f) {
      if (f.type !== 'scoreTable') return;
      var scTable = form.querySelector('[data-r5a-score-table="' + f.name + '"]');
      if (!scTable) return;
      var sconf = f.score || {};
      var sMin = sconf.min !== undefined ? Number(sconf.min) : 0;
      var sMax = sconf.max !== undefined ? Number(sconf.max) : 100;
      var bad = false;
      Array.prototype.forEach.call(scTable.querySelectorAll('[data-r5a-score-input]'), function (inp) {
        var v = parseFloat(inp.value);
        if (inp.value === '' || isNaN(v) || v < sMin || v > sMax) {
          bad = true;
          inp.setAttribute('aria-invalid', 'true');
        } else {
          inp.removeAttribute('aria-invalid');
        }
      });
      if (bad) {
        var scWrap = form.querySelector('[data-r5a-field="' + f.name + '"]');
        if (scWrap) scWrap.classList.add('is-error');
        errors.push({ field: f.name, label: f.label, message: '得分应为 0–100（示例校验）', def: f });
      }
    });
    // E4: editable line item row validation (number ranges; maxKey e.g. 可分配余量).
    createFields(p.config).forEach(function (f) {
      if (f.type !== 'lineItems') return;
      var liTable = form.querySelector('[data-r5a-line-items="' + f.name + '"]');
      if (!liTable) return;
      var lineErrs = [];
      Array.prototype.forEach.call(liTable.querySelectorAll('[data-r5a-line-row]'), function (tr, rIdx) {
        var vals = lineRowValues(tr, f);
        (f.columns || []).forEach(function (col) {
          if (col.type !== 'number') return;
          var inp = tr.querySelector('[data-r5a-line-col="' + col.key + '"]');
          if (!inp) return;
          var raw = String(inp.value).trim();
          if (raw === '') {
            if (col.required) {
              inp.setAttribute('aria-invalid', 'true');
              lineErrs.push('第 ' + (rIdx + 1) + ' 行 ' + col.label + '：必填（示例校验）');
            }
            return;
          }
          var v = parseFloat(raw);
          var min = col.min !== undefined ? Number(col.min) : null;
          var max = null;
          var maxLbl = '';
          if (col.maxKey) {
            var srcCol = null;
            (f.columns || []).forEach(function (cc) { if (cc.key === col.maxKey) srcCol = cc; });
            var mv = parseFloat(vals[col.maxKey]);
            if (!isNaN(mv)) { max = mv; maxLbl = (srcCol && srcCol.label) || col.maxKey; }
          } else if (col.max !== undefined) {
            max = Number(col.max);
            maxLbl = String(col.max);
          }
          var msg = '';
          if (isNaN(v)) msg = '第 ' + (rIdx + 1) + ' 行 ' + col.label + '：应为数字（示例校验）';
          else if (min !== null && v < min) msg = '第 ' + (rIdx + 1) + ' 行 ' + col.label + '：应不小于 ' + min + '（示例校验）';
          else if (max !== null && v > max) msg = '第 ' + (rIdx + 1) + ' 行 ' + col.label + '：不得大于 ' + maxLbl + '（示例校验）';
          if (msg) {
            inp.setAttribute('aria-invalid', 'true');
            lineErrs.push(msg);
          }
        });
      });
      if (lineErrs.length) {
        var liWrap = form.querySelector('[data-r5a-field="' + f.name + '"]');
        if (liWrap) liWrap.classList.add('is-error');
        errors.push({ field: f.name, label: f.label, message: lineErrs[0], def: f });
      }
    });
    // E10: optional page-level custom validation merged into the same error summary.
    if (!errors.length && typeof c.customValidate === 'function') {
      var custom = c.customValidate(formValues(p, form), form) || [];
      custom.forEach(function (e) {
        if (!e) return;
        var def = fieldsByName[e.field] || null;
        errors.push({
          field: e.field,
          label: def ? def.label : (e.label || e.field || '字段'),
          message: e.message || (e.label || e.field || '字段') + '（示例校验未通过）',
          def: def
        });
      });
    }
    if (!errors.length) return [];
    var summary = form.querySelector('[data-r5a-error-summary]');
    var list = form.querySelector('[data-r5a-error-list]');
    errors.forEach(function (e) {
      var fid = fieldId(c, e.field);
      var wrap = form.querySelector('[data-r5a-field="' + e.field + '"]');
      if (wrap) {
        wrap.classList.add('is-error');
        var errNode = wrap.querySelector('[data-r5a-error-for]');
        if (errNode) {
          errNode.hidden = false;
          var sp = errNode.querySelector('span');
          if (sp) sp.textContent = e.message;
        }
      }
      if (!e.def || (e.def.type !== 'radio' && e.def.type !== 'tree')) {
        var input = document.getElementById(fid);
        if (input) input.setAttribute('aria-invalid', 'true');
        if (e.def && e.def.type === 'stages') {
          var stagesHost = form.querySelector('[data-r5a-stages="' + e.field + '"]');
          if (stagesHost) stagesHost.setAttribute('aria-invalid', 'true');
        }
      }
      var li = el('li');
      var link = el('a', '', e.label + '：' + e.message);
      link.href = '#' + fid;
      link.setAttribute('data-r5a-error-link', e.field);
      li.appendChild(link);
      list.appendChild(li);
    });
    summary.hidden = false;
    if (errors[0].def) focusField(form, c, errors[0].def);
    return errors;
  }

  function submitCreateForm(p, form) {
    var errors = validateCreateForm(p, form);
    if (errors.length) return;
    var c = p.config.create;
    if (c && c.container === 'drawer') closeDrawer(null);
    else closeModal(null);
    toast((c && c.submitToast) || '示例反馈：静态演示，不提交真实数据');
  }

  /* ------------------------------------------------------------------------
     Row / action handlers
     ------------------------------------------------------------------------ */
  function entityOf(cfg) {
    return cfg.entity || { name: '记录', labelKey: 'name', codeKey: 'code' };
  }

  /* E7: find an object rowAction definition (confirm/statusOp metadata). */
  function rowActionDef(cfg, key) {
    var list = cfg.rowActions || [];
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      if (a && typeof a === 'object' && (a.key === key || a.action === key)) return a;
    }
    return null;
  }

  function openStatusOpConfirm(p, row, def, trigger) {
    var so = def.statusOp || {};
    var cfgConfirm = def.confirm || {};
    var label = so.label || def.label || '更新';
    openConfirm({
      pageKey: p.config.pageKey,
      kind: 'statusOp',
      rowId: row.id,
      statusOpKey: def.key,
      title: cfgConfirm.title || (label + '（演示）'),
      desc: cfgConfirm.desc || ('将更新本地 DEMO 状态为「' + label + '」（真实规则未采集 UNVERIFIED；不执行真实操作）。'),
      okLabel: cfgConfirm.okLabel || ('确认' + label + '（演示）'),
      okClass: cfgConfirm.okClass || (def.tone === 'danger' ? 'btn btn-danger' : 'btn btn-primary'),
      trigger: trigger
    });
  }

  function openDeleteConfirm(p, row, trigger) {
    var ent = entityOf(p.config);
    var name = row[ent.labelKey];
    var code = ent.codeKey ? row[ent.codeKey] : '';
    var desc = '将删除示例' + ent.name + ' ' + name + (code ? '（' + code + '）' : '') + '。真实删除规则/权限未采集（UNVERIFIED）；确认后仅从本地 DEMO 内存移除，不执行真实删除。';
    openConfirm({
      pageKey: p.config.pageKey,
      kind: 'delete',
      rowId: row.id,
      title: '删除' + ent.name + '（演示）',
      desc: desc,
      okLabel: '确认删除（演示）',
      okClass: 'btn btn-danger',
      trigger: trigger
    });
  }

  function openToggleConfirm(p, row, trigger) {
    var ent = entityOf(p.config);
    var name = row[ent.labelKey];
    var code = ent.codeKey ? row[ent.codeKey] : '';
    var stConf = statusToggleConf(p.config);
    var turningOff = statusToggleIsOn(p.config, row);
    var actionText = turningOff ? '停用' : '启用';
    var targetStatus = turningOff ? (stConf.offLabel || '停用') : (stConf.onLabel || '正常');
    var desc;
    if (stConf.confirmDesc) {
      desc = String(stConf.confirmDesc)
        .replace('{name}', String(name === undefined || name === null ? '-' : name))
        .replace('{code}', String(code || '-'))
        .replace('{target}', String(targetStatus));
    } else {
      desc = '将把示例' + ent.name + ' ' + name + (code ? '（' + code + '）' : '') + '状态切换为「' + targetStatus + '」。真实启停规则/权限未采集（UNVERIFIED）；确认后仅更新本地 DEMO 内存，不执行真实操作。';
    }
    openConfirm({
      pageKey: p.config.pageKey,
      kind: 'toggleStatus',
      rowId: row.id,
      title: actionText + ent.name + '（演示）',
      desc: desc,
      okLabel: '确认' + actionText + '（演示）',
      okClass: turningOff ? 'btn btn-danger' : 'btn btn-primary',
      trigger: trigger
    });
  }

  function handleConfirmOk(trigger) {
    var st = confirmState;
    closeModal(trigger);
    if (!st) return;
    var p = pages[st.pageKey];
    if (!p) return;
    if (st.kind === 'delete') {
      if (p.config.table && p.config.table.mode === 'tree') {
        var treeParentKey = p.config.table.parentKey || 'parentId';
        var removeIds = {};
        removeIds[String(st.rowId)] = true;
        var changed = true;
        while (changed) {
          changed = false;
          p.state.rows.forEach(function (r) {
            var pid = r[treeParentKey];
            if (pid !== null && pid !== undefined && removeIds[String(pid)] && !removeIds[String(r.id)]) {
              removeIds[String(r.id)] = true;
              changed = true;
            }
          });
        }
        p.state.rows = p.state.rows.filter(function (r) { return !removeIds[String(r.id)]; });
      } else {
        p.state.rows = p.state.rows.filter(function (r) { return String(r.id) !== String(st.rowId); });
      }
      renderPage(p);
      toast('示例反馈：已从本地 DEMO 数据移除（不执行真实删除）');
    } else if (st.kind === 'toggleStatus') {
      var tgConf = statusToggleConf(p.config);
      p.state.rows.forEach(function (r) {
        if (String(r.id) !== String(st.rowId)) return;
        var turningOff = statusToggleIsOn(p.config, r);
        r.status = turningOff ? tgConf.offValue : tgConf.onValue;
        r.statusLabel = turningOff ? tgConf.offLabel : tgConf.onLabel;
        if (r.archiveStatus !== undefined) r.archiveStatus = r.status;
        if (r.archiveLabel !== undefined) r.archiveLabel = r.statusLabel;
      });
      renderPage(p);
      toast('示例反馈：已更新本地 DEMO 状态（不执行真实操作）');
    } else if (st.kind === 'configDelete') {
      if (p.config.configDrawer) {
        p.state.configRows = (p.state.configRows || []).filter(function (r) { return String(r.id) !== String(st.rowId); });
        renderConfigTable(p);
        toast('示例反馈：已从本地 DEMO 数据移除（不执行真实删除）');
      }
    } else if (st.kind === 'statusOp') {
      var opDef = rowActionDef(p.config, st.statusOpKey);
      var op = opDef && opDef.statusOp;
      if (!op) {
        var mmDef = moreMenuDef(p.config, st.statusOpKey);
        op = mmDef && mmDef.op;
      }
      if (op) {
        p.state.rows.forEach(function (r) {
          if (String(r.id) !== String(st.rowId)) return;
          r[op.field] = op.to;
          if (op.labelField) r[op.labelField] = op.label;
        });
        renderPage(p);
        toast('示例反馈：已更新本地 DEMO 状态（不执行真实操作）');
      }
    } else if (st.kind === 'moreToast') {
      var mtDef = moreMenuDef(p.config, st.moreKey);
      toast((mtDef && mtDef.demoToast) || '示例反馈：该动作为静态演示（不执行真实操作）');
    } else if (st.kind === 'bulk') {
      // E4: dangerous bulk placeholder — Toast only, DEMO data untouched.
      var bulkDef = null;
      (p.config.bulkActions || []).forEach(function (b) {
        if ((b.key || 'bulk') === st.bulkKey) bulkDef = b;
      });
      toast((bulkDef && bulkDef.demoToast) || '示例反馈：批量操作为静态演示（不执行真实操作）');
    }
  }

  function openNote(p, key, trigger) {
    var note = p.config.notes && p.config.notes[key];
    if (!note) return;
    var modal = document.getElementById(note.id);
    if (!modal) return;
    var title = modal.querySelector('[data-r5a-note-title]');
    if (title) title.textContent = note.title;
    var desc = modal.querySelector('[data-r5a-note-desc]');
    if (desc) desc.textContent = note.desc;
    // Notes launched from inside a detail drawer keep the parent drawer open.
    var inDrawer = !!(trigger && typeof trigger.closest === 'function' && trigger.closest('.drawer.is-open'));
    openModal(note.id, trigger, inDrawer ? { keepDrawer: true } : null);
  }

  function openValueDialog(p, row, trigger) {
    var vd = p.config.valueDialog;
    if (!vd) return;
    var modal = document.getElementById(vd.dialogId);
    if (!modal) return;
    var valNode = modal.querySelector('[data-r5a-value]');
    if (valNode) {
      var raw = row[vd.field];
      valNode.textContent = raw === undefined || raw === null ? '' : String(raw);
    }
    openModal(vd.dialogId, trigger);
  }

  function openDetailDrawer(p, row, trigger) {
    var d = p.config.detail;
    if (!d || !d.drawerId) return;
    var drawer = document.getElementById(d.drawerId);
    if (!drawer) return;
    if (d.tabs) { openTabbedDetailDrawer(p, row, trigger); return; }
    if (d.blocks && d.blocks.length) {
      var bh = drawer.querySelector('[data-r5a-detail-blocks]');
      if (bh) {
        clear(bh);
        appendDetailBlocks(p, bh, d.blocks, row, row);
      }
      openDrawer(d.drawerId, trigger);
      return;
    }
    if (d.groups && d.groups.length) {
      d.groups.forEach(function (group, idx) {
        var key = group.key || ('group-' + (idx + 1));
        var host = drawer.querySelector('[data-r5a-detail-group="' + key + '"] [data-r5a-detail-group-grid]');
        if (host) fillDetailFields(host, group.fields, row, p.config);
      });
    } else {
      var host = drawer.querySelector('[data-r5a-detail-fields]');
      if (!host) return;
      fillDetailFields(host, d.fields || [], row, p.config);
    }
    if (d.timeline) {
      var tlHost = drawer.querySelector('[data-r5a-timeline-host]');
      if (tlHost) {
        clear(tlHost);
        appendDetailTimeline(tlHost, d.timeline, row);
      }
    }
    openDrawer(d.drawerId, trigger);
  }

  function handleRowAction(p, action, rowId, trigger) {
    var row = findRow(p, rowId);
    if (!row) return;
    if (action === 'edit') { openNote(p, 'edit', trigger); return; }
    if (action === 'delete') { openDeleteConfirm(p, row, trigger); return; }
    if (action === 'detail') {
      if (p.config.detail && p.config.detail.container === 'dialog') openDetailDialog(p, row, trigger);
      else if (p.config.detail && (p.config.detail.drawerId || p.config.detail.tabs)) openDetailDrawer(p, row, trigger);
      else if (p.config.notes && p.config.notes.detail) openNote(p, 'detail', trigger);
      return;
    }
    if (action === 'more') { openMoreMenu(p, row, trigger); return; }
    if (action === 'view') { openValueDialog(p, row, trigger); return; }
    if (action === 'toggleStatus') { openToggleConfirm(p, row, trigger); return; }
    if (action === 'addChild') { openCreateModal(p, trigger, { parentRow: row }); return; }
    if (action === 'openCreate') { openCreateModal(p, trigger); return; }
    // E7: status-write confirm action (pause / terminate) — local DEMO state only.
    var sDef = rowActionDef(p.config, action);
    if (sDef && sDef.statusOp) {
      var so = sDef.statusOp;
      if (String(row[so.field]) === String(so.to)) {
        toast('示例反馈：当前已是该状态（DEMO，不执行真实操作）');
        return;
      }
      openStatusOpConfirm(p, row, sDef, trigger);
      return;
    }
    // E2/E6: any configured read-only note action (open / attachment / audit / etc.)
    if (p.config.notes && p.config.notes[action]) {
      openNote(p, action, trigger);
    }
  }

  function openCreateModal(p, trigger, opts) {
    var c = p.config.create;
    if (!c) return;
    var modal = document.getElementById(c.modalId);
    if (!modal) buildCreateModal(p);
    resetCreateForm(p);
    if (opts && opts.parentRow && c.prefill) {
      var form = document.getElementById(c.formId);
      var field = form ? document.getElementById(fieldId(c, c.prefill.parentField)) : null;
      if (field) field.value = String(opts.parentRow.id);
      var hint = form ? form.querySelector('[data-r5a-create-hint]') : null;
      var hintText = form ? form.querySelector('[data-r5a-create-hint-text]') : null;
      if (hint && hintText) {
        var parentLabel = opts.parentRow[c.prefill.nameKey] || opts.parentRow.id;
        hintText.textContent = (c.prefill.hintPrefix || '已预选上级部门：') + parentLabel + '（' + (c.prefill.hintSuffix || '新增子部门；真实行为未采集 UNVERIFIED') + '）';
        hint.hidden = false;
      }
    }
    if (c.container === 'drawer') openDrawer(c.modalId, trigger);
    else openModal(c.modalId, trigger);
  }

  function demoReload(p, trigger) {
    if (p.config.filter) {
      p.config.filter.fields.forEach(function (f) {
        if (f.type === 'daterange') {
          p.state.filters[f.fromName || (f.name + 'From')] = '';
          p.state.filters[f.toName || (f.name + 'To')] = '';
        } else {
          p.state.filters[f.name] = '';
        }
      });
    }
    var view = document.getElementById('view-' + p.config.pageKey);
    var form = view ? view.querySelector('form[data-r5a-filter]') : null;
    if (form) {
      Array.prototype.forEach.call(form.elements, function (field) {
        if (field.name && (field.tagName === 'INPUT' || field.tagName === 'SELECT') && !field.disabled) field.value = '';
      });
    }
    p.state.rows = (p.data.rows || []).map(copyRow);
    if (p.config.demoRowsToggle && p.config.demoReloadResetEmpty) {
      p.state.demoRowsOn = false;
    }
    p.state.page = 1;
    p.state.mode = 'list';
    renderPage(p);
    toast(p.config.demoReloadToast || '示例反馈：已重新载入本地 DEMO 数据（不请求真实接口）');
  }

  function applyFilterForm(p, form) {
    if (!p.config.filter) return;
    p.config.filter.fields.forEach(function (f) {
      if (f.type === 'daterange') {
        var fi = form.querySelector('[data-r5a-date-from]');
        var ti = form.querySelector('[data-r5a-date-to]');
        var fn = f.fromName || (f.name + 'From');
        var tn = f.toName || (f.name + 'To');
        p.state.filters[fn] = fi ? fi.value : '';
        p.state.filters[tn] = ti ? ti.value : '';
        return;
      }
      var input = form.elements[f.name];
      p.state.filters[f.name] = input ? input.value : '';
    });
    p.state.page = 1;
    p.state.mode = 'list';
    renderPage(p);
  }

  function resetFilter(p) {
    if (p.config.filter) {
      p.config.filter.fields.forEach(function (f) {
        if (f.type === 'daterange') {
          p.state.filters[f.fromName || (f.name + 'From')] = '';
          p.state.filters[f.toName || (f.name + 'To')] = '';
        } else {
          p.state.filters[f.name] = '';
        }
      });
      var view = document.getElementById('view-' + p.config.pageKey);
      var form = view ? view.querySelector('form[data-r5a-filter]') : null;
      if (form) {
        Array.prototype.forEach.call(form.elements, function (field) {
          if (field.name && (field.tagName === 'INPUT' || field.tagName === 'SELECT')) field.value = '';
        });
      }
    }
    if (p.state.treeSearch) {
      p.state.treeSearch = '';
      var tsInput = document.querySelector('#view-' + p.config.pageKey + ' [data-r5a-tree-search]');
      if (tsInput) tsInput.value = '';
    }
    if (p.config.leftPanel) {
      p.state.leftNodeId = null;
      var lsInput = document.querySelector('#view-' + p.config.pageKey + ' [data-r5a-left-search]');
      if (lsInput && p.state.leftSearch) {
        p.state.leftSearch = '';
        lsInput.value = '';
      }
    }
    p.state.page = 1;
    p.state.mode = 'list';
    renderPage(p);
  }

  function jumpPage(p, form) {
    var input = form.querySelector('[data-r5a-jump-input]');
    if (!input) return;
    var filtered = getFilteredRows(p);
    var totalPages = Math.max(1, Math.ceil(filtered.length / (p.state.pageSize || 10)));
    var val = parseInt(input.value, 10);
    if (isNaN(val)) val = 1;
    p.state.page = Math.min(totalPages, Math.max(1, val));
    p.state.mode = 'list';
    renderPage(p);
  }

  function formHostPage(node) {
    var form = node && node.closest ? node.closest('form[data-r5a-form]') : null;
    if (!form) return null;
    return pages[form.getAttribute('data-r5a-page-key')] || null;
  }

  function handleAction(action, trigger) {
    if (action === 'confirm-ok') { handleConfirmOk(trigger); return true; }
    if (action === 'add-stage' || action === 'remove-stage') {
      var stageForm = trigger.closest('form[data-r5a-form]');
      var sp = formHostPage(trigger);
      if (!stageForm || !sp || !sp.config.create) return false;
      var stageName = trigger.getAttribute('data-r5a-stages-for');
      if (!stageName) {
        var hostEl = trigger.closest('[data-r5a-stages]');
        stageName = hostEl ? hostEl.getAttribute('data-r5a-stages') : '';
      }
      var stageF = stageField(sp.config, stageName);
      if (!stageF) return false;
      if (action === 'add-stage') {
        addStageRow(stageForm, stageF);
      } else {
        var rowEl = trigger.closest('[data-r5a-stage-row]');
        var stagesHost = stageForm.querySelector('[data-r5a-stages="' + stageName + '"]');
        if (rowEl && rowEl.parentElement === stagesHost) {
          stagesHost.removeChild(rowEl);
          renumberStages(stagesHost, stageF, stageForm);
          updateStageTotal(stageForm, stageF);
        }
      }
      return true;
    }
    var p = hostPage(trigger) || formHostPage(trigger);
    if (!p) return false;

    if (action === 'upload-attachment') {
      if (p.config.notes && p.config.notes.upload) openNote(p, 'upload', trigger);
      return true;
    }
    if (action === 'parse-tax') {
      var tp = p.config.topPanel || {};
      var dateId = tp.dateId || ((tp.id || 'parse') + '-date');
      var dateEl = document.getElementById(dateId);
      var dateVal = dateEl ? String(dateEl.value || '').trim() : '';
      if (!dateVal) {
        toast('请先选择业务日期（DEMO）');
        return true;
      }
      if (tp.modalId) openNote(p, 'parse', trigger);
      return true;
    }

    if (action === 'open-create') { openCreateModal(p, trigger); return true; }
    if (p.config.headerActions && p.config.headerActions.length) {
      for (var hi = 0; hi < p.config.headerActions.length; hi++) {
        var ha = p.config.headerActions[hi];
        if (ha.key === action) {
          if (ha.action === 'demo-reload') { demoReload(p, trigger); return true; }
          if (ha.action === 'open-create') { openCreateModal(p, trigger); return true; }
        }
      }
    }
    if (action === 'append-sample-line') {
      handleAppendSampleLine(p, trigger);
      return true;
    }
    if (p.config.configDrawer && p.config.configDrawer.form && action === (p.config.configDrawer.form.submitAction || 'add-dimension')) {
      submitConfigForm(p, trigger);
      return true;
    }
    if (action === 'open-dimension') { openConfigDrawer(p, trigger); return true; }
    if (action === 'clear-local-filter') { resetFilter(p); return true; }
    if (p.config.primaryAction && action === p.config.primaryAction.key) {
      if (p.config.primaryAction.note) openNote(p, p.config.primaryAction.note, trigger);
      return true;
    }
    // E6: generic read-only note action (drawer/tab buttons, noteLink etc.)
    if (p.config.notes && p.config.notes[action]) {
      openNote(p, action, trigger);
      return true;
    }
    // E4: bulk dangerous actions (confirm → Toast only, DEMO data unchanged)
    if (p.config.bulkActions && p.config.bulkActions.length) {
      for (var bi = 0; bi < p.config.bulkActions.length; bi++) {
        var ba = p.config.bulkActions[bi];
        var baAction = ba.action || ('clear-' + p.config.pageKey);
        if (action === baAction) {
          var bc = ba.confirm || {};
          openConfirm({
            pageKey: p.config.pageKey,
            kind: 'bulk',
            rowId: 'bulk-' + (ba.key || 'action'),
            bulkKey: ba.key || 'bulk',
            title: bc.title || '批量操作（演示）',
            desc: bc.desc || '该操作为静态演示。',
            okLabel: bc.okLabel || '确认（演示）',
            okClass: 'btn btn-danger',
            trigger: trigger
          });
          return true;
        }
      }
    }
    // E7: DEMO rows toggle (empty state ↔ 12 neutral DEMO rows, local only)
    if (action === 'toggle-demo-rows') {
      if (p.config.demoRowsToggle) {
        p.state.demoRowsOn = !p.state.demoRowsOn;
        p.state.page = 1;
        p.state.mode = 'list';
        renderPage(p);
      }
      return true;
    }
    // E5: narrow-screen left panel toggle
    if (action === 'toggle-left-panel' || action === 'close-left-panel') {
      var layoutEl = document.querySelector('#view-' + p.config.pageKey + ' [data-r5a-left-layout]');
      if (layoutEl) {
        var opening = action === 'toggle-left-panel' ? !layoutEl.classList.contains('is-left-open') : false;
        layoutEl.classList.toggle('is-left-open', opening);
        var tb = layoutEl.querySelector('[data-r5a-action="toggle-left-panel"]');
        if (tb) tb.setAttribute('aria-expanded', opening ? 'true' : 'false');
        if (action === 'close-left-panel' && tb) tb.focus();
      }
      return true;
    }
    if (action === 'query') return false;
    if (action === 'reset') { resetFilter(p); return true; }
    if (action === 'state-loading') { p.state.mode = 'loading'; renderPage(p); return true; }
    if (action === 'state-empty') { p.state.mode = 'empty'; renderPage(p); return true; }
    if (action === 'state-error') { p.state.mode = 'error'; renderPage(p); return true; }
    if (action === 'state-list') { p.state.mode = 'list'; renderPage(p); return true; }
    if (action === 'retry' || action === 'demo-retry') {
      p.state.mode = 'list';
      renderPage(p);
      toast('示例反馈：已恢复本地 DEMO 数据（不请求真实接口）');
      return true;
    }
    return false;
  }

  /* ------------------------------------------------------------------------
     Event delegation
     ------------------------------------------------------------------------ */
  function onDocumentClick(event) {
    var t = event.target;
    if (!t) return;
    if (t.nodeType !== 1) t = t.parentElement;
    if (!t || typeof t.closest !== 'function') return;

    // close the more menu when clicking outside of it
    if (shared && !shared.moreMenu.hidden) {
      if (!t.closest('#r5a-more-menu') && !t.closest('[data-r5a-row-action="more"]')) {
        closeMoreMenu(false);
      }
    }

    // error summary links focus the invalid field
    var errLink = t.closest('[data-r5a-error-link]');
    if (errLink) {
      event.preventDefault();
      var formEl = errLink.closest('form[data-r5a-form]');
      var name = errLink.getAttribute('data-r5a-error-link');
      if (formEl) {
        var p0 = pages[formEl.getAttribute('data-r5a-page-key')] || null;
        if (p0 && p0.config.create) {
          var fields = createFields(p0.config);
          for (var i = 0; i < fields.length; i++) {
            if (fields[i].name === name) { focusField(formEl, p0.config.create, fields[i]); break; }
          }
        }
      } else {
        var cfgFormEl = errLink.closest('form[data-r5a-config-form]');
        var cfgP0 = cfgFormEl ? (pages[cfgFormEl.getAttribute('data-r5a-config-form')] || null) : null;
        if (cfgFormEl && cfgP0 && cfgP0.config.configDrawer) {
          var cfgFields = cfgP0.config.configDrawer.form.fields || [];
          var pseudoCfg = configPseudoCreate(cfgP0.config.configDrawer);
          for (var ci = 0; ci < cfgFields.length; ci++) {
            if (cfgFields[ci].name === name) { focusField(cfgFormEl, pseudoCfg, cfgFields[ci]); break; }
          }
        }
      }
      return;
    }

    // tree toolbar actions
    var treeAction = t.closest('[data-r5a-tree-action]');
    if (treeAction) {
      event.preventDefault();
      var wrap = treeAction.closest('[data-r5a-field]');
      if (!wrap) return;
      var act = treeAction.getAttribute('data-r5a-tree-action');
      Array.prototype.forEach.call(wrap.querySelectorAll('[data-r5a-tree-check]'), function (cb) {
        cb.checked = act === 'check-all';
      });
      updateTreeCount(wrap);
      return;
    }

    // tree expand / collapse toggle
    var treeToggle = t.closest('[data-r5a-tree-toggle]');
    if (treeToggle) {
      event.preventDefault();
      var li = treeToggle.closest('.r5a-tree-item');
      if (!li) return;
      var collapsed = !li.classList.contains('is-collapsed');
      li.classList.toggle('is-collapsed', collapsed);
      li.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      treeToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      treeToggle.textContent = collapsed ? '▸' : '▾';
      var children = li.querySelector(':scope > .r5a-tree-children');
      if (children) children.hidden = collapsed;
      return;
    }

    // more menu items
    var moreItem = t.closest('[data-r5a-more-action]');
    if (moreItem && shared && !shared.moreMenu.hidden) {
      event.preventDefault();
      var mk = shared.moreMenu.getAttribute('data-r5a-more-menu');
      var mp = pages[mk];
      var mRowId = moreItem.getAttribute('data-row-id');
      var mAct = moreItem.getAttribute('data-r5a-more-action');
      var mTrigger = moreState.trigger;
      closeMoreMenu(false);
      if (mp) {
        var mRow = findRow(mp, mRowId);
        if (mRow) {
          if (mAct === 'toggleStatus') openToggleConfirm(mp, mRow, mTrigger);
          else if (mAct === 'delete') openDeleteConfirm(mp, mRow, mTrigger);
          else {
            var mDef = moreMenuDef(mp.config, mAct);
            if (mDef) handleMoreMenuAction(mp, mRow, mDef, mTrigger);
          }
        }
      }
      return;
    }

    // E5: left tree panel — caret toggle, node select, expand/collapse, search btn
    var leftNode = t.closest('[data-r5a-left-node]');
    if (leftNode) {
      var lnPage = hostPage(leftNode);
      if (lnPage) {
        event.preventDefault();
        var lToggle = t.closest('[data-r5a-left-toggle]');
        if (lToggle) {
          var lTid = lToggle.getAttribute('data-r5a-left-toggle');
          lnPage.state.leftCollapsed[lTid] = !lnPage.state.leftCollapsed[lTid];
          renderLeftPanel(lnPage);
          var lRefocus = document.querySelector('#view-' + lnPage.config.pageKey + ' [data-r5a-left-toggle="' + lTid + '"]');
          if (lRefocus && lRefocus.closest('[data-r5a-left-node]')) lRefocus.closest('[data-r5a-left-node]').focus();
          return;
        }
        var lNid = leftNode.getAttribute('data-r5a-left-node');
        if (lNid === '') lnPage.state.leftNodeId = null;
        else lnPage.state.leftNodeId = (String(lnPage.state.leftNodeId) === String(lNid)) ? null : lNid;
        lnPage.state.page = 1;
        lnPage.state.mode = 'list';
        renderPage(lnPage);
        return;
      }
    }
    var leftExp = t.closest('[data-r5a-left-expand-all]');
    if (leftExp) {
      var lePage = hostPage(leftExp);
      if (lePage && lePage.config.leftPanel) {
        event.preventDefault();
        lePage.state.leftCollapsed = {};
        renderLeftPanel(lePage);
        return;
      }
    }
    var leftCol = t.closest('[data-r5a-left-collapse-all]');
    if (leftCol) {
      var lcPage = hostPage(leftCol);
      if (lcPage && lcPage.config.leftPanel) {
        event.preventDefault();
        var lpParent = (lcPage.config.table && lcPage.config.table.parentKey) || 'parentId';
        var lpParents = {};
        lcPage.state.rows.forEach(function (r) {
          var pid = r[lpParent];
          if (pid !== null && pid !== undefined && pid !== '') lpParents[String(pid)] = true;
        });
        lcPage.state.leftCollapsed = lpParents;
        renderLeftPanel(lcPage);
        return;
      }
    }
    var leftSearchBtn = t.closest('[data-r5a-left-search-btn]');
    if (leftSearchBtn) {
      var lsPage = hostPage(leftSearchBtn);
      if (lsPage && lsPage.config.leftPanel) {
        event.preventDefault();
        var lsInput = document.getElementById('left-search-' + lsPage.config.pageKey);
        lsPage.state.leftSearch = lsInput ? lsInput.value : '';
        renderLeftPanel(lsPage);
        return;
      }
    }

    // E6: tree row caret toggle
    var rowToggle = t.closest('[data-r5a-row-toggle]');
    if (rowToggle) {
      var tpPage = hostPage(rowToggle);
      if (tpPage) {
        event.preventDefault();
        var toggleId = rowToggle.getAttribute('data-r5a-row-toggle');
        tpPage.state.collapsed[toggleId] = !tpPage.state.collapsed[toggleId];
        renderPage(tpPage);
        var refocus = document.querySelector('[data-r5a-row-toggle="' + toggleId + '"]');
        if (refocus) refocus.focus();
        return;
      }
    }

    // E6: expand all / collapse all
    var expandBtn = t.closest('[data-r5a-row-expand-all]');
    if (expandBtn) {
      var eaPage = hostPage(expandBtn);
      if (eaPage && eaPage.config.table && eaPage.config.table.mode === 'tree') {
        event.preventDefault();
        var mode = expandBtn.getAttribute('data-r5a-row-expand-all');
        if (mode === 'collapse') {
          var parentKey = eaPage.config.table.parentKey || 'parentId';
          var parents = {};
          eaPage.state.rows.forEach(function (r) {
            var pid = r[parentKey];
            if (pid !== null && pid !== undefined && pid !== '') parents[String(pid)] = true;
          });
          eaPage.state.collapsed = parents;
        } else {
          eaPage.state.collapsed = {};
        }
        renderPage(eaPage);
        return;
      }
    }

    // E2: multi-tab detail drawer tab switch
    var tabBtn = t.closest('[data-r5a-tab]');
    if (tabBtn) {
      var tabPage = hostPage(tabBtn);
      if (tabPage && tabPage.config.detail && tabPage.config.detail.tabs) {
        event.preventDefault();
        activateDetailTab(tabPage, tabBtn.getAttribute('data-r5a-tab'), true);
        return;
      }
    }

    // Batch 5A E4: lineItems add / pick / remove (inside create form)
    var lineAdd = t.closest('[data-r5a-line-add]');
    if (lineAdd) {
      event.preventDefault();
      var laForm = lineAdd.closest('form[data-r5a-form]');
      var laPage = laForm ? formHostPage(lineAdd) : null;
      if (laForm && laPage && laPage.config.create) {
        var laName = lineAdd.getAttribute('data-r5a-line-field');
        var laField = lineFieldConfig(laPage.config, laName);
        if (laField) {
          var laAppended = false;
          if (lineAdd.hasAttribute('data-r5a-line-pick') || laField.pickAction) {
            openNote(laPage, (laField.pickAction && laField.pickAction.note) || 'pick', lineAdd);
          } else {
            var laDefaults = laField.newRowDefaults ? Object.assign({}, laField.newRowDefaults) : {};
            laAppended = appendLineItemRow(laPage, laForm, laField, laDefaults);
            if (laAppended) refreshLineItems(laPage, laForm, laField);
          }
          if (laAppended) {
            var laRows = laForm.querySelectorAll('[data-r5a-line-items="' + laName + '"] [data-r5a-line-row]');
            if (laRows.length) {
              var lastCtrl = laRows[laRows.length - 1].querySelector('[data-r5a-line-col]');
              if (lastCtrl && lastCtrl.focus) lastCtrl.focus();
            }
          }
        }
      }
      return;
    }
    var lineRemove = t.closest('[data-r5a-line-remove]');
    if (lineRemove) {
      event.preventDefault();
      var lrForm = lineRemove.closest('form[data-r5a-form]');
      var lrPage = lrForm ? formHostPage(lineRemove) : null;
      var lrField = lrPage && lrPage.config.create ? lineFieldConfig(lrPage.config, lineRemove.getAttribute('data-r5a-line-field')) : null;
      var lrTr = lineRemove.closest('[data-r5a-line-row]');
      if (lrForm && lrField && lrTr) {
        var lrTbody = lrTr.parentElement;
        var lrCount = lrTbody ? lrTbody.querySelectorAll('[data-r5a-line-row]').length : 0;
        if (lrField.minRows && lrCount <= lrField.minRows) {
          toast('示例：至少保留 ' + lrField.minRows + ' 行（DEMO）');
          return;
        }
        if (lrTbody) lrTbody.removeChild(lrTr);
        refreshLineItems(lrPage, lrForm, lrField);
      }
      return;
    }

    // E5: config drawer row actions (edit backfill / local delete)
    var cfgRowAct = t.closest('[data-r5a-config-drawer] [data-r5a-row-action]');
    if (cfgRowAct) {
      var cfgDrawerEl = cfgRowAct.closest('[data-r5a-config-drawer]');
      var cfgPg = pages[cfgDrawerEl.getAttribute('data-r5a-config-drawer')] || hostPage(cfgDrawerEl);
      if (cfgPg && cfgPg.config.configDrawer) {
        event.preventDefault();
        handleConfigRowAction(cfgPg, cfgRowAct.getAttribute('data-r5a-row-action'), cfgRowAct.getAttribute('data-row-id'), cfgRowAct);
        return;
      }
    }

    // row actions (edit/delete/detail/more/view/testNumber/dictType/noticeTitle)
    var rowAct = t.closest('[data-r5a-row-action]');
    if (rowAct) {
      var rp = hostPage(rowAct);
      if (rp) {
        event.preventDefault();
        handleRowAction(rp, rowAct.getAttribute('data-r5a-row-action'), rowAct.getAttribute('data-row-id'), rowAct);
        return;
      }
    }

    // pagination page buttons
    var pageBtn = t.closest('button[data-r5a-page]');
    if (pageBtn && !pageBtn.disabled) {
      var pp = hostPage(pageBtn);
      if (pp && pp.config.pagination) {
        event.preventDefault();
        var filtered = getFilteredRows(pp);
        var totalPages = Math.max(1, Math.ceil(filtered.length / (pp.state.pageSize || 10)));
        var value = pageBtn.getAttribute('data-r5a-page');
        if (value === 'prev') pp.state.page = Math.max(1, pp.state.page - 1);
        else if (value === 'next') pp.state.page = Math.min(totalPages, pp.state.page + 1);
        else pp.state.page = Math.min(totalPages, Math.max(1, parseInt(value, 10) || 1));
        pp.state.mode = 'list';
        renderPage(pp);
        return;
      }
    }

    // generic page-level actions
    var actionEl = t.closest('[data-r5a-action]');
    if (actionEl) {
      if (handleAction(actionEl.getAttribute('data-r5a-action'), actionEl)) {
        event.preventDefault();
      }
    }
  }

  function onDocumentSubmit(event) {
    var form = event.target;
    if (!form || form.tagName !== 'FORM') return;
    if (form.hasAttribute('data-r5a-filter')) {
      event.preventDefault();
      var fp = hostPage(form);
      if (fp) applyFilterForm(fp, form);
      return;
    }
    if (form.hasAttribute('data-r5a-jump-form')) {
      event.preventDefault();
      var jp = hostPage(form);
      if (jp) jumpPage(jp, form);
      return;
    }
    if (form.hasAttribute('data-r5a-config-form')) {
      event.preventDefault();
      var cfgp = pages[form.getAttribute('data-r5a-config-form')] || null;
      if (cfgp && cfgp.config.configDrawer) submitConfigForm(cfgp, form);
      return;
    }
    if (form.hasAttribute('data-r5a-form')) {
      event.preventDefault();
      var cp = pages[form.getAttribute('data-r5a-page-key')] || null;
      if (cp && cp.config.create) submitCreateForm(cp, form);
    }
  }

  function onChange(event) {
    var t = event.target;
    if (!t || t.nodeType !== 1) return;
    if (t.matches && t.matches('[data-r5a-line-col]')) {
      var lcForm = t.closest('form[data-r5a-form]');
      var lcPage = lcForm ? formHostPage(t) : null;
      var lcTable = t.closest('[data-r5a-line-items]');
      var lcField = lcTable && lcPage && lcPage.config.create ? lineFieldConfig(lcPage.config, lcTable.getAttribute('data-r5a-line-items')) : null;
      if (lcForm && lcPage && lcField) {
        t.removeAttribute('aria-invalid');
        refreshLineItems(lcPage, lcForm, lcField);
      }
      return;
    }
    if (t.matches && t.matches('[data-r5a-switch-input]')) {
      t.setAttribute('aria-checked', t.checked ? 'true' : 'false');
      var swWrap = t.closest('[data-r5a-field]');
      var swTxt = swWrap ? swWrap.querySelector('[data-r5a-switch-text]') : null;
      if (swTxt) {
        var swPage = formHostPage(t);
        var swField = null;
        if (swPage && swPage.config.create) {
          createFields(swPage.config).forEach(function (f) { if (f.name === t.name) swField = f; });
        }
        var swLabs = (swField && swField.labels) || { off: '关', on: '开' };
        swTxt.textContent = t.checked ? swLabs.on : swLabs.off;
      }
      return;
    }
    if (t.matches && t.matches('[data-r5a-page-size]')) {
      var p = hostPage(t);
      if (p) {
        p.state.pageSize = Number(t.value) || 10;
        p.state.page = 1;
        p.state.mode = 'list';
        renderPage(p);
      }
      return;
    }
    if (t.matches && t.matches('[data-r5a-tree-check]')) {
      var wrap = t.closest('[data-r5a-field]');
      if (!wrap) return;
      var li = t.closest('.r5a-tree-item');
      if (li) {
        Array.prototype.forEach.call(li.querySelectorAll('[data-r5a-tree-check]'), function (cb) {
          if (cb !== t) cb.checked = t.checked;
        });
      }
      updateTreeCount(wrap);
    }
    var syncForm = t.closest && t.closest('form[data-r5a-form]');
    if (syncForm) {
      var syncPage = formHostPage(t);
      if (syncPage && syncPage.config.create) syncCreateForm(syncPage, syncForm);
    }
  }

  function onInput(event) {
    var t = event.target;
    if (!t || t.nodeType !== 1) return;
    if (t.matches && t.matches('[data-r5a-line-col]')) {
      var liForm = t.closest('form[data-r5a-form]');
      var liPage = liForm ? formHostPage(t) : null;
      var liTable = t.closest('[data-r5a-line-items]');
      var liField = liTable && liPage && liPage.config.create ? lineFieldConfig(liPage.config, liTable.getAttribute('data-r5a-line-items')) : null;
      if (liForm && liPage && liField) {
        t.removeAttribute('aria-invalid');
        refreshLineItems(liPage, liForm, liField);
      }
      return;
    }
    if (t.matches && t.matches('[data-r5a-tree-search]')) {
      var tsPage = hostPage(t);
      if (tsPage) {
        tsPage.state.treeSearch = t.value;
        tsPage.state.mode = 'list';
        tsPage.state.page = 1;
        renderPage(tsPage);
      }
      return;
    }
    if (t.matches && t.matches('[data-r5a-left-search]')) {
      var lsP = hostPage(t);
      if (lsP) {
        lsP.state.leftSearch = t.value;
        renderLeftPanel(lsP);
      }
      return;
    }
    if (t.matches && t.matches('[data-r5a-score-input]')) {
      var scForm = t.closest('form[data-r5a-form]');
      var scPage = scForm ? formHostPage(t) : null;
      var scTable = t.closest('[data-r5a-score-table]');
      t.removeAttribute('aria-invalid');
      if (scForm && scPage && scPage.config.create && scTable) {
        var scField = scoreFieldConfig(scPage.config, scTable.getAttribute('data-r5a-score-table'));
        if (scField) recalcScoreTable(scPage, scForm, scField);
        syncCreateForm(scPage, scForm);
      }
      return;
    }
    if (t.hasAttribute && t.hasAttribute('maxlength') && (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT')) {
      var wrap = t.closest('[data-r5a-field]');
      var counter = wrap ? wrap.querySelector('[data-r5a-counter]') : null;
      if (counter) counter.textContent = t.value.length + ' / ' + t.getAttribute('maxlength');
    }
    // E4: stage ratio live total
    if (t.getAttribute && t.getAttribute('data-r5a-stage-field') === 'ratio') {
      var form = t.closest('form[data-r5a-form]');
      var host = t.closest('[data-r5a-stages]');
      var sp = form ? formHostPage(t) : null;
      if (form && host && sp && sp.config.create) {
        var f = stageField(sp.config, host.getAttribute('data-r5a-stages'));
        if (f) updateStageTotal(form, f);
      }
    }
    var inSyncForm = t.closest && t.closest('form[data-r5a-form]');
    if (inSyncForm) {
      var inSyncPage = formHostPage(t);
      if (inSyncPage && inSyncPage.config.create) syncCreateForm(inSyncPage, inSyncForm);
    }
  }

  function onKeydown(event) {
    var tabKeyTarget = event.target && event.target.closest ? event.target.closest('[data-r5a-tab]') : null;
    if (tabKeyTarget && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].indexOf(event.key) !== -1) {
      var tkPage = hostPage(tabKeyTarget);
      if (tkPage && tkPage.config.detail && tkPage.config.detail.tabs) {
        var tkDrawer = document.getElementById(tkPage.config.detail.drawerId);
        var tkTabs = tkDrawer ? Array.prototype.slice.call(tkDrawer.querySelectorAll('[data-r5a-tab]')) : [];
        var tkIdx = tkTabs.indexOf(tabKeyTarget);
        if (tkIdx !== -1) {
          event.preventDefault();
          var tkNext = tkIdx;
          if (event.key === 'ArrowLeft') tkNext = (tkIdx - 1 + tkTabs.length) % tkTabs.length;
          else if (event.key === 'ArrowRight') tkNext = (tkIdx + 1) % tkTabs.length;
          else if (event.key === 'Home') tkNext = 0;
          else if (event.key === 'End') tkNext = tkTabs.length - 1;
          activateDetailTab(tkPage, tkTabs[tkNext].getAttribute('data-r5a-tab'), true);
        }
      }
      return;
    }
    var leftTarget = event.target && event.target.closest ? event.target.closest('[data-r5a-left-node]') : null;
    if (leftTarget && event.key !== 'Escape' && event.key !== 'Esc') {
      var lkPage = hostPage(leftTarget);
      if (lkPage) {
        var lNodes = Array.prototype.slice.call(document.querySelectorAll('#view-' + lkPage.config.pageKey + ' [data-r5a-left-node]'));
        var lIdx = lNodes.indexOf(leftTarget);
        var lNid = leftTarget.getAttribute('data-r5a-left-node');
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          var lNext = event.key === 'ArrowDown' ? Math.min(lNodes.length - 1, lIdx + 1) : Math.max(0, lIdx - 1);
          if (lNodes[lNext]) lNodes[lNext].focus();
          return;
        }
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          if (leftTarget.hasAttribute('aria-expanded')) {
            lkPage.state.leftCollapsed[String(lNid)] = event.key === 'ArrowLeft';
            renderLeftPanel(lkPage);
            var lAgain = document.querySelector('#view-' + lkPage.config.pageKey + ' [data-r5a-left-node="' + lNid + '"]');
            if (lAgain) lAgain.focus();
          }
          return;
        }
      }
    }
    if (event.key !== 'Escape' && event.key !== 'Esc') {
      // Arrow navigation inside the more menu
      if (shared && !shared.moreMenu.hidden) {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          var items = Array.prototype.slice.call(shared.moreMenu.querySelectorAll('[data-r5a-more-action]'));
          if (items.length) {
            event.preventDefault();
            var idx = items.indexOf(document.activeElement);
            var next = event.key === 'ArrowDown' ? (idx + 1) % items.length : (idx - 1 + items.length) % items.length;
            items[next].focus();
          }
        }
      }
      return;
    }
    if (!shared || shared.moreMenu.hidden) return;
    if (document.querySelector('.modal.is-open') || document.querySelector('.drawer.is-open')) return;
    event.preventDefault();
    closeMoreMenu(true);
  }

  function bindEvents() {
    if (errorLinkHandlerBound) return;
    errorLinkHandlerBound = true;
    document.addEventListener('click', onDocumentClick);
    document.addEventListener('submit', onDocumentSubmit);
    document.addEventListener('change', onChange);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', onKeydown);
  }

  bindEvents();

  global.SRM_R5ListEngine = {
    register: register,
    has: has,
    mount: mount,
    getConfig: getConfig
  };
})(window);
