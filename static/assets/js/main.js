/* Afrivista Safaris — site interactions. No build step; plain ES2020. */
(() => {
  'use strict';
  const cfg = window.AFRIVISTA || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header: solid after scrolling past the hero ---------- */
  const header = $('[data-header]');
  if (header && header.classList.contains('site-header--over')) {
    const onScroll = () => header.classList.toggle('is-solid', scrollY > 40);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
  }

  /* WhatsApp button appears once the visitor scrolls (keeps the hero booking bar clear) */
  const wa = $('.wa-float');
  if (wa) {
    const onWa = () => wa.classList.toggle('is-hidden', scrollY < innerHeight * 0.6);
    onWa();
    addEventListener('scroll', onWa, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  const toggle = $('[data-menu-toggle]');
  const mobileNav = $('[data-mobile-nav]');
  const setMenu = (open) => {
    if (!toggle || !mobileNav) return;
    mobileNav.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Open menu';
    document.body.classList.toggle('nav-open', open);
  };
  toggle?.addEventListener('click', () => setMenu(mobileNav.hidden));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && mobileNav && !mobileNav.hidden) { setMenu(false); toggle.focus(); } });
  matchMedia('(min-width: 1081px)').addEventListener('change', (e) => e.matches && setMenu(false));

  /* ---------- Date pickers (Flatpickr) ---------- */
  const pickers = new Map();
  const initPicker = (input) => {
    if (!window.flatpickr || pickers.has(input)) return pickers.get(input);
    const inDialog = !!input.closest('dialog');
    const fp = window.flatpickr(input, {
      // A modal <dialog> sits in the browser's top layer, so a calendar attached
      // to <body> would render behind it. Keep it inside the dialog instead.
      static: inDialog,
      mode: 'range',
      minDate: 'today',
      dateFormat: 'Y-m-d',
      altInput: true,
      altFormat: 'j M Y',
      showMonths: !inDialog && innerWidth > 760 ? 2 : 1,
      disableMobile: true,
      locale: { rangeSeparator: ' – ' },
      onChange: () => input.closest('form')?.dispatchEvent(new Event('input')),
    });
    if (fp.altInput) {
      fp.altInput.placeholder = input.placeholder;
      fp.altInput.id = input.id; input.removeAttribute('id');
    }
    pickers.set(input, fp);
    return fp;
  };
  $$('[data-datepicker]').forEach(initPicker);

  /* ---------- Hero slideshow ---------- */
  const heroEl = $('[data-hero]');
  if (heroEl && window.Swiper) {
    const caption = $('[data-hero-caption]');
    const btn = $('[data-hero-toggle]');
    const hero = new Swiper(heroEl, {
      effect: 'fade',
      fadeEffect: { crossFade: true },
      loop: true,
      speed: 1400,
      allowTouchMove: false,
      autoplay: reduceMotion ? false : { delay: 6500, disableOnInteraction: false },
      on: {
        slideChange(s) {
          const slide = s.slides[s.activeIndex];
          if (caption && slide) caption.textContent = slide.dataset.caption || '';
        },
      },
    });
    let playing = !reduceMotion;
    const paint = () => {
      btn.innerHTML = playing
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7z"/></svg>';
      btn.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
    };
    paint();
    btn?.addEventListener('click', () => {
      playing = !playing;
      playing ? hero.autoplay.start() : hero.autoplay.stop();
      paint();
    });
  }

  /* ---------- Featured tours carousel ---------- */
  const tc = $('[data-tours-carousel]');
  if (tc && window.Swiper) {
    new Swiper(tc, {
      slidesPerView: 1.12,
      spaceBetween: 16,
      navigation: { prevEl: '[data-tours-prev]', nextEl: '[data-tours-next]' },
      keyboard: { enabled: true, onlyInViewport: true },
      a11y: { enabled: true },
      breakpoints: { 700: { slidesPerView: 2.1, spaceBetween: 24 }, 1100: { slidesPerView: 3, spaceBetween: 28 } },
    });
  }

  /* ---------- About photo strip ---------- */
  const strip = $('[data-strip]');
  if (strip && window.Swiper) {
    new Swiper(strip, { slidesPerView: 'auto', spaceBetween: 14, freeMode: true, grabCursor: true, a11y: { enabled: true } });
  }

  /* ---------- Lightbox ---------- */
  if (window.GLightbox && $('.glightbox')) {
    window.GLightbox({ selector: '.glightbox', touchNavigation: true, loop: true, descPosition: 'bottom' });
  }

  /* ---------- Destination index photo swap ---------- */
  const fig = $('.dest-index__figure img');
  $$('.dest-index__item').forEach((item) => {
    const show = () => {
      if (item.classList.contains('is-active') || !fig) return;
      $$('.dest-index__item').forEach((i) => i.classList.remove('is-active'));
      item.classList.add('is-active');
      const next = new Image();
      next.src = item.dataset.destPhoto;
      fig.classList.add('is-fading');
      const swap = () => {
        fig.removeAttribute('srcset');
        fig.src = item.dataset.destPhoto;
        fig.alt = item.dataset.destAlt;
        fig.classList.remove('is-fading');
      };
      next.decode ? next.decode().then(swap, swap) : (next.onload = swap);
    };
    item.addEventListener('mouseenter', show);
    item.addEventListener('focus', show);
  });

  /* ---------- Steppers + estimates ---------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-step]');
    if (!b) return;
    const input = b.parentElement.querySelector('input');
    const v = Math.min(+input.max || 99, Math.max(+input.min || 0, (+input.value || 0) + +b.dataset.step));
    input.value = v;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });

  const tourData = (() => {
    try { return JSON.parse($('#tour-data')?.textContent || '[]'); } catch { return []; }
  })();

  /* ---------- Booking dialog ---------- */
  const dlg = $('[data-book-dialog]');
  const dlgForm = dlg?.querySelector('form');
  const defaultPhoto = dlg?.querySelector('[data-book-photo]')?.dataset.defaultPhoto;

  const countryInfo = (() => {
    try { return JSON.parse(dlg?.dataset.countries || '{}'); } catch { return {}; }
  })();

  // Country + experience selects stay in sync on every booking form:
  // choosing an experience sets its country; choosing another country clears
  // an experience from a different country.
  const syncCountry = (form, from) => {
    const cSel = form.querySelector('[data-country-select]');
    const tSel = form.querySelector('[data-tour-select]');
    if (!cSel || !tSel) return;
    const tCountry = tSel.selectedOptions[0]?.dataset.country || '';
    if (from === 'tour' && tCountry) cSel.value = tCountry;
    if (from === 'country' && tCountry && cSel.value && tCountry !== cSel.value) tSel.value = '';
  };
  $$('[data-booking-form]').forEach((form) => {
    form.querySelector('[data-country-select]')?.addEventListener('change', () => syncCountry(form, 'country'));
    form.querySelector('[data-tour-select]')?.addEventListener('change', () => syncCountry(form, 'tour'));
  });

  const paintDialog = () => {
    const sel = dlgForm.querySelector('[data-tour-select]');
    const country = dlgForm.querySelector('[data-country-select]').value;
    const opt = sel.value && sel.selectedOptions[0];
    const photo = dlg.querySelector('[data-book-photo]');
    const title = dlg.querySelector('[data-book-title]');
    const meta = dlg.querySelector('[data-book-meta]');
    if (opt) {
      photo.src = opt.dataset.photo;
      title.textContent = opt.textContent;
      meta.textContent = opt.dataset.where || '';
    } else if (country && countryInfo[country]) {
      photo.src = countryInfo[country].photo;
      title.textContent = `Plan a trip to ${countryInfo[country].name}`;
      meta.textContent = 'Tell us what you’d like to see — we reply within one working day with ideas and a quote.';
    } else {
      photo.src = defaultPhoto;
      title.textContent = 'Plan your trip';
      meta.textContent = 'Tell us when and who — we reply within one working day with availability and a quote.';
    }
  };

  const setDialogTour = (slug, country = '') => {
    dlgForm.querySelector('[data-tour-select]').value = slug || '';
    dlgForm.querySelector('[data-country-select]').value = country;
    if (slug) syncCountry(dlgForm, 'tour');
    paintDialog();
  };

  const openBooking = ({ tour = '', country = '', dates = null, adults = null } = {}) => {
    if (!dlg) return;
    setMenu(false);
    resetForm(dlgForm);
    setDialogTour(tour, country);
    if (adults) dlgForm.adults.value = adults;
    const fp = initPicker(dlgForm.querySelector('[data-datepicker]'));
    if (fp) dates?.length ? fp.setDate(dates, true) : fp.clear();
    dlg.showModal();
    document.body.style.overflow = 'hidden';
    // Focus the first empty field without popping the calendar open.
    const focusTarget = dates?.length ? dlgForm.querySelector('input[name="name"]') : dlgForm.querySelector('[data-tour-select]');
    requestAnimationFrame(() => focusTarget?.focus({ preventScroll: true }));
  };
  window.afrivistaBook = openBooking;

  if (dlg) {
    dlgForm.querySelector('[data-tour-select]').addEventListener('change', paintDialog);
    dlgForm.querySelector('[data-country-select]').addEventListener('change', paintDialog);
    dlg.querySelector('[data-book-close]').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { document.body.style.overflow = ''; });
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-book]');
    if (!b) return;
    e.preventDefault();
    openBooking({ tour: b.dataset.book || '', country: b.dataset.bookCountry || '' });
  });

  /* Quick booking bar on the hero photo */
  const qb = $('[data-quickbar]');
  qb?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fp = pickers.get(qb.querySelector('[data-datepicker]'));
    openBooking({ tour: qb.where.value, dates: fp?.selectedDates || [], adults: qb.adults.value });
  });

  /* ---------- Booking form submit ---------- */
  function resetForm(form) {
    form.querySelector('[data-form-body]').hidden = false;
    form.querySelector('[data-form-done]').hidden = true;
    $$('.is-invalid', form).forEach((f) => f.classList.remove('is-invalid'));
  }

  const validate = (form) => {
    let firstBad = null;
    const check = (name, ok) => {
      const field = form.querySelector(`[data-err="${name}"]`)?.closest('.field');
      field?.classList.toggle('is-invalid', !ok);
      if (!ok && !firstBad) firstBad = field?.querySelector('input:not([type=hidden])');
    };
    check('dates', !!form.dates.value.trim());
    check('name', !!form.name.value.trim());
    check('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim()));
    firstBad?.focus();
    return !firstBad;
  };

  const summarise = (d) => {
    const lines = [
      'Booking request — Afrivista Safaris',
      d.countryName && `Country: ${d.countryName}`,
      `Experience: ${d.tourName}`,
      `Dates: ${d.dates}`,
      `Travellers: ${d.adults} adult(s)${+d.children ? `, ${d.children} child(ren)` : ''}`,
      d.budget && `Budget: ${d.budget}`,
      d.lodging && `Lodging: ${d.lodging}`,
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      d.phone && `Phone: ${d.phone}`,
      d.message && `Notes: ${d.message}`,
    ];
    return lines.filter(Boolean).join('\n');
  };

  $$('[data-booking-form]').forEach((form) => {
    form.addEventListener('input', () => {
      $$('.is-invalid', form).forEach((f) => {
        const i = f.querySelector('input');
        if (i && i.value.trim()) f.classList.remove('is-invalid');
      });
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validate(form)) return;
      const fd = new FormData(form);
      const d = Object.fromEntries(fd.entries());
      const sel = form.querySelector('[data-tour-select]');
      d.tourName = sel.value ? sel.selectedOptions[0].textContent : 'Not sure yet — help me plan';
      const cSel = form.querySelector('[data-country-select]');
      d.countryName = cSel?.value ? cSel.selectedOptions[0].textContent : '';
      const fp = pickers.get(form.querySelector('[data-datepicker]'));
      if (fp?.altInput) d.dates = fp.altInput.value;
      d.page = location.pathname;

      const btn = form.querySelector('[type="submit"]');
      const text = summarise(d);
      const waHref = `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(text)}`;
      const mailHref = `mailto:${cfg.email}?subject=${encodeURIComponent('Booking request: ' + d.tourName)}&body=${encodeURIComponent(text)}`;
      const done = form.querySelector('[data-form-done]');
      const alt = done.querySelector('[data-done-alt]');
      const doneText = done.querySelector('[data-done-text]');
      done.querySelector('[data-done-wa]').href = waHref;
      done.querySelector('[data-done-mail]').href = mailHref;

      let sent = false;
      if (cfg.formEndpoint) {
        btn.disabled = true; btn.textContent = 'Sending…';
        try {
          const res = await fetch(cfg.formEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(d),
          });
          sent = res.ok;
        } catch { sent = false; }
        btn.disabled = false; btn.textContent = 'Send booking request';
      }

      if (sent) {
        done.querySelector('h3').textContent = 'Booking request sent';
        doneText.textContent = `Thanks, ${d.name.split(' ')[0]}. We’ll email ${d.email} within one working day with availability and a full quote.`;
        alt.hidden = true;
      } else if (cfg.formEndpoint) {
        done.querySelector('h3').textContent = 'Request not sent';
        doneText.textContent = 'The connection failed. Send the same details on WhatsApp or by email instead — they’re already filled in.';
        alt.hidden = false;
      } else {
        done.querySelector('h3').textContent = 'Almost done';
        doneText.textContent = 'Choose how to send your request. Your details are already filled in.';
        alt.hidden = false;
      }
      form.querySelector('[data-form-body]').hidden = true;
      done.hidden = false;
      done.focus();
    });
  });

  // Read deep-link params before the filters rewrite the URL.
  const deepTour = new URLSearchParams(location.search).get('tour') || decodeURIComponent(location.hash.slice(1));

  /* ---------- Tours: filters ---------- */
  const filters = $('[data-filters]');
  const grid = $('[data-tour-grid]');
  if (filters && grid) {
    const cards = $$('.tour-card', grid);
    const count = $('[data-count]');
    const empty = $('[data-empty]');
    const params = new URLSearchParams(location.search);
    ['country', 'style'].forEach((k) => {
      const v = params.get(k);
      const r = v && filters.querySelector(`input[name="${k}"][value="${CSS.escape(v)}"]`);
      if (r) r.checked = true;
    });

    const apply = () => {
      const country = filters.country.value;
      const style = filters.style.value;
      let shown = 0;
      cards.forEach((c) => {
        const ok = (!country || c.dataset.country === country) && (!style || c.dataset.style === style);
        c.hidden = !ok;
        if (ok) shown++;
      });
      count.textContent = `${shown} experience${shown === 1 ? '' : 's'}`;
      empty.hidden = shown > 0;
      if (!shown) {
        const cName = country ? filters.querySelector(`input[name="country"][value="${country}"]`).nextElementSibling.textContent : '';
        const countryHasAny = country && cards.some((c) => c.dataset.country === country);
        const bookBtn = empty.querySelector('[data-empty-book]');
        if (country && !countryHasAny) {
          empty.querySelector('[data-empty-title]').textContent = `No set tours listed in ${cName} yet`;
          empty.querySelector('[data-empty-text]').textContent = `We still arrange visits to ${cName}. Tell us what you’d like to see and a planner will put a trip together for your dates.`;
          bookBtn.textContent = `Plan a trip to ${cName}`;
        } else {
          empty.querySelector('[data-empty-title]').textContent = 'No experiences match those filters';
          empty.querySelector('[data-empty-text]').textContent = country
            ? `Try another type in ${cName} — or ask us to plan something around your dates.`
            : 'Try another type — or ask us to plan something around your dates.';
          bookBtn.textContent = country ? `Plan a trip to ${cName}` : 'Plan a custom trip';
        }
        bookBtn.dataset.bookCountry = country || '';
      }
      const q = new URLSearchParams();
      if (country) q.set('country', country);
      if (style) q.set('style', style);
      history.replaceState(null, '', `${location.pathname}${q.toString() ? '?' + q : ''}`);
    };
    filters.addEventListener('change', apply);
    filters.addEventListener('submit', (e) => e.preventDefault());
    $('[data-reset-filters]')?.addEventListener('click', () => { filters.reset(); apply(); });
    apply();
  }

  /* ---------- Tours: experience detail dialog ---------- */
  const itin = $('[data-itin-dialog]');
  if (itin && tourData.length) {
    let current = null;
    const open = (slug) => {
      const t = tourData.find((x) => x.slug === slug);
      if (!t) return;
      current = t;
      const photo = itin.querySelector('[data-itin-photo]');
      photo.src = t.photo;
      photo.alt = t.name;
      itin.querySelector('[data-itin-where]').textContent = t.where;
      itin.querySelector('[data-itin-title]').textContent = t.name;
      itin.querySelector('[data-itin-desc]').textContent = t.description;
      const note = itin.querySelector('[data-itin-note]');
      note.textContent = t.note;
      note.hidden = !t.note;
      if (!itin.open) itin.showModal();
      itin.scrollTop = 0;
      document.body.style.overflow = 'hidden';
    };
    document.addEventListener('click', (e) => {
      const a = e.target.closest('[data-itinerary]');
      if (!a) return;
      e.preventDefault();
      open(a.dataset.itinerary);
    });
    itin.querySelector('[data-itin-close]').addEventListener('click', () => itin.close());
    itin.addEventListener('click', (e) => { if (e.target === itin) itin.close(); });
    itin.addEventListener('close', () => { document.body.style.overflow = ''; });
    itin.querySelector('[data-itin-book]').addEventListener('click', () => {
      itin.close();
      openBooking({ tour: current?.slug });
    });
    // Deep links: /tours/?tour=slug (or legacy #slug)
    if (deepTour) open(deepTour);
  }

  /* ---------- Destinations: highlight active country tab ---------- */
  const tabs = $('[data-country-tabs]');
  if (tabs && 'IntersectionObserver' in window) {
    const links = $$('a', tabs);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) => l.classList.toggle('is-active', l.hash === '#' + en.target.id));
        // Centre the active tab by scrolling the tab strip only. (scrollIntoView
        // would also scroll the page and cancel a smooth scroll in progress.)
        const active = links.find((l) => l.classList.contains('is-active'));
        const strip = tabs.querySelector('ul');
        if (active && strip.scrollWidth > strip.clientWidth) {
          const li = active.parentElement;
          strip.scrollTo({ left: li.offsetLeft - (strip.clientWidth - li.offsetWidth) / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((l) => { const s = $(l.hash); s && io.observe(s); });
  }

  /* ---------- Newsletter ---------- */
  $$('[data-newsletter]').forEach((f) => {
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = f.querySelector('.newsletter__msg');
      if (!f.email.checkValidity()) { msg.textContent = 'Enter an email address like name@example.com.'; return; }
      if (cfg.newsletterEndpoint) {
        try { await fetch(cfg.newsletterEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: f.email.value }) }); } catch {}
      }
      msg.textContent = 'Subscribed. Our next trip notes arrive at the start of the season.';
      f.reset();
    });
  });
})();
