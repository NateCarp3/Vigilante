// Vigilante homepage showroom: floating carousel ("The lineup") + colorway section
(function () {
  const pad = (n) => String(n).padStart(2, '0');

  /* ---------- Floating carousel ---------- */
  const lineup = document.querySelector('[data-lineup]');
  if (lineup) {
    const items = Array.from(lineup.querySelectorAll('.lineup-item'));
    const details = JSON.parse(lineup.querySelector('[data-lineup-details]').textContent);
    const num = lineup.querySelector('[data-lineup-num]');
    const kind = lineup.querySelector('[data-lineup-kind]');
    const name = lineup.querySelector('[data-lineup-name]');
    const price = lineup.querySelector('[data-lineup-price]');
    const link = lineup.querySelector('[data-lineup-link]');
    const n = items.length;
    let sel = 0;

    // Space the pieces by their real widths so neighbours never overlap.
    const SCALE = [1, 0.56, 0.38];
    function offset(a) {
      const w = items[0].offsetWidth, gap = Math.max(18, w * 0.12);
      let x = 0;
      for (let k = 1; k <= Math.min(a, 3); k++) x += (SCALE[Math.min(k - 1, 2)] + SCALE[Math.min(k, 2)]) * w / 2 + gap;
      return x;
    }
    window.addEventListener('resize', () => show(sel));

    function show(i) {
      sel = ((i % n) + n) % n;
      items.forEach((el, k) => {
        let d = k - sel;
        if (d > n / 2) d -= n;
        if (d < -n / 2) d += n;
        const a = Math.abs(d);
        el.style.setProperty('--d', d);
        el.style.setProperty('--s', SCALE[Math.min(a, 2)]);
        el.style.setProperty('--x', Math.sign(d) * offset(a) + 'px');
        el.style.opacity = a > 2 ? 0 : a === 2 ? 0.45 : 1;
        el.style.zIndex = 10 - a;
        el.classList.toggle('is-current', a === 0);
        el.classList.toggle('is-far', a >= 2);
        el.tabIndex = a <= 1 ? 0 : -1;
        el.setAttribute('aria-current', a === 0 ? 'true' : 'false');
        el.style.pointerEvents = a > 2 ? 'none' : 'auto';
      });
      const d = details[sel];
      num.textContent = pad(sel + 1);
      kind.textContent = d.kind; name.textContent = d.name; price.textContent = d.price; link.href = d.url;
    }

    items.forEach((el, k) => el.addEventListener('click', () => {
      if (k === sel) window.location = details[k].url; else show(k);
    }));
    lineup.querySelector('[data-lineup-prev]').addEventListener('click', () => show(sel - 1));
    lineup.querySelector('[data-lineup-next]').addEventListener('click', () => show(sel + 1));
    lineup.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(sel - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(sel + 1); }
    });
    // swipe on phones
    const stage = lineup.querySelector('[data-lineup-stage]');
    let x0 = null;
    stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) show(sel + (dx < 0 ? 1 : -1));
    });
    show(2); // start on the red beanie
  }

  /* ---------- Colorway section ---------- */
  const cw = document.querySelector('[data-colorway]');
  if (cw) {
    const colors = JSON.parse(cw.querySelector('[data-cw-colors]').textContent);
    const tabs = Array.from(cw.querySelectorAll('[data-cw-group]'));
    const count = cw.querySelector('[data-cw-count]');
    let group = tabs[0].dataset.cwGroup, idx = 1;

    function show(g, i) {
      const list = colors[g];
      group = g; idx = ((i % list.length) + list.length) % list.length;
      const c = list[idx];
      cw.style.setProperty('--cw-bg', c.bg);
      cw.style.setProperty('--cw-fg', c.fg);
      cw.style.setProperty('--cw-word', c.word);
      cw.classList.toggle('is-light', c.fg !== '#FFFFFF');
      tabs.forEach((t) => { const on = t.dataset.cwGroup === g; t.classList.toggle('on', on); t.setAttribute('aria-pressed', on); });
      cw.querySelectorAll('.cw-word, .cw-shot, .cw-info, .cw-add').forEach((el) => {
        const inGroup = el.dataset.g === g;
        const k = Number(el.dataset.i);
        el.classList.toggle('is-on', inGroup && k === idx);
        el.classList.toggle('is-before', inGroup && k < idx);
        el.classList.toggle('is-after', !inGroup || k > idx);
      });
      cw.querySelectorAll('.cw-swatches').forEach((sw) => {
        sw.hidden = sw.dataset.g !== g;
        sw.querySelectorAll('.cw-swatch').forEach((b) => {
          const on = Number(b.dataset.i) === idx;
          b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
        });
      });
      count.textContent = pad(idx + 1) + ' / ' + pad(list.length);
    }

    tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.cwGroup, 0)));
    cw.querySelectorAll('.cw-swatches').forEach((sw) => sw.addEventListener('click', (e) => {
      const b = e.target.closest('.cw-swatch'); if (b) show(sw.dataset.g, Number(b.dataset.i));
    }));
    cw.querySelector('[data-cw-prev]').addEventListener('click', () => show(group, idx - 1));
    cw.querySelector('[data-cw-next]').addEventListener('click', () => show(group, idx + 1));
    show(group, idx);
  }
})();
