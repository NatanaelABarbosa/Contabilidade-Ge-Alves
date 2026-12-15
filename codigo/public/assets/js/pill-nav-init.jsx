/*
 * Monta o <PillNav /> dentro de #pill-nav-root.
 * - Mantém a mesma logo e os 5 links do header anterior.
 * - Marca automaticamente o link da página atual (funciona em todas as páginas).
 * - Segue o modo claro/escuro do seu botão #themeToggle.
 * - Usa a cor do seu botão vermelho (.btn-red) como destaque.
 */
(function () {
  const { useState, useEffect } = React;

  const ITEMS = [
    { label: 'Início', href: 'index.html' },
    { label: 'Serviços', href: 'servicos.html' },
    { label: 'Sobre Mim', href: 'sobre-mim.html' },
    { label: 'Contatos', href: 'contatos.html' },
    { label: 'FAQ', href: 'faq.html' }
  ];

  const LOGO = 'assets/images/logo.png'; // mesma imagem do header antigo
  const FALLBACK_ACCENT = '#c62828';

  const strip = value => value.replace(/\.html$/, '');

  const currentHref = () => {
    const file = location.pathname.split('/').filter(Boolean).pop() || 'index.html';
    const hit = ITEMS.find(item => strip(item.href) === strip(file));
    return hit ? hit.href : 'index.html';
  };

  // Lê a cor real do botão vermelho do site para o destaque combinar.
  const readAccent = () => {
    const probe = document.createElement('a');
    probe.className = 'btn btn-red';
    probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;';
    document.body.appendChild(probe);
    const color = getComputedStyle(probe).backgroundColor;
    probe.remove();
    return !color || color === 'rgba(0, 0, 0, 0)' || color === 'transparent' ? FALLBACK_ACCENT : color;
  };

  const readDark = () => {
    const toggle = document.getElementById('themeToggle');
    return toggle ? toggle.checked : window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  };

  const App = () => {
    const [dark, setDark] = useState(readDark);
    const [accent, setAccent] = useState(readAccent);

    useEffect(() => {
      const update = () => {
        setDark(readDark());
        setAccent(readAccent());
      };
      const toggle = document.getElementById('themeToggle');
      toggle?.addEventListener('change', update);
      // Se o seu script de tema só marcar o checkbox depois, ou mudar classes no <html>/<body>
      const observer = new MutationObserver(update);
      [document.documentElement, document.body].forEach(el =>
        observer.observe(el, { attributes: true, attributeFilter: ['class', 'data-theme', 'data-bs-theme'] })
      );
      update();
      return () => {
        toggle?.removeEventListener('change', update);
        observer.disconnect();
      };
    }, []);

    return (
      <PillNav
        logo={LOGO}
        logoAlt="Contabilidade Gê Alves — início"
        logoHref="index.html"
        items={ITEMS}
        activeHref={currentHref()}
        ariaLabel="Navegação principal"
        itemStyle="pill"
        hoverEffect="fill"
        indicator="dot"
        size="lg"
        theme={dark ? 'dark' : 'light'}
        highlightColor={accent}
        highlightTextColor="#ffffff"
      />
    );
  };

  const mount = document.getElementById('pill-nav-root');
  if (mount) ReactDOM.createRoot(mount).render(<App />);
})();
