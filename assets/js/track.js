/* Camelia Logistics — page de suivi /suivi/#<jeton>.
   Lit GET /v1/track/<jeton>/ et GET|POST /v1/track/<jeton>/pay/, relayés vers l'API par le nginx
   du site. Contrat : dépôt backend, docs/specs/07-api.md § 7.6.6.

   Le lien circule : cette page n'affiche jamais le code de remise ou un numéro complet,
   ne montre le total que tant qu'il reste à payer, et n'envoie aucun numéro ni montant. Aucune connexion permanente : on relit par de simples GET. */
(function () {
  'use strict';

  var API = '/v1/track/';
  var TOKEN = /^[A-Za-z0-9_-]{16,64}$/;
  // Délai avant de proposer un renvoi vers le même numéro ; le serveur garde le dernier mot (409).
  var RESEND_SECONDS = 120;
  // Après « Payer » seulement : relecture de l'état toutes les 10 s, pendant 5 minutes au plus.
  var POLL_EVERY = 10000, POLL_MAX = 30;

  var token = '', busy = false, loadedAt = 0;
  var pollTimer = 0, countdownTimer = 0;

  function $(id) { return document.getElementById(id); }
  function show(el, on) { el.hidden = !on; }

  function request(path, method) {
    return fetch(API + token + '/' + path, {
      method: method || 'GET',
      cache: 'no-store',
      credentials: 'omit',
      headers: { 'Accept': 'application/json', 'Accept-Language': 'fr' }
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        return { status: r.status, ok: r.ok, body: body, retryAfter: Number(r.headers.get('Retry-After')) || 0 };
      });
    });
  }

  /* ---------- Messages de page ---------- */
  function message(text, canRetry) {
    show($('track-content'), false);
    show($('track-ref'), false);
    $('track-message').querySelector('p').textContent = text;
    show($('track-retry'), !!canRetry);
    show($('track-message'), true);
  }

  /* ---------- Statut et ruban ---------- */
  var when = new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Douala'
  });

  function renderOrder(order) {
    var current = order.status_ribbon.filter(function (s) { return s.current; })[0];
    $('track-ref').querySelector('strong').textContent = order.reference;
    show($('track-ref'), true);
    // Hors ruban (annulée, litige…), le libellé du statut parle seul.
    $('track-status').textContent = current ? current.label : order.status_label;

    // Une estimation absente ne s'affiche pas : le serveur ne sait pas (§ 7.3.10).
    show($('track-eta'), order.eta_minutes !== null);
    if (order.eta_minutes !== null) {
      $('track-eta').textContent = 'Environ ' + order.eta_minutes + ' min avant la prochaine étape.';
    }

    var list = $('track-steps');
    list.textContent = '';
    order.status_ribbon.forEach(function (step) {
      var li = document.createElement('li'), label = document.createElement('b');
      li.dataset.step = step.key;
      li.classList.toggle('is-done', step.done || step.current);
      li.classList.toggle('is-current', step.current);
      if (step.current) li.setAttribute('aria-current', 'step');
      label.textContent = step.label;
      li.appendChild(label);
      if (step.reached_at) {
        var time = document.createElement('time');
        time.dateTime = step.reached_at;
        time.textContent = when.format(new Date(step.reached_at));
        li.appendChild(time);
      }
      list.appendChild(li);
    });
  }

  /* ---------- Paiement ---------- */
  var BEFORE_PAYMENT = ['searching_driver', 'awaiting_fee_payment', 'driver_assigned', 'driver_en_route_pickup', 'picked_up'];

  var francs = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });
  var total = ''; // « 4 345 FCFA », ou vide quand il n'y a rien à payer.

  function payCard(title, text) {
    $('track-pay-t').textContent = title;
    $('track-pay-text').textContent = text;
    show($('track-pay'), true);
  }

  // `pay` : la réponse de /pay/, ou null pour une commande de l'app, qui se paie dans l'app.
  function renderPay(pay, status) {
    var btn = $('track-pay-btn');
    show($('track-pay'), false);
    show(btn, !!pay && pay.payable);
    show($('track-pay-fees'), !!pay && pay.payable);
    if (!pay) return;

    if (pay.payable) {
      total = francs.format(pay.amount) + '\u00a0FCFA';
      $('track-pay-total').textContent = total;
      var phone = 'le numéro Mobile Money finissant par ' + pay.payer_phone.replace(/\D/g, '');
      if (pay.payment_state === 'pending') {
        payCard('Validez le paiement', 'Une demande de paiement est partie vers ' + phone + '. Validez-la sur ce téléphone.');
      } else if (pay.payment_state === 'failed') {
        payCard('Payer la livraison', 'La dernière demande n\'a pas abouti. Une nouvelle partira vers ' + phone + '.');
      } else {
        payCard('Payer la livraison', 'Une demande de paiement partira vers ' + phone + '.');
      }
      if (!countdownTimer && !busy) setButton(pay.payment_state === 'pending');
    } else {
      stopCountdown();
      notice('');
      if (pay.payment_state === 'paid' && status === 'in_transit') {
        payCard('Livraison payée', 'Votre vendeur vous transmet le code de remise. Donnez-le au livreur quand vous recevez le colis.');
      } else if (pay.payment_state !== 'paid' && BEFORE_PAYMENT.indexOf(status) !== -1) {
        payCard('Paiement à venir', 'Vous pourrez payer ici dès que le colis sera en route.');
      }
    }
  }

  function setButton(resend) {
    var btn = $('track-pay-btn');
    btn.disabled = false;
    btn.textContent = resend ? 'Renvoyer la demande' : 'Payer ' + total;
  }

  function notice(text) { $('track-pay-notice').textContent = text; }

  function stopCountdown() { clearInterval(countdownTimer); countdownTimer = 0; }

  function countdown(seconds) {
    var end = Date.now() + seconds * 1000, btn = $('track-pay-btn');
    stopCountdown();
    function tick() {
      var left = Math.ceil((end - Date.now()) / 1000);
      if (left <= 0) { stopCountdown(); setButton(true); return; }
      btn.disabled = true;
      btn.textContent = 'Renvoyer dans ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
    }
    countdownTimer = setInterval(tick, 1000);
    tick();
  }

  function payError(r) {
    var code = r.body.code, details = r.body.details || {};
    if (code === 'payment_already_pending') {
      notice('Une demande est déjà partie. Validez-la sur le téléphone du payeur.');
      if (details.retry_after_seconds > 0) countdown(details.retry_after_seconds); else setButton(true);
      poll();
    } else if (code === 'order_already_paid' || code === 'invalid_order_transition') {
      notice('');
      load();
    } else if (code === 'payer_phone_unsupported' || code === 'payer_operator_unavailable' || code === 'payer_phone_required') {
      notice('Ce numéro ne peut pas payer en ce moment. Demandez à votre vendeur d\'en indiquer un autre.');
      setButton(false);
    } else if (r.status === 429) {
      var minutes = Math.ceil(r.retryAfter / 60);
      notice('Trop de demandes. Réessayez ' + (minutes > 0 ? 'dans ' + minutes + ' min.' : 'plus tard.'));
      setButton(false);
    } else {
      notice('Le paiement est momentanément indisponible. Réessayez dans quelques instants.');
      setButton(false);
    }
  }

  function pay() {
    if (busy) return;
    var asked = token, btn = $('track-pay-btn');
    busy = true;
    btn.disabled = true;
    btn.textContent = 'Envoi…';
    notice('');
    request('pay/', 'POST').then(function (r) {
      busy = false;
      if (asked !== token) return;
      if (!r.ok) { payError(r); return; }
      countdown(RESEND_SECONDS);
      renderPay(r.body, 'in_transit');
      poll();
    }).catch(function () {
      busy = false;
      if (asked !== token) return;
      // La demande est peut-être partie : le serveur refusera un doublon.
      notice('Connexion perdue. Vérifiez le téléphone du payeur avant de réessayer.');
      setButton(true);
    });
  }

  function poll() {
    var asked = token, left = POLL_MAX;
    clearInterval(pollTimer);
    pollTimer = setInterval(function () {
      if (left-- <= 0) { clearInterval(pollTimer); return; }
      if (document.hidden) return;
      request('pay/').then(function (r) {
        if (asked !== token || !r.ok || r.body.payment_state === 'pending') return;
        clearInterval(pollTimer);
        // Un échec libère aussitôt une nouvelle demande vers le même numéro.
        stopCountdown();
        notice('');
        load();
      }).catch(function () { /* coupure passagère : la prochaine lecture reprendra */ });
    }, POLL_EVERY);
  }

  /* ---------- Chargement ---------- */
  function load() {
    var asked = token;
    $('track-refresh').disabled = true;
    return Promise.all([request(''), request('pay/')]).then(function (res) {
      if (asked !== token) return;
      var order = res[0], payment = res[1];
      if (order.status === 404) {
        message('Aucune livraison ne correspond à ce lien. Vérifiez-le auprès de la personne qui vous l\'a envoyé.');
        return;
      }
      if (!order.ok || (!payment.ok && payment.status !== 404)) throw new Error('api');
      loadedAt = Date.now();
      show($('track-message'), false);
      renderOrder(order.body);
      renderPay(payment.ok ? payment.body : null, order.body.status);
      show($('track-content'), true);
    }).catch(function () {
      if (asked === token) message('Impossible de charger la livraison. Vérifiez votre connexion.', true);
    }).then(function () { $('track-refresh').disabled = false; });
  }

  function start() {
    clearInterval(pollTimer);
    stopCountdown();
    notice('');
    // Une barre finale est tolérée : certaines messageries l'ajoutent.
    token = location.hash.slice(1).replace(/\/$/, '');
    if (!TOKEN.test(token)) {
      token = '';
      message('Ce lien est incomplet. Ouvrez le lien de suivi tel que vous l\'avez reçu.');
      return;
    }
    message('Chargement de votre livraison…');
    load();
  }

  $('track-pay-btn').addEventListener('click', pay);
  $('track-refresh').addEventListener('click', load);
  $('track-retry').addEventListener('click', load);
  window.addEventListener('hashchange', start);
  // De retour sur la page, après avoir validé sur le téléphone : on relit.
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && token && !busy && Date.now() - loadedAt > 5000) load();
  });
  start();
})();
