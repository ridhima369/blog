(function () {
  var root = document.documentElement;
  root.classList.add('js');

  /* Split the home nameplate into words (one per line) and letters for the load sequence */
  var name = document.querySelector('[data-letters]');
  if (name) {
    var text = name.textContent.trim();
    name.setAttribute('aria-label', text);
    name.textContent = '';
    var i = 0;
    text.split(/\s+/).forEach(function (word) {
      var w = document.createElement('span');
      w.className = 'word';
      w.setAttribute('aria-hidden', 'true');
      word.split('').forEach(function (ch) {
        var s = document.createElement('span');
        s.className = 'char';
        s.style.setProperty('--i', i++);
        s.textContent = ch;
        w.appendChild(s);
      });
      name.appendChild(w);
    });
  }

  /* Page-load moment: wait for the hero image so the reveal never shows a blank */
  function loaded() { requestAnimationFrame(function () { root.classList.add('is-loaded'); }); }
  var heroImg = document.querySelector('.hero__img');
  if (heroImg && !heroImg.complete) {
    heroImg.addEventListener('load', loaded, { once: true });
    heroImg.addEventListener('error', loaded, { once: true });
    setTimeout(loaded, 2500);
  } else {
    loaded();
  }

  /* Header: show the inline name once the big nameplate has scrolled away */
  var header = document.querySelector('.header');
  var top = document.querySelector('.home-top');
  if (header && top && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      header.classList.toggle('header--compact', !entries[0].isIntersecting);
    }, { rootMargin: '-53px 0px 0px 0px' }).observe(top);
  }

  /* Images settle in as they enter the viewport */
  var settle = document.querySelectorAll('[data-settle]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    settle.forEach(function (el) { io.observe(el); });
  } else {
    settle.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Mobile menu */
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('site-nav');
  if (burger && nav) {
    var setOpen = function (open) {
      root.classList.toggle('nav-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.textContent = open ? 'Close' : 'Menu';
    };
    burger.addEventListener('click', function () {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('nav-open')) { setOpen(false); burger.focus(); }
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    window.matchMedia('(min-width: 768px)').addEventListener('change', function () { setOpen(false); });
  }
})();
