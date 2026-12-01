(() => {
  const names = ['home', 'products', 'services', 'contact'];
  const paths = ['/', '/products/', '/services/', '/contact/'];
  const titles = ['ANDFLOW.studio — About', 'Products — ANDFLOW.studio', 'Services — ANDFLOW.studio', 'Contact — ANDFLOW.studio'];
  const sections = [...document.querySelectorAll('main > section')];
  const links = [...document.querySelectorAll('nav a')];
  const indicator = document.querySelector('.nav-indicator');
  const mobile = matchMedia('(max-width:700px)');
  const dialog = document.querySelector('.project-dialog');
  const routeData = JSON.parse(document.getElementById('studio-routes').textContent);
  let current = routeIndex();
  let indicatorX = null;
  let indicatorStretch = null;
  let transitionTimer;
  let revealObserver = null;
  let revealItems = [];
  const guideShown = { mobile: false, desktop: false };
  let navigationScrollUntil = 0;
  let transitionUntil = 0;
  let lastWheelAt = 0;
  let wheelDistance = 0;
  let wheelDirection = 0;
  let contentGesture = false;

  function routeIndex() {
    const segment = location.pathname.split('/').filter(Boolean)[0];
    if (segment === 'archive' || segment === 'portfolio') return new URLSearchParams(location.search).get('filter') === 'custom' ? 2 : 1;
    if (segment === 'own') return 1;
    if (segment === 'custom') return 2;
    if (segment === 'about') return 0;
    return Math.max(0, names.indexOf(segment || 'home'));
  }

  function markMenu(animate = true) {
    const previous = indicatorX;
    const desktopMotion = !mobile.matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = desktopMotion && previous !== null ? indicator.getBoundingClientRect().left + indicator.offsetWidth / 2 : null;
    indicatorStretch?.cancel();
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (animate && desktopMotion && start !== null && previous !== current) {
      const target = links[current].getBoundingClientRect();
      const end = target.left + target.width / 2;
      const distance = start - end;
      indicatorStretch = indicator.animate([
        { transform: `translate(calc(-50% + ${distance}px), -50%) scale(1, 1)` },
        { transform: `translate(calc(-50% + ${distance * .42}px), -50%) scale(1.65, .82)`, offset: .55 },
        { transform: 'translate(-50%, -50%) scale(1, 1)' }
      ], { duration: 820, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
    indicatorX = current;
  }

  function show(index, { push = false, animate = true } = {}) {
    const next = Math.max(0, Math.min(names.length - 1, index));
    if (!mobile.matches) {
      if (push && next !== current) History.prototype.pushState.call(history, { studioSlide: true }, '', paths[next]);
      current = next;
      navigationScrollUntil = animate ? performance.now() + 1500 : 0;
      markMenu(animate);
      sections[next].scrollIntoView({ behavior: animate ? 'smooth' : 'instant', block: 'start' });
      return;
    }
    const previous = current;
    const direction = next > previous ? 1 : -1;
    if (push && performance.now() < transitionUntil) return;
    current = next;
    if (push && next !== previous) History.prototype.pushState.call(history, { studioSlide: true }, '', paths[next]);
    clearTimeout(transitionTimer);
    sections.forEach(section => section.classList.remove('route-exiting'));
    if (animate && previous !== next) {
      const outgoing = sections[previous];
      outgoing.style.setProperty('--exit-x', `${-direction * 100}%`);
      outgoing.classList.add('route-exiting');
      transitionTimer = setTimeout(() => outgoing.classList.remove('route-exiting'), 740);
    }
    sections.forEach((section, i) => {
      if (i === next) section.style.setProperty('--enter-x', `${direction * 100}%`);
      section.classList.toggle('route-active', i === next);
      section.inert = i !== next;
      section.setAttribute('aria-hidden', String(i !== next));
      if (i === next) {
        if (previous !== next) section.scrollTop = 0;
      }
    });
    if (previous !== next) {
      transitionUntil = performance.now() + 850;
      const focusedSection = document.activeElement?.closest?.('main > section');
      if (focusedSection && focusedSection !== sections[next]) links[next].focus({ preventScroll: true });
    }
    document.title = titles[next];
    const metadata = routeData.pages[names[next]];
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', routeData.siteUrl + metadata.path);
    for (const [key, value] of Object.entries({ title: metadata.title, description: metadata.description, url: routeData.siteUrl + metadata.path })) {
      document.querySelector(`meta[property="og:${key}"]`)?.setAttribute('content', value);
    }
    markMenu(animate);
  }

  function setup() {
    links.forEach((link, index) => { link.href = paths[index]; });
    if (!mobile.matches) {
      sections.forEach(section => { section.inert = false; section.removeAttribute('aria-hidden'); section.classList.remove('route-exiting'); });
      setupDesktopReveals();
    } else {
      revealObserver?.disconnect();
      revealItems.forEach(item => item.classList.remove('desktop-reveal', 'is-visible'));
      revealItems = [];
    }
    show(routeIndex(), { animate: false });
    const mode = mobile.matches ? 'mobile' : 'desktop';
    if (mobile.matches && !guideShown[mode]) {
      guideShown[mode] = true;
      const guide = document.createElement('div');
      guide.className = `swipe-guide ${mobile.matches ? '' : 'scroll-guide'}`;
      guide.setAttribute('role', 'status');
      guide.innerHTML = mobile.matches
        ? '<div class="guide-track" aria-hidden="true"><span class="guide-line"></span><span class="guide-dot"></span></div><span>좌우로 스와이프하여 둘러보세요</span>'
        : '<div class="guide-track" aria-hidden="true"><span class="guide-line"></span><span class="guide-dot"></span></div><span>아래로 스크롤하여 둘러보세요</span>';
      document.body.append(guide);
      setTimeout(() => guide.classList.add('guide-exit'), 2200);
      setTimeout(() => guide.remove(), 2600);
    }
  }

  function setupDesktopReveals() {
    revealObserver?.disconnect();
    revealItems.forEach(item => item.classList.remove('desktop-reveal', 'is-visible'));
    revealItems = [...document.querySelectorAll([
      '.hero-description > *',
      'main > section > .section-title',
      '.service-content > *',
      '.principles-actions',
      '.principles > h2',
      '.principles-intro',
      '.principles-grid > article',
      '.service-work > h2',
      '.service-work .card',
      '.contact-links > a',
      '.contact .footer-heading',
      '.contact .footer-contact',
      '.contact .footer-bottom',
    ].join(', '))];
    if (typeof IntersectionObserver === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    revealItems.forEach(item => item.classList.add('desktop-reveal'));
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
      });
    }, { threshold: .1, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  }

  function isPlainClick(event) {
    return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  }

  links.forEach((link, index) => link.addEventListener('click', event => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    show(index, { push: true });
  }));
  document.querySelector('.contact-inquiry-link')?.addEventListener('click', event => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    show(names.indexOf('contact'), { push: true });
  });
  document.querySelector('header > a').addEventListener('click', event => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    show(0, { push: true });
  });
  let gesture = null;
  const main = document.querySelector('main');
  main.addEventListener('touchstart', event => {
    if (event.touches.length !== 1 || dialog.open || event.target.closest('input,textarea,select,button,a')) { gesture = null; return; }
    gesture = { x: event.touches[0].clientX, y: event.touches[0].clientY, axis: null };
  }, { passive: true });
  main.addEventListener('touchmove', event => {
    if (!gesture || event.touches.length !== 1) { gesture = null; return; }
    const dx = Math.abs(event.touches[0].clientX - gesture.x);
    const dy = Math.abs(event.touches[0].clientY - gesture.y);
    if (!gesture.axis && Math.max(dx, dy) > 12) gesture.axis = dx > dy * 1.4 ? 'x' : 'y';
    if (gesture.axis === 'x' && mobile.matches) event.preventDefault();
  }, { passive: false });
  main.addEventListener('touchend', event => {
    const start = gesture;
    gesture = null;
    if (!start || !mobile.matches || dialog.open || start.axis === 'y') return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      show(current + (dx < 0 ? 1 : -1), { push: true });
    }
  }, { passive: true });
  main.addEventListener('touchcancel', () => { gesture = null; });
  // This document owns its four pre-rendered slides. Do not let the App Router
  // replace their DOM on history traversal while animation handlers reference it.
  History.prototype.replaceState.call(history, { studioSlide: true }, '', location.href);
  addEventListener('popstate', event => {
    if (!event.state?.studioSlide) return;
    event.stopImmediatePropagation();
    const next = routeIndex();
    show(next, {});
  }, { capture: true });
  // Desktop uses native page scrolling. Keep the menu indicator aligned with
  // the section crossing the line beneath the sticky header.
  function updateMenuFromScroll() {
    if (mobile.matches) return;
    if (performance.now() < navigationScrollUntil) return;
    const header = document.querySelector('header');
    const line = header.getBoundingClientRect().height + Math.min(100, window.innerHeight * .2);
    let next = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= line) next = index;
    });
    const pageHeight = document.documentElement?.scrollHeight;
    if (pageHeight && window.scrollY + window.innerHeight >= pageHeight - 2) next = sections.length - 1;
    if (next !== current) {
      current = next;
      document.title = titles[next];
      markMenu();
    }
  }
  addEventListener('scroll', updateMenuFromScroll, { passive: true });
  addEventListener('wheel', () => { navigationScrollUntil = 0; }, { passive: true });
  addEventListener('touchstart', () => { navigationScrollUntil = 0; }, { passive: true });
  addEventListener('keydown', event => {
    if (!mobile.matches || dialog.open || event.altKey || event.metaKey || event.ctrlKey || event.target.closest('input,textarea,select,[contenteditable="true"]')) return;
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    if (performance.now() < transitionUntil) return;
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const next = current + direction;
    if (next >= 0 && next < names.length) show(next, { push: true });
  });
  addEventListener('resize', () => { indicatorStretch?.cancel(); indicatorX = current; });
  mobile.addEventListener('change', setup);

  setup();

  let lastCard = null;
  let closeTimer;
  let closing = false;
  function closeDialog() {
    if (!dialog.open || closing) return;
    closing = true;
    dialog.classList.add('closing');
    closeTimer = setTimeout(() => dialog.close(), 400);
  }
  function openDialog(card) {
    lastCard = card;
    dialog.querySelector('.dialog-category').textContent = card.dataset.category === 'service' ? 'Products' : 'Services';
    dialog.querySelector('#dialog-title').textContent = card.querySelector('h3').textContent;
    dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector('.dialog-close').focus();
  }
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => openDialog(card));
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openDialog(card); }
    });
  });
  dialog.querySelector('.dialog-close').addEventListener('click', closeDialog);
  let touchY = 0;
  let touchX = 0;
  let canSwipeClose = false;
  dialog.addEventListener('touchstart', event => {
    touchY = event.touches[0].clientY;
    touchX = event.touches[0].clientX;
    canSwipeClose = event.touches.length === 1 && dialog.scrollTop <= 1 && !event.target.closest('button,a,input');
  }, { passive: true });
  dialog.addEventListener('touchmove', event => {
    if (dialog.scrollTop > 1 || event.touches.length !== 1 || event.touches[0].clientY < touchY - 12) canSwipeClose = false;
  }, { passive: true });
  dialog.addEventListener('touchcancel', () => { canSwipeClose = false; });
  dialog.addEventListener('touchend', event => {
    const dy = event.changedTouches[0].clientY - touchY;
    const dx = event.changedTouches[0].clientX - touchX;
    if (canSwipeClose && dialog.scrollTop <= 1 && dy > 90 && dy > Math.abs(dx) * 1.4) closeDialog();
    canSwipeClose = false;
  }, { passive: true });
  dialog.addEventListener('click', event => { if (event.target === dialog) closeDialog(); });
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeDialog(); });
  dialog.addEventListener('close', () => {
    clearTimeout(closeTimer);
    closing = false;
    dialog.classList.remove('closing');
    lastCard?.focus();
  });
})();
