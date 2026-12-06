(() => {
  const names = ["home", "inHouseServices", "customWorks", "contact"];
  const paths = ["/", "/products/", "/services/", "/contact/"];
  const sections = [...document.querySelectorAll("main > section")];
  const links = [...document.querySelectorAll(".studio-header nav a")];
  const header = document.querySelector("header");
  const menuToggle = document.querySelector(".menu-toggle");
  const logo = document.querySelector("header > a");
  const mobile = matchMedia("(max-width: 700px)");
  const routeData = JSON.parse(document.getElementById("studio-routes").textContent);
  const transitionDuration = 3000;
  let current = routeIndex();
  let transitionTimer;
  let headerTimer;
  let transitionUntil = 0;
  let lastScrollTop = 0;
  let scrollDirection = 0;
  let directionDistance = 0;

  // Each page has its own scroll container, so reveals must observe that container.
  if ("IntersectionObserver" in window) {
    sections.forEach((section) => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.classList.add("is-visible");
            observer.unobserve(target);
          }
        });
      }, { root: section, rootMargin: "0px 0px -5% 0px", threshold: 0.08 });

      section.querySelectorAll(".home-intro p, .info-row, .portfolio h2, .portfolio-landscape, .portfolio-portrait, .portfolio-copy, .project-card, .custom-intro, .inquiry-link, .principle-grid li, .contact-page > *").forEach((element) => {
        element.classList.add("reveal");
        observer.observe(element);
      });
    });
    document.body.classList.add("motion-ready");
  }

  // Each page scrolls independently; the header follows scroll direction on both layouts.
  function resetHeader() {
    header.classList.remove("header-hidden");
    lastScrollTop = sections[current].scrollTop;
    scrollDirection = 0;
    directionDistance = 0;
  }

  sections.forEach((section, index) => {
    section.addEventListener("scroll", () => {
      if (index !== current || menuToggle.getAttribute("aria-expanded") === "true") return;
      const top = Math.max(0, section.scrollTop);
      const delta = top - lastScrollTop;
      lastScrollTop = top;
      if (top <= 120) {
        resetHeader();
        return;
      }
      if (!delta) return;
      const direction = Math.sign(delta);
      directionDistance = direction === scrollDirection ? directionDistance + Math.abs(delta) : Math.abs(delta);
      scrollDirection = direction;
      if (directionDistance >= 8) {
        header.classList.toggle("header-hidden", direction > 0);
        directionDistance = 0;
      }
    }, { passive: true });
  });

  // The four pages share one document and keep their own scroll areas.
  function routeIndex() {
    const path = location.pathname.replace(/\/?$/, "/");
    return Math.max(0, paths.indexOf(path));
  }

  function closeMenu({ restoreFocus = false } = {}) {
    header.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "전체 메뉴 열기");
    if (restoreFocus) menuToggle.focus();
  }

  function updateMetadata(index) {
    const metadata = routeData.pages[names[index]];
    document.title = metadata.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", metadata.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", routeData.siteUrl + metadata.path);
    for (const [key, value] of Object.entries({
      title: "하나의 시도를 넘어 다음으로 이어지는 흐름",
      description: metadata.description,
      url: routeData.siteUrl + metadata.path,
    })) {
      document.querySelector(`meta[property="og:${key}"]`)?.setAttribute("content", value);
    }
  }

  function updateActiveLink(index) {
    links.forEach((link) => {
      if (link.dataset.page === names[index]) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function finishTransition() {
    sections.forEach((section) => {
      section.classList.remove("route-entering");
      section.classList.remove("route-exiting");
    });
    header.classList.remove("header-switching");
    header.dataset.page = names[current];
    updateActiveLink(current);
    transitionUntil = 0;
  }

  function show(index, { push = false, animate = true } = {}) {
    const next = Math.max(0, Math.min(names.length - 1, index));
    if (push && mobile.matches && performance.now() < transitionUntil) return;

    const previous = current;
    const changed = next !== previous;
    const transition = changed && animate;
    clearTimeout(transitionTimer);
    clearTimeout(headerTimer);
    finishTransition();
    current = next;

    if (push && changed) {
      History.prototype.pushState.call(history, { studioSlide: true }, "", paths[next]);
    }

    // Move focus before making the old slide inert or hiding the mobile menu.
    const focusedSection = document.activeElement?.closest?.("main > section");
    const focusedMenu = document.activeElement?.closest?.("nav");
    if ((focusedSection && focusedSection !== sections[next]) || (mobile.matches && focusedMenu)) {
      logo.focus({ preventScroll: true });
    }

    sections.forEach((section, index) => {
      const active = index === next;
      section.classList.toggle("route-active", active);
      section.inert = !active;
      section.setAttribute("aria-hidden", String(!active));
      if (active && changed) section.scrollTop = 0;
    });
    if (changed) resetHeader();

    if (transition) {
      sections[previous].classList.add("route-exiting");
      sections[next].classList.add("route-entering");
      header.classList.add("header-switching");
      headerTimer = setTimeout(() => {
        header.dataset.page = names[next];
        updateActiveLink(next);
      }, 1000);
      transitionUntil = performance.now() + transitionDuration;
      transitionTimer = setTimeout(finishTransition, transitionDuration);
    }

    if (!transition) {
      header.dataset.page = names[next];
      updateActiveLink(next);
    }
    closeMenu();
    updateMetadata(next);
  }

  function isPlainClick(event) {
    return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  }

  function bindRoute(link, index) {
    link.addEventListener("click", (event) => {
      if (!isPlainClick(event)) return;
      event.preventDefault();
      show(index, { push: true });
    });
  }

  links.forEach((link) => bindRoute(link, names.indexOf(link.dataset.page)));
  bindRoute(logo, 0);
  document.querySelectorAll("[data-route]").forEach((link) => {
    const index = paths.indexOf(new URL(link.href, location.href).pathname);
    if (index >= 0) bindRoute(link, index);
  });

  const emailLink = document.querySelector(".contact-email");
  const emailToast = document.querySelector(".contact-toast");
  let emailToastTimer;
  emailLink?.addEventListener("click", async (event) => {
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(emailLink.dataset.email);
      emailToast.textContent = `${emailLink.dataset.email}이 복사되었습니다.`;
      emailToast.classList.add("is-visible");
      clearTimeout(emailToastTimer);
      emailToastTimer = setTimeout(() => emailToast.classList.remove("is-visible"), 2600);
    } catch {
      window.location.href = emailLink.href;
    }
  });

  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    header.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "전체 메뉴 닫기" : "전체 메뉴 열기");
  });

  // Keep the App Router from replacing the slide DOM on browser Back/Forward.
  History.prototype.replaceState.call(history, { studioSlide: true }, "", location.href);
  addEventListener("popstate", (event) => {
    if (!paths.includes(location.pathname.replace(/\/?$/, "/"))) return;
    event.stopImmediatePropagation();
    show(routeIndex());
  }, { capture: true });

  addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu({ restoreFocus: true });
      return;
    }
  });

  mobile.addEventListener("change", () => {
    resetHeader();
    show(routeIndex(), { animate: false });
  });
  show(current, { animate: false });
})();
