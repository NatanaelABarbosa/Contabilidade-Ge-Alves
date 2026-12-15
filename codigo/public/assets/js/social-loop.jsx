
(() => {
  
  const HOVER_COLORS = {
    facebook: '#1877f2',
    instagram: '#e4405f',
    linkedin: '#0a66c2',
    youtube: '#ff0000',
    whatsapp: '#25d366'
  };

  function init() {
    document.querySelectorAll('.social-icons').forEach((host) => {
      const links = Array.from(host.querySelectorAll('a'));
      if (!links.length || host.dataset.loopDone) return;
      host.dataset.loopDone = '1';

      const logos = links.map((a) => {
        const icon = a.querySelector('i');
        
        const cls = (icon ? icon.className : '')
          .split(/\s+/)
          .filter((c) => c && c !== 'text-dark' && !/^fs-\d$/.test(c))
          .join(' ');
        const brand = Object.keys(HOVER_COLORS).find((k) => cls.includes('bi-' + k));
        const href = a.getAttribute('href');
        const label = a.getAttribute('aria-label') || '';
        return {
          node: <i className={cls} aria-hidden="true"></i>,
          title: label,
          ariaLabel: label,
          href: href && href !== '#' ? href : undefined,
          hoverColor: brand ? HOVER_COLORS[brand] : undefined
        };
      });

      
      host.className = 'social-loop mt-3';
      host.style.maxWidth = '260px';
      host.style.margin = '1rem auto 0';
      host.innerHTML = '';

      ReactDOM.createRoot(host).render(
        <LogoLoop
          logos={logos}
          speed={20}
          direction="left"
          logoHeight={32}
          gap={44}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutWidth={0.15}
          ariaLabel="Redes sociais"
        />
      );
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
