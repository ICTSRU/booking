/* Sign-in page: redirects only (?room=2224 comes from the code on a room door). It collects nothing and never asks for a password. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, qs = new URLSearchParams(location.search), timer = 0;
  var get = function (k) { try { return localStorage.getItem('bk-' + k); } catch (e) { return null; } }, set = function (k, v) { try { v === null ? localStorage.removeItem('bk-' + k) : localStorage.setItem('bk-' + k, v); } catch (e) { } };
  var lang = get('lang') === 'en' ? 'en' : 'ar', url = String($('go').getAttribute('href') || '').trim();   // the link written in index.html
  // Only a published Google Apps Script app is accepted as the destination
  var ready = /^https:\/\/script\.google\.com\/(a\/macros\/sr\.edu\.sa|macros)\/s\/[\w-]{20,}\/exec$/.test(url);
  url = url.replace('.com/macros/s/', '.com/a/macros/sr.edu.sa/s/');   // forces the university account when several are signed in
  var ref = /^BK-\d\d-\d{5}$/.test(qs.get('r') || '') ? '&r=' + qs.get('r') : /^[A-Za-z0-9-]{1,20}$/.test(qs.get('room') || '') ? '&room=' + qs.get('room') : '', target = function () { return url + '?lang=' + lang + ref; };
  function draw() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.querySelectorAll('[data-en]').forEach(function (e) { if (!e.dataset.ar) e.dataset.ar = e.textContent; e.textContent = lang === 'en' ? e.dataset.en : e.dataset.ar; });
    $('lang').textContent = lang === 'en' ? 'العربية' : 'English'; $('lang').lang = lang === 'en' ? 'ar' : 'en';
    if (ready) { $('go').href = target(); $('other').href = 'https://accounts.google.com/AccountChooser?hd=sr.edu.sa&continue=' + encodeURIComponent(target()); }
  }
  $('lang').onclick = function () { lang = lang === 'en' ? 'ar' : 'en'; set('lang', lang); draw(); }; draw();
  if (!ready) { $('go').hidden = $('how').hidden = $('other').hidden = true; $('soon').hidden = false; return; }
  $('go').onclick = function () { clearTimeout(timer); set('auto', null); };
  // Automatic sign-in: Google recognises the university account already signed in to this browser. "Stop" switches it off here until the next manual sign-in.
  if (get('auto') !== '0' && qs.get('stay') !== '1') {
    $('auto').hidden = false; timer = setTimeout(function () { location.replace(target()); }, 1500);
    $('stop').onclick = function () { clearTimeout(timer); $('auto').hidden = true; set('auto', '0'); };
    $('other').addEventListener('click', function () { clearTimeout(timer); });
  }
})();
