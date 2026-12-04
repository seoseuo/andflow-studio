const { test } = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
function setup(mobile = false, reducedMotion = false) {
  const nodes = new Map();
  class Element {
    constructor() {
      this.dataset = {};
      this.listeners = {};
      this.attrs = {};
      this.scrollTop = 0;
      this.clientHeight = 700;
      this.scrollHeight = 700;
      this.offsetLeft = 0;
      this.offsetWidth = 100;
      this.style = { setProperty: (key, value) => (this.attrs[key] = value) };
      this.classes = new Set();
      this.classList = {
        add: (x) => this.classes.add(x),
        remove: (x) => this.classes.delete(x),
        toggle: (x, yes) =>
          yes ? this.classes.add(x) : this.classes.delete(x),
      };
    }
    addEventListener(name, fn) {
      this.listeners[name] = fn;
    }
    setAttribute(k, v) {
      this.attrs[k] = v;
    }
    removeAttribute(k) {
      delete this.attrs[k];
    }
    querySelector(s) {
      return node(s);
    }
    closest() {
      return null;
    }
    getAttribute(k) {
      return this.attrs[k];
    }
    getAnimations() {
      return [];
    }
    animate(keyframes, options) {
      this.animations = [...(this.animations || []), { keyframes, options }];
      return { cancel() {} };
    }
    focus() {}
    append() {}
    remove() {}
    scrollIntoView(options) {
      this.scrolledIntoView = options;
    }
    getBoundingClientRect() {
      return {
        top: this.top ?? 0,
        left: this.offsetLeft,
        width: this.offsetWidth,
        height: 120,
      };
    }
  }
  const node = (s) => {
    if (!nodes.has(s)) nodes.set(s, new Element());
    return nodes.get(s);
  };
  const sections = Array.from({ length: 4 }, () => new Element());
  const links = Array.from({ length: 4 }, (_, i) => {
    const e = new Element();
    e.dataset.page = ["home", "inHouseServices", "customWorks", "contact"][i];
    e.offsetLeft = i * 150;
    e.offsetWidth = 150;
    return e;
  });
  const paths = ["/", "/products/", "/services/", "/contact/"];
  node("studio-routes").textContent = JSON.stringify({
    siteUrl: "https://example.com",
    pages: Object.fromEntries(
      ["home", "inHouseServices", "customWorks", "contact"].map((k, i) => [
        k,
        { path: paths[i], title: k, description: k },
      ]),
    ),
  });
  let now = 1000;
  let nextTimerId = 1;
  const timers = new Map();
  const events = {};
  const history = { state: null };
  const location = { pathname: "/", href: "https://example.com/", search: "" };
  function History() {}
  History.prototype.pushState = History.prototype.replaceState = function (
    state,
    _,
    url,
  ) {
    this.state = state;
    location.pathname = new URL(url, location.href).pathname;
  };
  const document = {
    querySelector: node,
    querySelectorAll: (s) =>
      s === "main > section" ? sections : s === "nav a" ? links : [],
    getElementById: node,
    createElement: () => new Element(),
    addEventListener() {},
    body: new Element(),
    fonts: { ready: Promise.resolve() },
    activeElement: null,
  };
  vm.runInNewContext(fs.readFileSync("public/studio.js", "utf8"), {
    document,
    location,
    history,
    History,
    performance: { now: () => now },
    matchMedia: (query) => ({ matches: query.includes("max-width") ? mobile : reducedMotion, addEventListener() {} }),
    sessionStorage: { getItem: () => "shown" },
    addEventListener: (n, f) => (events[n] = f),
    setTimeout: (callback, delay) => {
      const id = nextTimerId++;
      timers.set(id, { at: now + delay, callback });
      return id;
    },
    clearTimeout: (id) => timers.delete(id),
    ResizeObserver: class {
      observe() {}
    },
    URLSearchParams,
    innerHeight: 700,
    window: { innerHeight: 700 },
  });
  const fire = (element, name, props = {}) => {
    let prevented = false;
    element.listeners[name]({
      target: new Element(),
      button: 0,
      preventDefault() {
        prevented = true;
      },
      ...props,
    });
    return prevented;
  };
  return {
    sections,
    links,
    node,
    location,
    history,
    events,
    fire,
    tick: (ms) => {
      const end = now + ms;
      while (true) {
        const due = [...timers].filter(([, timer]) => timer.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
        if (!due) break;
        now = due[1].at;
        timers.delete(due[0]);
        due[1].callback();
      }
      now = end;
    },
  };
}
test("desktop keeps one active page and does not switch routes on scroll", () => {
  const s = setup();
  assert.equal(s.events.scroll, undefined);
  assert.equal(s.events.wheel, undefined);
  assert.equal(
    s.sections.filter((section) => section.classes.has("route-active")).length,
    1,
  );
  assert.equal(s.sections[0].inert, false);
  assert.ok(
    s.sections
      .slice(1)
      .every(
        (section) => section.inert && section.attrs["aria-hidden"] === "true",
      ),
  );
});
test("desktop menu switches pages and metadata without scrolling", () => {
  const s = setup();
  s.sections[2].scrollTop = 350;
  s.fire(s.links[2], "click");
  assert.equal(s.location.pathname, "/services/");
  assert.equal(s.sections[2].scrolledIntoView, undefined);
  assert.equal(s.sections[2].scrollTop, 0);
  assert.equal(s.node("header").dataset.page, "home");
  s.tick(1000);
  assert.equal(s.node("header").dataset.page, "customWorks");
  assert.equal(s.links[2].attrs["aria-current"], "page");
  assert.equal(
    s.node('link[rel="canonical"]').attrs.href,
    "https://example.com/services/",
  );
  assert.equal(
    s.sections.filter((section) => section.classes.has("route-active")).length,
    1,
  );
  assert.ok(s.sections[0].classes.has("route-exiting"));
  assert.ok(s.sections[2].classes.has("route-entering"));
  assert.ok(s.node("header").classes.has("header-switching"));
  // Desktop links remain responsive during repeated navigation.
  s.fire(s.links[1], "click");
  assert.equal(s.location.pathname, "/products/");
  assert.equal(s.sections[1].inert, false);
  assert.equal(s.sections[2].inert, true);
});
test("desktop history and logo return to exactly one visible page", () => {
  const s = setup();
  s.fire(s.links[3], "click");
  s.location.pathname = "/products/";
  let stopped = false;
  s.events.popstate({
    state: { studioSlide: true },
    stopImmediatePropagation() {
      stopped = true;
    },
  });
  assert.ok(stopped);
  assert.equal(s.sections[1].inert, false);
  assert.equal(s.sections[3].inert, true);
  s.fire(s.node("header > a"), "click");
  assert.equal(s.location.pathname, "/");
  assert.equal(s.sections[0].inert, false);
  s.tick(1000);
  assert.equal(s.links[0].attrs["aria-current"], "page");
  s.fire(s.links[2], "click");
  s.fire(s.links[0], "click");
  s.tick(1000);
  assert.equal(s.location.pathname, "/");
  assert.equal(s.sections[0].inert, false);
  assert.equal(s.links[0].attrs["aria-current"], "page");
});
test("mobile vertical and horizontal gestures do not change pages", () => {
  const s = setup(true);
  const main = s.node("main");
  assert.equal(main.listeners.touchstart, undefined);
  assert.equal(main.listeners.touchmove, undefined);
  assert.equal(main.listeners.touchend, undefined);
  assert.equal(s.location.pathname, "/");
});
test("mobile menu changes pages with a fade and no slide offset", () => {
  const s = setup(true);
  s.fire(s.links[3], "click");
  assert.ok(s.sections[0].classes.has("route-exiting"));
  assert.ok(s.sections[3].classes.has("route-entering"));
  assert.equal(s.sections[3].attrs["--enter-x"], undefined);
  s.tick(3100);
  s.fire(s.links[1], "click");
  assert.ok(s.sections[3].classes.has("route-exiting"));
  assert.ok(s.sections[1].classes.has("route-entering"));
  assert.equal(s.sections[1].attrs["--enter-x"], undefined);
});

test("browser back updates the slide even when Next replaces the custom history marker", () => {
  const s = setup();
  s.fire(s.links[2], "click");
  s.location.pathname = "/";
  let stopped = false;
  s.events.popstate({ state: { __NA: true }, stopImmediatePropagation() { stopped = true; } });
  s.tick(1000);
  assert.ok(stopped);
  assert.equal(s.sections[0].inert, false);
  assert.equal(s.sections[2].inert, true);
  assert.equal(s.links[0].attrs["aria-current"], "page");
});


test("mobile reduced motion switches immediately without overlapping slides", () => {
  const s = setup(true, true);
  s.fire(s.links[3], "click");
  assert.equal(s.location.pathname, "/contact/");
  assert.ok(s.sections.every(section => !section.classes.has("route-exiting")));
  assert.ok(s.sections.every(section => !section.classes.has("route-entering")));
  s.fire(s.links[1], "click");
  assert.equal(s.location.pathname, "/products/");
});

test("mobile ignores repeated clicks during a fade, then accepts the next route", () => {
  const s = setup(true);
  s.fire(s.links[1], "click");
  s.fire(s.links[3], "click");
  assert.equal(s.location.pathname, "/products/");
  s.tick(3100);
  s.fire(s.links[3], "click");
  assert.equal(s.location.pathname, "/contact/");
});

test("mobile menu closes on Escape and route selection", () => {
  const s = setup(true);
  const toggle = s.node(".menu-toggle");
  s.fire(toggle, "click");
  assert.equal(toggle.attrs["aria-expanded"], "true");
  s.events.keydown({ key: "Escape" });
  assert.equal(toggle.attrs["aria-expanded"], "false");
  s.fire(toggle, "click");
  s.fire(s.links[2], "click");
  assert.equal(toggle.attrs["aria-expanded"], "false");
});

test("desktop header follows scroll direction and resets on navigation", () => {
  const s = setup();
  const header = s.node("header");
  s.sections[0].scrollTop = 200;
  s.fire(s.sections[0], "scroll");
  assert.ok(header.classes.has("header-hidden"));
  s.sections[0].scrollTop = 180;
  s.fire(s.sections[0], "scroll");
  assert.ok(!header.classes.has("header-hidden"));
  s.sections[0].scrollTop = 240;
  s.fire(s.sections[0], "scroll");
  s.fire(s.links[1], "click");
  assert.ok(!header.classes.has("header-hidden"));
});

test("mobile scrolling hides and restores the header", () => {
  const s = setup(true);
  s.sections[0].scrollTop = 200;
  s.fire(s.sections[0], "scroll");
  assert.ok(s.node("header").classes.has("header-hidden"));
  s.sections[0].scrollTop = 180;
  s.fire(s.sections[0], "scroll");
  assert.ok(!s.node("header").classes.has("header-hidden"));
});
