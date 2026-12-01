const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
function setup(mobile = false) {
  const nodes = new Map();
  class Element {
    constructor() { this.listeners = {}; this.attrs = {}; this.scrollTop = 0; this.clientHeight = 700; this.scrollHeight = 700; this.offsetLeft = 0; this.offsetWidth = 100; this.style = { setProperty: (key,value) => this.attrs[key] = value }; this.classes = new Set(); this.classList = { add: x => this.classes.add(x), remove: x => this.classes.delete(x), toggle: (x,yes) => yes ? this.classes.add(x) : this.classes.delete(x) }; }
    addEventListener(name, fn) { this.listeners[name] = fn; }
    setAttribute(k,v) { this.attrs[k] = v; }
    removeAttribute(k) { delete this.attrs[k]; }
    querySelector(s) { return node(s); }
    closest() { return null; }
    getAnimations() { return []; }
    animate(keyframes, options) { this.animations = [...(this.animations || []), { keyframes, options }]; return { cancel() {} }; }
    focus() {}
    append() {}
    remove() {}
    scrollIntoView(options) { this.scrolledIntoView = options; }
    getBoundingClientRect() { return { top: this.top ?? 0, left: this.offsetLeft, width: this.offsetWidth, height: 120 }; }
  }
  const node = s => { if (!nodes.has(s)) nodes.set(s, new Element()); return nodes.get(s); };
  const sections = Array.from({length:4}, () => new Element());
  const links = Array.from({length:4}, (_,i) => { const e = new Element(); e.offsetLeft = i * 150; e.offsetWidth = 150; return e; });
  const paths = ['/', '/products/', '/services/', '/contact/'];
  node('studio-routes').textContent = JSON.stringify({siteUrl:'https://example.com',pages:Object.fromEntries(['home','products','services','contact'].map((k,i)=>[k,{path:paths[i],title:k,description:k}]))});
  node('.nav-indicator').parentElement = { clientWidth: 600 };
  let now = 1000; const events = {}; const history = { state:null };
  const location = {pathname:'/',href:'https://example.com/',search:''};
  function History() {}
  History.prototype.pushState = History.prototype.replaceState = function(state,_,url) { this.state=state; location.pathname=new URL(url,location.href).pathname; };
  const document = {querySelector:node,querySelectorAll:s => s==='main > section' ? sections : s==='nav a' ? links : [],getElementById:node,createElement:()=>new Element(),addEventListener(){},body:new Element(),fonts:{ready:Promise.resolve()},activeElement:null};
  vm.runInNewContext(fs.readFileSync('public/studio.js','utf8'), {document,location,history,History,performance:{now:()=>now},matchMedia:()=>({matches:mobile,addEventListener(){}}),sessionStorage:{getItem:()=> 'shown'},addEventListener:(n,f)=>events[n]=f,setTimeout:()=>1,clearTimeout(){},ResizeObserver:class {observe(){}},URLSearchParams,innerHeight:700,window:{innerHeight:700}});
  const fire = (element,name,props={}) => { let prevented=false; element.listeners[name]({target:new Element(),button:0,preventDefault(){prevented=true;},...props}); return prevented; };
  return {sections,links,node,location,history,events,fire,tick:ms=>now+=ms};
}
test('desktop scrolling keeps native wheel and follows visible section',()=>{
 const s=setup();
 assert.equal(s.node('main').listeners.wheel, undefined);
 s.sections.forEach((section, index) => { section.top = index * 600 - 650; });
 s.events.scroll();
 assert.equal(s.links[1].attrs['aria-current'], 'page');
 s.sections.forEach((section, index) => { section.top = index * 600 - 1850; });
 s.events.scroll();
 assert.equal(s.links[3].attrs['aria-current'], 'page');
 assert.ok(s.sections.every(section => section.inert === false));
});
test('desktop menu click scrolls to its section',()=>{
 const s=setup(); s.fire(s.links[2], 'click');
 assert.equal(s.location.pathname, '/services/');
 assert.equal(s.sections[2].scrolledIntoView.behavior, 'smooth');
 assert.equal(s.links[2].attrs['aria-current'], 'page');
});
test('mobile vertical gesture stays on page; horizontal swipe changes page',()=>{
 const s=setup(true);const touch=(x,y)=>({clientX:x,clientY:y});const main=s.node('main');
 s.fire(main,'touchstart',{touches:[touch(200,300)]});s.fire(main,'touchmove',{touches:[touch(180,200)]});s.fire(main,'touchend',{changedTouches:[touch(60,100)]});assert.equal(s.location.pathname,'/');
 s.fire(main,'touchstart',{touches:[touch(250,300)]});s.fire(main,'touchmove',{touches:[touch(180,305)]});s.fire(main,'touchend',{changedTouches:[touch(90,310)]});assert.equal(s.location.pathname,'/products/');
});
test('estimate keeps backend consultation outside production total',()=>{
 const {calculateEstimate}=require('../public/estimate.js');
 const base=calculateEstimate();assert.equal(base.total,290000);assert.equal(base.plan,'standard');assert.equal(base.monthly,39000);
 const q=calculateEstimate({pages:2,design:'custom',features:['seo','db','auth','cms','pg'],maintenance:'basic'});
 assert.equal(q.total,690000);assert.equal(q.monthly,49000);assert.equal(q.consultation.length,4);
});

test('menu clicks use the relative direction for both slides',()=>{
 const s=setup(true);s.fire(s.links[3],'click');
 assert.equal(s.sections[3].attrs['--enter-x'],'100%');
 assert.equal(s.sections[0].attrs['--exit-x'],'-100%');
 s.tick(1000);s.fire(s.links[1],'click');
 assert.equal(s.sections[1].attrs['--enter-x'],'-100%');
 assert.equal(s.sections[3].attrs['--exit-x'],'100%');
});

test('estimate calculations read the shared price and feature configuration', () => {
 const pricing = require('../features/estimate/pricing.json');
 const { calculateEstimate } = require('../public/estimate.js');
 const original = pricing.prices.seo;
 try {
  pricing.prices.seo = 123456;
  const quote = calculateEstimate({ features: ['seo', 'db'] });
  assert.equal(quote.total, pricing.prices.base + 123456);
  assert.equal(quote.monthly, pricing.maintenance.standard.functional);
  assert.deepEqual(quote.consultation, [pricing.features.db.breakdownLabel]);
 } finally { pricing.prices.seo = original; }
});

test('desktop menu animation survives scroll events during menu navigation', () => {
 const s = setup();
 const indicator = s.node('.nav-indicator');
 indicator.offsetLeft = 75;
 s.fire(s.links[2], 'click');
 assert.equal(indicator.animations.length, 1);
 assert.equal(indicator.animations[0].keyframes[0].transform, 'translate(calc(-50% + -250px), -50%) scale(1, 1)');
 assert.equal(indicator.animations[0].keyframes[2].transform, 'translate(-50%, -50%) scale(1, 1)');
 s.sections.forEach((section, index) => { section.top = index * 600; });
 s.events.scroll();
 assert.equal(s.links[2].attrs['aria-current'], 'page');
 s.events.wheel();
 s.events.scroll();
 assert.equal(s.links[0].attrs['aria-current'], 'page');
});
