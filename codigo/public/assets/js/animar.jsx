/*
  animar.jsx — aplica o <AnimatedContent /> automaticamente nas páginas estáticas.
  Salve em: assets/js/animar.jsx  (carregar DEPOIS de AnimatedContent.jsx)

  Não precisa editar o HTML. O script escolhe sozinho:
    - títulos de seção (bloco que contém .title-bar)
    - subtítulos, grades (.row), cards, acordeão, paginação, botões soltos,
      "Como Funciona", rodapé, cartão do formulário, carrossel de avaliações...

  NÃO anima (para não quebrar nada): header/menu/modo escuro, o título com efeito
  (#titulo), o offcanvas e o conteúdo interno do formulário.

  Extras opcionais no HTML:
    data-animated                 -> força animar um elemento
    data-no-animate               -> impede animar o elemento (e o que está dentro)
    data-distance="60" data-direction="horizontal" data-duration="1"
    data-delay="0.2" data-stagger="0.15" data-blur="8" data-reverse
*/
(() => {
  const { flushSync } = ReactDOM;

  // Configuração pedida
  const DEFAULTS = {
    distance: 100,
    direction: 'vertical',
    duration: 1.2,
    ease: 'power3.out',
    blur: 0,
    stagger: 0.08,
    threshold: 0.1
  };

  // Elementos recriados com a MESMA tag, classes e atributos (filhos animam em sequência)
  const RECREATE = [
    'main section > p',
    'main section > button',
    'main section > a.btn',
    'main nav',
    'main section > div.d-inline-flex',
    'main .row',
    'footer .row',
    '.container-cards',
    '.accordion',
    '.primary-container > div:not(.title)',
    '.cta-swarm > .d-flex'
  ];

  // Elementos que ficam intactos (mesmo nó, com listeners) e só ganham uma "casca" animada
  const WRAP = ['.form-card', '.reviews-swiper'];

  // Tags que nunca devem ter os filhos animados em sequência (o texto ficaria de fora)
  const LEAF = /^(P|H[1-6]|BUTTON|A|SPAN|LI|SMALL|LABEL)$/;

  const ATTR_MAP = {
    class: 'className', for: 'htmlFor', tabindex: 'tabIndex', datetime: 'dateTime',
    colspan: 'colSpan', rowspan: 'rowSpan', readonly: 'readOnly', maxlength: 'maxLength',
    srcset: 'srcSet', crossorigin: 'crossOrigin', referrerpolicy: 'referrerPolicy'
  };

  const num = (v, fallback) => (v !== undefined && v !== '' && !isNaN(Number(v)) ? Number(v) : fallback);

  function parseStyle(css) {
    const out = {};
    css.split(';').forEach((rule) => {
      const i = rule.indexOf(':');
      if (i < 0) return;
      const k = rule.slice(0, i).trim();
      const v = rule.slice(i + 1).trim();
      if (!k) return;
      out[k.startsWith('--') ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = v;
    });
    return out;
  }

  function attrsOf(host) {
    const out = {};
    Array.from(host.attributes).forEach(({ name, value }) => {
      if (name === 'data-animated' || name === 'data-no-animate') return;
      if (name.startsWith('on')) return;
      if (name === 'style') out.style = parseStyle(value);
      else out[ATTR_MAP[name] || name] = value;
    });
    return out;
  }

  function optionsOf(host, leaf) {
    const d = host.dataset;
    return {
      distance: num(d.distance, DEFAULTS.distance),
      direction: d.direction || DEFAULTS.direction,
      duration: num(d.duration, DEFAULTS.duration),
      ease: d.ease || DEFAULTS.ease,
      blur: num(d.blur, DEFAULTS.blur),
      stagger: num(d.stagger, leaf ? 0 : DEFAULTS.stagger),
      threshold: num(d.threshold, DEFAULTS.threshold),
      delay: num(d.delay, 0),
      reverse: 'reverse' in d
    };
  }

  function hasOwnText(host) {
    return Array.from(host.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim());
  }

  // Renderiza síncrono e tira o contêiner temporário (mantém seletores "pai > filho" do CSS)
  function renderInPlace(host, element) {
    const mp = document.createElement('div');
    host.parentNode.insertBefore(mp, host);
    const root = ReactDOM.createRoot(mp);
    flushSync(() => root.render(element));
    return mp;
  }

  function recreate(host) {
    const leaf = LEAF.test(host.tagName) || hasOwnText(host);
    const element = (
      <AnimatedContent
        {...optionsOf(host, leaf)}
        {...attrsOf(host)}
        as={host.tagName.toLowerCase()}
        dangerouslySetInnerHTML={{ __html: host.innerHTML }}
      />
    );
    const mp = renderInPlace(host, element);
    host.remove();
    const el = mp.firstElementChild;
    if (el) mp.replaceWith(el);
  }

  // Move o nó ORIGINAL para dentro da casca animada (listeners e Swiper continuam funcionando)
  function Adopt({ node }) {
    const ref = React.useRef(null);
    React.useLayoutEffect(() => {
      if (ref.current) ref.current.appendChild(node);
    }, []);
    return <div ref={ref} style={{ display: 'contents' }} />;
  }

  function wrap(node) {
    const element = (
      <AnimatedContent {...optionsOf(node, true)} stagger={0}>
        <Adopt node={node} />
      </AnimatedContent>
    );
    // o nó é movido para dentro do wrapper no layout effect
    const mp = renderInPlace(node, element);
    const el = mp.firstElementChild;
    if (el) mp.replaceWith(el);
  }

  const isUnsafe = (el) =>
    !!el.closest('header, form, .offcanvas, .swiper, [data-no-animate]') ||
    !!el.querySelector('form, .swiper, #titulo, .offcanvas, .theme-toggle-input, [data-no-animate]');

  function init() {
    const candidates = new Set();

    // Títulos de seção (bloco do h2 + barra verde)
    document.querySelectorAll('.title-bar').forEach((bar) => bar.parentElement && candidates.add(bar.parentElement));
    // Marcados manualmente
    document.querySelectorAll('[data-animated]').forEach((el) => candidates.add(el));
    // Lista automática
    RECREATE.forEach((sel) => document.querySelectorAll(sel).forEach((el) => candidates.add(el)));

    const safe = Array.from(candidates).filter((el) => !isUnsafe(el));
    // só o mais externo de cada árvore (recriar o pai já recria os filhos)
    const hosts = safe.filter((el) => !safe.some((o) => o !== el && o.contains(el)));

    const wraps = [];
    WRAP.forEach((sel) =>
      document.querySelectorAll(sel).forEach((el) => {
        if (el.closest('header, [data-no-animate]')) return;
        if (hosts.some((h) => h.contains(el))) return;
        wraps.push(el);
      })
    );

    hosts.forEach((h) => {
      try { recreate(h); } catch (e) { console.warn('animar: falhou em', h, e); }
    });
    wraps.forEach((w) => {
      try { wrap(w); } catch (e) { console.warn('animar: falhou em', w, e); }
    });

    ScrollTrigger.refresh();
    window.addEventListener('load', () => ScrollTrigger.refresh());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
