(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Screenshot galleries ---------- */
  var IMG = 'assets/img/';
  var GALLERIES = {
    'orbit': [
      ['1-splash.webp', 'Splash'], ['2-login.webp', 'Sign in with Google SSO'], ['3-crm-dashboard.webp', 'CRM dashboard'],
      ['4-crm-opportunities.webp', 'Opportunities'], ['5-opportunity-detail.webp', 'Opportunity details'], ['6-crm-pipeline.webp', 'Pipeline by stage'],
      ['7-hr-hub.webp', 'HR hub'], ['8-hr-dashboard.webp', 'HR dashboard'], ['9-hr-employees.webp', 'Employees'], ['10-employee-profile.webp', 'Employee profile']
    ],
    'tech-nest': [
      ['1-home.webp', 'Home'], ['2-product.webp', 'Product details'], ['3-cart.webp', 'Cart'],
      ['4-map.webp', 'Pick delivery location'], ['5-rtl.webp', 'Arabic RTL'], ['6-orders.webp', 'Orders']
    ],
    'future-tech': [
      ['1-voice.webp', 'Voice control'], ['2-devices.webp', 'Device control'], ['3-sensors.webp', 'Live sensors'],
      ['4-hardware.webp', 'The hardware', true], ['5-enclosure.webp', 'Enclosure', true]
    ],
    'cipher-x': [
      ['1-home.webp', 'Encryption Lab'], ['2-caesar-ar.webp', 'Caesar, Arabic'], ['3-vigenere.webp', 'Vigenère'], ['4-results.webp', 'All results']
    ],
    'mind-box': [['1-notes.webp', 'Notes'], ['2-tasks.webp', 'Tasks'], ['3-empty.webp', 'Empty state']]
  };
  var lbList = [], lbIndex = 0;

  document.querySelectorAll('.shots[data-shots]').forEach(function (box) {
    var key = box.getAttribute('data-shots'), list = GALLERIES[key] || [];
    list.forEach(function (it) {
      var src = IMG + key + '/' + it[0];
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'phone' + (it[2] ? ' photo-shot' : '');
      b.setAttribute('aria-label', 'Enlarge: ' + it[1]);
      b.innerHTML = '<span class="frame"><img loading="lazy" alt=""></span><span class="cap"></span>';
      var im = b.querySelector('img');
      im.src = src; im.alt = it[1] + ' screenshot'; im.decoding = 'async';
      b.querySelector('.cap').textContent = it[1];
      b.addEventListener('click', function () { openLb(box, src, it[1]); });
      box.appendChild(b);
    });
  });

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById('lightbox'), lbImg = document.getElementById('lb-img'), lbCap = document.getElementById('lb-cap');
  var lastFocus = null;
  function setLb(i) {
    lbIndex = (i + lbList.length) % lbList.length;
    lbImg.src = lbList[lbIndex].src; lbImg.alt = lbList[lbIndex].cap; lbCap.textContent = lbList[lbIndex].cap + '  ·  ' + (lbIndex + 1) + ' / ' + lbList.length;
  }
  function openLb(box, src, cap) {
    lbList = Array.prototype.map.call(box.querySelectorAll('.phone img'), function (im) { return { src: im.src, cap: im.alt.replace(/ screenshot$/, '') }; });
    var i = lbList.findIndex(function (x) { return x.src === new URL(src, location.href).href; });
    lastFocus = document.activeElement; lb.classList.remove('wide'); lb.hidden = false; document.body.style.overflow = 'hidden';
    setLb(i < 0 ? 0 : i); lb.querySelector('.lb-close').focus();
  }
  document.querySelectorAll('.cv-pages img').forEach(function (im) {
    im.style.cursor = 'zoom-in';
    im.addEventListener('click', function () {
      lbList = Array.prototype.map.call(document.querySelectorAll('.cv-pages img'), function (x, i) { return { src: x.src, cap: 'CV, page ' + (i + 1) }; });
      lastFocus = document.activeElement; lb.classList.add('wide'); lb.hidden = false; document.body.style.overflow = 'hidden';
      setLb(Array.prototype.indexOf.call(document.querySelectorAll('.cv-pages img'), im)); lb.querySelector('.lb-close').focus();
    });
  });
  function closeLb() { lb.classList.remove('wide'); lb.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  lb.querySelector('.lb-close').addEventListener('click', closeLb);
  lb.querySelector('.prev').addEventListener('click', function (e) { e.stopPropagation(); setLb(lbIndex - 1); });
  lb.querySelector('.next').addEventListener('click', function (e) { e.stopPropagation(); setLb(lbIndex + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb(); else if (e.key === 'ArrowLeft') setLb(lbIndex - 1); else if (e.key === 'ArrowRight') setLb(lbIndex + 1);
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) setLb(lbIndex + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ---------- Theme toggle ---------- */
  var themeBtn = document.getElementById('theme');
  function syncThemeLabel() {
    var dark = root.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    var m = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < m.length; i++) m[i].removeAttribute('media');
    if (m[0]) m[0].setAttribute('content', dark ? '#0a0f1d' : '#f6f8fc');
    if (m[1]) m[1].parentNode.removeChild(m[1]);
  }
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    syncThemeLabel(); readNetColor();
  });
  syncThemeLabel();

  /* ---------- Mobile menu ---------- */
  var nav = document.getElementById('nav'), menuBtn = document.getElementById('menu'), links = document.getElementById('links');
  function setMenu(open) {
    nav.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('menu-open')); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });

  /* ---------- Scroll: nav state, progress, active link ---------- */
  var progress = document.getElementById('progress'), ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset, h = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle('scrolled', y > 10);
    progress.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, y / h) : 0) + ')';
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  var anchors = Array.prototype.slice.call(links.querySelectorAll('a[href^="#"]'));
  if ('IntersectionObserver' in window) {
    var secs = anchors.map(function (a) { return document.querySelector(a.getAttribute('href')); });
    var spy = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) {
          var id = '#' + en.target.id;
          anchors.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { if (s) spy.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- Counters ---------- */
  function runCount(el) {
    var to = parseFloat(el.getAttribute('data-count')), suf = el.getAttribute('data-suffix') || '', dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    if (reduce) { el.textContent = to.toFixed(dec) + suf; return; }
    var t0 = null, dur = 1600;
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (to * e).toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { runCount(en.target); co.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  } else { counters.forEach(runCount); }

  /* ---------- Typed roles ---------- */
  var typed = document.getElementById('typed');
  var roles = ['Flutter Developer', 'Mobile Engineer', 'Machine Learning Learner', 'Clean Architecture Advocate'];
  if (reduce) { typed.textContent = roles[0]; }
  else {
    var ri = 0, ci = 0, del = false;
    (function tick() {
      var word = roles[ri];
      typed.textContent = word.slice(0, ci);
      var wait = del ? 38 : 85;
      if (!del && ci === word.length) { del = true; wait = 1700; }
      else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; wait = 350; }
      else ci += del ? -1 : 1;
      setTimeout(tick, wait);
    })();
  }

  /* ---------- Network background ---------- */
  var cv = document.getElementById('net'), ctx = cv.getContext && cv.getContext('2d'), netRGB = '140,190,255';
  function readNetColor() { var v = getComputedStyle(root).getPropertyValue('--net').trim(); if (v) netRGB = v.replace(/\s/g, ''); }
  readNetColor();
  if (ctx && !reduce) {
    var W = 0, H = 0, pts = [], dpr = Math.min(window.devicePixelRatio || 1, 2), mouse = { x: -999, y: -999 }, running = true;
    function largeViewportHeight() {
      var pr = document.createElement('div'); pr.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100vh;height:100lvh;visibility:hidden;pointer-events:none';
      document.body.appendChild(pr); var v = pr.offsetHeight || window.innerHeight; document.body.removeChild(pr);
      return Math.max(v, window.innerHeight);
    }
    function size() {
      W = window.innerWidth; H = largeViewportHeight();
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(70, Math.max(22, (W * H) / 26000)));
      pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28 });
    }
    size();
    var rt, lastW = window.innerWidth, lastH = window.innerHeight;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        /* mobile browsers fire resize when the address bar shows/hides: ignore small height-only changes */
        if (window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) < 160) return;
        lastW = window.innerWidth; lastH = window.innerHeight; size();
      }, 200);
    });
    window.addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    document.addEventListener('visibilitychange', function () { running = !document.hidden; if (running) draw(); });
    var LINK = 140;
    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { p.x += dx * .002; p.y += dy * .002; }
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 6.2832); ctx.fillStyle = 'rgba(' + netRGB + ',.55)'; ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], ex = p.x - q.x, ey = p.y - q.y, dd = ex * ex + ey * ey;
          if (dd < LINK * LINK) { ctx.strokeStyle = 'rgba(' + netRGB + ',' + (0.22 * (1 - Math.sqrt(dd) / LINK)).toFixed(3) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ---------- Copy buttons ---------- */
  document.querySelectorAll('.copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      function ok() { var old = btn.textContent; btn.textContent = 'Copied ✓'; btn.classList.add('done'); setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1600); }
      function fallback() {
        var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
        document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
        try { document.execCommand('copy'); ok(); } catch (e) {} document.body.removeChild(ta);
      }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
    });
  });

  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
})();
