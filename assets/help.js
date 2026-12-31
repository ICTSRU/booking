/* Guide video in the page language, with steps to jump to. */
(function () {
  'use strict';
  var CH = {"ar": [["الدخول تلقائي", 3.4], ["اكتب ما تحتاجه", 8.0], ["موعد متكرر؟", 17.8], ["ابحث واختر القاعة", 23.5], ["أضف التجهيزات وأرسل", 29.1], ["تابع طلبك من «حجوزاتي»", 37.0], ["إلغاء موعد واحد", 40.6], ["شاهد القاعات في التقويم", 47.9], ["للمنسقين: اعتماد الطلبات", 55.4], ["الجدول اليومي للفنيين", 62.3], ["تقارير الإشغال", 70.0], ["اللغة والوضع الليلي", 76.6]], "en": [["Sign-in is automatic", 3.4], ["Describe what you need", 8.0], ["Repeated dates?", 17.4], ["Find and choose a room", 23.1], ["Add equipment and send", 28.7], ["Track it in My bookings", 36.6], ["Cancel a single date", 40.2], ["See rooms in the calendar", 47.5], ["For coordinators: approve requests", 55.0], ["Daily schedule for technicians", 61.9], ["Utilisation reports", 69.6], ["Language and dark mode", 76.2]]}, $ = function (id) { return document.getElementById(id); }, v = $('v'), lang = 'ar';
  try { lang = localStorage.getItem('bk-lang') === 'en' ? 'en' : 'ar'; } catch (e) { }
  function draw() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.querySelectorAll('[data-en]').forEach(function (e) { if (!e.dataset.ar) e.dataset.ar = e.textContent; e.textContent = lang === 'en' ? e.dataset.en : e.dataset.ar; });
    $('lang').textContent = lang === 'en' ? 'العربية' : 'English'; $('lang').lang = lang === 'en' ? 'ar' : 'en';
    v.poster = 'help/guide-' + lang + '.jpg?v=1.3'; v.src = 'help/guide-' + lang + '.mp4?v=1.3';
    $('ch').replaceChildren.apply($('ch'), CH[lang].map(function (c) { var li = document.createElement('li'), b = document.createElement('button'), t = document.createElement('bdi'); b.type = 'button'; t.dir = 'ltr'; t.textContent = Math.floor(c[1] / 60) + ':' + ('0' + Math.floor(c[1] % 60)).slice(-2); b.append(t, c[0]); b.onclick = function () { v.currentTime = c[1]; var p = v.play(); if (p) p.catch(function () { }); }; li.append(b); return li; }));
  }
  $('lang').onclick = function () { lang = lang === 'en' ? 'ar' : 'en'; try { localStorage.setItem('bk-lang', lang); } catch (e) { } draw(); }; draw();
})();
