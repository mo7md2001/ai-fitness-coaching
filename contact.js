/* FitAI — contact route for the demo.
   The number reaches the developer who built this demo, not a gym or a coach.
   The label and the note say so, and the note asks people not to send real
   orders, bookings or personal details through it.
   Loaded by every page; follows the page's Arabic/English toggle. */
(function () {
  'use strict';
  var WA = 'https://wa.me/201063705088';
  var TEL = 'tel:+201063705088';

  function isAr() {
    return (document.documentElement.lang || '').toLowerCase().indexOf('ar') === 0;
  }

  function build() {
    var old = document.getElementById('fitaiContact');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var ar = isAr();
    var dismissed = false;
    try { dismissed = sessionStorage.getItem('fitaiNote') === '1'; } catch (e) {}
    var wrap = document.createElement('div');
    wrap.id = 'fitaiContact';
    wrap.setAttribute('style', 'position:fixed;inset-inline-end:12px;bottom:12px;z-index:9998;display:flex;flex-direction:column;align-items:flex-end;gap:8px;max-width:min(92vw,320px)');
    wrap.innerHTML =
      '<div id="fitaiNoteBox" style="' + (dismissed ? 'display:none;' : '') + 'position:relative;background:#161616;color:#fff;padding:10px 30px 10px 12px;border-radius:12px;font:500 12px/1.5 system-ui,sans-serif;box-shadow:0 8px 22px rgba(0,0,0,.24);text-align:start">' +
      (ar
        ? 'موقع تجريبي ببيانات وهمية، معمول كديمو في البورتفوليو. الرقم ده بيوصل للمطوّر اللي عمله، مش لكابتن أو جيم حقيقي — من فضلك متبعتش أوردرات أو حجوزات أو بيانات شخصية من خلاله.'
        : 'Sample site with made-up data, built as a portfolio demo. This number reaches the developer who built it, not a real gym or coach - please do not send orders, bookings or personal details through it.') +
      '<button type="button" id="fitaiNoteX" aria-label="' + (ar ? 'إغلاق' : 'Close') + '" style="position:absolute;top:4px;inset-inline-end:6px;background:none;border:0;color:#fff;font-size:16px;line-height:1;cursor:pointer;opacity:.8">&times;</button>' +
      '</div>' +
      '<div style="display:flex;gap:8px;align-items:center">' +
      '<a href="' + WA + '" target="_blank" rel="noopener" aria-label="' + (ar ? 'اسأل عن الديمو على واتساب' : 'Ask about this demo on WhatsApp') + '" ' +
      'style="display:inline-flex;align-items:center;gap:7px;padding:11px 15px;border-radius:999px;background:#25D366;color:#fff;font:600 13px/1 system-ui,sans-serif;text-decoration:none;box-shadow:0 8px 20px rgba(0,0,0,.18)">' +
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1a11 11 0 0 0-9.5 16.6L1 23l5.6-1.5A11 11 0 1 0 12 1Zm0 20.4a9.4 9.4 0 0 1-4.8-1.3l-.3-.2-3.4.9.9-3.3-.2-.3A9.4 9.4 0 1 1 12 21.4Zm5.4-7c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-.9 1.2-.3.2-.6.1a8.4 8.4 0 0 1-2.5-1.5 9.3 9.3 0 0 1-1.7-2.2c-.2-.3 0-.5.1-.6l.5-.6.3-.5v-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4A3.6 3.6 0 0 0 5.9 9c0 1.3.9 2.6 1 2.8a13 13 0 0 0 5.1 4.5c1.9.7 2.3.6 2.7.6a2.9 2.9 0 0 0 2-1.4 2.4 2.4 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.4Z"/></svg>' +
      (ar ? 'اسأل عن الديمو' : 'Ask about this demo') + '</a>' +
      '<a href="' + TEL + '" dir="ltr" aria-label="' + (ar ? 'كلّم مطوّر الديمو' : 'Call the developer about this demo') + '" ' +
      'style="display:inline-flex;flex-direction:column;align-items:center;gap:1px;padding:9px 14px;border-radius:999px;background:#161616;color:#fff;font:600 13px/1.1 system-ui,sans-serif;text-decoration:none;box-shadow:0 8px 20px rgba(0,0,0,.18)">' +
      '<span>+20 106 370 5088</span>' +
      '<span style="font-size:9.5px;font-weight:500;opacity:.75">' + (ar ? 'مطوّر الديمو' : 'demo developer') + '</span></a>' +
      '</div>';
    document.body.appendChild(wrap);
    var x = document.getElementById('fitaiNoteX');
    if (x) x.addEventListener('click', function () {
      var n = document.getElementById('fitaiNoteBox');
      if (n) n.style.display = 'none';
      try { sessionStorage.setItem('fitaiNote', '1'); } catch (e) {}
    });
  }

  function boot() {
    try { build(); } catch (e) {}
    try {
      new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          if (muts[i].attributeName === 'lang') { build(); return; }
        }
      }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
