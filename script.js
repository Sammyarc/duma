/* Duma page script: the parts site-core.js does not cover.
   - calendar: twelve months, each shows the three places we'd send you, opening on this month
   - the letter: live blanks that price the trip, then a confirmation (nothing is sent)
   - footer wordmark rise, current year and season year
   Everything animated checks prefers-reduced-motion; the page is complete without it. */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gsap = window.gsap, ST = window.ScrollTrigger;
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var now = new Date();
  var gbp = function (n) { return '£' + Math.round(n).toLocaleString('en-GB'); };
  var WORDS = ['', 'one', 'two', 'three', 'four', 'five', 'six'];

  /* ---------- Years stay current ---------- */
  $$('[data-current-year]').forEach(function (el) { el.textContent = now.getFullYear(); });
  $$('[data-season-year]').forEach(function (el) { el.textContent = now.getMonth() > 9 ? now.getFullYear() + 1 : now.getFullYear(); });

  /* ---------- Calendar ---------- */
  // score per month: 2 = at its best, 1 = good, 0 = quiet or wet
  var DEST = [
    { name: 'Masai Mara', where: 'Kenya', price: 5400, img: 'dest-mara', alt: 'A safari vehicle among wildebeest on the golden Mara plains.', m: [1, 1, 0, 0, 0, 1, 2, 2, 2, 2, 1, 1],
      best: 'The river crossings, and the herds spread to the horizon.', good: 'Green grass, fewer vehicles, and the big cats still at home.' },
    { name: 'Serengeti', where: 'Tanzania', price: 5900, img: 'dest-serengeti', alt: 'A leopard resting in a spreading acacia above golden grass.', m: [2, 2, 2, 0, 0, 1, 1, 1, 1, 1, 1, 2],
      best: 'Calving season in the south, and the cats that follow it.', good: 'The herds move north; the central plains stay rich in leopards.' },
    { name: 'Okavango & Chobe', where: 'Botswana', price: 7200, img: 'dest-okavango', alt: 'An elephant by a waterhole at sunset.', m: [0, 0, 0, 1, 1, 2, 2, 2, 2, 2, 1, 0],
      best: 'The flood is up and the elephants crowd the Chobe.', good: 'Water rising, prices falling, and the camps half empty.' },
    { name: 'Namib', where: 'Namibia', price: 4800, img: 'dest-namib', alt: 'A towering red dune under a blue sky.', m: [1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 1, 1],
      best: 'Cool mornings for the dunes and the clearest skies of the year.', good: 'Warm days, empty dunes and nights full of stars.' },
    { name: 'Victoria Falls', where: 'Zambia', price: 2900, img: 'dest-falls', alt: 'The Victoria Falls bridge over the Zambezi gorge, a rainbow in the spray.', m: [1, 2, 2, 2, 2, 1, 1, 1, 1, 0, 0, 1],
      best: 'The Falls at full roar, the spray rising a kilometre high.', good: 'Lower water, and the pools at the edge are open to swim.' },
    { name: 'Zanzibar', where: 'Islands', price: 2600, img: 'dest-zanzibar', alt: 'A wooden outrigger pulled up on a white Zanzibar beach.', m: [2, 2, 1, 0, 0, 2, 2, 2, 2, 2, 1, 2],
      best: 'Dry, breezy days, and a dhow out at sunset.', good: 'Short rains, quiet beaches and the lowest prices of the year.' }
  ];
  var monthsEl = $('[data-months]'), picksEl = $('[data-picks]'), note = $('[data-cal-note]');
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  function renderMonth(mi, animate) {
    var ranked = DEST.map(function (d, i) { return { d: d, s: d.m[mi], i: i }; })
      .sort(function (a, b) { return b.s - a.s || a.i - b.i; }).slice(0, 3);
    picksEl.innerHTML = ranked.map(function (r, k) {
      var d = r.d;
      return '<article class="pick" style="--i:' + k + (animate && !reduced ? '' : ';animation:none') + '">' +
        '<div class="ph"><img src="assets/photos/' + d.img + '.webp" width="900" height="900" alt="' + esc(d.alt) + '"></div>' +
        '<h3>' + esc(d.name) + '</h3><p>' + esc(r.s === 2 ? d.best : d.good) + '</p>' +
        '<p class="pick__row"><strong>' + d.where + '</strong><span>From ' + gbp(d.price) + '</span><span>' + (r.s === 2 ? 'At its best' : 'Good, and quieter') + '</span></p></article>';
    }).join('');
    var best = DEST.filter(function (d) { return d.m[mi] === 2; }).length;
    var month = MONTHS[mi];
    note.innerHTML = best
      ? 'In ' + month + ', <strong>' + best + ' of our 6</strong> destinations are at their best.'
      : 'In ' + month + ', nowhere is at its peak, so the camps are quiet and the prices lower.';
  }
  if (monthsEl && picksEl) {
    monthsEl.innerHTML = MONTHS.map(function (n, i) {
      return '<button type="button" aria-pressed="' + (i === now.getMonth()) + '" data-month="' + i + '" aria-label="' + n + '">' + n.slice(0, 3) + '</button>';
    }).join('');
    monthsEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-month]'); if (!b) return;
      $$('[data-month]', monthsEl).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      renderMonth(Number(b.dataset.month), true);
    });
    renderMonth(now.getMonth(), false);
  }

  /* ---------- The letter ---------- */
  var form = $('[data-letter]');
  if (form) {
    var monthSel = $('[data-month-select]', form);
    var opts = '';
    for (var k = 2; k < 20; k++) {
      var d = new Date(now.getFullYear(), now.getMonth() + k, 1);
      opts += '<option value="' + d.getMonth() + '"' + (d.getMonth() === 6 && opts.indexOf('selected') < 0 ? ' selected' : '') + '>' + MONTHS[d.getMonth()] + ' ' + d.getFullYear() + '</option>';
    }
    monthSel.innerHTML = opts;
    var party = form.elements.party, nights = form.elements.nights, where = form.elements.where;
    var est = $('[data-est]', form), estTotal = $('[data-est-total]', form);
    var price = function (animate) {
      var n = Number(party.value), m = Number(monthSel.value);
      // quieter months cost less: April, May and November are a fifth cheaper
      var season = [3, 4, 10].indexOf(m) > -1 ? 0.8 : 1;
      var pp = Math.round(Number(where.value) * Number(nights.value) * season / 50) * 50;
      est.textContent = gbp(pp);
      estTotal.textContent = n === 1 ? (season < 1 ? 'quiet-season price' : 'for one traveller') : gbp(pp * n) + ' for ' + WORDS[n] + (season < 1 ? ', quiet season' : '');
      if (animate && !reduced) { est.classList.remove('is-swap'); void est.offsetWidth; est.classList.add('is-swap'); }
    };
    [party, monthSel, nights, where].forEach(function (s) { s.addEventListener('change', function () { price(true); }); });
    price(false);

    var email = form.elements.email, name = form.elements.name, msg = $('[data-letter-msg]', form);
    [email, name].forEach(function (i) { i.addEventListener('input', function () { i.removeAttribute('aria-invalid'); msg.textContent = ''; }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var okEmail = !!email.value.trim() && email.checkValidity(), okName = !!name.value.trim();
      email.setAttribute('aria-invalid', String(!okEmail)); name.setAttribute('aria-invalid', String(!okName));
      if (!okEmail || !okName) {
        msg.textContent = !okEmail ? 'Please add your email so Amara can reply.' : 'Please sign the letter with your name.';
        (okEmail ? name : email).focus();
        return;
      }
      var first = name.value.trim().split(/\s+/)[0];
      var pick = function (s) { return s.options[s.selectedIndex].text; };
      $('[data-done-title]', form).textContent = 'Thank you, ' + first + '.';
      $('[data-done-body]', form).textContent = 'Amara will call within one working day about ' + pick(where) + ' in ' + pick(monthSel) + ', ' + pick(nights) + ' for ' + pick(party) + ', from about ' + est.textContent + ' each. This is a demo, so nothing was sent.';
      $('[data-letter-form]', form).hidden = true;
      $('[data-letter-done]', form).hidden = false;
      $('[data-letter-reset]', form).focus();
    });
    $('[data-letter-reset]', form).addEventListener('click', function () {
      form.reset(); price(false);
      email.removeAttribute('aria-invalid'); name.removeAttribute('aria-invalid'); msg.textContent = '';
      $('[data-letter-done]', form).hidden = true;
      $('[data-letter-form]', form).hidden = false;
      party.focus();
    });
  }

  /* ---------- Footer wordmark rises as the footer arrives ---------- */
  var word = $('[data-word]');
  if (word && !reduced && gsap && ST) {
    gsap.fromTo(word, { yPercent: 30 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  }
})();
