/* woodenTAMPER — interaction */
(function () {
  'use strict';

  var header = document.getElementById('siteHeader');
  var toggle = document.getElementById('menuToggle');
  var menu = document.getElementById('mobileMenu');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header state ---------- */
  var lastY = 0;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle('is-scrolled', y > 24);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  function openMenu() {
    menu.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', '메뉴 닫기');
    document.body.style.overflow = 'hidden';
    var first = menu.querySelector('a');
    if (first) first.focus({ preventScroll: true });
  }
  function closeMenu() {
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '메뉴 열기');
    document.body.style.overflow = '';
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      if (menu.hidden) openMenu(); else closeMenu();
    });
    menu.addEventListener('click', function (e) {
      var link = e.target.closest('a');
      if (link && link.getAttribute('href').charAt(0) === '#') closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { closeMenu(); toggle.focus(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080 && !menu.hidden) closeMenu();
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  reveals.forEach(function (el) {
    var d = el.getAttribute('data-delay');
    if (d) el.style.setProperty('--d', d + 'ms');
  });
  if (!('IntersectionObserver' in window) || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- active nav ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = navLinks.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  }).filter(Boolean);
  var heroEl = document.getElementById('top');
  if (heroEl) sections.push(heroEl);

  if (sections.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', id !== '#top' && a.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- copy to clipboard ---------- */
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2000);
  }
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'absolute'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        if (legacyCopy(text)) return;
        throw new Error('copy failed');
      });
    }
    return legacyCopy(text) ? Promise.resolve() : Promise.reject(new Error('copy failed'));
  }

  var copyBtn = document.getElementById('copyKakao');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var id = document.getElementById('kakaoId').textContent.trim();
      copyText(id).then(function () {
        showToast('카카오톡 ID를 복사했습니다 · ' + id);
      }, function () {
        showToast('복사에 실패했습니다 · ' + id);
      });
    });
  }

  /* ---------- copy inquiry e-mail ---------- */
  var copyEmail = document.getElementById('copyEmail');
  if (copyEmail) {
    copyEmail.addEventListener('click', function () {
      var email = (copyEmail.getAttribute('data-copy') || 'woodentamper@naver.com').trim();
      var label = copyEmail.textContent;
      copyText(email).then(function () {
        showToast('복사되었습니다 · ' + email);
        copyEmail.textContent = '복사됨';
        copyEmail.classList.add('is-copied');
        setTimeout(function () {
          copyEmail.textContent = label;
          copyEmail.classList.remove('is-copied');
        }, 1800);
      }, function () {
        showToast('복사가 안 되면 주소를 직접 선택해 주세요 · ' + email);
      });
    });
  }

  /* ---------- video tabs ---------- */
  var tablist = document.querySelector('.vtabs');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('.vtab'));
    function selectTab(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus({ preventScroll: true });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { selectTab(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); selectTab(next, true); }
      });
    });
  }

  /* ---------- gallery category tabs ---------- */
  var gtabs = document.querySelector('.gtabs');
  if (gtabs) {
    var gtabsList = Array.prototype.slice.call(gtabs.querySelectorAll('.gtab'));
    var gSelect = function (tab, focus) {
      gtabsList.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus({ preventScroll: true });
    };
    gtabsList.forEach(function (tab, i) {
      tab.addEventListener('click', function () { gSelect(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = gtabsList[(i + 1) % gtabsList.length];
        else if (e.key === 'ArrowLeft') next = gtabsList[(i - 1 + gtabsList.length) % gtabsList.length];
        else if (e.key === 'Home') next = gtabsList[0];
        else if (e.key === 'End') next = gtabsList[gtabsList.length - 1];
        if (next) { e.preventDefault(); gSelect(next, true); }
      });
    });
  }

  /* ---------- mobile action bar ---------- */
  var moBar = document.getElementById('moBar');
  if (moBar) {
    var footer = document.querySelector('.site-footer');
    var barTick = false;
    var updateBar = function () {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      var nearFooter = false;
      if (footer) {
        var r = footer.getBoundingClientRect();
        nearFooter = r.top < window.innerHeight - 10;
      }
      if (y > 480 && !nearFooter) moBar.classList.add('is-on');
      else moBar.classList.remove('is-on');
      barTick = false;
    };
    window.addEventListener('scroll', function () {
      if (!barTick) { barTick = true; window.requestAnimationFrame(updateBar); }
    }, { passive: true });
    window.addEventListener('resize', updateBar, { passive: true });
    updateBar();
  }

  /* ---------- year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
