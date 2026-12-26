/**
 * VLSI Insights Promotional Sale & Themeable Popup Engine (sale-promo.js)
 * Shared across:
 *   - index.html (Home page popup modal + optional top announcement bar)
 *   - pages/programs.html (Active sale banner + discounted prices on cards & drawer)
 *   - pages/cart.html (Displays sale savings & prevents double-discounting)
 *   - pages/admin.html (Preview & discount math helpers)
 */
(function (global) {
  'use strict';

  var DISMISS_KEY_PREFIX = 'vlsi_promo_dismissed_';
  var BAR_DISMISS_KEY = 'vlsi_promo_bar_dismissed_';
  var THEMES = {
    christmas_newyear: {
      label: 'Christmas & New Year',
      icon: '',
      flakeGlyphs: ['·', '•', '✧'],
      ribbonClass: ''
    },
    diwali: {
      label: 'Diwali / Festive Gold',
      icon: '',
      flakeGlyphs: ['·', '✧'],
      ribbonClass: 'program-sale-ribbon--gold'
    },
    summer: {
      label: 'Summer / Teal Glow',
      icon: '',
      flakeGlyphs: ['·'],
      ribbonClass: ''
    },
    minimal: {
      label: 'Brand Minimal',
      icon: '',
      flakeGlyphs: [],
      ribbonClass: ''
    },
    flash: {
      label: 'Flash Sale Urgency',
      icon: '',
      flakeGlyphs: ['·'],
      ribbonClass: ''
    }
  };

  function esc(str) {
    if (global.VlsiCMS && typeof global.VlsiCMS.escapeHtml === 'function') {
      return global.VlsiCMS.escapeHtml(str);
    }
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url, fallback) {
    if (global.VlsiCMS && typeof global.VlsiCMS.safeUrl === 'function') {
      return global.VlsiCMS.safeUrl(url, fallback);
    }
    return url || fallback || '#';
  }

  function getCampaign() {
    if (global.VlsiCMS) {
      return global.VlsiCMS.getCached('promo_sale');
    }
    return null;
  }

  function isCampaignActive(promo, nowMs) {
    if (!promo || !promo.enabled) return false;
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var val = Number(promo.discountValue) || 0;
    if (val <= 0) return false;

    if (promo.startsAt) {
      var startMs = Date.parse(promo.startsAt);
      if (!isNaN(startMs) && now < startMs) return false;
    }
    if (promo.endsAt) {
      var endMs = Date.parse(promo.endsAt);
      if (!isNaN(endMs) && now >= endMs) return false;
    }
    return true;
  }

  function getDiscountLabel(promo) {
    if (!promo) return '';
    var val = Number(promo.discountValue) || 0;
    if (val <= 0) return '';
    if (promo.discountType === 'flat') {
      return '₹' + Math.round(val).toLocaleString('en-IN') + ' OFF';
    }
    return Math.round(val) + '% OFF';
  }

  function isProgramEligible(promo, programId) {
    if (!isCampaignActive(promo)) return false;
    if (promo.scope === 'selected') {
      var list = Array.isArray(promo.selectedProgramIds) ? promo.selectedProgramIds : [];
      return list.indexOf(programId) !== -1;
    }
    return true;
  }

  function calcDiscountedPrice(originalPriceNum, promo, programId) {
    var orig = Number(originalPriceNum) || 0;
    if (orig <= 0 || !isProgramEligible(promo, programId)) {
      return {
        original: orig,
        final: orig,
        saved: 0,
        hasDiscount: false,
        label: ''
      };
    }

    var val = Number(promo.discountValue) || 0;
    var saved = 0;
    if (promo.discountType === 'flat') {
      saved = Math.min(orig, Math.round(val));
    } else {
      var pct = Math.min(90, Math.max(0, val));
      saved = Math.round(orig * (pct / 100));
    }
    var finalPrice = Math.max(0, orig - saved);

    return {
      original: orig,
      final: finalPrice,
      saved: saved,
      hasDiscount: saved > 0 && finalPrice < orig,
      label: getDiscountLabel(promo)
    };
  }

  function formatINR(num) {
    return '₹' + Math.round(Number(num) || 0).toLocaleString('en-IN');
  }

  function getTimeLeft(endsAt) {
    if (!endsAt) return null;
    var endMs = Date.parse(endsAt);
    if (isNaN(endMs)) return null;
    var diff = Math.max(0, endMs - Date.now());
    var days = Math.floor(diff / 86400000);
    var hours = Math.floor((diff % 86400000) / 3600000);
    var mins = Math.floor((diff % 3600000) / 60000);
    var secs = Math.floor((diff % 60000) / 1000);
    return {
      expired: diff <= 0,
      diff: diff,
      days: String(days).padStart(2, '0'),
      hours: String(hours).padStart(2, '0'),
      mins: String(mins).padStart(2, '0'),
      secs: String(secs).padStart(2, '0')
    };
  }

  var SNOWFLAKE_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">' +
      '<line x1="12" y1="2" x2="12" y2="22"/>' +
      '<line x1="2" y1="12" x2="22" y2="12"/>' +
      '<line x1="4.9" y1="4.9" x2="19.1" y2="19.1"/>' +
      '<line x1="19.1" y1="4.9" x2="4.9" y2="19.1"/>' +
      '<polyline points="9.5,4.5 12,7 14.5,4.5"/>' +
      '<polyline points="9.5,19.5 12,17 14.5,19.5"/>' +
    '</svg>';

  var SPRIG_SVG =
    '<svg viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M-4 -4 C18 18, 36 28, 66 34" stroke="#2d6a4f" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M-4 -4 C14 22, 24 44, 30 72" stroke="#2d6a4f" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M18 14 L26 4 M24 18 L36 12 M34 24 L42 13 M42 28 L52 19 M50 31 L60 24" stroke="#40916c" stroke-width="1.2" stroke-linecap="round"/>' +
      '<path d="M14 20 L4 28 M18 28 L8 38 M22 38 L11 49 M26 48 L16 60" stroke="#40916c" stroke-width="1.2" stroke-linecap="round"/>' +
      '<circle cx="22" cy="22" r="3.4" fill="#9e2a2b"/>' +
      '<circle cx="29" cy="19" r="2.8" fill="#b53334"/>' +
      '<circle cx="25" cy="28" r="2.6" fill="#8b2223"/>' +
      '<circle cx="66" cy="34" r="1.8" fill="#e5c166" opacity="0.85"/>' +
      '<circle cx="30" cy="72" r="1.8" fill="#e5c166" opacity="0.85"/>' +
    '</svg>';

  var EMBLEM_CHRISTMAS_SVG =
    '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' +
      /* New Year 4-point star at apex */
      '<path d="M20 3 L21.4 6.6 L25 8 L21.4 9.4 L20 13 L18.6 9.4 L15 8 L18.6 6.6 Z" fill="currentColor" stroke="none"/>' +
      /* Crisp symmetrical pine silhouette */
      '<path d="M20 14 L12.5 22.5 H16.5 L10 30 H30 L23.5 22.5 H27.5 Z"/>' +
      /* Trunk */
      '<line x1="20" y1="30" x2="20" y2="35"/>' +
      '<line x1="16" y1="35" x2="24" y2="35"/>' +
      /* Minimal ornament / solder-pad nodes */
      '<circle cx="17" cy="26" r="1.3" fill="#b53334" stroke="none"/>' +
      '<circle cx="23" cy="26" r="1.3" fill="currentColor" stroke="none"/>' +
      '<circle cx="20" cy="20" r="1.1" fill="#b53334" stroke="none"/>' +
    '</svg>';

  function buildThemeArtHtml(themeKey) {
    if (themeKey === 'christmas_newyear') {
      return {
        corners:
          '<div class="vlsi-promo-corner vlsi-promo-corner--tl" aria-hidden="true">' + SPRIG_SVG + '</div>' +
          '<div class="vlsi-promo-corner vlsi-promo-corner--br" aria-hidden="true">' + SPRIG_SVG + '</div>',
        emblem: '<div class="vlsi-promo-emblem" aria-hidden="true">' + EMBLEM_CHRISTMAS_SVG + '</div>',
        yearTag: '<div class="vlsi-promo-year-tag" aria-hidden="true">2026 &rarr; 2027</div>'
      };
    }
    return { corners: '', emblem: '', yearTag: '' };
  }

  function buildSnowHtml(themeKey, enabled) {
    if (!enabled) return '';
    var t = THEMES[themeKey] ? THEMES[themeKey] : THEMES.christmas_newyear;
    if (!t.flakeGlyphs || !t.flakeGlyphs.length) return '';
    var isXmas = themeKey === 'christmas_newyear';
    var html = '<div class="vlsi-promo-snow" aria-hidden="true">';
    for (var i = 0; i < 10; i++) {
      var left = i < 5 ? (3 + i * 3.8) : (80 + (i - 5) * 4);
      var dur = (9 + (i % 4) * 2.2).toFixed(1);
      var delay = ((i * 1.1) % 6).toFixed(1);
      var size = isXmas ? (11 + (i % 3) * 4) : (9 + (i % 3) * 2);
      var content = isXmas ? SNOWFLAKE_SVG : t.flakeGlyphs[i % t.flakeGlyphs.length];
      html += '<span class="vlsi-promo-flake" style="left:' + left + '%;width:' + size + 'px;height:' + size + 'px;font-size:' + size + 'px;animation-duration:' + dur + 's;animation-delay:-' + delay + 's;">' + content + '</span>';
    }
    html += '</div>';
    return html;
  }

  function getCampaignSignature(promo) {
    return [
      promo.theme || 'christmas_newyear',
      promo.headline || '',
      promo.discountType || '',
      promo.discountValue || '',
      promo.endsAt || ''
    ].join('|');
  }

  function shouldShowPopup(promo) {
    var freq = promo.frequency || 'session';
    if (freq === 'always') return true;
    var sig = getCampaignSignature(promo);
    var key = DISMISS_KEY_PREFIX + sig;
    try {
      if (freq === 'session') {
        return sessionStorage.getItem(key) !== '1';
      }
      if (freq === 'daily') {
        var last = parseInt(localStorage.getItem(key) || '0', 10);
        return !last || (Date.now() - last) > 86400000;
      }
    } catch (e) {}
    return true;
  }

  function markPopupDismissed(promo) {
    var freq = promo.frequency || 'session';
    var sig = getCampaignSignature(promo);
    var key = DISMISS_KEY_PREFIX + sig;
    try {
      if (freq === 'session') sessionStorage.setItem(key, '1');
      else if (freq === 'daily') localStorage.setItem(key, String(Date.now()));
    } catch (e) {}
  }

  function buildRedirectHref(promo, isRootPage) {
    var raw = (promo.redirectUrl || '').trim();
    if (!raw) {
      raw = isRootPage ? 'pages/programs.html?sale=1' : 'programs.html?sale=1';
    } else if (!isRootPage && raw.indexOf('pages/') === 0) {
      raw = raw.slice('pages/'.length);
    }
    var url = safeUrl(raw, isRootPage ? 'pages/programs.html' : 'programs.html');
    if (promo.promoCode && url.indexOf('promo=') === -1) {
      url += (url.indexOf('?') === -1 ? '?' : '&') + 'promo=' + encodeURIComponent(promo.promoCode.trim().toUpperCase());
    }
    if (url.indexOf('sale=') === -1) {
      url += (url.indexOf('?') === -1 ? '?' : '&') + 'sale=1';
    }
    return url;
  }

  function copyText(text, btn) {
    if (!text) return;
    function done() {
      if (!btn) return;
      var old = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(function () { btn.textContent = old; }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        done();
      });
    } else {
      try {
        var inp = document.createElement('textarea');
        inp.value = text;
        inp.style.position = 'fixed';
        inp.style.opacity = '0';
        document.body.appendChild(inp);
        inp.select();
        document.execCommand('copy');
        inp.remove();
      } catch (e) {}
      done();
    }
  }

  var activeTimerIds = [];
  function clearPromoTimers() {
    while (activeTimerIds.length) {
      clearInterval(activeTimerIds.pop());
    }
  }

  function renderAnnouncementBar(promo, isRootPage) {
    var existing = document.getElementById('vlsiPromoBar');
    if (existing) existing.remove();
    if (!isCampaignActive(promo) || !promo.showAnnouncementBar) return;

    var barKey = BAR_DISMISS_KEY + getCampaignSignature(promo);
    try {
      if (sessionStorage.getItem(barKey) === '1') return;
    } catch (e) {}

    var themeKey = THEMES[promo.theme] ? promo.theme : 'christmas_newyear';
    var theme = THEMES[themeKey];
    var bar = document.createElement('div');
    bar.id = 'vlsiPromoBar';
    bar.className = 'vlsi-promo-bar vlsi-promo-theme-' + themeKey;
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Promotional announcement');

    var disc = getDiscountLabel(promo);
    var href = buildRedirectHref(promo, isRootPage);

    var badgePrefix = theme.icon ? theme.icon + ' ' : '';
    bar.innerHTML =
      '<span class="vlsi-promo-bar__badge">' + badgePrefix + esc(disc) + '</span>' +
      '<span class="vlsi-promo-bar__text">' + esc(promo.headline || promo.badge || 'Special Offer Live') +
        (promo.promoCode ? ' &middot; Code <strong>' + esc(promo.promoCode.toUpperCase()) + '</strong>' : '') +
      '</span>' +
      (promo.showCountdown && promo.endsAt ? '<span class="vlsi-promo-bar__timer" id="vlsiPromoBarTimer">--d --h --m --s</span>' : '') +
      '<a href="' + esc(href) + '" class="vlsi-promo-bar__cta">' + esc(promo.ctaText || 'View programs') + ' &rarr;</a>' +
      '<button type="button" class="vlsi-promo-bar__close" aria-label="Dismiss announcement">&times;</button>';

    document.body.insertBefore(bar, document.body.firstChild);

    bar.querySelector('.vlsi-promo-bar__close').addEventListener('click', function () {
      try { sessionStorage.setItem(barKey, '1'); } catch (e) {}
      bar.remove();
    });

    if (promo.showCountdown && promo.endsAt) {
      var timerEl = bar.querySelector('#vlsiPromoBarTimer');
      function tickBar() {
        var t = getTimeLeft(promo.endsAt);
        if (!t || t.expired) {
          bar.remove();
          return;
        }
        if (timerEl) timerEl.textContent = t.days + 'd ' + t.hours + 'h ' + t.mins + 'm ' + t.secs + 's';
      }
      tickBar();
      activeTimerIds.push(setInterval(tickBar, 1000));
    }
  }

  function renderPopupModal(promo, isRootPage, forceShow) {
    var existing = document.getElementById('vlsiPromoBackdrop');
    if (existing) existing.remove();
    if (!isCampaignActive(promo)) return;
    if (!forceShow && !shouldShowPopup(promo)) return;

    var themeKey = THEMES[promo.theme] ? promo.theme : 'christmas_newyear';
    var theme = THEMES[themeKey];
    var disc = getDiscountLabel(promo);
    var href = buildRedirectHref(promo, isRootPage);

    var backdrop = document.createElement('div');
    backdrop.id = 'vlsiPromoBackdrop';
    backdrop.className = 'vlsi-promo-backdrop vlsi-promo-theme-' + themeKey;
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'vlsiPromoModalTitle');

    var countdownHtml = '';
    if (promo.showCountdown && promo.endsAt) {
      countdownHtml =
        '<div class="vlsi-promo-countdown" id="vlsiPromoCountdown" aria-label="Offer countdown">' +
          '<div class="vlsi-promo-unit"><strong data-u="d">00</strong><span>Days</span></div>' +
          '<span class="vlsi-promo-colon">:</span>' +
          '<div class="vlsi-promo-unit"><strong data-u="h">00</strong><span>Hrs</span></div>' +
          '<span class="vlsi-promo-colon">:</span>' +
          '<div class="vlsi-promo-unit"><strong data-u="m">00</strong><span>Min</span></div>' +
          '<span class="vlsi-promo-colon">:</span>' +
          '<div class="vlsi-promo-unit"><strong data-u="s">00</strong><span>Sec</span></div>' +
        '</div>';
    }

    var codeHtml = '';
    if (promo.promoCode && promo.promoCode.trim()) {
      var code = promo.promoCode.trim().toUpperCase();
      codeHtml =
        '<div class="vlsi-promo-code-row">' +
          '<span class="vlsi-promo-code-label">Code</span>' +
          '<span class="vlsi-promo-code-val">' + esc(code) + '</span>' +
          '<button type="button" class="vlsi-promo-copy-btn" data-copy-code="' + esc(code) + '">Copy</button>' +
        '</div>';
    }

    var modalBadgePrefix = theme.icon ? theme.icon + ' ' : '';
    var art = buildThemeArtHtml(themeKey);
    backdrop.innerHTML =
      '<div class="vlsi-promo-modal">' +
        '<div class="vlsi-promo-garland" aria-hidden="true"></div>' +
        art.corners +
        buildSnowHtml(themeKey, promo.showSnowEffect !== false) +
        '<button type="button" class="vlsi-promo-close" aria-label="Close offer popup">&times;</button>' +
        '<div class="vlsi-promo-content">' +
          art.emblem +
          '<div class="vlsi-promo-badge">' + modalBadgePrefix + esc(promo.badge || 'Limited-time offer') + '</div>' +
          '<div class="vlsi-promo-discount-pill">' + esc(disc) + '</div>' +
          art.yearTag +
          '<h2 class="vlsi-promo-title" id="vlsiPromoModalTitle">' + esc(promo.headline || 'Seasonal Training Sale') + '</h2>' +
          '<p class="vlsi-promo-sub">' + esc(promo.subheadline || '') + '</p>' +
          countdownHtml +
          codeHtml +
          '<a href="' + esc(href) + '" class="vlsi-promo-cta" id="vlsiPromoCtaBtn">' + esc(promo.ctaText || 'View discounted programs') + ' <span aria-hidden="true">&rarr;</span></a>' +
          (promo.footerNote ? '<p class="vlsi-promo-foot">' + esc(promo.footerNote) + '</p>' : '') +
        '</div>' +
      '</div>';

    document.body.appendChild(backdrop);

    function closeModal() {
      backdrop.classList.remove('open');
      if (!forceShow) markPopupDismissed(promo);
      setTimeout(function () { if (backdrop.parentNode) backdrop.remove(); }, 300);
      document.removeEventListener('keydown', onKey);
    }

    function onKey(e) {
      if (e.key === 'Escape') closeModal();
    }

    backdrop.querySelector('.vlsi-promo-close').addEventListener('click', closeModal);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', onKey);

    var ctaBtn = backdrop.querySelector('#vlsiPromoCtaBtn');
    if (ctaBtn) {
      ctaBtn.addEventListener('click', function () {
        if (!forceShow) markPopupDismissed(promo);
      });
    }

    var copyBtn = backdrop.querySelector('[data-copy-code]');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(copyBtn.getAttribute('data-copy-code'), copyBtn);
      });
    }

    if (promo.showCountdown && promo.endsAt) {
      function tickModal() {
        var t = getTimeLeft(promo.endsAt);
        if (!t || t.expired) {
          closeModal();
          return;
        }
        var dEl = backdrop.querySelector('[data-u="d"]');
        var hEl = backdrop.querySelector('[data-u="h"]');
        var mEl = backdrop.querySelector('[data-u="m"]');
        var sEl = backdrop.querySelector('[data-u="s"]');
        if (dEl) dEl.textContent = t.days;
        if (hEl) hEl.textContent = t.hours;
        if (mEl) mEl.textContent = t.mins;
        if (sEl) sEl.textContent = t.secs;
      }
      tickModal();
      activeTimerIds.push(setInterval(tickModal, 1000));
    }

    var delayMs = forceShow ? 80 : Math.max(0, (Number(promo.popupDelaySeconds) || 0) * 1000);
    setTimeout(function () {
      if (document.body.contains(backdrop)) {
        backdrop.classList.add('open');
      }
    }, delayMs);
  }

  function renderProgramsSaleBanner(promo, containerId) {
    var existing = document.getElementById('vlsiProgramsSaleBanner');
    if (existing) existing.remove();
    if (!isCampaignActive(promo)) return;

    var host = document.getElementById(containerId || 'programCardsContainer');
    if (!host || !host.parentNode) return;

    var themeKey = THEMES[promo.theme] ? promo.theme : 'christmas_newyear';
    var theme = THEMES[themeKey];
    var disc = getDiscountLabel(promo);

    var banner = document.createElement('div');
    banner.id = 'vlsiProgramsSaleBanner';
    banner.className = 'vlsi-programs-sale-banner vlsi-promo-theme-' + themeKey;

    var scopeText = promo.scope === 'selected'
      ? 'Applied on selected training tracks below.'
      : 'Auto-applied on all priced training programs below.';

    var bannerBadgePrefix = theme.icon ? theme.icon + ' ' : '';
    banner.innerHTML =
      '<div class="vlsi-programs-sale-banner__left">' +
        '<span class="vlsi-programs-sale-banner__badge">' + bannerBadgePrefix + esc(promo.badge || 'Active sale') + ' &middot; ' + esc(disc) + '</span>' +
        '<h3 class="vlsi-programs-sale-banner__title">' + esc(promo.headline || 'Limited-time discount applied') + '</h3>' +
        '<p class="vlsi-programs-sale-banner__sub">' + esc(scopeText) + '</p>' +
      '</div>' +
      '<div class="vlsi-programs-sale-banner__right">' +
        (promo.promoCode ? '<div class="vlsi-promo-code-row" style="margin:0;"><span class="vlsi-promo-code-label">Code</span><span class="vlsi-promo-code-val">' + esc(promo.promoCode.toUpperCase()) + '</span><button type="button" class="vlsi-promo-copy-btn" data-copy-code="' + esc(promo.promoCode.toUpperCase()) + '">Copy</button></div>' : '') +
        (promo.showCountdown && promo.endsAt ? '<span class="vlsi-promo-bar__timer" id="vlsiProgramsSaleTimer" style="font-size:0.84rem;padding:7px 12px;">--d --h --m --s</span>' : '') +
      '</div>';

    host.parentNode.insertBefore(banner, host);

    var copyBtn = banner.querySelector('[data-copy-code]');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(copyBtn.getAttribute('data-copy-code'), copyBtn);
      });
    }

    if (promo.showCountdown && promo.endsAt) {
      var timerEl = banner.querySelector('#vlsiProgramsSaleTimer');
      function tickBanner() {
        var t = getTimeLeft(promo.endsAt);
        if (!t || t.expired) {
          banner.remove();
          return;
        }
        if (timerEl) timerEl.textContent = t.days + 'd : ' + t.hours + 'h : ' + t.mins + 'm : ' + t.secs + 's';
      }
      tickBanner();
      activeTimerIds.push(setInterval(tickBanner, 1000));
    }
  }

  function renderSeasonalAmbience(promo, isRootPage) {
    var existingSnow = document.getElementById('vlsiSeasonalSnow');
    if (existingSnow) existingSnow.remove();
    var existingPill = document.getElementById('vlsiHeroSeasonPill');
    if (existingPill) existingPill.remove();
    var existingCorner = document.getElementById('vlsiSiteCornerSprig');
    if (existingCorner) existingCorner.remove();
    var existingFooterNote = document.getElementById('vlsiFooterSeasonNote');
    if (existingFooterNote) existingFooterNote.remove();

    var vibesOn = promo && promo.siteVibesEnabled !== false && isCampaignActive(promo);
    if (!vibesOn) {
      document.body.removeAttribute('data-vlsi-seasonal');
      return;
    }

    var themeKey = THEMES[promo.theme] ? promo.theme : 'christmas_newyear';
    document.body.setAttribute('data-vlsi-seasonal', themeKey);

    // Visible yet restrained Christmas & New Year elements across the whole website
    if (themeKey === 'christmas_newyear') {
      if (promo.showSnowEffect !== false) {
        var snow = document.createElement('div');
        snow.id = 'vlsiSeasonalSnow';
        snow.className = 'vlsi-seasonal-snow';
        snow.setAttribute('aria-hidden', 'true');
        var html = '';
        var toneClasses = ['', ' vlsi-seasonal-flake--gold', '', ' vlsi-seasonal-flake--crimson'];
        for (var i = 0; i < 20; i++) {
          var left = (i * 5.1 + (i % 3) * 1.3) % 97;
          var size = 11 + (i % 4) * 3;
          var dur = (10 + (i % 5) * 2.4).toFixed(1);
          var delay = ((i * 1.1) % 9).toFixed(1);
          var tone = toneClasses[i % toneClasses.length];
          html += '<span class="vlsi-seasonal-flake' + tone + '" style="left:' + left + '%;width:' + size + 'px;height:' + size + 'px;animation-duration:' + dur + 's;animation-delay:-' + delay + 's;">' + SNOWFLAKE_SVG + '</span>';
        }
        snow.innerHTML = html;
        document.body.appendChild(snow);
      }

      var corner = document.createElement('div');
      corner.id = 'vlsiSiteCornerSprig';
      corner.className = 'vlsi-site-corner-sprig';
      corner.setAttribute('aria-hidden', 'true');
      corner.innerHTML = SPRIG_SVG;
      document.body.appendChild(corner);

      var footerBottom = document.querySelector('footer .footer-bottom, footer');
      if (footerBottom) {
        var fNote = document.createElement('div');
        fNote.id = 'vlsiFooterSeasonNote';
        fNote.className = 'vlsi-footer-season-note';
        fNote.innerHTML = EMBLEM_CHRISTMAS_SVG + '<span>Season&rsquo;s Greetings &middot; Happy New Year 2027</span>';
        footerBottom.appendChild(fNote);
      }
    }

    // Quiet seasonal offer pill right above hero headline on Home page
    if (isRootPage) {
      var heroContent = document.querySelector('.hero-content');
      var headline = heroContent && heroContent.querySelector('.hero-headline');
      if (heroContent && headline) {
        var pill = document.createElement('a');
        pill.id = 'vlsiHeroSeasonPill';
        pill.className = 'vlsi-hero-season-pill';
        pill.href = buildRedirectHref(promo, true);
        var disc = getDiscountLabel(promo);
        pill.innerHTML =
          '<span class="vlsi-hero-season-pill__dot" aria-hidden="true"></span>' +
          '<span>' + esc(promo.badge || 'Seasonal offer') + '</span>' +
          (disc ? '<span class="vlsi-hero-season-pill__accent">' + esc(disc) + '</span>' : '') +
          '<span aria-hidden="true" style="opacity:0.65;">&rarr;</span>';
        heroContent.insertBefore(pill, headline);
      }
    }
  }

  function initSiteVibes() {
    function apply(promo) {
      clearPromoTimers();
      renderSeasonalAmbience(promo, false);
      renderAnnouncementBar(promo, false);
    }

    if (global.VlsiCMS) {
      apply(global.VlsiCMS.getCached('promo_sale'));
      global.VlsiCMS.load('promo_sale').then(apply);
      global.addEventListener('storage', function (e) {
        if (e.key === global.VlsiCMS.STORAGE_PREFIX + 'promo_sale') {
          apply(global.VlsiCMS.getCached('promo_sale'));
        }
      });
    }
  }

  function initHome(options) {
    var opts = options || {};
    var urlParams = new URLSearchParams(window.location.search);
    var forcePreview = urlParams.get('preview_sale') === '1' || !!opts.forceShow;

    function apply(promo) {
      clearPromoTimers();
      renderSeasonalAmbience(promo, true);
      renderAnnouncementBar(promo, true);
      renderPopupModal(promo, true, forcePreview);
    }

    if (global.VlsiCMS) {
      apply(global.VlsiCMS.getCached('promo_sale'));
      global.VlsiCMS.load('promo_sale').then(apply);
      global.addEventListener('storage', function (e) {
        if (e.key === global.VlsiCMS.STORAGE_PREFIX + 'promo_sale') {
          apply(global.VlsiCMS.getCached('promo_sale'));
        }
      });
    }
  }

  function initProgramsPage(onPromoUpdate) {
    function apply(promo) {
      clearPromoTimers();
      renderSeasonalAmbience(promo, false);
      renderAnnouncementBar(promo, false);
      renderProgramsSaleBanner(promo, 'programCardsContainer');
      if (typeof onPromoUpdate === 'function') onPromoUpdate(promo);
    }

    if (global.VlsiCMS) {
      var cached = global.VlsiCMS.getCached('promo_sale');
      apply(cached);
      global.VlsiCMS.load('promo_sale').then(apply);
      global.addEventListener('storage', function (e) {
        if (e.key === global.VlsiCMS.STORAGE_PREFIX + 'promo_sale') {
          apply(global.VlsiCMS.getCached('promo_sale'));
        }
      });
    }
  }

  global.VlsiPromo = {
    THEMES: THEMES,
    getCampaign: getCampaign,
    isCampaignActive: isCampaignActive,
    getDiscountLabel: getDiscountLabel,
    isProgramEligible: isProgramEligible,
    calcDiscountedPrice: calcDiscountedPrice,
    formatINR: formatINR,
    getTimeLeft: getTimeLeft,
    buildThemeArtHtml: buildThemeArtHtml,
    buildSnowHtml: buildSnowHtml,
    renderAnnouncementBar: renderAnnouncementBar,
    renderPopupModal: renderPopupModal,
    renderProgramsSaleBanner: renderProgramsSaleBanner,
    initHome: initHome,
    initProgramsPage: initProgramsPage,
    initSiteVibes: initSiteVibes
  };
})(window);
