const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let frame;
let wheelTarget;

export function stopScrolling() {
  cancelAnimationFrame(frame);
  wheelTarget = undefined;
}

function clamp(top) {
  const bottom = document.documentElement.scrollHeight - window.innerHeight;
  return Math.max(0, Math.min(top, bottom));
}

export function scrollToSection(top) {
  const start = window.scrollY;
  const target = clamp(top);
  const distance = target - start;
  if (reducedMotion.matches || Math.abs(distance) < 2) return { top: target, behavior: "instant" };
  const duration = Math.min(950, 260 + 12 * Math.sqrt(Math.abs(distance)));
  const started = performance.now();

  function step(now) {
    const progress = Math.max(0, Math.min(1, (now - started) / duration));
    const eased = (1 - Math.cos(Math.PI * progress)) / 2;
    window.scrollTo({ top: start + distance * eased, behavior: "instant" });
    if (progress < 1) frame = requestAnimationFrame(step);
    else stopScrolling();
  }

  frame = requestAnimationFrame(step);
  return false;
}

// Leave nested scroll areas (terminal, dropdowns, text fields) to the browser.
function hasOwnScroll(event) {
  for (const node of event.composedPath()) {
    if (node === document.body || node === document.documentElement) break;
    if (node instanceof HTMLElement && node.scrollHeight > node.clientHeight &&
        /^(auto|scroll)$/.test(getComputedStyle(node).overflowY)) return true;
  }
  return false;
}

// Keep one running animation for a burst of wheel input. Decay is time-based
// so the glide takes the same time on high-refresh and standard displays.
function glide() {
  let last = performance.now();
  let position = window.scrollY;
  function step(now) {
    const elapsed = Math.max(0, now - last);
    last = now;
    position += (wheelTarget - position) * (1 - Math.exp(-elapsed / 58));
    const done = Math.abs(wheelTarget - position) < 1;
    window.scrollTo({ top: done ? wheelTarget : position, behavior: "instant" });
    if (done) stopScrolling();
    else frame = requestAnimationFrame(step);
  }
  frame = requestAnimationFrame(step);
}

function onWheel(event) {
  const { deltaMode, deltaY } = event;
  if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || event.deltaX || !deltaY ||
      (deltaMode === WheelEvent.DOM_DELTA_PIXEL && Math.abs(deltaY) < 40) ||
      hasOwnScroll(event)) return stopScrolling();

  const unit = deltaMode === WheelEvent.DOM_DELTA_PAGE ? innerHeight
    : deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
  // Accumulate consecutive wheel ticks, but reverse direction immediately.
  const current = window.scrollY;
  const continuing = wheelTarget != null && (wheelTarget - current) * deltaY > 0;
  if (!continuing) stopScrolling();
  const target = clamp((wheelTarget ?? current) + deltaY * unit);
  if (target === current) return;
  event.preventDefault();
  wheelTarget = target;
  if (!continuing) glide();
}

export function enablePortfolioScroll() {
  const events = new AbortController();
  const { signal } = events;
  function updateMotion() {
    stopScrolling();
    window.removeEventListener("wheel", onWheel);
    if (!reducedMotion.matches) window.addEventListener("wheel", onWheel, { passive: false, signal });
  }
  updateMotion();
  reducedMotion.addEventListener("change", updateMotion, { signal });
  for (const type of ["touchstart", "pointerdown", "keydown", "resize"]) {
    window.addEventListener(type, stopScrolling, { passive: true, capture: true, signal });
  }
  return () => {
    events.abort();
    stopScrolling();
  };
}
