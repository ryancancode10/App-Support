// 한 화면에는 한 언어만. 고른 언어가 있으면 그것을, 없으면 기기 언어를 따른다.
(function () {
  var d = document.documentElement, q = /[?&]lang=(ko|en)/.exec(location.search), l = q && q[1];
  try { if (l) localStorage.setItem('lang', l); else l = localStorage.getItem('lang'); } catch (e) {}
  if (!l) l = /^ko/i.test(navigator.language || '') ? 'ko' : 'en';
  d.lang = l;
  if (l === 'ko') document.title = d.getAttribute('data-ko');
})();
