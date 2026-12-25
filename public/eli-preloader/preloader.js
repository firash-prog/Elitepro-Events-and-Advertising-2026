/*! Eli preloader for ElitePro Events. No dependencies.
 *  Put this straight after <body>:  <script src="/eli-preloader/preloader.js"></script>
 *  Options (attributes on the script tag):
 *    data-hold="1000"     ms the finished message stays on screen
 *    data-every-visit     play on every page load, not once per browser session
 */
(function () {
  'use strict';
  var tag = document.currentScript;
  var base = new URL('./', tag ? tag.src : location.href).href;
  var hold = tag && tag.hasAttribute('data-hold') ? +tag.getAttribute('data-hold') : 1000;
  var everyVisit = !!(tag && tag.hasAttribute('data-every-visit'));

  var KEY = 'eli-preloader-seen';
  var WELCOME = 4.4;      // seconds: Eli's arms are open, loader is full
  var MESSAGE = 7.2;      // seconds: lettering is complete
  var MAX_WAIT = 12000;   // never keep a visitor longer than this for a slow page
  var VIDEO_WAIT = 4000;  // give up on the film if it has not started by then

  // Loader value painted on Eli's chest at each moment of the film.
  var T = [0, 2, 3.5, 4.3], P = [0, 0.35, 0.75, 1];
  function charge(t) {
    for (var i = 1; i < T.length; i++) {
      if (t <= T[i]) return P[i - 1] + (P[i] - P[i - 1]) * (t - T[i - 1]) / (T[i] - T[i - 1]);
    }
    return 1;
  }

  // Real page progress, 0 to 1: HTML parsed, then images, then everything.
  function pageProgress() {
    if (document.readyState === 'complete') return 1;
    if (document.readyState === 'loading') return 0.3;
    var all = 0, done = 0;
    [].forEach.call(document.images, function (img) {
      if (img.loading === 'lazy' || img.closest('#eli-preloader')) return;
      all++; if (img.complete) done++;
    });
    return 0.5 + 0.4 * (all ? done / all : 1);
  }

  var CSS =
    'html{overflow:hidden}' +
    '#eli-preloader{position:fixed;inset:0;z-index:2147483000;overflow:hidden;opacity:1;transition:opacity .6s ease;' +
      'background:linear-gradient(#e9e9e8 0,#eeeeed 38%,#f8f8f8 66%,#f5f5f4 100%)}' +
    '#eli-preloader.eli-out{opacity:0;pointer-events:none}' +
    // Fills the screen on desktop; on tall phones the full message still fits.
    '.eli-stage{position:absolute;left:50%;top:50%;width:min(max(100vw,177.78vh),158vw);aspect-ratio:16/9;transform:translate(-50%,-50%)}' +
    '.eli-stage>img,.eli-stage>video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}' +
    '.eli-stage>video{opacity:0}.eli-stage.eli-live>video{opacity:1}' +
    '.eli-load{position:absolute;left:50%;top:74.9%;width:max(19.8%,min(60vw,250px));transform:translateX(-50%);transition:opacity .3s}' +
    '.eli-load.eli-off{opacity:0}' +
    '.eli-track{height:clamp(8px,1.05vw,20px);padding:clamp(1.5px,.16vw,3px);border-radius:99px;background:#ececec;' +
      'box-shadow:inset 0 2px 4px rgba(20,40,48,.24),0 1px 0 #fff}' +
    '.eli-fill{height:100%;min-width:3%;border-radius:99px;clip-path:inset(0 100% 0 0 round 99px);' +
      'background:linear-gradient(90deg,#ffd61e,#ffe214 12%,#96d254 45%,#2ec8aa 75%,#1eaac4)}' +
    '.eli-pct{margin-top:.5em;text-align:right;color:#5d6b70;font:600 clamp(14px,1.3vw,25px)/1.2 Montserrat,system-ui,sans-serif;font-variant-numeric:tabular-nums}' +
    '.eli-skip{position:absolute;inset-inline-end:max(20px,env(safe-area-inset-right));bottom:max(20px,env(safe-area-inset-bottom));' +
      'min-height:44px;padding:0 20px;border:1px solid #b9c4c7;border-radius:99px;background:rgba(255,255,255,.75);color:#052633;' +
      'font:600 15px/1 Montserrat,system-ui,sans-serif;cursor:pointer}' +
    '.eli-skip:hover{background:#fff;border-color:#00796e}.eli-skip:focus-visible{outline:3px solid #00796e;outline-offset:3px}' +
    '@media (max-aspect-ratio:9/8){.eli-stage>img,.eli-stage>video{' +
      '-webkit-mask-image:linear-gradient(transparent,#000 16%,#000 88%,transparent);mask-image:linear-gradient(transparent,#000 16%,#000 88%,transparent)}}';

  function play(opt) {
    opt = opt || {};
    var ar = (document.documentElement.lang || '').slice(0, 2) === 'ar';
    var root = document.getElementById('eli-preloader');
    if (!root) {
      root = document.createElement('div'); root.id = 'eli-preloader';
      (document.body || document.documentElement).prepend(root);
    }
    var still = opt.still || matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !!(navigator.connection && navigator.connection.saveData);
    root.className = '';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', ar ? 'جارٍ تحميل الموقع' : 'Loading ElitePro Events');
    root.innerHTML = '<style>' + CSS + '</style>' +
      '<div class="eli-stage"><img alt="" src="' + base + (still ? 'message.webp' : 'start.webp') + '">' +
      (still ? '' : '<video muted playsinline preload="auto" disablepictureinpicture aria-hidden="true" tabindex="-1">' +
        '<source src="' + base + 'eli.webm" type="video/webm"><source src="' + base + 'eli.mp4" type="video/mp4"></video>' +
        '<div class="eli-load" dir="ltr" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' +
        '<div class="eli-track"><div class="eli-fill"></div></div><div class="eli-pct">0%</div></div>') +
      '</div><button class="eli-skip" type="button">' + (ar ? 'تخطّي المقدمة' : 'Skip intro') + '</button>';

    var video = root.querySelector('video'), stage = root.querySelector('.eli-stage');
    var load = root.querySelector('.eli-load'), fill = root.querySelector('.eli-fill'), pct = root.querySelector('.eli-pct');
    var skip = root.querySelector('.eli-skip');
    var began = performance.now(), over = false, started = false, shown = -1, holdFrom = 0, asked = false;

    function ready() {
      var ms = performance.now() - began;
      if (ms > MAX_WAIT) return 1;
      return opt.simulate ? Math.min(1, ms / opt.simulate) : pageProgress();
    }
    function finish() {
      if (over) return; over = true;
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      removeEventListener('keydown', keys, true);
      root.classList.add('eli-out');
      if (video) video.pause();
      setTimeout(function () {
        root.innerHTML = ''; root.removeAttribute('role'); root.removeAttribute('aria-modal'); root.removeAttribute('aria-label');
        root.style.display = 'none';
        dispatchEvent(new CustomEvent('eli-preloader:done'));
      }, 620);
    }
    function keys(e) {
      if (e.key === 'Escape') finish();
      if (e.key === 'Tab') { e.preventDefault(); skip.focus(); }  // the page behind is covered
    }
    function start() {
      if (asked || !video) return; asked = true;
      var p = video.play();
      if (p) p.catch(function (e) { asked = false; if (e.name === 'NotAllowedError') toStill(); });
    }
    function toStill() {  // autoplay refused, for example iPhone Low Power Mode
      if (still || over) return; still = true; began = performance.now();
      stage.querySelector('img').src = base + 'message.webp'; video.remove(); video = null; load.remove();
    }
    function tick() {
      if (over) return;
      var ms = performance.now() - began, real = ready();
      if (still) {
        if (real >= 1 && ms > Math.max(1200, hold)) return finish();
      } else if (!started) {
        if (ms > VIDEO_WAIT) return real >= 1 ? finish() : toStill(), requestAnimationFrame(tick);
        if (video.currentTime > 0) { started = true; stage.classList.add('eli-live'); }
      } else {
        var t = video.currentTime, c = charge(t);
        // The film never claims more than the page has really loaded.
        if (t < WELCOME && real < 1 && c >= real) { if (!video.paused) { video.pause(); asked = false; } }
        else if (t < MESSAGE) { if (video.paused) start(); }
        else {
          if (!video.paused) video.pause();
          holdFrom = holdFrom || performance.now();
          if (performance.now() - holdFrom >= hold) return finish();
        }
        var n = Math.round(c * 100);
        if (n !== shown) {
          shown = n; pct.textContent = n + '%'; load.setAttribute('aria-valuenow', n);
        }
        fill.style.clipPath = 'inset(0 ' + (100 - Math.max(3, c * 100)) + '% 0 0 round 99px)';
        load.classList.toggle('eli-off', t >= WELCOME);
      }
      requestAnimationFrame(tick);
    }

    root.style.display = '';
    skip.addEventListener('click', finish);
    addEventListener('keydown', keys, true);
    start();
    requestAnimationFrame(tick);
  }

  window.EliPreloader = { play: play };

  var seen = false;
  try { seen = sessionStorage.getItem(KEY) === '1'; } catch (e) {}
  // Crawlers and the pre-render step get the page itself, never the film.
  var bot = navigator.webdriver || /bot|crawl|spider|headless|prerender|lighthouse/i.test(navigator.userAgent);
  if (!bot && (everyVisit || !seen)) play();
})();
