(function () {
  const DEFAULTS = {
    colors: ['#167b3b', '#1ab453', '#22C55E'],
    animationSpeed: 8,
    variant: 'flow',
    glow: 0.4,
  };

  function mount(el) {
    if (el.dataset.gtReady) return;
    el.dataset.gtReady = '1';

    const d = el.dataset;
    const text = el.textContent.replace(/\s+/g, ' ').trim();
    const block = d.gradientText === 'block';

    const colors = d.gtColors ? d.gtColors.split(',').map((c) => c.trim()) : DEFAULTS.colors;
    const animationSpeed = d.gtSpeed ? Number(d.gtSpeed) : DEFAULTS.animationSpeed;
    const variant = d.gtVariant || DEFAULTS.variant;
    const glow = d.gtGlow !== undefined ? Number(d.gtGlow) : DEFAULTS.glow;

    el.textContent = '';
    ReactDOM.createRoot(el).render(
      <window.GradientText
        colors={colors}
        animationSpeed={animationSpeed}
        variant={variant}
        glow={glow}
        className={block ? 'gt-block' : ''}
      >
        {text}
      </window.GradientText>
    );
  }

  function init() {
    document.querySelectorAll('[data-gradient-text]').forEach(mount);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();