/* 記事内の動画：再生ボタンを押すまで YouTube を読み込まない（youtube-nocookie.com で再生） */
(function () {
  function play(btn) {
    var id = btn.getAttribute('data-yt') || '';
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    f.title = btn.getAttribute('data-title') || '動画';
    f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.className = 'la-video-frame';
    btn.parentNode.replaceChild(f, btn);
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.la-video-play');
    if (btn) { e.preventDefault(); play(btn); }
  });
})();
