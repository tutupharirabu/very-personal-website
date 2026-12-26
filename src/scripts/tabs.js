// Arrow, Home and End keys for a [role="tablist"]. The caller's `select` marks the
// chosen tab and keeps it the only one with tabindex 0.
export function tablistKeys(list, select) {
  list.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
    const i = tabs.indexOf(e.target);
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1 + tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
    if (i < 0 || to === undefined) return;
    e.preventDefault();
    const tab = tabs[to % tabs.length];
    tab.focus();
    select(tab);
  });
}

const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';

// Reorder tabs by dragging (mouse), long-pressing first (touch), or Alt+Shift+Arrow.
// The DOM order is the tab order; `onReorder` runs after it changed.
export function sortableTabs(list, onReorder) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let drag = null;

  function start(tab, pointerId, x) {
    const tabs = Array.from(list.children);
    const lefts = tabs.map((t) => t.offsetLeft);
    const from = tabs.indexOf(tab);
    drag = { tab, tabs, lefts, from, to: from, pointerId, startX: x, x, startScroll: list.scrollLeft, width: tab.offsetWidth };
    list.setPointerCapture(pointerId);
    list.classList.add('is-sorting');
    tab.classList.add('is-dragged');
    drag.frame = requestAnimationFrame(follow);
  }

  // Runs every frame, not only on pointermove, so holding a tab at an edge keeps scrolling.
  function follow() {
    const { tab, tabs, lefts, from, width } = drag;
    const box = list.getBoundingClientRect();
    if (drag.x < box.left + 32) list.scrollLeft -= 6;
    else if (drag.x > box.right - 32) list.scrollLeft += 6;

    const last = tabs.length - 1;
    const end = lefts[last] + tabs[last].offsetWidth - width;
    const moved = drag.x - drag.startX + list.scrollLeft - drag.startScroll;
    const left = Math.min(Math.max(lefts[from] + moved, lefts[0]), end);
    const middle = (i) => lefts[i] + tabs[i].offsetWidth / 2;

    let to = from;
    while (to > 0 && left < middle(to - 1)) to--;
    while (to < last && left + width > middle(to + 1)) to++;
    drag.to = to;

    tab.style.transform = `translateX(${left - lefts[from]}px)`;
    tabs.forEach((t, i) => {
      if (i === from) return;
      const shift = i > from && i <= to ? -width : i < from && i >= to ? width : 0;
      t.style.transform = shift ? `translateX(${shift}px)` : '';
    });
    drag.frame = requestAnimationFrame(follow);
  }

  function move(tab, tabs, to) {
    const hadFocus = tab.contains(document.activeElement);
    const others = tabs.filter((t) => t !== tab);
    list.insertBefore(tab, others[to] ?? null);
    if (hadFocus) tab.focus({ preventScroll: true });
  }

  function finish(keep) {
    const { tab, tabs, from, to, pointerId, frame } = drag;
    drag = null;
    cancelAnimationFrame(frame);
    const before = tabs.map((t) => t.getBoundingClientRect().left);
    list.classList.remove('is-sorting');
    tab.classList.remove('is-dragged');
    tabs.forEach((t) => (t.style.transform = ''));
    if (list.hasPointerCapture(pointerId)) list.releasePointerCapture(pointerId);
    if (keep && to !== from) {
      move(tab, tabs, to);
      onReorder();
    }
    if (reduceMotion.matches) return;
    // Settle from where each tab was on screen, even halfway through making room.
    tabs.forEach((t, i) => {
      const dx = before[i] - t.getBoundingClientRect().left;
      if (dx) t.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 150, easing: EASE });
    });
  }

  list.addEventListener('pointerdown', (e) => {
    const tab = e.target.closest('[role="tab"]');
    if (drag || !tab || e.button !== 0 || !e.isPrimary || e.target.closest('[data-close]')) return;
    if (list.children.length < 2) return;

    const touch = e.pointerType === 'touch';
    const stop = new AbortController();
    const listen = (type, fn, options) => window.addEventListener(type, fn, { signal: stop.signal, ...options });
    // A finger that moves first is scrolling the strip; one that waits is picking a tab up.
    const hold = touch && setTimeout(() => start(tab, e.pointerId, e.clientX), 350);
    const end = (keep) => {
      clearTimeout(hold);
      stop.abort();
      if (!drag) return;
      finish(keep);
      // The click that follows a drop must not activate the tab.
      const swallow = (click) => click.stopPropagation();
      list.addEventListener('click', swallow, { capture: true });
      setTimeout(() => list.removeEventListener('click', swallow, { capture: true }));
    };

    listen('pointermove', (move) => {
      if (move.pointerId !== e.pointerId) return;
      if (drag) drag.x = move.clientX;
      else if (Math.hypot(move.clientX - e.clientX, move.clientY - e.clientY) > (touch ? 8 : 4)) {
        if (touch) end(false);
        else {
          start(tab, e.pointerId, e.clientX);
          drag.x = move.clientX;
        }
      }
    });
    listen('touchmove', (touchmove) => drag && touchmove.preventDefault(), { passive: false });
    listen('contextmenu', (menu) => touch && menu.preventDefault());
    listen('pointerup', (up) => up.pointerId === e.pointerId && end(true));
    listen('pointercancel', (cancel) => cancel.pointerId === e.pointerId && end(false));
    listen('blur', () => end(false));
    listen('keydown', (key) => key.key === 'Escape' && end(false));
  });

  list.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step || !e.altKey || !e.shiftKey || drag) return;
    const tabs = Array.from(list.children);
    const to = tabs.indexOf(e.target) + step;
    if (!tabs.includes(e.target) || to < 0 || to >= tabs.length) return;
    e.preventDefault();
    move(e.target, tabs, to);
    e.target.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    onReorder();
  });
}
