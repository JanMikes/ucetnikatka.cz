/* www.ucetnikatka.cz – animace při scrollu, mobilní menu a odeslání formuláře */
(function () {
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('reveal-on');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.rv, .tl-line').forEach(function (el) { io.observe(el); });
  }

  // mobilní menu: křížek, odkaz v menu, klepnutí mimo (pointerdown, iOS mimo odkazy neposílá click) a Esc
  document.querySelectorAll('details.m-menu').forEach(function (d) {
    var burger = d.querySelector('summary');
    burger.addEventListener('click', function (e) {
      e.preventDefault();
      d.open = !d.open;
    });
    d.addEventListener('click', function (e) {
      if (e.target.closest('.m-menu-panel a')) d.open = false;
    });
    document.addEventListener('pointerdown', function (e) {
      if (d.open && !d.contains(e.target)) d.open = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && d.open) { d.open = false; burger.focus(); }
    });
  });

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-balicek]');
    var sel = document.getElementById('balicek');
    if (a && sel) sel.value = a.getAttribute('data-balicek');
  });

  var form = document.getElementById('poptavka');
  if (!form || !window.fetch) return;
  var stav = document.getElementById('poptavka-stav');
  var btn = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    btn.disabled = true;
    btn.textContent = 'Odesílám…';
    stav.textContent = '';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        form.reset();
        stav.style.color = '#3f4a3a';
        stav.textContent = 'Děkuji, poptávka dorazila. Ozvu se vám co nejdříve.';
        window.location.href = '/dekuji/';
      })
      .catch(function () {
        stav.style.color = '#8a5f43';
        stav.textContent = 'Poptávku se nepodařilo odeslat. Zkuste to prosím znovu, nebo napište na ucetni@ucetnikatka.cz.';
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = 'Odeslat poptávku';
      });
  });
})();
