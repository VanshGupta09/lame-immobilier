(function () {
  function closestFormRoot(form) {
    return form.closest('.dmform') || form.parentElement;
  }

  function showFormMessage(form, selector) {
    var root = closestFormRoot(form);
    if (!root) return;
    var success = root.querySelector(selector);
    var error = root.querySelector('.dmform-error');
    if (error) error.style.display = 'none';
    if (success) success.style.display = '';
  }

  function updateRequiredFields(form) {
    form.querySelectorAll('.dmforminput.required input, .dmforminput.required textarea').forEach(function (field) {
      if (field.type !== 'hidden') field.required = true;
    });
  }

  function setDrawer(open) {
    var drawer = document.getElementById('hamburger-drawer');
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.classList.toggle('dmRespDrawerOpen', open);
    drawer.style.display = open ? 'block' : '';
    document.body.classList.toggle('hamburger-open', open);
    document.querySelectorAll('[aria-controls="hamburger-drawer"]').forEach(function (button) {
      button.setAttribute('aria-expanded', String(open));
    });
  }

  function installCookieNotice() {
    if (localStorage.getItem('lame-cookie-choice')) return;
    var notice = document.createElement('div');
    notice.className = 'static-cookie-notice';
    notice.innerHTML = '<div>Ce site utilise des cookies pour assurer son bon fonctionnement et mesurer son audience.</div><div class="static-cookie-actions"><button type="button" data-cookie-choice="reject">Refuser</button><button type="button" data-cookie-choice="accept">Accepter</button></div>';
    document.body.appendChild(notice);
  }

  function installStyles() {
    var css = [
      '.hamburger-drawer.open{display:block!important;visibility:visible!important;opacity:1!important;transform:translateX(0)!important;}',
      '.static-cookie-notice{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;display:flex;gap:16px;align-items:center;justify-content:space-between;padding:14px 16px;background:#fff;color:#111;border:1px solid rgba(0,0,0,.18);box-shadow:0 8px 30px rgba(0,0,0,.18);font:14px/1.4 Arial,Helvetica,sans-serif;}',
      '.static-cookie-actions{display:flex;gap:8px;flex-shrink:0;}',
      '.static-cookie-actions button{border:1px solid #111;background:#111;color:#fff;padding:8px 12px;cursor:pointer;}',
      '.static-cookie-actions button:first-child{background:#fff;color:#111;}',
      '@media(max-width:767px){.static-cookie-notice{flex-direction:column;align-items:flex-start}.static-cookie-actions{width:100%}.static-cookie-actions button{flex:1}}'
    ].join('');
    var style = document.createElement('style');
    style.setAttribute('data-static-site-fallbacks', 'true');
    style.textContent = css;
    document.head.appendChild(style);
  }

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    event.preventDefault();
    updateRequiredFields(form);
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    showFormMessage(form, '.dmform-success');
    form.reset();
  });

  document.addEventListener('click', function (event) {
    var cookieButton = event.target.closest('[data-cookie-choice]');
    if (cookieButton) {
      localStorage.setItem('lame-cookie-choice', cookieButton.getAttribute('data-cookie-choice'));
      var notice = cookieButton.closest('.static-cookie-notice');
      if (notice) notice.remove();
      return;
    }

    var trigger = event.target.closest('[aria-controls="hamburger-drawer"]');
    if (trigger) {
      event.preventDefault();
      var expanded = trigger.getAttribute('aria-expanded') === 'true';
      setDrawer(!expanded);
      return;
    }

    var link = event.target.closest('a[href^="#"], a[href*="/#"]');
    if (!link) return;
    var href = link.getAttribute('href');
    var hash = href && href.indexOf('#') >= 0 ? href.slice(href.indexOf('#')) : '';
    if (!hash || hash === '#') return;
    var target = document.querySelector(hash);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', hash);
    setDrawer(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setDrawer(false);
  });

  window.addEventListener('scroll', function () {
    document.body.classList.toggle('static-scrolled', window.scrollY > 10);
  }, { passive: true });

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('form').forEach(updateRequiredFields);
    installStyles();
    installCookieNotice();
  });
})();
