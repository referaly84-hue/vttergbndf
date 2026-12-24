(function () {
  if (window.__VRPL_LEGAL_CONSENT_INIT__) return;
  window.__VRPL_LEGAL_CONSENT_INIT__ = true;

  var STORAGE_KEY = 'rpl_legal_consent_v1';
  var CONSENT_VERSION = 1;

  function safeGet() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      return {
        version: Number(parsed.version || CONSENT_VERSION),
        essential: true,
        diagnostics: parsed.diagnostics !== false,
        ads: parsed.ads !== false,
        updatedAt: String(parsed.updatedAt || ''),
      };
    } catch (e) {
      return null;
    }
  }

  function safeSave(choice) {
    var rec = {
      version: CONSENT_VERSION,
      essential: true,
      diagnostics: !!choice.diagnostics,
      ads: !!choice.ads,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rec));
    } catch (e) {}
    try {
      window.dispatchEvent(new CustomEvent('vrpl:consent-updated', { detail: rec }));
    } catch (e) {}
    return rec;
  }

  window.__VRPL_GET_CONSENT__ = function () {
    return safeGet();
  };

  window.__VRPL_CAN_SEND_DIAGNOSTICS__ = function () {
    var st = safeGet();
    return st ? st.diagnostics !== false : true;
  };

  window.__VRPL_CAN_LOAD_ADS__ = function () {
    var st = safeGet();
    return st ? st.ads !== false : true;
  };

  function injectStyles() {
    if (document.getElementById('vrpl-legal-consent-styles')) return;
    var style = document.createElement('style');
    style.id = 'vrpl-legal-consent-styles';
    style.textContent =
      '.vrpl-cookie-bar{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:9990;max-width:960px;margin:0 auto;background:#0d2f21;color:#f3f8f4;border:1px solid #21573f;border-radius:12px;padding:12px 14px;box-shadow:0 12px 32px rgba(8,26,18,.34);display:flex;align-items:center;justify-content:space-between;gap:12px;font:13px/1.42 Onest,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}' +
      '.vrpl-cookie-bar[hidden]{display:none!important}' +
      '.vrpl-cookie-text{min-width:0;flex:1}' +
      '.vrpl-cookie-text a{color:#f0c419;text-decoration:underline;text-underline-offset:2px;white-space:nowrap}' +
      '.vrpl-cookie-actions{display:flex;align-items:center;gap:8px;flex-shrink:0;flex-wrap:wrap}' +
      '.vrpl-cbtn{font:600 12.5px/1.2 Onest,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;border-radius:8px;padding:8px 12px;cursor:pointer;border:1px solid transparent;white-space:nowrap;transition:transform .12s ease,opacity .12s ease}' +
      '.vrpl-cbtn:focus-visible{outline:2px solid #f0c419;outline-offset:2px}' +
      '.vrpl-cbtn:hover{filter:brightness(1.06)}' +
      '.vrpl-cbtn-primary{background:#f0c419;color:#0d2f21}' +
      '.vrpl-cbtn-ghost{background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.24)}' +
      '.vrpl-cbtn-link{background:transparent;color:#d5e7dc;border-color:transparent;padding:8px 6px;text-decoration:underline;text-underline-offset:2px}' +
      '.vrpl-cmodal-bg{position:fixed;inset:0;z-index:9995;background:rgba(9,24,17,.58);display:flex;align-items:center;justify-content:center;padding:16px;font:14px/1.5 Onest,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}' +
      '.vrpl-cmodal-bg[hidden]{display:none!important}' +
      '.vrpl-cmodal{width:100%;max-width:540px;max-height:90dvh;overflow-y:auto;background:#fbfdfb;color:#10261c;border:1px solid #cdd9d0;border-radius:14px;padding:20px;box-shadow:0 18px 48px rgba(8,26,18,.32)}' +
      '.vrpl-cmodal h2{margin:0 0 6px;font:700 18px/1.25 Unbounded,Onest,system-ui,sans-serif;color:#0d2f21}' +
      '.vrpl-cmodal p{margin:0 0 12px;font-size:13.5px;color:#41564b}' +
      '.vrpl-copt{display:flex;align-items:flex-start;gap:10px;padding:11px 12px;border:1px solid #cdd9d0;border-radius:10px;background:#fff;margin-bottom:10px}' +
      '.vrpl-copt input{margin-top:3px;width:16px;height:16px;accent-color:#1b5c3f;flex-shrink:0}' +
      '.vrpl-copt strong{display:block;font-size:13.5px;color:#0d2f21}' +
      '.vrpl-copt span{display:block;font-size:12.5px;color:#4e6357;margin-top:2px}' +
      '.vrpl-clinks{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:12.5px;margin:12px 0 16px}' +
      '.vrpl-clinks a{color:#1b5c3f;text-decoration:underline;text-underline-offset:2px;white-space:nowrap}' +
      '.vrpl-cmodal-foot{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}' +
      '.vrpl-cbtn-dark{background:#1b5c3f;color:#fff}' +
      '.vrpl-cbtn-light{background:#eff4f0;color:#0d2f21;border-color:#cdd9d0}' +
      '@media(max-width:680px){' +
        '.vrpl-cookie-bar{left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));padding:8px 10px;flex-direction:row;align-items:center;gap:8px;font-size:11.5px;line-height:1.3}' +
        '.vrpl-cookie-actions{gap:6px;flex-wrap:nowrap}' +
        '.vrpl-cookie-extra{display:none}' +
        '.vrpl-cbtn{padding:6px 9px;font-size:11.5px;min-height:32px}' +
        '.vrpl-cbtn-link{padding:6px 4px}' +
      '}' +
      '.vrpl-spa-footer{border-top:1px solid #cdd9d0;background:#dfe8e1;color:#41564b;padding:12px 16px calc(14px + env(safe-area-inset-bottom,0px));font:12.5px/1.45 Onest,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;margin-top:8px}' +
      '.vrpl-spa-footer-in{max-width:1120px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:10px 18px;flex-wrap:wrap}' +
      '.vrpl-spa-footer-nav{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center}' +
      '.vrpl-spa-footer-nav a,.vrpl-spa-footer-nav button{color:#0d2f21;font-weight:500;text-decoration:none;background:none;border:0;padding:0;font:inherit;cursor:pointer;white-space:nowrap}' +
      '.vrpl-spa-footer-nav a:hover,.vrpl-spa-footer-nav button:hover{text-decoration:underline}' +
      '.vrpl-spa-footer-meta{display:flex;flex-wrap:wrap;gap:6px;align-items:center;color:#4e6357;font-size:12px}' +
      '.vrpl-spa-footer-meta a{color:#1b5c3f;text-decoration:none;white-space:nowrap}' +
      '.vrpl-spa-footer-meta a:hover{text-decoration:underline}' +
      '@media(min-width:1440px){.vrpl-spa-footer-in{max-width:1320px}}' +
      '@media(min-width:1680px){.vrpl-spa-footer-in{max-width:1520px}}';
    document.head.appendChild(style);
  }

  var barEl = null;
  var modalBgEl = null;
  var diagCheckEl = null;
  var adsCheckEl = null;

  function ensureBanner() {
    if (barEl) return barEl;
    injectStyles();
    barEl = document.createElement('div');
    barEl.id = 'vrpl-cookie-banner';
    barEl.className = 'vrpl-cookie-bar';
    barEl.setAttribute('role', 'region');
    barEl.setAttribute('aria-label', 'Уведомление о cookie и защите данных');
    barEl.innerHTML =
      '<div class="vrpl-cookie-text">' +
        'Используем cookie <code>vrpl_gid</code><span class="vrpl-cookie-extra">, данные профиля Telegram, логи ошибок и рекламу (Adsgram, MGRAM, Flyer, Linkni)</span>. ' +
        '<a href="/privacy">152-ФЗ</a> · <a href="/cookies">Cookie</a>' +
      '</div>' +
      '<div class="vrpl-cookie-actions">' +
        '<button type="button" class="vrpl-cbtn vrpl-cbtn-primary" data-vrpl-consent="accept-all">Принять</button>' +
        '<button type="button" class="vrpl-cbtn vrpl-cbtn-ghost" data-vrpl-consent="essential-only">Минимум</button>' +
        '<button type="button" class="vrpl-cbtn vrpl-cbtn-link" data-vrpl-consent="customize">Настроить</button>' +
      '</div>';

    barEl.addEventListener('click', function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest('[data-vrpl-consent]') : null;
      if (!t) return;
      var act = t.getAttribute('data-vrpl-consent');
      if (act === 'accept-all') {
        safeSave({ diagnostics: true, ads: true });
        barEl.hidden = true;
      } else if (act === 'essential-only') {
        safeSave({ diagnostics: false, ads: false });
        barEl.hidden = true;
      } else if (act === 'customize') {
        openModal();
      }
    });

    document.body.appendChild(barEl);
    return barEl;
  }

  function ensureModal() {
    if (modalBgEl) return modalBgEl;
    injectStyles();
    modalBgEl = document.createElement('div');
    modalBgEl.id = 'vrpl-cookie-modal';
    modalBgEl.className = 'vrpl-cmodal-bg';
    modalBgEl.hidden = true;
    modalBgEl.setAttribute('role', 'dialog');
    modalBgEl.setAttribute('aria-modal', 'true');
    modalBgEl.setAttribute('aria-labelledby', 'vrpl-cmodal-title');

    modalBgEl.innerHTML =
      '<div class="vrpl-cmodal">' +
        '<h2 id="vrpl-cmodal-title">Настройки cookie и конфиденциальности</h2>' +
        '<p>Управляйте категориями данных, которые может использовать VRPL. Обязательные cookie нужны для безопасности и работы прогнозов.</p>' +
        '<label class="vrpl-copt">' +
          '<input type="checkbox" checked disabled />' +
          '<div><strong>Строго необходимые (всегда включены)</strong><span>Подписанная HttpOnly cookie <code>vrpl_gid</code>, сессия клуба (<code>tok</code>), выбор режима времени и само согласие.</span></div>' +
        '</label>' +
        '<label class="vrpl-copt" style="cursor:pointer">' +
          '<input type="checkbox" id="vrpl-consent-diag" />' +
          '<div><strong>Диагностика и журналы ошибок</strong><span>Отправка обезличенных технических сбоев на <code>/api/client-error</code> для ускорения исправления ошибок (коды доступа автоматически маскируются).</span></div>' +
        '</label>' +
        '<label class="vrpl-copt" style="cursor:pointer">' +
          '<input type="checkbox" id="vrpl-consent-ads" />' +
          '<div><strong>Реклама и партнёрские задания</strong><span>Взаимодействие с Adsgram, MGRAM, Flyer (Flyero) и Linkni для добровольного получения внутриигровых бонусов.</span></div>' +
        '</label>' +
        '<div class="vrpl-clinks">' +
          '<a href="/legal">Правовой центр</a>' +
          '<a href="/privacy">Политика (152-ФЗ)</a>' +
          '<a href="/terms">Пользовательское соглашение</a>' +
          '<a href="/offer">Оферта</a>' +
          '<a href="/cookies">Политика Cookie</a>' +
        '</div>' +
        '<div class="vrpl-cmodal-foot">' +
          '<button type="button" class="vrpl-cbtn vrpl-cbtn-light" data-vrpl-modal="essential">Только необходимые</button>' +
          '<button type="button" class="vrpl-cbtn vrpl-cbtn-dark" data-vrpl-modal="save">Сохранить выбор</button>' +
          '<button type="button" class="vrpl-cbtn vrpl-cbtn-primary" data-vrpl-modal="accept-all">Принять все</button>' +
        '</div>' +
      '</div>';

    diagCheckEl = modalBgEl.querySelector('#vrpl-consent-diag');
    adsCheckEl = modalBgEl.querySelector('#vrpl-consent-ads');

    modalBgEl.addEventListener('click', function (ev) {
      if (ev.target === modalBgEl) {
        modalBgEl.hidden = true;
        return;
      }
      var btn = ev.target && ev.target.closest ? ev.target.closest('[data-vrpl-modal]') : null;
      if (!btn) return;
      var act = btn.getAttribute('data-vrpl-modal');
      if (act === 'essential') {
        safeSave({ diagnostics: false, ads: false });
      } else if (act === 'save') {
        safeSave({
          diagnostics: diagCheckEl ? !!diagCheckEl.checked : false,
          ads: adsCheckEl ? !!adsCheckEl.checked : false,
        });
      } else if (act === 'accept-all') {
        safeSave({ diagnostics: true, ads: true });
      }
      modalBgEl.hidden = true;
      if (barEl) barEl.hidden = true;
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && modalBgEl && !modalBgEl.hidden) {
        modalBgEl.hidden = true;
      }
    });

    document.body.appendChild(modalBgEl);
    return modalBgEl;
  }

  function openModal() {
    ensureModal();
    var cur = safeGet();
    if (diagCheckEl) diagCheckEl.checked = cur ? cur.diagnostics !== false : true;
    if (adsCheckEl) adsCheckEl.checked = cur ? cur.ads !== false : true;
    modalBgEl.hidden = false;
  }

  window.__VRPL_OPEN_COOKIE_SETTINGS__ = openModal;

  function ensureSpaFooter() {
    if (!document.documentElement.classList.contains('js-app')) return;
    if (document.getElementById('vrpl-spa-legal-footer')) return;
    injectStyles();
    var f = document.createElement('footer');
    f.id = 'vrpl-spa-legal-footer';
    f.className = 'vrpl-spa-footer';
    f.setAttribute('aria-label', 'Правовая информация и доверие');
    f.innerHTML =
      '<div class="vrpl-spa-footer-in">' +
        '<nav class="vrpl-spa-footer-nav" aria-label="Юридические документы">' +
          '<a href="/legal">Правовой центр</a>' +
          '<a href="/privacy">Конфиденциальность (152-ФЗ)</a>' +
          '<a href="/terms">Соглашение</a>' +
          '<a href="/offer">Оферта</a>' +
          '<a href="/cookies">Cookie</a>' +
          '<button type="button" data-open-cookie-settings>Настройки cookie</button>' +
        '</nav>' +
        '<div class="vrpl-spa-footer-meta">' +
          '<span>Бесплатный симулятор · Без ставок на реальные деньги</span>' +
          '<span aria-hidden="true">·</span>' +
          '<a href="https://t.me/RPLVIRT_bot" target="_blank" rel="noopener noreferrer">@RPLVIRT_bot</a>' +
          '<span aria-hidden="true">·</span>' +
          '<a href="https://t.me/matchsmotr" target="_blank" rel="noopener noreferrer">@matchsmotr</a>' +
        '</div>' +
      '</div>';
    document.body.appendChild(f);
  }

  function bindTriggers() {
    document.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('[data-open-cookie-settings]') : null;
      if (!btn) return;
      ev.preventDefault();
      openModal();
    });
  }

  function bootConsent() {
    bindTriggers();
    ensureSpaFooter();
    if (!safeGet()) {
      ensureBanner().hidden = false;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootConsent);
  } else {
    bootConsent();
  }
})();
