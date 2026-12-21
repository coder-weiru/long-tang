/*
 * 回弄堂 — a "back to the home page" button for every game page.
 *
 * Add this one line just before </body> in a game page:
 *   <script src="https://long-tang.light-bulb.workers.dev/back-home.js" defer></script>
 *
 * The button links to the site this script is loaded from (the home page).
 * To point it somewhere else, add data-home to the tag:
 *   <script src="…/back-home.js" data-home="https://example.com/" defer></script>
 */
(function () {
  var script = document.currentScript;
  var home = script && script.getAttribute('data-home');
  if (!home) {
    try { home = new URL('./', script.src).href; } catch (e) { home = '/'; }
  }

  var style = document.createElement('style');
  style.textContent =
    '.lt-back{position:fixed;left:16px;bottom:16px;z-index:9999;display:inline-flex;align-items:center;gap:8px;' +
    'box-sizing:border-box;min-height:44px;padding:10px 18px;white-space:nowrap;background:#B23A2B;color:#F7EFDD;text-decoration:none;' +
    'font:700 16px/1 "Noto Serif SC",serif;letter-spacing:2px;border-radius:3px;' +
    'box-shadow:0 3px 0 #7E2418,0 0 0 2px #F7EFDD inset;transition:transform .15s ease}' +
    '.lt-back:hover{color:#F7EFDD;transform:translateY(-2px)}' +
    '.lt-back:focus-visible{outline:3px solid #F1D08A;outline-offset:3px}' +
    '@media (prefers-reduced-motion: reduce){.lt-back{transition:none}.lt-back:hover{transform:none}}' +
    '@media print{.lt-back{display:none}}';
  document.head.appendChild(style);

  var a = document.createElement('a');
  a.className = 'lt-back';
  a.href = home;
  a.setAttribute('aria-label', '返回弄堂棋牌室首页');
  a.innerHTML = '<span aria-hidden="true">←</span> 回弄堂';
  document.body.appendChild(a);
})();
