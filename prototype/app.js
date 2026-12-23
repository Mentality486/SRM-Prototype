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

  function r5aDispatchClosed(name, target) {
    if (typeof window.CustomEvent !== 'function') return;
    document.dispatchEvent(new window.CustomEvent(name, {
      detail: { id: target && target.id ? target.id : '' }
    }));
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

  function openModal(targetId, trigger, options) {
    var target = document.getElementById(targetId || 'demo-modal');
    if (!target || !target.classList.contains('modal')) return;

    if (!target.classList.contains('is-open')) {
      // Mutual exclusion: close the right-side drawer before opening the modal.
      // Batch 4A: read-only notes opened from inside a detail drawer pass
      // { keepDrawer: true } so the parent Drawer stays underneath.
      if (!(options && options.keepDrawer)) {
        getOpenDrawers().forEach(function (drawer) {
          closeDrawer(null, { restoreFocus: false });
        });
      }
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

    // Shared confirm modal: every close path (cancel / Esc / backdrop / confirm)
    // restores the default message "mark-all-read" content so neither page can
    // leak its title/description/action into the other.
    if (target.id === 'confirm-modal') {
      r5SetConfirmContent('');
    }
    r5aDispatchClosed('r5a:modal-closed', target);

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
    r5aDispatchClosed('r5a:drawer-closed', target);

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
    var view = document.getElementById('view-design-demo');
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
      } else {
        showToast('示例演示：目标页面 ' + navId + ' 未找到（UNVERIFIED）');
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
     R5 Batch 1 · real IA shell, dashboard-real and message-real
     ------------------------------------------------------------------------ */
  function r5El(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  function r5Icon(symbolId, className) {
    var safe = typeof symbolId === 'string' && /^i-[a-z0-9-]+$/.test(symbolId) ? symbolId : 'i-grid';
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', className || 'icon');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#' + safe);
    svg.appendChild(use);
    return svg;
  }

  function r5DemoData() {
    var data = window.SRM_R5_BATCH1_DEMO;
    if (!data || typeof data !== 'object' || !data.meta || data.meta.isDemo !== true || !data.home || !data.messages) {
      return null;
    }
    return data;
  }

  function r5Navigation() {
    var nav = window.SRM_NAVIGATION_REAL;
    if (!nav || typeof nav !== 'object' || !Array.isArray(nav.groups)) return null;
    return nav;
  }

  function r5FlattenPages(nav) {
    var pages = [];
    if (!nav) return pages;
    nav.groups.forEach(function (group) {
      (group.items || []).forEach(function (item) {
        pages.push(Object.assign({}, item, { group: group.label, subgroup: '' }));
      });
      (group.subGroups || []).forEach(function (sub) {
        (sub.items || []).forEach(function (item) {
          pages.push(Object.assign({}, item, { group: group.label, subgroup: sub.label }));
        });
      });
    });
    return pages;
  }

  function r5PageByKey(pageKey) {
    var pages = r5FlattenPages(r5Navigation());
    for (var i = 0; i < pages.length; i++) {
      if (pages[i].pageKey === pageKey) return pages[i];
    }
    return null;
  }

  function r5MessageRecords() {
    var data = r5DemoData();
    if (!data || !Array.isArray(data.messages.records)) return null;
    return data.messages.records.map(function (record) {
      return Object.assign({}, record);
    });
  }

  function r5UnreadCount(records) {
    return (records || []).filter(function (r) { return r.status === 'unread'; }).length;
  }

  var r5State = {
    messages: null,
    filter: { messageType: '', readState: '' },
    page: 1,
    messageMode: 'list'
  };

  function r5Greeting() {
    var hour = new Date().getHours();
    if (hour < 6) return '夜深了，管理员（占位）';
    if (hour < 12) return '早上好，管理员（占位）';
    if (hour < 14) return '中午好，管理员（占位）';
    if (hour < 18) return '下午好，管理员（占位）';
    return '晚上好，管理员（占位）';
  }

  function r5SyncUnreadUI() {
    var count = r5UnreadCount(r5State.messages || []);
    var badge = document.querySelector('[data-unread-count]');
    var bell = document.querySelector('[data-action="go-messages"]');
    var text = document.querySelector('[data-r5-unread-text]');
    if (badge) {
      badge.textContent = String(count);
      badge.hidden = count === 0;
    }
    if (bell) bell.setAttribute('aria-label', '消息，未读 ' + count + ' 条（DEMO）');
    if (text) text.textContent = '未读 ' + count + '（DEMO）';
    var markBtn = document.querySelector('[data-r5-action="mark-all-read"]');
    if (markBtn) markBtn.disabled = count === 0;
  }

  function r5AddMenuItem(parent, item, group, subgroup) {
    var btn = r5El('button', 'nav-item');
    btn.type = 'button';
    btn.setAttribute('data-nav', '');
    btn.setAttribute('data-nav-id', item.pageKey);
    btn.setAttribute('data-page-key', item.pageKey);
    btn.setAttribute('data-nav-group', group);
    if (subgroup) btn.setAttribute('data-nav-subgroup', subgroup);
    btn.setAttribute('data-route', item.route);
    btn.setAttribute('data-perm', item.perm || '');
    btn.setAttribute('data-placeholder-title', item.label);
    var r5aEngine = window.SRM_R5ListEngine;
    var viewTarget = 'real-placeholder';
    if (item.pageKey === 'dashboard-index') viewTarget = 'dashboard-real';
    else if (item.pageKey === 'message-index') viewTarget = 'message-real';
    else if (item.pageKey === 'system-user') viewTarget = 'system-user';
    else if (r5aEngine && r5aEngine.has(item.pageKey)) viewTarget = item.pageKey;
    btn.setAttribute('data-view-target', viewTarget);
    btn.appendChild(r5Icon(item.icon, 'icon'));
    var label = r5El('span', 'nav-label');
    label.textContent = item.label;
    btn.appendChild(label);
    parent.appendChild(btn);
  }

  function r5AddGroup(parent, id, label, order, meta) {
    var wrap = r5El('div', 'nav-group');
    wrap.setAttribute('data-nav-group-id', id);
    var head = r5El('div', 'nav-group-title');
    var title = r5El('span', 'nav-group-label');
    title.textContent = label;
    head.appendChild(title);
    var metaEl = r5El('span', 'nav-meta');
    metaEl.textContent = meta || 'REAL';
    head.appendChild(metaEl);
    wrap.appendChild(head);
    parent.appendChild(wrap);
    return wrap;
  }

  function r5SortedGroupEntries(group) {
    var entries = [];
    (group.items || []).forEach(function (item, index) {
      entries.push({
        type: 'item',
        order: typeof item.order === 'number' ? item.order : index,
        index: entries.length,
        item: item
      });
    });
    (group.subGroups || []).forEach(function (sub, index) {
      entries.push({
        type: 'subgroup',
        order: typeof sub.order === 'number' ? sub.order : index,
        index: entries.length,
        sub: sub
      });
    });
    entries.sort(function (a, b) {
      if (a.order !== b.order) return a.order - b.order;
      return a.index - b.index;
    });
    return entries;
  }

  function r5RenderNavigation() {
    var navRoot = document.getElementById('real-nav');
    var designRoot = document.getElementById('design-nav');
    var nav = r5Navigation();
    if (!navRoot || !nav) return;
    navRoot.textContent = '';
    if (designRoot) designRoot.textContent = '';

    var designGroup = r5AddGroup(designRoot || navRoot, 'design-system', '设计系统', 0, 'PROPOSED');
    var foundation = r5El('button', 'nav-item');
    foundation.type = 'button';
    foundation.setAttribute('data-nav', '');
    foundation.setAttribute('data-nav-id', 'foundation');
    foundation.setAttribute('data-nav-group', '设计系统');
    foundation.setAttribute('data-view-target', 'foundation');
    foundation.appendChild(r5Icon('i-grid', 'icon'));
    var foundationLabel = r5El('span', 'nav-label');
    foundationLabel.textContent = '设计基础';
    foundation.appendChild(foundationLabel);
    designGroup.appendChild(foundation);
    var designDemo = r5El('button', 'nav-item');
    designDemo.type = 'button';
    designDemo.setAttribute('data-nav', '');
    designDemo.setAttribute('data-nav-id', 'design-demo');
    designDemo.setAttribute('data-nav-group', '设计系统');
    designDemo.setAttribute('data-view-target', 'design-demo');
    designDemo.appendChild(r5Icon('i-wallet', 'icon'));
    var designDemoLabel = r5El('span', 'nav-label');
    designDemoLabel.textContent = '设计演示(DEMO)';
    designDemo.appendChild(designDemoLabel);
    designGroup.appendChild(designDemo);

    nav.groups.forEach(function (group) {
      var wrap = r5AddGroup(navRoot, group.id, group.label, group.order, 'REAL');
      r5SortedGroupEntries(group).forEach(function (entry) {
        if (entry.type === 'item') {
          r5AddMenuItem(wrap, entry.item, group.label, '');
          return;
        }
        var sub = entry.sub;
        var subHead = r5El('div', 'nav-group-title');
        subHead.setAttribute('data-nav-subgroup-head', sub.id || '');
        var subLabel = r5El('span', 'nav-group-label');
        subLabel.textContent = sub.label;
        subHead.appendChild(subLabel);
        var subMeta = r5El('span', 'nav-meta');
        subMeta.textContent = 'SUB';
        subHead.appendChild(subMeta);
        wrap.appendChild(subHead);
        (sub.items || []).forEach(function (item) {
          r5AddMenuItem(wrap, item, group.label, sub.label);
        });
      });
    });
  }

  function r5RenderHome() {
    var view = document.getElementById('view-dashboard-real');
    var data = r5DemoData();
    if (!view || !data) return;
    var greeting = view.querySelector('[data-welcome-greeting]');
    var meta = view.querySelector('[data-welcome-meta]');
    if (greeting) greeting.textContent = r5Greeting();
    if (meta) meta.textContent = data.home.welcome.departmentLabel + ' · ' + data.home.welcome.lastLoginLabel + '（DEMO）';

    var quickWrap = view.querySelector('[data-quick-entries]');
    if (quickWrap) {
      quickWrap.textContent = '';
      data.home.quickEntries.forEach(function (entry) {
        var li = r5El('li', 'todo-row');
        var btn = r5El('button', 'quick-entry');
        btn.type = 'button';
        btn.setAttribute('data-quick-entry', entry.id);
        btn.setAttribute('data-target-page-key', entry.targetPageKey);
        btn.setAttribute('data-route', entry.route);
        btn.setAttribute('data-jump-verified', String(entry.jumpVerified));
        btn.appendChild(r5Icon(entry.icon, 'icon'));
        var label = r5El('span', 'quick-entry-label');
        label.textContent = entry.label;
        btn.appendChild(label);
        li.appendChild(btn);
        quickWrap.appendChild(li);
      });
    }

    var annWrap = view.querySelector('[data-announcements]');
    if (annWrap) {
      annWrap.textContent = '';
      data.home.announcements.forEach(function (ann) {
        var li = r5El('li', 'announcement-item');
        li.setAttribute('data-announcement-id', ann.id);
        var head = r5El('div', 'announcement-head');
        var tag = r5El('span', 'tag tag-info');
        var dot = r5El('span', 'tag-dot');
        dot.setAttribute('aria-hidden', 'true');
        tag.appendChild(dot);
        tag.appendChild(document.createTextNode(ann.type));
        var title = r5El('span', 'announcement-title');
        title.textContent = ann.title;
        head.appendChild(tag);
        head.appendChild(title);
        var date = r5El('span', 'announcement-date');
        date.textContent = ann.date;
        li.appendChild(head);
        li.appendChild(date);
        annWrap.appendChild(li);
      });
    }

    var moduleWrap = view.querySelector('[data-module-cards]');
    if (moduleWrap) {
      moduleWrap.textContent = '';
      data.home.modules.forEach(function (mod) {
        var card = r5El(mod.status === 'online' ? 'button' : 'div', 'module-card is-' + mod.status);
        card.setAttribute('data-module-card', mod.id);
        card.setAttribute('data-module-status', mod.status);
        if (mod.status === 'online') {
          card.type = 'button';
          card.setAttribute('data-default-page-key', mod.defaultPageKey);
          card.setAttribute('aria-label', mod.label + '，已上线，点击进入真实页面占位');
        } else {
          card.setAttribute('aria-disabled', 'true');
          card.setAttribute('aria-label', mod.label + '，规划中，不可导航');
        }
        var title = r5El('span', 'module-title');
        title.textContent = mod.label;
        card.appendChild(title);
        var tag = r5El('span', 'tag ' + (mod.status === 'online' ? 'tag-success' : 'tag-neutral'));
        var dot = r5El('span', 'tag-dot');
        dot.setAttribute('aria-hidden', 'true');
        tag.appendChild(dot);
        tag.appendChild(document.createTextNode(mod.statusLabel));
        card.appendChild(tag);
        var detail = r5El('span', 'module-detail');
        detail.textContent = mod.note + '（DEMO）';
        card.appendChild(detail);
        moduleWrap.appendChild(card);
      });
    }
  }

  function r5InitMessageFilters() {
    var data = r5DemoData();
    if (!data) return;
    var typeSel = document.getElementById('message-filter-type');
    var stateSel = document.getElementById('message-filter-state');
    function fill(select, options) {
      if (!select) return;
      select.textContent = '';
      options.forEach(function (opt) {
        var o = document.createElement('option');
        o.value = opt.value;
        o.textContent = opt.label;
        select.appendChild(o);
      });
    }
    fill(typeSel, data.messages.filters.messageType);
    fill(stateSel, data.messages.filters.readState);
  }

  function r5FilteredMessages() {
    var records = r5State.messages || [];
    var kw = r5State.filter;
    return records.filter(function (record) {
      if (kw.messageType && record.type !== kw.messageType) return false;
      if (kw.readState && record.status !== kw.readState) return false;
      return true;
    });
  }

  function r5RenderPagination(totalPages) {
    var nav = document.querySelector('[data-r5-pagination="messages"]');
    if (!nav) return;
    nav.textContent = '';
    function make(label, value, disabled, current) {
      var btn = r5El('button', 'page-btn');
      btn.type = 'button';
      btn.textContent = label;
      btn.setAttribute('data-r5-page', value);
      if (disabled) btn.disabled = true;
      if (current) {
        btn.classList.add('is-current');
        btn.setAttribute('aria-current', 'page');
      }
      return btn;
    }
    nav.appendChild(make('‹', 'prev', r5State.page <= 1, false));
    for (var i = 1; i <= totalPages; i++) {
      nav.appendChild(make(String(i), String(i), false, i === r5State.page));
    }
    nav.appendChild(make('›', 'next', r5State.page >= totalPages, false));
    var jumpForm = r5El('form', 'r5-jump-form');
    jumpForm.setAttribute('data-r5-jump-form', '');
    var input = r5El('input', 'input');
    input.type = 'number';
    input.min = '1';
    input.max = String(Math.max(1, totalPages));
    input.value = String(r5State.page);
    input.setAttribute('aria-label', '前往页码（DEMO）');
    input.setAttribute('data-r5-jump-input', '');
    var jumpBtn = r5El('button', 'btn btn-secondary btn-sm');
    jumpBtn.type = 'submit';
    jumpBtn.textContent = '前往';
    jumpBtn.setAttribute('data-r5-action', 'jump-page');
    jumpForm.appendChild(input);
    jumpForm.appendChild(jumpBtn);
    nav.appendChild(jumpForm);
  }

  function r5SyncMessageMode(hasRows) {
    var view = document.getElementById('view-message-real');
    if (!view) return;
    var mode = r5State.messageMode || 'list';
    var table = view.querySelector('.table-scroll');
    var noResult = view.querySelector('[data-r5-no-result]');
    var loading = view.querySelector('[data-r5-loading]');
    var error = view.querySelector('[data-r5-error]');
    var pagination = view.querySelector('[data-r5-pagination]');
    var pageMeta = view.querySelector('[data-r5-page-meta]');
    var isState = mode === 'loading' || mode === 'error';
    if (table) table.hidden = isState || !hasRows;
    if (noResult) noResult.hidden = isState || hasRows;
    if (loading) loading.hidden = mode !== 'loading';
    if (error) error.hidden = mode !== 'error';
    if (pagination) pagination.hidden = isState;
    if (pageMeta && mode === 'loading') pageMeta.textContent = '加载中（示例）';
    if (pageMeta && mode === 'error') pageMeta.textContent = '加载失败（示例）';
  }

  function r5SetMessageMode(mode) {
    r5State.messageMode = mode === 'loading' || mode === 'error' ? mode : 'list';
    if (r5State.messageMode === 'list') {
      r5State.page = 1;
    }
    r5RenderMessages();
  }

  function r5RenderMessages() {
    var data = r5DemoData();
    var view = document.getElementById('view-message-real');
    if (!data || !view) return;
    r5State.messages = r5State.messages || r5MessageRecords();
    var filtered = r5FilteredMessages();
    var pageSize = Number(data.messages.pageSize) || 10;
    var totalPages = filtered.length ? Math.ceil(filtered.length / pageSize) : 0;
    if (totalPages > 0 && r5State.page > totalPages) r5State.page = totalPages;
    if (totalPages === 0) r5State.page = 1;
    var start = (r5State.page - 1) * pageSize;
    var pageRows = filtered.slice(start, start + pageSize);

    var tbody = view.querySelector('[data-r5-tbody]');
    if (tbody) {
      tbody.textContent = '';
      pageRows.forEach(function (record) {
        var tr = r5El('tr');
        tr.setAttribute('data-message-id', record.id);
        var statusTd = r5El('td');
        var statusTag = r5El('span', 'tag ' + (record.status === 'unread' ? 'tag-info' : 'tag-neutral'));
        var dot = r5El('span', 'tag-dot');
        dot.setAttribute('aria-hidden', 'true');
        statusTag.appendChild(dot);
        statusTag.appendChild(document.createTextNode(record.statusLabel));
        statusTd.appendChild(statusTag);
        tr.appendChild(statusTd);
        var titleTd = r5El('td');
        titleTd.textContent = record.title;
        tr.appendChild(titleTd);
        var typeTd = r5El('td');
        var typeTag = r5El('span', 'tag ' + (record.type === 'todo' ? 'tag-warning' : 'tag-info'));
        var typeDot = r5El('span', 'tag-dot');
        typeDot.setAttribute('aria-hidden', 'true');
        typeTag.appendChild(typeDot);
        typeTag.appendChild(document.createTextNode(record.typeLabel));
        typeTd.appendChild(typeTag);
        tr.appendChild(typeTd);
        var senderTd = r5El('td');
        senderTd.textContent = record.sender || '—';
        tr.appendChild(senderTd);
        var timeTd = r5El('td');
        timeTd.textContent = record.time;
        tr.appendChild(timeTd);
        tbody.appendChild(tr);
      });
    }

    var count = view.querySelector('[data-r5-count]');
    if (count) count.textContent = '共 ' + filtered.length + ' 条示例（DEMO）';
    var pageMeta = view.querySelector('[data-r5-page-meta]');
    if (pageMeta) {
      pageMeta.textContent = totalPages === 0
        ? '第 0/0 页 · 10 条/页（DEMO）'
        : '第 ' + r5State.page + '/' + totalPages + ' 页 · 10 条/页（DEMO）';
    }
    r5RenderPagination(totalPages);
    r5SyncMessageMode(filtered.length !== 0);
    r5SyncUnreadUI();
  }

  function r5ApplyMessageFilter(form) {
    if (!form) return;
    var typeSel = form.elements.messageType;
    var stateSel = form.elements.readState;
    r5State.filter.messageType = typeSel ? typeSel.value : '';
    r5State.filter.readState = stateSel ? stateSel.value : '';
    r5State.page = 1;
    r5State.messageMode = 'list';
    r5RenderMessages();
  }

  function r5ResetMessageFilter(form) {
    if (form) {
      var typeSel = form.elements.messageType;
      var stateSel = form.elements.readState;
      if (typeSel) typeSel.value = '';
      if (stateSel) stateSel.value = '';
    }
    r5State.filter = { messageType: '', readState: '' };
    r5State.page = 1;
    r5State.messageMode = 'list';
    r5RenderMessages();
  }

  function r5SetPlaceholder(nav) {
    if (!nav) return;
    if (nav.nodeType === 1 && nav.dataset) {
      var element = nav;
      nav = Object.assign({}, nav.dataset, { element: element });
      nav.label = nav.placeholderTitle || nav.label || '真实页面';
      nav.group = nav.navGroup || nav.group || '系统管理';
      nav.subgroup = nav.navSubgroup || nav.subgroup || '';
    }
    var view = document.getElementById('view-real-placeholder');
    var title = view ? view.querySelector('[data-real-placeholder-title]') : null;
    var route = view ? view.querySelector('[data-real-route]') : null;
    var perm = view ? view.querySelector('[data-real-perm]') : null;
    if (title) title.textContent = nav.label || '真实页面';
    if (route) route.textContent = nav.route || '/';
    if (perm) perm.textContent = nav.perm || '（空）';
    setActiveNav(nav.element || null);
    updateBreadcrumb(nav.group || '系统管理', (nav.subgroup ? nav.subgroup + ' / ' : '') + (nav.label || '真实页面'));
    setView('real-placeholder');
  }

  function r5NavigateToPageKey(pageKey, sourceLabel) {
    var item = r5PageByKey(pageKey);
    if (!item) {
      showToast('示例演示：目标页面 ' + pageKey + ' 未找到（UNVERIFIED）');
      return false;
    }
    var nav = document.querySelector('[data-nav][data-page-key="' + pageKey + '"]');
    if (nav) handleNavClick(nav);
    showToast('示例演示：已切换到' + (sourceLabel || item.label) + '占位视图（UNVERIFIED）');
    return true;
  }

  function r5HandleAction(action, trigger) {
    if (action === 'go-messages') {
      var msgNav = document.querySelector('[data-nav][data-page-key="message-index"]');
      if (msgNav) handleNavClick(msgNav);
      return true;
    }
    if (action === 'go-foundation') {
      var foundationNav = document.querySelector('[data-nav][data-view-target="foundation"]');
      if (foundationNav) handleNavClick(foundationNav);
      return true;
    }
    if (action === 'show-message-loading') {
      r5SetMessageMode('loading');
      return true;
    }
    if (action === 'show-message-error') {
      r5SetMessageMode('error');
      return true;
    }
    if (action === 'retry-messages') {
      r5State.messageMode = 'list';
      r5RenderMessages();
      showToast('示例：已重试加载（静态演示，不发起真实请求）');
      return true;
    }
    if (action === 'confirm-mark-all-read') {
      r5State.messages = (r5State.messages || []).map(function (record) {
        var copy = Object.assign({}, record);
        if (copy.status === 'unread') {
          copy.status = 'read';
          copy.statusLabel = '已读';
        }
        return copy;
      });
      closeModal(trigger);
      r5RenderMessages();
      showToast('示例：已将全部 DEMO 消息标记为已读（不写入真实数据）');
      return true;
    }
    return false;
  }

  function r5ApplyUserFilter(form) {
    if (!form) return;
    var account = form.elements.account;
    var name = form.elements.name;
    var status = form.elements.status;
    r5UserState.filters.account = account ? account.value : '';
    r5UserState.filters.name = name ? name.value : '';
    r5UserState.filters.status = status ? status.value : '';
    r5UserState.page = 1;
    r5UserState.mode = 'list';
    r5RenderSystemUser();
  }

  function r5ResetUserFilter(form) {
    if (form) {
      var account = form.elements.account;
      var name = form.elements.name;
      var status = form.elements.status;
      if (account) account.value = '';
      if (name) name.value = '';
      if (status) status.value = '';
    }
    r5UserState.filters = { account: '', name: '', status: '' };
    r5UserState.deptId = '';
    r5UserState.page = 1;
    r5UserState.mode = 'list';
    r5SyncDeptTreeSelection();
    r5RenderSystemUser();
  }

  function r5HandleDemoAction(trigger) {
    var action = trigger.dataset ? trigger.dataset.r5Action : '';
    if (trigger.tagName === 'FORM' && trigger.hasAttribute('data-r5-jump-form')) action = 'jump-page';
    if (action === 'go-messages') {
      var msgNav = document.querySelector('[data-nav][data-page-key="message-index"]');
      if (msgNav) handleNavClick(msgNav);
      return true;
    }
    if (action === 'query-messages') {
      r5ApplyMessageFilter(trigger.form);
      return true;
    }
    if (action === 'reset-messages') {
      var resetForm = trigger.form || document.querySelector('form[data-r5-filter="messages"]');
      r5ResetMessageFilter(resetForm);
      return true;
    }
    if (action === 'mark-all-read') {
      if (trigger.disabled) return true;
      r5SetConfirmContent('');
      openModal('confirm-modal', trigger);
      return true;
    }
    if (action === 'open-user-modal') {
      r5OpenUserModal(trigger);
      return true;
    }
    if (action === 'query-system-user') {
      r5ApplyUserFilter(trigger.form);
      return true;
    }
    if (action === 'reset-system-user') {
      r5ResetUserFilter(trigger.form || document.querySelector('form[data-r5-filter="system-user"]'));
      return true;
    }
    if (action === 'select-dept') {
      r5SelectDept(trigger.getAttribute('data-dept-id'));
      return true;
    }
    if (action === 'toggle-dept-node') {
      r5ToggleDeptNode(trigger);
      return true;
    }
    if (action === 'dept-add-demo' || action === 'dept-delete-demo') {
      showToast('静态演示：部门增删未采集（UNVERIFIED），不执行真实操作');
      return true;
    }
    if (action === 'toggle-dept-tree') {
      var layout = document.querySelector('#view-system-user [data-user-layout]');
      var open = layout && !layout.classList.contains('is-dept-open');
      if (layout) layout.classList.toggle('is-dept-open', !!open);
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        var firstItem = document.querySelector('#view-system-user [data-dept-tree-host] .dept-tree-item');
        if (firstItem) firstItem.focus();
      }
      return true;
    }
    if (action === 'close-dept-tree') {
      r5CloseDeptPanel(true);
      return true;
    }
    if (action === 'edit-user') {
      openModal('user-note-modal', trigger);
      return true;
    }
    if (action === 'reset-password' || action === 'delete-user') {
      var uid = trigger.getAttribute('data-user-id');
      var user = (r5UserState.users || []).filter(function (u) { return String(u.id) === uid; })[0];
      if (!user) return true;
      r5SetConfirmContent(action === 'reset-password' ? 'reset-password' : 'delete-user', user);
      openModal('confirm-modal', trigger);
      return true;
    }
    if (action === 'confirm-reset-password') {
      closeModal(trigger);
      showToast('示例反馈：重置密码为静态演示（不执行真实操作）');
      r5SetConfirmContent('');
      return true;
    }
    if (action === 'confirm-delete-user') {
      var delId = r5UserConfirm.userId;
      r5UserState.users = (r5UserState.users || []).filter(function (u) { return String(u.id) !== delId; });
      closeModal(trigger);
      r5UserState.mode = 'list';
      r5RenderSystemUser();
      showToast('示例反馈：已从本地 DEMO 数据移除（不执行真实删除）');
      r5SetConfirmContent('');
      return true;
    }
    if (action === 'show-user-loading') {
      r5UserState.mode = 'loading';
      r5RenderSystemUser();
      return true;
    }
    if (action === 'show-user-empty') {
      r5UserState.mode = 'empty';
      r5RenderSystemUser();
      return true;
    }
    if (action === 'show-user-error') {
      r5UserState.mode = 'error';
      r5RenderSystemUser();
      return true;
    }
    if (action === 'retry-system-user') {
      r5UserState.mode = 'list';
      r5RenderSystemUser();
      showToast('示例：已恢复本地 DEMO 用户列表（静态演示）');
      return true;
    }
    if (action === 'jump-user-page') {
      var jumpForm = trigger.form || document.querySelector('[data-r5-user-jump-form]');
      var uinput = jumpForm ? jumpForm.querySelector('[data-r5-user-jump-input]') : null;
      var unum = uinput ? parseInt(uinput.value, 10) : 1;
      var utotalPages = Math.max(1, Math.ceil(r5FilteredUsers().length / (r5UserState.pageSize || 10)));
      r5UserState.page = Math.min(utotalPages, Math.max(1, isFinite(unum) ? unum : 1));
      r5UserState.mode = 'list';
      r5RenderSystemUser();
      return true;
    }
    if (trigger.tagName === 'FORM' && trigger.hasAttribute('data-r5-user-jump-form')) {
      return r5HandleDemoAction(document.querySelector('[data-r5-action="jump-user-page"]') || trigger);
    }
    if (trigger.tagName === 'FORM' && trigger.hasAttribute('data-r5-jump-form')) {
      var input = trigger.querySelector('[data-r5-jump-input]');
      var num = input ? parseInt(input.value, 10) : 1;
      var data = r5DemoData();
      var pageSize = data ? Number(data.messages.pageSize) || 10 : 10;
      var totalPages = Math.max(1, Math.ceil(r5FilteredMessages().length / pageSize));
      r5State.page = Math.min(totalPages, Math.max(1, isFinite(num) ? num : 1));
      r5State.messageMode = 'list';
      r5RenderMessages();
      return true;
    }
    return r5HandleAction(action, trigger);
  }

  function r5HandleClick(targetEl) {
    var quick = targetEl.closest('[data-quick-entry]');
    if (quick) {
      r5NavigateToPageKey(quick.getAttribute('data-target-page-key'), quick.textContent.trim());
      return true;
    }
    var module = targetEl.closest('[data-module-card][data-module-status="online"]');
    if (module) {
      r5NavigateToPageKey(module.getAttribute('data-default-page-key'), module.querySelector('.module-title') ? module.querySelector('.module-title').textContent.trim() : '');
      return true;
    }
    var suPageBtn = targetEl.closest('[data-r5-pagination="system-user"] [data-r5-page]');
    if (suPageBtn && !suPageBtn.disabled) {
      var uTotalPages = Math.max(1, Math.ceil(r5FilteredUsers().length / (r5UserState.pageSize || 10)));
      var uvalue = suPageBtn.getAttribute('data-r5-page');
      if (uvalue === 'prev') r5UserState.page = Math.max(1, r5UserState.page - 1);
      else if (uvalue === 'next') r5UserState.page = Math.min(uTotalPages, r5UserState.page + 1);
      else r5UserState.page = Math.min(uTotalPages, Math.max(1, parseInt(uvalue, 10) || 1));
      r5UserState.mode = 'list';
      r5RenderSystemUser();
      return true;
    }
    var pageBtn = targetEl.closest('[data-r5-page]');
    if (pageBtn && !pageBtn.disabled) {
      var data = r5DemoData();
      var pageSize = data ? Number(data.messages.pageSize) || 10 : 10;
      var totalPages = Math.max(1, Math.ceil(r5FilteredMessages().length / pageSize));
      var value = pageBtn.getAttribute('data-r5-page');
      if (value === 'prev') r5State.page = Math.max(1, r5State.page - 1);
      else if (value === 'next') r5State.page = Math.min(totalPages, r5State.page + 1);
      else r5State.page = Math.min(totalPages, Math.max(1, parseInt(value, 10) || 1));
      r5State.messageMode = 'list';
      r5RenderMessages();
      return true;
    }
    return false;
  }

  /* ------------------------------------------------------------------------
     R5 Batch 2.1 · system-user page (DEMO data, local state only)
     ------------------------------------------------------------------------ */
  var r5UserState = {
    users: null,
    filters: { account: '', name: '', status: '' },
    deptId: '',
    collapsed: {},
    page: 1,
    pageSize: 10,
    mode: 'list'
  };
  var r5UserConfirm = { mode: '', userId: '' };

  function r5UserDemo() {
    var data = window.SRM_R5_BATCH2_DEMO;
    if (!data || typeof data !== 'object' || !data.meta || data.meta.isDemo !== true || !data.systemUser) {
      return null;
    }
    return data;
  }

  function r5UserView() {
    return document.getElementById('view-system-user');
  }

  function r5UserRecords() {
    var data = r5UserDemo();
    if (!data || !Array.isArray(data.systemUser.users)) return [];
    return data.systemUser.users.map(function (user) {
      return Object.assign({}, user);
    });
  }

  function r5UserDeptById(id) {
    var data = r5UserDemo();
    if (!data) return null;
    var depts = data.systemUser.departments || [];
    for (var i = 0; i < depts.length; i++) {
      if (depts[i].id === id) return depts[i];
    }
    return null;
  }

  function r5UserDeptDescendants(id) {
    var result = {};
    if (!id) return result;
    result[id] = true;
    var dept = r5UserDeptById(id);
    if (!dept) return result;
    (dept.children || []).forEach(function (childId) {
      var childSet = r5UserDeptDescendants(childId);
      Object.keys(childSet).forEach(function (key) { result[key] = true; });
    });
    return result;
  }

  function r5FilteredUsers() {
    var users = r5UserState.users || [];
    var f = r5UserState.filters;
    var allowedDepts = r5UserState.deptId ? r5UserDeptDescendants(r5UserState.deptId) : null;
    var account = f.account.trim().toLowerCase();
    var name = f.name.trim().toLowerCase();
    return users.filter(function (user) {
      if (account && String(user.account || '').toLowerCase().indexOf(account) === -1) return false;
      if (name && String(user.name || '').toLowerCase().indexOf(name) === -1) return false;
      if (f.status && String(user.status) !== f.status) return false;
      if (allowedDepts && !allowedDepts[user.deptId]) return false;
      return true;
    });
  }

  function r5SyncUserMode(hasRows) {
    var view = r5UserView();
    if (!view) return;
    var mode = r5UserState.mode || 'list';
    var table = view.querySelector('[data-r5-table-wrap="system-user"]');
    var noResult = view.querySelector('[data-r5-user-no-result]');
    var loading = view.querySelector('[data-r5-user-loading]');
    var empty = view.querySelector('[data-r5-user-empty]');
    var error = view.querySelector('[data-r5-user-error]');
    var pagination = view.querySelector('[data-r5-pagination="system-user"]');
    var pageMeta = view.querySelector('[data-r5-page-meta]');
    var count = view.querySelector('[data-r5-count]');
    var isList = mode === 'list';
    if (table) table.hidden = !isList || !hasRows;
    if (noResult) noResult.hidden = !(isList && !hasRows);
    if (loading) loading.hidden = mode !== 'loading';
    if (empty) empty.hidden = mode !== 'empty';
    if (error) error.hidden = mode !== 'error';
    if (pagination) pagination.hidden = !isList || !hasRows;
    if (pageMeta) {
      if (mode === 'loading') pageMeta.textContent = '加载中（示例）';
      else if (mode === 'error') pageMeta.textContent = '加载失败（示例）';
      else if (mode === 'empty') pageMeta.textContent = '暂无示例数据';
    }
    if (count && mode === 'loading') count.textContent = '加载中（示例）';
    if (count && mode === 'error') count.textContent = '加载失败（示例）';
    if (count && mode === 'empty') count.textContent = '共 0 条示例（DEMO）';
  }

  function r5RenderUserPagination(totalPages) {
    var nav = document.querySelector('[data-r5-pagination="system-user"]');
    if (!nav) return;
    nav.textContent = '';
    function make(label, value, disabled, current) {
      var btn = r5El('button', 'page-btn');
      btn.type = 'button';
      btn.textContent = label;
      btn.setAttribute('data-r5-page', value);
      if (disabled) btn.disabled = true;
      if (current) {
        btn.classList.add('is-current');
        btn.setAttribute('aria-current', 'page');
      }
      return btn;
    }
    nav.appendChild(make('‹', 'prev', r5UserState.page <= 1 || totalPages === 0, false));
    for (var i = 1; i <= totalPages; i++) {
      nav.appendChild(make(String(i), String(i), false, i === r5UserState.page));
    }
    nav.appendChild(make('›', 'next', r5UserState.page >= totalPages || totalPages === 0, false));
    var jumpForm = r5El('form', 'r5-jump-form');
    jumpForm.setAttribute('data-r5-user-jump-form', '');
    var input = r5El('input', 'input');
    input.type = 'number';
    input.min = '1';
    input.max = String(Math.max(1, totalPages));
    input.value = String(r5UserState.page);
    input.setAttribute('aria-label', '前往页码（用户列表 DEMO）');
    input.setAttribute('data-r5-user-jump-input', '');
    var jumpBtn = r5El('button', 'btn btn-secondary btn-sm');
    jumpBtn.type = 'submit';
    jumpBtn.textContent = '前往';
    jumpBtn.setAttribute('data-r5-action', 'jump-user-page');
    jumpForm.appendChild(input);
    jumpForm.appendChild(jumpBtn);
    nav.appendChild(jumpForm);
  }

  function r5RenderSystemUser() {
    var data = r5UserDemo();
    var view = r5UserView();
    if (!data || !view) return;
    if (!r5UserState.users) r5UserState.users = r5UserRecords();
    if (!r5UserState.pageSize) r5UserState.pageSize = Number(data.systemUser.pageSize) || 10;
    var filtered = r5FilteredUsers();
    var pageSize = r5UserState.pageSize;
    var totalPages = filtered.length ? Math.ceil(filtered.length / pageSize) : 0;
    if (totalPages === 0) r5UserState.page = 1;
    else if (r5UserState.page > totalPages) r5UserState.page = totalPages;
    else if (r5UserState.page < 1) r5UserState.page = 1;
    var page = r5UserState.page;
    var start = (page - 1) * pageSize;
    var pageRows = filtered.slice(start, start + pageSize);

    var tbody = view.querySelector('[data-r5-user-tbody]');
    if (tbody) {
      tbody.textContent = '';
      pageRows.forEach(function (user) {
        var tr = r5El('tr');
        tr.setAttribute('data-user-id', String(user.id));
        var idTd = r5El('td', 'cell-numeric');
        idTd.textContent = String(user.id);
        tr.appendChild(idTd);
        var accountTd = r5El('td');
        var accountSpan = r5El('span', 'cell-primary');
        accountSpan.textContent = user.account;
        accountSpan.title = user.account;
        accountTd.appendChild(accountSpan);
        tr.appendChild(accountTd);
        var nameTd = r5El('td');
        nameTd.textContent = user.name;
        nameTd.title = user.name;
        tr.appendChild(nameTd);
        var deptTd = r5El('td');
        deptTd.textContent = user.deptLabel || '—';
        deptTd.title = user.deptLabel || '—';
        tr.appendChild(deptTd);
        var phoneTd = r5El('td', 'cell-numeric');
        phoneTd.textContent = user.phone || '—';
        tr.appendChild(phoneTd);
        var statusTd = r5El('td');
        var statusTag = r5El('span', 'tag ' + (user.status === '0' ? 'tag-success' : 'tag-neutral'));
        var dot = r5El('span', 'tag-dot');
        dot.setAttribute('aria-hidden', 'true');
        statusTag.appendChild(dot);
        statusTag.appendChild(document.createTextNode(user.statusLabel || '示例状态'));
        statusTd.appendChild(statusTag);
        tr.appendChild(statusTd);
        var createdTd = r5El('td', 'cell-numeric');
        createdTd.textContent = user.createdAt || '—';
        tr.appendChild(createdTd);
        var actionTd = r5El('td', 'is-actions');
        var editBtn = r5El('button', 'link-btn');
        editBtn.type = 'button';
        editBtn.textContent = '编辑';
        editBtn.setAttribute('data-r5-action', 'edit-user');
        editBtn.setAttribute('data-user-id', String(user.id));
        var resetBtn = r5El('button', 'link-btn link-btn--warn');
        resetBtn.type = 'button';
        resetBtn.textContent = '重置密码';
        resetBtn.setAttribute('data-r5-action', 'reset-password');
        resetBtn.setAttribute('data-user-id', String(user.id));
        var delBtn = r5El('button', 'link-btn link-btn--danger');
        delBtn.type = 'button';
        delBtn.textContent = '删除';
        delBtn.setAttribute('data-r5-action', 'delete-user');
        delBtn.setAttribute('data-user-id', String(user.id));
        actionTd.appendChild(editBtn);
        actionTd.appendChild(resetBtn);
        actionTd.appendChild(delBtn);
        tr.appendChild(actionTd);
        tbody.appendChild(tr);
      });
    }

    var count = view.querySelector('[data-r5-count]');
    if (count && r5UserState.mode === 'list') count.textContent = '共 ' + filtered.length + ' 条示例（DEMO）';
    var pageMeta = view.querySelector('[data-r5-page-meta]');
    if (pageMeta && r5UserState.mode === 'list') {
      pageMeta.textContent = totalPages === 0
        ? '第 0/0 页 · 10 条/页（DEMO）'
        : '第 ' + page + '/' + totalPages + ' 页 · 10 条/页（DEMO）';
    }
    r5RenderUserPagination(totalPages);
    r5SyncUserMode(filtered.length !== 0);
  }

  function r5SyncDeptTreeSelection() {
    var host = document.querySelector('#view-system-user [data-dept-tree-host]');
    if (!host) return;
    host.querySelectorAll('.dept-tree-item').forEach(function (item) {
      var selected = (item.getAttribute('data-dept-id') || '') === (r5UserState.deptId || '');
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
  }

  function r5DeptNodeHtml(node, depth, output) {
    var hasChildren = (node.children || []).length > 0;
    var collapsed = !!r5UserState.collapsed[node.id];
    var selected = (r5UserState.deptId || '') === node.id;
    var li = r5El('li', 'dept-tree-node');
    li.setAttribute('role', 'none');
    li.setAttribute('data-dept-node', node.id);
    var row = r5El('div', 'dept-node-row');
    row.style.setProperty('--dept-depth', String(depth));
    var item = r5El('button', 'dept-tree-item' + (selected ? ' is-selected' : ''));
    item.type = 'button';
    item.setAttribute('role', 'treeitem');
    item.setAttribute('data-dept-id', node.id);
    item.setAttribute('data-r5-action', 'select-dept');
    item.setAttribute('aria-selected', selected ? 'true' : 'false');
    if (hasChildren) item.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    item.textContent = node.label;
    row.appendChild(item);
    if (hasChildren) {
      var toggle = r5El('button', 'dept-toggle-node');
      toggle.type = 'button';
      toggle.setAttribute('data-r5-action', 'toggle-dept-node');
      toggle.setAttribute('data-dept-id', node.id);
      toggle.setAttribute('aria-label', (collapsed ? '展开' : '收起') + node.label);
      toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      toggle.textContent = collapsed ? '+' : '−';
      row.appendChild(toggle);
    }
    var del = r5El('button', 'dept-delete-btn');
    del.type = 'button';
    del.setAttribute('data-r5-action', 'dept-delete-demo');
    del.setAttribute('data-dept-id', node.id);
    del.setAttribute('aria-label', '删除部门（演示）：' + node.label);
    del.setAttribute('aria-disabled', 'true');
    del.setAttribute('title', '删除部门（演示，不执行真实操作）');
    del.appendChild(r5Icon('i-x', 'icon'));
    row.appendChild(del);
    li.appendChild(row);
    output.appendChild(li);
    if (hasChildren) {
      var sub = r5El('ul', 'dept-children');
      sub.setAttribute('role', 'group');
      if (collapsed) sub.hidden = true;
      node.children.forEach(function (childId) {
        var child = r5UserDeptById(childId);
        if (child) r5DeptNodeHtml(child, depth + 1, sub);
      });
      li.appendChild(sub);
    }
    return li;
  }

  function r5RenderDeptTree() {
    var view = r5UserView();
    var data = r5UserDemo();
    if (!view || !data) return;
    var host = view.querySelector('[data-dept-tree-host]');
    if (!host) return;
    host.textContent = '';
    var tree = r5El('ul', 'dept-tree');
    tree.setAttribute('role', 'tree');
    tree.setAttribute('aria-label', '部门树（DEMO 演示数据）');
    var allLi = r5El('li', 'dept-tree-node');
    allLi.setAttribute('role', 'none');
    var allRow = r5El('div', 'dept-node-row');
    allRow.style.setProperty('--dept-depth', '0');
    var allItem = r5El('button', 'dept-tree-item' + (!r5UserState.deptId ? ' is-selected' : ''));
    allItem.type = 'button';
    allItem.setAttribute('role', 'treeitem');
    allItem.setAttribute('data-dept-id', '');
    allItem.setAttribute('data-r5-action', 'select-dept');
    allItem.setAttribute('aria-selected', !r5UserState.deptId ? 'true' : 'false');
    allItem.textContent = '全部';
    allRow.appendChild(allItem);
    allLi.appendChild(allRow);
    tree.appendChild(allLi);
    var root = null;
    var depts = data.systemUser.departments || [];
    for (var i = 0; i < depts.length; i++) {
      if (!depts[i].parent) { root = depts[i]; break; }
    }
    if (root) r5DeptNodeHtml(root, 0, tree);
    host.appendChild(tree);
    r5SyncDeptTreeSelection();
  }

  function r5SelectDept(deptId) {
    r5UserState.deptId = deptId || '';
    r5UserState.page = 1;
    r5UserState.mode = 'list';
    r5SyncDeptTreeSelection();
    r5RenderSystemUser();
  }

  function r5ToggleDeptNode(button) {
    var id = button.getAttribute('data-dept-id');
    if (!id) return;
    var li = button.closest('[data-dept-node]');
    if (!li) return;
    var sub = li.querySelector(':scope > .dept-children');
    var item = li.querySelector(':scope > .dept-node-row > .dept-tree-item');
    if (!sub) return;
    var collapsed = !sub.hidden;
    sub.hidden = collapsed;
    button.textContent = collapsed ? '+' : '−';
    button.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    button.setAttribute('aria-label', (collapsed ? '展开' : '收起') + (item ? item.textContent : ''));
    if (item) item.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    r5UserState.collapsed[id] = collapsed;
  }

  function r5InitUserSelects() {
    var data = r5UserDemo();
    if (!data) return;
    var statusSel = document.getElementById('su-filter-status');
    if (statusSel) {
      statusSel.textContent = '';
      data.systemUser.filters.status.forEach(function (opt) {
        var o = document.createElement('option');
        o.value = opt.value;
        o.textContent = opt.label;
        statusSel.appendChild(o);
      });
    }
    var deptSel = document.getElementById('user-form-dept');
    if (deptSel) {
      deptSel.textContent = '';
      var ph = document.createElement('option');
      ph.value = '';
      ph.textContent = '请选择（DEMO 选项）';
      deptSel.appendChild(ph);
      data.systemUser.departments.forEach(function (dept) {
        var o = document.createElement('option');
        o.value = dept.id;
        o.textContent = dept.label + '（DEMO）';
        deptSel.appendChild(o);
      });
    }
    function fill(selectId, options, placeholder) {
      var sel = document.getElementById(selectId);
      if (!sel) return;
      sel.textContent = '';
      if (placeholder) {
        var p0 = document.createElement('option');
        p0.value = '';
        p0.textContent = placeholder;
        sel.appendChild(p0);
      }
      options.forEach(function (opt) {
        var o = document.createElement('option');
        o.value = opt.value;
        o.textContent = opt.label;
        sel.appendChild(o);
      });
    }
    fill('user-form-gender', data.systemUser.userForm.genderOptions, '');
    fill('user-form-role', data.systemUser.userForm.roleOptions, '选择角色（DEMO）');
    fill('user-form-post', data.systemUser.userForm.postOptions, '选择岗位（DEMO）');
  }

  function r5UserFieldState(form, name, state, message) {
    var control = form.elements[name];
    if (!control) return;
    var field = control.closest('.field');
    if (field) field.classList.toggle('is-error', state === 'error');
    if (state === 'error') control.setAttribute('aria-invalid', 'true');
    else control.removeAttribute('aria-invalid');
    var errorNode = form.querySelector('[data-error-for-user="' + name + '"]');
    if (!errorNode) return;
    var span = errorNode.querySelector('span');
    if (span) span.textContent = message || '';
    errorNode.hidden = state !== 'error';
  }

  function r5RenderUserFormSummary(form) {
    var summary = form.querySelector('[data-user-form-error-summary]');
    if (!summary) return;
    var list = summary.querySelector('[data-user-form-error-list]');
    if (!list) return;
    list.textContent = '';
    var errors = [];
    form.querySelectorAll('[data-error-for-user]').forEach(function (node) {
      if (node.hidden) return;
      var name = node.getAttribute('data-error-for-user');
      var control = form.elements[name];
      var span = node.querySelector('span');
      var message = span ? span.textContent.trim() : '';
      if (control && message) errors.push({ name: name, control: control, message: message });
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
      btn.setAttribute('data-user-error-link', item.name);
      btn.textContent = item.name + '：' + item.message;
      btn.addEventListener('click', function () { item.control.focus(); });
      li.appendChild(btn);
      list.appendChild(li);
    });
    summary.hidden = false;
  }

  function r5ValidateUserField(form, name) {
    var control = form.elements[name];
    if (!control) return true;
    var value = String(control.value == null ? '' : control.value).trim();
    var message = '';
    if (name === 'account' && !value) message = '请输入登录账号（示例错误提示）';
    if (name === 'name' && !value) message = '请输入姓名（示例错误提示）';
    if (name === 'password' && !value) message = '请输入初始密码（示例错误提示）';
    if (name === 'phone' && value && !/^(1[3-9]\d{9}|1\d{2}\*{4}\d{4})$/.test(value)) {
      message = '手机号格式示例不正确（示例提示）';
    }
    if (name === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = '邮箱格式示例不正确（示例提示）';
    }
    r5UserFieldState(form, name, message ? 'error' : 'neutral', message);
    return !message;
  }

  function r5ResetUserForm(form) {
    if (!form) return;
    form.reset();
    ['account', 'name', 'password', 'phone', 'email'].forEach(function (name) {
      r5UserFieldState(form, name, 'neutral', '');
    });
    var summary = form.querySelector('[data-user-form-error-summary]');
    if (summary) summary.hidden = true;
    var list = form.querySelector('[data-user-form-error-list]');
    if (list) list.textContent = '';
    var statusNormal = form.querySelector('input[name="status"][value="0"]');
    if (statusNormal) statusNormal.checked = true;
  }

  function r5HandleUserFormSubmit(form) {
    var names = ['account', 'name', 'password', 'phone', 'email'];
    var firstInvalid = null;
    names.forEach(function (name) {
      var ok = r5ValidateUserField(form, name);
      if (!ok && !firstInvalid) firstInvalid = form.elements[name];
    });
    r5RenderUserFormSummary(form);
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }
    closeModal(null);
    showToast('示例反馈：静态演示，不提交真实数据');
  }

  function r5HandleUserFieldEvent(event) {
    var target = event.target;
    if (!target || target.nodeType !== 1) return;
    var form = target.closest('#user-form');
    if (!form) return;
    var name = target.name;
    if (['account', 'name', 'password', 'phone', 'email'].indexOf(name) === -1) return;
    var summary = form.querySelector('[data-user-form-error-summary]');
    if (summary && !summary.hidden) {
      r5ValidateUserField(form, name);
      r5RenderUserFormSummary(form);
    }
  }

  function r5SetConfirmContent(mode, user) {
    var title = document.querySelector('#confirm-modal [data-confirm-title]');
    var desc = document.querySelector('#confirm-modal [data-confirm-desc]');
    var actionBtn = document.getElementById('confirm-modal-action');
    r5UserConfirm.mode = mode || '';
    r5UserConfirm.userId = user ? String(user.id) : '';
    if (!title || !desc || !actionBtn) return;
    if (mode === 'reset-password') {
      title.textContent = '重置密码（演示）';
      desc.textContent = '将把示例用户 ' + user.account + ' 的密码重置为初始密码。真实重置规则与结果未采集（UNVERIFIED）；确认仅产生本地演示反馈，不执行真实操作。';
      actionBtn.textContent = '确认重置（演示）';
      actionBtn.className = 'btn btn-primary';
      actionBtn.setAttribute('data-r5-action', 'confirm-reset-password');
    } else if (mode === 'delete-user') {
      title.textContent = '删除用户（演示）';
      desc.textContent = '将删除示例用户 ' + user.account + '（' + user.name + '）。真实删除规则/权限未采集（UNVERIFIED）；确认后仅从本地 DEMO 内存移除，不执行真实删除。';
      actionBtn.textContent = '确认删除（演示）';
      actionBtn.className = 'btn btn-danger';
      actionBtn.setAttribute('data-r5-action', 'confirm-delete-user');
    } else {
      title.textContent = '将所有消息标记为已读？';
      desc.textContent = '将把全部 DEMO 消息标记为已读，仅本地演示，不写入真实数据。';
      actionBtn.textContent = '确认示例';
      actionBtn.className = 'btn btn-primary';
      actionBtn.setAttribute('data-r5-action', 'confirm-mark-all-read');
    }
  }

  function r5OpenUserModal(trigger) {
    var form = document.getElementById('user-form');
    if (form) r5ResetUserForm(form);
    openModal('user-modal', trigger);
  }

  function r5HandleUserTreeKeydown(event) {
    var target = event.target;
    if (!target || target.nodeType !== 1 || !target.classList || !target.classList.contains('dept-tree-item')) return false;
    var host = target.closest('[data-dept-tree-host]');
    if (!host) return false;
    var items = Array.prototype.slice.call(host.querySelectorAll('.dept-tree-item')).filter(function (el) {
      return el.getClientRects().length > 0;
    });
    var index = items.indexOf(target);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (items[index + 1]) items[index + 1].focus();
      return true;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (items[index - 1]) items[index - 1].focus();
      return true;
    }
    if (event.key === 'Home') {
      event.preventDefault();
      if (items[0]) items[0].focus();
      return true;
    }
    if (event.key === 'End') {
      event.preventDefault();
      if (items[items.length - 1]) items[items.length - 1].focus();
      return true;
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      var li = target.closest('[data-dept-node]');
      var toggle = li ? li.querySelector(':scope > .dept-node-row > .dept-toggle-node') : null;
      if (!toggle) return false;
      var sub = li.querySelector(':scope > .dept-children');
      if (!sub) return false;
      if (event.key === 'ArrowLeft' && !sub.hidden) {
        event.preventDefault();
        r5ToggleDeptNode(toggle);
        return true;
      }
      if (event.key === 'ArrowRight' && sub.hidden) {
        event.preventDefault();
        r5ToggleDeptNode(toggle);
        return true;
      }
    }
    return false;
  }

  function r5CloseDeptPanel(restoreFocus) {
    var layout = document.querySelector('#view-system-user [data-user-layout]');
    if (!layout || !layout.classList.contains('is-dept-open')) return false;
    layout.classList.remove('is-dept-open');
    var toggle = document.querySelector('#view-system-user [data-r5-action="toggle-dept-tree"]');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      if (restoreFocus) toggle.focus();
    }
    return true;
  }

  function r5InitSystemUser() {
    var data = r5UserDemo();
    if (!data) return;
    r5UserState.users = r5UserRecords();
    r5UserState.pageSize = Number(data.systemUser.pageSize) || 10;
    r5InitUserSelects();
    r5RenderDeptTree();
    r5RenderSystemUser();
    var userForm = document.getElementById('user-form');
    if (userForm) {
      userForm.addEventListener('input', r5HandleUserFieldEvent);
      userForm.addEventListener('change', r5HandleUserFieldEvent);
    }
  }

  function r5Init() {
    var data = r5DemoData();
    var nav = r5Navigation();
    if (!data || !nav) return;
    r5State.messages = r5MessageRecords();
    r5RenderNavigation();
    r5RenderHome();
    r5InitMessageFilters();
    r5RenderMessages();
    r5SyncUnreadUI();
    r5InitSystemUser();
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
    if (target === 'dashboard-real') {
      setActiveNav(sourceNav || document.querySelector('[data-nav][data-view-target="dashboard-real"]'));
      updateBreadcrumb('工作台', '首页');
      setView('dashboard-real');
      return;
    }
    if (target === 'message-real') {
      setActiveNav(sourceNav || document.querySelector('[data-nav][data-view-target="message-real"]'));
      updateBreadcrumb('消息中心', '我的消息');
      setView('message-real');
      r5RenderMessages();
      return;
    }
    if (target === 'system-user') {
      setActiveNav(sourceNav || document.querySelector('[data-nav][data-view-target="system-user"]'));
      updateBreadcrumb('系统管理', '用户管理');
      setView('system-user');
      r5RenderDeptTree();
      r5RenderSystemUser();
      return;
    }
    if (window.SRM_R5ListEngine && window.SRM_R5ListEngine.has(target)) {
      var r5aConfig = window.SRM_R5ListEngine.getConfig(target);
      setActiveNav(sourceNav || document.querySelector('[data-nav][data-view-target="' + target + '"]'));
      if (r5aConfig && r5aConfig.breadcrumb) {
        if (r5aConfig.breadcrumb.length > 2) {
          updateBreadcrumb(r5aConfig.breadcrumb[0], r5aConfig.breadcrumb.slice(1).join(' / '));
        } else {
          updateBreadcrumb(r5aConfig.breadcrumb[0], r5aConfig.breadcrumb[1]);
        }
      }
      setView(target);
      window.SRM_R5ListEngine.mount(target);
      return;
    }
    if (target === 'design-demo') {
      setActiveNav(sourceNav || document.querySelector('[data-nav][data-view-target="design-demo"]'));
      updateBreadcrumb('设计系统', '设计演示(DEMO)');
      setView('design-demo');
      renderDashboard();
      return;
    }
    if (target === 'foundation') {
      setActiveNav(sourceNav || document.querySelector('[data-nav][data-view-target="foundation"]'));
      updateBreadcrumb('设计系统', '设计基础');
      setView('foundation');
      return;
    }
    if (target === 'real-placeholder') {
      r5SetPlaceholder(sourceNav || null);
      return;
    }
    if (target === 'dashboard') {
      handleSetView('design-demo', document.querySelector('[data-nav][data-view-target="design-demo"]'));
      return;
    }
    if (target === 'placeholder') {
      var nav = sourceNav || document.querySelector('[data-nav][data-view-target="real-placeholder"]');
      if (nav) handleSetView('real-placeholder', nav);
      return;
    }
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

    if (r5HandleClick(targetEl)) {
      event.preventDefault();
      return;
    }

    var r5Trigger = targetEl.closest('[data-r5-action]');
    if (r5Trigger && r5HandleDemoAction(r5Trigger)) {
      event.preventDefault();
      return;
    }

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
    if (r5HandleAction(action, trigger)) {
      event.preventDefault();
      return;
    }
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
    if (r5HandleUserTreeKeydown(event)) return;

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
      if (r5CloseDeptPanel(true)) {
        event.preventDefault();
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
    // R5 Batch 2A forms are handled by prototype/pages/r5-list-engine.js.
    if (form.hasAttribute('data-r5a-form') || form.hasAttribute('data-r5a-filter') || form.hasAttribute('data-r5a-jump-form')) return;
    if (form.id === 'user-form') {
      r5HandleUserFormSubmit(form);
      return;
    }
    if (form.hasAttribute('data-r5-user-jump-form')) {
      r5HandleDemoAction(form.querySelector('[data-r5-action="jump-user-page"]') || form);
      return;
    }
    if (form.hasAttribute('data-r5-jump-form')) {
      r5HandleDemoAction(form);
      return;
    }
    if (form.hasAttribute('data-r5-filter')) {
      r5HandleDemoAction(form.querySelector('[data-r5-action]') || form);
      return;
    }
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
    r5Init();
    renderDashboard();
    setView('dashboard-real');
    updateBreadcrumb('工作台', '首页');
    var homeNav = document.querySelector('[data-nav][data-page-key="dashboard-index"]');
    if (homeNav) setActiveNav(homeNav);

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

  // Shared overlay/toast controller used by R5 Batch 2A page modules.
  window.SRM_R5UI = {
    openModal: openModal,
    closeModal: closeModal,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    showToast: showToast,
    syncScrollLock: syncScrollLock
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
