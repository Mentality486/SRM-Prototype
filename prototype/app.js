/* ==========================================================================
   MING SRM · Local static prototype interactions (Phase 1 · 3B)
   --------------------------------------------------------------------------
   Wires the data-* hooks in prototype/index.html:
     - desktop sidebar collapse / mobile drawer (backdrop, close button, Esc)
     - design-foundation view <-> generic UNVERIFIED placeholder view
     - Wave 2 DEMO dashboard rendered from window.SRM_DEMO_DATA
     - demo modal (focus management, focus trap, scroll lock)
     - right-side drawer (open/close, focus trap, shared scroll lock)
     - dropdown menu (click/keyboard, outside/Esc close, selection label)
     - demo form validation (required/format, error/success, reset)
     - loading / no-result demo actions
     - demo toast (auto-hide, hidden while mobile drawer is open)
   Offline only: no network, storage, cookies, tokens or real data writes.
   ========================================================================== */
(function () {
  'use strict';

  var shell = document.getElementById('app-shell');
  var sidebar = document.getElementById('sidebar');
  var backdrop = document.getElementById('sidebar-backdrop');
  var toast = document.getElementById('toast');
  var sidebarToggle = document.querySelector('[data-action="toggle-sidebar"]');
  var mobileQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(max-width: 1080px)')
    : { matches: false };

  var toastTimer = null;
  var modalOpeners = typeof WeakMap === 'function' ? new WeakMap() : null;
  var fallbackModalOpener = null;
  var drawerOpeners = typeof WeakMap === 'function' ? new WeakMap() : null;
  var fallbackDrawerOpener = null;
  var formBaseDescribedBy = typeof WeakMap === 'function' ? new WeakMap() : null;

  var DEMO_FORM_FIELDS = ['demoName', 'demoType', 'demoCode', 'demoNote'];
  var DEMO_FORM_MESSAGES = {
    demoName: {
      error: '请输入示例名称（示例错误提示）',
      success: '示例名称已填写（示例成功提示）'
    },
    demoType: {
      error: '请选择示例类型（示例错误提示）',
      success: '示例类型已选择（示例成功提示）'
    },
    demoCode: {
      error: '示例编码格式不正确：需为 3–20 位字母、数字或连字符（示例提示）',
      success: '示例编码格式正确（示例成功提示）'
    },
    demoNote: {
      success: '补充说明已填写（示例成功提示）'
    }
  };
  var DEMO_FORM_FEEDBACK_IDS = {
    demoName: { error: 'demo-form-name-error', success: 'demo-form-name-success' },
    demoType: { error: 'demo-form-type-error', success: 'demo-form-type-success' },
    demoCode: { error: 'demo-form-code-error', success: 'demo-form-code-success' },
    demoNote: { success: 'demo-form-note-success' }
  };
  var DEMO_FORM_LABELS = {
    demoName: '示例名称',
    demoType: '示例类型',
    demoCode: '示例编码',
    demoNote: '补充说明'
  };
  var componentListState = {
    keyword: '',
    type: '',
    sortField: '',
    sortDir: 'none',
    page: 1,
    pageSize: 0
  };

  function isMobile() {
    return !!(mobileQuery && mobileQuery.matches);
  }

  function isConnected(el) {
    if (!el) return false;
    return typeof document.contains === 'function'
      ? document.contains(el)
      : !!(el.ownerDocument && el.ownerDocument.documentElement.contains(el));
  }

  function isFocusable(el) {
    if (!el || el.hidden || el.disabled) return false;
    if (el.getAttribute('aria-hidden') === 'true') return false;
    var style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    return el.getClientRects().length > 0;
  }

  function getFocusable(container) {
    if (!container) return [];
    var selector = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled]):not([type="hidden"])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])'
    ].join(',');
    return Array.prototype.filter.call(container.querySelectorAll(selector), function (el) {
      return el.tabIndex !== -1 && isFocusable(el);
    });
  }

  /* ------------------------------------------------------------------------
     Sidebar · desktop collapse rail + <=1080px mobile drawer
     ------------------------------------------------------------------------ */
  function syncScrollLock() {
    if (!document.body) return;
    var modalOpen = !!document.querySelector('.modal.is-open');
    var sideDrawerOpen = !!document.querySelector('.drawer.is-open');
    var mobileSidebarOpen = isMobile() && !!shell && shell.classList.contains('is-sidebar-open');
    document.body.classList.toggle('is-scroll-locked', modalOpen || sideDrawerOpen || mobileSidebarOpen);
  }

  function syncSidebarA11y() {
    var mobile = isMobile();
    var drawerOpen = !!shell && shell.classList.contains('is-sidebar-open');
    var collapsed = !!shell && shell.classList.contains('is-collapsed');

    if (sidebar) {
      var hideFromInteraction = mobile && !drawerOpen;
      if ('inert' in sidebar) {
        sidebar.inert = hideFromInteraction;
      }
    }

    if (backdrop) {
      backdrop.setAttribute('aria-hidden', 'true');
    }

    if (sidebarToggle) {
      var expanded = mobile ? drawerOpen : !collapsed;
      sidebarToggle.setAttribute('aria-expanded', String(expanded));
      sidebarToggle.setAttribute('aria-label', expanded ? '收起侧边导航' : '展开侧边导航');
    }

    syncScrollLock();
  }

  function openMobileDrawer() {
    if (!shell) return;
    // Mutual exclusion: close other overlays before opening the mobile sidebar.
    getOpenDrawers().forEach(function (drawer) {
      closeDrawer(null, { restoreFocus: false });
    });
    if (document.querySelector('.modal.is-open')) {
      closeModal(null, { restoreFocus: false });
    }
    // The toast layer sits above the drawer; hide it so it never covers the
    // drawer footer/status card on narrow screens.
    hideToast();
    shell.classList.remove('is-collapsed');
    shell.classList.add('is-sidebar-open');
    syncSidebarA11y();

    var focusTarget = sidebar
      ? (sidebar.querySelector('[data-action="close-sidebar"]') || sidebar.querySelector('[data-nav]'))
      : null;
    if (focusTarget) focusTarget.focus();
  }

  function closeSidebar(options) {
    if (!shell) return;
    var wasOpen = shell.classList.contains('is-sidebar-open');
    if (!wasOpen) {
      syncSidebarA11y();
      return;
    }

    shell.classList.remove('is-sidebar-open');

    var restoreFocus = !options || options.restoreFocus !== false;
    if (restoreFocus && isMobile() && sidebarToggle) {
      // Move focus out before the sidebar becomes inert.
      sidebarToggle.focus();
    }
    syncSidebarA11y();
  }

  function toggleSidebar() {
    if (!shell) return;
    if (isMobile()) {
      if (shell.classList.contains('is-sidebar-open')) {
        closeSidebar();
      } else {
        openMobileDrawer();
      }
      return;
    }
    shell.classList.remove('is-sidebar-open');
    shell.classList.toggle('is-collapsed');
    syncSidebarA11y();
  }

  function handleViewportChange() {
    if (!shell) return;
    var active = document.activeElement;
    var focusInSidebar = !!(sidebar && active && sidebar.contains(active));
    shell.classList.remove('is-sidebar-open');
    if (focusInSidebar && isMobile() && sidebarToggle) {
      sidebarToggle.focus();
    }
    syncSidebarA11y();
  }

  /* ------------------------------------------------------------------------
     Modal · open / close, focus management, focus trap, scroll lock
     ------------------------------------------------------------------------ */
  function syncModalTriggerState(modal) {
    if (!modal) return;
    var modalId = modal.id;
    var isOpen = modal.classList.contains('is-open');
    document.querySelectorAll('[data-action="open-modal"]').forEach(function (btn) {
      var targetId = btn.dataset.modalTarget || 'demo-modal';
      if (targetId === modalId) {
        btn.setAttribute('aria-expanded', String(isOpen));
      }
    });
  }

  function openModal(targetId, trigger) {
    var target = document.getElementById(targetId || 'demo-modal');
    if (!target || !target.classList.contains('modal')) return;

    if (!target.classList.contains('is-open')) {
      // Mutual exclusion: close the right-side drawer before opening the modal.
      getOpenDrawers().forEach(function (drawer) {
        closeDrawer(null, { restoreFocus: false });
      });
      var opener = trigger || document.activeElement;
      if (modalOpeners && opener && opener !== document.body) {
        modalOpeners.set(target, opener);
      } else if (!modalOpeners && opener && opener !== document.body) {
        fallbackModalOpener = opener;
      }

      target.hidden = false;
      target.dataset.open = 'true';
      target.classList.add('is-open');
      syncModalTriggerState(target);
      syncScrollLock();
    }

    var focusables = getFocusable(target);
    var focusTarget = target.querySelector('[data-autofocus]') || focusables[0];
    if (!focusTarget) {
      var dialog = target.querySelector('.modal-dialog') || target;
      if (!dialog.hasAttribute('tabindex')) dialog.setAttribute('tabindex', '-1');
      focusTarget = dialog;
    }
    focusTarget.focus();
  }

  function closeModal(trigger, options) {
    var openModals = document.querySelectorAll('.modal.is-open');
    if (!openModals.length) return;

    var target = openModals[openModals.length - 1];
    var opener = modalOpeners ? modalOpeners.get(target) : fallbackModalOpener;
    if (modalOpeners) {
      modalOpeners.delete(target);
    } else {
      fallbackModalOpener = null;
    }

    target.classList.remove('is-open');
    target.dataset.open = 'false';
    target.hidden = true;
    syncModalTriggerState(target);

    var restoreFocus = !options || options.restoreFocus !== false;
    if (restoreFocus && opener && typeof opener.focus === 'function' && isConnected(opener)) {
      opener.focus();
    }

    syncScrollLock();

    var message = trigger && trigger.dataset ? trigger.dataset.toastMessage : '';
    if (message) showToast(message);
  }

  function trapModalFocus(event) {
    var modal = document.querySelector('.modal.is-open');
    if (!modal) return;

    var focusables = getFocusable(modal);
    if (!focusables.length) {
      event.preventDefault();
      return;
    }

    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    var active = document.activeElement;

    if (!modal.contains(active)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
      return;
    }

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Right-side Drawer · open / close, focus management, focus trap
     Shares the body scroll lock with Modal / mobile sidebar via syncScrollLock.
     ------------------------------------------------------------------------ */
  function getOpenDrawers() {
    return Array.prototype.slice.call(document.querySelectorAll('.drawer.is-open'));
  }

  function syncDrawerTriggerState(drawer) {
    if (!drawer) return;
    var drawerId = drawer.id;
    var isOpen = drawer.classList.contains('is-open');
    document.querySelectorAll('[data-action="open-drawer"]').forEach(function (btn) {
      var targetId = btn.dataset.drawerTarget || 'demo-drawer';
      if (targetId === drawerId) {
        btn.setAttribute('aria-expanded', String(isOpen));
      }
    });
  }

  function openDrawer(targetId, trigger) {
    var target = document.getElementById(targetId || 'demo-drawer');
    if (!target || !target.classList.contains('drawer')) return;

    if (!target.classList.contains('is-open')) {
      // Mutual exclusion: close Modal / mobile sidebar before opening Drawer.
      if (document.querySelector('.modal.is-open')) {
        closeModal(null, { restoreFocus: false });
      }
      if (isMobile() && shell && shell.classList.contains('is-sidebar-open')) {
        closeSidebar({ restoreFocus: false });
      }
      var opener = trigger || document.activeElement;
      if (drawerOpeners && opener && opener !== document.body) {
        drawerOpeners.set(target, opener);
      } else if (!drawerOpeners && opener && opener !== document.body) {
        fallbackDrawerOpener = opener;
      }

      target.hidden = false;
      target.dataset.open = 'true';
      target.classList.add('is-open');
      syncDrawerTriggerState(target);
      syncScrollLock();
    }

    var focusables = getFocusable(target);
    var focusTarget = target.querySelector('[data-autofocus]') || focusables[0];
    if (!focusTarget) {
      var panel = target.querySelector('.drawer-panel') || target;
      if (!panel.hasAttribute('tabindex')) panel.setAttribute('tabindex', '-1');
      focusTarget = panel;
    }
    focusTarget.focus();
  }

  function closeDrawer(trigger, options) {
    var openDrawers = getOpenDrawers();
    if (!openDrawers.length) return;

    var target = openDrawers[openDrawers.length - 1];
    var opener = drawerOpeners ? drawerOpeners.get(target) : fallbackDrawerOpener;
    if (drawerOpeners) {
      drawerOpeners.delete(target);
    } else {
      fallbackDrawerOpener = null;
    }

    target.classList.remove('is-open');
    target.dataset.open = 'false';
    target.hidden = true;
    syncDrawerTriggerState(target);

    var restoreFocus = !options || options.restoreFocus !== false;
    if (restoreFocus && opener && typeof opener.focus === 'function' && isConnected(opener)) {
      opener.focus();
    }

    syncScrollLock();

    var message = trigger && trigger.dataset ? trigger.dataset.toastMessage : '';
    if (message) showToast(message);
  }

  function trapDrawerFocus(event) {
    var drawer = getOpenDrawers().pop();
    if (!drawer) return;

    var focusables = getFocusable(drawer);
    if (!focusables.length) {
      event.preventDefault();
      return;
    }

    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    var active = document.activeElement;

    if (!drawer.contains(active)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
      return;
    }

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function trapActiveOverlayFocus(event) {
    // Topmost overlay wins: Modal (50) > Drawer (45) > mobile sidebar.
    if (document.querySelector('.modal.is-open')) {
      trapModalFocus(event);
    } else if (getOpenDrawers().length) {
      trapDrawerFocus(event);
    }
  }

  /* ------------------------------------------------------------------------
     Toast
     ------------------------------------------------------------------------ */
  function hideToast() {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toastTimer = null;
    toast.dataset.state = 'hidden';
    toast.classList.remove('is-visible');
  }

  function showToast(message) {
    if (!toast) return;
    // Keep toast below the mobile drawer layer: do not show while it is open.
    if (isMobile() && shell && shell.classList.contains('is-sidebar-open')) return;
    toast.textContent = message || '示例反馈（静态原型）';
    toast.dataset.state = 'visible';
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(hideToast, 2400);
  }

  /* ------------------------------------------------------------------------
     Dropdown · menu button (click / Arrow keys / Home / End / Enter / Esc)
     ------------------------------------------------------------------------ */
  function getDropdownTrigger(dropdown) {
    if (!dropdown) return null;
    return dropdown.querySelector('[data-action="toggle-dropdown"]');
  }

  function getDropdownMenu(dropdown) {
    if (!dropdown) return null;
    var menu = dropdown.querySelector('[data-dropdown-menu]');
    if (menu) return menu;
    var trigger = getDropdownTrigger(dropdown);
    var controls = trigger ? trigger.getAttribute('aria-controls') : '';
    return controls ? document.getElementById(controls) : null;
  }

  function getDropdownItems(dropdown) {
    var menu = getDropdownMenu(dropdown);
    if (!menu) return [];
    return Array.prototype.slice.call(menu.querySelectorAll('[data-dropdown-item]'));
  }

  function getOpenDropdowns() {
    var open = [];
    document.querySelectorAll('[data-dropdown]').forEach(function (dropdown) {
      var menu = getDropdownMenu(dropdown);
      if (menu && !menu.hidden) open.push(dropdown);
    });
    return open;
  }

  function syncDropdownCardLayer(dropdown, isOpen) {
    if (!dropdown) return;
    var card = dropdown.closest('.card');
    if (!card) return;
    if (isOpen) {
      card.classList.add('is-dropdown-open');
      return;
    }
    var otherOpen = card.querySelector('[data-dropdown] [data-dropdown-menu]:not([hidden])');
    if (!otherOpen) card.classList.remove('is-dropdown-open');
  }

  function updateDropdownSelected(dropdown, selectedItem) {
    getDropdownItems(dropdown).forEach(function (item) {
      var selected = item === selectedItem;
      item.classList.toggle('is-selected', selected);
      if (selected) {
        item.setAttribute('data-selected', 'true');
        item.setAttribute('aria-current', 'true');
      } else {
        item.removeAttribute('data-selected');
        item.removeAttribute('aria-current');
      }
    });
  }

  function syncDropdownSelectionFromLabel(dropdown) {
    var label = dropdown.querySelector('[data-dropdown-label]');
    var labelText = label ? label.textContent.trim() : '';
    var items = getDropdownItems(dropdown);
    var matched = null;
    items.forEach(function (item) {
      if (item.textContent.trim() === labelText) matched = item;
    });
    if (matched) updateDropdownSelected(dropdown, matched);
  }

  function setDropdownOpen(dropdown, isOpen, focusMode) {
    if (!dropdown) return;
    var trigger = getDropdownTrigger(dropdown);
    var menu = getDropdownMenu(dropdown);
    if (!trigger || !menu) return;

    if (isOpen) {
      getOpenDropdowns().forEach(function (other) {
        if (other !== dropdown) closeDropdown(other, { restoreFocus: false });
      });
      menu.hidden = false;
      menu.dataset.open = 'true';
      trigger.setAttribute('aria-expanded', 'true');
      dropdown.dataset.open = 'true';
      syncDropdownCardLayer(dropdown, true);

      if (focusMode === 'first' || focusMode === 'last') {
        var items = getDropdownItems(dropdown);
        if (items.length) {
          items[focusMode === 'last' ? items.length - 1 : 0].focus();
        }
      }
      return;
    }

    menu.hidden = true;
    menu.dataset.open = 'false';
    trigger.setAttribute('aria-expanded', 'false');
    dropdown.dataset.open = 'false';
    syncDropdownCardLayer(dropdown, false);
    if (focusMode === 'trigger') trigger.focus();
  }

  function closeDropdown(dropdown, options) {
    var restoreFocus = !options || options.restoreFocus !== false;
    setDropdownOpen(dropdown, false, restoreFocus ? 'trigger' : null);
  }

  function toggleDropdown(dropdown) {
    if (!dropdown) return;
    var menu = getDropdownMenu(dropdown);
    if (!menu) return;
    if (menu.hidden) {
      setDropdownOpen(dropdown, true);
    } else {
      closeDropdown(dropdown, { restoreFocus: true });
    }
  }

  function selectDropdownItem(item, dropdown) {
    if (!item || !dropdown) return;
    var label = dropdown.querySelector('[data-dropdown-label]');
    var text = item.textContent.trim();
    if (label) label.textContent = text;
    updateDropdownSelected(dropdown, item);
    closeDropdown(dropdown, { restoreFocus: true });
    // Demo feedback only; no business operation is performed.
    showToast('已选择：' + text + '（静态示例）');
  }

  function focusDropdownItem(dropdown, index) {
    var items = getDropdownItems(dropdown);
    if (!items.length) return;
    var wrapped = ((index % items.length) + items.length) % items.length;
    items[wrapped].focus();
  }

  function handleDropdownKeydown(event) {
    var targetEl = event.target;
    if (!targetEl || targetEl.nodeType !== 1) return false;
    var dropdown = targetEl.closest('[data-dropdown]');
    if (!dropdown) return false;

    var trigger = getDropdownTrigger(dropdown);
    var menu = getDropdownMenu(dropdown);
    if (!trigger || !menu) return false;

    var items = getDropdownItems(dropdown);
    var key = event.key;

    if (targetEl === trigger) {
      if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Home' || key === 'End') {
        event.preventDefault();
        if (menu.hidden) setDropdownOpen(dropdown, true);
        var triggerTarget = key === 'ArrowUp' || key === 'End' ? items.length - 1 : 0;
        if (items[triggerTarget]) items[triggerTarget].focus();
        return true;
      }
      if (key === 'Escape' && !menu.hidden) {
        event.preventDefault();
        closeDropdown(dropdown, { restoreFocus: true });
        return true;
      }
      return false;
    }

    if (!menu.contains(targetEl)) return false;

    var focusedItem = targetEl.closest('[data-dropdown-item]');
    var currentIndex = items.indexOf(focusedItem);

    if (key === 'ArrowDown') {
      event.preventDefault();
      if (items.length) focusDropdownItem(dropdown, currentIndex < 0 ? 0 : currentIndex + 1);
      return true;
    }
    if (key === 'ArrowUp') {
      event.preventDefault();
      if (items.length) focusDropdownItem(dropdown, currentIndex < 0 ? items.length - 1 : currentIndex - 1);
      return true;
    }
    if (key === 'Home') {
      event.preventDefault();
      if (items.length) focusDropdownItem(dropdown, 0);
      return true;
    }
    if (key === 'End') {
      event.preventDefault();
      if (items.length) focusDropdownItem(dropdown, items.length - 1);
      return true;
    }
    if (key === 'Enter' || key === ' ' || key === 'Spacebar') {
      event.preventDefault();
      if (focusedItem) selectDropdownItem(focusedItem, dropdown);
      return true;
    }
    if (key === 'Escape') {
      event.preventDefault();
      closeDropdown(dropdown, { restoreFocus: true });
      return true;
    }
    if (key === 'Tab') {
      closeDropdown(dropdown, { restoreFocus: false });
      return false;
    }
    return false;
  }

  /* ------------------------------------------------------------------------
     Form validation demo · static only (no network, no storage, no writes)
     Rules:
       demoName : required (trimmed value must be non-empty)
       demoType : required (must select a non-empty option)
       demoCode : optional; if filled must match /^[A-Za-z0-9-]{3,20}$/
       demoNote : optional (no format restriction)
     ------------------------------------------------------------------------ */
  function getDemoForm(form) {
    if (!form) return null;
    return form.matches && form.matches('form[data-form="demo-validation"]') ? form : null;
  }

  function getDemoFeedbackId(name, type) {
    var map = DEMO_FORM_FEEDBACK_IDS[name];
    return map ? map[type] || '' : '';
  }

  function ensureDemoFeedback(form, name, type) {
    var existing = form.querySelector('[data-' + type + '-for="' + name + '"]');
    if (existing) return existing;

    var control = form.elements[name];
    var wrapper = control && control.closest ? control.closest('.field') : null;
    if (!wrapper) return null;

    var node = document.createElement('p');
    node.className = type === 'error' ? 'field-error' : 'field-success';
    var id = getDemoFeedbackId(name, type);
    if (id) node.id = id;
    node.setAttribute('data-' + type + '-for', name);
    if (type === 'error') node.setAttribute('role', 'alert');

    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', type === 'error' ? '#i-alert' : '#i-check-square');
    svg.appendChild(use);

    var span = document.createElement('span');
    node.appendChild(svg);
    node.appendChild(span);
    wrapper.appendChild(node);
    return node;
  }

  function setDemoFeedback(form, name, type, message) {
    var node = ensureDemoFeedback(form, name, type);
    if (!node) return;
    var textNode = node.querySelector('span');
    if (textNode) {
      textNode.textContent = message;
    } else {
      node.textContent = message;
    }
    node.hidden = false;
  }

  function hideDemoFeedback(form, name, type) {
    var node = form.querySelector('[data-' + type + '-for="' + name + '"]');
    if (node) node.hidden = true;
  }

  function rememberBaseDescribedBy(control) {
    if (!control || !formBaseDescribedBy || formBaseDescribedBy.has(control)) return;
    var raw = control.getAttribute('aria-describedby') || '';
    var feedbackIds = [];
    Object.keys(DEMO_FORM_FEEDBACK_IDS).forEach(function (key) {
      var map = DEMO_FORM_FEEDBACK_IDS[key];
      if (map.error) feedbackIds.push(map.error);
      if (map.success) feedbackIds.push(map.success);
    });
    var base = raw.split(/\s+/).filter(function (id) {
      return id && feedbackIds.indexOf(id) === -1;
    });
    formBaseDescribedBy.set(control, base.join(' '));
  }

  function syncDemoDescribedBy(form, control, name) {
    if (!control) return;
    rememberBaseDescribedBy(control);
    var base = formBaseDescribedBy ? (formBaseDescribedBy.get(control) || '') : (control.getAttribute('aria-describedby') || '');
    var ids = base ? base.split(/\s+/).filter(Boolean) : [];
    var errorNode = form.querySelector('[data-error-for="' + name + '"]');
    var successNode = form.querySelector('[data-success-for="' + name + '"]');
    if (errorNode && !errorNode.hidden && errorNode.id && ids.indexOf(errorNode.id) === -1) ids.push(errorNode.id);
    if (successNode && !successNode.hidden && successNode.id && ids.indexOf(successNode.id) === -1) ids.push(successNode.id);
    if (ids.length) {
      control.setAttribute('aria-describedby', ids.join(' '));
    } else {
      control.removeAttribute('aria-describedby');
    }
  }

  function evaluateDemoField(name, value) {
    var raw = value == null ? '' : String(value);
    var trimmed = raw.trim();
    var messages = DEMO_FORM_MESSAGES[name] || {};

    if (name === 'demoName') {
      if (!trimmed) return { status: 'error', message: messages.error };
      return { status: 'success', message: messages.success };
    }
    if (name === 'demoType') {
      if (!trimmed) return { status: 'error', message: messages.error };
      return { status: 'success', message: messages.success };
    }
    if (name === 'demoCode') {
      if (!trimmed) return { status: 'neutral', message: '' };
      if (!/^[A-Za-z0-9-]{3,20}$/.test(trimmed)) return { status: 'error', message: messages.error };
      return { status: 'success', message: messages.success };
    }
    if (name === 'demoNote') {
      if (!trimmed) return { status: 'neutral', message: '' };
      return { status: 'success', message: messages.success };
    }
    return { status: 'neutral', message: '' };
  }

  function applyDemoFieldState(form, name, state) {
    var control = form.elements[name];
    if (!control) return;
    var wrapper = control.closest ? control.closest('.field') : null;
    if (wrapper) {
      wrapper.classList.toggle('is-error', state.status === 'error');
      wrapper.classList.toggle('is-success', state.status === 'success');
    }

    if (state.status === 'error') {
      control.setAttribute('aria-invalid', 'true');
      hideDemoFeedback(form, name, 'success');
      setDemoFeedback(form, name, 'error', state.message);
    } else if (state.status === 'success') {
      control.removeAttribute('aria-invalid');
      hideDemoFeedback(form, name, 'error');
      setDemoFeedback(form, name, 'success', state.message);
    } else {
      control.removeAttribute('aria-invalid');
      hideDemoFeedback(form, name, 'error');
      hideDemoFeedback(form, name, 'success');
    }
    syncDemoDescribedBy(form, control, name);
  }

  function clearDemoFieldState(form, name) {
    var control = form.elements[name];
    if (!control) return;
    var wrapper = control.closest ? control.closest('.field') : null;
    if (wrapper) {
      wrapper.classList.remove('is-error');
      wrapper.classList.remove('is-success');
    }
    control.removeAttribute('aria-invalid');
    hideDemoFeedback(form, name, 'error');
    hideDemoFeedback(form, name, 'success');
    syncDemoDescribedBy(form, control, name);
  }

  function renderDemoFormErrorSummary(form) {
    var summary = form.querySelector('[data-form-error-summary]');
    if (!summary) return;
    var list = summary.querySelector('[data-form-error-list]');
    if (!list) return;
    list.textContent = '';
    var errors = [];
    DEMO_FORM_FIELDS.forEach(function (name) {
      var control = form.elements[name];
      if (!control) return;
      var wrapper = control.closest ? control.closest('.field') : null;
      if (!wrapper || !wrapper.classList.contains('is-error')) return;
      var errorNode = form.querySelector('[data-error-for="' + name + '"]');
      var message = errorNode ? errorNode.textContent.trim() : '';
      if (!message) {
        message = (DEMO_FORM_MESSAGES[name] && DEMO_FORM_MESSAGES[name].error) || '示例错误提示';
      }
      errors.push({
        name: name,
        label: DEMO_FORM_LABELS[name] || name,
        message: message,
        control: control
      });
    });
    if (!errors.length) {
      summary.hidden = true;
      return;
    }
    errors.forEach(function (item) {
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'link-btn form-error-link';
      btn.setAttribute('data-error-link', item.name);
      btn.textContent = item.label + '：' + item.message;
      btn.addEventListener('click', function () {
        if (item.control && typeof item.control.focus === 'function') item.control.focus();
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
    summary.hidden = false;
  }

  function validateDemoForm(form) {
    var firstInvalid = null;
    DEMO_FORM_FIELDS.forEach(function (name) {
      var control = form.elements[name];
      if (!control) return;
      var state = evaluateDemoField(name, control.value);
      applyDemoFieldState(form, name, state);
      if (state.status === 'error' && !firstInvalid) firstInvalid = control;
    });
    renderDemoFormErrorSummary(form);
    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  function handleDemoFormSubmit(form) {
    if (!validateDemoForm(form)) return;
    // Static demo only: never submit, save, or call a network endpoint.
    showToast('示例表单校验通过（静态演示，未提交真实数据）');
  }

  function resetDemoForm(form) {
    DEMO_FORM_FIELDS.forEach(function (name) {
      clearDemoFieldState(form, name);
    });
    renderDemoFormErrorSummary(form);
  }

  function handleDemoFormFieldEvent(event) {
    var target = event.target;
    if (!target || target.nodeType !== 1) return;
    var form = getDemoForm(target.form);
    if (!form) return;
    var name = target.name;
    if (DEMO_FORM_FIELDS.indexOf(name) === -1) return;
    var state = evaluateDemoField(name, target.value);
    applyDemoFieldState(form, name, state);
    var summary = form.querySelector('[data-form-error-summary]');
    if (summary && !summary.hidden) renderDemoFormErrorSummary(form);
  }

  function bindDemoForms() {
    document.querySelectorAll('form[data-form="demo-validation"]').forEach(function (form) {
      DEMO_FORM_FIELDS.forEach(function (name) {
        var control = form.elements[name];
        if (!control) return;
        rememberBaseDescribedBy(control);
        syncDemoDescribedBy(form, control, name);
      });
      form.addEventListener('input', handleDemoFormFieldEvent);
      form.addEventListener('change', handleDemoFormFieldEvent);
      form.addEventListener('reset', function () {
        // Native reset restores default values after this event; clear demo
        // validation state now and re-sync once defaults are applied.
        resetDemoForm(form);
        hideToast();
        window.setTimeout(function () {
          resetDemoForm(form);
        }, 0);
      });
    });
  }

  /* ------------------------------------------------------------------------
     BLOCKED_PREPARATION · Generic filter / table / pagination pattern
     Reads window.SRM_COMPONENT_DEMO_DATA only; local demo state only.
     ------------------------------------------------------------------------ */
  function getComponentDemoData() {
    var data = window.SRM_COMPONENT_DEMO_DATA;
    if (!data || typeof data !== 'object' || !data.meta || data.meta.isDemo !== true || !Array.isArray(data.records)) {
      return null;
    }
    return data;
  }

  function getComponentListParts() {
    var root = document.querySelector('[data-component="list-pattern"]');
    if (!root) return null;
    return {
      root: root,
      form: root.querySelector('form[data-component-filter-form]'),
      tbody: root.querySelector('[data-component-tbody]'),
      tableWrap: root.querySelector('[data-component-table-wrap]'),
      noResult: root.querySelector('[data-component-no-result]'),
      count: root.querySelector('[data-component-count]'),
      pageMeta: root.querySelector('[data-component-page-meta]'),
      pagination: root.querySelector('[data-component-pagination]'),
      sortHeaders: root.querySelectorAll('[data-sort-column]')
    };
  }

  function getComponentFilteredRecords(data, state) {
    var records = data.records.slice();
    var keyword = state.keyword.trim().toLowerCase();
    if (keyword) {
      records = records.filter(function (record) {
        var id = String(record.id || '').toLowerCase();
        var name = String(record.name || '').toLowerCase();
        return id.indexOf(keyword) !== -1 || name.indexOf(keyword) !== -1;
      });
    }
    if (state.type) {
      records = records.filter(function (record) {
        return String(record.type || '') === state.type;
      });
    }
    if (state.sortField && state.sortDir !== 'none') {
      records.sort(function (a, b) {
        var av = String(a[state.sortField] || '');
        var bv = String(b[state.sortField] || '');
        var cmp = av.localeCompare(bv, 'zh-CN');
        return state.sortDir === 'descending' ? -cmp : cmp;
      });
    }
    return records;
  }

  function renderComponentPagination(nav, page, totalPages) {
    if (!nav) return;
    nav.textContent = '';
    function makeBtn(label, attrs, disabled) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'page-btn';
      btn.textContent = label;
      if (attrs) {
        Object.keys(attrs).forEach(function (key) {
          btn.setAttribute(key, attrs[key]);
        });
      }
      if (disabled) btn.disabled = true;
      return btn;
    }
    nav.appendChild(makeBtn('‹', { 'aria-label': '上一页', 'data-component-page': 'prev' }, totalPages === 0 || page <= 1));
    for (var i = 1; i <= totalPages; i++) {
      var attrs = { 'data-component-page': String(i), 'aria-label': '第 ' + i + ' 页（示例）' };
      if (i === page) attrs['aria-current'] = 'page';
      var pageBtn = makeBtn(String(i), attrs, false);
      if (i === page) pageBtn.classList.add('is-current');
      nav.appendChild(pageBtn);
    }
    nav.appendChild(makeBtn('›', { 'aria-label': '下一页', 'data-component-page': 'next' }, totalPages === 0 || page >= totalPages));
  }

  function renderComponentList() {
    var parts = getComponentListParts();
    if (!parts || !parts.tbody) return;
    var data = getComponentDemoData();
    if (!data) {
      parts.tbody.textContent = '';
      var fallbackRow = document.createElement('tr');
      var fallbackCell = document.createElement('td');
      fallbackCell.colSpan = 6;
      fallbackCell.textContent = 'DEMO 数据未加载：请确认本地脚本 ./data/component-demo.js 已加载。';
      fallbackRow.appendChild(fallbackCell);
      parts.tbody.appendChild(fallbackRow);
      if (parts.tableWrap) parts.tableWrap.hidden = false;
      if (parts.noResult) parts.noResult.hidden = true;
      if (parts.count) parts.count.textContent = 'DEMO 数据未加载';
      if (parts.pageMeta) parts.pageMeta.textContent = '示例数据不可用';
      if (parts.pagination) parts.pagination.textContent = '';
      return;
    }
    if (!componentListState.pageSize) {
      componentListState.pageSize = Number(data.pageSize) || 5;
    }
    var filtered = getComponentFilteredRecords(data, componentListState);
    var pageSize = componentListState.pageSize;
    var total = filtered.length;
    var totalPages = total ? Math.ceil(total / pageSize) : 0;
    if (totalPages === 0) {
      componentListState.page = 1;
    } else if (componentListState.page > totalPages) {
      componentListState.page = totalPages;
    } else if (componentListState.page < 1) {
      componentListState.page = 1;
    }
    var page = componentListState.page;
    var start = (page - 1) * pageSize;
    var pageRecords = filtered.slice(start, start + pageSize);

    parts.sortHeaders.forEach(function (th) {
      var col = th.getAttribute('data-sort-column');
      var active = componentListState.sortField === col && componentListState.sortDir !== 'none';
      th.setAttribute('aria-sort', active ? componentListState.sortDir : 'none');
      var indicator = th.querySelector('.sort-indicator');
      if (indicator) {
        indicator.textContent = active ? (componentListState.sortDir === 'ascending' ? '↑' : '↓') : '↕';
      }
    });

    parts.tbody.textContent = '';
    pageRecords.forEach(function (record) {
      var tr = document.createElement('tr');
      tr.setAttribute('data-record-id', String(record.id || ''));
      var idTd = document.createElement('td');
      var idSpan = document.createElement('span');
      idSpan.className = 'cell-primary';
      idSpan.textContent = record.id || '—';
      idTd.appendChild(idSpan);
      tr.appendChild(idTd);
      var nameTd = document.createElement('td');
      nameTd.textContent = record.name || '—';
      tr.appendChild(nameTd);
      var typeTd = document.createElement('td');
      typeTd.textContent = record.typeLabel || record.type || '—';
      tr.appendChild(typeTd);
      var statusTd = document.createElement('td');
      var tag = document.createElement('span');
      var statusClass = record.status === '1' ? 'tag-info' : (record.status === '2' ? 'tag-warning' : 'tag-neutral');
      tag.className = 'tag ' + statusClass;
      var dot = document.createElement('span');
      dot.className = 'tag-dot';
      dot.setAttribute('aria-hidden', 'true');
      tag.appendChild(dot);
      tag.appendChild(document.createTextNode(record.statusLabel || '示例状态'));
      statusTd.appendChild(tag);
      tr.appendChild(statusTd);
      var timeTd = document.createElement('td');
      timeTd.className = 'cell-numeric';
      timeTd.textContent = record.time || '—';
      tr.appendChild(timeTd);
      var actionTd = document.createElement('td');
      actionTd.className = 'is-actions';
      var actionBtn = document.createElement('button');
      actionBtn.type = 'button';
      actionBtn.className = 'link-btn';
      actionBtn.setAttribute('data-action', 'show-toast');
      actionBtn.setAttribute('data-record-id', String(record.id || ''));
      actionBtn.setAttribute('data-toast-message', '示例行操作：' + (record.id || '示例记录') + ' ' + (record.name || '') + '（静态演示，不修改真实数据）');
      actionBtn.textContent = '查看示例';
      actionTd.appendChild(actionBtn);
      tr.appendChild(actionTd);
      parts.tbody.appendChild(tr);
    });

    var noMatch = total === 0;
    if (parts.tableWrap) parts.tableWrap.hidden = noMatch;
    if (parts.noResult) parts.noResult.hidden = !noMatch;
    if (parts.count) {
      if (noMatch) {
        parts.count.textContent = '共 0 条示例（DEMO）· 无匹配结果';
      } else {
        parts.count.textContent = '共 ' + total + ' 条示例（DEMO）· 第 ' + page + '/' + totalPages + ' 页';
      }
    }
    if (parts.pageMeta) {
      if (noMatch) {
        parts.pageMeta.textContent = '第 0/0 页（示例）';
      } else {
        var end = Math.min(start + pageSize, total);
        parts.pageMeta.textContent = '显示第 ' + (start + 1) + '–' + end + ' 条，共 ' + total + ' 条示例（DEMO）';
      }
    }
    renderComponentPagination(parts.pagination, page, totalPages);
  }

  function applyComponentFilter(form) {
    if (!form) return;
    var keywordEl = form.elements.keyword;
    var typeEl = form.elements.type;
    componentListState.keyword = keywordEl ? keywordEl.value : '';
    componentListState.type = typeEl ? typeEl.value : '';
    componentListState.page = 1;
    renderComponentList();
  }

  function resetComponentFilterState() {
    componentListState.keyword = '';
    componentListState.type = '';
    componentListState.sortField = '';
    componentListState.sortDir = 'none';
    componentListState.page = 1;
    renderComponentList();
  }

  function handleComponentSort(button) {
    var field = button.getAttribute('data-component-sort');
    if (!field) return;
    if (componentListState.sortField !== field) {
      componentListState.sortField = field;
      componentListState.sortDir = 'ascending';
    } else if (componentListState.sortDir === 'ascending') {
      componentListState.sortDir = 'descending';
    } else if (componentListState.sortDir === 'descending') {
      componentListState.sortDir = 'none';
      componentListState.sortField = '';
    } else {
      componentListState.sortDir = 'ascending';
    }
    componentListState.page = 1;
    renderComponentList();
  }

  function handleComponentPage(button) {
    var value = button.getAttribute('data-component-page');
    if (!value || button.disabled) return;
    var data = getComponentDemoData();
    if (!data) return;
    var filtered = getComponentFilteredRecords(data, componentListState);
    var pageSize = componentListState.pageSize || 5;
    var totalPages = filtered.length ? Math.ceil(filtered.length / pageSize) : 0;
    if (value === 'prev') {
      componentListState.page = Math.max(1, componentListState.page - 1);
    } else if (value === 'next') {
      componentListState.page = Math.min(Math.max(1, totalPages), componentListState.page + 1);
    } else {
      var num = parseInt(value, 10);
      if (num >= 1 && num <= totalPages) componentListState.page = num;
    }
    renderComponentList();
  }

  function handleComponentAction(trigger) {
    var action = trigger.dataset.componentAction;
    if (action === 'retry-demo') {
      var errorBox = document.querySelector('[data-component-error]');
      var resultBox = document.querySelector('[data-component-retry-result]');
      if (errorBox) errorBox.hidden = true;
      if (resultBox) {
        resultBox.hidden = false;
        var resetBtn = resultBox.querySelector('[data-component-action="reset-error-demo"]');
        if (resetBtn) resetBtn.focus();
      }
      showToast('示例反馈：已触发重试示例（静态演示，不发起真实请求）');
      return true;
    }
    if (action === 'reset-error-demo') {
      var errorBox2 = document.querySelector('[data-component-error]');
      var resultBox2 = document.querySelector('[data-component-retry-result]');
      if (resultBox2) resultBox2.hidden = true;
      if (errorBox2) {
        errorBox2.hidden = false;
        var retryBtn = errorBox2.querySelector('[data-component-action="retry-demo"]');
        if (retryBtn) retryBtn.focus();
      }
      showToast('示例反馈：已恢复错误态示例（静态演示）');
      return true;
    }
    if (action === 'reset-filter-empty') {
      var form = document.querySelector('form[data-component-filter-form]');
      if (form) {
        form.reset();
      } else {
        resetComponentFilterState();
      }
      return true;
    }
    return false;
  }

  function bindComponentDemos() {
    var form = document.querySelector('form[data-component-filter-form]');
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        event.stopPropagation();
        applyComponentFilter(form);
      });
      form.addEventListener('reset', function () {
        resetComponentFilterState();
      });
    }
    renderComponentList();
  }

  /* ------------------------------------------------------------------------
     Wave 2 · DEMO dashboard renderer (reads window.SRM_DEMO_DATA only)
     All text is written with textContent / DOM APIs; no innerHTML is used.
     ------------------------------------------------------------------------ */
  function dashEl(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  function dashSvg(tag, attrs) {
    var node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (attrs[key] !== null && attrs[key] !== undefined) {
          node.setAttribute(key, String(attrs[key]));
        }
      });
    }
    return node;
  }

  function dashIcon(symbolId, className) {
    var safe = typeof symbolId === 'string' && /^i-[a-z0-9-]+$/.test(symbolId) ? symbolId : 'i-grid';
    var svg = dashSvg('svg', { 'class': className || 'icon', 'aria-hidden': 'true', focusable: 'false' });
    var use = dashSvg('use', {});
    use.setAttribute('href', '#' + safe);
    svg.appendChild(use);
    return svg;
  }

  function dashFormatNumber(value) {
    var n = Number(value);
    if (!isFinite(n)) return '';
    return String(Math.round(n * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function dashTrendMeta(trend) {
    if (trend === 'up') return { cls: 'up', glyph: '↑' };
    if (trend === 'down') return { cls: 'down', glyph: '↓' };
    return { cls: 'flat', glyph: '→' };
  }

  function dashChartToken(token, fallbackIndex) {
    if (typeof token === 'string' && /^--chart-[1-4]$/.test(token)) return token;
    return '--chart-' + ((fallbackIndex % 4) + 1);
  }

  function buildSparkline(values, trend) {
    if (!Array.isArray(values) || values.length < 2) return null;
    var numeric = values.map(function (v) { return Number(v); }).filter(function (v) { return isFinite(v); });
    if (numeric.length < 2) return null;
    var w = 60;
    var h = 24;
    var pad = 3;
    var min = Math.min.apply(null, numeric);
    var max = Math.max.apply(null, numeric);
    var span = max - min || 1;
    var points = numeric.map(function (v, i) {
      var x = pad + (i / (numeric.length - 1)) * (w - pad * 2);
      var y = h - pad - ((v - min) / span) * (h - pad * 2);
      return x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');
    var meta = dashTrendMeta(trend);
    var stroke = meta.cls === 'down' ? 'var(--chart-trend-down)' : (meta.cls === 'flat' ? 'var(--chart-trend-flat)' : 'var(--chart-trend-up)');
    var svg = dashSvg('svg', {
      'class': 'kpi-spark',
      viewBox: '0 0 60 24',
      width: '60',
      height: '24',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    svg.appendChild(dashSvg('polyline', {
      points: points,
      fill: 'none',
      stroke: stroke,
      'stroke-width': '1.75',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    }));
    return svg;
  }

  function renderDashboardKpis(container, kpis) {
    if (!container) return;
    container.textContent = '';
    var tones = ['primary', 'success', 'warning', 'neutral'];
    kpis.forEach(function (kpi, index) {
      if (!kpi || typeof kpi !== 'object') return;
      var card = dashEl('article', 'kpi-card');
      card.setAttribute('data-kpi-id', String(kpi.id || ('kpi-' + index)));
      card.setAttribute('data-demo', 'kpi');

      var top = dashEl('div', 'kpi-top');
      var iconWrap = dashEl('span', 'kpi-icon kpi-icon--' + (kpi.tone || tones[index % tones.length]));
      iconWrap.appendChild(dashIcon(kpi.icon, 'icon'));
      top.appendChild(iconWrap);
      var label = dashEl('span', 'kpi-label');
      label.textContent = kpi.label || '示例指标（DEMO）';
      top.appendChild(label);
      var badge = dashEl('span', 'badge badge-demo');
      badge.textContent = 'DEMO';
      top.appendChild(badge);
      card.appendChild(top);

      var value = dashEl('strong', 'kpi-value');
      value.textContent = kpi.value || '—';
      card.appendChild(value);

      var foot = dashEl('div', 'kpi-foot');
      var meta = dashTrendMeta(kpi.trend);
      var trend = dashEl('span', 'kpi-trend kpi-trend--' + meta.cls);
      var arrow = dashEl('span', 'kpi-trend-arrow');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = meta.glyph;
      trend.appendChild(arrow);
      var delta = dashEl('span', 'kpi-trend-delta');
      delta.textContent = kpi.delta || '示例趋势';
      trend.appendChild(delta);
      if (kpi.trendLabel) {
        var trendLabel = dashEl('span', 'kpi-trend-label');
        trendLabel.textContent = kpi.trendLabel;
        trend.appendChild(trendLabel);
      }
      foot.appendChild(trend);
      var spark = buildSparkline(kpi.spark, kpi.trend);
      if (spark) foot.appendChild(spark);
      card.appendChild(foot);
      container.appendChild(card);
    });
  }

  function renderDashboardTrend(widget, trends) {
    if (!widget || !trends) return;
    var titleEl = widget.querySelector('[data-trend-title]');
    if (titleEl && trends.title) titleEl.textContent = trends.title;
    var seriesNameEl = widget.querySelector('[data-trend-series-name]');
    var unitEl = widget.querySelector('[data-trend-unit]');
    var chartEl = widget.querySelector('[data-trend-chart]');
    var summaryEl = widget.querySelector('[data-trend-summary]');
    var labels = Array.isArray(trends.labels) ? trends.labels : [];
    var series = Array.isArray(trends.series) && trends.series.length ? trends.series[0] : null;
    var values = series && Array.isArray(series.values) ? series.values.map(function (v) { return Number(v); }) : [];
    if (summaryEl) summaryEl.textContent = trends.summary || '示例汇总：采购趋势为 DEMO 演示数据。';
    if (seriesNameEl) seriesNameEl.textContent = (series && series.name) || '采购金额（DEMO）';
    if (unitEl) unitEl.textContent = '单位：' + (trends.unit || '万元（DEMO）');
    if (!chartEl) return;
    chartEl.textContent = '';
    if (!series || !labels.length || !values.length || values.length !== labels.length) {
      chartEl.textContent = 'DEMO 趋势数据未加载';
      return;
    }

    var W = 420;
    var H = 220;
    var left = 46;
    var right = 12;
    var top = 22;
    var bottom = 40;
    var plotW = W - left - right;
    var plotH = H - top - bottom;
    var maxVal = Math.max.apply(null, values);
    var rawStep = maxVal > 0 ? maxVal / 4 : 1;
    var mag = Math.pow(10, Math.floor(Math.log(rawStep) / Math.LN10));
    var norm = rawStep / mag;
    var stepNorm = norm <= 1 ? 1 : (norm <= 2 ? 2 : (norm <= 5 ? 5 : 10));
    var step = stepNorm * mag;
    var yMax = Math.max(step, Math.ceil(maxVal / step) * step);

    var svg = dashSvg('svg', {
      'class': 'trend-svg',
      viewBox: '0 0 ' + W + ' ' + H,
      role: 'img',
      'aria-label': (trends.title || '采购趋势（DEMO）') + '（DEMO 演示数据）',
      'aria-labelledby': 'dash-trend-svg-title dash-trend-svg-desc',
      preserveAspectRatio: 'xMidYMid meet'
    });
    var svgTitle = dashSvg('title', { id: 'dash-trend-svg-title' });
    svgTitle.textContent = (trends.title || '采购趋势（DEMO）') + ' · DEMO 演示数据';
    var svgDesc = dashSvg('desc', { id: 'dash-trend-svg-desc' });
    svgDesc.textContent = trends.summary || '示例采购金额趋势图（DEMO 演示数据）';
    svg.appendChild(svgTitle);
    svg.appendChild(svgDesc);

    var tick = 0;
    while (tick <= yMax + 0.0001) {
      var gy = top + plotH - (tick / yMax) * plotH;
      svg.appendChild(dashSvg('line', {
        x1: left,
        y1: gy.toFixed(1),
        x2: W - right,
        y2: gy.toFixed(1),
        stroke: 'var(--chart-grid)',
        'stroke-width': '1'
      }));
      var yLabel = dashSvg('text', {
        x: left - 8,
        y: (gy + 4).toFixed(1),
        'text-anchor': 'end',
        fill: 'var(--chart-axis)',
        'font-size': '11',
        'font-family': 'var(--font-numeric)'
      });
      yLabel.textContent = dashFormatNumber(tick);
      svg.appendChild(yLabel);
      tick += step;
    }

    var slot = plotW / values.length;
    var barW = Math.min(34, slot * 0.5);
    values.forEach(function (val, i) {
      var cx = left + slot * i + slot / 2;
      var x = cx - barW / 2;
      var ratio = yMax > 0 ? Math.max(0, Math.min(1, val / yMax)) : 0;
      var barH = ratio * plotH;
      var y = top + plotH - barH;
      svg.appendChild(dashSvg('rect', {
        x: x.toFixed(1),
        y: top,
        width: barW.toFixed(1),
        height: plotH,
        rx: '4',
        fill: 'var(--chart-track)'
      }));
      svg.appendChild(dashSvg('rect', {
        'class': 'trend-bar',
        'data-point': String(i),
        'data-value': String(val),
        x: x.toFixed(1),
        y: y.toFixed(1),
        width: barW.toFixed(1),
        height: Math.max(barH, 2).toFixed(1),
        rx: '4',
        fill: 'var(--chart-1)'
      }));
      var valueLabel = dashSvg('text', {
        x: cx.toFixed(1),
        y: (y - 6).toFixed(1),
        'text-anchor': 'middle',
        fill: 'var(--color-text-secondary)',
        'font-size': '10',
        'font-family': 'var(--font-numeric)'
      });
      valueLabel.textContent = dashFormatNumber(val);
      svg.appendChild(valueLabel);
      var xLabel = dashSvg('text', {
        x: cx.toFixed(1),
        y: (top + plotH + 22).toFixed(1),
        'text-anchor': 'middle',
        fill: 'var(--chart-axis)',
        'font-size': '11'
      });
      xLabel.textContent = String(labels[i]);
      svg.appendChild(xLabel);
    });
    chartEl.appendChild(svg);
  }

  function renderDashboardBreakdown(widget, breakdown) {
    if (!widget || !breakdown) return;
    var titleEl = widget.querySelector('[data-breakdown-title]');
    if (titleEl && breakdown.title) titleEl.textContent = breakdown.title;
    var list = widget.querySelector('[data-breakdown-list]');
    if (!list) return;
    list.textContent = '';
    var items = Array.isArray(breakdown.items) ? breakdown.items.slice(0, 4) : [];
    items.forEach(function (item, index) {
      if (!item || typeof item !== 'object') return;
      var li = dashEl('li', 'breakdown-item');
      var head = dashEl('div', 'breakdown-head');
      var label = dashEl('span', 'breakdown-label');
      label.textContent = item.label || ('示例类别 ' + (index + 1));
      head.appendChild(label);
      var value = dashEl('span', 'breakdown-value');
      value.textContent = String(item.value) + '%';
      head.appendChild(value);
      li.appendChild(head);
      var track = dashEl('div', 'breakdown-track');
      track.setAttribute('aria-hidden', 'true');
      var fill = dashEl('span', 'breakdown-fill');
      fill.style.setProperty('--chart-color', 'var(' + dashChartToken(item.colorToken, index) + ')');
      var pct = Math.max(0, Math.min(100, Number(item.value) || 0));
      fill.style.width = pct + '%';
      track.appendChild(fill);
      li.appendChild(track);
      list.appendChild(li);
    });
  }

  function renderDashboardTodos(list, todos) {
    if (!list) return;
    list.textContent = '';
    var priorityClasses = { high: 'tag-danger', medium: 'tag-warning', low: 'tag-neutral' };
    todos.forEach(function (todo) {
      if (!todo || typeof todo !== 'object') return;
      var li = dashEl('li', 'todo-row');
      var btn = dashEl('button', 'todo-item');
      btn.type = 'button';
      btn.setAttribute('data-demo-action', 'open-todo');
      btn.setAttribute('data-todo-id', String(todo.id || ''));
      btn.setAttribute('data-action', 'open-drawer');
      btn.setAttribute('data-drawer-target', 'demo-detail-drawer');
      btn.setAttribute('aria-haspopup', 'dialog');
      btn.setAttribute('aria-controls', 'demo-detail-drawer');
      btn.setAttribute('aria-expanded', 'false');

      var tag = dashEl('span', 'tag ' + (priorityClasses[todo.priority] || 'tag-neutral'));
      var dot = dashEl('span', 'tag-dot');
      dot.setAttribute('aria-hidden', 'true');
      tag.appendChild(dot);
      tag.appendChild(document.createTextNode(todo.priorityLabel || '示例优先级'));
      btn.appendChild(tag);

      var main = dashEl('span', 'todo-main');
      var title = dashEl('span', 'todo-title');
      title.textContent = todo.title || '示例待办事项（DEMO）';
      main.appendChild(title);
      var meta = dashEl('span', 'todo-meta');
      meta.textContent = '来源：' + (todo.module || '示例模块（DEMO）') + ' · ' + (todo.statusLabel || '示例状态');
      main.appendChild(meta);
      btn.appendChild(main);

      var time = dashEl('span', 'todo-time');
      time.textContent = todo.time || '示例时间';
      btn.appendChild(time);

      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  function renderDashboardActivities(list, activities) {
    if (!list) return;
    list.textContent = '';
    activities.forEach(function (act) {
      if (!act || typeof act !== 'object') return;
      var li = dashEl('li', 'activity-item');
      var dot = dashEl('span', 'activity-dot');
      dot.setAttribute('aria-hidden', 'true');
      li.appendChild(dot);
      var main = dashEl('div', 'activity-main');
      var line = dashEl('p', 'activity-line');
      var actor = dashEl('strong', '');
      actor.textContent = act.actor || '演示用户';
      line.appendChild(actor);
      line.appendChild(document.createTextNode(' · ' + (act.action || '示例活动（DEMO）')));
      main.appendChild(line);
      var meta = dashEl('p', 'activity-meta');
      var tag = dashEl('span', 'tag tag-info');
      var tdot = dashEl('span', 'tag-dot');
      tdot.setAttribute('aria-hidden', 'true');
      tag.appendChild(tdot);
      tag.appendChild(document.createTextNode(act.module || '示例模块（DEMO）'));
      meta.appendChild(tag);
      var time = dashEl('span', 'activity-time');
      time.textContent = act.time || '示例时间';
      meta.appendChild(time);
      main.appendChild(meta);
      li.appendChild(main);
      list.appendChild(li);
    });
  }

  function renderDashboardQuickActions(grid, actions) {
    if (!grid) return;
    grid.textContent = '';
    actions.forEach(function (action) {
      if (!action || typeof action !== 'object') return;
      var btn = dashEl('button', 'quick-action');
      btn.type = 'button';
      btn.setAttribute('data-demo-action', 'quick-action');
      btn.setAttribute('data-quick-action', String(action.targetNavId || action.id || ''));
      btn.setAttribute('data-target-nav-id', String(action.targetNavId || ''));
      var iconWrap = dashEl('span', 'quick-icon');
      iconWrap.appendChild(dashIcon(action.icon, 'icon'));
      btn.appendChild(iconWrap);
      var text = dashEl('span', 'quick-text');
      var label = dashEl('span', 'quick-label');
      label.textContent = action.label || '示例入口';
      text.appendChild(label);
      var desc = dashEl('span', 'quick-desc');
      desc.textContent = action.desc || '跳转到占位说明（DEMO）';
      text.appendChild(desc);
      btn.appendChild(text);
      grid.appendChild(btn);
    });
  }

  function renderDashboardNotice(container, notice) {
    if (!container || !notice) return;
    container.textContent = '';
    container.className = 'notice dashboard-notice ' + (notice.tone === 'info' ? 'notice-info' : 'notice-warning');
    container.setAttribute('role', 'note');
    container.appendChild(dashIcon(notice.tone === 'info' ? 'i-info' : 'i-alert', 'icon'));
    var body = dashEl('div', 'notice-body');
    var strong = dashEl('strong', '');
    strong.textContent = notice.title || '示例提醒（DEMO）';
    body.appendChild(strong);
    var span = dashEl('span', '');
    span.textContent = notice.text || '本页全部数据为演示用途，不代表真实 SRM 业务规则。';
    body.appendChild(span);
    container.appendChild(body);
  }

  function renderDashboard() {
    var view = document.getElementById('view-dashboard');
    if (!view) return;
    var fallback = view.querySelector('[data-dashboard-fallback]');
    var content = view.querySelector('[data-dashboard-content]');
    var data = window.SRM_DEMO_DATA;
    var valid = !!data && typeof data === 'object'
      && data.meta && data.meta.isDemo === true
      && Array.isArray(data.kpis) && data.kpis.length > 0
      && data.trends && data.breakdown
      && Array.isArray(data.todos) && Array.isArray(data.activities)
      && Array.isArray(data.quickActions) && data.notice;
    if (!valid) {
      if (content) content.hidden = true;
      if (fallback) {
        fallback.hidden = false;
        fallback.textContent = 'DEMO 数据未加载：请确认本地脚本 ./data/dashboard-demo.js 已加载；真实业务页面保持 UNVERIFIED。';
      }
      return;
    }
    var badge = view.querySelector('[data-dashboard-demo-badge]');
    if (badge) badge.textContent = data.meta.label || 'DEMO 演示数据';
    var asOf = view.querySelector('[data-dashboard-asof]');
    if (asOf) asOf.textContent = '数据截至：' + (data.meta.asOf || '示例日期') + '（DEMO）';
    renderDashboardKpis(view.querySelector('[data-kpi-list]'), data.kpis);
    renderDashboardTrend(view.querySelector('[data-widget="trend"]'), data.trends);
    renderDashboardBreakdown(view.querySelector('[data-widget="breakdown"]'), data.breakdown);
    renderDashboardTodos(view.querySelector('[data-todo-list]'), data.todos);
    renderDashboardActivities(view.querySelector('[data-activity-list]'), data.activities);
    renderDashboardQuickActions(view.querySelector('[data-quick-grid]'), data.quickActions);
    renderDashboardNotice(view.querySelector('[data-widget="notice"]'), data.notice);
    if (fallback) fallback.hidden = true;
    if (content) content.hidden = false;
  }

  function findDemoTodo(id) {
    var data = window.SRM_DEMO_DATA;
    if (!data || !Array.isArray(data.todos) || !id) return null;
    for (var i = 0; i < data.todos.length; i++) {
      if (data.todos[i] && data.todos[i].id === id) return data.todos[i];
    }
    return null;
  }

  function populateTodoDrawer(todo) {
    var drawer = document.getElementById('demo-detail-drawer');
    if (!drawer || !todo) return;
    var title = drawer.querySelector('#demo-detail-drawer-title');
    if (title) title.textContent = todo.title || '示例待办详情（DEMO）';
    var fields = drawer.querySelector('[data-detail-fields]');
    if (fields) {
      fields.textContent = '';
      var rows = [
        ['待办编号', todo.id],
        ['待办标题', todo.title],
        ['来源模块', todo.module],
        ['优先级', todo.priorityLabel],
        ['状态', todo.statusLabel],
        ['时间', todo.time]
      ];
      var dl = dashEl('dl', 'detail-list');
      rows.forEach(function (row) {
        var wrap = dashEl('div', 'detail-row');
        var dt = dashEl('dt', '');
        dt.textContent = row[0];
        wrap.appendChild(dt);
        var dd = dashEl('dd', '');
        dd.textContent = row[1] == null ? '—' : String(row[1]);
        wrap.appendChild(dd);
        dl.appendChild(wrap);
      });
      fields.appendChild(dl);
    }
    var desc = drawer.querySelector('[data-detail-desc]');
    if (desc) desc.textContent = todo.detail || '示例说明：该待办仅用于演示详情抽屉，不关联真实业务。';
  }

  /* ------------------------------------------------------------------------
     Loading / No-result / Wave 2 demo actions (static only)
     ------------------------------------------------------------------------ */
  function handleDemoAction(trigger) {
    var action = trigger.dataset.demoAction;
    if (action === 'reset-no-result') {
      var noResult = document.querySelector('[data-demo="no-result"]');
      if (noResult) {
        noResult.hidden = false;
        noResult.removeAttribute('hidden');
      }
      showToast(trigger.dataset.toastMessage || '示例反馈：重置示例筛选（静态演示，不执行真实查询）');
      return true;
    }
    if (action === 'new-demo') {
      openModal('demo-modal', trigger);
      return true;
    }
    if (action === 'open-todo') {
      var todo = findDemoTodo(trigger.dataset.todoId);
      if (!todo) return true;
      populateTodoDrawer(todo);
      openDrawer('demo-detail-drawer', trigger);
      return true;
    }
    if (action === 'quick-action') {
      var navId = trigger.dataset.targetNavId;
      var nav = null;
      document.querySelectorAll('[data-nav]').forEach(function (item) {
        if (!nav && item.dataset.navId === navId) nav = item;
      });
      if (nav) {
        handleSetView('placeholder', nav);
        if (isMobile()) closeSidebar();
        var labelNode = nav.querySelector('.nav-label');
        var label = labelNode ? labelNode.textContent.trim() : '示例模块';
        showToast('示例演示：已切换到' + label + '占位视图（UNVERIFIED）');
      }
      return true;
    }
    if (action === 'view-all-todos') {
      showToast('示例：仅展示演示待办列表（DEMO），不进入真实待办页面');
      return true;
    }
    if (action === 'load-more-activities') {
      showToast('示例：仅展示最近 5 条演示活动（DEMO），无更多演示数据');
      return true;
    }
    return false;
  }

  /* ------------------------------------------------------------------------
     Views & navigation · foundation <-> generic UNVERIFIED placeholder
     ------------------------------------------------------------------------ */
  function setView(viewName) {
    var views = document.querySelectorAll('[data-view]');
    var matched = false;
    Array.prototype.forEach.call(views, function (view) {
      var isMatch = view.dataset.view === viewName;
      view.hidden = !isMatch;
      view.classList.toggle('is-active', isMatch);
      if (isMatch) matched = true;
    });
    return matched;
  }

  function setActiveNav(item) {
    document.querySelectorAll('[data-nav]').forEach(function (nav) {
      var active = nav === item;
      nav.classList.toggle('is-active', active);
      if (active) {
        nav.setAttribute('aria-current', 'page');
      } else {
        nav.removeAttribute('aria-current');
      }
    });
  }

  function updateBreadcrumb(parentText, currentText) {
    var parent = document.querySelector('[data-breadcrumb-parent]');
    var current = document.querySelector('[data-breadcrumb-current]');
    if (parent) parent.textContent = parentText;
    if (current) current.textContent = currentText;
  }

  function setPlaceholderTitle(label) {
    document.querySelectorAll('[data-placeholder-title]').forEach(function (node) {
      node.textContent = label;
    });
  }

  function handleSetView(target, sourceNav) {
    if (target === 'dashboard') {
      var dashboardNav = document.querySelector('[data-nav][data-view-target="dashboard"]') || document.querySelector('[data-nav-id="home"]');
      if (dashboardNav) setActiveNav(dashboardNav);
      updateBreadcrumb('工作台', '首页概览');
      setView('dashboard');
      return;
    }
    if (target === 'foundation') {
      var foundationNav = document.querySelector('[data-nav][data-view-target="foundation"]');
      if (foundationNav) setActiveNav(foundationNav);
      updateBreadcrumb('设计系统', '设计基础');
      setView('foundation');
      return;
    }

    // Only the generic UNVERIFIED placeholder view exists for old-prototype
    // nav entries; never invent real business pages, fields or flows.
    var nav = sourceNav && sourceNav.dataset.viewTarget === 'placeholder' ? sourceNav : null;
    if (!nav) {
      nav = document.querySelector('[data-nav][data-view-target="placeholder"]');
    }

    if (nav) {
      setActiveNav(nav);
      var labelNode = nav.querySelector('.nav-label');
      var label = labelNode ? labelNode.textContent.trim() : '页面框架占位';
      var group = nav.dataset.navGroup || '未验证';
      setPlaceholderTitle(label);
      updateBreadcrumb(group, label + ' · 占位');
    }
    setView('placeholder');
  }

  function handleNavClick(item) {
    handleSetView(item.dataset.viewTarget, item);
    if (isMobile()) closeSidebar();
  }

  /* ------------------------------------------------------------------------
     Event wiring (delegated, DOM-ready safe)
     ------------------------------------------------------------------------ */
  function handleDocumentClick(event) {
    var targetEl = event.target;
    if (!targetEl) return;
    if (targetEl.nodeType !== 1) targetEl = targetEl.parentElement;
    if (!targetEl || typeof targetEl.closest !== 'function') return;

    var insideDropdown = targetEl.closest('[data-dropdown]');
    if (!insideDropdown) {
      // Click outside any open dropdown closes it without stealing focus.
      getOpenDropdowns().forEach(function (dropdown) {
        closeDropdown(dropdown, { restoreFocus: false });
      });
    }

    var dropdownItem = targetEl.closest('[data-dropdown-item]');
    if (dropdownItem) {
      var itemDropdown = dropdownItem.closest('[data-dropdown]');
      if (itemDropdown) {
        event.preventDefault();
        selectDropdownItem(dropdownItem, itemDropdown);
        return;
      }
    }

    var navItem = targetEl.closest('[data-nav]');
    if (navItem) {
      event.preventDefault();
      handleNavClick(navItem);
      return;
    }

    var demoActionTrigger = targetEl.closest('[data-demo-action]');
    if (demoActionTrigger) {
      if (handleDemoAction(demoActionTrigger)) {
        event.preventDefault();
        return;
      }
    }

    var componentSort = targetEl.closest('[data-component-sort]');
    if (componentSort) {
      event.preventDefault();
      handleComponentSort(componentSort);
      return;
    }

    var componentPage = targetEl.closest('[data-component-page]');
    if (componentPage) {
      event.preventDefault();
      handleComponentPage(componentPage);
      return;
    }

    var componentActionTrigger = targetEl.closest('[data-component-action]');
    if (componentActionTrigger) {
      if (handleComponentAction(componentActionTrigger)) {
        event.preventDefault();
        return;
      }
    }

    var trigger = targetEl.closest('[data-action]');
    if (!trigger) return;

    var action = trigger.dataset.action;
    if (action === 'toggle-dropdown') {
      event.preventDefault();
      var dropdown = trigger.closest('[data-dropdown]');
      if (dropdown) toggleDropdown(dropdown);
    } else if (action === 'toggle-sidebar') {
      event.preventDefault();
      toggleSidebar();
    } else if (action === 'close-sidebar') {
      event.preventDefault();
      closeSidebar();
    } else if (action === 'open-modal') {
      event.preventDefault();
      openModal(trigger.dataset.modalTarget || 'demo-modal', trigger);
    } else if (action === 'close-modal') {
      event.preventDefault();
      closeModal(trigger);
    } else if (action === 'open-drawer') {
      event.preventDefault();
      openDrawer(trigger.dataset.drawerTarget || 'demo-drawer', trigger);
    } else if (action === 'close-drawer') {
      event.preventDefault();
      closeDrawer(trigger);
    } else if (action === 'show-toast') {
      event.preventDefault();
      showToast(trigger.dataset.toastMessage || '示例反馈（静态原型）');
    } else if (action === 'set-view') {
      event.preventDefault();
      handleSetView(trigger.dataset.viewTarget, null);
    }
  }

  function handleDocumentKeydown(event) {
    if (handleDropdownKeydown(event)) return;

    if (event.key === 'Tab') {
      trapActiveOverlayFocus(event);
      return;
    }

    if (event.key === 'Escape' || event.key === 'Esc') {
      var modal = document.querySelector('.modal.is-open');
      if (modal) {
        event.preventDefault();
        closeModal(null);
        return;
      }
      var openDrawers = getOpenDrawers();
      if (openDrawers.length) {
        event.preventDefault();
        closeDrawer(null);
        return;
      }
      var openDropdowns = getOpenDropdowns();
      if (openDropdowns.length) {
        event.preventDefault();
        closeDropdown(openDropdowns[openDropdowns.length - 1], { restoreFocus: true });
        return;
      }
      if (shell && shell.classList.contains('is-sidebar-open')) {
        event.preventDefault();
        closeSidebar();
      }
    }
  }

  function handleDocumentSubmit(event) {
    // Demo only: never perform a real submission / network request.
    var form = event.target;
    if (!form || form.tagName !== 'FORM') return;
    event.preventDefault();
    var demoForm = getDemoForm(form);
    if (demoForm) {
      handleDemoFormSubmit(demoForm);
      return;
    }
    showToast('示例反馈：静态原型不提交真实数据');
  }

  function init() {
    if (shell) {
      shell.classList.remove('is-sidebar-open');
    }

    document.querySelectorAll('[data-action="open-modal"]').forEach(function (btn) {
      var targetId = btn.dataset.modalTarget || 'demo-modal';
      btn.setAttribute('aria-controls', targetId);
      btn.setAttribute('aria-expanded', 'false');
    });

    document.querySelectorAll('[data-action="open-drawer"]').forEach(function (btn) {
      var targetId = btn.dataset.drawerTarget || 'demo-drawer';
      btn.setAttribute('aria-controls', targetId);
      btn.setAttribute('aria-expanded', 'false');
    });

    document.querySelectorAll('.drawer').forEach(function (drawer) {
      drawer.hidden = true;
      drawer.dataset.open = 'false';
      drawer.classList.remove('is-open');
      syncDrawerTriggerState(drawer);
    });

    document.querySelectorAll('[data-dropdown]').forEach(function (dropdown) {
      var trigger = getDropdownTrigger(dropdown);
      var menu = getDropdownMenu(dropdown);
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      if (menu) {
        menu.hidden = true;
        menu.dataset.open = 'false';
      }
      dropdown.dataset.open = 'false';
      syncDropdownCardLayer(dropdown, false);
      syncDropdownSelectionFromLabel(dropdown);
    });

    bindDemoForms();
    bindComponentDemos();
    renderDashboard();

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleDocumentKeydown);
    document.addEventListener('submit', handleDocumentSubmit);

    if (mobileQuery && typeof mobileQuery.addEventListener === 'function') {
      mobileQuery.addEventListener('change', handleViewportChange);
    } else if (mobileQuery && typeof mobileQuery.addListener === 'function') {
      mobileQuery.addListener(handleViewportChange);
    }

    syncSidebarA11y();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
