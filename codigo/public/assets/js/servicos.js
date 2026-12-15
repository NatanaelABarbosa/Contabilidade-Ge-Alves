// assets/js/servicos.js
// Busca os serviços em /api/servicos (que lê codigo/db/db.json no servidor),
// cria os cards em [data-servicos], os offcanvas de detalhes e a lista do rodapé,
// e avisa (evento "servicos:prontos") quando terminar.
(() => {
    const WHATSAPP = '5531975159404';
    const URL_DB = '/api/servicos';
  
    function el(tag, { classe = '', texto = '', attrs = {} } = {}, filhos = []) {
      const e = document.createElement(tag);
      if (classe) e.className = classe;
      if (texto) e.textContent = texto;
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
      e.append(...filhos);
      return e;
    }
  
    function bloco(titulo, tag, itens) {
      return el('section', { classe: 'servico-bloco' }, [
        el('h4', { classe: 'servico-bloco__titulo text-dark-green', texto: titulo }),
        el(tag, { classe: 'servico-bloco__lista' }, itens.map((t) => el('li', { texto: t }))),
      ]);
    }
  
    // Dúvidas frequentes: cada item tem { pergunta, resposta }
    function blocoFaq(itens) {
      const lista = el(
        'div',
        { classe: 'faq-lista' },
        itens.map((item) => {
          const pergunta = typeof item === 'string' ? item : item.pergunta;
          const resposta = typeof item === 'string' ? '' : item.resposta;
          const filhos = [el('p', { classe: 'faq-pergunta', texto: pergunta })];
          if (resposta) filhos.push(el('p', { classe: 'faq-resposta', texto: resposta }));
          return el('div', { classe: 'faq-item' }, filhos);
        })
      );
      return el('section', { classe: 'servico-bloco servico-faq' }, [
        el('h4', { classe: 'servico-bloco__titulo text-dark-green', texto: 'Dúvidas frequentes' }),
        lista,
      ]);
    }
  
    // Select de contatos.html: uma opção por serviço (só o nome).
    // Mantém a primeira opção ("Selecione um") e pré-seleciona o serviço de ?servico=...
    function preencherSelect(select, servicos) {
      const placeholder = select.querySelector('option[value=""]');
      const opcoes = servicos.map((s) => el('option', { texto: s.titulo, attrs: { value: s.titulo } }));
      select.replaceChildren(...(placeholder ? [placeholder] : []), ...opcoes);

      const pedido = new URLSearchParams(window.location.search).get('servico');
      if (pedido && servicos.some((s) => s.titulo === pedido)) select.value = pedido;
    }

    // Botões do offcanvas: Solicitar pelo site (contatos.html) OU agendar por WhatsApp
    function criarAcoes(s) {
      const msg = encodeURIComponent(`Olá! Gostaria de agendar o serviço: ${s.titulo}`);
      return el('div', { classe: 'offcanvas-acoes' }, [
        el(
          'a',
          {
            classe: 'btn btn-solicitar-site',
            attrs: { href: `contatos.html?servico=${encodeURIComponent(s.titulo)}` },
          },
          [el('span', { texto: 'Solicitar serviço' }), el('i', { classe: 'bi bi-arrow-right' })]
        ),
        el('span', { classe: 'offcanvas-acoes__ou', texto: 'ou' }),
        el(
          'a',
          {
            classe: 'btn btn-whatsapp-custom offcanvas-acoes__whats',
            attrs: { href: `https://wa.me/${WHATSAPP}?text=${msg}`, target: '_blank', rel: 'noopener' },
          },
          [el('span', { texto: 'Agendar por WhatsApp' }), el('i', { classe: 'bi bi-whatsapp' })]
        ),
      ]);
    }
  
    // Painel lateral (offcanvas) com os detalhes de um serviço
    function criarOffcanvas(s) {
      const idPainel = `detalhes-${s.id}`;
      const idTitulo = `${idPainel}-titulo`;
      return el(
        'div',
        {
          classe: 'offcanvas offcanvas-end',
          attrs: { id: idPainel, tabindex: '-1', 'aria-labelledby': idTitulo },
        },
        [
          el('div', { classe: 'offcanvas-header' }, [
            el('h5', { classe: 'offcanvas-title text-dark-green fw-bold', texto: s.titulo, attrs: { id: idTitulo } }),
            el('button', {
              classe: 'btn-close',
              attrs: { type: 'button', 'data-bs-dismiss': 'offcanvas', 'aria-label': 'Fechar' },
            }),
          ]),
          el('div', { classe: 'offcanvas-body' }, [
            bloco('Incluso', 'ul', s.incluso),
            bloco('Itens necessários', 'ul', s.itensNecessarios),
            blocoFaq(s.duvidasFrequentes),
            criarAcoes(s),
          ]),
        ]
      );
    }
  
    // Card: só o botão "Ver detalhes", que abre o offcanvas
    function criarCard(s) {
      const botaoDetalhes = el(
        'button',
        {
          classe: 'btn btn-solicitar-site w-100',
          attrs: {
            type: 'button',
            'data-bs-toggle': 'offcanvas',
            'data-bs-target': `#detalhes-${s.id}`,
            'aria-controls': `detalhes-${s.id}`,
          },
        },
        [el('span', { texto: 'Ver detalhes' }), el('i', { classe: 'bi bi-arrow-right' })]
      );
  
      // Cada card é filho direto de [data-servicos]: é isso que a paginação conta
      return el('div', { classe: 'col-12 col-md-6 col-lg-4' }, [
        el('article', { classe: 'card servico-card shadow-sm rounded-4 h-100' }, [
          el('div', { classe: 'card-body d-flex flex-column gap-3 p-4' }, [
            el('h3', { classe: 'servico-card__titulo fs-5 fw-bold text-dark-green mb-0', texto: s.titulo }),
            el('p', { classe: 'servico-card__descricao mb-0', texto: s.descricao }),
            el('div', { classe: 'mt-auto' }, [botaoDetalhes]),
          ]),
        ]),
      ]);
    }
  
    async function iniciar() {
      const lista = document.querySelector('[data-servicos]');
      const rodape = document.querySelector('[data-servicos-rodape]');
      const select = document.querySelector('[data-servicos-select]');
      if (!lista && !rodape && !select) return;
  
      try {
        const resp = await fetch(URL_DB);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const { servicos } = await resp.json();
  
        if (!Array.isArray(servicos) || servicos.length === 0) {
          throw new Error('A lista de serviços veio vazia (confira codigo/db/db.json)');
        }
  
        if (select) preencherSelect(select, servicos);

        if (rodape) {
          rodape.replaceChildren(...servicos.map((s) => el('li', { texto: s.titulo })));
        }
  
        if (lista) {
          // Os offcanvas ficam fora da grade (direto no body), assim a paginação não os afeta
          let area = document.querySelector('[data-servicos-offcanvas]');
          if (!area) {
            area = el('div', { attrs: { 'data-servicos-offcanvas': '' } });
            document.body.append(area);
          }
          area.replaceChildren(...servicos.map(criarOffcanvas));
  
          lista.replaceChildren(...servicos.map(criarCard));
          document.dispatchEvent(new CustomEvent('servicos:prontos'));
        }
      } catch (erro) {
        console.error('Erro ao carregar os serviços:', erro);
        if (lista) {
          lista.replaceChildren(
            el('div', { classe: 'col-12' }, [
              el('div', {
                classe: 'alert alert-warning text-center mb-0',
                texto: 'Não foi possível carregar os serviços agora. Tente novamente em instantes ou fale conosco pelo WhatsApp.',
              }),
            ])
          );
        }
      }
    }
  
    iniciar();
  })();