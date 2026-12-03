/* ==========================================================================
   Power Shop – Rechtsseiten: Inhaltsverzeichnis aus den Zwischenüberschriften (h2) des Textes.
   Rahmen: snippets/legal-shell.liquid. Ohne Skript fehlt nur das Verzeichnis, der Text bleibt vollständig.
   Am Desktop ist es immer offen und markiert den Abschnitt, in dem man gerade liest; am Handy ist es zugeklappt.
   Ab drei Überschriften lohnt es sich, darunter bleibt es versteckt.
   ========================================================================== */
(function () {
  var root = document.querySelector('[data-legal]');
  if (!root) return;
  var toc = root.querySelector('[data-legal-toc]');
  var heads = Array.prototype.slice.call(root.querySelectorAll('.legal__body h2'));
  if (!toc || heads.length < 3) return;

  var list = toc.querySelector('ol');
  var used = {};
  function slug(text) {
    var s = text.toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'abschnitt';
    var base = s, n = 2;
    while (used[s] || document.getElementById(s)) { s = base + '-' + n++; }
    used[s] = true;
    return s;
  }

  var links = heads.map(function (h) {
    if (!h.id) h.id = slug(h.textContent);
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent.trim();
    li.appendChild(a);
    list.appendChild(li);
    return a;
  });
  toc.hidden = false;

  // Am Desktop offen, am Handy zu; beim Drehen oder Vergrößern nachziehen
  var desk = window.matchMedia('(min-width: 1024px)');
  function sync() { toc.open = desk.matches; }
  sync();
  if (desk.addEventListener) desk.addEventListener('change', sync);

  // Am Handy nach dem Sprung wieder zuklappen, damit der Text oben steht
  list.addEventListener('click', function (e) {
    if (e.target.closest('a') && !desk.matches) toc.open = false;
  });

  // Aktuellen Abschnitt markieren
  if (!('IntersectionObserver' in window)) return;
  var current = null;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) current = entry.target;
    });
    links.forEach(function (a, i) { a.classList.toggle('is-active', heads[i] === current); });
  }, { rootMargin: '-15% 0px -70% 0px' });
  heads.forEach(function (h) { io.observe(h); });
})();
