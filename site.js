(function () {
  document.querySelectorAll('.year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // ---- Navigation ----
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('primary-nav');
  var sub = document.getElementById('exp-toggle');
  var phone = window.matchMedia('(max-width: 860px)');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    // On phones the Experience links are already visible when the menu opens
    setSub(open && phone.matches);
  }
  function setSub(open) { sub.setAttribute('aria-expanded', String(open)); }

  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  sub.addEventListener('click', function () {
    setSub(sub.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var target = nav.classList.contains('is-open') ? toggle
      : sub.getAttribute('aria-expanded') === 'true' ? sub : null;
    setMenu(false);
    if (target) target.focus();
  });
  phone.addEventListener('change', function () { setMenu(false); });

  // ---- "Show more" for long lists (the button only appears on phones) ----
  document.querySelectorAll('.xp-list').forEach(function (list, i) {
    var extra = list.children.length - 2;
    if (extra < 1) return;
    list.id = list.id || 'xp-list-' + i;
    list.classList.add('is-collapsed');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'more-btn';
    btn.setAttribute('aria-controls', list.id);
    function render(open) {
      list.classList.toggle('is-collapsed', !open);
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Show less' : 'Show ' + extra + ' more';
    }
    btn.addEventListener('click', function () {
      render(btn.getAttribute('aria-expanded') !== 'true');
    });
    render(false);
    list.after(btn);
  });
})();
