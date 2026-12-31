// 맨 위 장식 영상. 소리 없이 제자리에서만 돌고, 움직임을 줄여 달라는 기기에서는 첫 장면만 보인다.
(function () {
  var box = document.querySelector('.hero'), video = box && box.querySelector('video');
  if (!video) return;
  video.muted = true; video.controls = false;
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  function apply() {
    if (still.matches) { video.removeAttribute('autoplay'); video.pause(); video.currentTime = 0; return; }
    var p = video.play(); if (p) p.catch(function () {});   // 저전력 모드에서는 첫 장면 그림이 남는다
  }
  still.addEventListener('change', apply); apply();
  // 보는 중에 밝기 모드가 바뀌면 그 모드의 영상으로 갈아 끼운다.
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { video.load(); apply(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) apply(); });
  ['contextmenu', 'dragstart'].forEach(function (e) { box.addEventListener(e, function (ev) { ev.preventDefault(); }); });
  video.addEventListener('webkitbeginfullscreen', function () { video.webkitExitFullscreen(); });
})();
