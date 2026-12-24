/* ==========================================================================
   MING SRM · Standalone DEMO login interactions (PROPOSED)
   --------------------------------------------------------------------------
   Static UI demo only: validates required fields locally, shows a toast for
   the forgot-password placeholder and navigates to prototype/index.html.
   No network requests, cookies, tokens, localStorage or real authentication.
   ========================================================================== */
(function () {
  'use strict';

  var form = document.getElementById('login-form');
  var submitBtn = document.getElementById('login-submit');
  var submitLabel = submitBtn ? submitBtn.querySelector('[data-login-submit-label]') : null;
  var passwordToggle = document.getElementById('login-password-toggle');
  var toast = document.getElementById('login-toast');
  var toastTimer = null;
  var redirectTimer = null;

  var MESSAGES = {
    account: '请输入账号（演示校验，不校验真实身份）',
    password: '请输入密码（演示校验，不校验真实身份）'
  };

  function fieldWrap(name) {
    return form ? form.querySelector('[data-login-field="' + name + '"]') : null;
  }

  function fieldInput(name) {
    return document.getElementById(name === 'account' ? 'login-account' : 'login-password');
  }

  function setFieldError(name, message) {
    var wrap = fieldWrap(name);
    var input = fieldInput(name);
    if (!wrap || !input) return;
    var error = wrap.querySelector('[data-login-error]');
    var text = wrap.querySelector('[data-login-error-text]');
    wrap.classList.add('is-error');
    input.setAttribute('aria-invalid', 'true');
    if (text) text.textContent = message;
    if (error) error.hidden = false;
  }

  function clearFieldError(name) {
    var wrap = fieldWrap(name);
    var input = fieldInput(name);
    if (!wrap || !input) return;
    var error = wrap.querySelector('[data-login-error]');
    wrap.classList.remove('is-error');
    input.removeAttribute('aria-invalid');
    if (error) error.hidden = true;
  }

  function validateField(name) {
    var input = fieldInput(name);
    var value = input ? input.value.trim() : '';
    if (!value) {
      setFieldError(name, MESSAGES[name]);
      return false;
    }
    clearFieldError(name);
    return true;
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.dataset.state = 'visible';
    toast.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.dataset.state = 'hidden';
      toast.classList.remove('is-visible');
    }, 2600);
  }

  function setLoading(loading) {
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    submitBtn.classList.toggle('is-loading', loading);
    submitBtn.setAttribute('aria-busy', loading ? 'true' : 'false');
    if (submitLabel) submitLabel.textContent = loading ? '登录中…' : '登录';
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (redirectTimer) return;
    var accountOk = validateField('account');
    var passwordOk = validateField('password');
    if (!accountOk || !passwordOk) {
      var target = fieldInput(accountOk ? 'password' : 'account');
      if (target) target.focus();
      return;
    }
    setLoading(true);
    // Static DEMO: brief feedback, then open the prototype home page.
    redirectTimer = window.setTimeout(function () {
      window.location.href = 'index.html';
    }, 320);
  }

  function bindFieldClear() {
    ['account', 'password'].forEach(function (name) {
      var input = fieldInput(name);
      if (!input) return;
      input.addEventListener('input', function () {
        if (input.value.trim()) clearFieldError(name);
      });
    });
  }

  function bindPasswordToggle() {
    if (!passwordToggle) return;
    passwordToggle.addEventListener('click', function () {
      var input = fieldInput('password');
      var use = passwordToggle.querySelector('[data-login-eye]');
      if (!input) return;
      var showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      passwordToggle.setAttribute('aria-pressed', showing ? 'false' : 'true');
      passwordToggle.setAttribute('aria-label', showing ? '显示密码' : '隐藏密码');
      if (use) use.setAttribute('href', showing ? '#i-eye' : '#i-eye-off');
      input.focus();
    });
  }

  function bindForgotLink() {
    if (!form) return;
    form.addEventListener('click', function (event) {
      var trigger = event.target.closest('[data-login-action="forgot"]');
      if (!trigger) return;
      event.preventDefault();
      showToast('演示提示：请联系系统管理员重置密码（静态原型，不发送真实请求）');
    });
  }

  function init() {
    if (!form) return;
    form.addEventListener('submit', handleSubmit);
    bindFieldClear();
    bindPasswordToggle();
    bindForgotLink();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
