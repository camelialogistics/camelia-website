/* Camelia Logistics — « le trajet »
   Une route SVG traverse la page d'accueil. Un véhicule vu de dessus la parcourt au rythme
   du défilement, s'arrête aux étapes de la commande et change de modèle selon la section.

   Principe du calcul :
   1. On relève la position de chaque élément [data-road] (départ, arrêts, repères des sections).
   2. On les relie par des courbes de Bézier dont les points de contrôle sont verticaux :
      la route descend toujours, il n'existe donc qu'une position de route par hauteur.
   3. On échantillonne ces courbes une seule fois (mathématiquement, sans getPointAtLength)
      dans des tableaux (x, y, longueur cumulée). À chaque image, une recherche dichotomique
      dans ces tableaux suffit : on ne parcourt jamais la route entière.
   4. La « ligne de lecture » (62 % de la hauteur de l'écran) donne une hauteur, donc une
      longueur sur la route ; GSAP lisse le déplacement vers cette longueur. */
(function () {
  'use strict';

  var wrap = document.querySelector('.journey');
  if (!wrap) return;

  // Dossier assets/ déduit de l'adresse de ce script (sert à charger le lecteur Lottie plus tard)
  var me = document.currentScript && document.currentScript.src;
  var ASSETS = me ? me.replace(/js\/journey\.js.*$/, '') : 'assets/';

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gsap = window.gsap;

  var svg = wrap.querySelector('.road');
  var paths = svg.querySelectorAll('path');
  var prog = svg.querySelector('.road-progress');
  var vehicle = wrap.querySelector('.vehicle');
  var pinStart = wrap.querySelector('.road-pin-start');
  var pinEnd = wrap.querySelector('.road-pin-end');
  var anchors = Array.prototype.slice.call(wrap.querySelectorAll('[data-road]'));
  var stopEls = anchors.filter(function (el) { return el.hasAttribute('data-stop'); });
  var endEl = wrap.querySelector('[data-end]');
  var zones = Array.prototype.slice.call(wrap.querySelectorAll('[data-vehicle]'));
  var models = {};
  Array.prototype.forEach.call(vehicle.querySelectorAll('.vh'), function (el) { models[el.dataset.model] = el; });

  var pill = document.querySelector('.status-pill');
  var pillDot = pill && pill.querySelector('i');
  var pillText = pill && pill.querySelector('.status-text');
  var pillStep = pill && pill.querySelector('.status-step');

  // Échantillons de la route
  var SX = new Float32Array(0), SY = SX, SL = SX, count = 0, total = 0;
  var stopLens = [], zoneRanges = [], endLen = Infinity;
  var state = { len: 0 };
  var prevLen = 0, reached = -1, model = 'tricycle', swapping = null;

  /* ---------- Géométrie ---------- */

  // Centre d'un élément, relatif au conteneur du trajet
  function rel(el) {
    var r = el.getBoundingClientRect(), w = wrap.getBoundingClientRect();
    return { x: r.left - w.left + r.width / 2, y: r.top - w.top + r.height / 2 };
  }

  // Point d'une courbe de Bézier cubique au paramètre t
  function bez(a, b, c, d, t) {
    var u = 1 - t;
    return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
  }

  // Position (index fractionnaire) d'une valeur dans un tableau croissant
  function search(arr, v) {
    if (v <= arr[0]) return 0;
    if (v >= arr[count - 1]) return count - 1;
    var lo = 0, hi = count - 1;
    while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (arr[mid] <= v) lo = mid; else hi = mid; }
    var span = arr[hi] - arr[lo];
    return lo + (span > 0 ? (v - arr[lo]) / span : 0);
  }
  function at(arr, f) {
    var i = Math.floor(f), t = f - i;
    return i >= count - 1 ? arr[count - 1] : arr[i] + (arr[i + 1] - arr[i]) * t;
  }
  function lenAtY(y) { return count ? at(SL, search(SY, y)) : 0; }

  function build() {
    var W = wrap.clientWidth, H = wrap.scrollHeight;
    var mobile = W < 768;
    var laneX = parseFloat(getComputedStyle(root).getPropertyValue('--lane-x')) || 28;

    svg.setAttribute('width', W);
    svg.setAttribute('height', H);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.style.height = H + 'px';

    // Points de passage, triés de haut en bas ; on ignore ceux trop proches en hauteur
    var pts = anchors.map(rel).sort(function (a, b) { return a.y - b.y; });
    var nodes = [];
    pts.forEach(function (p) {
      if (mobile) p.x = laneX;
      var last = nodes[nodes.length - 1];
      if (!last || p.y - last.y > 6) nodes.push(p);
    });
    if (nodes.length < 2) return;

    // Sur mobile : la route longe le bord gauche, avec un léger virage entre deux points
    if (mobile) {
      var withBends = [nodes[0]];
      for (var n = 1; n < nodes.length; n++) {
        withBends.push({ x: laneX + 18, y: (nodes[n - 1].y + nodes[n].y) / 2 });
        withBends.push(nodes[n]);
      }
      nodes = withBends;
    }

    // Tracé SVG + échantillonnage analytique (pas d'environ 3 px)
    var d = 'M' + nodes[0].x.toFixed(1) + ',' + nodes[0].y.toFixed(1);
    var xs = [nodes[0].x], ys = [nodes[0].y], ls = [0];
    for (var j = 1; j < nodes.length; j++) {
      var a = nodes[j - 1], b = nodes[j], k = (b.y - a.y) * 0.5;
      var c1 = { x: a.x, y: a.y + k }, c2 = { x: b.x, y: b.y - k };
      d += ' C' + c1.x.toFixed(1) + ',' + c1.y.toFixed(1) + ' ' + c2.x.toFixed(1) + ',' + c2.y.toFixed(1) +
           ' ' + b.x.toFixed(1) + ',' + b.y.toFixed(1);
      var approx = Math.hypot(b.x - a.x, b.y - a.y) * 1.2;
      var steps = Math.max(12, Math.ceil(approx / 3));
      for (var s = 1; s <= steps; s++) {
        var t = s / steps;
        var x = bez(a.x, c1.x, c2.x, b.x, t);
        var y = bez(a.y, c1.y, c2.y, b.y, t);
        var px = xs[xs.length - 1], py = ys[ys.length - 1];
        ls.push(ls[ls.length - 1] + Math.hypot(x - px, y - py));
        xs.push(x);
        ys.push(Math.max(y, py)); // garantit une hauteur croissante pour la recherche
      }
    }
    for (var q = 0; q < paths.length; q++) paths[q].setAttribute('d', d);

    count = xs.length;
    SX = Float32Array.from(xs); SY = Float32Array.from(ys); SL = Float32Array.from(ls);
    total = ls[count - 1];

    // Le trait « déjà parcouru » : longueur normalisée à 1
    prog.setAttribute('pathLength', '1');
    prog.style.strokeDasharray = '1 1';

    // Longueurs utiles : arrêts, fin de route, zones de véhicule
    stopLens = stopEls.map(function (el) { return lenAtY(rel(el).y); });
    endLen = endEl ? lenAtY(rel(endEl).y) : total;
    zoneRanges = zones.map(function (el) {
      var r = el.getBoundingClientRect(), w = wrap.getBoundingClientRect();
      return { from: lenAtY(r.top - w.top), to: lenAtY(r.bottom - w.top), model: el.dataset.vehicle };
    });

    // Repères « Départ » et « Arrivée »
    var first = nodes[0], last = nodes[nodes.length - 1];
    var off = mobile ? 24 : 56;
    pinStart.style.transform = 'translate(' + (first.x + off) + 'px,' + first.y + 'px) translateY(-50%)';
    pinEnd.style.transform = 'translate(' + (last.x + off) + 'px,' + last.y + 'px) translateY(-50%)';

    state.len = target();
    prevLen = state.len;
    render();
  }

  // Longueur de route correspondant à la ligne de lecture (62 % de l'écran)
  function target() {
    var top = wrap.getBoundingClientRect().top + window.scrollY;
    return lenAtY(window.scrollY + window.innerHeight * 0.62 - top);
  }

  /* ---------- Statut ---------- */
  var STATUS = [{ t: 'Défilez pour démarrer', c: '#FFFFFF' }].concat(stopEls.map(function (el) {
    return { t: el.dataset.stop, c: el.dataset.color };
  }));
  function setStatus(i) {
    if (i === reached) return;
    reached = i;
    for (var r = 0; r < i; r++) reach(stopMoments[r]);
    stopEls.forEach(function (el, n) {
      var on = n < i;
      el.classList.toggle('is-on', on);
      var step = el.closest('.step');
      if (step) step.classList.toggle('is-reached', on);
    });
    if (!pill) return;
    pillText.textContent = STATUS[i].t;
    pillDot.style.backgroundColor = STATUS[i].c;
    pillStep.textContent = i + '/' + stopEls.length;
    if (!reduce) { pill.classList.remove('pop'); void pill.offsetWidth; pill.classList.add('pop'); }
  }

  /* ---------- Changement de véhicule ----------
     Un seul modèle visible à la fois : l'ancien rétrécit et disparaît, puis le nouveau apparaît. */
  var currentZone = -1;
  function modelAt(L) {
    var m = 'tricycle', zi = -1;
    zoneRanges.forEach(function (z, i) { if (L >= z.from && L < z.to) { m = z.model; zi = i; } });
    // La carte de service que le véhicule longe est mise en avant
    if (zi !== currentZone) {
      if (currentZone > -1) zones[currentZone].classList.remove('is-current');
      if (zi > -1 && zones[zi].classList.contains('service')) zones[zi].classList.add('is-current');
      currentZone = zi;
    }
    return models[m] ? m : 'tricycle';
  }
  function setModel(name) {
    if (name === model) return;
    var from = models[model], to = models[name];
    model = name;
    if (swapping) swapping.kill();
    if (!gsap || reduce) {
      from.classList.remove('is-active');
      to.classList.add('is-active');
      return;
    }
    swapping = gsap.timeline()
      .to(from, { scale: 0.55, opacity: 0, duration: 0.16, ease: 'power2.in' })
      .add(function () {
        Object.keys(models).forEach(function (k) { models[k].classList.toggle('is-active', models[k] === to); });
        gsap.set(from, { scale: 1, opacity: 1 });
      })
      .fromTo(to, { scale: 0.55, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.26, ease: 'back.out(2.2)' });
  }

  /* ---------- Rendu d'une image ---------- */
  function render() {
    if (!count) return;
    var L = Math.max(0, Math.min(total, state.len));
    var f = search(SL, L);
    var x = at(SX, f), y = at(SY, f);
    // Orientation : direction entre deux points proches sur la route
    var f1 = search(SL, Math.max(0, L - 4)), f2 = search(SL, Math.min(total, L + 4));
    var ang = Math.atan2(at(SY, f2) - at(SY, f1), at(SX, f2) - at(SX, f1)) * 180 / Math.PI;

    vehicle.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + ang.toFixed(1) + 'deg)';
    prog.style.strokeDashoffset = (1 - L / total).toFixed(5);

    // Traits de vitesse et roues : proportionnels au déplacement depuis l'image précédente
    var speed = reduce ? 0 : Math.min(1, Math.abs(L - prevLen) / 5);
    prevLen = L;
    vehicle.style.setProperty('--speed', speed.toFixed(2));
    vehicle.style.setProperty('--tread', (-L * 0.6).toFixed(1));

    pinStart.classList.toggle('is-gone', L > 30);
    var arrived = L >= endLen - 8;
    pinEnd.classList.toggle('is-on', arrived);
    if (arrived) reach(arrivalMoment);

    var n = 0;
    for (var i = 0; i < stopLens.length; i++) if (L >= stopLens[i] - 6) n = i + 1;
    setStatus(n);
    setModel(modelAt(L));
  }

  /* ---------- Petits moments Lottie ----------
     - Le lecteur (lottie_light, ~46 Ko compressés) n'est chargé qu'au premier besoin,
       jamais pendant le chargement du hero : on commence à observer après le premier défilement.
     - Les fichiers .lottie (zip) sont décompressés avec DecompressionStream, l'API native du
       navigateur : aucune bibliothèque de décompression à télécharger.
     - Chaque animation joue une seule fois, quand le véhicule atteint son arrêt.
     - En mouvement réduit, ou si l'arrêt est déjà hors écran, on affiche directement la dernière image. */
  var playerPromise = null;
  function loadPlayer() {
    if (!playerPromise) {
      playerPromise = new Promise(function (resolve, reject) {
        if (window.lottie) { resolve(window.lottie); return; }
        var s = document.createElement('script');
        s.src = ASSETS + 'vendor/lottie_light.min.js';
        s.async = true;
        s.onload = function () { resolve(window.lottie); };
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }
    return playerPromise;
  }

  // Lit le JSON de la première animation d'un fichier .lottie (archive zip)
  function readLottie(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error(url);
      return r.arrayBuffer();
    }).then(function (ab) {
      var buf = new Uint8Array(ab), dv = new DataView(ab);
      var eocd = buf.length - 22;
      while (eocd >= 0 && dv.getUint32(eocd, true) !== 0x06054b50) eocd--;
      var n = dv.getUint16(eocd + 10, true), p = dv.getUint32(eocd + 16, true);
      var dec = new TextDecoder();
      for (var i = 0; i < n; i++) {
        var method = dv.getUint16(p + 10, true), size = dv.getUint32(p + 20, true);
        var nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
        var off = dv.getUint32(p + 42, true);
        var name = dec.decode(buf.subarray(p + 46, p + 46 + nl));
        p += 46 + nl + xl + cl;
        if (!/^animations\/.+\.json$/.test(name)) continue;
        var start = off + 30 + dv.getUint16(off + 26, true) + dv.getUint16(off + 28, true);
        var data = buf.subarray(start, start + size);
        if (method === 0) return JSON.parse(dec.decode(data));
        var stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        return new Response(stream).text().then(JSON.parse);
      }
      throw new Error('animation absente : ' + url);
    });
  }

  var canLottie = 'DecompressionStream' in window && 'IntersectionObserver' in window;
  var momentEls = Array.prototype.slice.call(document.querySelectorAll('.moment[data-lottie]'));
  var moments = momentEls.map(function (el) {
    return { el: el, urls: el.dataset.lottie.split(/\s+/), datas: null, anim: null, state: 'idle', reached: false, done: false };
  });
  function momentOf(el) {
    for (var i = 0; i < moments.length; i++) if (moments[i].el === el) return moments[i];
    return null;
  }
  var stopMoments = stopEls.map(function (el) {
    var step = el.closest('.step');
    return step ? momentOf(step.querySelector('.moment')) : null;
  });
  var arrivalMoment = momentOf(document.querySelector('.moment-arrival'));

  function mount(m, i) {
    if (m.anim) m.anim.destroy();
    m.anim = window.lottie.loadAnimation({
      container: m.el, renderer: 'svg', loop: false, autoplay: false, animationData: m.datas[i]
    });
    m.index = i;
  }
  function finish(m) {
    // Dernière image fixe de la dernière animation de la séquence
    m.done = true;
    if (m.index !== m.datas.length - 1) mount(m, m.datas.length - 1);
    m.anim.goToAndStop(m.anim.totalFrames - 1, true);
    var card = m.el.closest('.ui-pay-card');
    if (card) card.classList.add('is-paid');
  }
  function animate(m) {
    m.done = true;
    var run = function (i) {
      if (i > 0) mount(m, i);
      m.anim.addEventListener('complete', function () {
        if (i + 1 < m.datas.length) run(i + 1);
        else { var card = m.el.closest('.ui-pay-card'); if (card) card.classList.add('is-paid'); }
      });
      m.anim.goToAndPlay(0, true);
    };
    run(0);
  }
  function visible(el) {
    var r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight;
  }
  function settle(m) {
    if (m.state !== 'ready' || !m.reached || m.done) return;
    if (reduce || !visible(m.el)) finish(m); else animate(m);
  }
  function prepare(m) {
    if (!m || m.state !== 'idle' || !canLottie) return;
    m.state = 'loading';
    Promise.all([loadPlayer()].concat(m.urls.map(readLottie))).then(function (res) {
      m.datas = res.slice(1);
      mount(m, 0);
      m.anim.goToAndStop(0, true);
      m.state = 'ready';
      m.el.classList.add('is-ready');
      if (reduce) { m.reached = true; finish(m); } else settle(m);
    }).catch(function () { m.state = 'error'; });
  }
  function reach(m) {
    if (!m || m.reached) return;
    m.reached = true;
    prepare(m);
    settle(m);
  }

  if (canLottie && moments.length) {
    var mio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { prepare(momentOf(e.target)); mio.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px 50% 0px' });
    // On n'observe qu'après le premier défilement : rien n'est chargé avec le hero
    window.addEventListener('scroll', function startMoments() {
      window.removeEventListener('scroll', startMoments);
      momentEls.forEach(function (el) { mio.observe(el); });
    }, { passive: true });
  }

  /* ---------- Branchements ---------- */
  if (gsap) gsap.set(vehicle.querySelectorAll('.vh'), { xPercent: -50, yPercent: -50, x: 0, y: 0 });

  var setLen = (gsap && !reduce)
    ? gsap.quickTo(state, 'len', { duration: 0.8, ease: 'power3.out', onUpdate: render })
    : function (v) { state.len = v; render(); };

  window.addEventListener('scroll', function () { setLen(target()); }, { passive: true });

  // Recalcul de la route : redimensionnement, polices chargées, hauteur de page modifiée
  var rt;
  function rebuild() { clearTimeout(rt); rt = setTimeout(build, 120); }
  window.addEventListener('resize', rebuild);
  if ('ResizeObserver' in window) new ResizeObserver(rebuild).observe(wrap);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  window.addEventListener('load', build);
  build();

  // La pastille s'efface au-dessus du pied de page pour ne masquer aucun lien
  var footer = document.querySelector('.site-footer');
  if (pill && footer && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      pill.classList.toggle('is-hidden', entries[0].isIntersecting);
    }).observe(footer);
  }

  /* ---------- Entrée du hero ----------
     Le titre est visible dans le HTML dès le premier rendu (élément LCP). L'animation n'est
     appliquée que par ce script, et seulement si la page vient de s'ouvrir en haut. */
  if (gsap && !reduce && window.scrollY < 40 && performance.now() < 4000) {
    gsap.from('.hero-title .word', { yPercent: 105, duration: 1, ease: 'power4.out', stagger: 0.07 });
    gsap.from('.hero .fade', { opacity: 0, y: 16, duration: 0.8, ease: 'power2.out', stagger: 0.08, delay: 0.35 });
    gsap.from(models[model], { opacity: 0, scale: 0.6, duration: 0.9, ease: 'back.out(1.7)', delay: 0.6 });
  }
})();
