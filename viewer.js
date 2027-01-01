(() => {
  const attr = "data-ppv";
  const dialog = '[role="dialog"],[aria-modal="true"],dialog';
  const main = 'main,[role="main"],[role="feed"]';
  let enabled = true, pending = false;
  const marked = new Set();
  function clear() {
    for (const el of marked) el.removeAttribute(attr);
    marked.clear();
  }
  function mark(el, mode) {
    el.setAttribute(attr, mode);
    marked.add(el);
  }
  function fullScreen(el) {
    const r = el.getBoundingClientRect();
    return r.width >= innerWidth * .9 && r.height >= innerHeight * .9;
  }
  function scan() {
    pending = false;
    clear();
    if (!enabled || /^\/(login|recover|checkpoint|reg|security|two_step_verification)(\/|\.|$)/i.test(location.pathname)) return;
    const overlays = new Set();
    for (const password of document.querySelectorAll('input[type="password"]')) {
      const box = password.closest(dialog) || password.closest('form');
      if (!box || !box.querySelector('input[name="email"],input[type="email"],input[autocomplete="username"],input[type="text"],input[type="tel"]')) continue;
      if (!box.getClientRects().length || getComputedStyle(box).visibility === 'hidden') continue;
      let layer = box, fixed = false;
      for (let el = box; el && el !== document.body; el = el.parentElement) {
        if (el.matches(main) || el.querySelector(main)) break;
        if (getComputedStyle(el).position === "fixed") {
          fixed = true;
          if (fullScreen(el) || el === box) layer = el;
        }
      }
      if (!box.matches(dialog) && (!fixed || !fullScreen(layer))) continue;
      overlays.add(layer);
    }
    if (!overlays.size) return;
    if ([...document.querySelectorAll(dialog)].some(d => d.getClientRects().length &&
        ![...overlays].some(o => o.contains(d) || d.contains(o)))) return;
    if ([...overlays].some(o => o.contains(document.activeElement))) document.activeElement.blur();
    for (const layer of overlays) {
      for (const sibling of layer.parentElement.children) {
        if (sibling !== layer && !sibling.childElementCount && !sibling.textContent.trim() &&
            fullScreen(sibling) && /fixed|absolute/.test(getComputedStyle(sibling).position)) mark(sibling,"hide");
      }
      mark(layer,"hide");
    }
    let offset = 0;
    for (const el of [document.documentElement, document.body]) {
      const s = getComputedStyle(el);
      if (s.position === "fixed") {
        offset = Math.max(offset, -parseFloat(s.top) || 0);
        mark(el,"fixed");
      } else mark(el,"scroll");
    }
    const feed = [...document.querySelectorAll(main)].find(el => el.getClientRects().length);
    for (let el = feed; el && el !== document.body; el = el.parentElement) {
      const s = getComputedStyle(el);
      if (s.position === "fixed" && fullScreen(el)) {
        offset = Math.max(offset, -parseFloat(s.top) || 0);
        mark(el,"fixed");
      } else if (/hidden|clip/.test(s.overflowY) && el.scrollHeight > el.clientHeight) mark(el,"scroll");
    }
    if (offset && !scrollY) scrollTo(0, offset);
  }
  function schedule() {
    if (enabled && !pending) {
      pending = true;
      requestAnimationFrame(scan);
    }
  }
  new MutationObserver(records => {
    if (!enabled) return;
    const watch = 'input,' + dialog;
    if ([...marked].some(el => !el.isConnected) || records.some(r =>
      r.type === "attributes" || [...r.addedNodes, ...r.removedNodes].some(n =>
        n.nodeType === 1 && (n.matches(watch) || n.querySelector(watch))))) schedule();
  }).observe(document.documentElement, {
    subtree:true, childList:true, attributes:true, attributeFilter:["role","aria-modal","type","hidden","open"]
  });
  chrome.runtime.onMessage.addListener((message, sender, reply) => {
    if (message !== "toggleViewer") return;
    enabled = !enabled;
    scan();
    reply(enabled);
  });
  scan();
})();

