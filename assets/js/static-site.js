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
    var overlay = document.getElementById('layout-drawer-overlay');
    var outer = document.getElementById('dm-outer-wrapper');
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.classList.toggle('dmRespDrawerOpen', open);
    drawer.toggleAttribute('open', open);
    drawer.style.display = open ? 'block' : '';
    document.body.classList.toggle('hamburger-open', open);
    document.documentElement.classList.toggle('hamburger-open', open);
    if (outer) outer.classList.toggle('layout-drawer_open', open);
    if (overlay) overlay.classList.toggle('open', open);
    document.querySelectorAll('[aria-controls="hamburger-drawer"]').forEach(function (button) {
      button.setAttribute('aria-expanded', String(open));
    });
  }

  var posts = [
    {
      title: 'À quel prix vendre sa maison à Orsay',
      description: 'Prix maison Orsay : repères 2026, évolution du marché, prix au m² maisons vs appartements et analyse par secteurs (Centre-bourg, Le Val, Saclay/Orsay, Est/Sud) + conseils et FAQ.',
      url: 'https://www.lame-immobilier.fr/a-quel-prix-vendre-sa-maison-a-orsay',
      image: '/assets/images/38bd3fd3-aaa2-4961-a636-eeb80b7e1c69-640w.jpg'
    },
    {
      title: 'Pourquoi certaines maisons se vendent en 10 jours à Orsay',
      description: 'Vendre sa maison à Orsay : 10 raisons concrètes (5 accélérateurs, 5 blocages) + première impression, projection acheteur, photos/aménagement, corrections et cas pratique.',
      url: 'https://www.lame-immobilier.fr/pourquoi-certaines-maisons-se-vendent-en-10-jours-a-orsay',
      image: '/assets/images/222af8d9-abc6-4175-92e2-bfd0dde2ffaa-640w.jpg'
    },
    {
      title: 'Comment valoriser son bien avant la vente : l’impact du réaménagement virtuel sur les acheteurs à Orsay',
      description: 'Valoriser maison Orsay : comment le réaménagement virtuel renforce la projection, améliore l’annonce et réduit les négociations. Conseils et FAQ.',
      url: 'https://www.lame-immobilier.fr/comment-valoriser-son-bien-avant-la-vente-limpact-du-reamenagement-virtuel-sur-les-acheteurs-a-orsay',
      image: '/assets/images/98358303-3ffd-4352-90a3-460feb5c0a8e-640w.jpg'
    }
  ];

  function createPostCard(post) {
    var article = document.createElement('article');
    article.className = 'static-post-card postArticle';
    article.innerHTML = [
      '<a class="blogImgLink" href="' + post.url + '" target="_blank" rel="noopener">',
      '<img src="' + post.image + '" alt="">',
      '</a>',
      '<div class="inner">',
      '<h3 class="postTitle"><a href="' + post.url + '" target="_blank" rel="noopener">' + post.title + '</a></h3>',
      '<p class="postDescription">' + post.description + '</p>',
      '<a class="static-post-more" href="' + post.url + '" target="_blank" rel="noopener">En savoir plus →</a>',
      '</div>'
    ].join('');
    return article;
  }

  function installBlogFallbacks() {
    document.querySelectorAll('[data-widget-type="internal_recent_posts"], [data-widget-type="internal_blog_list"]').forEach(function (widget) {
      if (widget.children.length) return;
      var isList = widget.getAttribute('data-widget-type') === 'internal_blog_list';
      var wrap = document.createElement('div');
      wrap.className = 'static-post-grid' + (isList ? ' static-post-grid-list' : '');
      posts.forEach(function (post) {
        wrap.appendChild(createPostCard(post));
      });
      if (!isList) {
        var pager = document.createElement('div');
        pager.className = 'static-post-pager';
        pager.innerHTML = '<span>‹</span><strong>1</strong><span>›</span>';
        widget.appendChild(wrap);
        widget.appendChild(pager);
      } else {
        widget.appendChild(wrap);
      }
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
      'html.hamburger-open,body.hamburger-open{overflow:hidden!important;}',
      'body.hamburger-open{touch-action:none;}',
      '#dm .dmInner #hamburger-drawer.layout-drawer{position:fixed!important;top:0!important;right:0!important;left:auto!important;height:100dvh!important;max-height:100dvh!important;width:min(520px,80vw)!important;overflow-y:auto!important;overflow-x:hidden!important;z-index:2147482001!important;transform:translateX(100%)!important;transition:transform .3s ease!important;display:block!important;visibility:visible!important;}',
      '#dm .dmInner #hamburger-drawer.layout-drawer.open{opacity:1!important;transform:translateX(0)!important;}',
      '#layout-drawer-overlay{position:fixed!important;inset:0!important;background:rgba(0,0,0,.45)!important;opacity:0!important;pointer-events:none!important;z-index:2147482000!important;transition:opacity .3s ease!important;}',
      '#layout-drawer-overlay.open{opacity:1!important;pointer-events:auto!important;}',
      '#hamburger-drawer .hamburgerButton[aria-label*="Close"],#hamburger-drawer .hamburgerButton[aria-label*="Fermer"]{cursor:pointer;}',
      '.graphicWidget svg,.graphicWidget svg path{fill:var(--color_1,#332f59)!important;}',
      '#f4a5f50a,#c41791f3,#efc13037{min-width:72px!important;min-height:72px!important;}',
      '.static-post-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;width:min(1328px,100%);margin:32px auto 0;}',
      '.static-post-card{background:#fff;box-shadow:0 3px 14px rgba(0,0,0,.22);display:flex;flex-direction:column;min-height:525px;overflow:hidden;}',
      '.static-post-card .blogImgLink{display:block;height:212px;overflow:hidden;background:#eee;}',
      '.static-post-card img{display:block;width:100%;height:100%;object-fit:cover;}',
      '.static-post-card .inner{display:flex;flex:1;flex-direction:column;padding:18px 16px 20px;}',
      '.static-post-card .postTitle{margin:0 0 18px;font:400 22px/1.34 Poppins,Arial,sans-serif;text-transform:uppercase;color:var(--color_1,#332f59);}',
      '.static-post-card .postTitle a{color:inherit;text-decoration:none;}',
      '.static-post-card .postDescription{margin:0;color:#5f5e75;font:400 18px/1.32 Poppins,Arial,sans-serif;}',
      '.static-post-more{margin-top:auto;color:#5b5b86;text-decoration:none;font:400 21px/1.2 Poppins,Arial,sans-serif;padding-top:28px;}',
      '.static-post-pager{display:flex;align-items:center;justify-content:center;gap:14px;margin:10px 0 0;color:#c9c7c7;font:700 30px/1 Poppins,Arial,sans-serif;}',
      '.static-post-pager strong{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:var(--color_1,#332f59);color:#fff;font-size:18px;}',
      '@media(max-width:1024px){.static-post-grid{grid-template-columns:1fr;max-width:560px}.static-post-card{min-height:0}.static-post-card .blogImgLink{height:240px}}',
      '@media(max-width:767px){#dm .dmInner #hamburger-drawer.layout-drawer{width:86vw!important}.static-post-grid{gap:18px;margin-top:20px}.static-post-card .postTitle{font-size:20px}.static-post-card .postDescription{font-size:16px}.static-post-more{font-size:18px}}',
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
    var trigger = event.target.closest('[aria-controls="hamburger-drawer"]');
    if (trigger) {
      event.preventDefault();
      event.stopPropagation();
      if (event.stopImmediatePropagation) event.stopImmediatePropagation();
      var inDrawer = Boolean(trigger.closest('#hamburger-drawer'));
      var expanded = trigger.getAttribute('aria-expanded') === 'true';
      setDrawer(inDrawer ? false : !expanded);
      return;
    }

    if (event.target.closest('#layout-drawer-overlay')) {
      event.preventDefault();
      event.stopPropagation();
      if (event.stopImmediatePropagation) event.stopImmediatePropagation();
      setDrawer(false);
    }
  }, true);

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
      var inDrawer = Boolean(trigger.closest('#hamburger-drawer'));
      var expanded = trigger.getAttribute('aria-expanded') === 'true';
      setDrawer(inDrawer ? false : !expanded);
      return;
    }

    if (event.target.closest('#layout-drawer-overlay')) {
      setDrawer(false);
      return;
    }

    var drawerLink = event.target.closest('#hamburger-drawer a[href]');
    if (drawerLink && !drawerLink.closest('[aria-controls="hamburger-drawer"]')) {
      setDrawer(false);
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
    installBlogFallbacks();
    installCookieNotice();
  });
})();
