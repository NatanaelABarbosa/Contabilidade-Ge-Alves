/*
  staggered-offcanvas.js
  Efeito do StaggeredMenu (React Bits) no offcanvas do Bootstrap:
    1) camadas coloridas entram da direita, uma após a outra
    2) o painel entra por cima
    3) o conteúdo aparece em cascata (sobe com leve rotação)
    4) ao fechar, tudo sai de volta para a direita
  Funciona para todo .offcanvas.offcanvas-end, inclusive os criados depois
  pelo servicos.js (evento "servicos:prontos").
*/
(() => {
  const COLORS = ['#3FA796', '#1B6B5F'];
  const OFFSCREEN = 100;

  const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  function injetarEstilo() {
    if (document.getElementById('sm-staggered-style')) return;
    const style = document.createElement('style');
    style.id = 'sm-staggered-style';
    style.textContent = `
      .offcanvas.sm-staggered { transition: none !important; }
      .sm-prelayers { position: fixed; top: 0; right: 0; bottom: 0; z-index: 1044;
                      pointer-events: none; display: none; }
      .sm-prelayer { position: absolute; inset: 0; }
    `;
    document.head.appendChild(style);
  }

  // Se sobrou fundo escuro (backdrop) depois de fechar, remove e libera a rolagem
  function limparResiduos() {
    setTimeout(() => {
      if (document.querySelector('.offcanvas.show, .offcanvas.showing')) return;
      document.querySelectorAll('.offcanvas-backdrop').forEach((b) => b.remove());
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      document.body.removeAttribute('data-bs-overflow');
      document.body.removeAttribute('data-bs-padding-right');
    }, 450);
  }

  function iniciarPainel(panel) {
    if (panel.dataset.smInit) return; // já iniciado
    panel.dataset.smInit = '1';

    panel.classList.add('sm-staggered');
    const body = panel.querySelector('.offcanvas-body');

    // Camadas coloridas (atrás do painel)
    const container = document.createElement('div');
    container.className = 'sm-prelayers';
    container.setAttribute('aria-hidden', 'true');
    const layers = COLORS.map((c) => {
      const el = document.createElement('div');
      el.className = 'sm-prelayer';
      el.style.background = c;
      container.appendChild(el);
      return el;
    });
    document.body.appendChild(container);

    panel.style.transform = 'none';
    gsap.set(panel, { x: 0, y: 0 });
    gsap.set([panel, ...layers], { xPercent: OFFSCREEN });

    // Tudo que deve entrar em cascata, na ordem em que aparece na tela
    function collectItems() {
      const items = [];
      panel.querySelectorAll('.offcanvas-title, .btn-close').forEach((el) => items.push(el));
      if (body) {
        Array.from(body.children).forEach((block) => {
          const kids = Array.from(block.children);
          if (!kids.length) return items.push(block);
          kids.forEach((k) => {
            if (k.tagName === 'UL' || k.tagName === 'OL' || k.classList.contains('faq-lista')) {
              items.push(...k.children);
            } else {
              items.push(k);
            }
          });
        });
      }
      return items;
    }

    let openTl = null;
    let items = [];
    let closing = false;
    let allowHide = false;

    function resetItems() {
      gsap.set(items, { clearProps: 'transform,opacity' });
      if (body) body.style.overflowY = '';
    }

    // ---------- ABRIR ----------
    panel.addEventListener('show.bs.offcanvas', () => {
      closing = false;
      openTl?.kill();
      container.style.display = 'block';
      container.style.width = getComputedStyle(panel).width;
      gsap.set(panel, { x: 0, y: 0 });
      const z = parseInt(getComputedStyle(panel).zIndex, 10);
      container.style.zIndex = String((Number.isNaN(z) ? 1045 : z) - 1);

      if (reduceMotion()) {
        gsap.set([panel, ...layers], { xPercent: 0 });
        return;
      }

      items = collectItems();
      if (body) body.style.overflowY = 'hidden';

      const tl = gsap.timeline({
        paused: true,
        onComplete: () => { if (body) body.style.overflowY = ''; },
      });

      layers.forEach((el, i) => {
        tl.fromTo(el, { xPercent: OFFSCREEN }, { xPercent: 0, duration: 0.5, ease: 'power4.out' }, i * 0.07);
      });
      const lastTime = layers.length ? (layers.length - 1) * 0.07 : 0;
      const panelAt = lastTime + (layers.length ? 0.08 : 0);
      const panelDur = 0.65;

      tl.fromTo(panel, { xPercent: OFFSCREEN }, { xPercent: 0, duration: panelDur, ease: 'power4.out' }, panelAt);

      tl.fromTo(
        items,
        { y: 36, rotate: 3, opacity: 0, transformOrigin: '0% 100%' },
        {
          y: 0, rotate: 0, opacity: 1, duration: 0.9, ease: 'power4.out',
          stagger: { each: 0.05, from: 'start' },
          clearProps: 'transform,opacity',
        },
        panelAt + panelDur * 0.15
      );

      openTl = tl;
      tl.play(0);
    });

    // ---------- FECHAR ----------
    panel.addEventListener('hide.bs.offcanvas', (e) => {
      if (allowHide || reduceMotion()) return;
      e.preventDefault();
      if (closing) return;
      closing = true;

      openTl?.kill();
      openTl = null;
      resetItems();

      gsap.to([...layers, panel], {
        xPercent: OFFSCREEN,
        duration: 0.32,
        ease: 'power3.in',
        overwrite: 'auto',
        onComplete: () => {
          container.style.display = 'none';
          allowHide = true;
          bootstrap.Offcanvas.getOrCreateInstance(panel).hide();
          allowHide = false;
          closing = false;
          limparResiduos();
        },
      });
    });

    panel.addEventListener('hidden.bs.offcanvas', () => {
      container.style.display = 'none';
      gsap.set([panel, ...layers], { xPercent: OFFSCREEN });
      limparResiduos();
    });
  }

  function iniciarTodos() {
    if (typeof gsap === 'undefined' || typeof bootstrap === 'undefined') {
      console.warn('staggered-offcanvas: GSAP ou Bootstrap não carregaram.');
      return;
    }
    injetarEstilo();
    document.querySelectorAll('.offcanvas.offcanvas-end').forEach(iniciarPainel);
  }

  document.addEventListener('DOMContentLoaded', iniciarTodos);
  // offcanvas criados depois do fetch do db.json
  document.addEventListener('servicos:prontos', iniciarTodos);
})();