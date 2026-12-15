// assets/js/faq.js
// Monta o FAQ a partir das "duvidasFrequentes" de cada serviço no db.json
// (via /api/servicos), preenche a lista de serviços do rodapé e anima os
// títulos de cada grupo (sobem de baixo, como o resto do site).
(() => {
    const URL_DB = '/api/servicos';
  
    function el(tag, { classe = '', texto = '', attrs = {} } = {}, filhos = []) {
      const e = document.createElement(tag);
      if (classe) e.className = classe;
      if (texto) e.textContent = texto;
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
      e.append(...filhos);
      return e;
    }
  
    function criarItem(idBase, i, item) {
      const idPainel = `${idBase}-${i}`;
      const pergunta = typeof item === 'string' ? item : item.pergunta;
      const resposta = typeof item === 'string' ? '' : item.resposta;
  
      return el('div', { classe: 'accordion-item' }, [
        el('h3', { classe: 'accordion-header' }, [
          el('button', {
            classe: 'accordion-button collapsed',
            texto: pergunta,
            attrs: {
              type: 'button',
              'data-bs-toggle': 'collapse',
              'data-bs-target': `#${idPainel}`,
              'aria-expanded': 'false',
              'aria-controls': idPainel,
            },
          }),
        ]),
        el('div', { classe: 'accordion-collapse collapse', attrs: { id: idPainel } }, [
          el('div', { classe: 'accordion-body', texto: resposta }),
        ]),
      ]);
    }
  
    function criarGrupo(s) {
      const idBase = `faq-${s.id}`;
      const duvidas = s.duvidasFrequentes || [];
      return el('section', { classe: 'faq-grupo' }, [
        el('h3', { classe: 'faq-grupo__titulo text-dark-green', texto: s.titulo }),
        el('div', { classe: 'accordion custom-accordion' }, duvidas.map((d, i) => criarItem(idBase, i, d))),
      ]);
    }
  
    // ---------- Animação dos títulos (só os títulos, não as perguntas) ----------
    function animarTitulos() {
      const titulos = document.querySelectorAll('.faq-grupo__titulo');
      if (!titulos.length) return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  
      gsap.registerPlugin(ScrollTrigger);
  
      titulos.forEach((titulo) => {
        gsap.fromTo(
          titulo,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: titulo,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
  
      ScrollTrigger.refresh();
    }
  
    // O GSAP carrega com "defer", então pode ainda não existir quando o fetch termina
    function quandoGsapPronto(fn, tentativas = 0) {
      if (window.gsap && window.ScrollTrigger) return fn();
      if (tentativas > 100) return; // ~10 s: desiste sem quebrar a página
      setTimeout(() => quandoGsapPronto(fn, tentativas + 1), 100);
    }
  
    async function iniciar() {
      const lista = document.querySelector('[data-faq]');
      const rodape = document.querySelector('[data-servicos-rodape]');
      if (!lista && !rodape) return;
  
      try {
        const resp = await fetch(URL_DB);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const { servicos } = await resp.json();
  
        if (!Array.isArray(servicos) || servicos.length === 0) {
          throw new Error('A lista de serviços veio vazia (confira codigo/db/db.json)');
        }
  
        if (rodape) {
          rodape.replaceChildren(...servicos.map((s) => el('li', { texto: s.titulo })));
        }
        if (lista) {
          lista.replaceChildren(
            ...servicos.filter((s) => (s.duvidasFrequentes || []).length).map(criarGrupo)
          );
          quandoGsapPronto(animarTitulos);
        }
      } catch (erro) {
        console.error('Erro ao carregar o FAQ:', erro);
        if (lista) {
          lista.replaceChildren(
            el('div', {
              classe: 'alert alert-warning text-center mb-0',
              texto: 'Não foi possível carregar as perguntas agora. Tente novamente em instantes ou fale conosco pelo WhatsApp.',
            })
          );
        }
      }
    }
  
    iniciar();
  })();