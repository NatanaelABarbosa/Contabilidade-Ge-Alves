(() => {
  const POR_PAGINA = 3;
  let pagina = 1;

  function criarItem(rotulo, { ir, desabilitado = false, ativo = false }) {
    const li = document.createElement('li');
    li.className = 'page-item' + (desabilitado ? ' disabled' : '');

    const a = document.createElement('a');
    a.className = 'page-link page-link-green' + (ativo ? ' active-green text-white' : '');
    a.href = '#';
    a.dataset.ir = ir;
    a.textContent = rotulo;
    if (ativo) a.setAttribute('aria-current', 'page');
    if (desabilitado) {
      a.setAttribute('aria-disabled', 'true');
      a.tabIndex = -1;
    }

    li.append(a);
    return li;
  }

  function render() {
    const lista = document.querySelector('[data-servicos]');
    const ul = document.querySelector('[data-servicos-paginacao] .pagination');
    if (!lista || !ul) return;

    const cards = Array.from(lista.children);
    const total = Math.max(1, Math.ceil(cards.length / POR_PAGINA));
    pagina = Math.min(Math.max(pagina, 1), total);

    
    cards.forEach((card, i) => {
      card.classList.toggle('servico-fora', Math.floor(i / POR_PAGINA) + 1 !== pagina);
    });

    
    let fim = Math.min(total, Math.max(1, pagina - 1) + 2);
    let ini = Math.max(1, fim - 2);

    const itens = [criarItem('Anterior', { ir: 'ant', desabilitado: pagina === 1 })];
    for (let p = ini; p <= fim; p++) {
      itens.push(criarItem(String(p), { ir: String(p), ativo: p === pagina }));
    }
    itens.push(criarItem('Próxima', { ir: 'prox', desabilitado: pagina === total }));

    ul.replaceChildren(...itens);
  }

  
  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-servicos-paginacao] [data-ir]');
    if (!link) return;
    e.preventDefault();
    if (link.closest('.page-item').classList.contains('disabled')) return;

    const ir = link.dataset.ir;
    if (ir === 'ant') pagina--;
    else if (ir === 'prox') pagina++;
    else pagina = Number(ir);

    render();

    
    const lista = document.querySelector('[data-servicos]');
    if (lista && lista.getBoundingClientRect().top < 0) {
      lista.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  
  
  document.addEventListener('servicos:prontos', () => { pagina = 1; render(); });

  render();
  window.addEventListener('load', render);
})();