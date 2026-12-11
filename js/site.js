// Image lightbox and table-of-contents highlighting. No dependencies.
(function () {
  // Lightbox: links with class "zoom" open their image in a dialog.
  var dlg = document.createElement('dialog');
  dlg.className = 'lb';
  dlg.innerHTML = '<button type="button">Close</button><img alt="">';
  document.body.appendChild(dlg);
  var big = dlg.querySelector('img');
  dlg.querySelector('button').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target === big) dlg.close(); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.zoom');
    if (!a || typeof dlg.showModal !== 'function') return;
    e.preventDefault();
    var img = a.querySelector('img');
    big.src = a.getAttribute('href');
    big.alt = img ? img.alt : '';
    dlg.showModal();
  });

  // Highlight the current section in the table of contents.
  var links = document.querySelectorAll('.toc a');
  if (!links.length || !('IntersectionObserver' in window)) return;
  var map = {};
  links.forEach(function (l) { map[l.getAttribute('href').slice(1)] = l; });
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        links.forEach(function (l) { l.removeAttribute('aria-current'); });
        var l = map[en.target.id];
        if (l) l.setAttribute('aria-current', 'true');
      }
    });
  }, { rootMargin: '0px 0px -70% 0px' });
  Object.keys(map).forEach(function (id) { var h = document.getElementById(id); if (h) obs.observe(h); });
})();
