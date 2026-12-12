// Progressive enhancement only. The site reads fine without any of this.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // Reveal on scroll
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    $$('.rv').forEach((el) => io.observe(el));
  } else {
    $$('.rv').forEach((el) => el.classList.add('in'));
  }

  // Experience: flight view driven by scroll, with a list view toggle
  const flight = $('.flight');
  if (flight) {
    const stage = $('.stage', flight);
    const sky = $('.sky', flight);
    const buttons = $$('.seg button', flight);
    let queued = false;

    // Clickable objects in the sky open a thought bubble that follows them.
    const thought = $('.thought', flight);
    let openEgg = null;
    const place = () => {
      if (!openEgg) return;
      const r = openEgg.getBoundingClientRect();
      const view = sky.getBoundingClientRect();
      if (r.bottom < Math.max(60, view.top) || r.top > Math.min(innerHeight, view.bottom)) return closeThought();
      const w = thought.offsetWidth;
      const h = thought.offsetHeight;
      const below = r.top - h - 30 < 70;
      thought.classList.toggle('below', below);
      thought.style.left = Math.max(16, Math.min(innerWidth - w - 16, r.left + r.width / 2 - 30)) + 'px';
      thought.style.top = (below ? r.bottom + 26 : r.top - h - 26) + 'px';
    };
    const closeThought = () => {
      if (!openEgg) return;
      openEgg.setAttribute('aria-expanded', 'false');
      openEgg = null;
      thought.hidden = true;
    };
    $$('.egg button', flight).forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (openEgg === b) return closeThought();
      closeThought();
      openEgg = b;
      b.setAttribute('aria-expanded', 'true');
      thought.innerHTML = '<p></p><a></a>';
      $('p', thought).textContent = b.dataset.text;
      const a = $('a', thought);
      a.href = b.dataset.href;
      a.textContent = b.dataset.link + ' →';
      thought.hidden = false;
      place();
    }));
    document.addEventListener('click', (e) => { if (!e.target.closest('.thought')) closeThought(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeThought(); });

    const update = () => {
      queued = false;
      if (flight.dataset.view !== 'flight') return closeThought();
      const r = stage.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      sky.style.setProperty('--p', p.toFixed(4));
      place();
    };
    const setView = (v, save) => {
      flight.dataset.view = v;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
      if (save) try { localStorage.setItem('xp-view', v); } catch {}
      update();
    };
    buttons.forEach((b) => b.addEventListener('click', () => {
      setView(b.dataset.v, true);
      flight.scrollIntoView({ block: 'start' });
    }));
    let saved = null;
    try { saved = localStorage.getItem('xp-view'); } catch {}
    if (saved === 'list' || matchMedia('(prefers-reduced-motion: reduce)').matches) setView('list');
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    update();
  }

  // Mobile action bar: show after the hero, hide once the contact section is on screen
  const dock = $('.dock');
  const hero = $('.hero') || $('.case-head');
  const contact = $('#contact');
  if (dock && hero && contact && 'IntersectionObserver' in window) {
    let pastHero = false;
    let atContact = false;
    const sync = () => dock.classList.toggle('on', pastHero && !atContact);
    new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; sync(); }).observe(hero);
    new IntersectionObserver(([e]) => { atContact = e.isIntersecting; sync(); }, { threshold: 0.15 }).observe(contact);
  }

  // Lightbox for figures
  const links = $$('a[data-lb]');
  if (links.length && window.HTMLDialogElement) {
    const dlg = document.createElement('dialog');
    dlg.className = 'lb';
    dlg.innerHTML =
      '<div><img alt=""><p></p></div>' +
      '<button class="x" aria-label="Close">×</button>' +
      '<button class="nv pv" aria-label="Previous image">←</button>' +
      '<button class="nv nx" aria-label="Next image">→</button>';
    document.body.append(dlg);
    const img = $('img', dlg);
    const cap = $('p', dlg);
    let i = 0;
    const show = (n) => {
      i = (n + links.length) % links.length;
      const a = links[i];
      img.src = a.href;
      img.alt = $('img', a)?.alt || '';
      cap.textContent = a.dataset.lb;
    };
    links.forEach((a, n) => a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      show(n);
      dlg.showModal();
    }));
    dlg.addEventListener('click', (e) => {
      if (e.target.closest('.pv')) show(i - 1);
      else if (e.target.closest('.nx')) show(i + 1);
      else if (e.target.tagName !== 'IMG') dlg.close();
    });
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'ArrowRight') show(i + 1);
    });
    dlg.addEventListener('close', () => img.removeAttribute('src'));
  }
})();
