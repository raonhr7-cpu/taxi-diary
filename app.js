/* 아빠의 택시일기 실행용 페이지. 장부 자료·로그인 정보·인증키를 담거나 주고받지 않는다. 하는 일은 저장해 둔 주소를 여는 것뿐이다.
   장부 주소는 이 휴대전화의 브라우저에만 저장한다. 주소를 알아도 등록한 Google 계정이 아니면 서버가 막는다. */
(function () {
  var $ = function (i) { return document.getElementById(i); }, KEY = 'taxi.launch', OK = /^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+|macros)\/s\/[\w-]{20,}\/exec$/, url = '', ask = null;
  function clean(s) { s = String(s || '').trim(); if (/^[\w-]{20,}$/.test(s)) s = 'https://script.google.com/macros/s/' + s + '/exec'; return OK.test(s.replace(/[?#].*$/, '')) ? s : ''; }
  function put(s) { try { localStorage.setItem(KEY, s); return localStorage.getItem(KEY) === s; } catch (e) { return false; } }
  function draw() { $('ready').hidden = !url; $('setup').hidden = !!url; $('chg').hidden = !url; $('inst').hidden = !ask; $('off').hidden = navigator.onLine; }
  // 딸이 보내 준 설정 링크(…/#배포번호). # 뒤는 서버로 전송되지 않고, 읽은 뒤 주소창에서 지운다
  var h = clean(decodeURIComponent(location.hash.slice(1))); if (h) put(h); if (location.hash) history.replaceState(null, '', location.pathname);
  try { url = clean(localStorage.getItem(KEY)); } catch (e) { } if (!url && h) url = h;
  $('save').onclick = function () { var u = clean($('url').value); $('bad').hidden = !!u; if (!u) return; url = u; put(u); draw(); };
  $('chg').onclick = function () { $('url').value = url; url = ''; draw(); };
  $('open').onclick = function () { if (navigator.onLine) window.open(url, '_blank', 'noopener,noreferrer'); else draw(); };
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ask = e; draw(); }); addEventListener('appinstalled', function () { ask = null; draw(); });
  $('inst').onclick = function () { if (ask) { ask.prompt(); ask = null; draw(); } };
  addEventListener('online', draw); addEventListener('offline', draw); draw();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () { });
  // 설치한 앱으로 켰을 때만 바로 연다. 장부에서 돌아왔을 때 다시 열지 않게 켤 때 한 번만 한다
  var app = matchMedia('(display-mode: standalone)').matches || /[?&]app=1/.test(location.search), once = false; try { once = sessionStorage.getItem('went') === '1'; } catch (e) { }
  if (app && url && navigator.onLine && !once) { try { sessionStorage.setItem('went', '1'); } catch (e) { } location.href = url; }
})();
