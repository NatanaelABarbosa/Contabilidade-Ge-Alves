(function () {
  const U = window.BorderGlowUtils;

  const PRESETS = {
    red: { glowColor: '0 100 85', colors: ['#ff8a80', '#ffb4ab', '#ff5252'] },
    green: { glowColor: '142 70 38', colors: ['#22c55e', '#16a34a', '#4ade80'] },
  };

  // mesma configuração que você passou para o <BorderGlow />
  const OPTS = { edgeSensitivity: 30, glowRadius: 40, glowIntensity: 1.0, coneSpread: 25, fillOpacity: 0.5 };

  const cards = [];

  function parseRGBA(str) {
    const m = str && str.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[,/ ]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }

  // cor "real" atrás do card (sobe pelos pais quando o fundo é transparente)
  function effectiveBg(el) {
    for (let n = el; n; n = n.parentElement) {
      const c = parseRGBA(getComputedStyle(n).backgroundColor);
      if (c && c.a >= 0.5) return c;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  }

  const isLight = (c) => c.r * 0.2126 + c.g * 0.7152 + c.b * 0.0722 > 180;

  // em fundo claro o brilho "plus-lighter" some, então troca o blend (e acompanha o modo escuro)
  function syncTone() {
    cards.forEach((el) => el.classList.toggle('bg-light', isLight(effectiveBg(el))));
  }

  function attach(el) {
    if (el.dataset.bgReady) return;
    el.dataset.bgReady = '1';

    const preset = PRESETS[el.dataset.borderGlow] || PRESETS.red;
    const vars = {
      '--card-bg': 'transparent',
      '--edge-sensitivity': OPTS.edgeSensitivity,
      '--glow-padding': `${OPTS.glowRadius}px`,
      '--cone-spread': OPTS.coneSpread,
      '--fill-opacity': OPTS.fillOpacity,
      ...U.buildGlowVars(preset.glowColor, OPTS.glowIntensity),
      ...U.buildGradientVars(preset.colors),
    };

    el.classList.add('border-glow-card', 'bg-host');
    Object.entries(vars).forEach(([k, v]) => el.style.setProperty(k, v));

    const glow = document.createElement('span');
    glow.className = 'edge-light';
    el.appendChild(glow);

    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - r.left - r.width / 2;
      const dy = e.clientY - r.top - r.height / 2;
      const cx = r.width / 2;
      const cy = r.height / 2;
      const kx = dx !== 0 ? cx / Math.abs(dx) : Infinity;
      const ky = dy !== 0 ? cy / Math.abs(dy) : Infinity;
      const edge = Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
      let deg = dx === 0 && dy === 0 ? 0 : Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      if (deg < 0) deg += 360;
      el.style.setProperty('--edge-proximity', (edge * 100).toFixed(3));
      el.style.setProperty('--cursor-angle', `${deg.toFixed(3)}deg`);
    });

    cards.push(el);
  }

  function init() {
    document.querySelectorAll('[data-border-glow]').forEach(attach);
    syncTone();

    const mo = new MutationObserver(() => {
      requestAnimationFrame(syncTone);
      setTimeout(syncTone, 400); // depois da transição do modo escuro
    });
    mo.observe(document.documentElement, { attributes: true });
    mo.observe(document.body, { attributes: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(); 