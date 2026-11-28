/* Camelia Logistics — comportements communs à toutes les pages.
   Chargé en defer. Sans ce fichier, le site reste entièrement lisible. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Active les styles « avec JavaScript » (route, apparitions). Posée ici, et non
  // dans le <head>, pour que l'échec de ce script ne masque jamais de contenu.
  root.classList.add('js');

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var panel = document.getElementById('menu');
  if (toggle && panel) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Fermer' : 'Menu';
      panel.hidden = !open;
      document.body.classList.toggle('menu-open', open);
      if (open) { var first = panel.querySelector('a'); if (first) first.focus(); }
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    // Revenu en largeur ordinateur : on referme
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (m) {
      if (m.matches) setOpen(false);
    });
  }

  /* ---------- Barre de navigation : masquée en descendant, réaffichée en remontant ----------
     Elle est transparente (mix-blend-mode) : la retirer pendant la lecture évite qu'elle
     se superpose au texte. */
  var bar = document.querySelector('.nav-bar');
  if (bar) {
    var lastY = window.scrollY, ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        var open = toggle && toggle.getAttribute('aria-expanded') === 'true';
        if (!open && Math.abs(y - lastY) > 6) {
          bar.classList.toggle('is-hidden', y > lastY && y > 240);
          lastY = y;
        }
        ticking = false;
      });
    }, { passive: true });
    // Un élément de la barre reçoit le focus clavier : on la réaffiche
    bar.addEventListener('focusin', function () { bar.classList.remove('is-hidden'); });
  }

  /* ---------- Boutons « Copier » des blocs de code (page API) ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.copy-btn');
    if (!btn || !navigator.clipboard) return;
    var pre = btn.closest('.code-block').querySelector('pre');
    navigator.clipboard.writeText(pre.innerText).then(function () {
      btn.textContent = 'Copié';
      setTimeout(function () { btn.textContent = 'Copier'; }, 1600);
    });
  });

  /* ---------- Année du copyright ---------- */
  var y = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = y; });

  /* ---------- Apparition des blocs à l'approche ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }
})();
