/* ==========================================================================
   MING SRM · Local static prototype interactions (Phase 1 · 3B)
   --------------------------------------------------------------------------
   Wires the data-* hooks in prototype/index.html:
     - desktop sidebar collapse / mobile drawer (backdrop, close button, Esc)
     - design-foundation view <-> generic UNVERIFIED placeholder view
     - demo modal (focus management, focus trap, scroll lock)
     - dropdown menu (click/keyboard, outside/Esc close, selection label)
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
    var drawerOpen = isMobile() && !!shell && shell.classList.contains('is-sidebar-open');
    document.body.classList.toggle('is-scroll-locked', modalOpen || drawerOpen);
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

  function closeModal(trigger) {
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

    if (opener && typeof opener.focus === 'function' && isConnected(opener)) {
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
      trapModalFocus(event);
      return;
    }

    if (event.key === 'Escape' || event.key === 'Esc') {
      var modal = document.querySelector('.modal.is-open');
      if (modal) {
        event.preventDefault();
        closeModal(null);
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
    if (event.target && event.target.tagName === 'FORM') {
      event.preventDefault();
      showToast('示例反馈：静态原型不提交真实数据');
    }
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
