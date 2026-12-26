// A native host can reserve a rail before passing the viewport to HA.
export function railCredit(rail, margin, gap) {
  return Math.max(0, margin) + (rail > 0 && Math.abs(gap - rail) <= 2 ? rail : 0);
}

export function watchViewport(host, panel, refreshScene) {
  const viewport = window.visualViewport;
  const menu = panel.querySelector('#haMenuBtn');
  const probe = panel.querySelector('.rail-probe');
  let frame, early, late;
  const measure = () => {
    frame = 0;
    const rect = host.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    if (!width || !rect.width || (viewport && Math.abs(viewport.scale - 1) > .01)) return;
    const gap = window.screen.width - width;
    const left = probe.offsetHeight, right = probe.offsetWidth;
    panel.classList.toggle('has-rail', !!(left || right));
    panel.style.setProperty('--hc-left', railCredit(left, rect.left, gap) + 'px');
    panel.style.setProperty('--hc-right', railCredit(right, width - rect.right, gap) + 'px');
    const height = viewport?.height || window.innerHeight;
    if (height > rect.top) host.style.setProperty('--hc-height', (height - Math.max(0, rect.top)) + 'px');
    // Keep the menu accessible when HA uses an overlay drawer.
    menu.hidden = !host.narrow && rect.left >= 44 && Math.abs(rect.left - left) > 2;
  };
  const queue = () => {
    if (!frame) frame = requestAnimationFrame(measure);
  };
  // WebKit can report screen bounds after the final resize event.
  const settle = () => {
    queue();
    clearTimeout(early);
    clearTimeout(late);
    early = setTimeout(queue, 150);
    late = setTimeout(() => { measure(); refreshScene(); }, 750);
  };
  const observer = new ResizeObserver(settle);
  for (const el of [host, panel, probe]) observer.observe(el);
  const events = [[window, 'resize'], [window, 'orientationchange'], [window, 'pageshow'],
    [document, 'visibilitychange'], [viewport, 'resize'], [viewport, 'scroll']];
  for (const [target, type] of events) target?.addEventListener(type, settle);
  measure();
  settle();
  return {
    settle,
    dispose() {
      observer.disconnect();
      for (const [target, type] of events) target?.removeEventListener(type, settle);
      cancelAnimationFrame(frame);
      clearTimeout(early);
      clearTimeout(late);
    },
  };
}
